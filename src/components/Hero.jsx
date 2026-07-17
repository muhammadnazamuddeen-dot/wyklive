import React from 'react';
import { ArrowRight, MapPin, ShieldCheck, Zap, Sparkles, CheckCircle2, TrendingUp, Code2, Star } from 'lucide-react';
import { siteData } from '../data/siteData';
import heroImg from '../assets/hero.png';
import { FloatingPaths } from '@/components/ui/background-paths';

export default function Hero({ setActiveTab }) {
  return (
    <section className="section hero-section hero-dots-bg" style={{ paddingTop: '5.5rem', paddingBottom: '7rem', position: 'relative', overflow: 'hidden' }}>
      
      {/* Dynamic Single-Set Animated Background Paths & Doodles */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: 0.65 }}>
        <FloatingPaths 
          position={1} 
          color="var(--primary)" 
          scale={1} 
          strokeMultiplier={1.25} 
          opacityMultiplier={1.5} 
        />
        
        {/* Top Right Floating Sparkle Vector */}
        <svg style={{ position: 'absolute', top: '12%', right: '5%', width: '45px', height: '45px', opacity: 0.4 }} viewBox="0 0 100 100" fill="none">
          <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="var(--primary)" />
        </svg>

        {/* Bottom Left Doodle Wave Vector */}
        <svg style={{ position: 'absolute', bottom: '8%', left: '3%', width: '120px', height: '40px', opacity: 0.3 }} viewBox="0 0 120 40" fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round">
          <path d="M5 30 Q 30 5, 60 30 T 115 20" />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* 2-Column Split Hero Grid: Left Text + Dots, Right Related Doodles & Coasters Effect */}
        <div className="hero-split-grid">
          
          {/* =========================================================
              LEFT COLUMN: Hero Text, Mission & Action CTA
             ========================================================= */}
          <div className="hero-left-content">
            
            {/* Minimalist Agency Pill with Glowing Dot */}
            <div className="minimal-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.45rem 1.1rem', background: 'var(--surface-color)', border: '1px solid var(--primary-border)', marginBottom: '2.2rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block' }} />
              <span style={{ fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.82rem' }}>#1 Digital Solutions & Creative Agency in Gujrat, Pakistan</span>
            </div>

            {/* Hero Title with Hand-Drawn Underline Doodle */}
            <div style={{ position: 'relative', marginBottom: '1.8rem' }}>
              <h1 
                className="hero-heading"
                style={{ 
                  fontSize: 'clamp(2.8rem, 5.8vw, 4.8rem)', 
                  fontWeight: 800, 
                  letterSpacing: '-0.045em',
                  lineHeight: 1.12,
                  color: 'var(--text-main)'
                }}
              >
                We Are on a Mission to <br />
                <span style={{ color: 'var(--primary)', position: 'relative', display: 'inline-block' }}>
                  Transform Digital Experiences.
                  
                  {/* Hand-Drawn Underline Swoop Vector Doodle */}
                  <svg 
                    style={{ 
                      position: 'absolute', 
                      bottom: '-12px', 
                      left: 0, 
                      width: '100%', 
                      height: '18px', 
                      pointerEvents: 'none',
                      overflow: 'visible' 
                    }} 
                    viewBox="0 0 350 20" 
                    fill="none" 
                  >
                    <path 
                      d="M5 15 C 80 3, 220 2, 345 13 C 280 16, 150 17, 20 18" 
                      stroke="var(--primary)" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                  </svg>
                </span>
              </h1>

              {/* Sparkle Doodle near Heading */}
              <div style={{ position: 'absolute', top: '-14px', right: '10px', color: 'var(--primary)' }} className="desktop-only-doodle">
                <Sparkles size={28} />
              </div>
            </div>

            {/* Hero Subtitle */}
            <p 
              className="hero-subtitle"
              style={{ 
                fontSize: 'clamp(1.08rem, 1.8vw, 1.28rem)', 
                color: 'var(--text-muted)', 
                lineHeight: 1.78,
                marginBottom: '3.2rem',
                maxWidth: '620px'
              }}
            >
              {siteData.mission.description}
            </p>

            {/* Primary CTA & Secondary Action Buttons */}
            <div className="hero-buttons" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap', marginBottom: '3.8rem' }}>
              <button 
                onClick={() => setActiveTab('contact')} 
                className="btn-primary"
                style={{ padding: '1.05rem 2.6rem', fontSize: '1.02rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.7rem' }}
              >
                <span>Start Your Project</span>
                <ArrowRight size={19} />
              </button>

              <button 
                onClick={() => setActiveTab('portfolio')} 
                className="btn-secondary"
                style={{ padding: '1.05rem 2.4rem', fontSize: '1.02rem', borderRadius: '9999px' }}
              >
                <span>View Case Studies</span>
              </button>
            </div>

            {/* Quick Mini Trust Badges */}
            <div className="hero-trust-strip" style={{ display: 'flex', alignItems: 'center', gap: '1.8rem', flexWrap: 'wrap', paddingTop: '1.8rem', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <Zap size={18} color="var(--primary)" />
                <span>Sub-Second Architecture</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <ShieldCheck size={18} color="var(--primary)" />
                <span>10+ Dominant Projects</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <MapPin size={18} color="var(--primary)" />
                <span>Gujrat Headquarters</span>
              </div>
            </div>

          </div>


          {/* =========================================================
              RIGHT COLUMN: Related Doodles PNG + Coasters Effect
             ========================================================= */}
          <div className="coasters-container">
            
            {/* Top Left Floating Doodle Coaster Layer (-5deg) */}
            <div className="coaster-layer coaster-layer-1">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.84rem' }}>
                <TrendingUp size={17} />
                <span>ORGANIC GROWTH ENGINE</span>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.3rem', color: 'var(--text-main)' }}>
                +840% Traffic Spike
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.4rem', color: '#fbbf24', fontSize: '0.78rem', fontWeight: 600 }}>
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>(Page 1 SEO Authority)</span>
              </div>
            </div>

            {/* Main Center Coaster Panel (hero.png + Tech Doodles) */}
            <div className="coaster-main-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
                </div>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Code2 size={14} /> Wyklive Vitals 2026
                </span>
              </div>

              {/* Hero Tech Picture (Online Unsplash + local fallback) */}
              <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'var(--bg-color)', marginBottom: '1.4rem' }}>
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80" 
                  alt="Wyklive Tech Architecture & Digital Engineering" 
                  style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
                  onError={(e) => { e.target.src = heroImg; }}
                />
              </div>

              {/* Checklist & Doodles Inside Main Coaster */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  <CheckCircle2 size={17} color="var(--primary)" />
                  <span>Sub-Second Vite & Next.js Performance</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  <CheckCircle2 size={17} color="var(--primary)" />
                  <span>Executive UI/UX Pro Max Architecture</span>
                </div>
              </div>
            </div>

            {/* Bottom Right Floating Doodle Coaster Layer (+4deg) */}
            <div className="coaster-layer coaster-layer-2">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-main)', fontWeight: 700, fontSize: '0.9rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                  <Zap size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Google PageSpeed</div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-main)' }}>99 / 100 Benchmark</div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Responsive & Coaster Effect Styles */}
      <style>{`
        .hero-dots-bg {
          background-image: radial-gradient(circle, rgba(251, 56, 11, 0.18) 1.5px, transparent 1.5px);
          background-size: 26px 26px;
        }

        .hero-split-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-left-content {
          text-align: left;
        }

        /* Coasters Container & Hover Interactive Lift */
        .coasters-container {
          position: relative;
          padding: 1.5rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .coaster-main-card {
          position: relative;
          z-index: 2;
          background: var(--surface-color);
          border: 1px solid var(--primary-border);
          border-radius: 22px;
          padding: 1.8rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
          transform: rotate(1deg);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .coaster-layer {
          position: absolute;
          z-index: 3;
          background: var(--bg-color);
          border: 1.5px solid var(--primary-border);
          border-radius: 16px;
          padding: 1rem 1.4rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
        }

        .coaster-layer-1 {
          top: -15px;
          left: -10px;
          transform: rotate(-5deg);
        }

        .coaster-layer-2 {
          bottom: -15px;
          right: -10px;
          transform: rotate(4deg);
        }

        /* The Coasters Interactive Hover Effect */
        .coasters-container:hover .coaster-main-card {
          transform: rotate(0deg) scale(1.02);
          border-color: var(--primary);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.6);
        }

        .coasters-container:hover .coaster-layer-1 {
          transform: rotate(-8deg) translateY(-8px) translateX(-6px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
        }

        .coasters-container:hover .coaster-layer-2 {
          transform: rotate(7deg) translateY(8px) translateX(6px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
        }

        /* =========================================================
            ROCK-SOLID MOBILE OPTIMIZATION
           ========================================================= */
        @media (max-width: 992px) {
          .hero-split-grid {
            grid-template-columns: 1fr;
            gap: 3.5rem;
          }
          .hero-left-content {
            text-align: center;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-trust-strip {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .desktop-only-doodle {
            display: none !important;
          }
          .hero-section {
            padding-top: 3.5rem !important;
            padding-bottom: 4.5rem !important;
          }
          .hero-heading {
            font-size: clamp(2.1rem, 7.5vw, 3.2rem) !important;
            line-height: 1.18 !important;
          }
          .hero-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .coasters-container {
            padding: 0.5rem !important;
            flex-direction: column !important;
            gap: 0.75rem !important;
            margin-top: 1rem !important;
          }
          .coaster-main-card {
            padding: 1.3rem !important;
            transform: rotate(0deg) !important;
            border-radius: 18px !important;
          }
          .coaster-layer {
            position: relative !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            transform: rotate(0deg) !important;
            width: 100% !important;
            max-width: 440px !important;
            margin: 0 !important;
            padding: 0.85rem 1.1rem !important;
          }
          .coasters-container:hover .coaster-main-card,
          .coasters-container:hover .coaster-layer-1,
          .coasters-container:hover .coaster-layer-2 {
            transform: rotate(0deg) translateY(0) !important;
          }
        }
      `}</style>
    </section>
  );
}
