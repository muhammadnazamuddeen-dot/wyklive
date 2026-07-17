import React from 'react';
import { MapPin, ArrowUp } from 'lucide-react';
import { siteData } from '../data/siteData';
import logoImg from '../assets/logo.png';

export default function Footer({ setActiveTab }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--bg-color)', borderTop: '1px solid var(--border-color)', padding: '5rem 0 3rem 0' }}>
      <div className="container">
        
        {/* Footer Top Grid */}
        <div className="grid-4" style={{ gap: '3rem', marginBottom: '4.5rem' }}>
          
          {/* Brand Info */}
          <div className="footer-brand-col" style={{ gridColumn: 'span 2 / auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img 
                src={logoImg} 
                alt="Wyklive Agency Logo" 
                style={{ height: '38px', width: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--primary-border)' }} 
              />
              <span style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.04em' }}>
                {siteData.agencyName}
              </span>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.75, maxWidth: '420px', marginBottom: '1.75rem' }}>
              We engineer high-impact digital experiences, sub-second web applications, and dominant search engine visibility for global industry leaders.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <MapPin size={16} />
              <span>Headquartered in {siteData.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-main)' }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {['home', 'services', 'portfolio', 'about', 'blog', 'contact'].map((tab) => (
                <li key={tab}>
                  <button
                    onClick={() => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.94rem', textTransform: 'capitalize', transition: 'color 0.15s ease', cursor: 'pointer', padding: '0.2rem 0' }}
                  >
                    {tab === 'portfolio' ? 'Case Studies' : tab === 'about' ? 'Leadership & HQ' : tab === 'blog' ? 'Insights' : tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Executive Direct */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-main)' }}>
              Executive Direct
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.94rem' }}>
              <div>
                <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Founder & CEO:</span>
                <strong style={{ color: 'var(--text-main)', fontWeight: 700 }}>{siteData.ceo.name}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Direct Email:</span>
                <a href={`mailto:${siteData.email}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>{siteData.email}</a>
              </div>
              <div>
                <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Phone / WhatsApp:</span>
                <a href={`tel:${siteData.phone}`} style={{ color: 'var(--text-main)', fontWeight: 600 }}>{siteData.phone}</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '2.5rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-dim)' }}>
            © {new Date().getFullYear()} {siteData.agencyName}. All rights reserved. Headquartered in Gujrat, Pakistan.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'transparent', border: '1px solid var(--border-color)',
              padding: '0.55rem 1.1rem', borderRadius: '8px',
              color: 'var(--text-main)', fontSize: '0.84rem', fontWeight: 600,
              transition: 'all 0.15s ease', cursor: 'pointer'
            }}
          >
            <span>Back to Top</span>
            <ArrowUp size={15} color="var(--primary)" />
          </button>
        </div>

      </div>
    </footer>
  );
}
