"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { useLanguage } from "@/components/LanguageProvider";
import TiltedCard from "@/components/TiltedCard";

export function Services() {
  const { locale, t } = useLanguage();

  return (
    <section id="uslugi" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <AnimatedContent distance={40} duration={0.7}>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              {t.services.title}
            </h2>
            <p className="mt-3 text-zinc-400">{t.services.subtitle}</p>
          </div>
        </AnimatedContent>

        <div className="grid gap-6 md:grid-cols-2">
          {t.services.items.map((service, i) => (
            <AnimatedContent key={`${locale}-${service.title}`} distance={50} delay={i * 0.1}>
              <TiltedCard className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                <span className="text-xs font-medium text-sky-400">{service.tag}</span>
                <h3 className="mt-3 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
