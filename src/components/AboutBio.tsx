import StatsRow from "@/components/StatsRow";

const stats = [
    { label: "Years Experience", target: 10 },
    { label: "Graphics Done", target: 100, suffix: "+" },
    { label: "Web Projects", target: 10, suffix: "+" },
    { label: "Marketing", target: 3, suffix: "yr" },
];

export function AboutHeading() {
    return (
        <>
            <p className="section-label flex items-center gap-2 mb-3">
                <span className="section-braces">{`{`}</span>
                Who I Am
                <span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-16">
                Creative. Developer. Growth Strategist.
            </h2>
        </>
    );
}

export default function AboutBio() {
    return (
        <>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#f55733]" />
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                    My story
                </span>
            </div>

            <p className="text-body mb-6">
                I&apos;m <strong>Melquidez Lazaro</strong> — and MELQUIDEZ is me. A single,
                multi-disciplinary professional who started in a <strong>high school
                computer lab</strong> with a single HTML lesson and never looked back.
            </p>

            <p className="text-body mb-6">
                I was a college dropout who couldn&apos;t get hired as a developer — so I
                <strong> pivoted to design</strong>, taught myself Photoshop, and learned through
                real client work. Landed a role as a <strong>Graphic Artist at a printing
                press</strong>, learned production machinery and layout from the inside,
                while freelancing code on the side.
            </p>

            <p className="text-body mb-6">
                A management shift moved me into <strong>marketing</strong>. That&apos;s when I
                realized marketing and technology share the same DNA — neither is ever
                settled. Today I focus on <strong>growth strategy</strong> while exploring how
                <strong> AI and automation</strong> can transform how marketing gets done.
            </p>

            <p className="text-body mb-8">
                MELQUIDEZ is where all these paths meet. Design, code, marketing, AI —
                not separate skills, but one integrated way of thinking.
            </p>

            <StatsRow stats={stats} />
        </>
    );
}
