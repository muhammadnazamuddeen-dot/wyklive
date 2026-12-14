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
  {
    slug: 'codemotion',
    category: 'Study',
    name: 'CodeMotion Lab',
    description:
      'Learn DSA, object-oriented programming and core coding concepts with 63 interactive 2D and 3D simulations, 243 hands-on operations, custom inputs, execution traces and C++, Python and JavaScript reference code.',
  },
  ...utilityTools,
];
