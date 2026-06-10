"use client";

import FadeContent from "@/components/FadeContent";
import { useLanguage } from "@/components/LanguageProvider";

export function WhyMe() {
  const { locale, t } = useLanguage();

  return (
    <section className="border-y border-zinc-800/80 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeContent blur duration={800}>
          <h2 className="text-center text-3xl font-semibold tracking-tight text-white">
            {t.whyMe.title}
          </h2>
        </FadeContent>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.whyMe.points.map((point, i) => (
            <FadeContent key={`${locale}-${point.title}`} delay={i * 150} blur>
              <div className="text-center md:text-left">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sm font-bold text-sky-400 md:mx-0">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{point.text}</p>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
