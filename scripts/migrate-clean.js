const fs = require('fs');

const pageContent = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

// Find where the default export starts
const exportIndex = pageContent.indexOf('export default async function BlogPostPage');

const importsAndPosts = pageContent.substring(0, exportIndex);
const componentCode = pageContent.substring(exportIndex);

const newComponentCode = componentCode.replace(
  'const { slug } = await params;',
  `const { slug } = await params;
  const { NEW_POSTS } = require("@/lib/new-blog-posts");
  const allPosts: Record<string, any> = { ...POSTS, ...NEW_POSTS };`
).replace(
  'const post = POSTS[slug] || {',
  'const post: any = allPosts[slug] || {'
);

const finalFile = importsAndPosts + newComponentCode;
fs.writeFileSync('src/app/blog/[slug]/page.tsx', finalFile, 'utf8');
console.log('Migrated successfully without breaking strings.');
