import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import DecoBlob from "@/components/DecoBlob";
import ProcessSteps from "@/components/ProcessSteps";
import { fetchSanity } from "@/lib/sanity";
import { howWeWorkQuery } from "@/lib/queries";
import type { HowWeWorkData } from "@/lib/types";

/**
 * "How We Work" process section — a single shared component rendered on
 * BOTH the homepage and the Services page. Content (header + steps) is
 * fetched from the Sanity `howWeWork` singleton, so editing it in the CMS
 * updates both pages. The animated steps render client-side via ProcessSteps.
 */
export default async function HowWeWork() {
    const data = await fetchSanity<HowWeWorkData | null>(howWeWorkQuery);

    const steps = data?.steps || [];

    return (
        <section
            id="process"
            className="py-28 md:py-36 bg-white relative overflow-hidden"
        >
            {/* Decorative SVG */}
            <div className="absolute right-8 top-20 opacity-[0.04] pointer-events-none hidden lg:block">
                <Image
                    src="/assets/images/nndxp7GpWoddHJ8n6U24blncI.svg"
                    alt=""
                    width={48}
                    height={48}
                />
            </div>

            <DecoBlob size="w-[300px] h-[300px]" position="left-[-100px] bottom-1/3" color="bg-[#f55733]" />
            <DecoBlob size="w-[200px] h-[200px]" position="right-[-50px] top-1/4" color="bg-[#5b7cfa]" />

            <div className="relative max-w-6xl mx-auto px-6 md:px-16">
                {/* Header */}
                <ScrollReveal>
                    <SectionHeading
                        label={data?.label || "How We Work"}
                        heading={data?.heading || "Strategic Steps to Impactful Results"}
                        subheading={
                            data?.subheading ||
                            "From initial conversation to long-term success — our proven process ensures every project is built on strategy, creativity, and precision."
                        }
                        className="mb-16 md:mb-20"
                    />
                </ScrollReveal>

                {/* Process Steps with Timeline */}
                {steps.length > 0 ? (
                    <ProcessSteps steps={steps} />
                ) : (
                    <p className="text-center text-[#757575]">Process steps coming soon.</p>
                )}
            </div>
        </section>
    );
}
