"""Tiny in-memory sliding-window rate limiter (per process).

Good enough for a single-instance deployment. Behind several workers/instances
each one keeps its own counters; use a shared store (Redis, the reverse proxy,
etc.) if stricter limits are needed.
"""

import math
import threading
import time
from collections import OrderedDict, deque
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
        # Ordered by last activity (most recent at the end) so the memory bound
        # can evict the least recently seen clients first.
        self._hits: OrderedDict[str, deque[float]] = OrderedDict()
        self._lock = threading.Lock()

    def hit(self, key: str) -> tuple[bool, int]:
        """Register a request. Returns `(allowed, retry_after_seconds)`."""
        now = self._clock()
        with self._lock:
            bucket = self._hits.setdefault(key, deque())
            self._hits.move_to_end(key)
            self._expire(bucket, now)
            if len(bucket) >= self.max_requests:
                return False, self._retry_after(bucket, now)
            bucket.append(now)
            if len(self._hits) > self._max_keys:
                self._purge(now)
            return True, 0

    def check(self, key: str) -> tuple[bool, int]:
        """Like `hit` but without registering a request (e.g. count only failures)."""
        now = self._clock()
        with self._lock:
            bucket = self._hits.get(key)
            if not bucket:
                return True, 0
            self._expire(bucket, now)
            if len(bucket) >= self.max_requests:
                return False, self._retry_after(bucket, now)
            return True, 0

    def _expire(self, bucket: deque[float], now: float) -> None:
        while bucket and now - bucket[0] >= self.window:
            bucket.popleft()

    def _retry_after(self, bucket: deque[float], now: float) -> int:
        return max(1, math.ceil(self.window - (now - bucket[0])))

    def _purge(self, now: float) -> None:
        stale = [k for k, b in self._hits.items() if not b or now - b[-1] >= self.window]
        for k in stale:
            del self._hits[k]
        # Still too many active clients: evict the least recently seen ones so
        # memory stays bounded even under a flood of distinct addresses.
        while len(self._hits) > self._max_keys:
            self._hits.popitem(last=False)

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()
