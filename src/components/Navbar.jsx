import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import logoImg from '../assets/logo.png';

export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'what-we-make', label: 'What We Make' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId) => {
    if (tabId === 'what-we-make') {
      setActiveTab('home');
      setMobileMenuOpen(false);
      setTimeout(() => {
        document.getElementById('what-we-make')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: '#fef2e4',
        borderBottom: '2px solid #fb380b'
      }}
      className="main-header"
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '84px' }}>
        <button
          onClick={() => handleNavClick('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem 0' }}
          className="brand-logo-btn"
        >
          <img
            src={logoImg}
            alt="Wyklive Agency Logo"
            style={{ height: '42px', width: '42px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid rgba(251,56,11,0.2)' }}
            className="header-logo-img"
          />
          <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.9rem', fontWeight: 600, color: '#0f172a', letterSpacing: 0, lineHeight: 1 }}>
            {siteData.agencyName}
          </span>
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: isActive ? '2px solid #fb380b' : '2px solid transparent',
                  fontSize: '0.95rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#0f172a' : '#475569',
                  cursor: 'pointer',
                  padding: '0.4rem 0'
                }}
                className="nav-item-btn"
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center' }} className="desktop-actions">
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>Book a Free Call</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          style={{ display: 'none', background: '#ffffff', border: '1px solid #e4e4e7', width: '44px', height: '44px', alignItems: 'center', justifyContent: 'center', color: '#0f172a', cursor: 'pointer' }}
          className="mobile-toggle-btn"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div style={{ background: '#fef2e4', borderTop: '1px solid #e4e4e7', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }} className="mobile-dropdown">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{ background: '#ffffff', border: '1px solid #e4e4e7', color: '#0f172a', padding: '0.85rem 1.2rem', textAlign: 'left', fontSize: '0.98rem', fontWeight: 600, cursor: 'pointer' }}
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNavClick('contact')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', marginTop: '0.5rem' }}>
            <span>Book a Free Call</span>
          </button>
        </div>
      )}

      <style>{`
        .nav-item-btn:hover { color: #0f172a; }
        @media (max-width: 768px) {
          .desktop-nav, .desktop-actions { display: none !important; }
          .mobile-toggle-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
