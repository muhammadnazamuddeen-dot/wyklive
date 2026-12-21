import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Contact from './Contact';
import { siteData } from '../data/siteData';

export default function ProjectInquiry({ standalone }) {
  const container = useRef(null);
  useEffect(() => {
    if (!standalone) return;
    const id = new URLSearchParams(window.location.search).get('service');
    const service = siteData.services.find((item) => item.id === id);
    const select = container.current?.querySelector('select[name="service"]');
    if (service && select && select.value !== service.title) {
      select.value = service.title;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }, [standalone]);

  if (!standalone)
    return (
      <section className="contact-band" id="contact">
        <div className="wrap">
          <h2>
            Have a project <em>in mind?</em>
          </h2>
          <a className="button dark" href="/contact">
            Tell us about it <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    );

  return (
    <div className="inquiry section" ref={container}>
      <div className="wrap">
        <p className="eyebrow">
          <span className="dash" />
          Contact the studio
        </p>
        <h1>
          Contact <em>Wyklive.</em>
        </h1>
        <p className="lead">
          Tell us about your business and what you need. Nazam will get back to
          you to discuss scope, timing and price. For journal corrections, tool support,
          advertising or privacy enquiries, email <a className="text-link" href={'mailto:' + siteData.email}>{siteData.email}</a>.
        </p>
        <Contact />
      </div>
    </div>
  );
}
