import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteData } from '../data/siteData';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const categories = ['All', 'Web Design', 'SEO', 'Branding', 'Marketing'];

  const filteredProjects = filter === 'All' 
    ? siteData.portfolio 
    : siteData.portfolio.filter(p => p.category === filter);

  const currentSlideIndex = activeSlide % (filteredProjects.length || 1);
  const currentProject = filteredProjects[currentSlideIndex] || filteredProjects[0] || siteData.portfolio[0];

  // Carousel navigation handlers
  const handleNext = () => {
    if (filteredProjects.length <= 1) return;
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length <= 1) return;
    setDirection(-1);
    setActiveSlide((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleDotClick = (index) => {
    setDirection(index > currentSlideIndex ? 1 : -1);
    setActiveSlide(index);
  };

  const handleCategoryChange = (cat) => {
    setFilter(cat);
    setActiveSlide(0);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.96
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.3 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
      }
    })
  };

  return (
    <section className="section" id="portfolio">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={14} color="var(--primary)" />
            <span>Selected Work</span>
          </div>
          <h2>Proven Digital Transformations</h2>
          <p>
            Explore our case studies spanning mission-critical web platforms, dominant search engine ranking overhauls, and premium brand visual identities.
          </p>
        </div>

        {/* =========================================================
            CATEGORY FILTERS (Directly Controls Carousel)
           ========================================================= */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map(cat => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                style={{
                  background: isActive ? 'var(--primary)' : 'var(--surface-color)',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--primary)' : 'var(--border-color)',
                  padding: '0.55rem 1.25rem',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* =========================================================
            INTERACTIVE FRAMER MOTION PROJECT CAROUSEL ONLY
           ========================================================= */}
        <div className="carousel-wrapper" style={{ width: '100%' }}>
          
          {/* Top Bar: Title + Arrows */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block' }}>
                {filter === 'All' ? 'All Featured Case Studies' : `${filter} Case Studies`}
              </span>
              <h3 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.65rem)', color: 'var(--text-main)', margin: 0 }}>
                Interactive Project Showcase
              </h3>
            </div>

            {/* Navigation Controls */}
            {filteredProjects.length > 1 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'var(--surface-color)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-main)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease'
                  }}
                  className="carousel-nav-btn"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'var(--surface-color)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-main)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease'
                  }}
                  className="carousel-nav-btn"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Carousel Slide Area with AnimatePresence */}
          <div className="carousel-container-box" style={{ position: 'relative', minHeight: '360px', overflow: 'hidden', borderRadius: '24px', border: '1px solid var(--primary-border)', background: 'var(--surface-color)', padding: '2.2rem' }}>
            {filteredProjects.length > 0 ? (
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${filter}-${currentSlideIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="carousel-slide-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2.5rem',
                    alignItems: 'center'
                  }}
                >
                  {/* Slide Left: Image Showcase */}
                  <div style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    aspectRatio: '16/10',
                    background: 'var(--bg-color)',
                    border: '1px solid var(--border-color)'
                  }}>
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      background: 'rgba(9, 9, 11, 0.9)',
                      backdropFilter: 'blur(8px)',
                      padding: '0.4rem 1rem',
                      borderRadius: '9999px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      border: '1px solid var(--primary-border)'
                    }}>
                      {currentProject.category}
                    </div>
                  </div>

                  {/* Slide Right: Details & Architecture */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Client Partner: {currentProject.client}
                      </span>
                      <h4 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)', color: 'var(--text-main)', margin: '0.5rem 0 1rem 0', lineHeight: 1.25, fontWeight: 800 }}>
                        {currentProject.title}
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.7, margin: 0 }}>
                        {currentProject.desc}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1.2rem', borderTop: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.96rem', cursor: 'pointer' }}>
                        <span>View Full Case Study</span>
                        <ArrowUpRight size={18} />
                      </div>

                      <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginLeft: 'auto' }}>
                        Project {currentSlideIndex + 1} of {filteredProjects.length}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No projects found in this category.
              </div>
            )}
          </div>

          {/* Carousel Dot Indicators */}
          {filteredProjects.length > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.6rem', marginTop: '1.8rem' }}>
              {filteredProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  aria-label={`Go to project ${index + 1}`}
                  style={{
                    width: currentSlideIndex === index ? '32px' : '10px',
                    height: '10px',
                    borderRadius: '9999px',
                    background: currentSlideIndex === index ? 'var(--primary)' : 'var(--border-color)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              ))}
            </div>
          )}
        </div>

      </div>

      <style>{`
        .carousel-nav-btn:hover {
          border-color: var(--primary) !important;
          background-color: var(--primary-subtle) !important;
          color: var(--primary) !important;
        }
        @media (max-width: 768px) {
          .carousel-container-box {
            padding: 1.25rem !important;
            border-radius: 18px !important;
            min-height: auto !important;
          }
          .carousel-slide-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
