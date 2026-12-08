export type Locale = "en" | "es";

export type ProjectSlug = "armonix" | "ardor" | "wissup" | "the-good-stove";

/** Facts that don't change between languages. */
export type ProjectBase = {
  slug: ProjectSlug;
  name: string;
  url: string;
  urlLabel: string;
  year?: string;
  stack: string[];
  cover: string;
  mobile: string;
  gallery: string[];
};

/** Language-specific copy for a project. */
export type ProjectCopy = {
  kind: string;
  summary: string;
  problem: string;
  role: string;
  features: string[];
  coverAlt: string;
  mobileAlt: string;
  galleryAlts: string[];
};

export type SmallProject = {
  name: string;
  kind: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  org?: string;
  text?: string;
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    work: string;
    services: string;
    about: string;
    experience: string;
    contact: string;
    skip: string;
    menu: string;
    close: string;
    mainLabel: string; // aria-label of the main nav
    mobileLabel: string; // aria-label of the mobile nav
    switchLabel: string; // visible label of the language switch
    switchName: string; // full name of the other language
    switchLang: Locale;
  };
  hero: {
    eyebrow: string;
    title: [string, string, string]; // before accent, accent (serif italic), after accent
    lead: string;
    ctaWork: string;
    ctaWhatsApp: string;
    ctaCv: string;
    whatsappMessage: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    lead: string;
    viewCase: string;
    visitSite: string;
    moreTitle: string;
    small: SmallProject[];
    projects: Record<ProjectSlug, ProjectCopy>;
  };
  services: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string; points: string[] }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stackTitle: string;
    stack: string[];
    languagesTitle: string;
    languages: { name: string; level?: string }[];
    educationTitle: string;
    education: TimelineItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: TimelineItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    whatsapp: string;
    whatsappMessage: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      invalid: string;
      honeypot: string;
    };
  };
  footer: {
    rights: string;
    cvEn: string;
    cvEs: string;
    backToTop: string;
  };
  caseStudy: {
    back: string;
    problem: string;
    role: string;
    stack: string;
    features: string;
    screens: string;
    live: string;
    next: string;
  };
};
