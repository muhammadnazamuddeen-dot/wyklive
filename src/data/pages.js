import { tools } from './tools';
import { servicePages, servicePath } from './servicePages';

export const pages = {
  ...Object.fromEntries(servicePages.map(service => [servicePath(service), [service.title + ' | Wyklive', service.description]])),
  '/': [
    'Small Business Web Design, SEO & Branding | Wyklive',
    'Wyklive is an independent digital agency in Gujrat, Pakistan. Get custom websites, local SEO, logo design and social media marketing for your small business.',
  ],
  '/services': [
    'Web Design, SEO, Branding & Social Media Services | Wyklive',
    'Explore Wyklive’s website development, local SEO, brand identity and social media design services. Discuss your goals and receive a project quote.',
  ],
  '/commercial-cleaning-websites': [
    'Commercial Cleaning Website Design | Wyklive',
    'Website design for commercial cleaning and janitorial companies. Explore service pages, local search foundations and a free mobile website checklist.',
  ],
  '/tool': ['Tool | CipherLab by Wyklive', 'Explore ten ciphers with interactive encryption, decryption and printable step-by-step calculations.'],
  '/tools': ['Free Online Tools | Wyklive', 'Use free online calculators and utilities for study, business, marketing, writing, development, design, home improvement, planning and data analysis.'],
  ...Object.fromEntries(tools.map(t => ['/tools/' + t.slug, [t.name + ' | Wyklive', t.description]])),
  '/blog': [
    'Small Business Web Design & Marketing Guides | Wyklive',
    'Practical guides for small businesses on website design, customer enquiries, branding, social media and local SEO.',
  ],
  '/contact': [
    'Contact Wyklive | Request a Website or Marketing Quote',
    'Request a project quote for web design, SEO, branding or marketing. Contact Wyklive in Gujrat, Pakistan, by form, email or WhatsApp.',
  ],
};
