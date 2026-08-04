import { groq } from "next-sanity";

/** All projects, ordered: featured first, then by sort order, then title. */
export const allProjectsQuery = groq`
  *[_type == "project"] | order(featured desc, order asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    color,
    subtitle,
    description,
    heroImage,
    client,
    industry,
    year,
    duration,
    objective,
    challenge,
    result,
    resultStat,
    featured,
    order
  }
`;

/** Lightweight project list for cards (no long-form fields). */
export const projectCardsQuery = groq`
  *[_type == "project"] | order(featured desc, order asc, title asc) {
    "slug": slug.current,
    category,
    title,
    color,
    heroImage,
    year,
    featured,
  }
`;

/** All project slugs (for generateStaticParams). */
export const allProjectSlugsQuery = groq`
  *[_type == "project"] { "slug": slug.current }
`;

/** A single project by slug. */
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    color,
    subtitle,
    description,
    heroImage,
    client,
    industry,
    year,
    duration,
    objective,
    challenge,
    result,
    resultStat
  }
`;

/** All published posts, newest first. */
export const allPostsQuery = groq`
  *[_type == "post"] | order(date desc) {
    _id,
    title,
    "slug": slug.current,
    date,
    category,
    color,
    excerpt,
    coverImage,
    "body": body
  }
`;

/** All post slugs (for generateStaticParams). */
export const allPostSlugsQuery = groq`
  *[_type == "post"] { "slug": slug.current }
`;

/** A single post by slug (with full body blocks). */
export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    date,
    category,
    color,
    excerpt,
    coverImage,
    body
  }
`;

/** All services, ordered by the `order` field. */
export const allServicesQuery = groq`
  *[_type == "service"] | order(order asc, title asc) {
    _id,
    title,
    subtitle,
    color,
    desc,
    skills,
    iconName,
    order
  }
`;

/** Site settings singleton. */
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    contactEmail,
    tagline,
    aboutTeaser
  }
`;

/** Page metadata (SEO + social) for a single page, keyed by slug. */
export const pageMetadataQuery = groq`
  *[_type == "pageMetadata" && slug == $slug][0] {
    title,
    description,
    ogTitle,
    ogDescription,
    ogImage,
    heroHeading,
    heroTagline,
    heroBgImage,
    heroHashColor,
  }
`;

/** Page hero (door-scroll hero) for a single static page, keyed by slug. */
export const pageHeroQuery = groq`
  *[_type == "pageMetadata" && slug == $slug][0] {
    heroHeading,
    heroTagline,
    heroBgImage,
    heroHashColor,
  }
`;

/** Full About page content (singleton doc _id: "aboutPage"). */
export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0] {
    heroHeading,
    heroTagline,
    heroBgImage,
    heroHashColor,
    whoAmILabel,
    whoAmIHeading,
    whoAmIImage,
    whoAmIBody,
    stats[] { label, "target": value, suffix },
    journeyLabel,
    journeyHeading,
    journeySubheading,
    milestones[] {
      date,
      title,
      desc,
      image,
      accent,
      tags,
      projects[]-> { _id, title, "slug": slug.current, category, heroImage },
    },
    specialtiesLabel,
    specialtiesHeading,
    specialtiesSubheading,
    specialties[] { title, desc, iconName, color },
    philosophyLabel,
    philosophyHeading1,
    philosophyHeading2,
    philosophyBody,
  }
`;

/** Full homepage content (singleton doc _id: "homePage"). */
export const homePageQuery = groq`
  *[_type == "homePage"][0] {
    heroKicker,
    heroHeading,
    heroSubtitle,
    "heroPoster": heroPoster.asset->url,
    "heroVideoDesktop": heroVideoDesktop.asset->url,
    "heroVideoMobile": heroVideoMobile.asset->url,
  }
`;

/** "How We Work" process section (singleton doc _id: "howWeWork"). */
export const howWeWorkQuery = groq`
  *[_type == "howWeWork"][0] {
    label,
    heading,
    subheading,
    steps[] {
      number,
      title,
      description,
      details,
      accent,
      image,
    },
  }
`;

/** Services page copy (singleton doc _id: "servicesPage"). */
export const servicesPageQuery = groq`
  *[_type == "servicesPage"][0] {
    offerLabel,
    offerHeading,
    offerSubheading,
    bridgeLabel,
    bridgeHeading,
    bridgeBody,
    bridgeCtaText,
    bridgeCtaLink,
  }
`;
