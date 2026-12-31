CREATE TABLE "hr_applications" (
	"id" serial PRIMARY KEY NOT NULL,
	"job_slug" text NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"experience" text NOT NULL,
	"expected_salary" integer,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "hr_categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"accent" text DEFAULT 'forest' NOT NULL,
	CONSTRAINT "hr_categories_slug_unique" UNIQUE("slug")
);

CREATE TABLE "hr_jobs" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"department" text NOT NULL,
	"location" text NOT NULL,
	"level" text NOT NULL,
	"salary_min" integer NOT NULL,
	"salary_max" integer NOT NULL,
	"employment_type" text NOT NULL,
	"summary" text NOT NULL,
	"responsibilities" jsonb NOT NULL,
	"requirements" jsonb NOT NULL,
	"perks" jsonb NOT NULL,
	"posted_at" timestamp with time zone NOT NULL,
	"closing_at" timestamp with time zone NOT NULL,
	CONSTRAINT "hr_jobs_slug_unique" UNIQUE("slug")
);

CREATE TABLE "hr_leads" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"company" text,
	"service_slug" text,
	"headcount" text,
	"message" text,
	"source" text DEFAULT 'website' NOT NULL,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "hr_posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"dek" text NOT NULL,
	"excerpt" text NOT NULL,
	"content" text NOT NULL,
	"cover_url" text NOT NULL,
	"cover_credit" text DEFAULT 'Pexels' NOT NULL,
	"category_id" integer,
	"author" text NOT NULL,
	"author_role" text NOT NULL,
	"author_note" text,
	"tags" jsonb NOT NULL,
	"published_at" timestamp with time zone NOT NULL,
	"updated_at" timestamp with time zone,
	"reading_minutes" integer DEFAULT 6 NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"pinned" boolean DEFAULT false NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "hr_posts_slug_unique" UNIQUE("slug")
);

CREATE TABLE "hr_services" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"tagline" text NOT NULL,
	"excerpt" text NOT NULL,
	"icon" text NOT NULL,
	"price_from" integer NOT NULL,
	"price_unit" text NOT NULL,
	"setup_fee" integer DEFAULT 0 NOT NULL,
	"sla" text NOT NULL,
	"highlights" jsonb NOT NULL,
	"intro" jsonb NOT NULL,
	"deliverables" jsonb NOT NULL,
	"process" jsonb NOT NULL,
	"faq" jsonb NOT NULL,
	"metrics" jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "hr_services_slug_unique" UNIQUE("slug")
);

CREATE TABLE "hr_subscribers" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"frequency" text DEFAULT 'weekly' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "hr_subscribers_email_unique" UNIQUE("email")
);

ALTER TABLE "hr_posts" ADD CONSTRAINT "hr_posts_category_id_hr_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."hr_categories"("id") ON DELETE set null ON UPDATE no action;
