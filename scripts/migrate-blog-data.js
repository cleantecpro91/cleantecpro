const fs = require('fs');

const pageContent = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

// Use a smarter split point
const match = pageContent.match(/const POSTS: Record<string, BlogPost> = \{[\s\S]*?\n\};\n/);
if (!match) throw new Error("Could not find POSTS");

const postsCode = match[0];

const libBlogDataContent = `
export interface BlogPost {
  title: string;
  category: string;
  date: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
  faqs?: { q: string; a: string }[];
}

export ${postsCode}
`;

fs.writeFileSync('src/lib/blog-data.ts', libBlogDataContent);

const newPageContent = pageContent
  .replace(postsCode, '')
  .replace(/interface BlogPost \{[\s\S]*?\n\}/, 'import { POSTS, type BlogPost } from "@/lib/blog-data";');

fs.writeFileSync('src/app/blog/[slug]/page.tsx', newPageContent);
console.log('Migration successful.');
