import {
  ArrowUpRight,
  Monitor,
  PenTool,
  Search,
  Megaphone,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { servicePages, servicePath } from '../data/servicePages';

const icons = {
  'web-design': Monitor,
  'digital-marketing': Megaphone,
  'seo-optimization': Search,
  branding: PenTool,
};
export default function Services({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section
      className={'section services' + (standalone ? ' standalone' : '')}
      id="services"
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dash" />
              Services
            </p>
            <Heading>
              Web design &amp; digital marketing<span className="dot">.</span>
            </Heading>
          </div>
          {!standalone && (
            <a className="text-link" href="/services">
              All services <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <div className="service-grid">
          {siteData.services.map((service) => {
            const Icon = icons[service.id];
            const page = servicePages.find(item => item.id === service.id);
            return (
              <article key={service.id} className="service">
                <Icon size={28} strokeWidth={1.5} />
                <div>
                  <h3>
                    <a href={servicePath(page)}>
                      {service.title}
                      <ArrowUpRight size={19} />
                    </a>
                  </h3>
                  <p>{service.desc}</p>
                  {standalone && (
                    <ul className="features">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <div className="industry-link">
          <h3>Websites for commercial cleaning companies</h3>
          <p>See how we design around service areas, walkthrough requests and mobile enquiries.</p>
          <a className="text-link" href="/commercial-cleaning-websites">Explore cleaning website design <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
