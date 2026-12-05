import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToId = (id) => {
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleNavClick = (tabId) => {
    setMobileMenuOpen(false);
    if (tabId === 'work' || tabId === 'about') {
      setActiveTab('home');
      scrollToId(tabId === 'work' ? 'what-we-make' : 'about');
      return;
    }
    if (tabId === 'services') {
      setActiveTab('home');
      scrollToId('services');
      return;
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'var(--cream-accent)',
        borderBottom: '1px solid var(--border-color)',
      }}
      className="main-header"
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '84px',
        }}
      >
        <button
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.7rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.2rem 0',
          }}
        >
          <img
            src={logoImg}
            alt="Wyklive Agency Logo"
            style={{
              height: '42px',
              width: '42px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '1.5px solid var(--primary-border)',
            }}
          />
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '1.9rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              letterSpacing: '0',
              lineHeight: 1,
            }}
          >
            Wyklive
          </span>
        </button>

        <nav
          style={{ display: 'flex', alignItems: 'center', gap: '2.2rem' }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '0.98rem',
                fontWeight: 500,
                color: 'var(--text-main)',
                cursor: 'pointer',
                padding: '0.4rem 0',
              }}
              className="nav-item-btn"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div
          style={{ display: 'flex', alignItems: 'center' }}
          className="desktop-actions"
        >
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{
              padding: '0.7rem 1.5rem',
              fontSize: '0.9rem',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>Book a Free Call</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          style={{
            display: 'none',
            background: 'var(--bg-color)',
            border: '1px solid var(--border-color)',
            width: '44px',
            height: '44px',
            borderRadius: '4px',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer',
          }}
          className="mobile-toggle-btn"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--cream-accent)',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
          className="mobile-dropdown"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: 'var(--bg-color)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-main)',
                padding: '0.85rem 1.2rem',
                borderRadius: '4px',
                textAlign: 'left',
                fontSize: '0.98rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '1rem',
              marginTop: '0.5rem',
              borderRadius: '4px',
            }}
          >
            <span>Book a Free Call</span>
          </button>
        </div>
      )}

      <style>{`
        .nav-item-btn:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .desktop-nav, .desktop-actions {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
