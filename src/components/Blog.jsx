import React, { useState } from 'react';
import { Calendar, ArrowRight, X, Clock, User, Share2, Sparkles } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = siteData.articles || [];

  return (
    <section className="section" id="blog">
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
              onClick={() => setSelectedArticle(art)}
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

        {/* Interactive Reader Modal Overlay */}
        {selectedArticle && (
          <div className="modal-overlay" onClick={() => setSelectedArticle(null)} style={{ zIndex: 2000 }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '860px', padding: 0, overflow: 'hidden' }}>
              
              {/* Modal Hero Header with Thumbnail */}
              {selectedArticle.thumbnail && (
                <div style={{ position: 'relative', height: '320px', width: '100%' }}>
                  <img 
                    src={selectedArticle.thumbnail} 
                    alt={selectedArticle.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--surface-color) 0%, rgba(9,9,11,0.4) 100%)' }} />
                  
                  <button
                    onClick={() => setSelectedArticle(null)}
                    style={{
                      position: 'absolute', top: '1.5rem', right: '1.5rem',
                      background: 'rgba(9, 9, 11, 0.8)', border: '1px solid var(--border-color)',
                      width: '42px', height: '42px', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#ffffff', cursor: 'pointer', backdropFilter: 'blur(8px)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <X size={22} />
                  </button>

                  <div style={{ position: 'absolute', bottom: '1.5rem', left: '2rem', right: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <span style={{
                      fontSize: '0.85rem', fontWeight: 700, color: '#ffffff',
                      background: 'var(--primary)', padding: '0.4rem 1rem',
                      borderRadius: '9999px'
                    }}>
                      {selectedArticle.category}
                    </span>
                    <div style={{ display: 'flex', gap: '1.2rem', color: '#ffffff', fontSize: '0.88rem', fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={14} /> {selectedArticle.date}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14} /> {selectedArticle.readTime}</span>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ padding: '2.5rem 2.8rem 3.5rem 2.8rem' }}>
                {/* Article Title & Metadata */}
                <h1 style={{ fontSize: '2.3rem', marginBottom: '1rem', lineHeight: 1.25, color: 'var(--text-main)', fontWeight: 800 }}>
                  {selectedArticle.title}
                </h1>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingBottom: '1.8rem', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 800 }}>
                      W
                    </div>
                    <div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-main)' }}>{selectedArticle.author || 'CEO Muhammad Nazam Ud deen'}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--primary)' }}>Wyklive Executive Research</div>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/923157188060?text=${encodeURIComponent(`Hi, I just read your article "${selectedArticle.title}" and would like to discuss a project.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                      background: 'var(--primary-subtle)', color: 'var(--primary)',
                      border: '1px solid var(--primary-border)', padding: '0.6rem 1.2rem',
                      borderRadius: '9999px', fontSize: '0.86rem', fontWeight: 700, textDecoration: 'none'
                    }}
                  >
                    <Share2 size={14} />
                    <span>Discuss on WhatsApp</span>
                  </a>
                </div>

                {/* HTML Article Body */}
                <div 
                  className="article-body"
                  style={{ fontSize: '1.06rem', lineHeight: 1.85, color: 'var(--text-muted)' }}
                  dangerouslySetInnerHTML={{ __html: selectedArticle.content }} 
                />

                {/* Footer Consultation Box inside Reader */}
                <div style={{ marginTop: '4rem', padding: '2.2rem', background: 'var(--surface-color)', borderRadius: '16px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
                  <div style={{ maxWidth: '460px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                      <Sparkles size={14} />
                      <span>Actionable Engineering</span>
                    </div>
                    <h4 style={{ fontSize: '1.35rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>Ready to Apply These Insights to Your Platform?</h4>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', margin: 0 }}>Schedule an architectural consultation with our engineering team today.</p>
                  </div>
                  <button 
                    onClick={() => { setSelectedArticle(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="btn-primary"
                    style={{ padding: '0.85rem 1.8rem', fontSize: '0.96rem' }}
                  >
                    <span>Initiate Project Brief</span>
                    <ArrowRight size={16} />
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
