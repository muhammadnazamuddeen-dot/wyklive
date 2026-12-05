import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Faq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="section section-cream" id="faq">
      <div className="container">
        <div className="section-header">
          <div className="minimal-badge">Questions</div>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know before you start with us.</p>
        </div>

        <div style={{ maxWidth: '840px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(siteData.faqs || []).map((faq, fIdx) => {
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
