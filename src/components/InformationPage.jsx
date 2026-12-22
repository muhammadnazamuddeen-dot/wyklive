import { siteData } from '../data/siteData';

const googleData = 'https://policies.google.com/technologies/partner-sites';
const googleAds = 'https://myadcenter.google.com/';
const googleAdsPolicy = 'https://policies.google.com/technologies/ads';
const date = 'December 22, 2026';

function PolicyDate() {
  return <p className="policy-date">Effective <time dateTime="2026-12-22">{date}</time></p>;
}

function AboutContent() {
  const { ceo } = siteData;
  return <>
    <div className="about-profile">
      <img src={ceo.image} alt={ceo.name + ', founder of Wyklive'} width="480" height="530" loading="lazy" />
      <div>
        <h2>Meet the founder</h2>
        <p>{ceo.name} is the founder of Wyklive, an independent digital studio based in Pakistan and serving clients internationally. He works directly with clients on website design, brand identity and digital marketing.</p>
      </div>
    </div>
    <h2>What we do</h2>
    <p>We build websites, design brand identities and help businesses communicate their services through search-friendly pages and social media. Our process begins with understanding the business, agreeing on the scope, and creating a design that supports its goals.</p>
    <p>Explore our <a href="/services">digital services</a> or <a href="/contact">contact us</a> to discuss a project.</p>
    <h2>Our journal and online tools</h2>
    <p>The <a href="/blog">Wyklive Journal</a> covers practical questions about studying, careers, technology, home life, business and everyday planning. Our guides aim to offer clear explanations, examples and useful references. Some content and illustrations are created with AI assistance and reviewed before publication.</p>
    <p>Our <a href="/tools">free online tools</a> help readers calculate, organize, plan and learn. Many work in the browser without a server account, and some save a workspace on the same device. Tool results are for general information and should be checked before important decisions.</p>
    <h2>Editorial standards</h2>
    <p>We aim to answer a specific reader question with actionable steps, examples and reliable references where relevant. We distinguish illustrative examples from measured results and do not claim firsthand testing unless it took place. When we materially improve an article, we keep its original publication date and identify the update.</p>
    <h2>Corrections and feedback</h2>
    <p>We welcome reports of inaccurate information, inaccessible pages or tool errors. Email <a href={'mailto:' + siteData.email}>{siteData.email}</a> with the page address and a short description. Please use fictional examples when reporting a problem involving private data.</p>
    <h2>How the site is supported</h2>
    <p>Wyklive offers paid design services and may display advertising on its website. Our <a href="/privacy-policy">Privacy Policy</a> and <a href="/cookie-policy">Cookie Policy</a> explain how advertising and site features may process information.</p>
  </>;
}

function PrivacyContent() {
  return <>
    <PolicyDate />
    <h2>Who we are and what this policy covers</h2>
    <p>Wyklive operates wyklive.dev, a website with design services, an online journal and interactive tools. Contact us at <a href={'mailto:' + siteData.email}>{siteData.email}</a> with privacy questions or requests. This policy applies to the website and its tools; external services have their own privacy practices.</p>
    <h2>Information we receive</h2>
    <ul>
      <li><strong>Enquiries:</strong> when you submit the contact form, we receive your name, email, phone number, selected service and message. Emails and WhatsApp conversations include the information you choose to share.</li>
      <li><strong>Technical information:</strong> hosting and external service providers may process IP addresses, browser and device information, request URLs, referring pages and request times to deliver, secure and maintain the website.</li>
      <li><strong>Tool workspaces:</strong> many tools process inputs on your device. Planners and trackers may save records in browser local storage. Farewell Gate uses local profiles and may access your camera when you grant permission to scan QR tickets. Its event records are encrypted locally, while usernames and downloaded files are not encrypted. Use fictional data when testing it.</li>
      <li><strong>Advertising:</strong> advertising providers may collect device or browser identifiers, IP addresses, page visits, interactions and other information for ad delivery, measurement, personalization where permitted, and fraud prevention.</li>
    </ul>
    <h2>How information is used</h2>
    <p>We use enquiry information to respond, discuss requested services and coordinate projects. Technical information supports site delivery, troubleshooting and security. Tool inputs support the operation you request. Advertising partners use information as described below and in their own policies.</p>
    <h2>Google AdSense and third-party advertising</h2>
    <p>Advertising is currently paused while we review the website. A Google AdSense ownership-verification meta tag and authorized-seller record remain in place. These do not load an advertising script. If Google advertising is enabled in the future, Google and its partners may use cookies, web beacons, IP addresses and similar identifiers for ad delivery, measurement, frequency controls and abuse prevention. Personalized advertising will require the relevant consent choices where applicable.</p>
    <p>Read <a href={googleData}>how Google uses information from sites and apps that use its services</a> and <a href={googleAdsPolicy}>Google’s advertising technology information</a>. You can manage Google ad personalization through <a href={googleAds}>My Ad Center</a>. See our <a href="/cookie-policy">Cookie Policy</a> for additional controls and information about local storage.</p>
    <h2>Sharing and external services</h2>
    <p>Our website is hosted through Firebase Hosting. Contact forms are submitted to <a href="https://web3forms.com/privacy">Web3Forms</a>, which processes the submission for delivery to us. Google services may provide fonts and advertising. WhatsApp is an optional external communication channel. We may share information with service providers as needed to deliver the requested service, or when necessary to comply with law or protect the website and its users. External providers may process information under their own policies and in different countries.</p>
    <h2>Storage, retention and security</h2>
    <p>We retain correspondence as needed to respond, manage projects or meet applicable obligations. Provider logs, cookies and identifiers may have different retention periods set by those providers. Local browser workspaces generally remain until you remove them, clear site data or use the relevant reset function. Exported files remain on your device until you delete them. Back up useful work before clearing site data. No website or storage method can guarantee complete security.</p>
    <h2>Your choices and privacy requests</h2>
    <p>Depending on applicable law, you may have rights to access, correct or delete personal information, restrict or object to processing, or withdraw consent where processing relies on it. Email us to make a request. We may need to verify your identity and may retain information when required by law. You can also control cookies through your browser and manage advertising preferences with the relevant provider.</p>
    <h2>Children and external links</h2>
    <p>The site is intended for a general audience and is not directed to children under 13. Children should not provide personal contact or roster information through the site. If you believe a child has provided personal information, please contact us. Links to other websites are governed by those websites’ policies.</p>
    <h2>Changes and contact</h2>
    <p>We may update this policy when website functions, service providers or legal requirements change. The effective date above identifies this version. For questions, write to <a href={'mailto:' + siteData.email}>{siteData.email}</a> or visit our <a href="/contact">Contact page</a>.</p>
  </>;
}

function CookieContent() {
  return <>
    <PolicyDate />
    <h2>What cookies and similar technologies are</h2>
    <p>Cookies are small pieces of data that a website or an external service may store in your browser. Web beacons, device identifiers and browser storage can also support site functions or measure activity. Local storage differs from cookies because it remains in your browser and is not automatically included with ordinary website requests.</p>
    <h2>Types of storage and identifiers</h2>
    <div className="cookie-types">
      <section><h3>Essential site operations</h3><p>Hosting and service providers may use technical information or identifiers to deliver pages, protect services and troubleshoot errors. Session-based storage may expire when you close the browser.</p></section>
      <section><h3>Functional browser storage</h3><p>Tools such as planners, trackers and the event gate can store workspaces or local profiles on your device so you can return to them. Those records can persist until you reset the tool or clear browser storage.</p></section>
      <section><h3>Advertising and measurement</h3><p>Advertising scripts are currently disabled. If advertising resumes, Google and its partners may use cookies, web beacons, IP addresses and browser or device identifiers for advertising and measurement. Advertising storage periods depend on the provider.</p></section>
    </div>
    <h2>How to manage your preferences</h2>
    <ul>
      <li>Use your browser’s privacy settings to block third-party cookies, review stored site data or delete cookies and local storage. Clearing site data can erase saved tool workspaces, so export a backup first.</li>
      <li>Manage Google personalized advertising through <a href={googleAds}>My Ad Center</a> and learn about <a href={googleAdsPolicy}>Google’s use of advertising cookies and related technologies</a>.</li>
      <li>No advertising consent selection is needed for the currently disabled advertising scripts. Before advertising resumes, we will configure the applicable consent options and a way to revisit them. Browser privacy settings and ad personalization settings have different effects and may not prevent all technical requests.</li>
      <li>Visit the relevant third-party provider’s privacy or preference pages for further choices about that provider’s use of information.</li>
    </ul>
    <p>Blocking or clearing storage may affect site features. Cookie choices do not automatically remove files that you have downloaded or exported to your device.</p>
    <h2>More information</h2>
    <p>Read our <a href="/privacy-policy">Privacy Policy</a> and <a href={googleData}>Google’s explanation of data use on partner sites</a>. For questions about this policy, contact <a href={'mailto:' + siteData.email}>{siteData.email}</a>.</p>
  </>;
}

const content = {
  '/about': { title: 'About us', lead: 'Meet Wyklive, our studio, and the people and purpose behind our free resources.', label: 'Our studio', Content: AboutContent },
  '/privacy-policy': { title: 'Privacy policy', lead: 'How information is handled when you use Wyklive’s website, articles and online tools.', label: 'Privacy & transparency', Content: PrivacyContent },
  '/cookie-policy': { title: 'Cookie policy', lead: 'Understand browser storage, advertising technologies and the choices available to you.', label: 'Privacy & transparency', Content: CookieContent },
};

export default function InformationPage({ path }) {
  const { title, lead, label, Content } = content[path];
  return (
    <article className="reading section information-page">
      <div className="wrap">
        <header className="reading-head">
          <p className="eyebrow"><span className="dash" />{label}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </header>
        <div className="prose">
          <Content />
        </div>
        <nav className="reading-footer" aria-label="Related information">
          {Object.entries(content).filter(([href]) => href !== path).map(([href, page]) => <a key={href} className="text-link" href={href}>{page.title}</a>)}
          <a className="text-link" href="/contact">Contact us</a>
        </nav>
      </div>
    </article>
  );
}
