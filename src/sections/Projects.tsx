import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { ProjectStack } from "@/components/ProjectCard";
import ProjectStickyStack from "@/components/ProjectStickyStack";
import { fetchSanity } from "@/lib/sanity";
import { projectCardsQuery } from "@/lib/queries";
import { resolveImage } from "@/lib/image";
import type { ProjectCardData } from "@/lib/types";

export default async function Projects() {
  const projects = await fetchSanity<ProjectCardData[]>(projectCardsQuery);

  // Featured → sticky scroll stack (first N flagged featured)
  const featured = projects
    .filter((p) => p.featured)
    .map((p) => ({
      category: p.category,
      title: p.title,
      slug: p.slug,
      color: p.color || "#f55733",
      image: resolveImage(p.heroImage),
    }));

  // Everything else → "More Projects" grid
  const more = projects
    .filter((p) => !p.featured)
    .map((p) => ({
      year: p.year || "2025",
      category: p.category,
      title: p.title,
      slug: p.slug,
      image: resolveImage(p.heroImage),
    }));

  return (
    <>
      {/* Header — inside overflow-hidden safe wrapper */}
      <section className="bg-[#fcfcfc] relative overflow-hidden">
        <div className="pt-28 md:pt-36 max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <SectionHeading
              label="Featured Projects"
              heading="Showcasing Most Impactful Work"
              headingSize="lg"
              className="mb-16"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Sticky scroll stack — NO overflow-hidden ancestor */}
      {featured.length > 0 && <ProjectStickyStack projects={featured} />}

      {/* More Projects */}
      <section className="pb-28 md:pb-36 bg-[#fcfcfc] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <div className="mb-10">
              <h2 className="section-heading text-2xl md:text-3xl">More Projects</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {more.map((project, i) => (
              <ProjectStack
                index={i}
                key={project.slug}
                category={project.category}
                title={project.title}
                slug={project.slug}
                image={project.image}
                year={project.year} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
