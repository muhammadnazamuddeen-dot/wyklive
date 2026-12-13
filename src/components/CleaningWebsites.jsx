import { useState } from 'react';
import { ArrowUpRight, Check, ClipboardList, MapPin, Smartphone, Monitor } from 'lucide-react';

const checks = [
  'Your homepage says what you clean and where you work.',
  'Visitors can find a quote button without scrolling on a phone.',
  'You explain the commercial cleaning services you actually provide.',
  'Your quote form asks for a location, facility type and preferred schedule.',
  'Customers can see your real team, work, credentials or references.',
  'Your phone number is clickable and your form sends an email.',
];

const components = [
  { icon: Monitor, title: 'Service pages', description: 'Show what is included in office cleaning, janitorial contracts and other services you offer. Help facility managers decide if you can cover their requirements.' },
  { icon: MapPin, title: 'Local search foundations', description: 'Build clear pages for your genuine service area with unique titles, crawlable content and a sitemap.' },
  { icon: Smartphone, title: 'Mobile-first design', description: 'Make the phone number, service information and quote request easy to use from a phone.' },
  { icon: ClipboardList, title: 'Quote enquiries', description: 'Design a short, practical enquiry form around your estimating process and test delivery before launch.' },
];

export default function CleaningWebsites() {
  const [completed, setCompleted] = useState([]);
  const remaining = checks.length - completed.length;
  function toggle(index) {
    setCompleted(previous => previous.includes(index) ? previous.filter(item => item !== index) : [...previous, index]);
  }

  return (
    <>
      <section className="section cleaning-hero">
        <div className="wrap cleaning-split">
          <div>
            <p className="eyebrow"><span className="dash" />Web design for cleaning companies</p>
            <h1>Commercial cleaning websites <em>built for enquiries.</em></h1>
            <p className="lead">Wyklive designs and develops websites for office cleaning, janitorial and commercial cleaning businesses. Help facility managers understand your services, find your contact details and request a walkthrough.</p>
            <div className="actions">
              <a className="button accent" href="/contact?service=web-design">Discuss your website <ArrowUpRight size={18} /></a>
              <a className="text-link" href="#website-checklist">Check your current site</a>
            </div>
          </div>
          <figure className="cleaning-concept">
            <div className="cleaning-browser">
              <div className="cleaning-browser-top"><span /><span /><span /></div>
              <img src="/journal/photo-1499951360447-b19be8fe80f5.webp" width="1200" height="600" alt="Office desk with computer and workspace" />
              <div className="cleaning-preview-copy">
                <small>Office &amp; commercial cleaning</small>
                <h2>Make every workday a clean one.</h2>
                <span className="cleaning-preview-cta">Request a walkthrough <ArrowUpRight size={15} /></span>
              </div>
            </div>
            <figcaption>Example website layout for a fictional cleaning business.</figcaption>
          </figure>
        </div>
      </section>
      <section className="section services">
        <div className="wrap">
          <div className="section-head"><h2>What your website needs<span className="dot">.</span></h2></div>
          <div className="service-grid">
            {components.map(({ icon: Icon, title, description }) => (
              <article className="service" key={title}>
                <Icon size={26} /><div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="website-checklist">
        <div className="wrap cleaning-split">
          <div>
            <p className="eyebrow"><span className="dash" />Free website checklist</p>
            <h2>Can customers request a quote?</h2>
            <p className="lead">Open your website on a phone and check each item you can confirm. Use the remaining items as a brief for your next redesign.</p>
          </div>
          <div className="cleaning-checklist">
            <div className="cleaning-score" role="status">{completed.length} of {checks.length} checks complete</div>
            <progress value={completed.length} max={checks.length} aria-label="Website checks complete" />
            {checks.map((check, index) => (
              <label key={check}><input type="checkbox" checked={completed.includes(index)} onChange={() => toggle(index)} /><span>{check}</span></label>
            ))}
            <p>{remaining ? remaining + (remaining === 1 ? ' item to review.' : ' items to review.') : 'All checks complete. Test a real enquiry from start to finish.'}</p>
            <a className="text-link" href="/contact?service=web-design">Get in touch about your site <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
      <section className="section services">
        <div className="wrap cleaning-split">
          <div>
            <h2>How we build your website<span className="dot">.</span></h2>
            <ul className="cleaning-process">
              <li><Check size={18} /><span>Discuss your customers, cleaning services and area served.</span></li>
              <li><Check size={18} /><span>Agree on pages, design, scope and price before development.</span></li>
              <li><Check size={18} /><span>Build the site and test mobile navigation and the quote form.</span></li>
              <li><Check size={18} /><span>Launch and discuss updates and ongoing support.</span></li>
            </ul>
          </div>
          <div>
            <h2>Useful reading</h2>
            <ul className="cleaning-guides">
              <li><a href="/blog/commercial-cleaning-quote-form">What to ask on a commercial cleaning quote form <ArrowUpRight size={18} /></a></li>
              <li><a href="/blog/website-mistakes-that-lose-customers">Website mistakes that lose customers <ArrowUpRight size={18} /></a></li>
              <li><a href="/blog/seo-simple-words-how-google-finds-business">How Google finds your business <ArrowUpRight size={18} /></a></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap cleaning-split">
          <h2>Common questions</h2>
          <div className="faq-list">
            <details><summary>Can you redesign an existing cleaning website?</summary><p>Yes. Share your current URL and the changes you need. We can review the existing pages and agree which content and links should carry over.</p></details>
            <details><summary>How much will a commercial cleaning website cost?</summary><p>It depends on the number of pages, content and features. Request a project discussion for a scoped quote before work begins.</p></details>
            <details><summary>Can you work with cleaning companies outside Pakistan?</summary><p>Yes. Wyklive works remotely with businesses in the US, UK and UAE, as well as Pakistan.</p></details>
            <details><summary>Will the website get me new clients?</summary><p>We build around a clear enquiry path and search-friendly content. Results also depend on your market, offer, visibility and how you follow up with prospects.</p></details>
          </div>
        </div>
      </section>
    </>
  );
}
