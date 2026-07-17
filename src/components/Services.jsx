import React from 'react';
import { Palette, TrendingUp, Search, Sparkles, Check, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

const iconMap = {
  Palette: Palette,
  TrendingUp: TrendingUp,
  Search: Search,
  Sparkles: Sparkles
};

export default function Services({ setActiveTab }) {
  return (
    <section className="section" id="services">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Our Capabilities</div>
          <h2>Engineered for Digital Dominance</h2>
          <p>
            We deliver state-of-the-art web applications, high-converting design systems, and aggressive growth marketing strategies tailored for industry leaders.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid-2" style={{ gap: '2rem' }}>
          {siteData.services.map((svc, idx) => {
            const IconComponent = iconMap[svc.iconName] || Sparkles;
            return (
              <div key={svc.id} className="agency-card agency-card-top-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  {/* Service Icon & Number */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '12px',
                      background: 'var(--primary-subtle)',
                      border: '1px solid var(--primary-border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--primary)'
                    }}>
                      <IconComponent size={26} />
                    </div>
                    <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--border-color)' }}>
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '0.9rem', color: 'var(--text-main)' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.02rem', lineHeight: 1.7 }}>
                    {svc.desc}
                  </p>

                  {/* Features Checklist */}
                  <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', marginBottom: '2.5rem' }}>
                    {svc.features.map((ft, fIndex) => (
                      <li key={fIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-main)' }}>
                        <Check size={16} color="var(--primary)" />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Inquiry Action */}
                <button
                  onClick={() => setActiveTab('contact')}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    background: 'none', border: 'none', color: 'var(--primary)',
                    fontWeight: 700, fontSize: '0.95rem', alignSelf: 'flex-start',
                    paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', width: '100%',
                    transition: 'gap 0.15s ease', cursor: 'pointer'
                  }}
                >
                  <span>Inquire About {svc.title.split(' ')[0]}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
