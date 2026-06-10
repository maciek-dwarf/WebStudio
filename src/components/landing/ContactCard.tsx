"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { contact } from "@/lib/contact";

export function ContactCard() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900/50 p-10 text-center">
      <p className="text-sm font-medium tracking-widest text-sky-400/80 uppercase">
        {t.contact.label}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
        {t.contact.title}
      </h2>
      <p className="mt-4 text-zinc-400">{t.contact.intro}</p>
      <p className="mt-4 text-sm leading-relaxed text-zinc-500">{t.contact.guidance}</p>
      <ul className="mx-auto mt-3 max-w-sm space-y-2 text-left text-sm leading-relaxed text-zinc-500">
        <li>
          <span className="font-medium text-zinc-400">{t.contact.websiteLabel}</span>{" "}
          {t.contact.websiteHint}
        </li>
        <li>
          <span className="font-medium text-zinc-400">{t.contact.automationLabel}</span>{" "}
          {t.contact.automationHint}
        </li>
      </ul>

      <div className="mt-8 space-y-2">
        <p className="text-lg font-semibold text-white">{contact.name}</p>
        <p className="text-sky-400">{contact.email}</p>
      </div>
    </div>
  );
}
