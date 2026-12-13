export const servicePages = [
  {
    id: 'web-design',
    slug: 'web-design',
    title: 'Small Business Website Design & Development',
    description: 'Custom web design for small businesses. Get a mobile-friendly website with clear service pages, search-friendly content and a practical enquiry flow.',
    intro: 'Your website should explain your offer, answer customer questions and make the next step easy. Wyklive designs and builds websites around the way customers discover and contact your business.',
    deliverables: [
      ['Website planning', 'Map the pages your customers need, from core services and service areas to pricing information, proof of work and contact details.'],
      ['Responsive UI design', 'A custom visual design with a consistent type and colour system, clear calls to action and layouts that work on phones and desktops.'],
      ['Development and launch', 'Build and test the agreed website, its navigation, contact form, assets and search-friendly page metadata.'],
      ['Handover', 'Review the finished site together and discuss ownership, hosting, future edits and support before delivery.'],
    ],
    preparation: 'Share your current website (if you have one), your services, target customers, visual preferences and any genuine photos or testimonials you can use.',
    questions: [
      ['Can you redesign my existing website?', 'Yes. We review your existing content, important links and enquiry process before agreeing on a redesign.'],
      ['What affects the cost of a website?', 'The number of pages, content, custom functionality, integrations and the amount of work needed to launch. We agree on a scope and quote first.'],
    ],
    guides: ['small-business-website-cost-2026', 'website-mistakes-that-lose-customers'],
  },
  {
    id: 'seo-optimization',
    slug: 'local-seo',
    title: 'Local SEO for Small Businesses',
    description: 'Improve your small business search presence with local SEO, clear service pages, technical checks, useful content and search performance reviews.',
    intro: 'When customers search for a service in your area, make it easy for them and search engines to understand what you do, where you work and how to contact you.',
    deliverables: [
      ['Search and content review', 'Review the services customers look for, existing landing pages and where your pages may overlap or leave questions unanswered.'],
      ['On-page SEO', 'Refine page titles, headings, descriptions and internal links around a clear purpose for each page.'],
      ['Technical SEO', 'Review crawlable content, canonical URLs, sitemap coverage, mobile usability and image performance.'],
      ['Local search and measurement', 'Review genuine service areas and business information, and use authorized Search Console data to assess progress.'],
    ],
    preparation: 'Share your website, real business locations or service areas, priority services and any existing Search Console reports. That helps us identify the most useful starting point.',
    questions: [
      ['Can you guarantee a first-page ranking?', 'Search rankings depend on many factors. We focus on improvements that can be measured through visibility, search clicks, indexed pages and relevant enquiries.'],
      ['Will I need a new website?', 'Sometimes existing pages can be improved. We review your current setup before recommending any larger project.'],
    ],
    guides: ['seo-simple-words-how-google-finds-business', 'how-small-business-website-brings-customers'],
  },
  {
    id: 'branding',
    slug: 'brand-identity',
    title: 'Logo Design & Brand Identity for Small Businesses',
    description: 'Create a consistent small business brand with logo design, colours, typography, social media graphics and a practical visual identity guide.',
    intro: 'Give customers a recognisable identity they can see across your website, signs, social media profiles and business materials. We shape the visual direction around your business and the people you serve.',
    deliverables: [
      ['Brand direction', 'Explore your audience, positioning, visual references and where the identity will be used.'],
      ['Logo design', 'Develop a logo direction with practical versions suited to different sizes and backgrounds.'],
      ['Colour and typography', 'Create a palette and type system that fits your brand and can be used consistently.'],
      ['Brand guide and artwork', 'Provide the agreed logo files, visual guidelines and supporting designs for everyday use.'],
    ],
    preparation: 'Bring your business name, current branding if any, examples of styles you like, and a list of places your brand needs to appear.',
    questions: [
      ['Can you refresh my existing logo?', 'Yes. We discuss what customers recognise today and which parts of the identity need updating.'],
      ['Will I get a brand guide?', 'We can include a practical guide with your logo usage, colours and typography in the agreed scope.'],
    ],
    guides: ['what-makes-small-business-logo-professional', 'how-small-business-website-brings-customers'],
  },
  {
    id: 'digital-marketing',
    slug: 'social-media-marketing',
    title: 'Social Media Marketing & Design for Small Businesses',
    description: 'Plan and design social media content for your small business with consistent visuals, clear offers and posts that guide customers to your website.',
    intro: 'Build a consistent presence on the channels where your customers spend time. Wyklive helps with content planning and design so every post has a purpose, from answering a question to introducing your services.',
    deliverables: [
      ['Profile and audience review', 'Identify who you want to reach, what you offer and how your profiles connect visitors to your business.'],
      ['Content planning', 'Build a realistic mix of educational posts, service introductions, examples of work and customer questions.'],
      ['Social media graphics', 'Design consistent artwork and adaptable layouts for your chosen platforms.'],
      ['Campaign creative', 'Prepare visuals and copy for agreed promotions with a clear action and destination.'],
    ],
    preparation: 'Share your business goals, active social accounts, audience, existing assets and how often you can publish or review content.',
    questions: [
      ['Can you design posts for my existing brand?', 'Yes. We can work with your established logo, colours and typography or discuss a refreshed visual direction.'],
      ['Which platforms should my business use?', 'We consider where your customers are and the content you can sustain. The project scope specifies platforms and deliverables.'],
    ],
    guides: ['social-media-marketing-small-business-weekly-plan', 'what-makes-small-business-logo-professional'],
  },
];

export function servicePath(service) {
  return '/services/' + service.slug;
}
