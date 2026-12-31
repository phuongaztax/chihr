import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const categories = pgTable("hr_categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  accent: text("accent").notNull().default("forest"),
});

export const services = pgTable("hr_services", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  tagline: text("tagline").notNull(),
  excerpt: text("excerpt").notNull(),
  icon: text("icon").notNull(),
  priceFrom: integer("price_from").notNull(),
  priceUnit: text("price_unit").notNull(),
  setupFee: integer("setup_fee").notNull().default(0),
  sla: text("sla").notNull(),
  highlights: jsonb("highlights").$type<string[]>().notNull(),
  intro: jsonb("intro").$type<string[]>().notNull(),
  deliverables: jsonb("deliverables")
    .$type<{ title: string; detail: string }[]>()
    .notNull(),
  process: jsonb("process")
    .$type<{ step: string; detail: string }[]>()
    .notNull(),
  faq: jsonb("faq").$type<{ q: string; a: string }[]>().notNull(),
  metrics: jsonb("metrics")
    .$type<{ label: string; value: string }[]>()
    .notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const posts = pgTable("hr_posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  dek: text("dek").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverUrl: text("cover_url").notNull(),
  coverCredit: text("cover_credit").notNull().default("Pexels"),
  categoryId: integer("category_id").references(() => categories.id, {
    onDelete: "set null",
  }),
  author: text("author").notNull(),
  authorRole: text("author_role").notNull(),
  authorNote: text("author_note"),
  tags: jsonb("tags").$type<string[]>().notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }),
  readingMinutes: integer("reading_minutes").notNull().default(6),
  featured: boolean("featured").notNull().default(false),
  pinned: boolean("pinned").notNull().default(false),
  viewCount: integer("view_count").notNull().default(0),
});

export const jobs = pgTable("hr_jobs", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  department: text("department").notNull(),
  location: text("location").notNull(),
  level: text("level").notNull(),
  salaryMin: integer("salary_min").notNull(),
  salaryMax: integer("salary_max").notNull(),
  employmentType: text("employment_type").notNull(),
  summary: text("summary").notNull(),
  responsibilities: jsonb("responsibilities").$type<string[]>().notNull(),
  requirements: jsonb("requirements").$type<string[]>().notNull(),
  perks: jsonb("perks").$type<string[]>().notNull(),
  postedAt: timestamp("posted_at", { withTimezone: true }).notNull(),
  closingAt: timestamp("closing_at", { withTimezone: true }).notNull(),
});

export const leads = pgTable("hr_leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  serviceSlug: text("service_slug"),
  headcount: text("headcount"),
  message: text("message"),
  source: text("source").notNull().default("website"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const applications = pgTable("hr_applications", {
  id: serial("id").primaryKey(),
  jobSlug: text("job_slug").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  experience: text("experience").notNull(),
  expectedSalary: integer("expected_salary"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const subscribers = pgTable("hr_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  frequency: text("frequency").notNull().default("weekly"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Job = typeof jobs.$inferSelect;
export type Lead = typeof leads.$inferSelect;
