import ScrollJackHero from "@/components/ScrollJackHero";
import Contact from "@/sections/Contact";
import { fetchSanity } from "@/lib/sanity";
import { pageHeroQuery } from "@/lib/queries";
import { resolveImage } from "@/lib/image";
import type { PageHero } from "@/lib/types";

export const revalidate = 60;

export default async function ContactPage() {
    const hero = await fetchSanity<PageHero | null>(pageHeroQuery, {
        slug: "contact",
    });
    return (
        <div className="bg-[#fcfcfc]">
            <ScrollJackHero
                bgImage={hero?.heroBgImage ? resolveImage(hero.heroBgImage) : "/assets/images/6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg"}
                tagline={hero?.heroTagline ?? "Every great project starts with a conversation. Let's start yours."}
                heading={hero?.heroHeading ?? "contact"}
                hashColor={hero?.heroHashColor ?? "#f55733"}
            />

            {/* ===== Contact ===== */}
            <Contact />
        </div>
    );
}
