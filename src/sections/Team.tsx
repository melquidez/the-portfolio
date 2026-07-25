import ScrollReveal from "@/components/ScrollReveal";
import TeamGrid, { defaultTeam } from "@/components/TeamGrid";

export default function Team() {
  return (
    <section id="team" className="py-28 md:py-36 bg-[#fcfcfc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <ScrollReveal>
          <p className="section-label flex items-center gap-2 mb-3">
            <span className="section-braces">{`{`}</span>
            Meet Our Team
            <span className="section-braces">{`}`}</span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mb-16">
            <h2 className="section-heading">
              Creative Professionals at Your Service
            </h2>
          </div>
        </ScrollReveal>

        <TeamGrid members={defaultTeam} />
      </div>
    </section>
  );
}
