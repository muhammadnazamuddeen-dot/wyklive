import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function About({ setActiveTab }) {
  const { ceo } = siteData;

  return (
    <section className="section section-cream" id="about">
      <div className="container">
        <div className="section-header">
          <div className="minimal-badge">About Wyklive</div>
          <h2>A small agency that cares about your business</h2>
          <p>
            Wyklive is a small agency from Gujrat, Pakistan. We make websites, logos and marketing for small businesses in the US, the UK and the UAE.
          </p>
        </div>

        <div className="agency-card agency-card-top-accent ceo-spotlight-card">
          <div style={{ position: 'relative' }}>
            <div className="ceo-img-frame">
              <img
                src={ceo.image}
                alt={ceo.name}
                className="ceo-profile-img"
              />
              <div className="ceo-overlay">
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Founder & CEO
                </div>
                <h3 className="ceo-overlay-name">{ceo.name}</h3>
              </div>
            </div>

            <div className="ceo-location-badge">
              <MapPin size={14} color="var(--primary)" />
              <span>Gujrat, Pakistan</span>
            </div>
          </div>

          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.8rem' }}>
              {ceo.bio}
            </p>

            <div style={{
              borderLeft: '3px solid var(--primary)',
              paddingLeft: '1.25rem',
              fontStyle: 'italic',
              color: 'var(--text-main)',
              marginBottom: '2.5rem',
              fontSize: '1.02rem',
              lineHeight: 1.7
            }}>
              "{ceo.quote}"
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <a
                href={`mailto:${ceo.email}`}
                className="btn-primary"
                style={{ padding: '0.85rem 1.4rem', justifyContent: 'center' }}
              >
                <Mail size={18} />
                <span>{ceo.email}</span>
              </a>

              <a
                href={`tel:${ceo.phone}`}
                className="btn-secondary"
                style={{ padding: '0.85rem 1.4rem', justifyContent: 'center' }}
              >
                <Phone size={18} />
                <span>{ceo.phone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ gap: '2rem' }}>
          <div className="agency-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Simple and clear</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              We explain everything in plain words. No confusing terms, no surprises.
            </p>
          </div>

          <div className="agency-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Made for your business</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              Every design is made for your business, not copied from a template.
            </p>
          </div>

          <div className="agency-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Support after launch</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              We stay in touch after your website goes live and help when you need it.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
