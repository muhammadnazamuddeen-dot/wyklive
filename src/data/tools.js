import { utilityTools } from './utilityTools';

// Each entry creates a directory listing, metadata, sitemap entry and /tools/:slug page.
export const tools = [
  {
    slug: 'cipherlab',
    category: 'Study',
    name: 'CipherLab',
    description:
      'Encrypt and decrypt a message with ten classical ciphers. Follow the calculations one letter at a time.',
  },
  ...utilityTools,
];
