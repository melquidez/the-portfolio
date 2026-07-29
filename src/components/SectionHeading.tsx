interface SectionHeadingProps {
    label: string;
    heading: string;
    subheading?: string;
    center?: boolean;
    headingSize?: "sm" | "md" | "lg";
    className?: string;
}

export default function SectionHeading({
    label,
    heading,
    subheading,
    center = false,
    headingSize = "md",
    className = "",
}: SectionHeadingProps) {
    const alignClass = center ? "justify-center text-center" : "";
    const labelFlex = center ? "justify-center" : "";

    const sizeMap = {
        sm: "text-2xl md:text-3xl",
        md: "text-3xl md:text-5xl lg:text-6xl",
        lg: "section-heading",
    };

    return (
        <div className={className}>
            <p
                className={`section-label flex items-center gap-2 mb-3 ${labelFlex} ${alignClass}`}
            >
                <span className="section-braces">{`{`}</span>
                {label}
                <span className="section-braces">{`}`}</span>
            </p>
            <h2
                className={`${sizeMap[headingSize]} font-light text-[#333] leading-[1.1] ${alignClass}`}
            >
                {heading}
            </h2>
            {subheading && (
                <p
                    className={`font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mt-4 ${alignClass} ${center ? "mx-auto" : ""}`}
                >
                    {subheading}
                </p>
            )}
        </div>
    );
}
