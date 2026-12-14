"""Tiny in-memory sliding-window rate limiter (per process).

Good enough for a single-instance deployment. Behind several workers/instances
each one keeps its own counters; use a shared store (Redis, the reverse proxy,
etc.) if stricter limits are needed.
"""

import math
import threading
import time
from collections import deque
from collections.abc import Callable


class RateLimiter:
    def __init__(
        self,
        max_requests: int,
        window_seconds: float,
        clock: Callable[[], float] = time.monotonic,
        max_keys: int = 10_000,
    ) -> None:
        self.max_requests = max_requests
        self.window = float(window_seconds)
        self._clock = clock
        self._max_keys = max_keys
        self._hits: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def hit(self, key: str) -> tuple[bool, int]:
        """Register a request. Returns `(allowed, retry_after_seconds)`."""
        now = self._clock()
        with self._lock:
            bucket = self._hits.setdefault(key, deque())
            while bucket and now - bucket[0] >= self.window:
                bucket.popleft()
            if len(bucket) >= self.max_requests:
                retry_after = max(1, math.ceil(self.window - (now - bucket[0])))
                return False, retry_after
            bucket.append(now)
            if len(self._hits) > self._max_keys:
                self._purge(now)
            return True, 0

    def _purge(self, now: float) -> None:
        stale = [k for k, b in self._hits.items() if not b or now - b[-1] >= self.window]
        for k in stale:
            del self._hits[k]

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()
