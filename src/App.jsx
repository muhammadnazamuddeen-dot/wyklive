import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhatWeMake from './components/WhatWeMake';
import HowWeWork from './components/HowWeWork';
import About from './components/About';
import Blog from './components/Blog';
import BlogDetail from './components/BlogDetail';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { siteData } from './data/siteData';

// Real URLs for every view, so Google can index each page and each blog post.
// Home: /  Services: /services  Blog list: /blog  Post: /blog/<slug>  Contact: /contact
function tabToPath(tab, slug) {
  if (tab === 'blog-detail' && slug) return `/blog/${slug}`;
  if (tab === 'home') return '/';
  return `/${tab}`;
}

function parsePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { tab: 'home', slug: null, article: null };
  if (path === '/services') return { tab: 'services', slug: null, article: null };
  if (path === '/blog') return { tab: 'blog', slug: null, article: null };
  if (path === '/contact') return { tab: 'contact', slug: null, article: null };
  const m = path.match(/^\/blog\/(.+)$/);
  if (m) {
    const art = (siteData.articles || []).find((a) => a.slug === m[1]);
    if (art) return { tab: 'blog-detail', slug: art.slug, article: art };
    // Unknown post slug: show the blog list, not a blank page
    return { tab: 'blog', slug: null, article: null };
  }
  return { tab: 'home', slug: null, article: null };
}

export default function App() {
  // First render matches the URL the visitor actually opened (e.g. /blog/<slug>)
  const [initial] = useState(() => parsePath(window.location.pathname));
  const [activeTab, setActiveTab] = useState(initial.tab);
  const [activeArticle, setActiveArticle] = useState(initial.article || null);

  // Normalise the address bar on load (unknown slug/path -> its canonical URL)
  useEffect(() => {
    const parsed = parsePath(window.location.pathname);
    const canonical = tabToPath(parsed.tab, parsed.slug);
    if (window.location.pathname !== canonical) {
      window.history.replaceState(null, '', canonical);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Back / forward buttons: re-read the URL and show the matching view
  useEffect(() => {
    const onPopState = () => {
      const parsed = parsePath(window.location.pathname);
      setActiveArticle(parsed.article || null);
      setActiveTab(parsed.tab);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to top cleanly when navigating to any single page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Reset activeArticle if user leaves blog-detail
  useEffect(() => {
    if (activeTab !== 'blog-detail') {
      setActiveArticle(null);
    }
  }, [activeTab]);

  // Clean, subtle scroll reveal observer across the active page
  useEffect(() => {
    const targets = document.querySelectorAll('.section-header, .agency-card, .hero-left-content');
    targets.forEach(t => t.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(t => observer.observe(t));

    return () => observer.disconnect();
  }, [activeTab]);

  // Go to a tab AND update the address bar (passed down as setActiveTab)
  const goTo = useCallback((tab) => {
    // 'blog-detail' is only entered via openArticle; guard anyway
    if (tab === 'blog-detail') return;
    const path = tabToPath(tab);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setActiveTab(tab);
  }, []);

  const openArticle = (art) => {
    const path = `/blog/${art.slug}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setActiveArticle(art);
    setActiveTab('blog-detail');
  };

  return (
    <div className="app-wrapper light">
      <Navbar
        activeTab={activeTab}
        setActiveTab={goTo}
      />

      <main style={{ minHeight: 'calc(100vh - 180px)' }}>
        {activeTab === 'home' && (
          <>
            <Hero setActiveTab={goTo} />
            <Services setActiveTab={goTo} />
            <WhatWeMake />
            <HowWeWork />
            <About setActiveTab={goTo} />
            <Blog onArticleClick={openArticle} onViewAll={() => goTo('blog')} limit={3} />
            <Faq />
            <Contact />
          </>
        )}

        {activeTab === 'services' && (
          <>
            <Services setActiveTab={goTo} />
            <HowWeWork />
            <Contact />
          </>
        )}

        {activeTab === 'blog' && (
          <>
            <Blog onArticleClick={openArticle} />
            <Contact />
          </>
        )}

        {activeTab === 'blog-detail' && activeArticle && (
          <>
            <BlogDetail
              article={activeArticle}
              onBack={() => goTo('blog')}
            />
            <Contact />
          </>
        )}

        {activeTab === 'contact' && (
          <>
            <Contact />
          </>
        )}
      </main>

      <Footer setActiveTab={goTo} />
      <WhatsAppButton />
    </div>
  );
}
