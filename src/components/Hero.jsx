import { ArrowDown, ArrowUpRight } from 'lucide-react';
import sculpture from '../assets/studio-fold.webp';

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dash" />
          Web design · SEO · Branding
        </p>
        <h1>
          Websites that help
          <br />
          <em>businesses grow.</em>
        </h1>
        <p className="lead">
          Wyklive is a digital design agency serving clients worldwide. We create websites, brand identities and search-friendly content for small businesses, with a clear path from discovery to enquiry.
        </p>
        <div className="actions">
          <a className="button accent" href="/contact">
            Start a project <ArrowUpRight size={18} />
          </a>
          <a className="text-link" href="#what-we-make">
            Explore our work <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <figure className="hero-art">
        <img
          src={sculpture}
          alt="A sculptural orange W folded from a single ribbon in the studio’s brand colours"
          width="1400"
          height="1050"
          fetchPriority="high"
        />
      </figure>
    </section>
  );
}
