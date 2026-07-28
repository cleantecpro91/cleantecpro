import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "AC Maintenance in Tourist Club Area Abu Dhabi: Complete Guide for Homes, Apartments, Offices & Shops | CleanTecPro",
  description: "Professional AC maintenance in Tourist Club Area Abu Dhabi for apartments, homes, offices & shops. Complete guide covering signs, checklist, cost factors & same-day service.",
  keywords: [
    "AC maintenance in Tourist Club Area Abu Dhabi",
    "AC maintenance Tourist Club Area",
    "AC service Tourist Club Area",
    "AC repair Tourist Club Area",
    "AC cleaning Tourist Club Area",
    "air conditioning maintenance Tourist Club Area",
    "HVAC service Abu Dhabi",
    "split AC maintenance Tourist Club Area",
    "central AC maintenance Tourist Club Area",
    "ducted AC maintenance Abu Dhabi",
    "AC inspection Tourist Club Area",
    "emergency AC repair Tourist Club Area",
    "same day AC service Tourist Club Area",
    "home AC maintenance Tourist Club Area",
    "apartment AC service Tourist Club Area",
    "office AC maintenance Abu Dhabi",
    "commercial AC maintenance Abu Dhabi"
  ],
  alternates: { canonical: `${BRAND.website}/blog/ac-maintenance-tourist-club-area-abu-dhabi` },
  openGraph: {
    title: "AC Maintenance in Tourist Club Area Abu Dhabi: Complete Guide",
    description: "Professional AC maintenance in Tourist Club Area Abu Dhabi. Complete guide for apartments, homes, offices & shops with same-day service.",
    url: `${BRAND.website}/blog/ac-maintenance-tourist-club-area-abu-dhabi`,
    type: "article",
    publishedTime: "2025-07-07T00:00:00Z",
    modifiedTime: "2025-07-27T00:00:00Z",
    authors: ["CleanTecPro"],
    images: [{ url: `${BRAND.website}/og-image.png`, width: 1200, height: 630, alt: "AC Maintenance in Tourist Club Area Abu Dhabi - CleanTecPro" }],
  },
  twitter: { card: "summary_large_image", title: "AC Maintenance in Tourist Club Area Abu Dhabi | CleanTecPro", description: "Professional AC maintenance for apartments, homes & offices in Tourist Club Area. Same-day service.", images: [`${BRAND.website}/og-image.png`] },
};

const articleSchema = {
  "@context": "https://schema.org", "@type": "Article",
  headline: "AC Maintenance in Tourist Club Area Abu Dhabi: Complete Guide for Homes, Apartments, Offices and Shops",
  author: { "@type": "Organization", name: "CleanTecPro", url: BRAND.website },
  publisher: { "@type": "Organization", name: "CleanTecPro", logo: { "@type": "ImageObject", url: `${BRAND.website}/logo.webp` } },
  datePublished: "2025-07-07", dateModified: "2025-07-27",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BRAND.website}/blog/ac-maintenance-tourist-club-area-abu-dhabi` },
};

const serviceSchema = {
  "@context": "https://schema.org", "@type": "Service",
  name: "AC Maintenance in Tourist Club Area Abu Dhabi",
  description: "Professional air conditioning maintenance for residential and commercial properties in Tourist Club Area, Abu Dhabi.",
  provider: { "@type": "LocalBusiness", name: "CleanTecPro", url: BRAND.website, telephone: BRAND.phone },
  areaServed: { "@type": "Place", name: "Tourist Club Area, Abu Dhabi, UAE" },
  serviceType: "AC Maintenance",
};

const faqSchema = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How do I know if my AC needs service?", acceptedAnswer: { "@type": "Answer", text: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, it needs service. Bad smells and rising electricity bills are also strong signs." } },
    { "@type": "Question", name: "Is AC maintenance worth it for apartments and offices?", acceptedAnswer: { "@type": "Answer", text: "Yes. Maintenance helps prevent breakdowns, keeps air cleaner, and reduces energy waste." } },
    { "@type": "Question", name: "Can maintenance fix AC not cooling?", acceptedAnswer: { "@type": "Answer", text: "Sometimes yes, especially if the issue is dirty filters, blocked coils, or poor airflow. If the problem is electrical or refrigerant-related, repair may also be needed." } },
  ],
};

const warningSignsData = [
  { icon: "❄️", title: "Weak Cooling", description: "Dirty filters, dusty coils, low refrigerant, or airflow restriction.", urgency: "high" },
  { icon: "💧", title: "Water Leakage", description: "Often points to clogged drain line or dirty coil.", urgency: "medium" },
  { icon: "😷", title: "Bad Smell", description: "Dust, moisture, or microbial buildup inside the system.", urgency: "medium" },
  { icon: "🔊", title: "Noise or Vibration", description: "Signals loose parts, fan issues, or electrical wear.", urgency: "high" },
  { icon: "💨", title: "Weak Airflow", description: "Low airflow even at high fan speed.", urgency: "high" },
  { icon: "📈", title: "Rising Bills", description: "Higher costs with no change in usage.", urgency: "medium" },
  { icon: "⚡", title: "Frequent Shutdowns", description: "Unit stops or breaker trips repeatedly.", urgency: "high" },
  { icon: "🐌", title: "Slow Startup", description: "AC takes too long to cool down.", urgency: "medium" },
];

const maintenanceChecklist = [
  "Clean or replace air filters", "Clean evaporator coils", "Clean condenser coils", "Clear drain lines",
  "Check thermostat accuracy", "Inspect electrical connections", "Test fan motor and capacitor",
  "Check refrigerant pressure if required", "Inspect airflow and cooling output", "Remove dust from accessible components",
  "Test for leaks, vibration, and noise", "Confirm stable operation after service"
];

const areasCovered = ["Tourist Club Area", "Nearby apartment buildings", "Nearby office towers", "Nearby retail spaces"];

export default function ACMaintenanceTouristClubAreaPage() {
  return (
    <>
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 text-white pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10"><div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent"></div></div>
        <div className="container-main relative z-10">
          <nav className="mb-8 flex items-center gap-1 text-xs font-medium text-brand-200">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link><span>/</span>
            <span className="text-brand-300">AC Maintenance in Tourist Club Area Abu Dhabi</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">HVAC Guide | Updated 2025</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 tracking-tight">
              AC Maintenance in <span className="text-brand-400">Tourist Club Area Abu Dhabi</span>: Complete Guide for Homes, Apartments, Offices &amp; Shops
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Dense, high-usage urban area where cooling systems work hard and fail fast if ignored. Professional AC maintenance keeps your property comfortable year-round.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quote?service=ac-maintenance-tourist-club-area" className="btn-primary !py-3.5 !px-8 !text-base inline-flex items-center gap-2">Get Free Quote</Link>
              <a href={`tel:${BRAND.phone}`} className="px-6 py-3.5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 inline-flex items-center gap-2">Call Now</a>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 text-sm">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Same-Day Service</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Central Abu Dhabi</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Certified Technicians</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <p className="text-lg text-slate-600 font-medium italic text-center mb-12 border-b pb-8">
            AC maintenance in Tourist Club Area Abu Dhabi matters because this is a dense, high-usage urban area where cooling systems work hard and fail fast if ignored.
          </p>

          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            Why AC Maintenance Matters Here
          </h2>

          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>Tourist Club Area has a mix of apartments, offices, and commercial units, which means AC systems run for long hours and collect dust quickly. That leads to weak cooling, higher bills, bad airflow, and sudden breakdowns.</p>
            <p>Regular maintenance helps keep the unit efficient, reduces strain on the system, and lowers the chance of emergency repairs during peak heat. In a busy Abu Dhabi area, that is not a luxury; it is basic property upkeep.</p>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-white mb-4 text-center">Common AC Problems in Tourist Club Area</h2>
          <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">If your AC is already acting up, maintenance is overdue.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {warningSignsData.map((sign, idx) => (
              <div key={idx} className={`bg-slate-800/80 backdrop-blur border ${sign.urgency === "high" ? "border-red-400/40" : "border-slate-700"} rounded-2xl p-5 hover:border-brand-400/50 transition-all`}>
                <span className="text-3xl block mb-3">{sign.icon}</span>
                <h3 className="font-bold text-white text-sm mb-2">{sign.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{sign.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Maintenance Includes */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            What AC Maintenance Should Include
          </h2>
          <p className="text-slate-500 mb-10 text-lg">A proper AC maintenance visit should be practical, not cosmetic.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="premium-card p-6 border-l-4 border-l-brand-500">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Indoor Unit Service</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Opened and cleaned thoroughly. Blower, evaporator coil, filter, and drain tray inspected.</p>
            </div>
            <div className="premium-card p-6 border-l-4 border-l-emerald-500">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Outdoor Unit Service</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Cleaned so heat exchange is not blocked. Condenser, fan motor, wiring inspected.</p>
            </div>
            <div className="premium-card p-6 border-l-4 border-l-blue-500">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Performance Check</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Tested for airflow, temperature drop, and stable operation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Checklist */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">AC Maintenance Checklist</h2>
          <div className="premium-card p-8">
            <div className="grid sm:grid-cols-2 gap-3">
              {maintenanceChecklist.map((item, idx) => (
                <label key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-default">
                  <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold flex-shrink-0">{idx + 1}</span>
                  <span className="text-sm text-slate-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16 bg-brand-900 text-white">
        <div className="container-main max-w-5xl">
          <h2 className="text-2xl font-black text-white mb-10 text-center">Residential and Commercial Service</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🏢", title: "Apartments", desc: "Routine filter cleaning, drainage checks, cooling tests. Temperature consistency, noise, odors." },
              { icon: "🏬", title: "Offices", desc: "Stable cooling for staff comfort and productivity. Breakdown during work hours costly." },
              { icon: "🛒", title: "Shops & Retail", desc: "Reliable cooling for customer experience. Maintenance cheaper than downtime." },
              { icon: "🏗️", title: "Managed Buildings", desc: "Scheduled maintenance and recurring inspections for property managers." },
            ].map((service, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6">
                <span className="text-3xl block mb-4">{service.icon}</span>
                <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">Areas Covered Nearby</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {areasCovered.map((area, idx) => (
              <span key={idx} className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700">{area}</span>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500">Service extends to surrounding Abu Dhabi central areas.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I know if my AC needs service?", a: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, it needs service. Bad smells and rising electricity bills are also strong signs." },
              { q: "Is AC maintenance worth it for apartments and offices?", a: "Yes. Maintenance helps prevent breakdowns, keeps air cleaner, and reduces energy waste." },
              { q: "Can maintenance fix AC not cooling?", a: "Sometimes yes, especially if the issue is dirty filters, blocked coils, or poor airflow. If the problem is electrical or refrigerant-related, repair may also be needed." },
              { q: "How often should AC be serviced?", a: "At least twice a year for most properties. Heavily used systems may need more frequent checks." },
            ].map((faq, idx) => (
              <div key={idx} className="premium-card p-6">
                <h3 className="font-bold text-slate-900 mb-3">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-700 text-white">
        <div className="container-main text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-4">Book AC Maintenance in Tourist Club Area</h2>
          <p className="text-brand-100 mb-8 max-w-xl mx-auto text-lg">Get a free quote for professional AC maintenance. Same-day service available.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote?service=ac-maintenance-tourist-club-area" className="bg-white text-brand-800 hover:bg-slate-100 font-extrabold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 text-base shadow-xl">Get Free Quote</Link>
            <a href={`tel:${BRAND.phone}`} className="border-2 border-white/40 text-white font-bold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 hover:bg-white/10 transition-all">Call Now</a>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-5 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[["AC & HVAC Services", "/services/ac-hvac"], ["Deep Cleaning", "/services/cleaning/deep-cleaning"], ["Abu Dhabi Locations", "/locations/abu-dhabi"], ["AMC Plans", "/amc"], ["Contact Us", "/contact"]].map(([label, url], idx) => (
              <Link key={idx} href={url} className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm transition-all">{label}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
