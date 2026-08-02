import { fetchSanity } from "@/lib/sanity";
import { allServicesQuery } from "@/lib/queries";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import type { ServiceData } from "@/lib/types";

export default async function Services() {
  const services = await fetchSanity<ServiceData[]>(allServicesQuery);

  return (
    <section id="services" className="relative bg-[#fcfcfc] py-28 md:py-36">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] opacity-[0.04] rounded-full" style={{ background: 'radial-gradient(circle, #f55733, transparent)' }} />
        <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] opacity-[0.03] rounded-full" style={{ background: 'radial-gradient(circle, #5b7cfa, transparent)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <div className="mb-16 md:mb-20">
          <SectionHeading
            label="Our Services"
            heading="Explore what we can do for you"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s._id} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
