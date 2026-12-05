import React from 'react';

const steps = [
  {
    num: "1",
    title: "Free call",
    desc: "Tell us about your business and what you need. We listen first, and we answer your questions."
  },
  {
    num: "2",
    title: "Design first draft",
    desc: "We design a first version and show it to you. You tell us what to change, and we change it."
  },
  {
    num: "3",
    title: "Final delivery and support",
    desc: "We finish the work, publish it, and help you after it goes live."
  }
];

export default function HowWeWork() {
  return (
    <section className="section section-white" id="how-we-work">
      <div className="container">
        <div className="section-header">
          <div className="minimal-badge">How We Work</div>
          <h2>Three simple steps</h2>
          <p>
            No confusing process. You always know what happens next.
          </p>
        </div>

        <div className="grid-3" style={{ gap: '2rem' }}>
          {steps.map((step) => (
            <div key={step.num} className="agency-card agency-card-top-accent">
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
