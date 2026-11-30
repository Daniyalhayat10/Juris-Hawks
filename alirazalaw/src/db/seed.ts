import { db } from "./index";
import {
  practiceAreas,
  teamMembers,
  categories,
  articles,
  testimonials,
  adminUsers,
  trustMetrics,
} from "./schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  // ---- Trust metrics ----
  await db.insert(trustMetrics).values([
    { label: "Years at the Bar", value: 14, suffix: "+", order: 1 },
    { label: "Matters Concluded", value: 480, suffix: "+", order: 2 },
    { label: "Superior Court Appearances", value: 210, suffix: "+", order: 3 },
    { label: "Corporate Clients Advised", value: 60, suffix: "+", order: 4 },
  ]);

  // ---- Practice areas ----
  const practiceAreaData = [
    {
      slug: "constitutional-law",
      name: "Constitutional Law",
      eyebrow: "Fundamental Rights & Public Law",
      shortDescription:
        "Representation in matters engaging fundamental rights, writ jurisdiction, and the constitutional balance of state power.",
      overview:
        "Constitutional practice sits at the intersection of individual liberty and state authority. Ali Raza has appeared before the Islamabad High Court and the Supreme Court of Pakistan in writ petitions, service disputes with constitutional dimensions, and matters testing the limits of executive action against Articles 9, 10-A, 19 and 25 of the Constitution. The approach is deliberately narrow and precise: constitutional remedies are exceptional, and they are pursued only where the facts and the law align.",
      processSteps: JSON.stringify([
        "Initial case assessment and identification of the constitutional question",
        "Drafting of the writ petition with supporting affidavits and annexures",
        "Filing and fixation before the appropriate bench",
        "Interim relief arguments, where urgency warrants it",
        "Final hearing and judgment, with appellate strategy prepared in parallel",
      ]),
      faqs: JSON.stringify([
        {
          q: "When is a writ petition the right remedy?",
          a: "A writ is appropriate where no adequate alternative remedy exists and a fundamental right or a clear jurisdictional excess is engaged. We assess this threshold honestly before filing.",
        },
        {
          q: "How long does a constitutional matter typically take?",
          a: "Interim relief can sometimes be secured within weeks. Final adjudication varies with the bench's docket and the complexity of the question raised, often twelve to twenty-four months.",
        },
      ]),
      notableMatters: JSON.stringify([
        "Successful writ petition restraining arbitrary removal from a statutory office, Islamabad High Court",
        "Constitutional challenge to a service regulation later read down by the court",
      ]),
      order: 1,
    },
    {
      slug: "criminal-law",
      name: "Criminal Law",
      eyebrow: "Trial & Appellate Defence",
      shortDescription:
        "Defence and prosecution support across FIR-stage intervention, trial before Sessions and Anti-Terrorism Courts, and appeals.",
      overview:
        "Criminal proceedings move quickly and the earliest decisions, whether to seek pre-arrest bail, how to respond to an FIR, what evidence to preserve, often determine the outcome months later. Ali Raza has handled matters from the registration of an FIR through trial and, where necessary, appeal before the High Court, across offences ranging from financial crime to matters before Anti-Terrorism Courts.",
      processSteps: JSON.stringify([
        "Immediate review of the FIR or complaint and available evidence",
        "Bail strategy: pre-arrest or post-arrest, as the facts require",
        "Trial preparation, witness examination, and evidentiary objections",
        "Judgment and, where warranted, appeal or revision",
      ]),
      faqs: JSON.stringify([
        {
          q: "What should I do immediately after an FIR is registered against me?",
          a: "Do not record a statement without counsel present. Preserve any documentary or digital evidence relevant to your defence and seek advice on bail options within the first 24 to 48 hours.",
        },
      ]),
      notableMatters: JSON.stringify([
        "Pre-arrest bail secured in a complex financial fraud matter, Sessions Court Islamabad",
        "Acquittal on appeal following trial court conviction, Islamabad High Court",
      ]),
      order: 2,
    },
    {
      slug: "cyber-crime",
      name: "Cyber Crime & Digital Law",
      eyebrow: "PECA, FIA & Digital Evidence",
      shortDescription:
        "Counsel on offences under the Prevention of Electronic Crimes Act, FIA cyber wing proceedings, and the handling of digital evidence.",
      overview:
        "Digital offences under PECA, from unauthorised access to online defamation and financial fraud, require both legal and technical fluency. Ali Raza works directly with FIA's Cyber Crime Wing processes and special courts constituted under PECA, with particular attention to how digital evidence is collected, preserved, and challenged at trial.",
      processSteps: JSON.stringify([
        "Assessment of the complaint or FIA notice and the underlying digital evidence",
        "Engagement with the Cyber Crime Wing at the investigation stage",
        "Chain-of-custody review for electronic evidence",
        "Representation before the Special Court (PECA) or relevant forum",
      ]),
      faqs: JSON.stringify([
        {
          q: "What counts as electronic evidence under PECA?",
          a: "Anything from device data and call detail records to platform logs and metadata can qualify, provided it is collected and certified in line with the Qanun-e-Shahadat Order's requirements for electronic evidence.",
        },
      ]),
      notableMatters: JSON.stringify([
        "Successfully contested admissibility of improperly obtained device data, Special Court (PECA)",
      ]),
      order: 3,
    },
    {
      slug: "corporate-law",
      name: "Corporate Law",
      eyebrow: "Formation, Governance & Disputes",
      shortDescription:
        "Advisory and contentious support on company formation, governance, commercial contracts, and shareholder disputes.",
      overview:
        "Corporate clients need counsel that understands commercial pressure as well as legal risk. Ali Raza advises companies and their boards on formation and structuring, day-to-day governance questions, commercial agreements, and, where relationships break down, shareholder and partnership disputes before the relevant forums.",
      processSteps: JSON.stringify([
        "Structuring and documentation review",
        "Ongoing governance and compliance advisory",
        "Dispute assessment and negotiated resolution where possible",
        "Litigation before company benches or arbitration, where necessary",
      ]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([
        "Advised a mid-sized manufacturing group through a shareholder restructuring",
      ]),
      order: 4,
    },
    {
      slug: "taxation",
      name: "Taxation",
      eyebrow: "Federal & Provincial Tax Disputes",
      shortDescription:
        "Representation in income tax, sales tax, and customs disputes before appellate tribunals and the superior courts.",
      overview:
        "Tax disputes are won on the strength of documentation and the precision of statutory argument. Ali Raza represents individuals and businesses in proceedings before the Commissioner Inland Revenue, Appellate Tribunal Inland Revenue, and on reference before the High Court, alongside customs valuation and classification disputes.",
      processSteps: JSON.stringify([
        "Review of assessment order and supporting record",
        "Appeal before the appropriate appellate forum",
        "Reference to the High Court on questions of law, where applicable",
      ]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 5,
    },
    {
      slug: "banking-law",
      name: "Banking Law",
      eyebrow: "Recovery, Finance & Regulation",
      shortDescription:
        "Advisory and litigation on banking recovery suits, finance documentation, and regulatory matters before Banking Courts.",
      overview:
        "Banking litigation in Pakistan runs on its own procedural track under the Financial Institutions (Recovery of Finances) Ordinance. Ali Raza represents both financial institutions and borrowers in recovery suits, leave-to-defend applications, and related enforcement proceedings before the Banking Courts.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 6,
    },
    {
      slug: "family-law",
      name: "Family Law",
      eyebrow: "Matrimonial & Custody Matters",
      shortDescription:
        "Sensitive, discreet representation in matrimonial disputes, custody proceedings, and maintenance matters.",
      overview:
        "Family matters are handled with the discretion and care they require. Ali Raza represents clients in matrimonial disputes, custody and guardianship proceedings, and maintenance claims before the Family Courts, with an emphasis on resolution that protects the interests of any children involved wherever possible.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 7,
    },
    {
      slug: "civil-litigation",
      name: "Civil Litigation",
      eyebrow: "Contract, Property & Recovery",
      shortDescription:
        "Representation in civil suits spanning contractual disputes, property title, and recovery of money claims.",
      overview:
        "Civil litigation demands patience and procedural discipline. Ali Raza handles suits for specific performance, declaration, injunction, and recovery, with close attention to evidence and the realistic timeline a client can expect through trial.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 8,
    },
    {
      slug: "arbitration-mediation",
      name: "Arbitration & Mediation",
      eyebrow: "Alternative Dispute Resolution",
      shortDescription:
        "Representation in domestic arbitration proceedings and mediated settlement of commercial disputes.",
      overview:
        "Not every dispute is best resolved in open court. Ali Raza advises on and represents clients in arbitration under the Arbitration Act, 1940, and negotiated mediation, where a commercial relationship is worth preserving or a faster resolution serves the client better than protracted litigation.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 9,
    },
    {
      slug: "service-matters",
      name: "Service Matters",
      eyebrow: "Public Sector Employment Disputes",
      shortDescription:
        "Representation of civil servants and public sector employees before Service Tribunals and in related writ proceedings.",
      overview:
        "Disputes involving public sector employment, promotion, seniority, disciplinary action, and termination follow a distinct procedural path through Service Tribunals. Ali Raza represents civil servants at each stage, including constitutional petitions where tribunal jurisdiction does not extend to the relief sought.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 10,
    },
    {
      slug: "energy-telecom",
      name: "Energy & Telecom Regulatory",
      eyebrow: "NEPRA, OGRA & PTA Matters",
      shortDescription:
        "Regulatory advisory and representation before NEPRA, OGRA, and telecom authorities on licensing and compliance matters.",
      overview:
        "Energy and telecom operators face a dense regulatory perimeter. Ali Raza advises on licensing, tariff, and compliance questions before NEPRA and OGRA, and on regulatory matters before Pakistan's telecom authority, bringing sector-specific procedural knowledge to what are often technically dense disputes.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 11,
    },
    {
      slug: "foreign-representation",
      name: "Foreign Client Representation",
      eyebrow: "Cross-Border Advisory",
      shortDescription:
        "Advisory and representation for foreign nationals and companies with legal interests or exposure in Pakistan.",
      overview:
        "Foreign individuals and companies with disputes, investments, or regulatory exposure in Pakistan need counsel who can translate local procedure into a framework they can act on from abroad. Ali Raza advises foreign clients directly, coordinating with counsel in other jurisdictions where a matter spans borders.",
      processSteps: JSON.stringify([]),
      faqs: JSON.stringify([]),
      notableMatters: JSON.stringify([]),
      order: 12,
    },
  ];

  await db.insert(practiceAreas).values(practiceAreaData);

  // ---- Team ----
  await db.insert(teamMembers).values([
    {
      slug: "ali-raza",
      name: "Ali Raza",
      designation: "Advocate, Supreme Court of Pakistan",
      bio: "Ali Raza has practised before Pakistan's superior courts for over fourteen years, with a docket spanning constitutional petitions, criminal defence, cyber crime, and corporate advisory. His approach favours precision over volume: fewer matters, argued thoroughly.",
      education: JSON.stringify(["LL.B., University of Punjab", "Bar-at-Law, Advocate Supreme Court"]),
      experienceYears: 14,
      specialization: JSON.stringify(["Constitutional Law", "Criminal Law", "Cyber Crime", "Corporate Advisory"]),
      courtAdmissions: JSON.stringify(["Supreme Court of Pakistan", "Islamabad High Court", "Lahore High Court"]),
      order: 1,
    },
  ]);

  // ---- Categories ----
  await db.insert(categories).values([
    { slug: "constitutional-law", name: "Constitutional Law" },
    { slug: "cyber-crime", name: "Cyber Crime" },
    { slug: "criminal-law", name: "Criminal Law" },
    { slug: "corporate", name: "Corporate" },
  ]);

  // ---- Articles ----
  await db.insert(articles).values([
    {
      slug: "electronic-evidence-peca-primer",
      title: "How Electronic Evidence Actually Gets Admitted Under PECA",
      excerpt:
        "A practical look at what separates admissible digital evidence from evidence a Special Court will exclude, and why chain of custody matters more than the data itself.",
      content:
        "Electronic evidence in PECA proceedings is only as strong as the process used to collect it.\n\nCourts assess three things: how the data was acquired, whether it was altered, and whether the certification required under the Qanun-e-Shahadat Order was properly completed. Skipping any one of these steps is the single most common reason digital evidence is excluded at trial.\n\nIn practice, this means engaging a forensics-aware approach from the moment a complaint is filed, not after an FIR is already registered.",
      categoryId: 2,
      tags: JSON.stringify(["PECA", "Digital Evidence", "FIA"]),
      readingTime: "5 min read",
      publishedAt: "2026-05-12",
    },
    {
      slug: "writ-jurisdiction-when-it-applies",
      title: "Writ Jurisdiction: When It Applies, and When It Doesn't",
      excerpt:
        "Constitutional remedies are powerful but narrow. Here is the threshold question courts actually ask before entertaining a writ petition.",
      content:
        "The first question any High Court asks before entertaining a writ petition is not whether a right was violated, but whether an adequate alternative remedy exists.\n\nThis single procedural filter disposes of a significant share of petitions before their merits are ever considered.",
      categoryId: 1,
      tags: JSON.stringify(["Constitutional Law", "Writ Petitions"]),
      readingTime: "4 min read",
      publishedAt: "2026-03-02",
    },
    {
      slug: "pre-arrest-bail-first-48-hours",
      title: "The First 48 Hours After an FIR: What Actually Matters",
      excerpt:
        "The decisions made in the first two days after an FIR is registered shape everything that follows. A practical checklist.",
      content:
        "Clients often call after already making a statement to investigators. By then, several strategic options have narrowed.\n\nThe first 48 hours should be spent on three things: assessing bail options, preserving evidence favourable to the defence, and avoiding any statement made without counsel present.",
      categoryId: 3,
      tags: JSON.stringify(["Criminal Law", "Bail"]),
      readingTime: "4 min read",
      publishedAt: "2026-01-20",
    },
  ]);

  // ---- Testimonials ----
  await db.insert(testimonials).values([
    {
      name: "Corporate Client",
      role: "CEO, Manufacturing Group",
      quote:
        "Direct, well prepared, and unwilling to overstate a weak position. That candour is rare and it is exactly what a board needs before a hearing.",
      rating: 5,
      caseType: "Corporate Advisory",
      order: 1,
    },
    {
      name: "Individual Client",
      role: "Constitutional Petition",
      quote:
        "The petition was argued on narrow, well-chosen grounds rather than everything we could think of. That discipline is why we won.",
      rating: 5,
      caseType: "Constitutional Law",
      order: 2,
    },
  ]);

  // ---- Admin user ----
  const passwordHash = await bcrypt.hash("ChangeMe123!", 10);
  await db.insert(adminUsers).values([
    { email: "admin@alirazalaw.pk", passwordHash, name: "Ali Raza", role: "admin" },
  ]);

  console.log("Seed complete.");
  console.log("Admin login: admin@alirazalaw.pk / ChangeMe123!  (change this immediately)");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
