import { pgTable, text, integer, serial, boolean, timestamp } from "drizzle-orm/pg-core";

export const practiceAreas = pgTable("practice_areas", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  eyebrow: text("eyebrow").notNull().default("Practice Area"),
  shortDescription: text("short_description").notNull(),
  overview: text("overview").notNull(),
  processSteps: text("process_steps").notNull().default("[]"), // JSON string[]
  faqs: text("faqs").notNull().default("[]"), // JSON {q,a}[]
  notableMatters: text("notable_matters").notNull().default("[]"), // JSON string[]
  heroImage: text("hero_image"),
  order: integer("order").notNull().default(0),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "string" }).notNull().defaultNow(),
});

export const teamMembers = pgTable("team_members", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  designation: text("designation").notNull(),
  bio: text("bio").notNull(),
  education: text("education").notNull().default("[]"), // JSON string[]
  experienceYears: integer("experience_years").notNull().default(0),
  specialization: text("specialization").notNull().default("[]"), // JSON string[]
  courtAdmissions: text("court_admissions").notNull().default("[]"),
  image: text("image"),
  linkedin: text("linkedin"),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(), // markdown/MDX body
  categoryId: integer("category_id").references(() => categories.id),
  tags: text("tags").notNull().default("[]"), // JSON string[]
  coverImage: text("cover_image"),
  authorName: text("author_name").notNull().default("Ali Raza"),
  readingTime: text("reading_time").notNull().default("4 min read"),
  published: boolean("published").notNull().default(true),
  publishedAt: timestamp("published_at", { mode: "string" }).notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  caseType: text("case_type").notNull(),
  verified: boolean("verified").notNull().default(true),
  order: integer("order").notNull().default(0),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  practiceArea: text("practice_area"),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // new | contacted | closed
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("editor"), // admin | editor
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
});

export const trustMetrics = pgTable("trust_metrics", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  value: integer("value").notNull(),
  suffix: text("suffix").notNull().default("+"),
  order: integer("order").notNull().default(0),
});
