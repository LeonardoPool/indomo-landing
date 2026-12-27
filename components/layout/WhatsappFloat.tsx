import { WhatsappIcon } from "@/components/icons/SocialIcons";
import { SITE_CONTACT } from "@/data/site";

export function WhatsappFloat() {
  return (
    <a
      href={SITE_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="indomo-focus-ring fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-surface-charcoal text-ink-inverse transition-transform duration-200 hover:scale-105 md:h-16 md:w-16"
    >
      <WhatsappIcon className="h-7 w-7 md:h-8 md:w-8" />
    </a>
  );
}
