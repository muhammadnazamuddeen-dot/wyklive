import { renderToString } from 'react-dom/server';
import App from '../src/App';
import Tools from '../src/components/Tools';
import { pages } from '../src/data/pages';
import { siteData } from '../src/data/siteData';
import { getSeo } from '../src/data/seo';

export function* renderPages() {
  for (const path of Object.keys(pages)) {
    yield { path, ...getSeo(path), markup: renderToString(<App pathname={path} Tools={Tools} />) };
  }
  const slugs = new Set();
  for (const article of siteData.articles) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(article.slug) || slugs.has(article.slug)) {
      throw new Error('Invalid or duplicate article slug: ' + article.slug);
    }
    slugs.add(article.slug);
    const path = '/blog/' + article.slug;
    yield { path, ...getSeo(path, article), markup: renderToString(<App pathname={path} Tools={Tools} />) };
  }
}
