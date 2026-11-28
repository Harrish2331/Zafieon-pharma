import type { LifecycleStage, QualityPillar } from "./types";

/* ============================================================================
   IDENTITY
   ========================================================================== */

export const site = {
  name: "Zafieon Pharma",
  legalName: "ZAFIEON PHARMA",
  tagline: "Every Dose Matters",
  concept: "Precision in science. Care in every dose.",
  /**
   * The canonical origin. www, https, no trailing slash.
   *
   * Everything that emits an absolute URL reads it from here — canonical
   * tags, Open Graph, the sitemap, robots.txt and the structured data — so
   * the site states one address for itself everywhere. The deployment's own
   * zafieon-pharma.vercel.app address serves the same build and is redirected
   * to this one in next.config.ts rather than being left to compete with it.
   */
  url: "https://www.zafieonpharma.com",
  /**
   * Every written form of the name, for `alternateName` in the organization
   * schema. The point is disambiguation: a search for "Zafieon Pharma" was
   * resolving to similarly-spelled companies, and an entity that lists its own
   * spellings is harder to confuse with one that does not.
   */
  alternateNames: [
    "ZAFIEON PHARMA",
    "Zafieon Pharmaceuticals",
    "Zafieon",
  ],
  /**
   * The raster of the supplied horizontal lockup, for structured data and for
   * anything that cannot take an SVG. Generated from the official artwork by
   * `node tools/brandlogo.mjs` — rasterised, never redrawn.
   */
  logo: {
    src: "/brand/logo-zafieon-pharma.png",
    width: 1200,
    height: 257,
  },
  description:
    "Zafieon Pharma is a new-generation pharmaceutical company focused on women's health, working with qualified manufacturing partners to deliver products built on quality, science and responsible practice.",
  /**
   * The homepage title and description Zafieon approved on 29 November 2026.
   * Held here rather than in the route so the same wording can be reused
   * wherever the brand has to introduce itself in one line.
   */
  seoTitle: "Zafieon Pharma | Trusted Pharmaceutical Solutions",
  seoDescription:
    "Discover Zafieon Pharma, a pharmaceutical company delivering quality-driven healthcare solutions through trusted manufacturing partnerships and responsible practices.",
} as const;

/* ============================================================================
   NAVIGATION
   ========================================================================== */

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Our Focus", href: "/our-focus" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Zafieon Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Our Focus", href: "/our-focus" },
    { label: "Zafieon Insights", href: "/insights" },
    /* Industry news is reachable from the footer and from Insights rather
       than from the primary navigation, which Zafieon fixed at seven items. */
    { label: "Industry News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  portfolio: [
    { label: "All Products", href: "/products" },
    { label: "Nutraceuticals", href: "/products?category=nutraceutical" },
    { label: "Prescription", href: "/products?category=prescription" },
    { label: "Hormones", href: "/products?category=hormone" },
  ],
  standards: [
    { label: "Quality", href: "/quality" },
    { label: "Certifications", href: "/quality#certifications" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Manufacturing Partners", href: "/manufacturing#partners" },
  ],
} as const;

/* ============================================================================
   CONTACT
   Only what Zafieon has verified. Nothing here is invented — where a detail
   has not been supplied, `pending: true` renders an honest placeholder instead
   of a fabricated address or number.
   ========================================================================== */

export const contact = {
  email: { value: "info@zafieonpharma.com", pending: false },
  /**
   * Supplied by Zafieon on 31 October 2026 as "Zafieon Office Number",
   * 8838282151 — that name is `label`, and it is what the site prints above
   * the number rather than a generic "Telephone".
   *
   * `value` is for reading and `tel` is for dialling: a tel: href wants the
   * number in international form with no spaces, or a phone abroad cannot
   * route it. The +91 is India's code — both offices are in India and the
   * supplied ten digits are an Indian mobile series — and it is the one thing
   * here not taken verbatim from what Zafieon sent.
   */
  phone: {
    label: "Zafieon Office Number",
    value: "+91 88382 82151",
    tel: "+918838282151",
    pending: false,
  },
  /**
   * Both offices, as supplied by Zafieon. `lines` is rendered one line per
   * entry rather than as one string with commas, so the postal formatting
   * survives every column width instead of reflowing into a paragraph.
   */
  offices: [
    {
      id: "corporate",
      label: "Corporate Office",
      short: "Corp. Office",
      city: "Mumbai",
      lines: [
        "3rd Floor, Unit No. 4, Inspire, Main Road,",
        "G Block, BKC, Bandra Kurla Complex,",
        "Mumbai, Maharashtra – 400051.",
      ],
      /**
       * Supplied by Zafieon on 19 October 2026 and opened to check where it
       * goes before being published: it resolves to the Google listing for
       * "Awfis BKC Adani Inspire", Unit No. 4, 3rd Floor, Inspire BKC, Bandra
       * Kurla Complex, Mumbai 400051 — the same address as the line above, so
       * the label is accurate. The listing itself belongs to the building's
       * workspace operator rather than to Zafieon.
       */
      mapsUrl: "https://share.google/OHvZiG2RnKI5Pc2wG",
      mapsVerified: true,
    },
    {
      id: "registered",
      label: "Registered Office",
      short: "Reg. Office",
      city: "Chennai",
      lines: [
        "No: 1/1, 3rd Main Road, Mint Modern City,",
        "Chennai – 600021.",
      ],
      /**
       * Corrected by Zafieon on 19 October 2026 and opened to check where it
       * goes: it resolves to Zafieon Pharma's own Google listing — a
       * "Pharmaceutical company in Chennai, Tamil Nadu" at Mint Modern City,
       * No CS2, 1/1, Old Washermanpet, Chennai 600021, which is the
       * registered-office address above.
       *
       * The first link supplied (…MQ2g, one character longer) answered
       * share.google's own error page and is not this one. If this link ever
       * stops resolving, the same listing is reachable at
       * https://maps.google.com/?cid=4207767364672018297.
       */
      mapsUrl: "https://share.google/galcaQTS09mTWwMQ2",
      mapsVerified: true,
    },
  ],
} as const;

/* ============================================================================
   WHATSAPP
   Zafieon has not supplied a WhatsApp business number — `contact.phone` is
   still pending — so there is nothing to dial and no number is invented here.
   Fill `number` in with the business number in international format, digits
   only (e.g. "919876543210"), and the WhatsApp option appears on Contact and
   on the floating action; leave it empty and nothing renders at all.
   ========================================================================== */

export const whatsapp = {
  /** International format, digits only, no "+" and no spaces. */
  number: "",
  /** Pre-filled first message. Kept short; the visitor can replace it. */
  prefill:
    "Hello Zafieon Pharma, I would like to enquire about your products.",
  label: "Chat on WhatsApp",
} as const;

/** wa.me link, or null while no number is configured. */
export const whatsappHref = whatsapp.number
  ? `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.prefill)}`
  : null;

/* ============================================================================
   GOOGLE REVIEWS
   Both URLs come from Zafieon's own Google Business Profile — "Ask for
   reviews" gives the write link, and the profile gives the read link. Neither
   has been supplied, so both are empty and the section does not render. No
   rating, review count or review text is ever stated here: the only honest
   source for those is the Business Profile API, which needs Zafieon's own
   OAuth credentials.
   ========================================================================== */

export const googleReviews = {
  /** The profile's public reviews page, e.g. a g.page or maps.google URL. */
  readUrl: "",
  /** The "write a review" link from the Business Profile dashboard. */
  writeUrl: "",
} as const;

/**
 * Zafieon's social profiles, shown on the Contact page.
 *
 * `href` is the verified profile URL. An empty `href` means the profile link
 * has not been supplied yet: the icon is still shown, but it is not a link and
 * no placeholder URL is emitted. Add the URL here and it becomes a link.
 */
export type SocialId = "instagram" | "threads" | "facebook";

export const social: { id: SocialId; label: string; href: string }[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/zafieonpharma?stkn=MW55Z3JyOTNsdGE1ag==",
  },
  {
    id: "threads",
    label: "Threads",
    href: "https://www.threads.com/@zafieonpharma",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/61593976726278/?http_ref=eyJ0cyI6MTc4OTc5NzY3NTAwMCwiciI6IiJ9",
  },
];

/**
 * The Contact page's enquiry routes, in place of a form.
 *
 * Five departments, each with the address Zafieon published for it. Every one
 * is a real mailbox supplied by the client — nothing here is a guess, and the
 * page turns each into a `mailto:` link.
 */
export const connect = {
  eyebrow: "Let's connect",
  headline: ["How can we", "help you?"],
  body: "At ZAFIEON PHARMA, we believe meaningful partnerships begin with meaningful conversations. Whether you are a healthcare professional, distributor, business partner, supplier, or customer, our team is here to assist you.",
  strands: [
    {
      id: "general",
      label: "General Enquiries",
      body: "For general information about ZAFIEON PHARMA, our products, services, and company.",
      email: "info@zafieonpharma.com",
    },
    {
      id: "sales",
      label: "Sales & Business Development",
      body: "For product enquiries, business opportunities, distribution partnerships, and sales-related enquiries.",
      email: "sales@zafieonpharma.com",
    },
    {
      id: "purchase",
      label: "Purchase & Procurement",
      body: "For suppliers, procurement, manufacturing requirements, and purchase-related enquiries.",
      email: "purchase@zafieonpharma.com",
    },
    /* Corporate Enquiries was removed on 29 November 2026 at Zafieon's
       instruction, heading and all: the section existed to publish one named
       mailbox, so with that address withdrawn there was nothing left for it
       to carry. Corporate matters are not left unaddressed — General
       Enquiries above takes them. Administration stays as published. */
    {
      id: "administration",
      label: "Administration",
      body: "For administrative and organizational enquiries.",
      email: "afiathabusun.n@zafieonpharma.com",
    },
  ],
  cta: { label: "Get in Touch" },
} as const;

/* ============================================================================
   ZAFIEON INSIGHTS
   ========================================================================== */

export const insightsCopy = {
  hero: {
    eyebrow: "Zafieon Insights",
    line1: "Perspective from",
    line2: "inside the work.",
    body: "Notes on women's health, manufacturing quality and responsible pharmaceutical practice — written from what we do, not about what the market is doing.",
  },
  index: {
    eyebrow: "Zafieon Insights",
    headline: ["Perspective from", "inside the work."],
    body: "Short pieces on the decisions behind the portfolio: why we began in women's health, what qualifying a manufacturing partner actually involves, and why a nutraceutical is held to the same standard as everything else.",
    cta: { label: "Read Zafieon Insights", href: "/insights" },
  },
  disclosure:
    "Zafieon Insights carries Zafieon Pharma's own perspective on its focus, its quality framework and its manufacturing partnerships. It is not medical advice, it does not describe any product's indications, benefits or effects, and it is not a substitute for professional medical judgement.",
} as const;

/* ============================================================================
   HOME — the seven-beat story
   ========================================================================== */

export const home = {
  hero: {
    eyebrow: "Zafieon Pharma",
    line1: "Every Dose",
    line2: "Matters.",
    body: "ZAFIEON PHARMA is a new-generation pharmaceutical company founded with a clear purpose—to contribute to better healthcare through quality, science, innovation, and responsible practices.",
    primaryCta: { label: "Explore Products", href: "/products" },
    secondaryCta: { label: "Discover Zafieon", href: "/about" },
  },
  about: {
    eyebrow: "About Zafieon",
    headline: ["Building a Healthcare", "Organization for the Future."],
    body: [
      "ZAFIEON PHARMA is a new-generation pharmaceutical company founded with a clear purpose—to contribute to better healthcare through quality, science, innovation and responsible practices.",
      "Behind the company sits more than twelve years of pharmaceutical industry experience — a working understanding of healthcare needs and professional relationships — combined with a fresh vision and an entrepreneurial spirit.",
    ],
  },
  focus: {
    eyebrow: "Our Focus",
    headline: ["Focused on", "Women's Health."],
    body: "Zafieon Pharma is beginning its journey with a focused presence in women's health, with an emphasis on gynaecology, hormonal health, fertility and women's wellness.",
  },
  products: {
    eyebrow: "Featured Products",
    headline: ["Solutions Designed", "for Healthcare Needs."],
    body: "A focused portfolio spanning prescription and nutraceutical products, each manufactured by a qualified partner.",
  },
  quality: {
    eyebrow: "Quality & Trust",
    headline: ["Quality Built", "Into Every Dose."],
    body: "Our quality framework ensures that every product meets stringent standards across development, manufacturing and distribution.",
  },
  partners: {
    eyebrow: "Manufacturing Network",
    headline: ["Qualified", "Manufacturing Partners."],
    body: "At ZAFIEON PHARMA, we believe that quality begins long before a product reaches the patient. We work with carefully selected and qualified pharmaceutical manufacturing partners who share our commitment to quality, consistency, regulatory compliance, and responsible manufacturing practices.",
    cta: { label: "Explore Manufacturing", href: "/manufacturing" },
  },
  closing: {
    line1: "Every Dose",
    line2: "Matters.",
    body: "Building a trusted healthcare organization for today and a healthier tomorrow.",
    cta: { label: "Discover Zafieon", href: "/about" },
  },
} as const;

/* ============================================================================
   ABOUT
   ========================================================================== */

export const about = {
  hero: {
    eyebrow: "About Zafieon Pharma",
    line1: "Every Dose",
    line2: "Matters.",
    body: "A new-generation pharmaceutical company founded with a clear purpose—to contribute to better healthcare through quality, science, innovation, and responsible practices.",
  },
  story: {
    eyebrow: "Our Story",
    headline: ["A clear purpose,", "from the first dose."],
    body: [
      "ZAFIEON PHARMA was founded with a clear purpose: to contribute to better healthcare through quality, science, innovation and responsible practices.",
      "Behind the company sits more than twelve years of pharmaceutical industry experience—a working understanding of how the industry works, what healthcare professionals need, and how products move from a manufacturing line to the person who ultimately takes them.",
      "That experience is paired with something newer: a fresh vision, an entrepreneurial spirit, and no legacy assumptions about how a pharmaceutical organization has to operate.",
    ],
  },
  journey: {
    eyebrow: "Our Journey",
    headline: ["Beginning in", "women's health."],
    body: [
      "ZAFIEON PHARMA is beginning its journey with a focused presence in Women's Health, with an emphasis on areas such as gynaecology, hormonal health, fertility, and women's wellness.",
      "The long-term vision is to expand into multiple therapeutic divisions—building outward from a foundation of quality, qualified manufacturing partnerships and responsible practice rather than from scale alone.",
    ],
  },
  mission: {
    label: "Mission",
    body: "To deliver high-quality pharmaceutical products through reliable wholesale distribution, with a vision to grow into manufacturing and R&D.",
  },
  vision: {
    label: "Vision",
    body: "To become a leading pharma brand known for product integrity, innovation, and healthcare impact.",
  },
  values: [
    {
      id: "science",
      index: "01",
      title: "Science",
      body: "Sound science is the foundation of responsible pharmaceutical innovation.",
      image: "/images/about/science.webp",
      imageAlt:
        "A laboratory microscope in use, with molecular and formulation motifs overlaid",
    },
    {
      id: "quality",
      index: "02",
      title: "Quality",
      body: "Maintaining quality and consistency throughout products and processes.",
      image: "/images/about/quality.webp",
      imageAlt:
        "An analyst inspecting a filled vial against a quality control display on a packaging line",
    },
    {
      id: "integrity",
      index: "03",
      title: "Integrity",
      body: "Trust through transparency, ethical practices and responsible relationships.",
      image: "/images/about/integrity.webp",
      imageAlt:
        "Two people shaking hands in a laboratory, with governance and assurance motifs overlaid",
    },
    {
      id: "innovation",
      index: "04",
      title: "Innovation",
      body: "Seeking better ways to address changing healthcare needs.",
      image: "/images/about/innovation.webp",
      imageAlt:
        "A gloved hand holding a capsule, with research and data motifs overlaid",
    },
    {
      id: "people",
      index: "05",
      title: "People",
      body: "Behind every product is a healthcare professional, a partner and ultimately a person whose health matters.",
      image: "/images/about/people.webp",
      imageAlt:
        "A clinician in a white coat listening to an older patient, a hand resting on their shoulder",
    },
  ],
  commitment: {
    eyebrow: "Our Commitment",
    headline: ["Not simply a business.", "An organization."],
    body: [
      "At ZAFIEON PHARMA, we are not simply building a pharmaceutical business—we are building a long-term healthcare organization based on trust, responsibility, and meaningful partnerships.",
      "That commitment runs to quality and reliability in everything we supply; to the healthcare professionals who prescribe and dispense it; to the business partners who manufacture and distribute alongside us; and to the communities those products ultimately reach.",
    ],
  },
} as const;

/* ============================================================================
   QUALITY
   ========================================================================== */

export const quality = {
  hero: {
    eyebrow: "Quality",
    line1: "Quality is at the heart",
    line2: "of everything we do.",
    body: "At ZAFIEON PHARMA, we are committed to delivering products that meet stringent standards of quality, safety, efficacy and regulatory compliance. We work with carefully selected manufacturing partners and maintain a strong focus on quality throughout the product lifecycle.",
  },
  philosophy: {
    eyebrow: "Quality Philosophy",
    headline: ["Quality begins long before", "a product reaches the patient."],
    body: [
      "Quality is not a checkpoint at the end of a manufacturing line. It is a set of decisions made much earlier—about which partners to qualify, which standards to hold them to, how a product is documented, how it is packaged, and how reliably it can be supplied.",
      "Our role sits across that whole chain. We select and qualify manufacturing partners, maintain a focus on quality throughout the product lifecycle, and hold the same expectations across our prescription and nutraceutical ranges alike.",
    ],
  },
  pillars: [
    {
      id: "qualified-partners",
      title: "Qualified Partners",
      description:
        "Carefully selected manufacturing partners with appropriate capabilities and regulatory compliance.",
    },
    {
      id: "quality-assurance",
      title: "Quality Assurance",
      description:
        "A structured approach to maintaining consistency and product quality.",
    },
    {
      id: "quality-control",
      title: "Quality Control",
      description:
        "Appropriate testing and quality checks throughout the manufacturing process.",
    },
    {
      id: "regulatory-compliance",
      title: "Regulatory Compliance",
      description:
        "Commitment to applicable pharmaceutical regulations and manufacturing standards.",
    },
  ] satisfies QualityPillar[],
  lifecycle: [
    {
      id: "development",
      label: "Product Development",
      description:
        "Defining the product, its formulation and the standards it must meet.",
    },
    {
      id: "sourcing",
      label: "Sourcing",
      description:
        "Selecting and qualifying the manufacturing partner and material supply.",
    },
    {
      id: "manufacturing",
      label: "Manufacturing",
      description:
        "Production at a qualified facility under applicable manufacturing standards.",
    },
    {
      id: "testing",
      label: "Testing",
      description:
        "Appropriate quality checks and testing through the manufacturing process.",
    },
    {
      id: "documentation",
      label: "Documentation",
      description:
        "Batch records and product documentation maintained through the lifecycle.",
    },
    {
      id: "distribution",
      label: "Distribution",
      description:
        "Reliable supply to distributors, retailers and healthcare businesses.",
    },
  ] satisfies LifecycleStage[],
  certifications: {
    eyebrow: "Certifications",
    headline: ["Held by our", "manufacturing partners."],
    body: "The certifications below are held by the manufacturing partners named against them, as stated in the documentation each partner supplied. They are recorded here for transparency and are not presented as certifications held by Zafieon Pharma.",
    note: "Zafieon Pharma's own corporate certification records will be published here once finalised.",
  },
} as const;

/* ============================================================================
   MANUFACTURING
   ========================================================================== */

export const manufacturing = {
  hero: {
    eyebrow: "Manufacturing",
    line1: "Quality built",
    line2: "into every dose.",
    body: "At ZAFIEON PHARMA, we believe that quality begins long before a product reaches the patient. We work with carefully selected and qualified pharmaceutical manufacturing partners who share our commitment to quality, consistency, regulatory compliance, and responsible manufacturing practices.",
    film: {
      /* `/video/r2/…` is rewritten to `/video/…` — see next.config.ts. The
         prefix exists to dislodge browsers holding an earlier cut of the film
         under an `immutable` header; the files themselves are unprefixed. */
      src: "/video/r2/manufacturing.mp4",
      poster: "/video/r2/manufacturing-poster.webp",
      blurDataURL:
        "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAACwAwCdASoUAAsAPulgqU2pJaQiMAgBIB0JZwDImBjZa4moC05+AAD9Uz7pze6LKUj0U6MApv88WjDK2taRi63kVDHlQgAGQ/LnKH4C2/BhfAAA",
      /** Described for screen readers; the film carries no audio narration.
          Describes the BRANDED edit — 848x480, 15.33s — which is the file this
          page serves, and which ends on the Proluvia-AQ product reveal.

          Note for whoever changes this next: the client master held at
          source-assets/video/Video Project.mp4 (sha256 5e893df9…, 1920x1080,
          12.3s) is a DIFFERENT CUT with no carton footage in it at all. It was
          served here briefly and the product reveal disappeared from the page,
          which is what prompted this note. Sample the frames before swapping
          the file; a description of footage that is not there is worse than
          none, and so is a hero film that drops the product. */
      description:
        "Empty capsule shells in a tray, a gowned operator in a cleanroom, a vial under automated inspection, a robotic filling line, and a ZAFIEON PHARMA carton of Proluvia-AQ.",
    },
  },
  principles: [
    {
      id: "gmp",
      title: "Good Manufacturing Practice",
      body: "Partners are expected to manufacture under applicable Good Manufacturing Practice standards.",
    },
    {
      id: "regulatory",
      title: "Regulatory Requirements",
      body: "Compliance with the regulatory requirements applicable to each product and market.",
    },
    {
      id: "product-quality",
      title: "Product Quality",
      body: "Consistency of the finished product, batch to batch, across the portfolio.",
    },
    {
      id: "documentation",
      title: "Documentation",
      body: "Complete and traceable documentation maintained through manufacture.",
    },
    {
      id: "packaging",
      title: "Packaging",
      body: "Packaging that protects the product and carries accurate, compliant information.",
    },
    {
      id: "supply",
      title: "Supply Reliability",
      body: "Dependable supply, so that availability does not become the failure point.",
    },
    {
      id: "improvement",
      title: "Continuous Improvement",
      body: "An expectation of ongoing improvement in process and product quality.",
    },
    {
      id: "collaboration",
      title: "Collaboration",
      body: "Working relationships built for the long term rather than the transaction.",
    },
  ],
  directory: {
    eyebrow: "Partner Directory",
    headline: ["The network", "behind the portfolio."],
    body: "Each partner below manufactures under its own licences, certifications and quality systems. Select a partner to view its capabilities and the companies it manufactures for. Where a partner's corporate documentation has not yet reached us, the profile says so rather than filling the gap.",
  },
  presence: {
    eyebrow: "Global Presence",
    headline: ["Indian manufacturing,", "international reach."],
    body: "Zafieon Pharma's manufacturing partners are located across Himachal Pradesh, Punjab, Haryana, Gujarat and Pondicherry. Export reach shown below is that of the individual partner named, as stated in its own corporate documentation.",
  },
} as const;

/* ============================================================================
   LEGAL / DISCLOSURE
   ========================================================================== */

export const disclosures = {
  prescriptionGate: {
    title: "Prescription product information",
    body: "The following product is available on prescription only. Information about prescription medicines is intended for registered healthcare professionals and members of the pharmaceutical trade, and is provided for reference. It is not an advertisement, and it is not a substitute for professional medical advice, diagnosis or treatment.",
    confirm: "I am a healthcare professional or trade visitor",
    decline: "Take me back",
  },
  partnerBrands:
    "The companies listed below are stated, in this partner's own corporate documentation, to be companies it manufactures for. They are the manufacturing partner's relationships. Zafieon Pharma neither owns these brands nor claims any commercial relationship with them.",
  certifications:
    "Certifications shown are held by the manufacturing partner named, as stated in that partner's documentation. They are not certifications held by Zafieon Pharma.",
} as const;
