"use client";

import BlurText from "@/components/BlurText";
import { useLanguage } from "@/components/LanguageProvider";

export function Hero() {
  const { locale, t } = useLanguage();

  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <p className="mb-6 text-sm font-medium tracking-widest text-sky-400/80 uppercase">
        {t.hero.eyebrow}
      </p>

      <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
        <BlurText
          key={locale}
          text={t.hero.title}
          delay={80}
          animateBy="words"
          className="justify-center"
        />
      </h1>

      <p className="mt-6 max-w-xl text-lg text-zinc-400">
        {t.hero.descriptionBeforeClients}{" "}
        <span className="font-medium text-sky-400">{t.hero.attractsClients}</span>
        {t.hero.descriptionMiddle}{" "}
        <span className="font-medium text-sky-400">{t.hero.savesTime}</span>
        {t.hero.descriptionAfter}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#uslugi"
          className="inline-flex rounded-full border border-sky-500/60 px-7 py-3 text-sm font-medium text-sky-400 transition-colors hover:border-sky-400 hover:bg-sky-500/10 hover:text-sky-300"
        >
          {t.hero.cta}
        </a>
      </div>
    </section>
  );
}
