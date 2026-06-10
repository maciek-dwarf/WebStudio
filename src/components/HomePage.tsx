"use client";

import { ClickSparkPage } from "@/components/ClickSparkPage";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ContactSection } from "@/components/landing/ContactSection";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { WhyMe } from "@/components/landing/WhyMe";

export function HomePage() {
  return (
    <LanguageProvider>
      <ClickSparkPage>
        <div className="dark relative min-h-screen text-zinc-100">
          <div className="relative z-10">
            <SiteHeader />

            <main>
              <Hero />
              <Services />
              <WhyMe />
              <ContactSection />
            </main>

            <SiteFooter />
          </div>
        </div>
      </ClickSparkPage>
    </LanguageProvider>
  );
}
