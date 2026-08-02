import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import DecoBlob from "@/components/DecoBlob";
import InsightCard from "@/components/InsightCard";
import ScrollReveal from "@/components/ScrollReveal";
import { fetchSanity } from "@/lib/sanity";
import { allPostsQuery } from "@/lib/queries";
import { formatDate } from "@/lib/format";
import type { PostData } from "@/lib/types";

export default async function Insights() {
  const posts = await fetchSanity<PostData[]>(allPostsQuery);

  return (
    <section id="insights" className="py-28 md:py-36 bg-[#fcfcfc] relative overflow-hidden">
      <DecoBlob size="w-[350px] h-[350px]" position="right-[-150px] top-1/3" color="bg-[#5b7cfa]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <ScrollReveal className="mb-16">
          <SectionHeading
            label="Our Insights"
            heading="Stay Ahead with the Latest in Digital Marketing"
            headingSize="lg"
          />
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <InsightCard key={post._id} post={{ ...post, date: formatDate(post.date) }} i={i} />
          ))}
        </div>

        {/* If no posts, hide empty card row gracefully */}
        {posts.length === 0 && (
          <p className="text-center text-[#999] text-sm py-12">
            Insights coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
