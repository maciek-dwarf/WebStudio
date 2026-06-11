"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { contact } from "@/lib/contact";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="flex flex-col items-center gap-2 border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-500">
      <p>
        © {new Date().getFullYear()} WebStudio · {t.footer}
      </p>
      <a
        href={contact.portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-medium text-sky-400 transition-colors hover:text-sky-300"
      >
        {t.contact.portfolio}
        <span aria-hidden>↗</span>
      </a>
    </footer>
  );
}
