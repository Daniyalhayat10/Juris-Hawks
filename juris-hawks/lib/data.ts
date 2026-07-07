export const firm = {
  name: "Juris Hawks",
  tagline: "Advocates & Corporate Counsel",
  founder: "Ali Raza Rao",
  founderTitle: "Advocate High Court · Senior Partner",
  phone: "0342 1000004",
  phoneHref: "tel:+923421000004",
  whatsappHref: "https://wa.me/923421000004",
  email: "alirazarao@live.com",
  address: "Office 34, Main Johar Road, near PSO, F-8 Markaz, Islamabad",
  intro:
    "We are a leading Pakistani law firm delivering strategic excellence in Criminal Law, Customs, Constitutional, Corporate, and allied practice areas. With a proven track record before the Supreme Court, High Courts, and specialized tribunals, we protect rights, resolve complex disputes, and secure results for clients nationwide.",
  introSecondary:
    "Our team combines sharp legal insight with genuine client focus, making justice accessible, responsive and effective for every client who walks through our door.",
};

export const courts = [
  { name: "Islamabad High Court (IHC)", href: "https://ihc.gov.pk/" },
  { name: "Lahore High Court", href: "https://lhc.gov.pk/" },
  { name: "Peshawar High Court", href: "https://peshawarhighcourt.gov.pk/" },
  { name: "Sindh High Court (Karachi)", href: "https://sindhhighcourt.gov.pk/" },
];

export type PracticeArea = {
  slug: string;
  title: string;
  eyebrow: string;
  short: string;
  detail: string[];
  tiers?: { label: string; items: string[] }[];
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "criminal-law",
    title: "Criminal Law",
    eyebrow: "Core Practice",
    short:
      "Our founding practice — from trial courts to specialised anti-terrorism benches — built on a chain of case wins, not just case counts.",
    detail: [
      "Criminal defence is where Juris Hawks was built, and it remains the backbone of the firm. We appear daily before Session Courts, Trial Courts and Magistrate Courts across Islamabad and the wider Punjab region, and we escalate into specialised forums when a matter demands it.",
      "Beyond the courtroom, our cyber crime practice is one of our most requested services, covering PECA offences and matters before the Special Courts (PECA), where digital evidence and procedure require a very different kind of preparation than a conventional criminal file.",
    ],
    tiers: [
      {
        label: "Tier 1 — General Criminal Matters",
        items: ["Session Courts", "Trial Courts", "Magistrate Courts"],
      },
      {
        label: "Tier 2 — Notable & High-Profile Cases",
        items: [
          "Anti-Terrorism Courts (ATC)",
          "Federal Investigation Agency (FIA) — including PECA cyber crime matters",
          "Anti-Narcotics & Drugs cases",
        ],
      },
      {
        label: "Tier 3 — Case Briefs & Details",
        items: ["Dedicated case-brief archive with summaries of notable proceedings"],
      },
    ],
  },
  {
    slug: "customs-and-corporate",
    title: "Customs & Corporate",
    eyebrow: "Commercial Practice",
    short:
      "Customs valuations, detentions and appeals alongside company formation, contracts and corporate governance.",
    detail: [
      "Our Customs practice covers valuation disputes, detentions, seizures and appeals before Customs Appellate Tribunals, protecting importers and exporters against overreach.",
      "On the corporate side, we advise on incorporation, shareholder agreements, governance and day-to-day regulatory compliance for businesses operating in Pakistan.",
    ],
  },
  {
    slug: "constitutional-jurisdiction",
    title: "Constitutional Jurisdiction",
    eyebrow: "Writ & Public Law",
    short:
      "Writ petitions and constitutional remedies before the High Courts on matters of fundamental rights and unlawful state action.",
    detail: [
      "We regularly invoke the constitutional writ jurisdiction of the High Courts to challenge unlawful detention, executive overreach and violations of fundamental rights, including the regulatory conduct of bodies such as PEMRA, NEPRA and OGRA across the media, energy and telecom sectors.",
    ],
  },
  {
    slug: "taxation-and-banking",
    title: "Taxation & Banking",
    eyebrow: "Financial Practice",
    short:
      "Sales tax advisory and disputes, plus banking and finance matters for individuals and companies.",
    detail: [
      "Our taxation practice advises on Sales Tax compliance and represents clients in disputes with tax authorities, while our banking and finance work covers recovery suits, restructuring and regulatory matters before financial forums.",
    ],
  },
  {
    slug: "family-law",
    title: "Family Law",
    eyebrow: "Personal Matters",
    short: "Discreet, practical representation in matrimonial, custody and inheritance matters.",
    detail: [
      "Family disputes are personal before they are legal. We handle matrimonial matters, custody, guardianship and inheritance with the discretion these matters deserve, while keeping a firm eye on outcome.",
    ],
  },
  {
    slug: "civil-law",
    title: "Civil Law",
    eyebrow: "General Practice",
    short: "Property, contract and recovery disputes before civil courts.",
    detail: [
      "From property and possession disputes to contractual and recovery suits, our civil practice covers the full lifecycle of a civil claim — drafting, evidence and appeal.",
    ],
  },
  {
    slug: "arbitration-and-mediation",
    title: "Arbitration & Mediation",
    eyebrow: "Dispute Resolution",
    short: "Certified mediation and arbitration as a faster, private alternative to litigation.",
    detail: [
      "Not every dispute needs a courtroom. Our arbitration and mediation practice, supported by a certified mediator on our team, offers clients a faster and more private route to resolution.",
    ],
  },
  {
    slug: "service-matters",
    title: "Service Matters",
    eyebrow: "FST Practice",
    short: "Representation in service disputes before the Federal Service Tribunal (FST).",
    detail: [
      "We represent government employees and departments in service disputes, appeals and disciplinary matters before the Federal Service Tribunal.",
    ],
  },
  {
    slug: "foreign-representation",
    title: "Foreign / Overseas Reports Representation",
    eyebrow: "Overseas Clients",
    short: "Representation for overseas Pakistanis reporting or defending matters from abroad.",
    detail: [
      "Overseas Pakistanis face a particular challenge: matters proceeding in Pakistan while they live abroad. We act as their on-ground representation, handling reports, filings and court appearances so distance is never a disadvantage.",
    ],
  },
];

export const team = [
  {
    name: "Ali Raza Rao",
    role: "Founder & Senior Partner",
    bar: "Advocate High Court",
    focus: "Criminal Law · Cyber Crime (PECA) · Constitutional Jurisdiction",
    image: "/images/hero-portrait.jpg",
    bio:
      "Ali Raza Rao leads Juris Hawks with a practice built around Criminal Law and a growing specialisation in cyber crime under PECA. He has appeared before the Islamabad High Court, FIA and Anti-Terrorism Courts, and regularly lectures on federal investigative law, including a recent session on the FIA Act 1974 for the 35th Specialised Training Program at the ECO Postal Staff College, Islamabad.",
  },
  {
    name: "Certified Mediator",
    role: "Arbitration & Mediation Lead",
    bar: "Certified Mediator",
    focus: "Arbitration · Mediation · Alternate Dispute Resolution",
    image: "/images/stock-consult.jpg",
    bio:
      "Leads the firm's arbitration and mediation practice, helping clients resolve commercial and personal disputes outside the courtroom wherever possible.",
  },
];

export const testimonials = [
  {
    quote:
      "They walked us through every stage of the FIR quashment process and never let a hearing date slip. Calm, precise, and always reachable.",
    name: "Corporate client",
    context: "Constitutional writ matter, Islamabad High Court",
  },
  {
    quote:
      "Our cyber crime matter needed someone who actually understood PECA procedure, not just criminal law in general. Juris Hawks did.",
    name: "Private individual",
    context: "FIA / PECA cyber crime matter",
  },
  {
    quote:
      "Professional, responsive, and honest about what to expect at every step — rare in this line of work.",
    name: "Family-owned business",
    context: "Civil recovery suit",
  },
];

export const mediaMentions = [
  {
    title: "IHC orders action against police officials, declares arrest as kidnapping",
    outlet: "Dawn",
    image: "/images/press-clip-ihc.jpg",
    description:
      "Coverage of an Islamabad High Court judgment on an alleged abduction case, ordering disciplinary and penal action against the officials involved.",
  },
  {
    title: "Breaking News coverage — ARY News",
    outlet: "ARY News",
    image: "/images/media-ary-grid.jpg",
    description: "Studio commentary on ongoing constitutional and public-interest petitions.",
  },
  {
    title: "Studio interview — 92 News",
    outlet: "92 News",
    image: "/images/media-92news.jpg",
    description: "On-air legal analysis of a high-profile public service matter.",
  },
  {
    title: "Live legal commentary",
    outlet: "Television",
    image: "/images/media-interview-grid.jpg",
    description: "Studio appearances providing legal commentary on matters of public interest.",
  },
];

export const speakingEngagements = [
  {
    title: "FIA Act 1974 — Legal Framework, Powers & Jurisdiction",
    venue: "ECO Postal Staff College, Islamabad",
    audience: "Probationary Officers, 35th Specialised Training Program",
    date: "31 October 2025",
    image: "/images/lecture-photo.jpg",
    letterImage: "/images/invite-letter.jpg",
  },
];
