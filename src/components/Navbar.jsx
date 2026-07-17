import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Sparkles, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import logoImg from '../assets/logo.png';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Capabilities' },
    { id: 'portfolio', label: 'Selected Work' },
    { id: 'about', label: 'Leadership & HQ' },
    { id: 'blog', label: 'Insights' },
    { id: 'testimonials', label: 'Impact' }
  ];

  const handleNavClick = (tabId) => {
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
        background: isScrolled ? 'rgba(9, 9, 11, 0.86)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 10px 30px rgba(0, 0, 0, 0.25)' : 'none',
        transition: 'all 0.2s ease'
      }}
      className="main-header"
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: isScrolled ? '74px' : '84px', transition: 'height 0.2s ease' }}>
        
        {/* Brand Logo - Round & Premium with Hover Glow */}
        <button
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.2rem 0'
          }}
          className="brand-logo-btn"
        >
          <div style={{ position: 'relative' }}>
            <img 
              src={logoImg} 
              alt="Wyklive Agency Logo" 
              style={{ 
                height: isScrolled ? '38px' : '42px', 
                width: isScrolled ? '38px' : '42px', 
                borderRadius: '50%', 
                objectFit: 'cover', 
                border: '1.5px solid var(--primary-border)',
                transition: 'all 0.2s ease'
              }}
              className="header-logo-img"
            />
            <span style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '10px',
              height: '10px',
              background: '#22c55e',
              border: '2px solid var(--bg-color)',
              borderRadius: '50%'
            }} title="Agency Online & Active" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.04em', lineHeight: 1 }}>
              {siteData.agencyName}
            </span>
            <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--primary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '3px' }}>
              Digital Engineering
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links - Modern Pill Indicator */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: isScrolled ? 'transparent' : 'var(--surface-color)', padding: isScrolled ? '0' : '0.4rem 0.6rem', borderRadius: '9999px', border: isScrolled ? 'none' : '1px solid var(--border-color)', transition: 'all 0.2s ease' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  background: isActive ? 'var(--primary)' : 'transparent',
                  border: 'none',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  padding: '0.45rem 1rem',
                  borderRadius: '9999px'
                }}
                className="nav-item-btn"
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle & Status CTA Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }} className="desktop-actions">
          <button
            onClick={toggleTheme}
            aria-label="Toggle visual theme"
            style={{
              background: 'var(--surface-color)',
              border: '1px solid var(--border-color)',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Sparkles size={15} />
            <span>Start Project</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          style={{
            display: 'none',
            background: 'var(--surface-color)',
            border: '1px solid var(--border-color)',
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer'
          }}
          className="mobile-toggle-btn"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {/* Mobile Responsive Menu Dropdown */}
      {mobileMenuOpen && (
        <div 
          style={{
            background: 'var(--bg-color)',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
          className="mobile-dropdown"
        >
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  background: isActive ? 'var(--primary)' : 'var(--surface-color)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--primary)' : 'var(--border-color)',
                  color: isActive ? '#ffffff' : 'var(--text-main)',
                  padding: '0.85rem 1.2rem',
                  borderRadius: '12px',
                  textAlign: 'left',
                  fontSize: '0.98rem',
                  fontWeight: isActive ? 700 : 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span>{link.label}</span>
                {isActive && <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.2)', padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>Active</span>}
              </button>
            );
          })}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Theme Mode</span>
            <button
              onClick={toggleTheme}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                padding: '0.55rem 1.1rem',
                borderRadius: '10px',
                color: 'var(--text-main)',
                fontSize: '0.88rem',
                fontWeight: 600
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
            </button>
          </div>

          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '1rem', marginTop: '0.5rem', borderRadius: '12px' }}
          >
            <Sparkles size={17} />
            <span>Start Your Project</span>
          </button>
        </div>
      )}

      {/* Responsive & Light Mode Support */}
      <style>{`
        [data-theme="light"] .main-header {
          background: ${isScrolled ? 'rgba(255, 255, 255, 0.88) !important' : 'transparent'};
        }
        .nav-item-btn:hover {
          color: var(--text-main);
          background: rgba(251, 56, 11, 0.1) !important;
        }
        .header-logo-img:hover {
          border-color: var(--primary) !important;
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
