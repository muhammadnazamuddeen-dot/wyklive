import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  // Handle scrolling when activeTab changes
  useEffect(() => {
    if (activeTab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(activeTab);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeTab]);

  // Clean, subtle scroll reveal observer across the entire site
  useEffect(() => {
    const targets = document.querySelectorAll('.section-header, .agency-card, .hero-left-content, .coasters-container');
    targets.forEach(t => t.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          // Once revealed, unobserve for clean performance without re-triggering on scroll up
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

      <main>
        <Hero setActiveTab={setActiveTab} />
        <Services setActiveTab={setActiveTab} />
        <Portfolio setActiveTab={setActiveTab} />
        <About setActiveTab={setActiveTab} />
        <Blog />
        <Testimonials />
        <Contact />
      </main>

      <Footer setActiveTab={setActiveTab} />
      <WhatsAppButton />
    </div>
  );
}
