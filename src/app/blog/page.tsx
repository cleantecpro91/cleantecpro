import Link from "next/link";
import { BRAND } from "@/lib/data";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import type { Metadata } from "next";
import { POSTS } from "@/lib/blog-data-new";

export const metadata: Metadata = {
  title: "Blog — Home Maintenance Tips, Cleaning Guides & UAE Property Care Advice",
  description: `Expert tips, step-by-step guides, and practical insights on home maintenance, cleaning, AC care, plumbing, pest control and property management in the UAE. By ${BRAND.shortName}.`,
  alternates: { canonical: `${BRAND.website}/blog` },
  openGraph: {
    title: `Blog & Resources | ${BRAND.shortName}`,
    description: "Expert home maintenance tips and service guides for UAE homeowners.",
    url: `${BRAND.website}/blog`,
  },
};

export default function BlogPage() {
  const dynamicPosts = Object.entries(POSTS).map(([slug, data]) => ({
    title: data.title,
    slug,
    excerpt: data.metaDescription || "Read more about our professional services and tips for property maintenance in the UAE.",
    category: data.category,
    date: data.date,
    readTime: data.readTime,
  }));

  // Sort descending by date
  dynamicPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <div className="bg-slate-50 border-b border-slate-200 pt-32 pb-16">
        <div className="container-main">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
            ]}
          />
          <div className="max-w-2xl mt-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Tips, Guides & Insights
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Practical advice, maintenance checklists, and professional guides to keep your UAE property in perfect condition all year round.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="container-main">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dynamicPosts.map((post) => (
              <article key={post.slug} className="premium-card flex flex-col h-full hover:shadow-lg transition-shadow">
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wide">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {post.readTime} read
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-brand-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-xs font-medium text-slate-500">
                      {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-sm font-bold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 group"
                    >
                      Read Article 
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="container-main max-w-3xl">
          <h2 className="text-3xl font-extrabold mb-6">Want to stay updated?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Whether you need a full AC overhaul, a deep cleaning, or just regular home maintenance, our experts are ready.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="btn-primary w-full sm:w-auto text-lg px-8 py-4">
              Book a Service
            </Link>
            <a href={`tel:${BRAND.whatsapp}`} className="btn-outline w-full sm:w-auto text-lg px-8 py-4 !border-slate-700 !text-white hover:!bg-slate-800">
              Call Support
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
