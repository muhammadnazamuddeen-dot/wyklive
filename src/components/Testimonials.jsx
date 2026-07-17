import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Testimonials() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="section" id="testimonials">
      <div className="container">
        
        {/* Minimal Stats Strip */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
          gap: '1.5rem',
          marginBottom: '6rem' 
        }}>
          {(siteData.stats || []).map((st, idx) => (
            <div key={st.id || idx} className="agency-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.35rem', letterSpacing: '-0.04em' }}>
                {st.number || st.value}
              </div>
              <div style={{ fontSize: '0.96rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {st.label}
              </div>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Verified Impact</div>
          <h2>Trusted by Ambitious Brands</h2>
          <p>
            See what founders, CEOs, and marketing executives say about partnering with Wyklive.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid-3" style={{ gap: '2rem', marginBottom: '6.5rem' }}>
          {(siteData.testimonials || []).map((t) => (
            <div key={t.id} className="agency-card agency-card-top-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '1.5rem', color: '#fbbf24' }}>
                  {[...Array(t.rating || 5)].map((_, rIdx) => (
                    <Star key={rIdx} size={17} fill="#fbbf24" />
                  ))}
                </div>

                <p style={{ fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: 1.75, marginBottom: '2rem', fontWeight: 400 }}>
                  "{t.quote || t.content}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary)', fontWeight: 700, fontSize: '1.1rem'
                }}>
                  {t.name ? t.name.charAt(0) : 'W'}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--text-main)' }}>{t.name}</h4>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section Header */}
        <div className="section-header" style={{ marginBottom: '3.5rem' }}>
          <div className="minimal-badge">Clarity & Transparency</div>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about our workflow, deliverables, and partnership terms.</p>
        </div>

        {/* FAQ Accordion */}
        <div style={{ maxWidth: '840px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(siteData.faqs || siteData.faq || []).map((faq, fIdx) => {
            const isOpen = openFaq === fIdx;
            return (
              <div 
                key={fIdx} 
                className="agency-card"
                style={{ padding: '1.6rem 2.2rem', cursor: 'pointer', borderColor: isOpen ? 'var(--primary)' : 'var(--border-color)', transition: 'border-color 0.15s ease' }}
                onClick={() => setOpenFaq(isOpen ? null : fIdx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <h4 style={{ fontSize: '1.18rem', fontWeight: 600, color: isOpen ? 'var(--primary)' : 'var(--text-main)' }}>{faq.question}</h4>
                  <div style={{ color: isOpen ? 'var(--primary)' : 'var(--text-muted)' }}>
                    {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                  </div>
                </div>

                {isOpen && (
                  <p style={{ marginTop: '1.2rem', color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, paddingTop: '1.2rem', borderTop: '1px solid var(--border-color)' }}>
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
