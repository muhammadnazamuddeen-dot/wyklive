import { journal } from './journal';
import ceoImage from '../assets/ceo-profile.jpeg';

export const siteData = {
  agencyName: "Wyklive",
  tagline: "Web design, logo and marketing for small businesses",
  location: "Pakistan",
  email: "nizam@wyklive.dev",
  phone: "+92 315 7188060",
  whatsappUrl: "https://wa.me/923157188060",

  ceo: {
    name: "Muhammad Nazam Ud deen",
    role: "Founder & CEO of Wyklive",
    image: ceoImage,
    bio: "Muhammad Nazam Ud deen founded Wyklive. He designs websites, logos and marketing for small businesses, and works directly with every client from the first call to the final launch.",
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
      desc: "Custom business websites with mobile-friendly layouts, clear service pages and a practical path to request a quote.",
      iconName: "Palette",
      features: ["Custom design", "Mobile-friendly", "Fast to load", "Easy to contact you"]
    },
    {
      id: "digital-marketing",
      title: "Social Media Marketing",
      desc: "Social media content planning and graphics that explain your services, build recognition and guide visitors to your website.",
      iconName: "TrendingUp",
      features: ["Post designs", "Page setup", "Ad designs", "Regular posts"]
    },
    {
      id: "seo-optimization",
      title: "SEO",
      desc: "Local SEO, technical checks and on-page content improvements that help search engines discover and understand your services.",
      iconName: "Search",
      features: ["Google setup", "Page titles and keywords", "Fast pages", "Local search"]
    },
    {
      id: "branding",
      title: "Graphic Design & Brand Identity",
      desc: "A cohesive logo, colour palette, typography and visual system for your website, social profiles and business materials.",
      iconName: "Sparkles",
      features: ["Logo design", "Colours and fonts", "Social media designs", "Simple brand guide"]
    }
  ],

  faqs: [
    {
      question: "Where is Wyklive based?",
      answer: "We are based in Pakistan and we work with clients in the US, UK, Europe and UAE."
    },
    {
      question: "Who will work on my project?",
      answer: "Muhammad Nazam Ud deen, the founder of Wyklive, works directly with you from the first call to the final launch."
    },
    {
      question: "How can I start a project?",
      answer: "Send us a message using the project brief on our contact page, email nizam@wyklive.dev, or chat with us on WhatsApp at +92 315 7188060. We will reply with a clear plan and price."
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
    ...journal,
    {
      id: 1,
      slug: "how-small-business-website-brings-customers",
      title: "How a Small Business Website Brings You More Customers",
      excerpt: "A good website works like your best shop assistant. It answers questions, builds trust and helps people contact you day and night. Here is how it works.",
      category: "Website",
      date: "December 10, 2026",
      modified: "2026-12-22",
      readTime: "7 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1551288049-bebda4e38f71.webp",
      imageAlt: "Digital analytics dashboard with charts on a dark screen",
      imageWidth: 1200,
      imageHeight: 800,
      iconName: "Globe",
      content: `
        <p>Think about the last time you needed something. A plumber, a cake for a birthday, a dentist near your home. What did you do first? You probably picked up your phone and searched on Google. Your customers do the same thing every single day.</p>
        <p>That is why a website matters. It is not a fancy extra for big companies. For a small business, it is the shop window that never closes. People can find you at midnight, on a Sunday, or while you are busy serving another customer. And when they find you, your website does the talking before you ever pick up the phone.</p>
        <p>But not every website brings customers. Some websites just sit there, pretty but quiet. This post explains, in plain words, how a website actually turns a stranger into a customer, and what yours needs to do that.</p>
        <h2>First, people have to find you</h2>
        <p>Most customers start with a search. They type something simple, like "best bakery near me" or "plumber in Manchester". If your business has no website, Google has very little to show them. A social media page helps, but a website gives Google a full page to read: what you do, where you are, and who you help.</p>
        <p>That is the first job of your website. It puts your business on the map. Not just on Google Maps, but in the search results where buying decisions are made. A small business with a clear website can show up next to much bigger companies, because Google cares about how clear and useful your page is, not how big your office is.</p>
        <h3>What "being found" looks like in real life</h3>
        <p>Imagine you run a small cleaning service. A mum in your town searches "house cleaning near me" on her phone while the kids are asleep. She finds your website. It loads fast, it says clearly what you clean, what it costs, and how to book. She sends you a message the same night. Without a website, she would have found your competitor instead. That is the whole game.</p>
        <h2>Second, your website has to build trust in seconds</h2>
        <p>People decide fast. When someone lands on your website, they make up their mind in a few seconds. Is this business real? Does it look professional? Can I trust these people with my money?</p>
        <p>Trust does not come from big words. It comes from small, honest details:</p>
        <ul>
          <li><strong>Real photos of your work.</strong> Not stock photos of strangers. Your shop, your food, your team, your finished work.</li>
          <li><strong>Clear words about what you do.</strong> If you fix roofs, say so on the first screen. Do not make people guess.</li>
          <li><strong>Your name, phone number and location.</strong> A business that hides its contact details looks like it has something to hide.</li>
          <li><strong>Simple reviews or kind words from customers.</strong> Even three honest lines from real customers help more than a page of promises.</li>
        </ul>
        <p>To see whether a change helps, record actual enquiries before and after making it. Compare periods with similar traffic, and check whether visitors can find the number and submit the form on a phone. A change in enquiries may have several causes, so avoid attributing it to a redesign without evidence.</p>
        <h2>Third, it has to make contacting you easy</h2>
        <p>This is where most small business websites fail. A visitor likes what they see, they want to ask a question, and then they cannot find how to reach you. The contact page is buried. The form asks for ten fields. The phone number is a tiny link at the bottom. So they leave, and they call the next business instead.</p>
        <p>Make it stupidly easy:</p>
        <ul>
          <li>Put your phone number and a WhatsApp button where people can see them without scrolling.</li>
          <li>Keep your contact form short. Name, phone or email, and one message box. That is enough.</li>
          <li>Answer fast. A reply within a few hours beats a perfect reply two days later. People ask three businesses at once and go with the one that replies first.</li>
        </ul>
        <h2>Fourth, it works while you are busy</h2>
        <p>Here is the part business owners love most. Your website does not take lunch breaks. While you are cooking, driving, or sleeping, it is still answering the same questions again and again: What do you offer? How much does it cost? Where are you? How do I book?</p>
        <p>A good website answers those questions on the page itself. That means fewer phone calls asking the same thing, and more phone calls from people who are already ready to buy. You spend less time explaining and more time doing the work you are paid for.</p>
        <h3>A simple checklist for your website</h3>
        <p>Before you spend money on ads or new designs, check these five things. If any of them are missing, fix that first.</p>
        <ul>
          <li>Can a stranger understand what you sell in five seconds?</li>
          <li>Does it load fast on a phone?</li>
          <li>Can people see your phone number or WhatsApp without scrolling?</li>
          <li>Are there real photos of your work?</li>
          <li>Does it show your town or area, so local customers know you serve them?</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> A website brings customers when it does three things: it helps people find you, it earns their trust quickly, and it makes contacting you easy. Everything else is decoration.</div>
        <h2>What to do next</h2>
        <p>You do not need a huge website to start. You need a clear one. Five or six pages are enough for most small businesses: home, services, about, examples of your work, and contact. Start there, keep it updated, and add more later when you need it.</p>
        <p>And if you already have a website, open it on your phone right now and look at it like a customer. Can you find what you sell? Can you find how to contact you? If the answer is no, that is your first job. Fix that, and your website will start working for you instead of just sitting there.</p>
        <p>If you want help with that, book a free call with us. We will look at your website together and tell you honestly what needs to change, even if you decide to fix it yourself.</p>
      `
    },
    {
      id: 2,
      slug: "small-business-website-cost-2026",
      title: "How Much Does a Small Business Website Cost in 2026?",
      excerpt: "Website prices are confusing because the range is huge. Here is an honest guide to what you pay for, what affects the price, and how to avoid wasting money.",
      category: "Website",
      date: "December 9, 2026",
      readTime: "8 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1554224155-6726b3ff858f.webp",
      imageAlt: "Hands reviewing paperwork beside a calculator",
      imageWidth: 1200,
      imageHeight: 689,
      iconName: "TrendingUp",
      content: `
        <p>If you have ever asked a few agencies for a website price, you already know the problem. One person says a few hundred dollars. Another says a few thousand. A third asks for a monthly fee. And nobody explains why. It feels like nobody wants to give you a straight answer.</p>
        <p>There is a reason for that. A website is not one fixed product, like a bag of rice. The price depends on what you need it to do. A simple five-page website costs much less than an online shop with a hundred products and a booking system. That is not a trick. It is just honest.</p>
        <p>This post will help you understand what you are paying for, what a fair price range looks like in 2026, and how to avoid the traps that waste small business money.</p>
        <h2>What you are actually paying for</h2>
        <p>When someone builds your website, you are not paying for a few pages of text. You are paying for several jobs, and it helps to know what they are.</p>
        <h3>1. Design</h3>
        <p>Someone has to decide how your website looks: the colours, the fonts, the layout, where the buttons go. A good design makes your business look trustworthy. A copied template makes you look like everyone else.</p>
        <h3>2. Building the pages</h3>
        <p>Your words and photos have to become real pages that work on a phone, a tablet and a computer. This is the technical work. It includes making the site load fast and making sure the contact form actually sends you the message.</p>
        <h3>3. Writing and photos</h3>
        <p>Many businesses forget this part. Somebody has to write clear words about your services, and you need decent photos. If the agency has to write everything for you, that takes time and costs more. If you write it yourself, you save money, but you need to set aside the time.</p>
        <h3>4. Basic Google setup</h3>
        <p>A good website comes with the basics done properly: a clear page title, a short description Google can show, and a sitemap so Google can find your pages. This is simple work, but it matters. A website without it is like a shop with no sign outside.</p>
        <h2>Typical price ranges in 2026</h2>
        <p>Prices vary a lot by country and by who builds it, but here are the ranges most small businesses see. Treat these as rough guides, not promises. Your exact price depends on your pages, your features, and who you hire.</p>
        <ul>
          <li><strong>A simple website, 5 to 8 pages:</strong> usually a few hundred to around one or two thousand dollars with a freelancer or small agency. Home, services, about, work examples and contact.</li>
          <li><strong>A bigger website, 10 to 20 pages, with a blog and extra features:</strong> usually a few thousand dollars. More pages, more writing, more design work.</li>
          <li><strong>An online shop or booking system:</strong> usually several thousand dollars and up, because payments, products and bookings add a lot of work and testing.</li>
          <li><strong>Monthly website builders:</strong> often 15 to 50 dollars a month. Cheap to start, but you rent the website, you do not own it, and it can look like thousands of other websites.</li>
        </ul>
        <p>And then there are the yearly costs. Every website needs a domain name, which is usually around 10 to 20 dollars a year, and hosting, which is often 50 to 150 dollars a year for a small site. Ask who pays for those, and ask if they are included in the price you were quoted.</p>
        <h2>What makes the price go up</h2>
        <p>If you want to keep the price down, it helps to know what pushes it up:</p>
        <ul>
          <li><strong>More pages.</strong> Every extra page needs design, writing and checking.</li>
          <li><strong>Custom features.</strong> A booking calendar, a payment system or a customer login all take real time to build and test.</li>
          <li><strong>Lots of changes.</strong> If the design is finished and you change your mind three times, that is three rounds of extra work.</li>
          <li><strong>Content from scratch.</strong> If the agency has to write all your text and find all your photos, that is a separate job.</li>
        </ul>
        <p>None of these are bad. Sometimes you genuinely need them. But if you do not need them, do not pay for them. A bakery does not need a customer login system. A plumber does not need twenty pages.</p>
        <h2>Traps to avoid</h2>
        <p>Cheap can be expensive. Here are the traps I see small businesses fall into most often.</p>
        <ul>
          <li><strong>The very cheap website that is never finished.</strong> Someone offers a website for almost nothing, then disappears, or delivers a broken site you cannot change.</li>
          <li><strong>The monthly fee you never own.</strong> You pay every month for years, and if you stop paying, your website disappears. Ask clearly: do I own my website and my domain name?</li>
          <li><strong>The quote with no list.</strong> If a quote just says "website: 2,000 dollars" with no list of what is included, ask for the list. How many pages? Who writes the text? Is Google setup included? What happens after launch?</li>
          <li><strong>Paying for features you do not need.</strong> A small shop does not need a complex system on day one. Start simple, earn money, then add features when the business needs them.</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> The price of a website depends on pages, features and who builds it. Get the list of what is included in writing, check that you own your domain and your website, and start simple.</div>
        <h2>How to get a fair quote</h2>
        <p>Before you ask anyone for a price, write down five things: what your business does, what pages you need, what you want visitors to do (call, book, buy), whether you need an online shop, and whether you have your text and photos ready. Send that same list to everyone you ask. Then the quotes are easy to compare, and nobody can hide behind vague words.</p>
        <p>At Wyklive, we do not publish one fixed price, because a five-page website and an online shop are not the same job. We look at your list, explain what it will cost, and give you the price before we start. If you send us your list, we will give you a free quote and tell you honestly if you need something simpler and cheaper.</p>
        <h2>Frequently asked questions</h2>
        <h3>Do I need to pay every month?</h3>
        <p>Not always. You pay once for the website to be built, then a small yearly cost for the domain and hosting. Some agencies charge a monthly fee for updates and support, which is fair if they actually do the work, but ask what that fee covers.</p>
        <h3>Can I update the website myself later?</h3>
        <p>Yes, if it is built the right way. Ask before you start: can I change text and photos myself, and will you show me how? You should not have to pay every time you change one sentence.</p>
        <h3>Is a cheap template website enough?</h3>
        <p>Sometimes, yes, when you are just starting and money is tight. But a template can hold you back as you grow, because it looks like everyone else and can be hard to change. Many businesses start with a template and move to a custom website when they can afford it. That is a fair path.</p>
      `
    },
    {
      id: 3,
      slug: "what-makes-small-business-logo-professional",
      title: "What Makes a Small Business Logo Look Professional?",
      excerpt: "A good logo is not about being fancy. It is about being clear, simple and easy to remember, so customers recognise your business anywhere you use it today.",
      category: "Branding",
      date: "December 8, 2026",
      readTime: "6 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1561070791-2526d30994b5.webp",
      imageAlt: "Printed branding layouts and color swatches on a desk",
      imageWidth: 800,
      imageHeight: 1000,
      iconName: "Palette",
      content: `
        <p>Look at the logos you remember. The coffee shop you visit every week. The delivery company whose van you see on the road. The app on your phone. Chances are, those logos are simple. You can describe them in one sentence, and you would recognise them even in black and white.</p>
        <p>Now look at many small business logos. Too many colours, too many fonts, a tiny picture of everything the business does, and a slogan squeezed in underneath. It is hard to read, hard to remember, and hard to use. That is not the owner's fault. Nobody teaches small business owners how logos work. This post will.</p>
        <h2>First, what a logo is actually for</h2>
        <p>A logo has one job: to help people recognise your business quickly. That is it. It does not need to explain everything you do. It does not need to be clever. It needs to be clear enough that a customer sees it on a shop sign, a business card, or a social media post and thinks, "I know that business."</p>
        <p>Think of it like a face. You recognise a friend by their face, not by a list of their hobbies. A logo works the same way. It is the face of your business.</p>
        <h2>What makes a logo look professional</h2>
        <h3>1. It is simple</h3>
        <p>Simple wins. One idea, one shape, one or two colours. If you have to explain your logo, it is too complicated. Try this test: draw your logo from memory in ten seconds. If you cannot, your customers cannot remember it either.</p>
        <h3>2. It is easy to read</h3>
        <p>Your business name must be readable at a small size. A logo that looks good on a big shop sign but turns into a blur on a phone screen is a bad logo. Avoid thin, curly fonts for your name. Clear, strong letters work best.</p>
        <h3>3. It works in one colour</h3>
        <p>A professional logo still looks good in black and white. You will need it on invoices, on a stamp, on a single-colour bag or box. If your logo only works in full colour, it will cause you problems later.</p>
        <h3>4. It fits your business</h3>
        <p>A logo for a children's play centre can be playful and bright. A logo for a law firm should feel calm and serious. The style should match the customers you want and the feeling you want them to have. A bakery logo that looks like a bank logo will confuse people.</p>
        <h3>5. It is yours, not a copy</h3>
        <p>Do not copy a famous logo and change one letter. Apart from the legal problems, customers will notice. A logo that looks like someone else's makes your business look like a copy too. Your logo should come from your own business name, your own story, and your own customers.</p>
        <h2>Common logo mistakes small businesses make</h2>
        <ul>
          <li><strong>Too many colours.</strong> Three or more bright colours fight each other. One main colour and one supporting colour is enough for most businesses.</li>
          <li><strong>Too many fonts.</strong> Two fonts at most. One for the name, one for a short tagline if you really need one. More than that looks messy.</li>
          <li><strong>Clip art and cheap icons.</strong> A random picture from the internet makes your business look cheap, even if your work is excellent.</li>
          <li><strong>Text that is too small.</strong> A long slogan under the logo is hard to read and nobody remembers it. If you need a slogan, keep it short and use it separately, not inside the logo.</li>
          <li><strong>Only one file.</strong> Many owners get one small image file and then cannot use it anywhere. You need your logo in a few versions: colour, black and white, on light and dark backgrounds, and a large file for printing.</li>
        </ul>
        <h2>How to get a good logo, step by step</h2>
        <p>You do not need to be a designer to get a good logo. You need a clear brief. Here is a simple process that works.</p>
        <ul>
          <li><strong>Step 1: Write down three words.</strong> How should customers feel about your business? Friendly, premium, fast, honest, fun? Pick three words and give them to your designer.</li>
          <li><strong>Step 2: Show examples you like.</strong> Not to copy, but to show the style you like. "I like this one because it is clean" is very useful.</li>
          <li><strong>Step 3: Ask for a few simple options.</strong> Three simple directions are better than twenty messy ones. Look at them small, in black and white, and on your phone.</li>
          <li><strong>Step 4: Test it in real places.</strong> Put it on your shop sign, your social media photo, and a business card. Does it still look good? Can people read it?</li>
          <li><strong>Step 5: Get all the files.</strong> Ask for the logo in colour, black and white, with a transparent background, and in a large print-ready file. Keep them in one folder and do not lose them.</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> A professional logo is simple, readable, works in one colour, and fits your business. If you cannot draw it from memory in ten seconds, it is too complicated.</div>
        <h2>What to do next</h2>
        <p>Look at your logo today, honestly, like a customer seeing it for the first time. Can you read it on your phone? Does it look like your business? Would you remember it tomorrow? If the answer is no, it may be time for a fresh logo, and that is normal. Businesses grow, and their logos grow with them.</p>
        <p>If you want help, book a free call with us. Tell us the three words that describe your business, and we will show you what a simple, professional logo could look like for you.</p>
      `
    },
    {
      id: 4,
      slug: "seo-simple-words-how-google-finds-business",
      title: "SEO in Simple Words: How Google Finds Your Business",
      excerpt: "SEO sounds technical, but the idea is simple: help Google understand your business, so it can show you to people who are already looking for what you offer.",
      category: "SEO",
      date: "December 7, 2026",
      readTime: "7 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1460925895917-afdab827c52f.webp",
      imageAlt: "Laptop showing a website analytics dashboard",
      imageWidth: 1200,
      imageHeight: 855,
      iconName: "Search",
      content: `
        <p>SEO is one of those words that scares small business owners. It sounds technical, expensive, and full of tricks. People sell it like magic. The truth is much simpler, and much less scary.</p>
        <p>SEO stands for search engine optimisation. In plain words, it means helping Google understand your business, so Google can show your website to people who are searching for what you offer. That is all. No magic, no tricks, just clear communication with Google.</p>
        <p>Think of Google like a helpful librarian. When someone asks the librarian for a book about fixing a leaking tap, the librarian looks at all the books, finds the ones about taps, and gives the person the best ones first. SEO is the work of making sure your "book" is in the right section, has a clear title, and is actually useful. This post explains how that works, without jargon.</p>
        <h2>How Google decides what to show</h2>
        <p>Google looks at hundreds of things, but for a small business, only a few really matter. Get these right and you are already ahead of most of your competitors.</p>
        <h3>1. Does your page match what people search for?</h3>
        <p>If someone searches "wedding photographer in Leeds", Google looks for pages that clearly talk about wedding photography in Leeds. If your website just says "we take photos" and never mentions weddings or Leeds, Google has to guess. And Google does not like guessing.</p>
        <p>So use the words your customers use. Not clever words. Not industry words. The plain words a customer would type. If you are a cake shop in Lahore, say "birthday cakes in Lahore" on your page, in your headings, and in your page title.</p>
        <h3>2. Is your website clear and easy to use?</h3>
        <p>Google watches how people behave on your website. If people arrive and leave in two seconds, Google takes that as a sign the page was not helpful. If people stay, read, and click to contact you, Google takes that as a good sign.</p>
        <p>That is why a fast website, clear headings, and easy contact details are not just good design. They are SEO too. A website that is easy for people is easy for Google.</p>
        <h3>3. Do other trusted places mention you?</h3>
        <p>When other websites link to yours, Google sees it as a recommendation. One link from a local newspaper, a supplier, or a business directory is worth more than ten links from random, low-quality websites. Do not buy links. Earn them by being a real business that people talk about.</p>
        <h2>What you can do yourself, starting this week</h2>
        <p>You do not need to hire someone on day one. Here is a simple plan you can follow yourself.</p>
        <ul>
          <li><strong>Write one clear page for each service.</strong> One page for plumbing, one page for drain cleaning, one page for bathroom fitting. Each page should explain the service in plain words and say which area you cover.</li>
          <li><strong>Fix your page titles.</strong> Every page needs a clear title that says what the page is about and where you are. "Plumber in Manchester | Fast Call-Outs" is better than "Home".</li>
          <li><strong>Add your business to Google Business Profile.</strong> It is free. Add your real photos, your hours, your phone number, and your services. Ask happy customers to leave a review. This is the single most useful free step for a local business.</li>
          <li><strong>Keep your details the same everywhere.</strong> Your business name, address and phone number should be written the same way on your website, on Google, and on social media. If they are different in different places, Google gets confused.</li>
          <li><strong>Answer real questions on your website.</strong> Write short, honest answers to the questions customers actually ask you: how much does it cost, how long does it take, do you cover my area? Google loves pages that answer real questions.</li>
        </ul>
        <h2>How long does SEO take?</h2>
        <p>This is the honest part, and it is important. SEO is not instant. Anyone who promises you the first page of Google in a week is either lying or using tricks that will hurt you later.</p>
        <p>For most small businesses, you start to see real movement in a few months, not a few days. Small changes add up. A clear page here, a review there, a faster website, a new blog post that answers a real question. Month by month, Google trusts your website more.</p>
        <p>That sounds slow, but think about it differently. An ad stops working the moment you stop paying. A good page that ranks on Google keeps bringing you visitors for months and years, for free. That is why SEO is worth doing properly, even if it takes time.</p>
        <h3>SEO mistakes that hurt small businesses</h3>
        <ul>
          <li>Stuffing the same keyword into a page twenty times. Google can tell, and readers hate it.</li>
          <li>Copying text from another website. Google knows, and it will not rank copied pages.</li>
          <li>Paying for hundreds of cheap links. They look fake, and Google can punish your website for them.</li>
          <li>Ignoring your phone visitors. Most searches happen on a phone now, so a website that is hard to use on a phone will not rank well.</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> SEO is helping Google understand your business in plain words, on a fast and clear website, with the same business details everywhere. Do that consistently, and Google will start sending you the right people.</div>
        <h2>What to do next</h2>
        <p>Start with one search. Type the words your customer would type into Google, and see what comes up. Can you find your business? Can you find your competitors? Look at what the top results do well: clear titles, clear services, real photos, easy contact.</p>
        <p>Then fix one thing this week. Set up your Google Business Profile if you have not done it yet, or rewrite one service page in plain words. Small steps, done every week, are how small businesses win on Google. And if you want help with the technical side, book a free call with us and we will look at your website together.</p>
      `
    },
    {
      id: 5,
      slug: "social-media-marketing-small-business-weekly-plan",
      title: "Social Media Marketing for Small Business: Weekly Plan",
      excerpt: "You do not need to post every day to grow on social media. You need a simple weekly plan, real photos of your work, and posts that help your customers.",
      category: "Marketing",
      date: "December 6, 2026",
      modified: "2027-01-01",
      readTime: "7 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1611926653458-09294b3142bf.webp",
      imageAlt: "Phone displaying social media app icons",
      imageWidth: 1200,
      imageHeight: 800,
      iconName: "TrendingUp",
      content: `
        <p>Most small business owners feel the same way about social media. They know they should post, but they never know what to post. So they post nothing for weeks, then post five times in one day, then go quiet again. Or they post the same "buy from us" message again and again, and wonder why nobody reacts.</p>
        <p>Here is the truth: social media is not about posting a lot. It is about posting the right things, regularly, in a way that helps your customers. You do not need to be online all day. You need a simple weekly plan, and you need to stick to it.</p>
        <p>This post gives you that plan. It is built for a busy owner who has maybe two or three hours a week for social media, not a full-time marketing team.</p>
        <h2>First, pick the right platform</h2>
        <p>You do not need to be everywhere. Being on five platforms badly is worse than being on one platform well. Pick where your customers actually spend time.</p>
        <ul>
          <li><strong>Instagram and Facebook:</strong> good for most local businesses, food, beauty, home services, shops. People like photos and short videos of real work.</li>
          <li><strong>TikTok:</strong> good if your customers are younger and you can show your work in short, fun videos.</li>
          <li><strong>LinkedIn:</strong> good if you sell to other businesses rather than to the public.</li>
        </ul>
        <p>Start with one, maybe two. You can always add another later. The platform matters less than showing up regularly with something useful.</p>
        <h2>What to post: four types that actually work</h2>
        <p>You do not need a new idea every day. You need four types of posts, and you rotate them. That is the whole secret.</p>
        <h3>1. Show your work</h3>
        <p>This is the easiest and the most powerful type. A photo of a finished haircut, a cake you just decorated, a garden you just cleaned, a room you just painted. Before and after photos work especially well, because people can see the change with their own eyes.</p>
        <p>Take the photo in good light, keep it real, and write one or two honest lines about it. "Finished this kitchen deep clean today. Took three hours, and the customer was very happy." That is a good post. It is real, and it shows what you do.</p>
        <h3>2. Answer a question</h3>
        <p>Every business gets the same questions again and again. How much does it cost? How long does it take? Do you deliver? Turn each question into a short post. One question, one clear answer. This is helpful, it shows you know your work, and it saves you answering the same question on the phone ten times.</p>
        <h3>3. Show the people behind the business</h3>
        <p>People buy from people. A short video of you preparing an order, a photo of your team at work, a quick story about why you started the business. You do not need to be perfect on camera. Honest and friendly beats polished and cold, every time.</p>
        <h3>4. Share something useful</h3>
        <p>One tip, one idea, one thing your customers will find useful. A florist can share how to keep flowers fresh for longer. A mechanic can share three signs your car needs new brakes. This builds trust, and it gives people a reason to follow you even when they are not ready to buy yet.</p>
        <h2>Your simple weekly plan</h2>
        <p>Here is a plan that takes about two to three hours a week, including taking photos. You can do it on a Sunday evening or in small pieces during the week.</p>
        <ul>
          <li><strong>Monday:</strong> Show your work. One photo or short video of something you finished. One or two lines about it.</li>
          <li><strong>Wednesday:</strong> Answer a question. One common question, one clear answer, in your own words.</li>
          <li><strong>Friday:</strong> Show the people or share a tip. A behind-the-scenes photo, a team photo, or one useful tip for your customers.</li>
          <li><strong>Once a month:</strong> Share an offer or a reminder to book, but only once. If every post is "buy now", people stop listening.</li>
        </ul>
        <p>That is three posts a week. Not every day. Not five times a day. Three good posts, every week, for a few months. That is how small businesses grow on social media. Slowly, then suddenly.</p>
        <h2>Turn the weekly plan into a repeatable calendar</h2>
        <p>For example, a ceramics shop can plan Monday’s product photographs, Wednesday’s customer question about cleaning a mug, and Friday’s studio update. Give each entry a date, platform, short caption, media filename and status. Check that the caption and image belong together before marking it ready; mark it published only after posting. If plans change, move the unfinished entry to a new date rather than duplicating it by accident.</p>
        <p>Use the free <a href="/tools/social-media-content-calendar">social media content calendar planner</a> to keep those details together and export a copy. It is a planning workspace, not an automatic publisher.</p>
        <h2>Common mistakes to avoid</h2>
        <ul>
          <li><strong>Only posting "buy from us".</strong> If every post is an advert, people scroll past. Help first, sell second.</li>
          <li><strong>Using only stock photos.</strong> Customers can tell. Real photos of your real work always win.</li>
          <li><strong>Posting and disappearing.</strong> If someone comments or sends a message, reply. A reply within a few hours can turn a follower into a customer. A reply never sent is a customer lost.</li>
          <li><strong>Copying big brands.</strong> Big brands have teams and budgets. You have something better: a real story, real customers, and real work. Use that.</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> Post three times a week: show your work, answer a question, and share something useful or human. Real photos, short honest words, and quick replies beat posting every day.</div>
        <h2>What to do next</h2>
        <p>This week, do one thing. Take three good photos of your work, in good light, and post the best one with two honest lines. Then plan your next two posts using the plan above. That is your whole week sorted.</p>
        <p>And if you want help, that is what we do. We design your posts, write the words with you, and build a simple plan that fits your business and your time. Book a free call and tell us what you sell. We will show you what your next month of posts could look like.</p>
      `
    },
    {
      id: 6,
      slug: "website-mistakes-that-lose-customers",
      modified: "2026-12-22",
      title: "Website Mistakes That Lose Customers (And How to Fix Them)",
      excerpt: "Most websites lose customers not because they look bad, but because they are slow, confusing or hard to contact. Here are the mistakes to fix first today.",
      category: "Website",
      date: "December 5, 2026",
      readTime: "7 min read",
      author: "Muhammad Nazam Ud deen",
      thumbnail: "/journal/photo-1499951360447-b19be8fe80f5.webp",
      imageAlt: "Laptop and desktop monitor displaying websites on a work desk",
      imageWidth: 1200,
      imageHeight: 800,
      iconName: "Sparkles",
      content: `
        <p>Here is a painful truth about websites. Most businesses do not lose customers because their website looks ugly. They lose customers because of small, fixable mistakes. A slow page. A hidden phone number. Words nobody understands. A form that asks too much.</p>
        <p>Start with a visitor trying to complete one task on a phone, such as checking the service area or sending a message. The issues below are a checklist, not a measured ranking of causes. Prioritize any problem that prevents the task from being completed.</p>
        <h2>1. Your website is too slow</h2>
        <p>This is the biggest one. If your website takes more than a few seconds to load, people leave before they even see it. They do not wait. They go back to Google and click the next business.</p>
        <p>Slow websites are usually slow for simple reasons: huge photos that were never resized, too many extra features, or cheap hosting that cannot handle visitors. Ask your developer to check your loading time on a phone, using a normal mobile connection, not fast office Wi-Fi. If it is slow, fixing the photos alone often makes a big difference.</p>
        <h2>2. People cannot tell what you do</h2>
        <p>Open your website and look at the first screen. Can a stranger understand what you sell in five seconds? Or does it say something vague like "Welcome to our website" or "Excellence through innovation"?</p>
        <p>Visitors should not have to guess. The first thing they see should say what you do, who you do it for, and where you do it. "Family dentist in Birmingham. Book online in two minutes." That is clear. "Welcome to our digital experience" is not. Write for a tired person on a phone, not for an award ceremony.</p>
        <h2>3. People cannot contact you</h2>
        <p>This one hurts the most, because the customer was already ready to buy. They liked your website, they wanted to ask a question, and then they could not find how to reach you. The phone number is at the very bottom. The contact form asks for their address, their company, and their budget before they can even say hello.</p>
        <p>Fix it like this:</p>
        <ul>
          <li>Put your phone number and WhatsApp button at the top of every page, where people can see them without scrolling.</li>
          <li>Keep your form short: name, phone or email, and a message. Three fields. That is enough to start a conversation.</li>
          <li>Reply fast. If you reply within a few hours, you win customers from businesses that reply in two days.</li>
        </ul>
        <h2>4. Your website does not work on a phone</h2>
        <p>Most of your visitors are on a phone. If your website was designed for a big computer screen and never checked on a phone, you are losing most of your customers without knowing it.</p>
        <p>Check it yourself. Open your website on your own phone and try to do what a customer would do. Find a service. Find the price. Find the phone number. Tap the buttons. Is the text easy to read without zooming? Are the buttons big enough to tap with a thumb? If anything is hard, fix that before anything else. A website that is hard to use on a phone is a website that does not work.</p>
        <h2>5. Your words are hard to understand</h2>
        <p>Many business websites are written like school essays or company reports. Long sentences, big words, and phrases like "we leverage cutting-edge solutions to optimise synergies". Nobody talks like that. Nobody trusts a website that talks like that.</p>
        <p>Write like you talk to a customer in your shop. Short sentences. Plain words. "We fix leaking roofs. We come the same day. Call us for a free quote." That is better writing than a whole page of fancy words, because a customer understands it in seconds.</p>
        <h2>6. There are no real photos of your work</h2>
        <p>People trust what they can see. If your website uses only stock photos of strangers smiling in offices, customers will feel something is off, even if they cannot explain why. Real photos of your shop, your food, your team, and your finished work tell the truth about your business.</p>
        <p>You do not need a professional photographer for every photo. A clean, well-lit photo taken on a modern phone is enough for most small businesses. Just make sure the photos are real, recent, and show your actual work.</p>
        <h2>7. There is no reason to act now</h2>
        <p>Some websites are nice to look at, but they never ask the visitor to do anything. No "call now". No "book a free call". No "send us a message". The visitor reads the page, likes it, and leaves, because nothing asked them to stay.</p>
        <p>Every page should have one clear next step. Not five. One. Call us, message us, book a visit, or get a free quote. Put that button where people can see it, and repeat it at the bottom of the page too. A polite, clear ask is not pushy. It is helpful. It tells the customer what to do next.</p>
        <h3>Your quick fix checklist</h3>
        <p>Work through this list in order. Fix one, then move to the next.</p>
        <ul>
          <li>Is your website fast on a phone? Test it on a normal mobile connection.</li>
          <li>Can a stranger understand what you sell in five seconds?</li>
          <li>Can people see your phone number or WhatsApp without scrolling?</li>
          <li>Is your contact form short, with three fields or fewer?</li>
          <li>Can you read everything and tap every button easily on a phone?</li>
          <li>Are your words plain and short, like you would say them in your shop?</li>
          <li>Do you have real photos of your work?</li>
          <li>Does every page ask the visitor to do one clear thing?</li>
        </ul>
        <div class="article-takeaway"><strong>Key takeaway:</strong> Most lost customers are not lost because of design. They are lost because the website is slow, unclear, or hard to contact. Fix speed, clarity and contact first.</div>
        <h2>What to do next</h2>
        <p>Do not try to fix everything today. Pick the worst mistake from this list and fix that one this week. Then pick the next one. A website gets better one fix at a time, and every fix means more customers staying instead of leaving.</p>
        <p>And if you want a second pair of eyes, book a free call with us. We will open your website together, find the mistakes that are costing you customers, and tell you honestly what to fix first, even if you decide to fix it yourself.</p>
      `
    }
  ]
};
