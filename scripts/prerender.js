import { build } from 'vite';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function pageHtml(template, { title, description, schema, markup, path }) {
  const url = 'https://wyklive.dev' + path;
  const fields = {
    description,
    'og:title': title,
    'twitter:title': title,
    'og:description': description,
    'twitter:description': description,
    'og:url': url,
    'og:type': schema ? 'article' : 'website',
    'og:image': schema?.image || 'https://wyklive.dev/logo.png',
    'twitter:image': schema?.image || 'https://wyklive.dev/logo.png',
  };
  const metadata = schema
    ? '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>'
    : '';
  return template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escapeHtml(title) + '</title>')
    .replace(/<link rel="canonical"[^>]*>/, () => '<link rel="canonical" href="' + url + '" />')
    .replace(/<meta (name|property)="([^"]+)" content="[^"]*"\s*\/>/g, (tag, attr, name) =>
      Object.hasOwn(fields, name)
        ? '<meta ' + attr + '="' + name + '" content="' + escapeHtml(fields[name]) + '" />'
        : tag)
    .replace('"@type": "CreativeAgency"', '"@type": "Organization"')
    .replace('</head>', () => metadata + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>');
}

// Keep the server build outside the public output, including on failed builds.
const temp = await mkdtemp('.prerender-');
try {
  const result = await build({
    build: { ssr: 'scripts/render.jsx', outDir: temp, copyPublicDir: false },
  });
  const entry = result.output.find(chunk => chunk.isEntry);
  const { renderPages } = await import(pathToFileURL(join(temp, entry.fileName)));
  const template = await readFile('dist/index.html', 'utf8');
  const urls = [];
  await mkdir('dist/blog', { recursive: true });
  for (const page of renderPages()) {
    const file = page.path === '/' ? 'dist/index.html' : 'dist' + page.path + '.html';
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, pageHtml(template, page));
    const lastmod = page.lastmod ? '<lastmod>' + page.lastmod + '</lastmod>' : '';
    urls.push('  <url><loc>https://wyklive.dev' + page.path + '</loc>' + lastmod + '</url>');
  }
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'));
} finally {
  await rm(temp, { recursive: true, force: true });
}
