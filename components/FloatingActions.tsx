import { contact } from "@/lib/site-data";
import { PhoneIcon, WhatsappIcon } from "@/components/Icons";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={contact.phonePrimaryHref}
        className="focus-ring grid h-[52px] w-[52px] place-items-center rounded-full border border-white/20 bg-obsidian text-gold shadow-premium transition hover:-translate-y-1 hover:bg-midnight"
        aria-label="GENÇ HUKUK'u ara"
      >
        <PhoneIcon />
      </a>
      <a
        href={contact.whatsappPrimary}
        className="focus-ring grid h-[52px] w-[52px] place-items-center rounded-full bg-[#1fb45f] text-white shadow-premium transition hover:-translate-y-1 hover:bg-[#189a50]"
        aria-label="WhatsApp'tan yaz"
        target="_blank"
        rel="noreferrer"
      >
        <WhatsappIcon />
      </a>
    </div>
  );
}
