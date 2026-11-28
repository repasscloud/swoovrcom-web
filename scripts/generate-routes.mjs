import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
export async function collectRoutes(directory = 'dist', prefix = '') {
 const routes = [];
 for (const entry of await readdir(directory, {withFileTypes:true})) {
  if (entry.isDirectory()) routes.push(...await collectRoutes(join(directory,entry.name), `${prefix}/${entry.name}`));
  else if (entry.name === 'index.html') {
   const path = `${prefix}/`;
   const html = await readFile(join(directory, entry.name), 'utf8');
   // Use the dates emitted by the published page after Astro validates frontmatter.
   const head = html.split('</head>', 1)[0];
   const modified = head.match(/<meta property="article:modified_time" content="(\d{4}-\d{2}-\d{2})"/)?.[1];
   const published = head.match(/<meta property="article:published_time" content="(\d{4}-\d{2}-\d{2})"/)?.[1];
   const lastmod = modified ?? published;
   routes.push(lastmod ? { path, lastmod } : { path });
  }
 }
 return routes.sort((a, b) => a.path.localeCompare(b.path));
}
const routes = await collectRoutes();
await writeFile('src/data/published-routes.json', JSON.stringify(routes,null,2)+'\n');
console.log(`Sitemap includes ${routes.length} published pages.`);
