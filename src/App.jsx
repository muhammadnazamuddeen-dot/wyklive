import React, { useState, useEffect } from 'react';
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

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeArticle, setActiveArticle] = useState(null);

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

  const openArticle = (art) => {
    setActiveArticle(art);
    setActiveTab('blog-detail');
  };

  return (
    <div className="app-wrapper light">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main style={{ minHeight: 'calc(100vh - 180px)' }}>
        {activeTab === 'home' && (
          <>
            <Hero setActiveTab={setActiveTab} />
            <Services setActiveTab={setActiveTab} />
            <WhatWeMake />
            <HowWeWork />
            <About setActiveTab={setActiveTab} />
            <Blog onArticleClick={openArticle} onViewAll={() => setActiveTab('blog')} limit={3} />
            <Faq />
            <Contact />
          </>
        )}

        {activeTab === 'services' && (
          <>
            <Services setActiveTab={setActiveTab} />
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
              onBack={() => {
                setActiveArticle(null);
                setActiveTab('blog');
              }}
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

      <Footer setActiveTab={setActiveTab} />
      <WhatsAppButton />
    </div>
  );
}
