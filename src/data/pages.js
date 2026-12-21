import { tools } from './tools';
import { servicePages, servicePath } from './servicePages';

export const pages = {
  ...Object.fromEntries(servicePages.map(service => [servicePath(service), [service.title + ' | Wyklive', service.description]])),
  '/': [
    'Small Business Web Design & SEO | Wyklive',
    'Wyklive is a web design and digital marketing studio offering custom business websites, SEO, brand identity and social media design for clients worldwide.',
  ],
  '/services': [
    'Web Design & Digital Marketing Services | Wyklive',
    'Explore Wyklive’s website development, local SEO, brand identity and social media design services. Discuss your goals and receive a project quote.',
  ],
  '/commercial-cleaning-websites': [
    'Commercial Cleaning Website Design | Wyklive',
    'Website design for commercial cleaning and janitorial companies. Explore service pages, local search foundations and a free mobile website checklist.',
  ],
  '/tool': ['Tool | CipherLab by Wyklive', 'Explore ten ciphers with interactive encryption, decryption and printable step-by-step calculations.'],
  '/tools': ['Free Online Tools, Planners & Calculators | Wyklive', 'Plan groceries, split group expenses and explore free online tools for study, programming, business, writing, design and home projects.'],
  ...Object.fromEntries(tools.map(t => ['/tools/' + t.slug, [(t.slug === 'cipherlab' ? 'CipherLab: Classical Cipher Solver' : t.slug === 'codemotion' ? 'CodeMotion Lab: Interactive DSA & Programming Visualizer' : t.name) + ' | Wyklive', t.description]])),
  '/blog': [
    'Everyday Life, Career & Business Guides | Wyklive',
    'Explore practical articles on studying, careers, everyday productivity, technology, home life and small business.',
  ],
  '/about': [
    'About Wyklive | Our Studio, Journal & Free Tools',
    'Meet the founder of Wyklive, learn about our web design and marketing studio, and explore our editorial guides and interactive tools.',
  ],
  '/privacy-policy': [
    'Privacy Policy | Wyklive',
    'Understand how Wyklive processes contact enquiries, browser tool data, hosting information and advertising data, and how to exercise your privacy choices.',
  ],
  '/cookie-policy': [
    'Cookie Policy | Wyklive',
    'Learn how Wyklive and its advertising partners use cookies, browser storage and similar technologies, and how to manage your preferences.',
  ],
  '/contact': [
    'Contact Wyklive | Get a Web Design or Marketing Quote',
    'Request a project quote for web design, SEO, branding or marketing. Contact Wyklive by form, email or WhatsApp.',
  ],
};
