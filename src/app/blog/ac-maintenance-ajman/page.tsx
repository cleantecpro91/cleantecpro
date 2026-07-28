import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "AC Maintenance in Ajman: Complete Guide for Homes, Villas, Offices & Businesses | CleanTecPro",
  description: "Professional AC maintenance in Ajman for homes, villas, offices & businesses. Complete guide covering signs, checklist, cost factors, common problems & same-day service. Serving Al Rashidiya, Al Nuaimiya, Al Jurf & all Ajman areas.",
  keywords: [
    "AC maintenance in Ajman",
    "AC maintenance Ajman",
    "air conditioning maintenance Ajman",
    "AC service Ajman",
    "AC repair Ajman",
    "AC cleaning Ajman",
    "AC technician Ajman",
    "HVAC service Ajman",
    "split AC maintenance Ajman",
    "central AC maintenance Ajman",
    "AC inspection Ajman",
    "AC tune up Ajman",
    "AC filter cleaning Ajman",
    "AC coil cleaning Ajman",
    "condenser cleaning Ajman",
    "evaporator coil cleaning Ajman",
    "AC drain cleaning Ajman",
    "AC gas refill Ajman",
    "home AC maintenance Ajman",
    "villa AC maintenance Ajman",
    "office AC maintenance Ajman",
    "commercial AC maintenance Ajman",
    "warehouse AC maintenance Ajman",
    "emergency AC repair Ajman",
    "same day AC service Ajman"
  ],
  alternates: { canonical: `${BRAND.website}/blog/ac-maintenance-ajman` },
  openGraph: {
    title: "AC Maintenance in Ajman: Complete Guide for Homes, Villas, Offices & Businesses",
    description: "Professional AC maintenance in Ajman. Complete guide covering signs your AC needs service, maintenance checklist, cost factors & same-day booking across all Ajman areas.",
    url: `${BRAND.website}/blog/ac-maintenance-ajman`,
    type: "article",
    publishedTime: "2025-07-07T00:00:00Z",
    modifiedTime: "2025-07-27T00:00:00Z",
    authors: ["CleanTecPro"],
    images: [
      {
        url: `${BRAND.website}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "AC Maintenance in Ajman - CleanTecPro Professional HVAC Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AC Maintenance in Ajman: Complete Guide | CleanTecPro",
    description: "Professional AC maintenance for homes, villas & offices in Ajman. Same-day service available.",
    images: [`${BRAND.website}/og-image.png`],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AC Maintenance in Ajman: Complete Guide for Homes, Villas, Offices and Businesses",
  description: "Comprehensive guide to AC maintenance in Ajman covering signs, checklist, cost factors, common problems and professional service options.",
  author: { "@type": "Organization", name: "CleanTecPro", url: BRAND.website },
  publisher: { "@type": "Organization", name: "CleanTecPro", logo: { "@type": "ImageObject", url: `${BRAND.website}/logo.webp` } },
  datePublished: "2025-07-07",
  dateModified: "2025-07-27",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BRAND.website}/blog/ac-maintenance-ajman` },
  image: `${BRAND.website}/og-image.png`,
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AC Maintenance in Ajman",
  description: "Professional air conditioning maintenance service for residential and commercial properties in Ajman, UAE.",
  provider: {
    "@type": "LocalBusiness",
    name: "CleanTecPro",
    url: BRAND.website,
    telephone: BRAND.phone,
    address: { "@type": "PostalAddress", addressLocality: "Ajman", addressCountry: "AE" },
  },
  areaServed: {
    "@type": "City",
    name: "Ajman",
    containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
  },
  serviceType: "AC Maintenance",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I know if my AC needs maintenance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, maintenance is overdue. Bad smells and rising electricity bills are also strong warning signs.",
      },
    },
    {
      "@type": "Question",
      name: "Is AC maintenance worth it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Skipping maintenance usually costs more later through breakdowns, lower efficiency, and shorter equipment life. Regular maintenance reduces long-term costs.",
      },
    },
    {
      "@type": "Question",
      name: "Can dirty filters really reduce cooling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Dirty filters restrict airflow, force the system to work harder, and reduce cooling performance. This is one of the cheapest problems to fix and one of the easiest to ignore.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide AC maintenance for homes and businesses in Ajman?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, CleanTecPro handles residential and commercial AC maintenance across Ajman including Al Rashidiya, Al Nuaimiya, Al Jurf, Al Mowaihat, Ajman Corniche and Emirates City.",
      },
    },
    {
      "@type": "Question",
      name: "How often should AC be serviced in Ajman?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Ajman, AC systems should generally be serviced at least twice a year because of heat, dust, and long runtime. Heavy-use or commercial systems may need more frequent maintenance.",
      },
    },
  ],
};

const warningSignsData = [
  { icon: "❄️", title: "Weak Cooling or Warm Air", description: "Air is not cold enough or rooms do not reach target temperature despite long runtime.", urgency: "high" },
  { icon: "💨", title: "Low Airflow", description: "Even on high fan speed, you barely feel air coming from the vents.", urgency: "high" },
  { icon: "💧", title: "Water Dripping Indoors", description: "Water pooling under the indoor unit or along walls near AC grilles.", urgency: "medium" },
  { icon: "🔴", title: "Foul Odor When AC Turns On", description: "Musty, moldy, or burning smell when the AC first kicks in.", urgency: "medium" },
  { icon: "🔊", title: "Unusual Noise", description: "Rattling, buzzing, humming, or clicking sounds during operation.", urgency: "medium" },
  { icon: "⚡", title: "Frequent Tripping or Shutdown", description: "Unit stops running suddenly, or circuit breaker trips repeatedly.", urgency: "high" },
  { icon: "🧊", title: "Ice on Coil or Piping", description: "Frost or ice buildup on refrigerant lines or evaporator coil.", urgency: "high" },
  { icon: "📈", title: "Higher Electricity Bills", description: "Bills climbing steadily with no change in usage patterns.", urgency: "medium" },
];

const maintenanceChecklist = [
  "Clean or replace air filters",
  "Clean evaporator coils",
  "Clean condenser coils",
  "Flush the drain line",
  "Check thermostat accuracy",
  "Inspect electrical connections",
  "Test fan motor and capacitor",
  "Check refrigerant pressure if needed",
  "Inspect insulation and piping",
  "Test airflow and cooling output",
  "Remove dust from accessible surfaces",
  "Confirm the unit is running quietly and efficiently",
];

const ajmanAreas = [
  "Al Rashidiya",
  "Al Nuaimiya",
  "Al Jurf",
  "Al Mowaihat",
  "Ajman Corniche",
  "Emirates City",
  "Al Bustan",
  "Al Hamidiyah",
];

const commonProblems = [
  {
    icon: "❄️",
    title: "AC Not Cooling Properly",
    cause: "Dirty filters, dirty coils, low refrigerant, or poor airflow.",
    solution: "Usually caused by buildup that restricts heat exchange. Proper cleaning and inspection resolves most cases.",
  },
  {
    icon: "💧",
    title: "AC Leaking Water",
    cause: "Blocked drain line, dirty coil, or poor installation angle.",
    solution: "Drain line needs flushing and unit may need re-leveling. Left alone, it damages walls and furniture.",
  },
  {
    icon: "😷",
    title: "AC Smells Bad",
    cause: "Dust, moisture, or microbial buildup inside the unit.",
    solution: "Deep cleaning and sanitization required. This is a hygiene issue, not just comfort.",
  },
  {
    icon: "🔊",
    title: "AC Making Noise",
    cause: "Loose parts, motor problems, or fan issues.",
    solution: "Components need inspection and tightening. Noise means something is already failing.",
  },
];

export default function ACMaintenanceAjmanPage() {
  return (
    <>
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 text-white pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent"></div>
        </div>
        <div className="container-main relative z-10">
          <nav className="mb-8 flex items-center gap-1 text-xs font-medium text-brand-200">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link><span>/</span>
            <span className="text-brand-300">AC Maintenance in Ajman</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">
              HVAC Guide | Updated 2025
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 tracking-tight">
              AC Maintenance in <span className="text-brand-400">Ajman</span>: Complete Guide for Homes, Villas, Offices &amp; Businesses
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Everything you need to know about keeping your air conditioning running efficiently in Ajman&apos;s demanding climate. Professional insights on signs, checklist, costs, and service options.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/quote?service=ac-maintenance-ajman" className="btn-primary !py-3.5 !px-8 !text-base inline-flex items-center gap-2">
                Get Free Quote
              </Link>
              <a href={`tel:${BRAND.phone}`} className="px-6 py-3.5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 inline-flex items-center gap-2">
                Call Now
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Same-Day Service</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Certified Technicians</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>All Ajman Areas</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <p className="text-lg text-slate-600 font-medium italic text-center mb-12 border-b pb-8">
            AC maintenance in Ajman is not optional. In this climate, a neglected AC system turns into weak cooling, higher electricity bills, bad indoor air, and eventually expensive breakdowns.
          </p>

          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            Why AC Maintenance Matters in Ajman
          </h2>

          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>
              Ajman properties rely on AC almost all year, which means filters clog faster, coils collect dust faster, and drain lines block more often. That leads to poor airflow, water leakage, noisy operation, foul smells, and unstable cooling.
            </p>
            <p>
              Ajman&apos;s heat, dust, and long cooling hours punish air conditioners hard, so regular servicing is the difference between smooth operation and constant repair calls.
            </p>

            <div className="premium-card p-6 bg-blue-50/40 border-brand-100 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
              {[
                ["🌡️", "45°C+ Summers", "Peak cooling stress exceeds design assumptions"],
                ["💧", "Coastal Humidity", "Accelerates mold, corrosion, and clogging"],
                ["💨", "Desert Fine Dust", "Coats coils within weeks, reducing efficiency"],
                ["⏱️", "10-14 hrs/day Runtime", "Double global average AC operating hours"],
              ].map(([icon, title, desc], idx) => (
                <div key={idx} className="text-center p-3 bg-white rounded-xl border border-slate-150 shadow-sm">
                  <span className="text-2xl block mb-2">{icon}</span>
                  <span className="font-bold text-slate-800 block">{title}</span>
                  <span className="text-[11px] text-slate-500">{desc}</span>
                </div>
              ))}
            </div>

            <p>
              Regular maintenance helps your system run more efficiently, keeps the air cleaner, and reduces the chance of sudden failure during peak summer demand. For homes, that means better comfort; for businesses, it means fewer complaints and less downtime.
            </p>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-white mb-4 text-center">
            Signs Your AC Needs Servicing
          </h2>
          <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">
            If your AC is showing any of the signs below, do not ignore it. These symptoms usually mean the unit needs cleaning, inspection, or repair before the problem gets worse.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {warningSignsData.map((sign, idx) => (
              <div
                key={idx}
                className={`bg-slate-800/80 backdrop-blur border ${sign.urgency === "high" ? "border-red-400/40" : "border-slate-700"} rounded-2xl p-5 hover:border-brand-400/50 transition-all`}
              >
                <span className="text-3xl block mb-3">{sign.icon}</span>
                <h3 className="font-bold text-white text-sm mb-2">{sign.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{sign.description}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-400 mt-8 text-sm max-w-xl mx-auto">
            Waiting only makes the repair more expensive. Early detection saves money.
          </p>
        </div>
      </section>

      {/* What Maintenance Includes */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            What AC Maintenance Includes
          </h2>
          <p className="text-slate-500 mb-10 text-lg">
            Professional AC maintenance in Ajman should include a proper inspection and cleaning process, not a rushed wipe-down.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="premium-card p-8 border-l-4 border-l-brand-500">
              <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg">🏠</span>
                Indoor Unit Service
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The indoor unit should be opened, cleaned, and checked for dust buildup, blocked airflow, and mold or odor issues. The technician should inspect the blower, filter, evaporator coil, and drain tray.
              </p>
            </div>

            <div className="premium-card p-8 border-l-4 border-l-emerald-500">
              <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">🌤️</span>
                Outdoor Unit Service
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The outdoor unit should be cleaned so dust and debris do not choke the condenser. The technician should check the fan motor, wiring, capacitor, and overall cooling performance.
              </p>
            </div>
          </div>

          <div className="premium-card p-8 border-l-4 border-l-blue-500">
            <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">✅</span>
              System Performance Check
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              The system should be tested after cleaning to confirm airflow, temperature drop, and stable operation. If refrigerant, electrical, or drainage issues exist, they should be identified before the job ends.
            </p>
          </div>
        </div>
      </section>

      {/* Maintenance Checklist */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">
            AC Maintenance Checklist for Ajman Properties
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto">
            This is the level of detail people expect from a professional maintenance provider.
          </p>

          <div className="premium-card p-8">
            <div className="grid sm:grid-cols-2 gap-3">
              {maintenanceChecklist.map((item, idx) => (
                <label key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-default">
                  <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-slate-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">
            AC Problems Common in Ajman
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto">
            Ajman&apos;s dusty environment and constant cooling demand create repeat AC problems that should be handled early.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {commonProblems.map((problem, idx) => (
              <div key={idx} className="premium-card p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <span className="text-3xl">{problem.icon}</span>
                <h3 className="font-bold text-lg text-slate-900">{problem.title}</h3>
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Cause:</p>
                  <p className="text-sm text-slate-600 mt-1">{problem.cause}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-green-600 uppercase tracking-wider">Solution:</p>
                  <p className="text-sm text-slate-600 mt-1">{problem.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">
            AC Maintenance Cost in Ajman
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto text-sm">
            AC maintenance cost in Ajman depends on the unit type, number of units, accessibility, and whether the job is standard cleaning or includes repairs. A split AC service is usually simpler than a full ducted or central AC inspection.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-8">
            {[
              { name: "Split AC Service", range: "Varies by condition", desc: "Single indoor + outdoor cleaning, filter change, drain flush, performance test." },
              { name: "Villa Package", range: "Multiple unit discount", desc: "Multiple units serviced together with bulk pricing applied per-site." },
              { name: "Central/Ducted System", range: "Site quote required", desc: "Based on tonnage, zones, AHU type. Requires on-site assessment." },
            ].map((pkg, idx) => (
              <div key={idx} className={`premium-card p-6 text-center ${idx === 1 ? "border-2 border-brand-300 shadow-lg shadow-brand-200/30" : ""}`}>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{pkg.name}</h3>
                <p className="text-lg font-bold text-brand-700 mb-3">{pkg.range}</p>
                <p className="text-xs text-slate-500 mb-4">{pkg.desc}</p>
                <Link href="/quote?service=ac-maintenance-ajman" className="btn-primary !py-2 !text-xs w-full justify-center inline-flex">
                  Get Exact Quote →
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-slate-500 max-w-2xl mx-auto">
            We provide honest quotes based on your actual situation. No fake pricing claims.
          </p>
        </div>
      </section>

      {/* Residential vs Commercial */}
      <section className="py-16 bg-brand-900 text-white">
        <div className="container-main max-w-5xl">
          <h2 className="text-2xl font-black text-white mb-10 text-center">
            Residential and Commercial AC Maintenance
          </h2>
          <p className="text-brand-200 text-center mb-10 max-w-2xl mx-auto">
            AC maintenance is not one-size-fits-all. Different property types have different usage patterns and maintenance needs.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🏢", title: "Homes & Apartments", desc: "Filter cleaning, drainage checks, cooling performance testing. Focus on noise, smells, and power consumption.", link: "/quote?service=residential-ac-ajman" },
              { icon: "🏡", title: "Villas", desc: "Villa systems often run longer hours and may have multiple units or central setup. Higher dust buildup and maintenance demand.", link: "/quote?service=villa-ac-ajman" },
              { icon: "🏬", title: "Offices & Commercial", desc: "Stable cooling needed for staff comfort and productivity. Maintenance planning prevents business hour disruptions.", link: "/quote?service=office-ac-ajman" },
              { icon: "🏭", title: "Warehouses & Industrial", desc: "Frequent inspection needed due to high dust load and operating stress. Preventive maintenance is cheaper than emergency repair.", link: "/quote?service=warehouse-ac-ajman" },
            ].map((service, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6">
                <span className="text-3xl block mb-4">{service.icon}</span>
                <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{service.desc}</p>
                <Link href={service.link} className="btn-primary w-full justify-center !py-2.5 inline-flex items-center gap-2 text-sm">
                  Get Quote →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why CleanTecPro */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">
            Why Choose CleanTecPro for AC Maintenance in Ajman
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Same-Day Response", "Call before 2pm and we will be there today."],
              ["Certified Technicians", "Trained and vetted professionals."],
              ["Transparent Pricing", "Quote upfront with no surprise add-ons."],
              ["Work Guarantee", "If something is not right, we return free within 7 days."],
              ["AMC Plans Available", "Regular schedule so you never miss maintenance."],
              ["Flexible Scheduling", "Evening, weekend, and early morning slots."],
              ["Multi-Brand Expertise", "Carrier, Daikin, Gree, LG, Samsung, Panasonic..."],
              ["Full Coverage", "All Ajman neighborhoods covered."],
            ].map(([title, desc], idx) => (
              <div key={idx} className="premium-card p-5 text-center group hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 mx-auto rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-3 group-hover:scale-110 transition-transform">
                  ✓
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">
            Service Areas in Ajman
          </h2>
          <p className="text-slate-500 text-center text-sm mb-8">
            We cover these communities and extend to nearby areas based on job scope and scheduling.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {ajmanAreas.map((area, idx) => (
              <span
                key={idx}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 transition-all"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="premium-card p-6 text-center">
            <p className="text-sm text-slate-500 mb-3">
              Service coverage may extend to nearby communities depending on booking and job type.
            </p>
            <Link href="/contact" className="text-brand-600 font-bold hover:underline text-sm inline-flex items-center gap-1 mx-auto">
              Contact Us → We may already cover your area
            </Link>
          </div>
        </div>
      </section>

      {/* Service Frequency */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-6 text-center">
            How Often Should AC Be Serviced in Ajman?
          </h2>

          <div className="premium-card p-8">
            <p className="text-slate-600 leading-relaxed mb-4">
              In Ajman, AC systems should generally be serviced regularly because of heat, dust, and long runtime. For most homes, a basic maintenance cycle should happen at least twice a year, while heavy-use or commercial systems may need closer monitoring.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The real answer depends on usage, system age, and environment. A dusty villa or busy office will need more attention than a lightly used room AC.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How do I know if my AC needs maintenance?",
                a: "If cooling is weak, airflow is low, the unit is noisy, or water starts leaking, maintenance is overdue. Bad smells and rising electricity bills are also strong warning signs.",
              },
              {
                q: "Is AC maintenance worth it?",
                a: "Yes. Skipping maintenance usually costs more later through breakdowns, lower efficiency, and shorter equipment life. That is not theory; it is basic mechanical wear.",
              },
              {
                q: "Can dirty filters really reduce cooling?",
                a: "Absolutely. Dirty filters restrict airflow, force the system to work harder, and reduce cooling performance. This is one of the cheapest problems to fix and one of the easiest to ignore.",
              },
              {
                q: "Do you provide AC maintenance for homes and businesses in Ajman?",
                a: "Yes, CleanTecPro handles residential and commercial AC maintenance across Ajman including Al Rashidiya, Al Nuaimiya, Al Jurf, Al Mowaihat, Ajman Corniche, and Emirates City.",
              },
              {
                q: "How often should AC be serviced in Ajman?",
                a: "For most homes, at least twice a year. Heavy-use or commercial systems may need more frequent maintenance depending on usage and environment.",
              },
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
          <h2 className="text-2xl sm:text-3xl font-black mb-4">
            Ready to Give Your AC the Care It Deserves?
          </h2>
          <p className="text-brand-100 mb-8 max-w-xl mx-auto text-lg">
            Get a free no-obligation quote for AC maintenance across all Ajman neighborhoods. Same-day service available.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote?service=ac-maintenance-ajman"
              className="bg-white text-brand-800 hover:bg-slate-100 font-extrabold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 text-base shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all"
            >
              Get Free Quote Now
            </Link>
            <a
              href={`tel:${BRAND.phone}`}
              className="border-2 border-white/40 text-white font-bold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              Call Now
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-brand-200 font-medium">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-400 rounded-full"></span>Free Assessment</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-400 rounded-full"></span>No Hidden Charges</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-400 rounded-full"></span>7-Day Satisfaction Guarantee</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-green-400 rounded-full"></span>All Brands Covered</span>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-12 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-5 text-center">
            Related Services
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["AC & HVAC Services", "/services/ac-hvac"],
              ["Deep Cleaning", "/services/cleaning/deep-cleaning"],
              ["Plumbing", "/services/plumbing"],
              ["AMC Plans", "/amc"],
              ["Online Booking", "/booking"],
              ["Contact Us", "/contact"],
              ["FAQ", "/faq"],
              ["Ajman Locations", "/locations/ajman"],
            ].map(([label, url], idx) => (
              <Link
                key={idx}
                href={url}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm transition-all"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
