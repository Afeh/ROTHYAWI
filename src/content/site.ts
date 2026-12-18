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
  /** Longer paragraph shown in the expanded modal. */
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
  convener: "The Stella Odebode Initiative",
  tagline: "…Empower, Support, Transform",
  description:
    "ROTHYAWI empowers helpless youths and women in Nigeria through education, skills acquisition, advocacy and economic empowerment. Empower, Support, Transform.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://rothyawi-phi.vercel.app").replace(/\/$/, ""),
  logo: "/assets/logo.png",
  logoWebp: "/assets/logo.webp",
  logoAlt: "ROTHYAWI logo: a woman, girl and boy above an open hand",
  ogImage: "/assets/og-image.png",

  contact: {
    email: "rothyawi@gmail.com",
    instagramHandle: "@rothyawi",
    instagramUrl: "https://instagram.com/rothyawi",
    facebookUrl: "https://www.facebook.com/profile.php?id=61586652668672",
    address: "No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road, Ibadan, Oyo State, Nigeria",
    phone: "+234 803 489 1880",
    whatsapp: "+234 803 489 1880",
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
    label: "Reach Out to the Helpless Youth and Women Initiative",
    headline: "Together, we help youths and women stand on their own.",
    subheadline:
      "A society that thrives on excellence starts with hope, skills, and opportunity for every youth and woman.",
    primaryCta: "Donate Now",
    secondaryCta: "Get Involved",
    /** Path to a real photo in /public, e.g. "/assets/photos/hero.jpg". Empty = placeholder frame. */
    photo: "",
    photoAlt: "[PLACEHOLDER: photo — ROTHYAWI activity with youths and women]",
  },

  statement: {
    text: "Empower, Support, Transform: restoring hope, building skills, creating sustainable pathways.",
    playLabel: "Play our story",
    scrollCta: "Scroll down",
  },

  about: {
    label: "About Us",
    heading: "Who we are",
    paragraphs: [
      "The Stella Odebode Initiative, convener of the Reach Out to the Helpless Youth and Women Initiative, is a non-governmental organisation in Nigeria with a mission to provide a network resource centre that promotes youth programmes to engage in educational and vocational acquisition.",
      "The initiative also looks out for the family, as it aims to strengthen the family as a social institution. It also renders assistance to indigent but brilliant students by offering scholarships and awards.",
      "The Reach Out to the Helpless Youth and Women Initiative is born out of the desire to have a society that thrives on excellence.",
    ],
    checklist: [
      "Scholarships and awards for brilliant students",
      "Skills and vocational programmes for youth",
      "Strengthening the family",
    ],
    cta: "Donate Now",
    /** Optional real photo paths in /public. Empty = placeholder frames. */
    photos: ["", ""] as string[],
    photoAlts: [
      "[PLACEHOLDER: photo — ROTHYAWI programme or event]",
      "[PLACEHOLDER: photo — ROTHYAWI community activity]",
    ],
  },

  cornerBanner: {
    text: "Our door is always open to people who want to support each other",
    primaryCta: "Donate Now",
    secondaryCta: "Join Us Now",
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
    heading: "Six ways we reach out",
    intro:
      "Every youth and every woman deserves a real chance to stand on their own. Here is where we put our energy.",
    closing: {
      line: "Empower. Support. Transform.",
      cta: "Get involved",
    },
    areas: [
      {
        id: "education",
        title: "Education",
        description: "Scholarships and awards for brilliant students who lack the means.",
        details:
          "Talent does not wait for money. ROTHYAWI supports indigent but brilliant students through scholarships and awards, so that lack of means never decides how far a bright mind can go.",
        icon: "graduation",
      },
      {
        id: "skills-acquisition",
        title: "Skills Acquisition",
        description: "Practical learning that prepares young people for life and work.",
        details:
          "Through our network resource centre, we promote youth programmes that open doors to educational and vocational learning. The aim is simple: young people leave with skills they can use.",
        icon: "tools",
      },
      {
        id: "advocacy",
        title: "Advocacy",
        description: "A voice for youths and women who are too often unheard.",
        details:
          "Many helpless youths and women have no one speaking for them. We stand with them, raising their concerns and working to make society more protective and inclusive.",
        icon: "megaphone",
      },
      {
        id: "economic-empowerment",
        title: "Economic Empowerment",
        description: "Pathways from dependence to self-reliance.",
        details:
          "Lasting change means being able to provide for yourself and your family. Our economic empowerment programmes are built to help youths and women move towards independence and sustainable livelihoods.",
        icon: "coins",
      },
      {
        id: "family-strengthening",
        title: "Family Strengthening",
        description: "Stronger families make a stronger society.",
        details:
          "The family is the first place hope is built. We look out for families and work to strengthen the family as a social institution, because community starts at home.",
        icon: "home",
      },
      {
        id: "restoration-of-hope",
        title: "Restoration of Hope and Social Inclusion",
        description: "Hope restored, and a place for everyone.",
        details:
          "For someone who has been left behind, hope is where everything begins. We work to restore it, build skills, and create sustainable pathways so that no youth or woman is left outside society.",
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
        image: "",
      },
      {
        id: "programme-2",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
        image: "",
      },
      {
        id: "programme-3",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
        image: "",
      },
      {
        id: "programme-4",
        title: "[PLACEHOLDER: programme title]",
        date: "[PLACEHOLDER: date]",
        tag: "[PLACEHOLDER: tag]",
        summary: "[PLACEHOLDER: programme or event summary]",
        image: "",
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

  team: {
    label: "Our people",
    heading: "Meet our founder",
    intro:
      "ROTHYAWI is convened by Stella Odebode. More leadership profiles will be added when names, roles and photos are supplied.",
    founder: {
      name: "Stella Odebode",
      role: "Founder and Convener",
      photo: "[PLACEHOLDER: portrait of Stella Odebode]",
    },
    openings: [
      { id: "leader-1", placeholder: "[PLACEHOLDER: team member name and role]" },
      { id: "leader-2", placeholder: "[PLACEHOLDER: team member name and role]" },
    ],
    photoSlot: "[PLACEHOLDER: photo]",
  },

  testimonials: {
    // Flip to true once real testimonials are supplied.
    showTestimonials: false,
    label: "Voices",
    heading: "What people say",
    items: [] as { quote: string; name: string; role: string }[],
  },

  contactSection: {
    heading: "Contact us",
    intro: "Send a message, or reach us directly.",
    button: "Send message",
    privacy: "We use your details only to respond to your message.",
  },

  footer: {
    tagline: "…Empower, Support, Transform",
    aboutTitle: "About",
    quickLinksTitle: "Quick links",
    contactTitle: "Contact",
    galleryTitle: "Gallery",
    gallerySlots: 6,
    credit: "A Stella Odebode Initiative project",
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
