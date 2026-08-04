import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import ScrollReveal from "@/components/ScrollReveal";
import { allPostSlugsQuery, postBySlugQuery } from "@/lib/queries";
import { fetchSanity } from "@/lib/sanity";
import { resolveImage } from "@/lib/image";
import { formatDate } from "@/lib/format";
import type { PostData } from "@/lib/types";

export async function generateStaticParams() {
  const slugs = await fetchSanity<{ slug: string }[]>(allPostSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchSanity<PostData>(postBySlugQuery, { slug });
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt || undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchSanity<PostData>(postBySlugQuery, { slug });

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">
          Post Not Found
        </h1>
        <p className="text-[#757575] max-w-md text-center mb-8">
          The article you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-[#f55733] hover:underline text-sm font-semibold"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-20 bg-[#fcfcfc] min-h-screen">
      {/* Header */}
      <header className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-2 text-xs text-[#757575] mb-5">
            <span>{formatDate(post.date)}</span>
            {post.category && (
              <>
                <span className="text-[#cfcfcf]">/</span>
                <span className="font-semibold" style={{ color: post.color }}>
                  {post.category}
                </span>
              </>
            )}
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-[#333] mb-5">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-lg text-[#545454] leading-relaxed">{post.excerpt}</p>
          )}
        </ScrollReveal>
      </header>

      {/* Cover image */}
      {post.coverImage && (
        <div className="max-w-4xl mx-auto px-6 mt-10">
          <div className="relative w-full aspect-[21/9] overflow-hidden rounded-3xl">
            <Image
              src={resolveImage(post.coverImage)}
              alt={post.title}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="max-w-3xl mx-auto px-6 mt-12">
        <div className="prose-article space-y-6 text-[#333] leading-relaxed text-lg">
          {post.body ? (
            <PortableText
              value={post.body}
              components={{
                block: {
                  h2: ({ children }) => (
                    <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#333] mt-10 mb-4">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[#333] mt-8 mb-3">
                      {children}
                    </h3>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-[#f55733] pl-6 italic text-[#545454] my-6">
                      {children}
                    </blockquote>
                  ),
                },
                marks: {
                  link: ({ children, value }) => (
                    <a
                      href={value?.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f55733] underline"
                    >
                      {children}
                    </a>
                  ),
                },
                list: {
                  bullet: ({ children }) => (
                    <ul className="list-disc pl-6 space-y-2 my-4">{children}</ul>
                  ),
                  number: ({ children }) => (
                    <ol className="list-decimal pl-6 space-y-2 my-4">{children}</ol>
                  ),
                },
                types: {
                  image: ({ value }) => (
                    <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl my-6">
                      <Image
                        src={resolveImage(value)}
                        alt=""
                        fill
                        sizes="(max-width: 896px) 100vw, 896px"
                        className="object-cover"
                      />
                    </div>
                  ),
                },
              }}
            />
          ) : (
            <p className="text-[#757575]">This article doesn&apos;t have any content yet.</p>
          )}
        </div>
      </div>

      {/* Back link */}
      <div className="max-w-3xl mx-auto px-6 mt-16">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#757575] hover:text-[#f55733] transition-colors duration-300"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Back to Blog
        </Link>
      </div>
    </article>
  );
}
