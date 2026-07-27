const fs = require('fs');

function unescape(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\\\$/g, '$').replace(/\\`/g, '`');
  fs.writeFileSync(file, content, 'utf8');
}

unescape('src/app/blog/[slug]/page.tsx');
unescape('src/app/blog/page.tsx');
