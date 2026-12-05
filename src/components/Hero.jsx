import React from 'react';
import { ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';
import heroImg from '../assets/hero.png';

export default function Hero({ setActiveTab }) {
  const goToWhatWeMake = () => {
    setActiveTab('home');
    setTimeout(() => {
      document.getElementById('what-we-make')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section className="section hero-section" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="container">
        <div className="hero-split-grid">
          <div className="hero-left-content">
            <div className="minimal-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.45rem 1.1rem', background: 'var(--surface-color)', border: '1px solid var(--primary-border)', marginBottom: '2rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block' }} />
              <span style={{ fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.82rem' }}>Web design, logo and marketing — Gujrat, Pakistan</span>
            </div>

            <h1
              className="hero-heading"
              style={{
                fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.045em',
                lineHeight: 1.12,
                color: 'var(--text-main)',
                marginBottom: '1.5rem'
              }}
            >
              We build websites <br />
              <span style={{ color: 'var(--primary)' }}>
                that bring you customers.
              </span>
            </h1>

            <p
              className="hero-subtitle"
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: '580px'
              }}
            >
              Website design, logo and social media marketing for small businesses in the US, UK and UAE.
            </p>

            <div className="hero-buttons" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <button
                onClick={() => setActiveTab('contact')}
                className="btn-primary"
                style={{ padding: '1rem 2.4rem', fontSize: '1rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
              >
                <span>Book a Free Call</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={goToWhatWeMake}
                className="btn-secondary"
                style={{ padding: '1rem 2.2rem', fontSize: '1rem', borderRadius: '9999px' }}
              >
                <span>See What We Make</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span>Fast, mobile-friendly websites</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <CheckCircle2 size={18} color="var(--primary)" />
                <span>Clear price before we start</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <MapPin size={18} color="var(--primary)" />
                <span>Based in Gujrat, working worldwide</span>
              </div>
            </div>
          </div>

          <div>
            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'var(--surface-color)' }}>
              <img
                src={heroImg}
                alt="A website designed by Wyklive"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-dim)', textAlign: 'center' }}>
              Clean design, made for your business.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .hero-split-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: center;
        }
        .hero-left-content {
          text-align: left;
        }
        @media (max-width: 992px) {
          .hero-split-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-left-content {
            text-align: center;
          }
          .hero-buttons {
            justify-content: center;
          }
        }
        @media (max-width: 768px) {
          .hero-section {
            padding-top: 3rem !important;
            padding-bottom: 3.5rem !important;
          }
          .hero-heading {
            font-size: clamp(2rem, 7vw, 3rem) !important;
            line-height: 1.18 !important;
          }
          .hero-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
