import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3 focus-ring rounded-full" aria-label="GENÇ HUKUK ana sayfa">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/[0.45] bg-gradient-to-br from-gold-soft via-gold to-[#8d6a2c] font-serif text-base font-black text-obsidian shadow-gold">
        GH
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-lg font-bold text-white transition-colors group-hover:text-gold-soft">
          GENÇ HUKUK
        </span>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/[0.56]">
          & Danışmanlık
        </span>
      </span>
    </Link>
  );
}
