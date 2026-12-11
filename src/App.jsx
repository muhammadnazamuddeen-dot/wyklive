import { useEffect } from 'react';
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

const pages = {
  '/': [
    'Wyklive | Web Design, Branding & Marketing for Small Businesses',
    'Independent design studio in Gujrat, Pakistan. Websites, identities and digital marketing for small businesses.',
  ],
  '/services': [
    'Services | Wyklive',
    'Explore web design, brand identity, social media and local search services.',
  ],
  '/blog': [
    'Studio Journal | Wyklive',
    'Practical guides to websites, branding and marketing for small business owners.',
  ],
  '/contact': [
    'Start a Project | Wyklive',
    'Tell Wyklive about your project or reach the studio directly by email or WhatsApp.',
  ],
};

export default function App() {
  const requested = window.location.pathname.replace(/\/+$/, '') || '/';
  const article = siteData.articles.find(
    (item) => requested === '/blog/' + item.slug,
  );
  const path =
    pages[requested] || article
      ? requested
      : requested.startsWith('/blog/')
        ? '/blog'
        : '/';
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
        {path === '/blog' && <Blog />}
        {article && <BlogDetail article={article} />}
        <ProjectInquiry standalone={path === '/contact'} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
