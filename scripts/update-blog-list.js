const fs = require('fs');

let content = fs.readFileSync('src/app/blog/page.tsx', 'utf8');

const newItems = `
  { title: "AC Maintenance in Al Nahda Sharjah", slug: "ac-maintenance-al-nahda-sharjah", excerpt: "A complete guide to AC maintenance in Al Nahda Sharjah covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Al Raha Beach Abu Dhabi", slug: "ac-maintenance-al-raha-beach", excerpt: "A complete guide to AC maintenance in Al Raha Beach Abu Dhabi covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Tourist Club Area Abu Dhabi", slug: "ac-maintenance-tourist-club-area-abu-dhabi", excerpt: "A complete guide to AC maintenance in Tourist Club Area Abu Dhabi covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Yas Island Abu Dhabi", slug: "ac-maintenance-yas-island", excerpt: "A complete guide to AC maintenance in Yas Island Abu Dhabi covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Dibba Fujairah", slug: "ac-maintenance-dibba-fujairah", excerpt: "A complete guide to AC maintenance in Dibba Fujairah covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Fujairah City", slug: "ac-maintenance-fujairah-city", excerpt: "A complete guide to AC maintenance in Fujairah City covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Al Majaz Sharjah", slug: "ac-maintenance-al-majaz-sharjah", excerpt: "A complete guide to AC maintenance in Al Majaz Sharjah covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
  { title: "AC Maintenance in Al Qasimia Sharjah", slug: "ac-maintenance-al-qasimia-sharjah", excerpt: "A complete guide to AC maintenance in Al Qasimia Sharjah covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "AC & HVAC", date: "2026-07-27", readTime: "8 min" },
`;

// Insert the new items at the top of the SAMPLE_POSTS array
content = content.replace('const SAMPLE_POSTS = [', 'const SAMPLE_POSTS = [\n' + newItems);

// We should also remove the old 'ac-maintenance-ajman' from the index to avoid duplication if it's there
content = content.replace(/\{ title: "AC Maintenance in Ajman", slug: "ac-maintenance-ajman"[^\}]+\},\n/g, '');
// Replace with the new one
content = content.replace('const SAMPLE_POSTS = [', 'const SAMPLE_POSTS = [\n  { title: "AC Maintenance in Ajman", slug: "ac-maintenance-ajman", excerpt: "A complete guide to AC maintenance in Ajman covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "HVAC & Maintenance", date: "2026-07-27", readTime: "7 min" },\n');

fs.writeFileSync('src/app/blog/page.tsx', content, 'utf8');
