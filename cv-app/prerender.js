// Injects server-rendered HTML into dist/index.html so first paint needs no JS.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve('.');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const { render, renderPortfolio } = await import(pathToFileURL(ssrEntry).href);
const pages = [
  ['index.html', render],
  ['portfolio.html', renderPortfolio],
];
for (const [file, pageRender] of pages) {
  const htmlPath = path.join(root, 'dist', file);
  const html = await readFile(htmlPath, 'utf8');
  if (!html.includes('<!--app-->')) throw new Error(`Missing <!--app--> marker in ${file}`);
  await writeFile(htmlPath, html.replace('<!--app-->', pageRender()));
}
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Prerendered CV and portfolio pages');
