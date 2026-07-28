import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "AC Maintenance in Al Nahda Sharjah: Complete Guide for Homes, Apartments, Offices & Shops | CleanTecPro",
  description: "Professional AC maintenance in Al Nahda Sharjah for apartments, homes, offices & shops. Complete guide covering signs, checklist, cost factors & same-day service near Sahara Centre.",
  keywords: [
    "AC maintenance in Al Nahda Sharjah",
    "AC maintenance Al Nahda Sharjah",
    "AC service Al Nahda Sharjah",
    "AC repair Al Nahda",
    "AC cleaning Al Nahda",
    "air conditioning maintenance Al Nahda",
    "HVAC service Sharjah",
    "split AC maintenance Al Nahda",
    "central AC maintenance Al Nahda",
    "ducted AC maintenance Sharjah",
    "AC inspection Al Nahda",
    "AC tune up Al Nahda",
    "AC filter cleaning Al Nahda",
    "AC coil cleaning Al Nahda",
    "condenser cleaning Al Nahda",
    "evaporator coil cleaning Al Nahda",
    "AC drain cleaning Al Nahda",
    "AC gas refill Al Nahda",
    "emergency AC repair Al Nahda",
    "same day AC service Al Nahda",
    "home AC maintenance Al Nahda",
    "apartment AC service Al Nahda",
    "office AC maintenance Sharjah",
    "commercial AC maintenance Sharjah"
  ],
  alternates: { canonical: `${BRAND.website}/blog/ac-maintenance-al-nahda-sharjah` },
  openGraph: {
    title: "AC Maintenance in Al Nahda Sharjah: Complete Guide for Homes, Apartments & Offices",
    description: "Professional AC maintenance in Al Nahda Sharjah. Complete guide covering signs, checklist, cost factors & same-day service for apartments, homes and offices.",
    url: `${BRAND.website}/blog/ac-maintenance-al-nahda-sharjah`,
    type: "article",
    publishedTime: "2025-07-07T00:00:00Z",
    modifiedTime: "2025-07-27T00:00:00Z",
    authors: ["CleanTecPro"],
    images: [{ url: `${BRAND.website}/og-image.png`, width: 1200, height: 630, alt: "AC Maintenance in Al Nahda Sharjah - CleanTecPro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AC Maintenance in Al Nahda Sharjah | CleanTecPro",
    description: "Professional AC maintenance for apartments, homes & offices in Al Nahda Sharjah. Same-day service available.",
    images: [`${BRAND.website}/og-image.png`],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AC Maintenance in Al Nahda Sharjah: Complete Guide for Homes, Apartments, Offices and Shops",
  description: "Comprehensive guide to AC maintenance in Al Nahda Sharjah covering signs, checklist, cost factors and professional service options.",
  author: { "@type": "Organization", name: "CleanTecPro", url: BRAND.website },
  publisher: { "@type": "Organization", name: "CleanTecPro", logo: { "@type": "ImageObject", url: `${BRAND.website}/logo.webp` } },
  datePublished: "2025-07-07",
  dateModified: "2025-07-27",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BRAND.website}/blog/ac-maintenance-al-nahda-sharjah` },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AC Maintenance in Al Nahda Sharjah",
  description: "Professional air conditioning maintenance for residential and commercial properties in Al Nahda, Sharjah.",
  provider: {
    "@type": "LocalBusiness",
    name: "CleanTecPro",
    url: BRAND.website,
    telephone: BRAND.phone,
    address: { "@type": "PostalAddress", addressLocality: "Sharjah", addressRegion: "Al Nahda", addressCountry: "AE" },
  },
  areaServed: { "@type": "Place", name: "Al Nahda, Sharjah, UAE" },
  serviceType: "AC Maintenance",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How do I know if my AC needs service?", acceptedAnswer: { "@type": "Answer", text: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, it needs service. Bad smell and higher bills are also strong warnings." } },
    { "@type": "Question", name: "Is AC maintenance important for apartments in Al Nahda?", acceptedAnswer: { "@type": "Answer", text: "Yes. Apartment AC units in busy urban areas collect dust quickly, and poor maintenance affects comfort, air quality, and energy use." } },
    { "@type": "Question", name: "Can maintenance fix AC not cooling?", acceptedAnswer: { "@type": "Answer", text: "Sometimes yes, especially if the issue is dirty filters, blocked coils, or poor airflow. If the problem is refrigerant, compressor, or electrical related, repair is also needed." } },
  ],
};

const warningSignsData = [
  { icon: "❄️", title: "Weak Cooling", description: "Dirty filters, dusty coils, low refrigerant, or poor airflow causing inadequate cooling.", urgency: "high" },
  { icon: "💧", title: "Water Leakage", description: "Water dripping from indoor unit due to blocked drain line or dirty coil.", urgency: "medium" },
  { icon: "😷", title: "Bad Smell", description: "Dust, moisture buildup, or microbial growth causing musty or foul odors.", urgency: "medium" },
  { icon: "🔊", title: "Noisy Operation", description: "Buzzing, rattling, or grinding indicating loose parts or motor issues.", urgency: "high" },
  { icon: "💨", title: "Weak Airflow", description: "Low airflow even at high fan speed suggesting blockage or fan problems.", urgency: "high" },
  { icon: "📈", title: "Rising Bills", description: "Higher electricity costs without increased usage indicating efficiency loss.", urgency: "medium" },
  { icon: "⚡", title: "Frequent Shutdowns", description: "Unit stops suddenly or circuit breaker trips repeatedly.", urgency: "high" },
  { icon: "🧊", title: "Ice Buildup", description: "Frost forming on coils or refrigerant lines.", urgency: "high" },
];

const maintenanceChecklist = [
  "Clean or replace filters",
  "Clean evaporator coils",
  "Clean condenser coils",
  "Clear drain lines",
  "Check thermostat accuracy",
  "Inspect wiring and electrical connections",
  "Test fan motor and capacitor",
  "Check refrigerant pressure if required",
  "Inspect airflow and cooling output",
  "Remove dust from accessible parts",
  "Confirm quiet, stable operation",
  "Check for leaks, smell, and vibration",
];

const alNahdaAreas = ["Al Nahda 1", "Al Nahda 2", "Nearby residential towers", "Nearby offices and retail units"];

export default function ACMaintenanceAlNahdaSharjahPage() {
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
            <span className="text-brand-300">AC Maintenance in Al Nahda Sharjah</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">HVAC Guide | Updated 2025</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 tracking-tight">
              AC Maintenance in <span className="text-brand-400">Al Nahda Sharjah</span>: Complete Guide for Homes, Apartments, Offices &amp; Shops
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Professional AC maintenance guide for Al Nahda residents. Dust, humidity, and constant AC usage demand regular servicing to prevent weak cooling, high bills, and sudden breakdowns.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quote?service=ac-maintenance-al-nahda-sharjah" className="btn-primary !py-3.5 !px-8 !text-base inline-flex items-center gap-2">Get Free Quote</Link>
              <a href={`tel:${BRAND.phone}`} className="px-6 py-3.5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 inline-flex items-center gap-2">Call Now</a>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 text-sm">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Same-Day Service</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Near Sahara Centre</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Certified Technicians</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <p className="text-lg text-slate-600 font-medium italic text-center mb-12 border-b pb-8">
            AC maintenance in Al Nahda Sharjah is not a luxury. Dust, humidity, and constant AC usage punish the system hard, so ignoring maintenance means weak cooling, higher bills, bad air quality, and eventual breakdowns.
          </p>

          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            Why AC Maintenance Matters in Al Nahda Sharjah
          </h2>

          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>Al Nahda is dense, busy, and heavily dependent on cooling, which means AC systems run for long hours and collect dust faster than people think. That leads to clogged filters, dirty coils, drainage problems, and a drop in cooling performance.</p>
            <p>Regular maintenance keeps airflow strong, reduces strain on the compressor, and helps prevent sudden failures during peak heat. For homes, that means comfort; for businesses, that means fewer complaints and less downtime.</p>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-white mb-4 text-center">Common AC Problems in Al Nahda</h2>
          <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">If your AC is already showing signs of trouble, the system is telling you maintenance was delayed.</p>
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
            What AC Maintenance Includes
          </h2>
          <p className="text-slate-500 mb-10 text-lg">A proper AC maintenance job should be thorough, not cosmetic. A real service visit should include filter cleaning, coil cleaning, drain flushing, electrical inspection, and a performance test.</p>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="premium-card p-8 border-l-4 border-l-brand-500">
              <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg">🏠</span>
                Indoor Unit Service
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">The indoor unit should be opened and cleaned properly so dust, buildup, and hidden grime are removed. The blower, evaporator coil, filter, and drain tray should all be checked.</p>
            </div>
            <div className="premium-card p-8 border-l-4 border-l-emerald-500">
              <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">🌤️</span>
                Outdoor Unit Service
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">The outdoor unit should be cleaned so heat exchange is not restricted by dust or debris. The technician should inspect the condenser, fan motor, wiring, and overall condition.</p>
            </div>
          </div>

          <div className="premium-card p-8 border-l-4 border-l-blue-500">
            <h3 className="text-xl font-bold text-slate-900 mb-5">Final Performance Check</h3>
            <p className="text-slate-600 text-sm leading-relaxed">After cleaning, the system should be tested to confirm airflow, cooling output, and stable operation. If the unit still underperforms, the issue may be electrical, refrigerant-related, or mechanical.</p>
          </div>
        </div>
      </section>

      {/* Maintenance Checklist */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">AC Maintenance Checklist</h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto">A proper AC maintenance checklist for Al Nahda properties should include:</p>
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

      {/* Residential vs Commercial */}
      <section className="py-16 bg-brand-900 text-white">
        <div className="container-main max-w-5xl">
          <h2 className="text-2xl font-black text-white mb-10 text-center">Residential and Commercial Service</h2>
          <p className="text-brand-200 text-center mb-10 max-w-2xl mx-auto">AC maintenance in Al Nahda should cover different property types because each one has different needs and failure patterns.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🏢", title: "Apartments", desc: "Filter cleaning, drainage checks, and cooling tests. Occupants care most about noise, smells, and cooling consistency." },
              { icon: "🏡", title: "Villas", desc: "Systems often run longer and may include multiple units or central setup. More dust load and more wear." },
              { icon: "🏬", title: "Offices & Shops", desc: "Stable cooling needed because bad AC affects staff comfort, customers, and daily operations." },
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

      {/* Pricing */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">AC Maintenance Cost in Al Nahda Sharjah</h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto text-sm">
            Cost depends on unit type, number of units, level of dirt, accessibility, and whether the job includes repair work. A split AC service is usually simpler than a central or ducted system.
          </p>
          <div className="premium-card p-8 text-center">
            <p className="text-slate-600 leading-relaxed mb-6">We provide honest quotes based on your actual situation. Contact us for a free assessment and transparent pricing.</p>
            <Link href="/quote?service=ac-maintenance-al-nahda-sharjah" className="btn-primary !py-3 !px-8 inline-flex items-center gap-2">Get Free Quote →</Link>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">Areas Covered in Al Nahda</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {alNahdaAreas.map((area, idx) => (
              <span key={idx} className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700">{area}</span>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500">Service extends to surrounding Sharjah communities if available.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I know if my AC needs service?", a: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, it needs service. Bad smell and higher bills are also strong warnings." },
              { q: "Is AC maintenance important for apartments in Al Nahda?", a: "Yes. Apartment AC units in busy urban areas collect dust quickly, and poor maintenance affects comfort, air quality, and energy use." },
              { q: "Can maintenance fix AC not cooling?", a: "Sometimes yes, especially if the issue is dirty filters, blocked coils, or poor airflow. If the problem is refrigerant, compressor, or electrical related, repair is also needed." },
              { q: "How often should AC be serviced in Al Nahda?", a: "At least twice a year for most homes. Heavy-use systems may need more frequent checks due to constant operation." },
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
          <h2 className="text-2xl sm:text-3xl font-black mb-4">Book AC Maintenance in Al Nahda Sharjah</h2>
          <p className="text-brand-100 mb-8 max-w-xl mx-auto text-lg">Get a free quote for professional AC maintenance. Same-day service available.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote?service=ac-maintenance-al-nahda-sharjah" className="bg-white text-brand-800 hover:bg-slate-100 font-extrabold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 text-base shadow-xl">Get Free Quote</Link>
            <a href={`tel:${BRAND.phone}`} className="border-2 border-white/40 text-white font-bold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 hover:bg-white/10 transition-all">Call Now</a>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-5 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[["AC & HVAC Services", "/services/ac-hvac"], ["Deep Cleaning", "/services/cleaning/deep-cleaning"], ["Sharjah Locations", "/locations/sharjah"], ["AMC Plans", "/amc"], ["Contact Us", "/contact"]].map(([label, url], idx) => (
              <Link key={idx} href={url} className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm transition-all">{label}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
