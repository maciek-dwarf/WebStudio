"use client";

import Link from "next/link";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteHeader() {
  const { t } = useLanguage();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-tight text-white">
          WebStudio
        </Link>
        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <nav className="hidden gap-6 sm:flex">
            <a href="#uslugi" className="hover:text-white">
              {t.nav.services}
            </a>
            <a href="#kontakt" className="hover:text-white">
              {t.nav.contact}
            </a>
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
