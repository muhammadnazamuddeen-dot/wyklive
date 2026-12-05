import React from 'react';

const items = [
  {
    title: "Website",
    desc: "A clean website for your business, with your services, photos and contact details.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Logo",
    desc: "A logo and colours that fit your business, so people remember you.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Social Media Designs",
    desc: "Posts and ads for Instagram and Facebook that show what you offer.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "SEO",
    desc: "Help customers find you on Google when they search for what you offer.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  }
];

export default function WhatWeMake() {
  return (
    <section className="section section-cream" id="what-we-make">
      <div className="container">
        <div className="section-header">
          <div className="minimal-badge">What We Make</div>
          <h2>Work made for your business</h2>
          <p>
            We make four things. Pick what you need, or ask us and we will help you choose.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '2rem' }}>
          {items.map((item) => (
            <div key={item.title} className="agency-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: '1.8rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.6rem', color: 'var(--text-main)' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
