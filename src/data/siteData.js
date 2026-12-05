import ceoImage from '../assets/ceo-profile.jpeg';

export const siteData = {
  agencyName: "Wyklive",
  tagline: "Web design, logo and marketing for small businesses",
  location: "Gujrat, Pakistan",
  email: "nizam@wyklive.dev",
  phone: "+92 315 7188060",
  whatsappUrl: "https://wa.me/923157188060",

  ceo: {
    name: "Muhammad Nazam Ud deen",
    role: "Founder & CEO of Wyklive",
    image: ceoImage,
    bio: "Muhammad Nazam Ud deen started Wyklive in Gujrat, Pakistan. He designs websites, logos and marketing for small businesses, and works directly with every client from the first call to the final launch.",
    email: "nizam@wyklive.dev",
    phone: "+92 315 7188060",
    quote: "We build websites that help small businesses grow."
  },

  mission: {
    title: "We build websites that bring you customers.",
    description: "Website design, logo and social media marketing for small businesses in the US, UK and UAE."
  },

  services: [
    {
      id: "web-design",
      title: "Web Design & Development",
      desc: "A fast, mobile-friendly website that is easy to use and helps visitors contact you.",
      iconName: "Palette",
      features: ["Custom design", "Mobile-friendly", "Fast to load", "Easy to contact you"]
    },
    {
      id: "digital-marketing",
      title: "Social Media Marketing",
      desc: "Simple, clear posts and ads that show what your business offers and bring people to you.",
      iconName: "TrendingUp",
      features: ["Post designs", "Page setup", "Ad designs", "Regular posts"]
    },
    {
      id: "seo-optimization",
      title: "SEO",
      desc: "Help customers find your business on Google when they search for what you offer.",
      iconName: "Search",
      features: ["Google setup", "Page titles and keywords", "Fast pages", "Local search"]
    },
    {
      id: "branding",
      title: "Graphic Design & Brand Identity",
      desc: "A logo and a clear look for your business, so people remember you.",
      iconName: "Sparkles",
      features: ["Logo design", "Colours and fonts", "Social media designs", "Simple brand guide"]
    }
  ],

  faqs: [
    {
      question: "Where is Wyklive based?",
      answer: "We are based in Gujrat, Pakistan, and we work with clients in the US, UK, Europe and UAE."
    },
    {
      question: "Who will work on my project?",
      answer: "Muhammad Nazam Ud deen, the founder of Wyklive, works directly with you from the first call to the final launch."
    },
    {
      question: "How can I start a project?",
      answer: "Send us a message using the form on this page, email nizam@wyklive.dev, or chat with us on WhatsApp at +92 315 7188060. We will reply with a clear plan and price."
    },
    {
      question: "What makes Wyklive different?",
      answer: "We keep it simple. You tell us what your business needs, we design it for your business, and we explain the price before we start. No confusing words, no copied templates."
    },
    {
      question: "Do you help after the website goes live?",
      answer: "Yes. We help with small changes, updates and fixes after launch, and we are here when you need us."
    }
  ],

  articles: [
    {
      id: 1,
      slug: "nextjs-15-react-19-enterprise-standard",
      title: "Why a Fast, Modern Website Matters for Your Business",
      excerpt: "A slow website loses customers. Here is what makes a modern website fast, and why it matters for a small business.",
      category: "Website",
      date: "July 12, 2026",
      readTime: "4 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      iconName: "Cpu",
      content: `
        <p>Most people visit a website on their phone. If it is slow, they leave and try another business. A modern website loads fast, looks clear, and makes it easy to contact you.</p>
        <h2>1. Speed comes first</h2>
        <p>A fast website keeps people on the page. Keep images small, keep the design simple, and do not add things you do not need.</p>
        <h2>2. Make it easy on a phone</h2>
        <p>Buttons should be big enough to tap. Text should be easy to read. Your phone number and contact button should be easy to find.</p>
        <h2>3. Keep it simple</h2>
        <p>A good website does a few things well: it explains what you offer, shows your work, and helps people contact you. That is enough.</p>
        <h2>What to do next</h2>
        <p>Look at your own website on your phone. If it is slow or hard to use, it is time to fix it.</p>
      `
    },
    {
      id: 2,
      slug: "seo-in-simple-words",
      title: "SEO in Simple Words: How Customers Find You on Google",
      excerpt: "SEO sounds hard, but the idea is simple. Here is how Google finds your business, and what you can do about it.",
      category: "SEO",
      date: "July 05, 2026",
      readTime: "4 min read",
      author: "Wyklive Team",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      iconName: "Search",
      content: `
        <p>When someone searches on Google for what you offer, you want your business to show up. That is what SEO is: helping Google understand your business.</p>
        <h2>1. Use clear words</h2>
        <p>Write your services in plain words on your website. If you are a coffee shop in Lahore, say so clearly. Google reads those words.</p>
        <h2>2. Make your pages fast</h2>
        <p>Google prefers fast websites. Small images, simple pages and a good phone experience all help.</p>
        <h2>3. Keep your business details the same everywhere</h2>
        <p>Your name, address and phone number should be the same on your website, on Google and on social media.</p>
        <h2>What to do next</h2>
        <p>Search for your own business on Google. If you cannot find it, start with clear words and a fast website.</p>
      `
    },
    {
      id: 3,
      slug: "ui-ux-pro-max-psychology-micro-animations",
      title: "Good Design Makes Your Website Easy to Use",
      excerpt: "Good design is not about fancy effects. It is about helping visitors find what they need without thinking.",
      category: "Design",
      date: "June 28, 2026",
      readTime: "4 min read",
      author: "Wyklive Team",
      thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
      iconName: "Palette",
      content: `
        <p>A website should feel easy. When a visitor has to think too hard, they leave. Good design removes that work.</p>
        <h2>1. One clear action</h2>
        <p>Every page should have one clear next step, like "Call us" or "Send a message". Too many buttons confuse people.</p>
        <h2>2. Small touches help</h2>
        <p>When a button changes a little as you touch it, you know it worked. Small, calm feedback like this makes a website feel good to use.</p>
        <h2>3. Keep it consistent</h2>
        <p>Use the same colours, fonts and button styles on every page. People learn your website once, and then it feels familiar.</p>
        <h2>What to do next</h2>
        <p>Ask a friend to use your website and watch where they get stuck. Fix those places first.</p>
      `
    },
    {
      id: 4,
      slug: "death-of-bloated-templates-custom-code-roi",
      title: "Custom Website or Template: Which Is Right for You?",
      excerpt: "Templates are quick and cheap. A custom website costs more. Here is how to decide which one fits your business.",
      category: "Website",
      date: "June 18, 2026",
      readTime: "4 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      iconName: "Sparkles",
      content: `
        <p>Many small businesses start with a template. That is fine. But as your business grows, a template can start to hold you back.</p>
        <h2>1. Templates are quick, but they are the same for everyone</h2>
        <p>A template looks like many other websites. It can be hard to make it truly yours, and extra features can slow it down.</p>
        <h2>2. A custom website fits your business</h2>
        <p>With a custom website, you choose what it does and how it looks. You own the work, and you can change it as your business grows.</p>
        <h2>3. Think about the long term</h2>
        <p>A cheap website that is slow or hard to change can cost you customers. A good website is an investment, not just a cost.</p>
        <h2>What to do next</h2>
        <p>Write down what your website must do: show your services, take enquiries, sell products. Then choose the option that does those things well.</p>
      `
    },
    {
      id: 5,
      slug: "ai-automation-growth-marketing-2026",
      title: "How AI Can Help a Small Business Get More Customers",
      excerpt: "AI sounds big and expensive, but small businesses can use it too. Here are three simple ways to start.",
      category: "Marketing",
      date: "June 10, 2026",
      readTime: "4 min read",
      author: "Wyklive Team",
      thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      iconName: "TrendingUp",
      content: `
        <p>AI is now part of everyday marketing. You do not need a big budget to use it. You need a clear goal.</p>
        <h2>1. Answer customers faster</h2>
        <p>Simple tools can help you reply to common questions quickly, so customers do not wait.</p>
        <h2>2. Make your website work for each visitor</h2>
        <p>Your website can show the right service to the right person, based on what they are looking for.</p>
        <h2>3. Spend your ad money wisely</h2>
        <p>AI tools can show you which ads bring real enquiries, so you spend more on what works and less on what does not.</p>
        <h2>What to do next</h2>
        <p>Pick one small task, like replying to messages faster, and try one tool for it. Start small and see what helps.</p>
      `
    },
    {
      id: 6,
      slug: "from-gujrat-hq-to-global-scale-slas",
      title: "From Gujrat to the World: How Wyklive Works With Clients Abroad",
      excerpt: "We are based in Gujrat, Pakistan, and we work with clients in the US, UK and UAE. Here is how that works in practice.",
      category: "About Wyklive",
      date: "May 30, 2026",
      readTime: "3 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
      iconName: "Globe",
      content: `
        <p>Wyklive is based in Gujrat, Pakistan. Our clients are in the US, the UK, Canada and the UAE. Working across time zones is normal for us.</p>
        <h2>1. We plan around your time</h2>
        <p>We agree on call times that work for you, and we keep you updated by email and WhatsApp.</p>
        <h2>2. You always know what is happening</h2>
        <p>We show you the work as we go, so you can see it and ask for changes before it goes live.</p>
        <h2>3. We reply quickly</h2>
        <p>You can reach us on WhatsApp at +92 315 7188060 or by email at nizam@wyklive.dev. We usually reply within one working day.</p>
        <h2>What to do next</h2>
        <p>If you want a website, a logo or help with marketing, send us a message and tell us about your business.</p>
      `
    }
  ]
};
