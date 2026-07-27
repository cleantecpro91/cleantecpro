const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://postgres:postgres@127.0.0.1:5432/app_db'
});

async function run() {
  const content = `
<p>AC maintenance in Ajman is not optional. In this climate, a neglected AC system turns into weak cooling, higher electricity bills, bad indoor air, and eventually expensive breakdowns.</p>
<p>Ajman’s heat, dust, and long cooling hours punish air conditioners hard, so regular servicing is the difference between smooth operation and constant repair calls. Whether you need <a href="/services/ac-hvac/ac-repair" class="text-brand-600 underline hover:text-brand-800">AC repair</a> or a standard tune-up, prompt action is key.</p>

<h2 class="text-xl font-bold mt-8 mb-4">Why AC maintenance matters in Ajman</h2>
<p>Ajman properties rely on AC almost all year, which means filters clog faster, coils collect dust faster, and drain lines block more often. That leads to poor airflow, water leakage, noisy operation, foul smells, and unstable cooling.</p>
<p>Regular maintenance helps your system run more efficiently, keeps the air cleaner, and reduces the chance of sudden failure during peak summer demand. For homes, that means better comfort; for businesses, it means fewer complaints and less downtime.</p>

<h2 class="text-xl font-bold mt-8 mb-4">Signs your AC needs servicing</h2>
<p>If your AC is showing any of the signs below, do not ignore it. <a href="/contact" class="text-brand-600 underline hover:text-brand-800">Contact our technicians</a> immediately:</p>
<ul class="list-disc pl-5 space-y-2 mb-6">
  <li><strong>Weak cooling or warm air.</strong></li>
  <li><strong>Airflow is low</strong> even when the fan is running.</li>
  <li><strong>Water dripping</strong> from the indoor unit.</li>
  <li><strong>Bad smell</strong> when the AC turns on.</li>
  <li><strong>Unusual noise</strong>, buzzing, or rattling.</li>
  <li><strong>Frequent tripping</strong> or sudden shutdown.</li>
  <li><strong>Ice on the coil</strong> or piping.</li>
  <li><strong>Higher electricity bills</strong> with no change in usage.</li>
</ul>

<h2 class="text-xl font-bold mt-8 mb-4">What AC maintenance includes</h2>
<p>Professional <a href="/locations/ajman" class="text-brand-600 underline hover:text-brand-800">AC maintenance in Ajman</a> should include a proper inspection and cleaning process, not a rushed wipe-down. At CleanTecPro, our service visit covers filter cleaning, coil cleaning, drain line clearing, electrical checks, thermostat testing, and performance testing.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">Indoor unit service</h3>
<p>The indoor unit is opened, cleaned, and checked for dust buildup, blocked airflow, and mold or odor issues. We inspect the blower, filter, evaporator coil, and drain tray.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">Outdoor unit service</h3>
<p>The outdoor unit is cleaned so dust and debris do not choke the condenser. We check the fan motor, wiring, capacitor, and overall cooling performance.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">System performance check</h3>
<p>The system is tested after cleaning to confirm airflow, temperature drop, and stable operation. If refrigerant, electrical, or drainage issues exist, they are identified before the job ends.</p>

<h2 class="text-xl font-bold mt-8 mb-4">AC maintenance checklist</h2>
<p>A proper AC maintenance checklist for Ajman properties should include:</p>
<ol class="list-decimal pl-5 space-y-2 mb-6">
  <li>Clean or replace air filters.</li>
  <li>Clean evaporator coils.</li>
  <li>Clean condenser coils.</li>
  <li>Flush the drain line.</li>
  <li>Check thermostat accuracy.</li>
  <li>Inspect electrical connections.</li>
  <li>Test fan motor and capacitor.</li>
  <li>Check refrigerant pressure if needed.</li>
  <li>Inspect insulation and piping.</li>
  <li>Test airflow and cooling output.</li>
  <li>Remove dust from accessible surfaces.</li>
  <li>Confirm the unit is running quietly and efficiently.</li>
</ol>

<h2 class="text-xl font-bold mt-8 mb-4">AC problems common in Ajman</h2>
<h3 class="text-lg font-semibold mt-6 mb-3">AC not cooling properly</h3>
<p>This is usually caused by dirty filters, dirty coils, low refrigerant, or poor airflow. Sometimes the unit is working, but it is simply too clogged to cool properly.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">AC leaking water</h3>
<p>Water leakage often comes from a blocked drain line, dirty coil, or poor installation angle. If left alone, it can damage walls, ceilings, and furniture.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">AC smells bad</h3>
<p>A bad smell usually points to dust, moisture, or microbial buildup inside the unit. That is a hygiene issue, not just a comfort issue. Consider our <a href="/services/cleaning/deep-cleaning" class="text-brand-600 underline hover:text-brand-800">deep cleaning services</a> to maintain a fresh indoor environment.</p>

<h3 class="text-lg font-semibold mt-6 mb-3">AC making noise</h3>
<p>Rattling, buzzing, or grinding often means loose parts, motor problems, or fan issues. Noise is the system telling you something is already failing.</p>

<h2 class="text-xl font-bold mt-8 mb-4">AC maintenance cost in Ajman</h2>
<p>AC maintenance cost in Ajman depends on the unit type, number of units, accessibility, and whether the job is standard cleaning or includes repairs. A split AC service is usually simpler than a full ducted or central AC inspection. <a href="/quote" class="text-brand-600 underline hover:text-brand-800">Request a custom quote</a> for accurate pricing tailored to your property.</p>

<h2 class="text-xl font-bold mt-8 mb-4">Residential and commercial service</h2>
<p>AC maintenance is not one-size-fits-all. Different properties have different cooling loads:</p>
<ul class="list-disc pl-5 space-y-2 mb-6">
  <li><strong>Homes and apartments:</strong> Need filter cleaning, drainage checks, and noise/odor control.</li>
  <li><strong>Villas:</strong> Systems run longer and may have multiple units or central setups, requiring more dust removal.</li>
  <li><strong>Offices and commercial spaces:</strong> Need stable cooling for staff comfort without interrupting business hours.</li>
  <li><strong>Warehouses:</strong> High dust load and stress demand preventive maintenance to avoid emergency breakdowns.</li>
</ul>

<h2 class="text-xl font-bold mt-8 mb-4">Why choose CleanTecPro</h2>
<p>CleanTecPro delivers responsive scheduling, trained technicians, practical service, and coverage across Ajman. We offer same-day service for urgent issues because we know you value speed. <a href="/booking" class="text-brand-600 underline hover:text-brand-800">Book your service today</a> to experience the difference.</p>

<h2 class="text-xl font-bold mt-8 mb-4">Service areas in Ajman</h2>
<p>We provide comprehensive HVAC services across Ajman neighborhoods, including:</p>
<ul class="list-disc pl-5 space-y-1 mb-6">
  <li>Al Rashidiya</li>
  <li>Al Nuaimiya</li>
  <li>Al Jurf</li>
  <li>Al Mowaihat</li>
  <li>Ajman Corniche</li>
  <li>Emirates City</li>
</ul>
<p><em>Note: Service coverage extends to nearby communities depending on booking and job type.</em></p>

<h2 class="text-xl font-bold mt-8 mb-4">How often AC should be serviced</h2>
<p>In Ajman, basic AC maintenance should happen at least twice a year. Heavy-use, commercial, or villa systems in dusty areas often require quarterly monitoring to ensure peak efficiency.</p>
`;

  try {
    const slug = 'ac-maintenance-ajman';
    const existing = await pool.query('SELECT id FROM blog_posts WHERE slug = $1', [slug]);
    
    if (existing.rows.length === 0) {
      const q = `INSERT INTO blog_posts 
        (title, slug, excerpt, content, category, author_name, is_published, published_at, meta_title, meta_description) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`;
      
      const values = [
        "AC Maintenance in Ajman: Complete Guide for Homes, Villas, Offices, and Businesses",
        slug,
        "A complete guide to AC maintenance in Ajman covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.",
        content,
        "HVAC & Maintenance",
        "CleanTecPro",
        true,
        new Date(),
        "AC Maintenance in Ajman | Complete Expert Guide 2026",
        "A complete guide to AC maintenance in Ajman covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs."
      ];
      
      await pool.query(q, values);
      console.log('Blog post inserted successfully');
    } else {
      console.log('Blog post already exists');
    }
  } catch (err) {
    console.error(err);
  } finally {
    pool.end();
  }
}

run();
