import React from 'react';
import { Calendar, ArrowRight, Clock, User } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Blog({ onArticleClick }) {
  const articles = siteData.articles || [];

  return (
    <section className="section" id="blog" style={{ paddingTop: '8rem' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Engineering & Growth Intelligence</div>
          <h2>Thought Leadership & Technical Teardowns</h2>
          <p>
            Well-structured, clinical breakdowns on web architecture, core web vitals, UI psychology, and commercial dominance from our executive lab.
          </p>
        </div>

        {/* Blog Articles Grid */}
        <div className="grid-3" style={{ gap: '2rem' }}>
          {articles.map((art) => (
            <div 
              key={art.id} 
              className="agency-card" 
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer', padding: 0, overflow: 'hidden' }}
              onClick={() => onArticleClick && onArticleClick(art)}
            >
              <div>
                {/* Thumbnail Image Banner */}
                {art.thumbnail && (
                  <div style={{ position: 'relative', height: '220px', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
                    <img 
                      src={art.thumbnail} 
                      alt={art.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      className="blog-card-thumb"
                    />
                    <span style={{ 
                      position: 'absolute', top: '1rem', left: '1rem',
                      fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', 
                      background: 'rgba(9, 9, 11, 0.88)', backdropFilter: 'blur(8px)',
                      padding: '0.35rem 0.85rem', borderRadius: '9999px', border: '1px solid var(--primary-border)' 
                    }}>
                      {art.category}
                    </span>
                  </div>
                )}

                {/* Card Content Body */}
                <div style={{ padding: '1.6rem 1.6rem 0 1.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={13} />
                      <span>{art.date}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontWeight: 600 }}>
                      <Clock size={13} />
                      <span>{art.readTime}</span>
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.34rem', marginBottom: '0.85rem', lineHeight: 1.35, color: 'var(--text-main)', fontWeight: 800 }}>
                    {art.title}
                  </h3>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.68, marginBottom: '1.8rem' }}>
                    {art.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div style={{
                padding: '1.2rem 1.6rem',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                borderTop: '1px solid var(--border-color)', background: 'var(--surface-color)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <User size={13} color="var(--primary)" />
                  <span>{art.author || 'Wyklive Team'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>
                  <span>Read Article</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
