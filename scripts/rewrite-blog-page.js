const fs = require('fs');

let page = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

// I will just replace the top of the file to import the new posts and merge them.
page = page.replace(
  'import type { Metadata } from "next";',
  'import type { Metadata } from "next";\nimport { NEW_POSTS } from "@/lib/new-blog-posts";'
);

page = page.replace(
  'const { slug } = await params;',
  'const { slug } = await params;\n  const allPosts = { ...POSTS, ...NEW_POSTS };\n  const post = allPosts[slug] || {'
);

// We need to replace post = POSTS[slug] || { with post = allPosts[slug] || {
page = page.replace(
  'const post = POSTS[slug] || {',
  ''
);

fs.writeFileSync('src/app/blog/[slug]/page.tsx', page);
console.log('Rewritten');
