import Link from "next/link";
import { BRAND } from "@/lib/data";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import type { Metadata } from "next";
import { POSTS } from "@/lib/blog-data-new";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return { title: "Blog Post Not Found" };
  
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.title,
    alternates: { canonical: `${BRAND.website}/blog/${slug}` },
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.title,
      url: `${BRAND.website}/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [BRAND.shortName],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS[slug] || {
    title: slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    category: "General",
    date: "2025-01-01",
    readTime: "5 min",
    metaTitle: "Article Not Found",
    metaDescription: "This article could not be found.",
    content: "<p>The requested article could not be found. Please check back later or browse our other posts.</p>"
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.metaTitle || post.title,
    description: post.metaDescription,
    author: {
      "@type": "Organization",
      "name": BRAND.shortName,
    },
    publisher: {
      "@type": "Organization",
      "name": BRAND.shortName,
      "logo": {
        "@type": "ImageObject",
        "url": `${BRAND.website}/logo.webp`
      }
    },
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BRAND.website}/blog/${slug}`
    }
  };

  const faqSchema = post.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f: any) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="bg-slate-50 border-b border-slate-200 pt-32 pb-12">
        <div className="container-main">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title, href: `/blog/${slug}` },
            ]}
          />
          <div className="max-w-3xl mx-auto text-center mt-8">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-bold tracking-wide uppercase mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-sm text-slate-500 font-medium">
              <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              <span>•</span>
              <span>{post.readTime} read</span>
            </div>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <article 
              className="prose prose-slate prose-lg md:prose-xl max-w-none prose-headings:font-bold prose-a:text-brand-600 prose-img:rounded-2xl"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-16 pt-12 border-t border-slate-200">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {post.faqs.map((faq: any, i: number) => (
                    <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <h3 className="text-lg font-bold text-slate-900 mb-3">{faq.q}</h3>
                      <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="container-main max-w-3xl">
          <h2 className="text-3xl font-extrabold mb-6">Need Professional Home Services?</h2>
          <p className="text-lg text-slate-300 mb-8">
            From deep cleaning to AC maintenance, {BRAND.shortName} provides trusted, reliable, and expert services across the UAE.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="btn-primary w-full sm:w-auto text-lg px-8 py-4">
              Book a Service Online
            </Link>
            <a href={`tel:${BRAND.whatsapp}`} className="btn-whatsapp w-full sm:w-auto text-lg px-8 py-4">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
