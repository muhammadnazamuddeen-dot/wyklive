import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { pages } from '../src/data/pages';
import { siteData } from '../src/data/siteData';

export function* renderPages() {
  for (const [path, [title, description]] of Object.entries(pages)) {
    yield { path, title, description, markup: renderToString(<App pathname={path} />) };
  }
  const slugs = new Set();
  for (const article of siteData.articles) {
    const { slug, title, excerpt, thumbnail, author, date, published } = article;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
      throw new Error('Invalid or duplicate article slug: ' + slug);
    }
    slugs.add(slug);
    const path = '/blog/' + slug;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title,
      description: excerpt,
      mainEntityOfPage: 'https://wyklive.dev' + path,
      datePublished: published || new Date(date + ' UTC').toISOString().slice(0, 10),
      author: { '@type': author === siteData.agencyName ? 'Organization' : 'Person', name: author },
      image: 'https://wyklive.dev' + thumbnail,
    };
    yield {
      path, title: title + ' | Wyklive', description: excerpt, schema, lastmod: schema.datePublished,
      markup: renderToString(<App pathname={path} />),
    };
  }
}
