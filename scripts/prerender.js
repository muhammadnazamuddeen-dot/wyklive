import { build } from 'vite';
import { access, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function pageHtml(template, { title, url, meta, schema, markup }) {
  const tags = Object.entries(meta).map(([key, value]) => {
    const attribute = key.startsWith('og:') || key.startsWith('article:') ? 'property' : 'name';
    return '<meta ' + attribute + '="' + key + '" content="' + escapeHtml(value) + '" />';
  }).join('\n    ');
  const structured = '<script type="application/ld+json" id="wyklive-structured-data">' +
    JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>';

  // Retain favicon, verification tokens, viewport and all other unrelated
  // head entries. Replace the SEO metadata once per pre-rendered document.
  const oldMeta = /<meta (?:name|property)="(?:description|keywords|author|robots|theme-color|og:[^"]+|twitter:[^"]+|article:[^"]+)"[^>]*>\s*/g;
  return template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escapeHtml(title) + '</title>')
    .replace(/<link rel="canonical"[^>]*>/, () => '<link rel="canonical" href="' + url + '" />')
    .replace(oldMeta, '')
    .replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')
    .replace('</head>', () => tags + '\n    ' + structured + '\n  </head>')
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
  const titles = new Set();
  const descriptions = new Set();
  await mkdir('dist/blog', { recursive: true });
  const renderedPages = [...renderPages()];
  const paths = new Set(renderedPages.map(page => page.path));
  const articleImages = new Set();
  const articleImageHashes = new Set();
  for (const page of renderedPages) {
    // Article prose is authored HTML. Fail the release on links to missing
    // internal article or tool routes, including links in related guides.
    if (page.path.startsWith('/blog/')) {
      for (const match of page.markup.matchAll(/href="(\/(?:blog|tools)\/[^"#?]+)(?:[?#][^"]*)?"/g)) {
        if (!paths.has(match[1])) throw new Error('Broken internal link on ' + page.path + ': ' + match[1]);
      }
      const cover = new URL(page.meta['og:image']).pathname;
      if (articleImages.has(cover)) throw new Error('Repeated article cover: ' + cover);
      articleImages.add(cover);
      const digest = createHash('sha256').update(await readFile('dist' + cover)).digest('hex');
      if (articleImageHashes.has(digest)) throw new Error('Duplicate article cover bytes: ' + cover);
      articleImageHashes.add(digest);
    }
    if (!page.title || !page.description || !page.meta['og:image:alt']) {
      throw new Error('Missing SEO metadata: ' + page.path);
    }
    const imageUrl = new URL(page.meta['og:image']);
    if (imageUrl.origin === 'https://wyklive.dev') await access('dist' + imageUrl.pathname);
    if (page.path === page.canonicalPath) {
      if (titles.has(page.title) || descriptions.has(page.description)) {
        throw new Error('Duplicate canonical SEO metadata: ' + page.path);
      }
      titles.add(page.title);
      descriptions.add(page.description);
    }
    const file = page.path === '/' ? 'dist/index.html' : 'dist' + page.path + '.html';
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, pageHtml(template, page));
    const lastmod = page.lastmod ? '<lastmod>' + page.lastmod + '</lastmod>' : '';
    if (page.path === page.canonicalPath) urls.push('  <url><loc>https://wyklive.dev' + page.path + '</loc>' + lastmod + '</url>');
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
