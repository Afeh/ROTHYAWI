// ─────────────────────────────────────────────────────────────────────────────
// ROTHYAWI — single content file
// Edit copy, links, video modes and placeholders here. Components read from
// this object only, so the client can update the site without touching code.
// Anything shown as [PLACEHOLDER: …] is an unknown that must be confirmed.
// ─────────────────────────────────────────────────────────────────────────────

export type VideoMode = "file" | "facebook" | "fallback";

export interface VideoItem {
  id: string;
  /** Title shown on the card and in the modal. */
  title: string;
  /** Short caption under the title. */
  caption: string;
  /**
   * How to play this video:
   *  - "file":     host an MP4 locally (public/assets/videos/…) or on a CDN.
   *  - "facebook": embed via the Facebook Video Plugin (needs a canonical URL).
   *  - "fallback": poster card that opens the original Facebook link in a new tab.
   */
  mode: VideoMode;
  /** For mode "file": path to the MP4, e.g. "/assets/videos/video-a.mp4". */
  src?: string;
  /** For mode "file": poster image path in /public. */
  poster?: string;
  /** For mode "facebook": canonical facebook.com/.../videos/<id> URL. */
  facebookEmbedUrl?: string;
  /** Always available: the original Facebook link (fallback + "Open on Facebook"). */
  originalUrl: string;
  /** Poster image for the card. If omitted a styled placeholder is shown. */
  cardPoster?: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  /** Longer text shown in the expanded modal. Placeholder until supplied. */
  details: string;
  icon: "graduation" | "tools" | "megaphone" | "coins" | "home" | "sprout";
}

export interface ProgramCard {
  id: string;
  title: string;
  date: string;
  tag: string;
  summary: string;
  image?: string;
}

export const site = {
  name: "ROTHYAWI",
  fullName: "Reach Out to the Helpless Youth and Women Initiative",
  convener: "The Stella Adebodé Initiative",
  tagline: "…Empower, Support, Transform",
  description:
    "ROTHYAWI empowers helpless youths and women in Nigeria through education, skills acquisition, advocacy and economic empowerment. Empower, Support, Transform.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rothyawi.example",
  logo: "/assets/logo.png",
  logoWebp: "/assets/logo.webp",
  logoAlt: "ROTHYAWI logo: a woman, girl and boy above an open hand",
  ogImage: "/assets/og-image.png",

  contact: {
    email: "rothyawi@gmail.com",
    instagramHandle: "@rothyawi",
    instagramUrl: "https://instagram.com/rothyawi",
    // Unknown details — show as styled placeholders and list in PLACEHOLDERS.md
    facebookUrl: null as string | null,
    address: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null,
  },

  nav: [
    { id: "about", label: "About" },
    { id: "mission", label: "Mission & Vision" },
    { id: "focus", label: "Focus Areas" },
    { id: "videos", label: "Videos" },
    { id: "programmes", label: "Programmes" },
    { id: "scholarship", label: "Scholarship" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    eyebrow: "Reach Out to the Helpless Youth and Women Initiative",
    words: ["Empower.", "Support.", "Transform."],
    subheadline:
      "A society that thrives on excellence starts with hope, skills, and opportunity for every youth and woman.",
    primaryCta: "Donate",
    secondaryCta: "Watch our story",
    tertiaryCta: "Become a volunteer",
  },

  marquee: [
    "Education",
    "Skills",
    "Advocacy",
    "Economic Empowerment",
    "Family",
    "Hope",
    "Self-reliance",
    "Social Inclusion",
    "Sustainable Development",
  ],

  about: {
    heading: "Who we are",
    paragraphs: [
      "The Stella Adebodé Initiative, convener of the Reach Out to the Helpless Youth and Women Initiative, is a non-governmental organisation in Nigeria with a mission to provide a network resource centre that promotes youth programmes to engage in educational and vocational acquisition.",
      "The initiative also looks out for the family, as it aims to strengthen the family as a social institution. It also renders assistance to indigent but brilliant students by offering scholarships and awards.",
      "The Reach Out to the Helpless Youth and Women Initiative is born out of the desire to have a society that thrives on excellence.",
    ],
  },

  missionVision: {
    label: "ROTHYAWI",
    email: "rothyawi@gmail.com",
    mission: {
      title: "MISSION",
      icon: "target" as const,
      bullets: [
        "To empower helpless youths & women through Education, Skills Acquisition, Advocacy and Economic empowerment programs, that promote Self-reliance, social inclusion, and Sustainable development",
        "Restoration of hope, building skills and creating sustainable pathways in the society",
      ],
    },
    vision: {
      title: "VISION",
      icon: "eye" as const,
      // Missing space after "protected," fixed for readability (see PLACEHOLDERS.md).
      text: "To build a society where helpless youths and women are empowered, protected, and supported to become confident and self-reliant with opportunities to thrive and reach full potentials",
    },
  },

  focus: {
    heading: "Focus Areas",
    intro: "Where we put our energy — taken directly from our mission.",
    areas: [
      {
        id: "education",
        title: "Education",
        description: "Scholarships and awards for indigent but brilliant students.",
        details: "[PLACEHOLDER: programme details]",
        icon: "graduation",
      },
      {
        id: "skills-acquisition",
        title: "Skills Acquisition",
        description:
          "Vocational and educational programmes for youth through a network resource centre.",
        details: "[PLACEHOLDER: programme details]",
        icon: "tools",
      },
      {
        id: "advocacy",
        title: "Advocacy",
        description: "Standing up for helpless youths and women.",
        details: "[PLACEHOLDER: programme details]",
        icon: "megaphone",
      },
      {
        id: "economic-empowerment",
        title: "Economic Empowerment",
        description: "Pathways to self-reliance.",
        details: "[PLACEHOLDER: programme details]",
        icon: "coins",
      },
      {
        id: "family-strengthening",
        title: "Family Strengthening",
        description: "Strengthening the family as a social institution.",
        details: "[PLACEHOLDER: programme details]",
        icon: "home",
      },
      {
        id: "restoration-of-hope",
        title: "Restoration of Hope & Social Inclusion",
        description: "Sustainable pathways in society.",
        details: "[PLACEHOLDER: programme details]",
        icon: "sprout",
      },
    ] satisfies FocusArea[],
  },

  impact: {
    // Flip to true once real figures are supplied.
    showImpact: false,
    heading: "Our Impact",
    note: "[PLACEHOLDER: impact figures]",
    counters: [
      { id: "youths", value: 0, placeholder: "0000", label: "Youths reached" },
      { id: "women", value: 0, placeholder: "0000", label: "Women supported" },
      { id: "scholarships", value: 0, placeholder: "0000", label: "Scholarships awarded" },
      { id: "programmes", value: 0, placeholder: "0000", label: "Programmes held" },
    ],
  },

  videos: {
    heading: "See Our Work",
    subheading: "Our story, in our own words.",
    // Titles and captions are placeholders until the client supplies them.
    items: [
      {
        id: "video-a",
        title: "[PLACEHOLDER: video title]",
        caption: "[PLACEHOLDER: video caption]",
        mode: "fallback",
        src: "",
        poster: "",
        facebookEmbedUrl: "",
        originalUrl: "https://www.facebook.com/share/r/1A6GxxQAqQ/",
        cardPoster: "",
      },
      {
        id: "video-b",
        title: "[PLACEHOLDER: video title]",
        caption: "[PLACEHOLDER: video caption]",
        mode: "fallback",
        src: "",
        poster: "",
        facebookEmbedUrl: "",
        originalUrl: "https://www.facebook.com/share/r/1CtPHg4gTo/",
        cardPoster: "",
      },
    ] satisfies VideoItem[],
  },

  programmes: {
    heading: "Programmes & Updates",
    intro: "[PLACEHOLDER: programme or event cards]",
    cards: [
      {
        id: "programme-1",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
      },
      {
        id: "programme-2",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
      },
      {
        id: "programme-3",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
      },
      {
        id: "programme-4",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
      },
    ] satisfies ProgramCard[],
  },

  scholarship: {
    headline: "Brilliant minds should never be stopped by lack of means.",
    body: "ROTHYAWI renders assistance to indigent but brilliant students by offering scholarships and awards.",
    cta: "Enquire about scholarships",
    subject: "Scholarship enquiry",
    note: "[PLACEHOLDER: eligibility criteria, dates and award amounts]",
  },

  getInvolved: {
    heading: "Get Involved",
    intro: "There is a place for you in this work.",
    tabs: [
      { id: "donate", label: "Donate" },
      { id: "volunteer", label: "Volunteer" },
      { id: "partner", label: "Partner / Sponsor" },
    ] as const,
    donate: {
      copy: "Every contribution restores hope.",
      amounts: [
        { label: "₦2,000", value: 2000 },
        { label: "₦5,000", value: 5000 },
        { label: "₦10,000", value: 10000 },
        { label: "Custom", value: null },
      ],
      frequencies: [
        { id: "one-time", label: "One-time" },
        { id: "monthly", label: "Monthly" },
      ] as const,
      button: "Continue to donate",
      /**
       * Payment is not live yet. provider options:
       *  - "bank":       show bank details (placeholders) in a modal.
       *  - "paystack":   future integration (add link in paymentLink).
       *  - "flutterwave": future integration (add link in paymentLink).
       */
      provider: "bank" as "bank" | "paystack" | "flutterwave",
      paymentLink: "",
      bank: {
        bankName: "[PLACEHOLDER: bank name]",
        accountName: "[PLACEHOLDER: account name]",
        accountNumber: "[PLACEHOLDER: account number]",
      },
      modalTitle: "Donate to ROTHYAWI",
      modalNote:
        "[PLACEHOLDER: bank name / account name / account number] — please confirm these details before publishing.",
    },
    volunteer: {
      copy: "Give your time and skills to young people and women in Nigeria.",
      interestLabel: "Area of interest",
      interests: [
        "Education",
        "Skills Acquisition",
        "Advocacy",
        "Economic Empowerment",
        "Family Strengthening",
        "Restoration of Hope & Social Inclusion",
        "Other",
      ],
      button: "Join as a volunteer",
    },
    partner: {
      copy: "Work with us as an organisation, business, or sponsor.",
      button: "Send partnership enquiry",
    },
  },

  contactSection: {
    heading: "Contact us",
    intro: "Send a message, or reach us directly.",
    button: "Send message",
    privacy: "We use your details only to respond to your message.",
  },

  footer: {
    tagline: "…Empower, Support, Transform",
    quickLinksTitle: "Explore",
    contactTitle: "Reach us",
    credit: "A Stella Adebodé Initiative project",
  },

  forms: {
    privacy: "We use your details only to respond to your message.",
    successTitle: "Thank you!",
    successContact: "Your message has been sent. We will get back to you soon.",
    successVolunteer: "Thank you for offering your time. We will contact you soon.",
    successPartner: "Thank you for your interest in partnering with us. We will contact you soon.",
    errorTitle: "Message not sent",
    errorFallback: "Something went wrong. Please try again, or email us directly.",
    subjects: [
      "General enquiry",
      "Scholarship enquiry",
      "Volunteering",
      "Partnership / Sponsorship",
      "Donation",
      "Other",
    ],
  },
};

export type Site = typeof site;
