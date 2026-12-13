import Tools from './components/Tools';
import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhatWeMake from './components/WhatWeMake';
import HowWeWork from './components/HowWeWork';
import About from './components/About';
import Blog from './components/Blog';
import BlogDetail from './components/BlogDetail';
import Faq from './components/Faq';
import ProjectInquiry from './components/ProjectInquiry';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { siteData } from './data/siteData';

import { pages } from './data/pages';
import CleaningWebsites from './components/CleaningWebsites';
import ServicePage from './components/ServicePage';
import { servicePages, servicePath } from './data/servicePages';

const Advertisement = lazy(() => import('./components/Advertisement'));

export default function App({ pathname = window.location.pathname }) {
  const requested = pathname.replace(/\/+$/, '') || '/';
  const article = siteData.articles.find(
    (item) => requested === '/blog/' + item.slug,
  );
  const path =
    pages[requested] || article
      ? requested
      : requested.startsWith('/blog/')
        ? '/blog'
        : '/';
  const toolsPage = ['/tool', '/tools', '/tools/cipherlab'].includes(path);
  const service = servicePages.find(item => servicePath(item) === path);
  const [title, description] = article
    ? [article.title + ' | Wyklive', article.excerpt]
    : pages[path];

  useEffect(() => {
    if (window.location.pathname !== path) {
      window.history.replaceState(
        null,
        '',
        path + window.location.search + window.location.hash,
      );
    }
    const canonical = 'https://wyklive.dev' + path;
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = canonical;
    for (const key of [
      'description',
      'twitter:description',
      'og:description',
    ]) {
      document.querySelector(
        `meta[name="${key}"],meta[property="${key}"]`,
      ).content = description;
    }
    for (const key of ['og:title', 'twitter:title']) {
      document.querySelector(
        `meta[name="${key}"],meta[property="${key}"]`,
      ).content = title;
    }
    document.querySelector('meta[property="og:url"]').content = canonical;
    document.querySelector('meta[property="og:type"]').content = article
      ? 'article'
      : 'website';
    if (window.location.hash)
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [path, title, description, article]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar path={path} />
      <main id="main">
        {path === '/' && (
          <>
            <Hero />
            <Services />
            <WhatWeMake />
            <HowWeWork />
            <About />
            <Blog limit={3} />
            <Faq />
          </>
        )}
        {path === '/services' && (
          <>
            <Services standalone />
            <WhatWeMake />
            <HowWeWork />
            <Faq />
          </>
        )}
        {service && <ServicePage service={service} />}
        {path === '/commercial-cleaning-websites' && <CleaningWebsites />}
        {path === '/blog' && <Blog />}
        {article && <BlogDetail article={article} />}
        {(requested === '/blog' || requested === '/tool') && (
          <Suspense fallback={null}>
            <Advertisement />
          </Suspense>
        )}
        {toolsPage && <Tools workbook={path !== '/tools'} />}
        <ProjectInquiry standalone={path === '/contact'} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
