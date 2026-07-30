// Per-category page content for service detail pages.
//
// Previously every one of the 146 service pages fell back to one shared set of
// "What's Included" items, process steps, FAQs and hero copy, which left the
// pages ~63% identical to each other and got most of them stuck on
// "Crawled - currently not indexed" in Search Console. These blocks vary the
// copy by category so each page carries a distinct body.

export interface Faq {
  q: string;
  a: string;
}

interface CategoryContent {
  /** Hero sub-heading. `{service}` is replaced with the service name. */
  tagline: string;
  /** Closing paragraph under "About This Service". */
  closing: string;
  includes: string[];
  process: string[];
  faqs: Faq[];
}

const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  cleaning: {
    tagline:
      "Trained cleaning crews, commercial-grade equipment and supplies included — {service} booked around your schedule, including evenings and weekends.",
    closing:
      "Cleaning crews arrive with their own vacuums, steam machines, microfibre cloths and chemicals, so nothing is needed from you. We work to a written room-by-room checklist and the supervisor signs off before the team leaves.",
    includes: [
      "2-3 trained cleaners depending on property size",
      "All chemicals, cloths and equipment supplied",
      "Room-by-room checklist agreed before starting",
      "Eco-friendly products safe for children and pets",
      "Bin emptying and waste removal",
      "Supervisor sign-off before the team leaves",
    ],
    process: [
      "Tell us the property type, size and areas to cover",
      "We quote a fixed price and crew size for the job",
      "The crew arrives with equipment and confirms priority areas",
      "Cleaning is completed to the agreed checklist",
      "You walk through the property with the supervisor",
      "Pay on completion — cash, card or bank transfer",
    ],
    faqs: [
      {
        q: "Do I need to provide cleaning supplies for {service}?",
        a: "No. Our crews bring everything — vacuums, steam machines, microfibre cloths, mops and all chemicals. You do not need to supply anything, and we do not use your equipment.",
      },
      {
        q: "How long does {service} take?",
        a: "A studio or 1-bedroom apartment is typically 2-4 hours, a 2-bedroom 3-5 hours, and a villa 6-10 hours depending on size and condition. We send a bigger crew for larger properties rather than stretching the job over a longer day.",
      },
      {
        q: "Are the products safe for children and pets?",
        a: "Yes. We use eco-friendly, low-odour products as standard and can switch to fragrance-free options if anyone in the home has allergies or sensitivities. Just mention it when booking.",
      },
      {
        q: "Do I need to be home during the clean?",
        a: "Not necessarily. Many customers hand over keys or arrange access with building security. If you prefer to be out, we send photos of the finished work and you can raise anything you are unhappy with within 24 hours.",
      },
      {
        q: "Can I book {service} as a recurring visit?",
        a: "Yes. Weekly, bi-weekly and monthly plans are available at a lower per-visit rate, and we assign the same crew each time so they learn your preferences and the property layout.",
      },
    ],
  },
};

CATEGORY_CONTENT["ac-hvac"] = {
  tagline:
    "{service} carried out by refrigeration-trained technicians with gauges, vacuum pumps and recovery equipment on every van — not just a spray can and a cloth.",
  closing:
    "UAE cooling loads are brutal from May to September, so we log the readings we take on each visit — gas pressure, compressor amperage, delivery air temperature — and leave you a copy. That record makes the next fault far quicker to diagnose.",
  includes: [
    "Gas pressure and compressor amperage readings",
    "Filter wash and evaporator coil clean",
    "Condensate drain line flush",
    "Outdoor condenser coil rinse",
    "Delivery air temperature check before and after",
    "Written record of all readings taken",
  ],
  process: [
    "Describe the symptom — poor cooling, noise, water leak or no start",
    "We assign a technician carrying the likely parts for that fault",
    "On-site diagnosis with gauges and clamp meter before any work",
    "You approve the confirmed price, then the repair is carried out",
    "System is run and readings rechecked to confirm the fix",
    "Readings are recorded and payment taken on completion",
  ],
  faqs: [
    {
      q: "How often should {service} be done in the UAE?",
      a: "Every 3-4 months for servicing work, because desert dust clogs filters and condenser fins far faster than in milder climates. Filters themselves benefit from a monthly wash between May and September when units run 16-20 hours a day.",
    },
    {
      q: "Why is my AC running but not cooling?",
      a: "Most often low refrigerant gas, a dust-blocked evaporator coil restricting airflow, or a failed compressor capacitor. A stuck expansion valve or a faulty thermostat sensor are less common. Our technician measures pressure and amperage to identify which it actually is rather than topping up gas by default.",
    },
    {
      q: "Will you find the leak before refilling gas?",
      a: "Yes. Refilling a leaking system just means paying for the same gas twice. We pressure-test to locate the leak, quote the repair, and only charge for gas once the system holds pressure.",
    },
    {
      q: "Do you work on ducted and central systems as well as splits?",
      a: "Yes — wall splits, ducted split units, cassette units and package units. For chilled-water systems in towers we handle the FCU side; anything on the building's central plant needs to go through your building management.",
    },
    {
      q: "Can you service units in a high-rise apartment?",
      a: "Yes. Indoor units are straightforward. Where the outdoor condenser sits on an inaccessible facade or a common area, we coordinate access with building management first — tell us the building name when booking and we will check what is needed.",
    },
  ],
};

CATEGORY_CONTENT["plumbing"] = {
  tagline:
    "Licensed plumbers with pressure-testing and leak-detection equipment — {service} diagnosed properly before anything gets cut open.",
  closing:
    "Older UAE buildings run galvanised steel, mid-age construction uses copper, and newer builds use PPR or CPVC. Our vans carry fittings for all three, which is why most jobs finish on the first visit instead of needing a parts run.",
  includes: [
    "Leak location by pressure and moisture testing",
    "Fittings for galvanised, copper, PPR and CPVC pipe",
    "Isolation of the affected line before work",
    "Pressure test after every repair",
    "Water damage kept to a minimum around the work area",
    "Cleanup and removal of old parts",
  ],
  process: [
    "Describe the problem and send a photo if you can",
    "We dispatch a plumber carrying parts for that fault type",
    "The line is isolated and the fault confirmed on-site",
    "You approve the final price before work starts",
    "Repair is completed and pressure-tested to confirm it holds",
    "Area is cleaned, old parts removed, payment on completion",
  ],
  faqs: [
    {
      q: "Can you find a hidden leak without breaking the wall?",
      a: "In most cases, yes. We isolate sections and pressure-test to narrow down the run, then use moisture detection to pinpoint it. That means opening one small area instead of chasing the leak across a wall — which keeps both the repair cost and the making-good work down.",
    },
    {
      q: "Do you handle emergency {service} calls?",
      a: "Yes. Burst pipes and active leaks are prioritised for same-day attendance in Dubai and Sharjah. Before we arrive, shut off your property's main water valve — that alone prevents most of the damage.",
    },
    {
      q: "Will you need to come back with parts?",
      a: "Usually not. Our vans stock cartridges, washers, flexi-hoses, fill valves, traps and pipe fittings for the brands common in UAE buildings. Only unusual or discontinued fittings need a separate order, and we tell you that on the first visit.",
    },
    {
      q: "Is the repair guaranteed?",
      a: "Yes. Workmanship on plumbing repairs is guaranteed, and any repair we make is pressure-tested before we leave. If the same joint fails, we return at no charge.",
    },
    {
      q: "Do you get municipality approval where it is needed?",
      a: "For work that touches the building's main supply or drainage connections, approval routes through your building management or the relevant municipality. We tell you upfront when a job needs it rather than starting and stopping halfway.",
    },
  ],
};

CATEGORY_CONTENT["electrical"] = {
  tagline:
    "{service} by qualified electricians working to UAE wiring standards — circuits isolated, tested and labelled before we sign off.",
  closing:
    "Many older UAE buildings still run outdated distribution boards with no earth-leakage protection. If we spot that while working on your job, we will tell you what it means and what the upgrade costs — with no obligation to take it.",
  includes: [
    "Circuit isolated and locked off before work",
    "Load check on the affected circuit",
    "Correct cable gauge for the load",
    "Earth continuity and polarity testing",
    "Circuit labelling at the distribution board",
    "Old fittings removed and disposed of",
  ],
  process: [
    "Tell us the fitting, fault or installation point needed",
    "We confirm price and assign a qualified electrician",
    "Circuit is isolated and existing wiring condition checked",
    "Installation or repair carried out to wiring standards",
    "Earth, polarity and function tested before energising",
    "Board labelled, area cleaned, payment on completion",
  ],
  faqs: [
    {
      q: "Why does my breaker keep tripping?",
      a: "Usually an overloaded circuit, a faulty appliance drawing earth leakage, moisture in an outdoor socket or light fitting, or a failing breaker itself. Our electrician isolates circuits one at a time to identify the actual cause instead of just resetting it and hoping.",
    },
    {
      q: "Can you add a new socket or light point where there is no wiring?",
      a: "Yes. We route cable from the nearest junction box or the distribution board, chase and make good the wall where needed, and install the new point on an appropriately rated circuit. A new point takes 1-2 hours; longer runs take more.",
    },
    {
      q: "Is {service} safe to do while we are living in the property?",
      a: "Yes. We isolate only the circuit being worked on, so the rest of the property stays live. If the job requires a full shutdown we tell you the expected duration beforehand so you can plan around it.",
    },
    {
      q: "Do you upgrade old fuse boxes to modern breaker panels?",
      a: "Yes. That means replacing the old board with MCBs and an RCCB for earth-leakage protection, labelling every circuit, and balancing loads. A standard upgrade takes 3-5 hours and is the single biggest electrical safety improvement in an older UAE property.",
    },
    {
      q: "Are your electricians insured?",
      a: "Yes — all electrical work is carried out by qualified electricians covered by liability insurance, and workmanship is guaranteed.",
    },
  ],
};

CATEGORY_CONTENT["handyman"] = {
  tagline:
    "{service} handled in a single visit — drills, anchors, fixings and levels on the van, so nothing waits on a hardware run.",
  closing:
    "Most UAE apartment walls are hollow block or drywall over block, which is why fixings matter more than they look. We use the right anchor for the substrate and the load, so mounted items stay where we put them.",
  includes: [
    "Correct anchors and fixings for the wall type",
    "Drilling, levelling and secure mounting",
    "Cable tidying where relevant",
    "Load check on anything wall-mounted",
    "Dust sheeting and cleanup after drilling",
    "Multiple small jobs handled in one visit",
  ],
  process: [
    "Send a photo and rough measurements of the job",
    "We confirm price and the hourly or fixed rate that applies",
    "Handyman arrives with tools, anchors and fixings",
    "Work is completed and mounted items load-checked",
    "Drilling dust cleared and offcuts removed",
    "Pay on completion — cash, card or bank transfer",
  ],
  faqs: [
    {
      q: "Can I combine several small jobs into one {service} booking?",
      a: "Yes, and it usually works out cheaper. Send us a list — a TV mount, two curtain rails and a wobbly door will typically be done in one visit rather than three separate call-out charges.",
    },
    {
      q: "Do you supply the materials?",
      a: "We bring all fixings, anchors, screws and consumables. Items like curtain rails, shelves, mirrors or TV brackets are usually supplied by you, but we can source them and add the cost to the quote if you prefer.",
    },
    {
      q: "Will the wall hold a heavy TV or mirror?",
      a: "Our handyman checks the substrate before drilling. Solid block takes almost any load with the right anchor; hollow block or drywall needs specific fixings or a spread mounting plate. If the wall genuinely cannot take the load, we tell you before drilling rather than after.",
    },
    {
      q: "Is {service} charged hourly or per job?",
      a: "Small defined tasks are quoted at a fixed price. Mixed lists of odd jobs are usually charged hourly, with the first hour as a minimum. You are told which applies before the visit is confirmed.",
    },
  ],
};

CATEGORY_CONTENT["renovation"] = {
  tagline:
    "{service} scoped, priced and scheduled properly — materials, trades and timeline agreed in writing before the first day on site.",
  closing:
    "Renovation work in UAE towers usually needs building management approval, a works permit and agreed working hours. We prepare that paperwork as part of the job, because a permit refused on day one costs far more than the fortnight it takes to arrange.",
  includes: [
    "Site survey and detailed written scope",
    "Itemised materials and labour breakdown",
    "Building management approval and works permit",
    "Coordination of all trades on site",
    "Daily progress updates during the works",
    "Debris removal and final handover clean",
  ],
  process: [
    "Site visit to survey the space and discuss what you want",
    "We issue an itemised quote with materials, labour and timeline",
    "Building approvals and works permits are arranged",
    "Work starts on the agreed date with a site supervisor assigned",
    "You get progress updates and sign off each completed stage",
    "Final handover with snag list and debris removal",
  ],
  faqs: [
    {
      q: "How long does {service} take?",
      a: "A bathroom refresh is typically 1-2 weeks, a kitchen 2-4 weeks, and a full apartment fit-out 6-12 weeks. The written timeline in your quote accounts for material lead times and permit approval, which are the two things that most often move dates.",
    },
    {
      q: "Do you handle building approvals and permits?",
      a: "Yes. Most UAE towers and communities require a works permit, approved drawings and agreed working hours before anything starts. We prepare and submit that on your behalf as part of the project.",
    },
    {
      q: "Is the quote fixed or does it change?",
      a: "The quote is fixed against the agreed scope. Costs only move if you change the scope or if something genuinely unforeseen turns up behind a wall — and in that case you get a written variation to approve before we proceed.",
    },
    {
      q: "Can we stay in the property during the work?",
      a: "For single-room work, usually yes — we seal the work area and keep dust contained. For full fit-outs involving water and power shutdowns, most customers move out. We will give you an honest view for your specific job at the survey.",
    },
    {
      q: "What happens if we find defects after handover?",
      a: "Handover includes a joint snag walkthrough where anything outstanding is listed and fixed. Workmanship is covered by warranty after that, so defects that appear later are our responsibility to put right.",
    },
  ],
};

CATEGORY_CONTENT["pest-control"] = {
  tagline:
    "{service} using municipality-approved chemicals applied at correct dosage — treatment plan matched to the pest, not a generic spray.",
  closing:
    "Effective pest control depends on hitting the breeding cycle, not just the insects you can see. That is why most treatments need a follow-up visit two to three weeks later, and why we include it rather than selling it separately.",
  includes: [
    "Inspection to identify the pest and entry points",
    "Municipality-approved chemicals at correct dosage",
    "Targeted treatment of harbourage and breeding sites",
    "Gel baiting and crack-and-crevice application where suited",
    "Follow-up visit within the treatment cycle",
    "Written advice on preventing re-entry",
  ],
  process: [
    "Tell us the pest, where you are seeing it and how long for",
    "Technician inspects and identifies harbourage and entry points",
    "A treatment plan and dosage suited to that pest is confirmed",
    "Treatment applied, with safe re-entry time explained",
    "Follow-up visit scheduled inside the breeding cycle",
    "Prevention advice provided and payment taken on completion",
  ],
  faqs: [
    {
      q: "Is the treatment safe for children and pets?",
      a: "The chemicals are municipality-approved and applied at controlled dosage. You will be given a safe re-entry window — typically 2-4 hours for general treatment, longer for fumigation. Pets, food and utensils should be covered or removed beforehand; the technician will explain exactly what to do.",
    },
    {
      q: "How many visits does {service} need?",
      a: "Most treatments need an initial application plus one follow-up two to three weeks later, which catches the next hatch before it breeds. Persistent infestations of cockroaches, bed bugs or termites can need a third visit — that is included in the treatment plan, not billed as new work.",
    },
    {
      q: "Do we need to leave the property?",
      a: "For general spraying, you just need to be out during application and for the re-entry window. Bed bug and termite work usually needs longer, and fumigation requires vacating for a full day. You will know which applies before we book the slot.",
    },
    {
      q: "Do you provide a certificate?",
      a: "Yes. We issue a treatment certificate, which landlords, building management and some Dubai and Sharjah municipal requirements ask for.",
    },
    {
      q: "What if the pests come back?",
      a: "If the pest reappears within the treatment warranty period, we retreat at no cost. Recurrence usually points to an untreated entry route or a neighbouring unit, and we will help identify which.",
    },
  ],
};

CATEGORY_CONTENT["appliance-repair"] = {
  tagline:
    "{service} diagnosed on-site with meters and test cycles — you get the fault, the part cost and the repair-versus-replace answer before committing.",
  closing:
    "Some repairs are not worth doing. If the part cost plus labour approaches the price of a new unit, we will say so and tell you what a replacement would run instead of quietly fitting an expensive component.",
  includes: [
    "On-site fault diagnosis with meter and test cycle",
    "Honest repair-versus-replace recommendation",
    "Common spare parts carried on the van",
    "Genuine or OEM-equivalent replacement parts",
    "Full test cycle run before handover",
    "Warranty on the parts fitted and the labour",
  ],
  process: [
    "Tell us the brand, model and the symptom or error code",
    "Technician attends with likely parts for that fault",
    "Fault diagnosed and the repair cost confirmed to you",
    "You decide whether to repair — no pressure either way",
    "Repair completed and a full cycle run to verify it",
    "Warranty details issued and payment taken on completion",
  ],
  faqs: [
    {
      q: "Do you charge if I decide not to repair?",
      a: "A diagnostic call-out fee applies for the visit and the technician's time. If you go ahead with the repair, that fee is credited against the repair cost, so you are not paying twice.",
    },
    {
      q: "Can you get parts for my brand?",
      a: "We carry common parts for the brands widely sold in the UAE and source others through local suppliers, usually within 2-5 days. For grey-import or discontinued models, parts can be genuinely unavailable — we will tell you that straight away rather than leaving the appliance stripped.",
    },
    {
      q: "Is {service} worth it or should I replace the unit?",
      a: "It depends on the unit's age and the part cost. As a rough guide, if the repair exceeds half the price of a comparable new appliance and the unit is over seven years old, replacement is usually the better value. Our technician gives you both figures before you decide.",
    },
    {
      q: "Is the repair guaranteed?",
      a: "Yes. Parts we fit and the labour are covered by warranty. If the same fault returns inside that period, we come back at no charge.",
    },
  ],
};

CATEGORY_CONTENT["movers"] = {
  tagline:
    "{service} with packing materials, furniture dismantling and reassembly included — plus a written inventory so nothing goes missing.",
  closing:
    "Moving between UAE towers means lift bookings, NOCs and security clearance at both ends. We arrange that in advance, because a move that arrives without a booked service lift ends up sitting in the loading bay.",
  includes: [
    "Boxes, bubble wrap, tape and blankets supplied",
    "Furniture dismantling and reassembly",
    "Written inventory of items moved",
    "Service lift booking and building NOCs arranged",
    "Protective wrapping for mattresses and electronics",
    "Placement in the rooms you specify at the new address",
  ],
  process: [
    "Survey the property — in person or over video call",
    "We quote a fixed price based on volume, access and distance",
    "Lift bookings and building NOCs are arranged at both ends",
    "Crew packs, wraps and dismantles on moving day",
    "Items are transported and placed in the rooms you specify",
    "Furniture reassembled, inventory checked off, payment on completion",
  ],
  faqs: [
    {
      q: "Are packing materials included in {service}?",
      a: "Yes. Boxes, bubble wrap, tape, mattress covers and furniture blankets are all included in the quoted price. We do not charge for materials as a separate line afterwards.",
    },
    {
      q: "Do you dismantle and reassemble furniture?",
      a: "Yes — beds, wardrobes, dining tables and desks are dismantled, transported and reassembled at the new address as part of the service. Fitted wardrobes and built-in units are quoted separately since they are joinery work.",
    },
    {
      q: "What about building permissions and lift bookings?",
      a: "We handle them. Most UAE towers require a moving NOC, a booked service lift and an agreed time window. Give us both building names when booking and we will arrange it at each end.",
    },
    {
      q: "Are my belongings insured during the move?",
      a: "Basic transit coverage is included. For high-value items — art, antiques, specialist equipment — declare them at the survey and we will arrange additional cover, which is worth doing before rather than after.",
    },
    {
      q: "Can you store my things between moves?",
      a: "Yes. Short and long-term storage is available in secure, climate-controlled units, billed monthly. Useful when handover dates on the two properties do not line up.",
    },
  ],
};

CATEGORY_CONTENT["garden-outdoor"] = {
  tagline:
    "{service} suited to UAE conditions — heat-tolerant planting, correct irrigation scheduling and green waste taken away with us.",
  closing:
    "Most garden problems in the UAE trace back to irrigation rather than the plants. Watering at midday, running the wrong cycle length or a blocked dripper will kill healthy planting faster than the heat does, so we check the system on every visit.",
  includes: [
    "Mowing, edging and pruning as required",
    "Irrigation system check and schedule adjustment",
    "Dripper and sprinkler head cleaning",
    "Fertiliser and soil treatment where needed",
    "Green waste bagged and removed",
    "Advice on seasonal planting and watering",
  ],
  process: [
    "Tell us the garden size and what needs attention",
    "We quote per visit or as a recurring maintenance plan",
    "Team attends with mowers, trimmers and hand tools",
    "Work completed and the irrigation system checked",
    "Green waste bagged and taken off site",
    "Next visit scheduled, payment on completion",
  ],
  faqs: [
    {
      q: "How often should {service} be done in UAE conditions?",
      a: "Fortnightly through the cooler months and weekly from May to September, when growth and water demand both peak. Recurring plans cost less per visit than ad-hoc bookings and keep the garden from getting away from you.",
    },
    {
      q: "Do you take the green waste away?",
      a: "Yes. Cuttings, prunings and clippings are bagged and removed as part of the service. We do not leave bags at your gate for you to deal with.",
    },
    {
      q: "Can you fix or adjust my irrigation system?",
      a: "Yes. We check line pressure, clear blocked drippers and sprinkler heads, replace split tubing and reset controller schedules for the season. Watering at the wrong time of day is the most common problem we correct.",
    },
    {
      q: "What survives in a UAE garden?",
      a: "Heat-tolerant species handle the summer far better — bougainvillea, desert rose, frangipani, date and areca palms, and ground covers over exposed thirsty lawn. We will advise on planting suited to your garden's sun exposure and existing irrigation.",
    },
  ],
};

CATEGORY_CONTENT["building-maintenance"] = {
  tagline:
    "{service} on a planned schedule rather than reactive call-outs — one contract covering AC, plumbing, electrical and general repairs.",
  closing:
    "Planned maintenance costs less than emergency repairs because the failures that cost the most — a seized compressor, a leak that reaches the ceiling below — announce themselves months in advance if someone is checking.",
  includes: [
    "Scheduled preventive visits across all systems",
    "Priority response between scheduled visits",
    "Condition report after each inspection",
    "Minor repairs and consumables covered",
    "Single point of contact for all trades",
    "Annual summary for landlords or building owners",
  ],
  process: [
    "Property survey to list systems, units and assets",
    "We propose a visit schedule and a fixed annual price",
    "Contract confirmed with response times written in",
    "Scheduled visits carried out with checks logged",
    "You receive a condition report after every visit",
    "Priority attendance for anything arising in between",
  ],
  faqs: [
    {
      q: "What does an annual maintenance contract actually cover?",
      a: "Scheduled preventive visits across AC, plumbing, electrical and general repairs, plus priority response for faults between visits. Minor repairs and consumables are included; major component replacement is quoted separately, and the contract states which is which so there are no arguments later.",
    },
    {
      q: "Is {service} worth it for a single apartment?",
      a: "For an apartment with one or two AC units, ad-hoc servicing is often cheaper. Contracts pay off for villas, properties with multiple AC units, and landlords managing several units — where the priority response and the fixed annual cost matter more.",
    },
    {
      q: "How quickly do you respond to a fault under contract?",
      a: "Contract customers get priority scheduling, with emergency attendance typically within 4 hours and standard faults inside 24 hours. The committed response times are written into your agreement rather than left vague.",
    },
    {
      q: "Do you provide reports for landlords or owners' associations?",
      a: "Yes. Every visit produces a condition report, and we issue an annual summary covering work carried out and equipment condition — which is what most landlords and OA managers need for their records.",
    },
    {
      q: "Can a contract be transferred if I sell or the tenant changes?",
      a: "Yes. Contracts are tied to the property, so the remaining term transfers to the new owner or tenant. Just let us know the new contact details.",
    },
  ],
};

CATEGORY_CONTENT["lifestyle-support"] = {
  tagline:
    "{service} delivered by vetted staff on UAE work permits, assigned consistently so they learn how you like things done.",
  closing:
    "Consistency is the point of these services. We assign the same staff to your property wherever scheduling allows, because someone who already knows your home works faster and needs less direction each visit.",
  includes: [
    "Vetted staff holding valid UAE work permits",
    "Same staff assigned for consistency",
    "Tasks agreed to your written preferences",
    "Supplies and equipment provided",
    "Flexible scheduling including weekends",
    "Cover arranged if your regular staff is unavailable",
  ],
  process: [
    "Tell us the tasks, frequency and preferred timings",
    "We match staff to your requirements and confirm the rate",
    "First visit runs through your preferences in detail",
    "Regular visits proceed on the agreed schedule",
    "You can adjust tasks or timings whenever you need",
    "Billed per visit or monthly, whichever you prefer",
  ],
  faqs: [
    {
      q: "Will I get the same person each visit?",
      a: "Yes, wherever scheduling allows. Consistency is the main benefit — staff who know your home and preferences work faster and need less direction. If your regular person is on leave, we brief the cover before they arrive.",
    },
    {
      q: "Are your staff legally employed?",
      a: "Yes. All staff hold valid UAE residency and work permits and are directly employed and insured by us. Hiring undocumented help exposes the household to fines, which is not a risk worth taking to save a few dirhams an hour.",
    },
    {
      q: "Can I change the tasks or timings for {service}?",
      a: "Yes, at any time. Tell us what you want covered and we will adjust the visit plan. There is no penalty for changing frequency or rescheduling with reasonable notice.",
    },
    {
      q: "How is {service} billed?",
      a: "Per visit for ad-hoc bookings, or monthly for regular schedules at a lower per-visit rate. Payment by cash, card or bank transfer — whichever suits you.",
    },
  ],
};

/**
 * Extra questions phrased around the individual service. Every answer embeds
 * `{service}`, so two siblings drawing the same entry still render different
 * sentences — which is the point, since sibling pages previously shared their
 * whole FAQ block verbatim.
 */
const SERVICE_LEVEL_FAQS: Faq[] = [
  {
    q: "How do I book {service}?",
    a: "Pick a slot on the booking page, request a quote, or message us on WhatsApp with your building name and preferred time. We confirm {service} bookings within minutes during working hours and tell you the technician's arrival window rather than a vague half-day slot.",
  },
  {
    q: "Which emirates do you cover for {service}?",
    a: "All seven — Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, plus Al Ain. Teams are based locally, so {service} in Dubai and Sharjah usually gets a same-day slot while the outer emirates are typically next day.",
  },
  {
    q: "Can I get {service} outside normal working hours?",
    a: "Yes. Early morning, evening and weekend slots are available, which most customers booking {service} prefer over taking time off work. Friday mornings are the one window we generally cannot cover.",
  },
  {
    q: "What do I need to prepare before {service}?",
    a: "Very little. Clear access to the work area, make sure someone over 18 can let the technician in, and secure any pets. Anything specific to {service} will be listed in your confirmation message so there are no surprises on the day.",
  },
  {
    q: "Do you provide an invoice for {service}?",
    a: "Yes. A itemised tax invoice is issued for every {service} job, which is what you need for landlord reimbursement, deposit claims or company expense records. Ask at booking if you need it addressed to a company.",
  },
  {
    q: "How do I pay for {service}?",
    a: "Payment is taken after {service} is finished and you have checked the work — cash, card on the technician's terminal, or bank transfer. Nothing is charged upfront, and there is no deposit for standard bookings.",
  },
];

const FALLBACK: CategoryContent = {
  tagline:
    "Professional {service} delivered by vetted technicians across all seven emirates, with a clear quote before any work starts.",
  closing:
    "Scheduling is flexible — morning, afternoon, evening and weekend slots are available, and you can confirm a booking online, by phone or over WhatsApp.",
  includes: [
    "On-site assessment before work begins",
    "All tools, equipment and consumables",
    "A vetted, trained technician",
    "Quality check on completion",
    "Full cleanup of the work area",
    "Follow-up support after the visit",
  ],
  process: [
    "Send us your requirement online, by phone or on WhatsApp",
    "We confirm the slot and assign a technician suited to the job",
    "The technician arrives with the tools and parts needed",
    "Work is completed and checked against our quality standard",
    "You inspect the result before we pack up",
    "Pay on completion by cash, card or bank transfer",
  ],
  faqs: [
    {
      q: "How soon can you attend a {service} job?",
      a: "Same-day slots are usually available in Dubai and Sharjah when you book before midday, and next-day across the other emirates. Urgent jobs are prioritised — call or WhatsApp us and we will tell you the earliest realistic arrival time rather than an optimistic one.",
    },
    {
      q: "Is the price for {service} fixed before work starts?",
      a: "The listed rate is a starting price. Our technician confirms the final figure on-site once the actual scope is clear, and you approve it before any work begins. There are no charges added afterwards.",
    },
    {
      q: "Are your technicians insured and vetted?",
      a: "Yes. Every technician is background-checked, trained on the work they are sent to, and carries company identification. Our work is covered by liability insurance.",
    },
    {
      q: "What if something is not right after the visit?",
      a: "Tell us within 24 hours and we will send a team back to put it right at no extra cost. We would rather return once than leave a job half-finished.",
    },
  ],
};

function fill(text: string, serviceName: string): string {
  return text.replace(/\{service\}/g, serviceName.toLowerCase());
}

function contentFor(categorySlug: string): CategoryContent {
  return CATEGORY_CONTENT[categorySlug] || FALLBACK;
}

/** Stable per-slug integer so selections are deterministic across builds. */
function hash(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Rotate the category pool by a per-slug offset so sibling services in the
 * same subcategory don't render an identical FAQ block.
 */
function rotate<T>(items: T[], slug: string, take: number): T[] {
  if (items.length === 0) return [];
  const offset = hash(slug) % items.length;
  const out: T[] = [];
  for (let i = 0; i < Math.min(take, items.length); i++) {
    out.push(items[(offset + i) % items.length]);
  }
  return out;
}

export function getServiceTagline(categorySlug: string, serviceName: string): string {
  return fill(contentFor(categorySlug).tagline, serviceName);
}

export function getServiceClosing(categorySlug: string, serviceName: string): string {
  return fill(contentFor(categorySlug).closing, serviceName);
}

/**
 * "What's Included" list. Rotated per slug so sibling services in the same
 * subcategory lead with different items rather than an identical list.
 */
export function getServiceIncludes(categorySlug: string, serviceSlug: string): string[] {
  const pool = contentFor(categorySlug).includes;
  return rotate(pool, serviceSlug, pool.length);
}

/** Process steps are sequential, so these stay in order per category. */
export function getServiceProcess(categorySlug: string): string[] {
  return contentFor(categorySlug).process;
}

/**
 * FAQ block for a service page: a lead question built from this service's own
 * name and price, then a slug-rotated selection from the category pool so
 * sibling services in the same subcategory don't render identical blocks.
 */
export function getServiceFaqs(
  categorySlug: string,
  serviceName: string,
  serviceSlug: string,
  price?: string,
): Faq[] {
  const lead: Faq = {
    q: `What does ${serviceName.toLowerCase()} cost in the UAE?`,
    a: price
      ? `${serviceName} starts from AED ${price}. That is a starting rate, not a cap — the final figure depends on property size, the condition of what we are working on, and the actual scope once our technician has seen it. You get the confirmed price before any work begins, and nothing is added afterwards.`
      : `${serviceName} is quoted per job rather than at a fixed rate, because the cost depends on scope, property size and access. Send us the details or a photo and we will come back with a firm figure before anything is scheduled.`,
  };

  // Two from the category pool plus three service-phrased ones. Taking a
  // minority of a 5-item category pool is what keeps sibling overlap low.
  const fromCategory = rotate(contentFor(categorySlug).faqs, serviceSlug, 2);
  const fromService = rotate(SERVICE_LEVEL_FAQS, serviceSlug, 3);

  return [lead, ...fromCategory, ...fromService].map((f) => ({
    q: fill(f.q, serviceName),
    a: fill(f.a, serviceName),
  }));
}
