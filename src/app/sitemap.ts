import type { MetadataRoute } from "next";
import { SERVICE_CATEGORIES, UAE_EMIRATES, BRAND } from "@/lib/data";

// Fixed build-independent dates. Using `new Date()` made every URL claim it
// changed today, which is false and teaches Googlebot to ignore lastmod.
// Bump these by hand when the corresponding content actually changes.
const STATIC_LASTMOD = new Date("2026-07-01");
const SERVICE_LASTMOD = new Date("2026-06-15");
const LOCATION_LASTMOD = new Date("2026-06-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BRAND.website;

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: STATIC_LASTMOD, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/services`, lastModified: STATIC_LASTMOD, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/locations`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog`, lastModified: STATIC_LASTMOD, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/faq`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/amc`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/booking`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/quote`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: STATIC_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: STATIC_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/refund`, lastModified: STATIC_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/cancellation`, lastModified: STATIC_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = [];
  SERVICE_CATEGORIES.forEach((cat) => {
    servicePages.push({
      url: `${base}/services/${cat.slug}`,
      lastModified: SERVICE_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.8,
    });
    cat.subcategories.forEach((sub) => {
      servicePages.push({
        url: `${base}/services/${cat.slug}/${sub.slug}`,
        lastModified: SERVICE_LASTMOD,
        changeFrequency: "weekly",
        priority: 0.7,
      });
      sub.services.forEach((svc) => {
        servicePages.push({
          url: `${base}/services/${cat.slug}/${sub.slug}/${svc.slug}`,
          lastModified: SERVICE_LASTMOD,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      });
    });
  });

  const locationPages: MetadataRoute.Sitemap = [];
  UAE_EMIRATES.forEach((emirate) => {
    locationPages.push({
      url: `${base}/locations/${emirate.slug}`,
      lastModified: LOCATION_LASTMOD,
      changeFrequency: "monthly",
      priority: emirate.isPrimary ? 0.8 : 0.7,
    });
    emirate.cities.forEach((city) => {
      locationPages.push({
        url: `${base}/locations/${emirate.slug}/${city.slug}`,
        lastModified: LOCATION_LASTMOD,
        changeFrequency: "monthly",
        priority: emirate.isPrimary ? 0.7 : 0.6,
      });
    });
  });

  const blogPages: MetadataRoute.Sitemap = [
    { url: `${base}/blog/cleaning-ac-plumbing-services-al-nakheel-rak`, lastModified: new Date("2025-07-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/home-cleaning-ac-maintenance-al-dhait-rak`, lastModified: new Date("2025-07-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/villa-cleaning-garden-maintenance-al-hamra-rak`, lastModified: new Date("2025-07-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/apartment-villa-cleaning-ac-services-mina-al-arab-rak`, lastModified: new Date("2025-07-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/home-commercial-cleaning-services-julfar-rak`, lastModified: new Date("2025-07-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-al-nahda-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/sofa-cleaning-al-qasimia-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/villa-cleaning-muwaileh-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/apartment-deep-cleaning-al-khan-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/home-cleaning-business-bay-dubai`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/sofa-carpet-cleaning-jlt-dubai`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/villa-deep-cleaning-al-reem-island-abu-dhabi`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-ajman`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/pest-control-ras-al-khaimah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/villa-deep-cleaning-al-majaz-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/professional-deep-cleaning-services-dubai`, lastModified: new Date("2025-06-25"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-tips-uae-summers`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.6 },
    // Standalone AC-maintenance area guides (own route folders under /blog)
    { url: `${base}/blog/ac-maintenance-al-majaz-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-al-qasimia-sharjah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-al-raha-beach-abu-dhabi`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-tourist-club-area-abu-dhabi`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-yas-island-abu-dhabi`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-fujairah-city`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/ac-maintenance-dibba-fujairah`, lastModified: new Date("2025-07-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/sitemap`, lastModified: STATIC_LASTMOD, changeFrequency: "monthly", priority: 0.4 },
  ];

  return [...staticPages, ...servicePages, ...locationPages, ...blogPages];
}
