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
