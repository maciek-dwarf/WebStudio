"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { ContactCard } from "@/components/landing/ContactCard";

export function ContactSection() {
  return (
    <section id="kontakt" className="scroll-mt-24 px-6 py-24">
      <AnimatedContent distance={30} duration={0.6}>
        <ContactCard />
      </AnimatedContent>
    </section>
  );
}
