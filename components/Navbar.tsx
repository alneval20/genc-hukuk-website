"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, navItems } from "@/lib/site-data";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-obsidian/[0.78] backdrop-blur-2xl">
      <div className="premium-container flex min-h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex" aria-label="Ana menü">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-gold text-obsidian" : "text-white/[0.72] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contact.phonePrimaryHref}
            className="focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-gold/[0.35] px-4 text-sm font-bold text-gold-soft transition hover:border-gold hover:bg-gold/10"
          >
            <PhoneIcon className="h-4 w-4" />
            Hemen Ara
          </a>
        </div>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] text-white lg:hidden"
          aria-label="Menüyü aç veya kapat"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-obsidian/[0.96] px-4 pb-5 pt-2 lg:hidden">
          <nav className="premium-container grid gap-2" aria-label="Mobil menü">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="focus-ring rounded-2xl border border-white/[0.08] px-4 py-3 text-sm font-semibold text-white/[0.78] transition hover:border-gold/40 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={contact.phonePrimaryHref}
              className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gold px-5 py-3 text-sm font-black text-obsidian"
            >
              <PhoneIcon className="h-4 w-4" />
              Hemen Ara
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
