import { pages } from './pages';
import { siteData } from './siteData';
import { servicePages, servicePath } from './servicePages';
import { tools } from './tools';

export const origin = 'https://wyklive.dev';
const organizationId = origin + '/#organization';
const websiteId = origin + '/#website';
const founderId = origin + '/#founder';
const brand = siteData.agencyName;
const siteDescription = pages['/'][1];

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: brand,
  url: origin + '/',
  logo: { '@type': 'ImageObject', url: origin + '/logo.png' },
  description: siteDescription,
  email: siteData.email,
  telephone: siteData.phone.replaceAll(' ', ''),
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PK',
  },
  founder: { '@id': founderId },
};

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: origin + '/',
  name: brand,
  alternateName: 'Wyklive.dev',
  description: siteDescription,
  inLanguage: 'en',
  publisher: { '@id': organizationId },
};

const founder = {
  '@type': 'Person',
  '@id': founderId,
  name: siteData.ceo.name,
  jobTitle: 'Founder & CEO',
  worksFor: { '@id': organizationId },
};

function breadcrumbs(path, title, article, tool, service) {
  if (path === '/') return [];
  const crumbs = [{ name: 'Home', path: '/' }];
  if (article) crumbs.push({ name: 'Journal', path: '/blog' });
  if (tool) crumbs.push({ name: 'Tools', path: '/tools' });
  if (service || path === '/commercial-cleaning-websites') crumbs.push({ name: 'Services', path: '/services' });
  crumbs.push({ name: article?.title || tool?.name || service?.title || title.replace(/ \| Wyklive$/, ''), path });
  return [{
    '@type': 'BreadcrumbList',
    '@id': origin + path + '#breadcrumb',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem', position: index + 1, name: crumb.name, item: origin + crumb.path,
    })),
  }];
}

function publicationDate(article) {
  if (article.published) return article.published;
  return new Date(article.date + ' UTC').toISOString().slice(0, 10);
}

export function getSeo(path, article) {
  // This legacy link still works for saved CipherLab exercises. Both URLs
  // refer to the same content, so only the directory URL is canonical.
  const canonicalPath = path === '/tool' ? '/tools/cipherlab' : path;
  const url = origin + canonicalPath;
  const tool = tools.find(item => canonicalPath === '/tools/' + item.slug);
  const service = servicePages.find(item => servicePath(item) === canonicalPath);
  const [pageTitle, pageDescription] = pages[canonicalPath] || pages['/'];
  const headline = article?.seoTitle || article?.title;
  const title = article ? headline + ' | ' + brand : pageTitle;
  const description = article ? article.seoDescription || article.excerpt : pageDescription;
  const socialTitle = article ? article.title : title;
  const imagePath = article
    ? article.thumbnail === '/journal/cipher-guide.svg' ? '/social/cipher-guide.jpg' : article.thumbnail
    : canonicalPath === '/blog' ? '/social/journal.jpg' : canonicalPath.startsWith('/tools') ? '/social/tools.jpg' : '/social/wyklive.jpg';
  const image = origin + imagePath;
  const imageAlt = article?.imageAlt || (article ? 'Cover for ' + article.title : canonicalPath === '/blog' ? 'Wyklive journal: practical ideas for everyday life' : canonicalPath.startsWith('/tools') ? 'Wyklive free online tools' : 'Wyklive web design, SEO and branding');
  const author = article?.author || brand;
  const published = article ? publicationDate(article) : null;
  const modified = article?.modified;
  const og = {
    'og:type': article ? 'article' : 'website',
    'og:site_name': brand,
    'og:locale': 'en_US',
    'og:title': socialTitle,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'og:image:alt': imageAlt,
  };
  if (imagePath.startsWith('/social/')) {
    og['og:image:type'] = 'image/jpeg';
    og['og:image:width'] = '1200';
    og['og:image:height'] = '630';
  }
  if (article?.imageWidth && article?.imageHeight && imagePath === article.thumbnail) {
    og['og:image:width'] = String(article.imageWidth);
    og['og:image:height'] = String(article.imageHeight);
    if (imagePath.endsWith('.webp')) og['og:image:type'] = 'image/webp';
  }
  if (article) {
    // A date without a time represents the editorial publication date.
    og['article:published_time'] = published;
    og['article:section'] = article.category;
    if (modified) og['article:modified_time'] = modified;
  }

  const meta = {
    description,
    author,
    robots: 'index, follow, max-image-preview:large',
    'theme-color': '#fef2e4',
    'twitter:card': 'summary_large_image',
    'twitter:title': socialTitle,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': imageAlt,
    ...og,
  };
  const crumbNodes = breadcrumbs(canonicalPath, title, article, tool, service);
  const pageId = url + '#webpage';
  const page = {
    '@type': canonicalPath === '/contact' ? 'ContactPage' : canonicalPath === '/about' ? 'AboutPage' : ['/tools', '/blog', '/services'].includes(canonicalPath) ? 'CollectionPage' : 'WebPage',
    '@id': pageId,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
    ...(crumbNodes.length ? { breadcrumb: { '@id': crumbNodes[0]['@id'] } } : {}),
  };
  if (canonicalPath === '/tools') {
    page.mainEntity = {
      '@type': 'ItemList',
      numberOfItems: tools.length,
      itemListElement: tools.map((entry, index) => ({
        '@type': 'ListItem', position: index + 1, name: entry.name,
        url: origin + '/tools/' + entry.slug,
      })),
    }
  }
  const nodes = [organization, founder, website, page, ...crumbNodes];
  if (article) {
    const authorNode = author === brand ? { '@id': organizationId }
      : author === siteData.ceo.name ? { '@id': founderId }
      : { '@type': 'Person', name: author };
    nodes.push({
      '@type': 'BlogPosting',
      '@id': url + '#article',
      mainEntityOfPage: { '@id': pageId },
      headline: article.title,
      description,
      image: [image],
      author: authorNode,
      publisher: { '@id': organizationId },
      datePublished: published,
      ...(modified ? { dateModified: modified } : {}),
      articleSection: article.category,
      inLanguage: 'en',
    });
  }
  if (tool) {
    nodes.push({
      '@type': 'WebApplication',
      '@id': url + '#app',
      url,
      name: tool.name,
      description,
      applicationCategory: tool.category === 'Study' ? 'EducationalApplication' : tool.category === 'Business' ? 'BusinessApplication' : 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      publisher: { '@id': organizationId },
    });
  }
  if (service || canonicalPath === '/commercial-cleaning-websites') {
    nodes.push({
      '@type': 'Service',
      '@id': url + '#service',
      name: service?.title || 'Commercial Cleaning Website Design',
      description,
      url,
      provider: { '@id': organizationId },
    });
  }

  return {
    title,
    description,
    url,
    canonicalPath,
    meta,
    schema: { '@context': 'https://schema.org', '@graph': nodes },
    lastmod: article ? modified || published : undefined,
  };
}

export function metaAttribute(key) {
  return key.startsWith('og:') || key.startsWith('article:') ? 'property' : 'name';
}
