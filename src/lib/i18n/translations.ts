export type Locale = "pl" | "en";

export const translations = {
  pl: {
    meta: {
      title: "WebStudio — Strony www i automatyzacja AI",
      description:
        "Tworzenie stron internetowych i automatyzacja AI dla małych firm w Polsce. Strony firmowe, sklepy, landing page oraz chatboty i integracje.",
    },
    nav: {
      services: "Usługi",
      contact: "Kontakt",
    },
    hero: {
      eyebrow: "Strony www · Automatyzacja AI · Polska",
      title: "Strony internetowe i automatyzacja AI",
      descriptionBeforeClients: "Potrzebujesz strony, która",
      attractsClients: "przyciąga klientów",
      descriptionMiddle: ", albo procesów, które",
      savesTime: "oszczędzają czas",
      descriptionAfter:
        "? Bez agencji, bez chaosu — jeden kontakt, jasna wycena.",
      cta: "Zobacz usługi",
    },
    services: {
      title: "Co mogę dla Ciebie zrobić",
      subtitle:
        "Dwie ścieżki — strona internetowa albo automatyzacja AI. Wybierz to, czego naprawdę potrzebujesz.",
      items: [
        {
          tag: "Strony www",
          title: "Tworzenie stron www",
          description:
            "Strony firmowe, sklepy online i landing page. Szybko, responsywnie i pod Twoją markę — od wizytówki po sprzedaż w internecie.",
        },
        {
          tag: "Automatyzacja",
          title: "Automatyzacja AI",
          description:
            "Chatboty, integracje, raporty i powtarzalne zadania. Mniej ręcznej pracy, więcej czasu na rozwój firmy.",
        },
      ],
    },
    whyMe: {
      title: "Dlaczego małe firmy wybierają współpracę ze mną",
      points: [
        {
          title: "Jeden kontakt",
          text: "Projekt, wdrożenie i wsparcie — strona lub automatyzacja AI, bez przekazywania między działami.",
        },
        {
          title: "Praktycznie, nie teoretycznie",
          text: "Rozwiązania dopasowane do małej firmy: prosta strona albo AI, które naprawdę używasz na co dzień.",
        },
        {
          title: "Jasna wycena",
          text: "Wiesz, za co płacisz, zanim zaczniemy. Bez ukrytych kosztów — niezależnie od wybranej usługi.",
        },
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Porozmawiajmy o Twoim projekcie",
      intro:
        "Napisz, czym się zajmujesz i czego potrzebujesz — strony, automatyzacji AI, czy obu. Odpowiem w ciągu 24 godzin.",
      guidance:
        "W wiadomości opisz proszę swoje oczekiwania — ułatwi mi to przygotowanie trafnej propozycji i wyceny.",
      websiteLabel: "Strona www:",
      websiteHint:
        "czy ma być statyczna (wizytówka, landing page) czy dynamiczna (blog, panel, sklep online) — opcjonalnie link do strony, która jest dla Ciebie wzorem.",
      automationLabel: "Automatyzacja AI:",
      automationHint:
        "jaki proces chcesz usprawnić — np. obsługa zapytań, raporty, integracja z e-mailem lub CRM.",
      portfolio: "Zobacz moje projekty",
    },
    footer: "Strony www i automatyzacja AI",
    language: {
      label: "Język",
      pl: "Polski",
      en: "English",
      ariaLabel: "Wybierz język",
    },
  },
  en: {
    meta: {
      title: "WebStudio — Websites & AI automation",
      description:
        "Website development and AI automation for small businesses. Business sites, online stores, landing pages, chatbots, and integrations.",
    },
    nav: {
      services: "Services",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Websites · AI automation · Poland",
      title: "Websites and AI automation",
      descriptionBeforeClients: "Need a website that",
      attractsClients: "attracts clients",
      descriptionMiddle: ", or processes that",
      savesTime: "save time",
      descriptionAfter:
        "? No agency overhead, no chaos — one point of contact, clear pricing.",
      cta: "View services",
    },
    services: {
      title: "What I can do for you",
      subtitle:
        "Two paths — a website or AI automation. Choose what you actually need.",
      items: [
        {
          tag: "Websites",
          title: "Website development",
          description:
            "Business sites, online stores, and landing pages. Fast, responsive, and on-brand — from a simple brochure site to selling online.",
        },
        {
          tag: "Automation",
          title: "AI automation",
          description:
            "Chatbots, integrations, reports, and repetitive tasks. Less manual work, more time to grow your business.",
        },
      ],
    },
    whyMe: {
      title: "Why small businesses work with me",
      points: [
        {
          title: "One point of contact",
          text: "Design, delivery, and support — website or AI automation, without being passed between departments.",
        },
        {
          title: "Practical, not theoretical",
          text: "Solutions sized for small businesses: a straightforward site or AI you will actually use day to day.",
        },
        {
          title: "Clear pricing",
          text: "You know what you are paying for before we start. No hidden costs — whichever service you choose.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's talk about your project",
      intro:
        "Tell me what you do and what you need — a website, AI automation, or both. I will reply within 24 hours.",
      guidance:
        "In your message, please describe your expectations — it will help me prepare a relevant proposal and quote.",
      websiteLabel: "Website:",
      websiteHint:
        "whether you need a static site (brochure, landing page) or a dynamic one (blog, admin panel, online store) — optionally a link to a site you like as a reference.",
      automationLabel: "AI automation:",
      automationHint:
        "which process you want to improve — e.g. handling inquiries, reports, integration with email or a CRM.",
      portfolio: "View my projects",
    },
    footer: "Websites & AI automation",
    language: {
      label: "Language",
      pl: "Polski",
      en: "English",
      ariaLabel: "Choose language",
    },
  },
} as const;

export type TranslationKey = (typeof translations)["pl"];
