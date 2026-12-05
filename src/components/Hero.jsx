import React from 'react';

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80';

const miniServices = [
  { title: 'Web Design', desc: 'Custom websites built for conversion' },
  { title: 'Web Development', desc: 'Modern, fast, responsive builds' },
  { title: 'Brand Identity', desc: 'Logos, visuals, and brand systems' },
  { title: 'SEO & Growth', desc: 'Visibility that brings qualified leads' },
];

export default function Hero({ setActiveTab }) {
  return (
    <section className="editorial-hero">
      <div className="editorial-hero-left hero-left-content">
        <h1 className="editorial-hero-heading">
          We build websites that bring you customers.
        </h1>

        <div className="editorial-rule" />

        <p className="editorial-hero-sub">
          Strategy. Design. Development. Delivered with precision and care.
        </p>

        <div className="editorial-mini-services">
          {miniServices.map((s) => (
            <div key={s.title} className="editorial-mini-service">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setActiveTab('contact')}
          className="btn-primary editorial-hero-btn"
        >
          <span>Let&rsquo;s Talk</span>
        </button>
      </div>

      <div className="editorial-hero-right">
        <img
          src={HERO_PHOTO}
          alt="A designer working on a website on a laptop"
          className="editorial-hero-photo"
        />
      </div>

      <style>{`
        .editorial-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc(100vh - 84px);
          background: var(--cream-accent);
        }
        .editorial-hero-left {
          background: var(--cream-accent);
          padding: 4.5rem 4rem 4rem 4.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .editorial-hero-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 600;
          font-size: clamp(2.6rem, 4.6vw, 4.1rem);
          line-height: 1.12;
          color: var(--text-main);
          margin-bottom: 1.6rem;
        }
        .editorial-rule {
          width: 64px;
          height: 2px;
          background: var(--primary);
          margin-bottom: 1.6rem;
        }
        .editorial-hero-sub {
          font-size: clamp(1.05rem, 1.5vw, 1.25rem);
          color: var(--text-main);
          line-height: 1.6;
          margin-bottom: 3rem;
          max-width: 480px;
        }
        .editorial-mini-services {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
          margin-bottom: 3rem;
        }
        .editorial-mini-service {
          border-top: 2px solid var(--primary);
          padding-top: 0.9rem;
        }
        .editorial-mini-service h3 {
          font-size: 0.95rem;
          margin-bottom: 0.4rem;
        }
        .editorial-mini-service p {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.55;
        }
        .editorial-hero-btn {
          align-self: flex-start;
          border-radius: 4px;
          padding: 1rem 2.6rem;
          font-size: 1rem;
        }
        .editorial-hero-right {
          border-left: 2px solid var(--primary);
          min-height: 100%;
        }
        .editorial-hero-photo {
          width: 100%;
          height: 100%;
          min-height: 560px;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 992px) {
          .editorial-hero {
            grid-template-columns: 1fr;
            min-height: 0;
          }
          .editorial-hero-left {
            padding: 3.5rem 1.5rem;
          }
          .editorial-mini-services {
            grid-template-columns: repeat(2, 1fr);
          }
          .editorial-hero-right {
            border-left: none;
            border-top: 2px solid var(--primary);
          }
          .editorial-hero-photo {
            min-height: 0;
            height: 340px;
          }
        }
      `}</style>
    </section>
  );
}
