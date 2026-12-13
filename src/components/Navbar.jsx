import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const links = [
  ['/services', 'Services'],
  ['/#what-we-make', 'What we make'],
  ['/#studio', 'Studio'],
  ['/blog', 'Journal'],
  ['/tools', 'Tools'],
];
export default function Navbar({ path }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return (
    <header
      className="masthead"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap nav-inner">
        <a href="/" className="wordmark" aria-label="Wyklive home">
          <img src={logo} width="34" height="34" alt="" />
          Wyklive<span>.</span>
        </a>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={open ? 'nav-links is-open' : 'nav-links'}
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={
                path === href || (href === '/tools' && (path === '/tool' || path.startsWith('/tools/'))) || (href === '/blog' && path.startsWith('/blog/')) || (href === '/services' && (path.startsWith('/services/') || path === '/commercial-cleaning-websites'))
                  ? 'page'
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="mobile-contact" href="/contact">
            Start a project <ArrowUpRight size={16} />
          </a>
        </nav>
        <a className="button dark nav-cta" href="/contact">
          Start a project <ArrowUpRight size={16} />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
