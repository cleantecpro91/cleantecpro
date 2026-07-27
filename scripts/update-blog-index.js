const fs = require('fs');
const path = 'src/app/blog/page.tsx';
let content = fs.readFileSync(path, 'utf8');

const regex = /\{ title: "AC Maintenance in Ajman"[^\}]+\},/;
const newListing = `{ title: "AC Maintenance in Ajman", slug: "ac-maintenance-ajman", excerpt: "A complete guide to AC maintenance in Ajman covering service signs, checklist, cost factors, residential and commercial maintenance, and FAQs.", category: "HVAC & Maintenance", date: "2026-07-27", readTime: "7 min" },`;

if (content.match(regex)) {
  content = content.replace(regex, newListing);
  fs.writeFileSync(path, content, 'utf8');
  console.log("Updated blog index successfully.");
} else {
  console.log("Blog index entry not found or already updated.");
}
