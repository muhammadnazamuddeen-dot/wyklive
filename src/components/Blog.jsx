import React, { useState } from 'react';
import { Calendar, ArrowRight, X } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section className="section" id="blog">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Industry Insights</div>
          <h2>Thought Leadership & Engineering Intelligence</h2>
          <p>
            Deep dives into web architecture, organic traffic dominance, and brand positioning from the Wyklive strategy team.
          </p>
        </div>

        {/* Blog Articles Grid */}
        <div className="grid-3" style={{ gap: '2rem' }}>
          {(siteData.articles || siteData.blog || []).map((art) => (
            <div 
              key={art.id} 
              className="agency-card agency-card-top-accent" 
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
              onClick={() => setSelectedArticle(art)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.4rem' }}>
                  <span style={{ 
                    fontSize: '0.78rem', fontWeight: 600, color: 'var(--primary)', 
                    background: 'var(--primary-subtle)', padding: '0.35rem 0.85rem', 
                    borderRadius: '9999px', border: '1px solid var(--primary-border)' 
                  }}>
                    {art.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                    <Calendar size={13} />
                    <span>{art.date}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.85rem', lineHeight: 1.35, color: 'var(--text-main)' }}>
                  {art.title}
                </h3>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  {art.excerpt}
                </p>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                color: 'var(--primary)', fontWeight: 700, fontSize: '0.92rem',
                paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)'
              }}>
                <span>Read Full Analysis</span>
                <ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Reader Modal Overlay */}
        {selectedArticle && (
          <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              
              {/* Modal Header Controls */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span style={{
                  fontSize: '0.82rem', fontWeight: 600, color: 'var(--primary)',
                  background: 'var(--primary-subtle)', padding: '0.35rem 0.9rem',
                  borderRadius: '9999px', border: '1px solid var(--primary-border)'
                }}>
                  {selectedArticle.category}
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  style={{
                    background: 'transparent', border: '1px solid var(--border-color)',
                    width: '38px', height: '38px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-main)', cursor: 'pointer'
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Article Title & Metadata */}
              <h2 style={{ fontSize: '2.2rem', marginBottom: '0.75rem', lineHeight: 1.25 }}>
                {selectedArticle.title}
              </h2>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
                Published on {selectedArticle.date} by <strong style={{ color: 'var(--primary)' }}>Wyklive Research Team</strong>
              </div>

              {/* HTML Article Body */}
              <div 
                className="article-body"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }} 
              />

              {/* Footer Close / Action */}
              <div style={{ marginTop: '3.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Need a custom strategy consultation?</p>
                <button 
                  onClick={() => { setSelectedArticle(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="btn-primary"
                >
                  Consult Our Team
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
