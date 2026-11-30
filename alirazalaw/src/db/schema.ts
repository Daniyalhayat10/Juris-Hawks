import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const practiceAreas = sqliteTable("practice_areas", {
  id: integer("id").primaryKey({ autoIncrement: true }),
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
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const teamMembers = sqliteTable("team_members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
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
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
});

export const articles = sqliteTable("articles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(), // markdown/MDX body
  categoryId: integer("category_id").references(() => categories.id),
  tags: text("tags").notNull().default("[]"), // JSON string[]
  coverImage: text("cover_image"),
  authorName: text("author_name").notNull().default("Ali Raza"),
  readingTime: text("reading_time").notNull().default("4 min read"),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  publishedAt: text("published_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  role: text("role").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  caseType: text("case_type").notNull(),
  verified: integer("verified", { mode: "boolean" }).notNull().default(true),
  order: integer("order").notNull().default(0),
});

export const contactSubmissions = sqliteTable("contact_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  practiceArea: text("practice_area"),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // new | contacted | closed
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("editor"), // admin | editor
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const trustMetrics = sqliteTable("trust_metrics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  label: text("label").notNull(),
  value: integer("value").notNull(),
  suffix: text("suffix").notNull().default("+"),
  order: integer("order").notNull().default(0),
});
