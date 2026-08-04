import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";

/** Shape of a project as consumed by the UI. */
export interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  color: string;
  subtitle?: string;
  description?: string;
  heroImage?: SanityImageSource;
  client?: string;
  industry?: string;
  year?: string;
  duration?: string;
  objective?: string;
  challenge?: string;
  result?: string;
  resultStat?: string;
  featured?: boolean;
  order?: number;
}

/** Lightweight project fields for lists / cards. */
export interface ProjectCardData {
  slug: string;
  category: string;
  title: string;
  color?: string;
  heroImage?: SanityImageSource;
  year?: string;
  featured?: boolean;
}

/** Shape of a service as consumed by the UI. */
export interface ServiceData {
  _id: string;
  title: string;
  subtitle?: string;
  color: string;
  desc?: string;
  skills?: string[];
  iconName?: string; // branding | web | dev | growth
  order?: number;
}

/** Shape of a blog post / insight. */
export interface PostData {
  _id: string;
  title: string;
  slug: string;
  date?: string;
  category?: string;
  color?: string;
  excerpt?: string;
  coverImage?: SanityImageSource;
  body?: PortableTextBlock[]; // portable text rich-content blocks
}

/** Site-wide settings (singleton). */
export interface SiteSettings {
  siteName?: string;
  contactEmail?: string;
  tagline?: string;
  aboutTeaser?: string;
}

/** Hero block shared by static pages (door-scroll hero). */
export interface PageHero {
  heroHeading?: string;
  heroTagline?: string;
  heroBgImage?: SanityImageSource;
  heroHashColor?: string;
}

/** A single About-page milestone (My Journey timeline entry). */
export interface Milestone {
  date?: string;
  title?: string;
  desc?: string;
  image?: SanityImageSource;
  accent?: string;
  tags?: string[];
  projects?: { _id: string; title: string; slug: string; category: string; heroImage?: SanityImageSource }[];
}

/** A single About-page specialty/skill card. */
export interface Specialty {
  title?: string;
  desc?: string;
  iconName?: "print" | "code" | "growth" | "ai";
  color?: string;
}

/** Full About page content (from aboutPageQuery). */
export interface AboutPageData extends PageHero {
  whoAmILabel?: string;
  whoAmIHeading?: string;
  whoAmIImage?: SanityImageSource;
  whoAmIBody?: PortableTextBlock[];
  stats?: { label?: string; target?: number; suffix?: string }[];
  journeyLabel?: string;
  journeyHeading?: string;
  journeySubheading?: string;
  milestones?: Milestone[];
  specialtiesLabel?: string;
  specialtiesHeading?: string;
  specialtiesSubheading?: string;
  specialties?: Specialty[];
  philosophyLabel?: string;
  philosophyHeading1?: string;
  philosophyHeading2?: string;
  philosophyBody?: PortableTextBlock[];
}

/** Homepage content (from homePageQuery). */
export interface HomePageData {
  heroKicker?: string;
  heroHeading?: string;
  heroSubtitle?: string;
  heroPoster?: string; // Sanity image URL
  heroVideoDesktop?: string; // Sanity file asset URL (landscape)
  heroVideoMobile?: string; // Sanity file asset URL (vertical)
}

/** A single "How We Work" process step. */
export interface ProcessStep {
  number?: string;
  title?: string;
  description?: string;
  details?: string[];
  accent?: string;
  image?: SanityImageSource;
}

/** "How We Work" section content (from howWeWorkQuery). */
export interface HowWeWorkData {
  label?: string;
  heading?: string;
  subheading?: string;
  steps?: ProcessStep[];
}

/** Services page copy (from servicesPageQuery). */
export interface ServicesPageData {
  offerLabel?: string;
  offerHeading?: string;
  offerSubheading?: string;
  bridgeLabel?: string;
  bridgeHeading?: string;
  bridgeBody?: PortableTextBlock[];
  bridgeCtaText?: string;
  bridgeCtaLink?: string;
}
