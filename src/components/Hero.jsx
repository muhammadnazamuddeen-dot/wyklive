import { ArrowDown, ArrowUpRight } from 'lucide-react';
import sculpture from '../assets/studio-fold.webp';

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dash" />
          Independent design studio
        </p>
        <h1>
          Small business.
          <br />
          <em>Big presence.</em>
        </h1>
        <p className="lead">
          Websites, brand identities and marketing for small businesses ready to
          reach their next customer.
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
