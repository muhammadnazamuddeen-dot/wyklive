import { siteData } from '../data/siteData';
export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <a href="/" className="footer-brand">
            Wyklive<span>.</span>
          </a>
          <p>Independent design studio in {siteData.location}.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="/services">Services</a>
          <a href="/#what-we-make">What we make</a>
          <a href="/#how-we-work">Process</a>
          <a href="/#studio">Studio</a>
          <a href="/blog">Journal</a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="footer-contact">
          <a href={'mailto:' + siteData.email}>{siteData.email}</a>
          <a href={'tel:' + siteData.phone.replaceAll(' ', '')}>
            {siteData.phone}
          </a>
        </div>
      </div>
      <div className="wrap copyright">© {new Date().getFullYear()} Wyklive</div>
    </footer>
  );
}
