import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import InsightCard from "@/components/InsightCard";
import { fetchSanity } from "@/lib/sanity";
import { allPostsQuery } from "@/lib/queries";
import { formatDate } from "@/lib/format";
import type { PostData } from "@/lib/types";
import { pageMetadataQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "blog" });
  return buildPageMetadata(meta as never, {
    description:
      "Notes on AI, creative workflows, and growth strategy from Melquidez Lazaro — where design, code, and marketing meet.",
  }, undefined, "/blogs");
}

export default async function BlogsPage() {
  const posts = await fetchSanity<PostData[]>(allPostsQuery);

  return (
    <section className="py-28 md:py-36 bg-[#fcfcfc] min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="mb-16">
          <SectionHeading
            label="The Journal"
            heading="Insights & Articles"
            headingSize="lg"
          />
        </div>

        {posts.length === 0 ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#333] mb-4">
              Blog
            </h1>
            <p className="text-[#757575] max-w-md text-center mb-8">
              Insights and articles from our team.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <InsightCard
                key={post._id}
                post={{ ...post, date: formatDate(post.date) }}
                i={i}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
