import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import MountReveal from "@/components/MountReveal";
import { fetchSanity } from "@/lib/sanity";
import { projectBySlugQuery, projectCardsQuery } from "@/lib/queries";
import { resolveImage } from "@/lib/image";
import { allProjectSlugsQuery } from "@/lib/queries";
import type { Project, ProjectCardData } from "@/lib/types";

// Generate static paths for every project (for SSG at build time).
export async function generateStaticParams() {
  const slugs = await fetchSanity<{ slug: string }[]>(allProjectSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchSanity<Project>(projectBySlugQuery, { slug });
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.subtitle || project.description || undefined,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchSanity<Project>(projectBySlugQuery, { slug });
  const all = await fetchSanity<ProjectCardData[]>(projectCardsQuery);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">
          Project Not Found
        </h1>
        <p className="text-[#757575] max-w-md text-center mb-8">
          The project you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[#f55733] hover:underline text-sm font-semibold"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Back to Projects
        </Link>
      </div>
    );
  }

  // Latest projects (3 most recent non-current), for the bottom nav.
  const latestProjects = all
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      category: p.category,
      title: p.title,
      image: resolveImage(p.heroImage),
      color: p.color || "#f55733",
    }));

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative min-h-[70vh] flex flex-col justify-end pt-32 pb-12 md:pb-20 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={resolveImage(project.heroImage)}
            alt={project.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
          <MountReveal>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: project.color }}
              />
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: project.color }}
              >
                {project.category}
              </p>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-white mb-4">
              {project.title}
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
              {project.subtitle}
            </p>
          </MountReveal>

          {/* Meta bar */}
          <MountReveal delay={0.2} className="mt-8 flex flex-wrap gap-6 md:gap-10 text-sm">
            {[
              { label: "Year", value: project.year || "2025" },
              { label: "Client", value: project.client },
              { label: "Industry", value: project.industry },
              { label: "Duration", value: project.duration },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-white/40 text-xs uppercase tracking-[0.15em] mb-1">{item.label}</p>
                <p className="text-white/80 font-medium">{item.value}</p>
              </div>
            ))}
          </MountReveal>
        </div>
      </section>

      {/* ===== Content ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc]">
        <div className="max-w-4xl mx-auto px-6 md:px-16">
          {/* Description */}
          <ScrollReveal>
            <div className="mb-16">
              <p className="text-body text-lg leading-relaxed">
                {project.description}
              </p>
            </div>
          </ScrollReveal>

          {/* Divider */}
          <div className="w-full h-px bg-[#eee] mb-16" />

          {/* Sections */}
          {[
            { title: "Objective", content: project.objective, icon: "🎯" },
            { title: "Challenge", content: project.challenge, icon: "⚡" },
            { title: "Result", content: project.result, icon: "✨" },
          ].map((section, i) => (
            <ScrollReveal key={section.title} delay={i * 0.1}>
              <div className="mb-16 last:mb-0">
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-0.5">{section.icon}</span>
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333] mb-3">
                      {section.title}
                    </h2>
                    <p className="text-body text-base leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}

          {/* Result stat highlight */}
          <ScrollReveal delay={0.3}>
            <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#f55733]/5 to-[#333]/5 border border-[#eee] text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#999] mb-2">Key Result</p>
              <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#333]">
                {project.resultStat}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== Latest Projects ===== */}
      {latestProjects.length > 0 && (
        <section className="py-20 md:py-28 bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <ScrollReveal>
              <div className="mb-12">
                <h2 className="section-heading text-2xl md:text-3xl">Latest Projects</h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestProjects.map((p, i) => (
                <ScrollReveal key={p.slug} delay={i * 0.1}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group block overflow-hidden rounded-2xl bg-white border border-[#eee] transition-all duration-500 hover:shadow-xl hover:shadow-black/5"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f5f5f5]">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: p.color }}>
                        {p.category}
                      </p>
                      <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300">
                        {p.title}
                      </h4>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>

            {/* Back button */}
            <div className="mt-12 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#757575] hover:text-[#f55733] transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                Back to All Projects
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
