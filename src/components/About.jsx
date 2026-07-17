import React from 'react';
import { Mail, Phone, MapPin, Award, Shield, Sparkles, Globe } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function About({ setActiveTab }) {
  const { ceo } = siteData;

  return (
    <section className="section" id="about">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Executive Leadership</div>
          <h2>Driven by Digital Excellence</h2>
          <p>
            Wyklive is an elite digital engineering and creative agency founded and headquartered in Gujrat, Pakistan.
          </p>
        </div>

        {/* Editorial Founder & CEO Spotlight Card */}
        <div className="agency-card agency-card-top-accent ceo-spotlight-card">
          {/* CEO Editorial Frame */}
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

            {/* Gujrat Badge on Photo */}
            <div className="ceo-location-badge">
              <MapPin size={14} color="var(--primary)" />
              <span>Gujrat, Pakistan</span>
            </div>
          </div>

          {/* CEO Bio & Actions */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
              <Sparkles size={16} />
              <span>Visionary Architecture & Strategy</span>
            </div>

            <h3 style={{ fontSize: '2.1rem', marginBottom: '1.25rem', lineHeight: 1.25, color: 'var(--text-main)' }}>
              Engineering the Next Era of Digital Dominance.
            </h3>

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

            {/* Direct Contact Buttons */}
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

        {/* Agency Standards Grid */}
        <div className="grid-3" style={{ gap: '2rem' }}>
          <div className="agency-card">
            <div style={{ 
              width: '48px', height: '48px', borderRadius: '10px', 
              background: 'var(--primary-subtle)', color: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
              border: '1px solid var(--primary-border)'
            }}>
              <Award size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Elite Standards</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              Every web application, brand guideline, and SEO campaign undergoes rigorous quality engineering under executive direction.
            </p>
          </div>

          <div className="agency-card">
            <div style={{ 
              width: '48px', height: '48px', borderRadius: '10px', 
              background: 'var(--primary-subtle)', color: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
              border: '1px solid var(--primary-border)'
            }}>
              <Globe size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Local HQ, Global Reach</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              Headquartered in Gujrat, Pakistan, we partner with top-tier brands across Europe, North America, and Asia with 24/7 reliability.
            </p>
          </div>

          <div className="agency-card">
            <div style={{ 
              width: '48px', height: '48px', borderRadius: '10px', 
              background: 'var(--primary-subtle)', color: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
              border: '1px solid var(--primary-border)'
            }}>
              <Shield size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Result-Driven ROI</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              We don't rely on guesswork. We measure success by concrete organic traffic gains, conversion spikes, and revenue growth.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
