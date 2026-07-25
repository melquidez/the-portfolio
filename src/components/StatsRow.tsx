import AnimatedCounter from "./AnimatedCounter";

interface Stat {
    label: string;
    target: number;
    suffix?: string;
}

interface StatsRowProps {
    stats: Stat[];
    className?: string;
}

export default function StatsRow({ stats, className = "" }: StatsRowProps) {
    return (
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${className}`}>
            {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                    <div className="inline-flex items-baseline gap-0.5">
                        <span className="font-[family-name:var(--font-display)] text-3xl lg:text-4xl font-black text-[#f55733]">
                            <AnimatedCounter
                                target={stat.target}
                                suffix={stat.suffix || ""}
                            />
                        </span>
                    </div>
                    <p className="text-[11px] text-[#757575] font-medium mt-1 uppercase tracking-[0.1em]">
                        {stat.label}
                    </p>
                </div>
            ))}
        </div>
    );
}
