import { siteData } from '../data/siteData';
import { servicePages, servicePath } from '../data/servicePages';
export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <a href="/" className="footer-brand">
            Wyklive<span>.</span>
          </a>
          <p>Web design, local SEO, branding and social media services in {siteData.location}.</p>
        </div>
        <nav aria-label="Footer navigation">
          {servicePages.map(service => <a key={service.id} href={servicePath(service)}>{siteData.services.find(item => item.id === service.id).title}</a>)}
          <a href="/commercial-cleaning-websites">Cleaning websites</a>
          <a href="/#how-we-work">Process</a>
          <a href="/#studio">Studio</a>
          <a href="/blog">Journal</a>
          <a href="/tools">Tools</a>
          <a href="/about">About us</a>
          <a href="/contact">Contact us</a>
        </nav>
        <div className="footer-contact">
          <a href={'mailto:' + siteData.email}>{siteData.email}</a>
          <a href={'tel:' + siteData.phone.replaceAll(' ', '')}>
            {siteData.phone}
          </a>
        </div>
      </div>
      <div className="wrap copyright footer-bottom">
        <span>© {new Date().getFullYear()} Wyklive</span>
        <nav aria-label="Privacy and legal">
          <a href="/privacy-policy">Privacy policy</a>
          <a href="/cookie-policy">Cookie policy</a>
        </nav>
      </div>
    </footer>
  );
}
