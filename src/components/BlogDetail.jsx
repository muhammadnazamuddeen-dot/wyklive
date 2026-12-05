import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, User, Share2, Sparkles, MessageSquare } from 'lucide-react';

export default function BlogDetail({ article, onBack }) {
  // Scroll to top on mount to ensure user starts at the beginning of the article
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article]);

  // SEO: set page title, meta description and canonical URL from the post
  useEffect(() => {
    if (!article) return;
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta ? meta.getAttribute('content') : '';
    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonical ? canonical.getAttribute('href') : '';
    document.title = `${article.title} | Wyklive`;
    if (meta && article.excerpt) meta.setAttribute('content', article.excerpt);
    if (canonical && article.slug) canonical.setAttribute('href', `https://wyklive.dev/blog/${article.slug}`);
    return () => {
      document.title = prevTitle;
      if (meta) meta.setAttribute('content', prevDesc);
      if (canonical) canonical.setAttribute('href', prevCanon);
    };
  }, [article]);

  if (!article) return null;

  return (
    <article className="section" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Back Button Link */}
        <button 
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--primary)',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: 'pointer',
            padding: '0.5rem 0',
            marginBottom: '2.5rem',
            transition: 'transform 0.2s ease, color 0.2s ease'
          }}
          className="back-btn"
        >
          <ArrowLeft size={18} />
          <span>Back to Blog</span>
        </button>

        {/* Article Header */}
        <header style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
            <span style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--primary)',
              background: 'var(--primary-subtle)',
              padding: '0.4rem 1rem',
              borderRadius: 0,
              border: '1px solid var(--primary-border)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {article.category}
            </span>
          </div>

          <h1 style={{ 
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', 
            lineHeight: 1.15, 
            fontWeight: 900, 
            color: 'var(--text-main)',
            marginBottom: '1.8rem',
            letterSpacing: '-0.02em'
          }}>
            {article.title}
          </h1>

          {/* Author & Read Time Info Panel */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            padding: '1.5rem 2rem',
            background: 'var(--surface-color)',
            border: '1px solid var(--border-color)',
            borderRadius: 0,
            marginBottom: '3rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ 
                width: '46px', 
                height: '46px', 
                borderRadius: '50%', 
                background: 'var(--primary)', 
                color: '#ffffff', 
                fontWeight: 800, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.2rem'
              }}>
                {article.author ? article.author.charAt(0) : 'W'}
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {article.author || 'Wyklive Team'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                  Author & Strategist
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={15} color="var(--primary)" />
                <span>{article.date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={15} color="var(--primary)" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Feature Image */}
        {article.thumbnail && (
          <div style={{ 
            width: '100%', 
            maxHeight: '480px', 
            borderRadius: 0, 
            overflow: 'hidden', 
            border: '1px solid var(--border-color)',
            marginBottom: '4rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
          }}>
            <img 
              src={article.thumbnail} 
              alt={article.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        )}

        {/* Article Body Content */}
        <div 
          className="article-body-standalone" 
          style={{
            fontSize: '1.12rem',
            lineHeight: '1.9',
            color: 'var(--text-muted)',
            marginBottom: '4.5rem'
          }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Article Bottom Actions */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          padding: '2.5rem',
          background: 'var(--surface-color)',
          border: '1px solid var(--border-color)',
          borderRadius: 0,
          marginTop: '4rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.4rem', 
                color: 'var(--primary)', 
                fontWeight: 700, 
                fontSize: '0.8rem', 
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem' 
              }}>
                <Sparkles size={14} />
                <span>Get help with this</span>
              </span>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', fontWeight: 800, marginBottom: '0.4rem' }}>
                Want help with this?
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-dim)', margin: 0 }}>
                Get in touch with Muhammad Nazam Ud deen to talk about your business.
              </p>
            </div>
            
            <a 
              href={`https://wa.me/923157188060?text=${encodeURIComponent(`Hi Nazam, I read your article "${article.title}" and would love to consult on a custom project.`)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.9rem 1.8rem', textDecoration: 'none' }}
            >
              <MessageSquare size={18} />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <button 
              onClick={onBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.94rem',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to all articles</span>
            </button>

            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: article.title,
                    text: article.excerpt,
                    url: window.location.href
                  }).catch(console.error);
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Article link copied to clipboard!');
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'transparent',
                border: '1px solid var(--border-color)',
                padding: '0.6rem 1.2rem',
                borderRadius: 0,
                color: 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <Share2 size={15} />
              <span>Share Link</span>
            </button>
          </div>
        </div>

      </div>
    </article>
  );
}
