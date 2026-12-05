import React from 'react';
import { MapPin, ArrowUp } from 'lucide-react';
import { siteData } from '../data/siteData';
import logoImg from '../assets/logo.png';

export default function Footer({ setActiveTab }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0f172a', padding: '5rem 0 3rem 0', borderTop: '3px solid #fb380b' }}>
      <div className="container">
        <div className="grid-4" style={{ gap: '3rem', marginBottom: '4.5rem' }}>
          <div className="footer-brand-col" style={{ gridColumn: 'span 2 / auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img
                src={logoImg}
                alt="Wyklive Agency Logo"
                style={{ height: '38px', width: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(251,56,11,0.4)' }}
              />
              <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.9rem', fontWeight: 600, color: '#ffffff' }}>
                {siteData.agencyName}
              </span>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.96rem', lineHeight: 1.75, maxWidth: '420px', marginBottom: '1.75rem' }}>
              Wyklive makes websites, logos and marketing for small businesses.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fb380b', fontWeight: 600, fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <MapPin size={16} />
              <span>Headquartered in {siteData.location}</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.4rem', color: '#fb380b' }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'what-we-make', label: 'What We Make' },
                { id: 'blog', label: 'Blog' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      if (link.id === 'what-we-make') {
                        setActiveTab('home');
                        setTimeout(() => {
                          document.getElementById('what-we-make')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      } else {
                        setActiveTab(link.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    style={{ background: 'none', border: 'none', color: '#cbd5e1', fontSize: '0.94rem', cursor: 'pointer', padding: '0.2rem 0' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.4rem', color: '#fb380b' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.94rem' }}>
              <div>
                <span style={{ color: '#94a3b8', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Founder:</span>
                <strong style={{ color: '#ffffff', fontWeight: 700 }}>{siteData.ceo.name}</strong>
              </div>
              <div>
                <span style={{ color: '#94a3b8', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Direct Email:</span>
                <a href={`mailto:${siteData.email}`} style={{ color: '#fb380b', fontWeight: 600 }}>{siteData.email}</a>
              </div>
              <div>
                <span style={{ color: '#94a3b8', display: 'block', fontSize: '0.78rem', textTransform: 'uppercase' }}>Phone / WhatsApp:</span>
                <a href={`tel:${siteData.phone}`} style={{ color: '#ffffff', fontWeight: 600 }}>{siteData.phone}</a>
              </div>
            </div>
          </div>
        </div>

        <div style={{ paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
            © {new Date().getFullYear()} {siteData.agencyName}. All rights reserved. Headquartered in Gujrat, Pakistan.
          </div>
          <button
            onClick={scrollToTop}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fb380b', border: '1px solid #fb380b', padding: '0.55rem 1.1rem', color: '#ffffff', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' }}
          >
            <span>Back to Top</span>
            <ArrowUp size={15} color="#ffffff" />
          </button>
        </div>
      </div>
    </footer>
  );
}
