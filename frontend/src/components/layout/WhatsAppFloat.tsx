import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { SITE, whatsappHref } from "@/lib/site";

/**
 * Floating WhatsApp Business button (bottom-right, all pages).
 * Dark foreground on the WhatsApp green: #0b1230 on #25d366 ≈ 9.3:1 (white is only ~2:1).
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escríbenos por WhatsApp (${SITE.name})`}
      className="wa-fab group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-[#25d366] p-3.5 text-[#0b1230] shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:right-6 sm:bottom-6"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/40 [animation-duration:2.6s]" />
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-gothic text-sm font-semibold transition-all duration-500 group-hover:max-w-40 group-focus-visible:max-w-40 sm:inline">
        ¿Hablamos?
      </span>
    </a>
  );
}
