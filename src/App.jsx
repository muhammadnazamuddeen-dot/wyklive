import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Blog from './components/Blog';
import BlogDetail from './components/BlogDetail';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import {
  CapabilitiesExpansion,
  PortfolioExpansion,
  AboutExpansion,
  BlogExpansion,
  TestimonialsExpansion,
  ContactExpansion
} from './components/PageSections';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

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
    const targets = document.querySelectorAll('.section-header, .agency-card, .hero-left-content, .coasters-container');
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

  return (
    <div className={`app-wrapper ${isDark ? 'dark' : 'light'}`}>
      <Navbar 
        isDark={isDark} 
        setIsDark={setIsDark} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main style={{ minHeight: 'calc(100vh - 180px)' }}>
        {activeTab === 'home' && (
          <>
            <Hero setActiveTab={setActiveTab} />
            <Services setActiveTab={setActiveTab} />
            <Portfolio setActiveTab={setActiveTab} />
            <About setActiveTab={setActiveTab} />
            <Testimonials />
            <Contact />
          </>
        )}

        {activeTab === 'services' && (
          <>
            <Services setActiveTab={setActiveTab} />
            <CapabilitiesExpansion setActiveTab={setActiveTab} />
            <Portfolio setActiveTab={setActiveTab} />
            <Contact />
          </>
        )}

        {activeTab === 'portfolio' && (
          <>
            <Portfolio setActiveTab={setActiveTab} />
            <PortfolioExpansion setActiveTab={setActiveTab} />
            <Testimonials />
            <Contact />
          </>
        )}

        {activeTab === 'about' && (
          <>
            <About setActiveTab={setActiveTab} />
            <AboutExpansion setActiveTab={setActiveTab} />
            <Testimonials />
            <Contact />
          </>
        )}

        {activeTab === 'blog' && (
          <>
            <Blog onArticleClick={(art) => {
              setActiveArticle(art);
              setActiveTab('blog-detail');
            }} />
            <BlogExpansion setActiveTab={setActiveTab} />
            <Portfolio setActiveTab={setActiveTab} />
            <Contact />
          </>
        )}

        {activeTab === 'blog-detail' && activeArticle && (
          <>
            <BlogDetail 
              article={activeArticle} 
              onBack={() => {
                setActiveTab('blog');
                setActiveArticle(null);
              }} 
            />
            <Contact />
          </>
        )}

        {activeTab === 'testimonials' && (
          <>
            <Testimonials />
            <TestimonialsExpansion setActiveTab={setActiveTab} />
            <Services setActiveTab={setActiveTab} />
            <Contact />
          </>
        )}

        {activeTab === 'contact' && (
          <>
            <Contact />
            <ContactExpansion setActiveTab={setActiveTab} />
            <Testimonials />
          </>
        )}
      </main>

      <Footer setActiveTab={setActiveTab} />
      <WhatsAppButton />
    </div>
  );
}
