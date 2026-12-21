import AdBanner from './components/AdBanner';
import Tools from './components/Tools';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhatWeMake from './components/WhatWeMake';
import HowWeWork from './components/HowWeWork';
import About from './components/About';
import InformationPage from './components/InformationPage';
import Blog from './components/Blog';
import BlogDetail from './components/BlogDetail';
import Faq from './components/Faq';
import ProjectInquiry from './components/ProjectInquiry';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { siteData } from './data/siteData';

import { pages } from './data/pages';
import { getSeo, metaAttribute } from './data/seo';
import CleaningWebsites from './components/CleaningWebsites';
import ServicePage from './components/ServicePage';
import { servicePages, servicePath } from './data/servicePages';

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
  const toolsPage = path === '/tool' || path === '/tools' || path.startsWith('/tools/');
  const service = servicePages.find(item => servicePath(item) === path);
  useEffect(() => {
    if (window.location.pathname !== path) {
      window.history.replaceState(
        null,
        '',
        path + window.location.search + window.location.hash,
      );
    }
    const seo = getSeo(path, article);
    document.title = seo.title;
    document.querySelector('link[rel="canonical"]').href = seo.url;
    for (const [key, value] of Object.entries(seo.meta)) {
      const attribute = metaAttribute(key);
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.append(element);
      }
      element.content = value;
    }
    const structuredData = document.getElementById('wyklive-structured-data');
    if (structuredData) structuredData.textContent = JSON.stringify(seo.schema);
    if (window.location.hash)
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [path, article]);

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
        {['/about', '/privacy-policy', '/cookie-policy'].includes(path) && <InformationPage path={path} />}
        {path === '/blog' && <Blog />}
        {article && <BlogDetail article={article} />}
        {toolsPage && <Tools path={path} />}
        {/^\/(blog|tools)(\/|$)/.test(path) && <AdBanner />}
        {!["/privacy-policy", "/cookie-policy"].includes(path) && <ProjectInquiry standalone={path === '/contact'} />}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
