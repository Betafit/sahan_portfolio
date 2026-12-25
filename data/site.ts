// ─────────────────────────────────────────────────────────────
//  ALL WEBSITE CONTENT LIVES HERE.
//  Everything below is sample data. Replace it with real details.
//  Photos: put files in /public/images and set the `src` paths,
//  e.g. src: "/images/hero.jpg". Leave src empty ("") to show a placeholder.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: "Beta & Performance",

  // Business logo (optional). Put the file in /public/images and set the path,
  // e.g. "/images/logo.png". Leave both "" to show the brand name as text instead.
  //   onDark:  version that looks good on a dark background (usually a white/light logo)
  //   onLight: version for light mode (usually a dark logo). If you only have one
  //            logo, put the same file in both.
  logo: { onDark: "", onLight: "" },
  name: "Sahan Hiddalarachchi",
  tagline: "Sahan Hiddalarachchi · Personal trainer · Actor · London",
  url: "https://www.yourdomain.co.uk",
  seoDescription:
    "London personal trainer and actor. 1:1 training, 12-week transformations, online coaching and role-specific body prep for actors.",

  hero: {
    headlineLine1: "Train like",
    headlineLine2: "the lead role.",
    intro:
      "I help busy Londoners get strong, lean and confident, and I prepare actors for the physical demands of screen and stage. Coaching built on ten years in the gym and on set.",
    badgeSmall: "Now taking clients",
    badgeBig: "January 2027 spaces",
    image: { src: "", alt: "Sahan Hiddalarachchi portrait" },
  },

  stats: [
    { value: "10+", label: "Years coaching" },
    { value: "300+", label: "Clients trained" },
    { value: "25", label: "Screen and stage credits" },
    { value: "L3", label: "CIMSPA-certified PT" },
  ],

  training: {
    intro:
      "Strength, fat loss and mobility programmes that fit around real life. Train in person in East London, or with me online from anywhere in the UK.",
    packages: [
      {
        label: "1:1 sessions",
        price: "£60",
        unit: "/ session",
        prefix: "",
        description:
          "60-minute coached sessions with a tailored plan, form coaching and progress tracking.",
        features: ["Free first consultation", "Block of 10 for £550", "Gym or outdoor sessions"],
        featured: false,
      },
      {
        label: "Most popular · 12-week transformation",
        price: "£640",
        unit: "/ 12 weeks",
        prefix: "",
        description:
          "Two sessions a week, a nutrition plan, weekly check-ins and body-composition reviews.",
        features: ["24 coached sessions", "Custom meal guidance", "WhatsApp support"],
        featured: true,
      },
      {
        label: "Actor body prep",
        price: "£850",
        unit: "",
        prefix: "from ",
        description:
          "Role-specific conditioning for castings, fight scenes and shoots, planned around your schedule.",
        features: ["Built to a shoot date", "Stunt and movement prep", "Discreet, flexible hours"],
        featured: false,
      },
    ],
    online: {
      title: "Online coaching",
      text: "app-based programme and monthly video calls, £120 / month",
    },
    image: { src: "", alt: "Sahan coaching a client" },
    steps: [
      { title: "Free consult.", text: "A 20-minute call about your goals, history and schedule." },
      { title: "Assessment.", text: "Movement screen, strength baseline and a plan built just for you." },
      { title: "Train and track.", text: "Coached sessions, weekly check-ins and results you can measure." },
    ],
  },

  acting: {
    intro:
      "Drama-school-trained actor working across TV, film, theatre and commercials. Playing age 25–35, 6'1\", London-based with a full UK driving licence.",
    // Paste a YouTube or Vimeo *embed* link to show the showreel video,
    // e.g. "https://www.youtube.com/embed/VIDEO_ID". Leave "" for a placeholder.
    showreelEmbedUrl: "",
    headshot: { src: "", alt: "Sahan Hiddalarachchi headshot" },
    credits: [
      { title: "The Long Way Home", type: "TV drama", role: "Supporting · 2026" },
      { title: "Northern Line", type: "Feature film", role: "Lead · 2025" },
      { title: "Glass Houses", type: "Theatre", role: "Tom · 2025" },
      { title: "National sportswear campaign", type: "Commercial", role: "Featured · 2024" },
    ],
    skills:
      "Stage combat (BADC) · Boxing · Horse riding · Accents: RP, London, Northern · Swimming · Football",
    agent: "[Agent name], [Agency name]",
    spotlightPin: "[0000-0000-0000]",
  },

  // Replace with REAL reviews only. Never publish made-up testimonials.
  reviews: [
    { quote: "Sample review: replace with a real client quote about their results and what training with Sahan was like.", name: "[Client name]", detail: "12-week transformation" },
    { quote: "Sample review: replace with a quote from an actor he prepared for a role, castings or a shoot.", name: "[Client name]", detail: "Actor body prep" },
    { quote: "Sample review: replace with a quote from a director, coach or long-term 1:1 client.", name: "[Client name]", detail: "1:1 sessions" },
  ],

  contact: {
    intro: "Book a free 20-minute consultation, or send a casting enquiry. I reply within one working day.",
    email: "sahanbetafit@gmail.com",
    phone: "07700 900123",
    location: "Shoreditch & Hackney, London · Online UK-wide",
    interests: [
      "1:1 personal training",
      "12-week transformation",
      "Actor body prep",
      "Online coaching",
      "Casting or acting enquiry",
    ],
  },

  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "TikTok", href: "https://tiktok.com/" },
    { label: "Spotlight", href: "https://www.spotlight.com/" },
  ],

  footerNote: "Fully insured · CIMSPA Level 3 · Equity member",
};
