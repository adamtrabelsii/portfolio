import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Adam Trabelsi | Web developer & UI/UX designer in Madrid",
    description:
      "I design and build fast, modern websites and web apps for businesses. Next.js developer and UI/UX designer based in Madrid. Freelance since July 2024.",
  },
  nav: {
    work: "Work",
    services: "Services",
    about: "About",
    experience: "Experience",
    contact: "Contact",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    switchLabel: "ES",
    switchName: "Español",
    switchHref: "/es",
    switchLang: "es",
  },
  hero: {
    eyebrow: "Adam Trabelsi · Web developer & UI/UX designer · Madrid",
    title: ["I design and build ", "fast, modern", " websites and web apps for businesses."],
    lead: "From the first wireframe to the deployed product: interface design, Next.js development and the small details that turn visitors into clients.",
    ctaWork: "View work",
    ctaWhatsApp: "WhatsApp me",
    ctaCv: "Download CV",
    whatsappMessage: "Hi Adam, I saw your portfolio and I'd like to talk about a project.",
    photoAlt: "Portrait of Adam Trabelsi",
    facts: [
      { label: "Freelance", value: "since July 2024" },
      { label: "Based in", value: "Madrid, Spain" },
      { label: "Works in", value: "English, Spanish, French, Arabic" },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Client sites, templates and my own products.",
    lead: "Real projects, live today. Each one links to a short case study.",
    viewCase: "View case study",
    visitSite: "Visit site",
    moreTitle: "More templates",
    small: [
      {
        name: "The Old Quarter",
        kind: "Barbershop template",
        summary: "Website template for barbershops. Sold copies.",
        image: "/images/work/old-quarter/desktop-0.webp",
        imageAlt: "Home page of The Old Quarter barbershop template",
      },
      {
        name: "Lumen Eye Care",
        kind: "Optician template",
        summary: "Website template for opticians. Sold copies.",
        image: "/images/work/lumen/desktop-0.webp",
        imageAlt: "Home page of the Lumen Eye Care optician template",
      },
    ],
    projects: {
      armonix: {
        kind: "Client work",
        summary:
          "Multi-service company site for a Barcelona client, with a landing page per service and an admin portal to manage quote requests.",
        problem:
          "A Barcelona company offering many different services needed one site that presents each service clearly, collects quote requests, and gives the team a simple place to follow up on every lead.",
        role: "Design and full-stack development: site, admin portal, email and deployment.",
        features: [
          "Landing page for each service",
          "Admin portal: quote requests, lead status and visit scheduling",
          "One-click WhatsApp contact from each lead",
          "Excel export of leads",
          "Transactional email with Resend",
          "Full French version (i18n)",
          "GitHub to Vercel auto-deploy",
        ],
        coverAlt: "Armonix Group home page: renovation, cleaning, security and events in Barcelona",
        mobileAlt: "Armonix Group home page on a phone",
        galleryAlts: ["Armonix Group services overview", "Armonix Group cleaning services cards"],
      },
      ardor: {
        kind: "Premium template",
        summary:
          "Premium restaurant template with a dark editorial design: dishes, drinks and reservations. Sold on Gumroad.",
        problem:
          "Restaurants want a website that feels as considered as their food, without paying for a custom build.",
        role: "Design, development and a cinematic promo video for the launch.",
        features: [
          "Dark editorial design",
          "Dishes, drinks and full menu sections",
          "Reservations",
          "Sold on Gumroad (€39)",
          "Cinematic promo video I produced",
        ],
        coverAlt: "ARDOR restaurant template hero with large serif logotype",
        mobileAlt: "ARDOR restaurant template on a phone",
        galleryAlts: ["ARDOR story and figures section", "ARDOR menu section"],
      },
      wissup: {
        kind: "Co-founded agency",
        summary:
          "Web, mobile and promo-video agency for small businesses, co-founded with two partners. I designed and built the site.",
        problem:
          "A new agency for small businesses needed a site that shows its work and makes it easy to start a conversation, in English and French.",
        role: "Co-founder. Design and development of the agency site.",
        features: [
          "English and French versions",
          "Scroll animations with Framer Motion",
          "Portfolio of client work",
          "WhatsApp contact flow",
        ],
        coverAlt: "Wissup home page: We shoot it. We build it.",
        mobileAlt: "Wissup home page on a phone",
        galleryAlts: [
          "Wissup section about the businesses it works with",
          "Wissup client section",
          "Wissup services: video and web",
        ],
      },
      "the-good-stove": {
        kind: "Own product",
        summary: "My digital cookbook store, selling PDF ebooks and bundles.",
        problem: "I wanted my own online store to sell digital cookbooks directly, as single ebooks and bundles.",
        role: "Founder. Product, design and development.",
        features: [
          "Store for PDF ebooks and bundles",
          "Book previews before buying",
          "Checkout with Stripe",
        ],
        coverAlt: "The Good Stove store home page with cookbook covers",
        mobileAlt: "The Good Stove store on a phone",
        galleryAlts: ["The Good Stove book preview pages", "The Good Stove bundles and pricing"],
      },
    },
  },
  services: {
    eyebrow: "Services",
    title: "What I can do for you.",
    items: [
      {
        title: "Web development",
        text: "Web apps and sites built with Next.js and TypeScript, fast by default and easy to keep running.",
        points: ["Next.js apps", "Admin portals and dashboards", "Multilingual sites", "Transactional email"],
      },
      {
        title: "UI/UX design",
        text: "Interfaces designed from scratch, then built exactly as designed, with the same person on both sides.",
        points: ["Site structure", "Visual design", "Motion and interaction", "Responsive layouts"],
      },
      {
        title: "Small-business websites",
        text: "Websites for local businesses that bring in customers, not just page views.",
        points: ["Landing pages", "Booking", "WhatsApp lead flow"],
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "Designer and developer, in one person.",
    paragraphs: [
      "I'm Adam, a full-stack developer and UI/UX designer based in Madrid. I design the interface and write the code, so what you approve is what ships.",
      "I studied Computer Science & Multimedia at ISAMM in Tunis. Since July 2024 I've worked as a freelancer: client sites, website templates I sell online, an agency I co-founded, and my own products.",
      "Away from the screen, I play guitar.",
    ],
    stackTitle: "Stack",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "Framer Motion", "Resend", "Vercel"],
    languagesTitle: "Languages",
    languages: [
      { name: "Arabic" },
      { name: "French" },
      { name: "English" },
      { name: "Spanish", level: "C1" },
    ],
    educationTitle: "Education",
    education: [
      { period: "2020 – 2023", title: "Licence in Computer Science & Multimedia", org: "ISAMM, Tunis" },
      { period: "2024 – 2025", title: "Spanish, C1", org: "AIL Madrid" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I've worked.",
    items: [
      {
        period: "2026",
        title: "Founder",
        org: "Online businesses",
        text: "Building and running my own products, including The Good Stove.",
      },
      {
        period: "Jul 2024 – now",
        title: "Freelance web developer & UI/UX designer",
        text: "Websites and web apps for clients, plus premium templates sold online.",
      },
      { period: "Feb – Jun 2023", title: "Internship", org: "SeekMake" },
      { period: "Jun – Aug 2022", title: "Internship", org: "Vacancia Travels" },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build your next site.",
    lead: "Tell me about your project. WhatsApp is the fastest way to reach me, or send a message below.",
    whatsapp: "Message me on WhatsApp",
    whatsappMessage: "Hi Adam, I'd like to talk about a project.",
    form: {
      name: "Name",
      email: "Email",
      message: "Your project",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks, your message is on its way. I'll reply by email.",
      error: "Something went wrong. Please try WhatsApp or email instead.",
      invalid: "Please fill in your name, a valid email and a message.",
      honeypot: "Leave this field empty",
    },
  },
  footer: {
    rights: "Adam Trabelsi",
    cvEn: "CV (English)",
    cvEs: "CV (Spanish)",
    backToTop: "Back to top",
  },
  caseStudy: {
    back: "All work",
    problem: "The problem",
    role: "My role",
    stack: "Stack",
    features: "Key features",
    screens: "Screens",
    live: "Visit live site",
    next: "Next project",
  },
};
