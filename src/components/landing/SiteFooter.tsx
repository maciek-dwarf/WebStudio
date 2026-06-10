"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-800 px-6 py-8 text-center text-sm text-zinc-500">
      © {new Date().getFullYear()} WebStudio · {t.footer}
    </footer>
  );
}
