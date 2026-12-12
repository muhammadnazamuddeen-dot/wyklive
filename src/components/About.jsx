import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function About() {
  const { ceo, location } = siteData;
  return (
    <section className="studio section" id="studio">
      <div className="wrap studio-grid">
        <figure>
          <img
            src={ceo.image}
            alt={ceo.name + ', founder of Wyklive'}
            width="480"
            height="530"
            loading="lazy"
          />
          <figcaption>{ceo.name} · Founder</figcaption>
        </figure>
        <div>
          <p className="eyebrow">
            <span className="dash" />
            The studio · {location}
          </p>
          <h2>
            Work directly with
            <br />
            <em>the designer.</em>
          </h2>
          <p className="lead">{ceo.bio}</p>
          <a href={'mailto:' + ceo.email} className="text-link">
            Email Nazam <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
