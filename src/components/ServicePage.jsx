import { ArrowUpRight, Check } from 'lucide-react';
import { siteData } from '../data/siteData';
import { servicePages, servicePath } from '../data/servicePages';

export default function ServicePage({ service }) {
  const articles = service.guides.map(slug => siteData.articles.find(article => article.slug === slug)).filter(Boolean);
  const contactUrl = '/contact?service=' + service.id;
  return (
    <>
      <section className="section">
        <div className="wrap">
          <a href="/services" className="text-link">All services</a>
          <div className="section-head service-page-heading">
            <div>
              <p className="eyebrow"><span className="dash" />Wyklive · Gujrat, Pakistan</p>
              <h1>{service.title}<span className="dot">.</span></h1>
              <p className="lead">{service.intro}</p>
              <a href={contactUrl} className="button accent">Discuss your project <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>
      <section className="section services">
        <div className="wrap">
          <div className="section-head"><h2>What we can deliver<span className="dot">.</span></h2></div>
          <div className="service-grid">
            {service.deliverables.map(([title, description]) => (
              <article key={title} className="service">
                <Check size={24} /><div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap cleaning-split">
          <div><h2>Before we start</h2><p className="lead">{service.preparation}</p><a className="text-link" href={contactUrl}>Tell us what you need <ArrowUpRight size={16} /></a></div>
          <div className="faq-list">
            <h2>Questions</h2>
            {service.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>
      <section className="section services">
        <div className="wrap cleaning-split">
          <div>
            <h2>Useful guides</h2>
            <ul className="cleaning-guides">
              {articles.map(article => <li key={article.slug}><a href={'/blog/' + article.slug}>{article.title}<ArrowUpRight size={18} /></a></li>)}
              {service.id === 'web-design' && <li><a href="/commercial-cleaning-websites">Website design for commercial cleaning companies <ArrowUpRight size={18} /></a></li>}
            </ul>
          </div>
          <div>
            <h2>Explore more services</h2>
            <ul className="cleaning-guides">
              {servicePages.filter(item => item.id !== service.id).map(item => <li key={item.id}><a href={servicePath(item)}>{item.title}<ArrowUpRight size={18} /></a></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
