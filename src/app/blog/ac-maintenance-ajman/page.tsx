import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "AC Maintenance in Ajman: Complete Guide 2026 | CleanTecPro",
  description: "Professional AC maintenance in Ajman for homes, villas & offices. Signs, checklist, cost guide, same-day booking.",
  keywords: ["AC maintenance Ajman", "air conditioning maintenance Ajman", "AC service Ajman", "AC repair Ajman", "HVAC service Ajman"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AC Maintenance in Ajman Complete Guide for Homes Villas Offices Businesses",
  author: { "@type": "Organization", name: "CleanTecPro" },
  publisher: { "@type": "Organization", name: "CleanTecPro" },
  datePublished: "2026-07-27",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.cleantecpro.com/blog/ac-maintenance-ajman" }
};

/* Data arrays using only simple ASCII-safe content */
const problemsData = [
  {e:"\u26A0FE",t:"Weak Cooling or Warm Air",d:"Air coming out is not cold enough or rooms do not reach target temperature despite long runtime.",u:"high"},
  {e:"\u{1F4A8}",t:"Low Airflow",d:"Even on high fan speed, you barely feel air coming from vents.",u:"high"},
  {e:"\u26A1",t:"Water Dripping Indoors",d:"Water pooling under the indoor unit or along walls near AC grilles.",u:"medium"},
  {e:"\u{1F442}",t:"Foul Odor When On",d:"Musty, moldy, or burning smell when the AC first kicks in.",u:"medium"},
  {e:"\u{1F50A}",t:"Unusual Noises",d:"Rattling, buzzing, humming, or clicking sounds during operation.",u:"medium"},
  {e:"\u26A1",t:"Frequent Tripping / Shutdowns",d:"Unit stops running suddenly, or circuit breaker trips repeatedly.",u:"high"},
];

const featuresList = [
  ["Same-Day Response","Call before 2pm and we will be there today."],
  ["Certified Technicians","All our techs are trained and vetted professionals."],
  ["Transparent Pricing","Quote upfront with no surprise add-ons."],
  ["Work Guarantee","If something is not right after our service, we return free within 7 days."],
  ["AMC Plans Available","Set up a regular schedule so you never miss a window."],
  ["Flexible Scheduling","Evening, weekend, and pre-opening-hour slots available."],
  ["Multi-Brand Expertise","Carrier, Daikin, Gree, LG, Samsung, Panasonic, Mitsubishi..."],
  ["Full Coverage","All Ajman neighborhoods plus Dubai, Abu Dhabi, Sharjah served."],
];

const ajmanAreas = [
  "Al Rashidiya", "Al Nuaimiya", "Al Jurf", "Al Mowaihat", "Ajman Corniche",
  "Emirates City", "Al Bustan", "Al Hamidiyah"
];

export default function ACMaintenanceAjmanPage() {
  return (
    <>
      <Script id="ac-blog-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 text-white pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10"><div className="absolute inset-0 bg-[url('/logo.png')] bg-cover bg-center scale-150 blur-sm"></div></div>
        <div className="container-main relative z-10">
          <nav className="mb-8 flex items-center gap-1 text-xs font-medium text-brand-200">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link><span>/</span>
            <span className="text-brand-300">AC Maintenance in Ajman</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">
              HVAC Guide | July 2026
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 tracking-tight">
              AC Maintenance in{" "}
              <span className="text-brand-400">Ajman:</span> Complete Guide
              <br/>for Homes, Villas, Offices &amp; Businesses
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
              Everything you need to know about keeping your air conditioning running efficiently in Ajman climate.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/quote?service=ac-ajman" className="btn-primary !py-3.5 !px-8 !text-base inline-flex items-center gap-2">
                Get Free Quote
              </Link>
              <a href="tel:+971544410488" className="px-6 py-3.5 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 inline-flex items-center gap-2">
                Call Now
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Same-Day Service</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>Certified Techs</span></div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span><span>All Ajman Areas</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <p className="text-lg text-slate-600 font-medium italic text-center mb-12 border-b pb-8">
            AC maintenance in Ajman is not optional. In this climate, a neglected AC turns into weak cooling,
            sky-high electricity bills, bad indoor air quality, and eventually expensive breakdowns.
          </p>

          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            Why AC Maintenance Matters More in Ajman Than Anywhere Else
          </h2>

          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>Ajman properties rely on air conditioning almost year-round. That means filters clog faster,
              coils collect dust faster, drain lines block more often, and wear on compressors, fans, and
              capacitors happens sooner than manufacturer specifications assume.</p>

            <div className="premium-card p-6 bg-blue-50/40 border-brand-100 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
              {[
                ["\u{1F321}", "45C+ Summers", "Peak cooling stress exceeds design assumptions"],
                ["\u{1F327}", "Coastal Humidity", "Accelerates mold, corrosion, clogging"],
                ["\u{1F4A8}", "Desert Fine Dust", "Coats coils within weeks, reducing efficiency by up to 30%"],
                ["\u{23F1}", "Runtime 10-14 hrs/day", "Double global average AC operating hours"],
              ].map(([i,t,d], idx) => (
                <div key={idx} className="text-center p-3 bg-white rounded-xl border border-slate-150 shadow-sm">
                  <span className="text-2xl block mb-2">{i}</span>
                  <span className="font-bold text-slate-800 block">{t}</span>
                  <span className="text-[11px] text-slate-500">{d}</span>
                </div>
              ))}
            </div>

            <p>The result of ignoring this reality?
              <strong>Poor airflow, water leakage, noisy operation, foul odors, unstable cooling patterns,
              and electricity bills that climb steadily even as comfort drops.</strong></p>

            <p>Regular maintenance reverses every one of those trends. For homes, consistent comfort
              and lower bills. For businesses, fewer complaints, less downtime, and equipment that lasts closer
              to its rated lifespan.</p>
          </div>
        </div>
      </section>

      {/* SIGNS YOUR AC NEEDS SERVICING */}
      <section className="py-16 bg-slate-850 bg-gradient-to-b from-slate-850 to-slate-900">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-white mb-8 flex items-center justify-center gap-3">
            <span className="w-10 h-1 bg-red-400 rounded-full"></span>
            7 Signs Your AC Needs Servicing Now
            <span className="w-10 h-1 bg-red-400 rounded-full"></span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {problemsData.map((item, idx) => (
              <div key={idx} className={`bg-slate-800/80 backdrop-blur border ${item.u === "high" ? "border-red-400/40" : "border-slate-700"} rounded-2xl p-5 hover:border-brand-400/50 transition-all group`}>
                <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform">{item.e}</span>
                <h3 className="font-bold text-white text-base mb-2">{item.t}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-400 mt-8 text-sm max-w-xl mx-auto">
            These symptoms usually mean the unit needs cleaning, inspection, or minor repair before it becomes a full failure.
          </p>

          <div className="text-center mt-8">
            <Link href="/quote?service=emergency-ac-check" className="btn-primary !py-3.5 !px-10 !text-base inline-flex items-center gap-2">
              Request Emergency Checkup
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED IN MAINTENANCE */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-10 h-1 bg-brand-500 rounded-full"></span>
            What Professional AC Maintenance Actually Includes
          </h2>
          <p className="text-slate-500 mb-10 text-lg">Not a quick wipe-down. A real service visit covers every component that affects performance.</p>

          <div className="premium-card p-8 mb-8 border-l-4 border-l-brand-500">
            <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg">&#x1F3E0;</span>
              Indoor Unit — Complete Disassembly Service
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Remove front panel & filter cassette",
                "Inspect & clean/replace air filter",
                "Open & inspect evaporator coil assembly",
                "Deep-clean evaporator fins (chemical if needed)",
                "Check blower wheel for dust buildup",
                "Inspect drain pan for standing water",
                "Clear flush drain line & treat with tablet",
                "Test indoor temperature sensor accuracy",
                "Check for unusual vibration or noise"
              ].map((step, sidx) => (
                <label key={sidx} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-default">
                  <input type="checkbox" readOnly checked className="mt-0.5 w-4 h-4 accent-brand-600" />
                  <span className="text-sm text-slate-700">{step}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="premium-card p-8 mb-8 border-l-4 border-l-emerald-500">
            <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">&#x1F324;</span>
              Outdoor Unit — Condenser Service
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Clean condenser coil fins thoroughly",
                "Clear debris around unit base",
                "Inspect fan blade condition & balance",
                "Check fan motor operation & bearings",
                "Test capacitor microfarad value",
                "Inspect electrical connections (tighten, corrosion)",
                "Check refrigerant piping insulation",
                "Verify compressor amp draw",
                "Record outdoor ambient vs discharge temp delta"
              ].map((step, sidx) => (
                <label key={sidx} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-default">
                  <input type="checkbox" readOnly checked className="mt-0.5 w-4 h-4 accent-emerald-600" />
                  <span className="text-sm text-slate-700">{step}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMON PROBLEMS */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">Common AC Problems in Ajman</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {e:"\u{1F325}", t: "AC Not Cooling Properly", c: "Dirty filters, dirty coils, low refrigerant, restricted airflow.", f: "Deep clean coils, replace filters, check refrigerant charge." },
              {e:"\u{1F4A7}", t: "Water Leaking Indoors", c: "Blocked drain line, dirty drain pan, misaligned unit.", f: "Flush & treat drain line, re-level unit, clean pan." },
              {e:"\u{1F442}", t: "Bad Smell / Musty Odor", c: "Dust/moisture buildup on coil or pan, microbial growth.", f: "Deep sanitization, UV light option, improve drainage airflow." },
              {e:"\u{1F50A}", t: "Unusual Noise", c: "Loose parts, worn motor, failing capacitor, loose fan.", f: "Tighten components, replace worn parts." },
              {e: "\u26A1", t: "Circuit Tripping", c: "Excess amps from dirty coils, short circuit in wiring.", f: "Clean coils, check wiring, replace capacitor." }
            ].map((prob, idx) => (
              <div key={idx} className="premium-card p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <span className="text-3xl">{prob.e}</span>
                <h3 className="font-bold text-lg text-slate-900">{prob.t}</h3>
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Cause:</p>
                  <p className="text-sm text-slate-600 mt-1">{prob.c}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-green-600 uppercase tracking-wider">Our Fix:</p>
                  <p className="text-sm text-slate-600 mt-1">{prob.f}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">AC Maintenance Cost in Ajman</h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto text-sm">
            Pricing depends on unit type, count, accessibility, and whether repairs are needed. No fake prices here—only honest estimates.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-8">
            {[
              { n: "Split AC Service", p: "AED 150 – 250", d: "Single indoor + outdoor cleaning, filter change, drain flush, performance test." },
              { n: "Villa Package", p: "AED 350 – 600+", d: "Multiple units. Bulk discount applied per-site." },
              { n: "Central/Ducted System", p: "AED 500 – 1200+", d: "Based on tonnage, zones, AHU type. Site quote needed." }
            ].map((pkg, idx) => (
              <div key={idx} className={`premium-card p-6 text-center ${idx === 1 ? "border-2 border-brand-300 shadow-lg shadow-brand-200/30" : ""}`}>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{pkg.n}</h3>
                <p className="text-2xl font-black text-brand-700 mb-3">{pkg.p}</p>
                <p className="text-xs text-slate-500 mb-4">{pkg.d}</p>
                <Link href={`/quote?service=ac-${pkg.n.toLowerCase().replace(/\s+/g, "-")}`} className="btn-primary !py-2 !text-xs w-full justify-center inline-flex">
                  Get Exact Quote →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESIDENTIAL VS COMMERCIAL */}
      <section className="py-16 bg-brand-900 text-white">
        <div className="container-main max-w-5xl">
          <h2 className="text-2xl font-black text-white mb-10 text-center">
            Tailored AC Maintenance for Homes, Villas, Offices &amp; Businesses
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { i: "\u{1F3EC}", t: "Apartments & Homes", l: "Filter cleaning/replacement, coil deep-cleaning, drain flush, noise/odor diagnosis, power audit tips included.", u: "/quote?service=residential-ac" },
              { i: "\u{1F3E1}", t: "Villas & Large Homes", l: "All residential checks plus multi-zone review, ductwork inspection, zoned cooling optimization suggestion.", u: "/quote?service=villa-ac" },
              { i: "\u{1F3E2}", t: "Offices & Retail Spaces", l: "Schedule-friendly service, staff comfort investigation, energy efficiency baseline report.", u: "/quote?service=commercial-office" },
              { i: "\u{1F3ED}", t: "Warehouses & Industrial", l: "Heavy-duty coil cleaning, rooftop units, preventive AMC programs, emergency response available.", u: "/quote?service=industrial-ac" }
            ].map((s, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{s.i}</span>
                  <h3 className="text-xl font-bold">{s.t}</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                  {s.l.split(',').map(li => (
                    <li className="flex gap-2">
                      <span className="text-brand-400 mt-0.5">&#x2713;</span>{li.trim()}
                    </li>
                  ))}
                </ul>
                <Link href={s.u} className="mt-6 btn-primary w-full justify-center !py-3 inline-flex items-center gap-2">
                  Book Service →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="py-16 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-4 text-center">Service Areas in Ajman</h2>
          <p className="text-slate-500 text-center text-sm mb-8">
            We cover these communities and extend to nearby areas based on job scope and scheduling.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {ajmanAreas.map((area, idx) => (
              <Link
                key={idx}
                href={`/locations/ajman/${area.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:shadow-md transition-all"
              >
                {area}
              </Link>
            ))}
          </div>

          <div className="premium-card p-6 text-center">
            <p className="text-sm text-slate-500 mb-3">
              Do not see your neighborhood listed?
            </p>
            <Link href="/contact" className="text-brand-600 font-bold hover:underline text-sm inline-flex items-center gap-1 mx-auto">
              Contact Us → We may already cover your area!
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CLEANTECPRO */}
      <section className="py-16">
        <div className="container-main max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 mb-10 text-center">
            Why Trust CleanTecPro for AC Maintenance in Ajman
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuresList.map(([name, desc], idx) => (
              <div key={idx} className="premium-card p-5 text-center group hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 mx-auto rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-3 group-hover:scale-110 transition-transform">
                  ✓
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-2">{name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-700 text-white">
        <div className="container-main text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-4">
            Ready to Give Your AC the Care It Deserves?
          </h2>

          <p className="text-brand-100 mb-8 max-w-xl mx-auto text-lg">
            Get a free no-obligation quote across all Ajman neighborhoods. Same-day service available.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote?service=ac-ajman"
              className="!bg-white !text-brand-800 !hover:bg-slate-100 font-extrabold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 text-base shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all"
            >
              Get Free Quote Now
            </Link>

            <a
              href="tel:+971544410488"
              className="border-2 border-white/40 text-white font-bold py-3.5 px-8 rounded-xl inline-flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              Call: 05444 10488
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-brand-200 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Free Assessment
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              No Hidden Charges
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              7-Day Satisfaction Guarantee
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              All Brands Covered
            </span>
          </div>
        </div>
      </section>

      {/* RELATED LINKS FOR SEO */}
      <section className="py-12 bg-slate-50">
        <div className="container-main max-w-4xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-5 text-center">
            Related Services
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[["\u{2699} AC & HVAC Services", "/services/ac-hvac"], ["\u{1F9EA} Deep Cleaning", "/services/cleaning/deep-cleaning"], ["\u{1F527} Plumbing", "/services/plumbing"], ["\u{1F4CB} AMC Plans", "/amc"], ["\u{1F4C5} Online Booking", "/booking"], ["\u{2709} Contact Us", "/contact"], ["\u{2753} FAQ", "/faq"], ["\u{1F4CD} Ajman Map", "/locations/ajman"]].map(([lbl, url], idx) => (
              <Link
                key={idx}
                href={url}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm transition-all"
              >
                {lbl}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
