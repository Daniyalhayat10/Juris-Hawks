import { config } from "dotenv";
config({ path: ".env.local" });
config();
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

type Area = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  overview: string;
  processSteps: string[];
  faqs: { q: string; a: string }[];
};

// Plain descriptions of each area of law. Nothing here claims results,
// numbers or past matters. Add real ones from the admin panel.
const AREAS: Area[] = [
  {
    slug: "constitutional-law",
    name: "Constitutional Law",
    eyebrow: "Writs and fundamental rights",
    shortDescription:
      "Writ petitions in the High Courts and the Supreme Court when a public body acts without authority or a fundamental right is at stake.",
    overview:
      "Constitutional cases usually start with a public authority doing something it had no power to do, or refusing to do something the law requires. The main tools are the writ jurisdiction of the High Courts under Article 199 and, in the Supreme Court, Article 184(3) and appeals.\n\nA writ is not available for everything. The court first asks whether there is another remedy you should have used. Getting that question right at the start saves months.",
    processSteps: [
      "Read the order, notice or action being challenged",
      "Check whether another remedy exists and whether a writ is the right route",
      "Draft the petition with affidavits and annexures",
      "Seek interim relief if time matters",
      "Argue the case and plan any appeal",
    ],
    faqs: [
      {
        q: "Can I file a writ petition for any government decision?",
        a: "No. The court normally expects you to use any appeal or departmental remedy first. A writ is for cases where there is no adequate alternative, or where the authority has clearly gone beyond its powers.",
      },
    ],
  },
  {
    slug: "criminal-law",
    name: "Criminal Law",
    eyebrow: "FIR, bail, trial and appeal",
    shortDescription:
      "Defence from the first FIR through bail, trial and appeal, in the Sessions Courts, Anti-Terrorism Courts and High Courts.",
    overview:
      "In a criminal case the first few days matter most. Whether to apply for pre-arrest bail, how to respond to an FIR, and what papers and messages to keep can shape everything that follows.\n\nThe work covers bail applications, quashment of FIRs, trial before the Sessions Court and special courts, and appeals and revisions in the High Court.",
    processSteps: [
      "Read the FIR and the material available so far",
      "Decide on bail: before arrest or after, depending on the facts",
      "Prepare the trial: witnesses, documents, objections",
      "Argue the case and, if needed, appeal or revise",
    ],
    faqs: [
      {
        q: "What should I do after an FIR is registered against me?",
        a: "Speak to a lawyer before you give any statement. Keep every document, message and receipt that relates to the matter. Then decide on bail quickly, because delay narrows your options.",
      },
    ],
  },
  {
    slug: "cyber-crime",
    name: "Cyber Crime and Digital Law",
    eyebrow: "PECA, FIA and digital evidence",
    shortDescription:
      "Cases under the Prevention of Electronic Crimes Act, 2016, including FIA cyber crime notices, online harassment, fraud and digital evidence.",
    overview:
      "Cyber crime cases mix law with technology. A notice from the FIA cyber crime wing, a complaint over social media posts, or an online fraud case all turn on what the data shows and how it was collected.\n\nThe work covers responding to notices and inquiries, bail, trial before the special courts under PECA 2016, and challenging how electronic evidence was gathered and certified.",
    processSteps: [
      "Read the notice or complaint and the data it relies on",
      "Handle the inquiry stage and any appearance before the agency",
      "Check how the electronic evidence was collected and kept",
      "Appear in the special court or the relevant forum",
    ],
    faqs: [
      {
        q: "I received a notice from the FIA. Do I have to go alone?",
        a: "You can attend with a lawyer. Do not delete anything from your phone or accounts, even if you think it looks bad. Deleting data can make things worse.",
      },
    ],
  },
  {
    slug: "corporate-law",
    name: "Corporate Law",
    eyebrow: "Companies, contracts, governance",
    shortDescription:
      "Setting up companies, shareholder and partnership agreements, commercial contracts and disputes between owners.",
    overview:
      "Most corporate problems start with something that was not written down: who owns what, who decides what, what happens when someone leaves. Good documents at the start prevent most of them.\n\nThe work covers company formation and SECP filings under the Companies Act, 2017, shareholder and partnership agreements, commercial contracts, and disputes when owners fall out.",
    processSteps: [
      "Understand the business and what the owners want",
      "Set up the structure and the documents",
      "Advise on day-to-day governance and compliance",
      "Resolve disputes by negotiation first, court or arbitration if needed",
    ],
    faqs: [],
  },
  {
    slug: "taxation",
    name: "Taxation",
    eyebrow: "Income tax, sales tax, customs",
    shortDescription:
      "Tax notices, assessments and appeals before the tax authorities, the Appellate Tribunal and the High Court.",
    overview:
      "Tax disputes are decided on documents and on how closely the statute is read. A notice usually has a deadline, and missing it can cost more than the tax itself.\n\nThe work covers notices and assessments under the Income Tax Ordinance, 2001 and the Sales Tax Act, 1990, appeals to the Commissioner (Appeals) and the Appellate Tribunal Inland Revenue, references to the High Court, and customs disputes.",
    processSteps: [
      "Check the notice or order and its deadlines",
      "Collect the supporting record",
      "File the reply or appeal before the right forum",
      "Take questions of law to the High Court where available",
    ],
    faqs: [],
  },
  {
    slug: "banking-law",
    name: "Banking Law",
    eyebrow: "Finance, recovery and security",
    shortDescription:
      "Loan recovery suits, security and mortgage disputes, and cases in the Banking Courts.",
    overview:
      "Banking disputes are usually about money lent, security given and what happens on default. They move through the Banking Courts under the Financial Institutions (Recovery of Finances) Ordinance, 2001, which has its own tight procedure and deadlines.\n\nThe work covers defending and bringing recovery suits, leave to defend, mortgage and security issues, and settlements.",
    processSteps: [
      "Read the facility letters, security documents and statements",
      "Decide whether to defend, settle or counterclaim",
      "Apply for leave to defend within time",
      "Argue the case or finalise the settlement",
    ],
    faqs: [],
  },
  {
    slug: "family-law",
    name: "Family Law",
    eyebrow: "Marriage, custody, inheritance",
    shortDescription:
      "Divorce and khula, maintenance, custody and guardianship, dower and inheritance, in the Family Courts.",
    overview:
      "Family cases are personal and often urgent. They are heard in the Family Courts under the Family Courts Act, 1964, and the related laws on guardianship, marriage and inheritance.\n\nThe work covers divorce and khula, maintenance, dower, custody and guardianship, and succession disputes.",
    processSteps: [
      "Listen to the full story and collect the documents",
      "Explain the options, including settlement",
      "File or reply in the Family Court",
      "Argue the case and handle any appeal",
    ],
    faqs: [],
  },
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    eyebrow: "Property, recovery, injunctions",
    shortDescription:
      "Property disputes, recovery of money, specific performance and injunctions in the civil courts.",
    overview:
      "Civil cases are about rights over property, money and contracts. They run under the Code of Civil Procedure, 1908, and they reward early, careful pleading.\n\nThe work covers suits for recovery, possession, partition and specific performance, injunctions, and civil appeals and revisions.",
    processSteps: [
      "Review the documents and the timeline",
      "Send a legal notice where it helps",
      "File the suit or the written statement",
      "Argue interim applications, evidence and final arguments",
    ],
    faqs: [],
  },
  {
    slug: "arbitration-mediation",
    name: "Arbitration and Mediation",
    eyebrow: "Resolving disputes outside court",
    shortDescription:
      "Arbitration clauses, arbitration proceedings, enforcement of awards and mediated settlements.",
    overview:
      "Many commercial contracts send disputes to arbitration instead of court. Getting the clause right, and knowing how an award is challenged or enforced, matters as much as the dispute itself.\n\nThe work covers drafting and reviewing arbitration clauses, appearing in arbitrations, and enforcing or challenging awards in court.",
    processSteps: [
      "Read the contract and the arbitration clause",
      "Start or respond to the arbitration",
      "Present the case before the tribunal",
      "Enforce or challenge the award in court",
    ],
    faqs: [],
  },
  {
    slug: "service-matters",
    name: "Service Matters",
    eyebrow: "Government and public sector employment",
    shortDescription:
      "Promotion, seniority, removal and disciplinary cases for government and public sector employees.",
    overview:
      "Service cases come from employment with the government or a public body: a promotion refused, a seniority list, a show cause notice, a removal from service. Many go first to the Service Tribunal, and some to the High Court under Article 199.\n\nThe work covers departmental replies, appeals to the Tribunal, and writ petitions where the Tribunal does not have jurisdiction.",
    processSteps: [
      "Read the order and the service record",
      "File the departmental appeal or representation",
      "Go to the Tribunal or the High Court, as the law allows",
      "Argue the case and follow it through appeal",
    ],
    faqs: [],
  },
  {
    slug: "energy-telecom",
    name: "Energy and Telecom Regulatory",
    eyebrow: "NEPRA, OGRA, PTA",
    shortDescription:
      "Licences, tariffs, penalties and disputes involving the power, gas and telecom regulators.",
    overview:
      "Regulated sectors have their own rules, regulators and appeal routes. A penalty or a licence decision from NEPRA, OGRA or the PTA is usually challenged through that sector's own process before it reaches the courts.\n\nThe work covers replies to show cause notices, hearings before regulators, and appeals and petitions in the High Court.",
    processSteps: [
      "Read the regulator's notice or decision",
      "Reply within the time allowed",
      "Appear at the hearing",
      "Appeal or petition the High Court where needed",
    ],
    faqs: [],
  },
  {
    slug: "foreign-representation",
    name: "Foreign Client Representation",
    eyebrow: "For clients based abroad",
    shortDescription:
      "Representation in Pakistan for overseas Pakistanis and foreign companies with a property, business or family matter here.",
    overview:
      "Clients abroad often cannot attend court or chase paperwork in person. A matter in Pakistan can still be run properly from outside, with a clear point of contact and regular updates.\n\nThe work covers property and inheritance matters, business disputes, and family cases for clients living overseas, handled through power of attorney and online meetings.",
    processSteps: [
      "Video call to understand the matter and the documents",
      "Power of attorney and document attestation",
      "Run the case in Pakistan with regular updates",
      "Report back after each hearing",
    ],
    faqs: [],
  },
];

async function seed() {
  const { db } = await import("./index");
  console.log("Seeding database...");

  // Start clean so this can be run again safely.
  await db.delete(articles);
  await db.delete(categories);
  await db.delete(testimonials);
  await db.delete(trustMetrics);
  await db.delete(teamMembers);
  await db.delete(practiceAreas);
  await db.delete(adminUsers);

  await db.insert(practiceAreas).values(
    AREAS.map((a, i) => ({
      slug: a.slug,
      name: a.name,
      eyebrow: a.eyebrow,
      shortDescription: a.shortDescription,
      overview: a.overview,
      processSteps: JSON.stringify(a.processSteps),
      faqs: JSON.stringify(a.faqs),
      notableMatters: JSON.stringify([]),
      order: i + 1,
    })),
  );

  await db.insert(teamMembers).values([
    {
      slug: "ali-raza",
      name: "Ali Raza Rao",
      designation: "Advocate, Senior Partner at Juris Hawks",
      bio: "Ali Raza Rao is an advocate based in Islamabad and a senior partner at Juris Hawks, Advocates & Corporate Counsel. He works on criminal, constitutional, corporate and cyber crime matters. In October 2025 he lectured probationary officers at the ECO Postal Staff College in Islamabad on the FIA Act, 1974.",
      education: JSON.stringify([]),
      experienceYears: 0,
      specialization: JSON.stringify([
        "Criminal Law",
        "Constitutional Law",
        "Corporate Law",
        "Cyber Crime",
      ]),
      courtAdmissions: JSON.stringify([]),
      image: "/images/hero-portrait.jpg",
      order: 1,
    },
  ]);

  await db.insert(categories).values([
    { slug: "constitutional-law", name: "Constitutional Law" },
    { slug: "criminal-law", name: "Criminal Law" },
    { slug: "cyber-crime", name: "Cyber Crime" },
    { slug: "corporate", name: "Corporate" },
  ]);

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
