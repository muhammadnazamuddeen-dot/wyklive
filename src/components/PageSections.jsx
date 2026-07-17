import React from 'react';
import { CheckCircle2, Cpu, Globe, ShieldCheck, Zap, Award, Terminal, Layers, Send, Clock, MapPin, Sparkles, ArrowRight, Code2, Rocket, BarChart3, Users } from 'lucide-react';
import { siteData } from '../data/siteData';

/* =========================================================================
   CAPABILITIES EXPANSION: Methodology & Tech Stack
   ========================================================================= */
export function CapabilitiesExpansion({ setActiveTab }) {
  const steps = [
    {
      step: "01",
      title: "Discovery & Strategic Blueprint",
      desc: "We analyze your business objectives, target audience, and competitor landscape to engineer a bulletproof digital roadmap and architecture blueprint.",
      icon: Terminal
    },
    {
      step: "02",
      title: "UI/UX Pro Max Architecture",
      desc: "Our design team crafts bespoke, high-converting visual systems with dynamic micro-animations, glassmorphism, and intuitive user journeys.",
      icon: Layers
    },
    {
      step: "03",
      title: "High-Speed Engineering",
      desc: "We develop blazing-fast web applications using React 19, Vite, Next.js, and clean code principles, guaranteeing 99/100 PageSpeed benchmarks.",
      icon: Zap
    },
    {
      step: "04",
      title: "SEO Dominance & Scaling",
      desc: "Rigorous technical audits, semantic markup, and aggressive organic growth strategies launch your brand directly to the top of global search engines.",
      icon: Rocket
    }
  ];

  const techStack = [
    { name: "React / Next.js", category: "Core Frontend Architecture", badge: "Sub-Second Load" },
    { name: "Vite & Tailwind CSS", category: "Modern Build & Styling", badge: "Instant HMR" },
    { name: "Framer Motion", category: "Micro-Animations & UI Dynamics", badge: "60 FPS Fluid" },
    { name: "Node.js & Python AI", category: "Backend & Intelligence Integration", badge: "Enterprise Grade" },
    { name: "Technical SEO & Schema", category: "Search Dominance & Core Web Vitals", badge: "99+ Benchmark" },
    { name: "Web3Forms & EmailJS", category: "Real-Time Executive Consultation", badge: "Zero Latency" }
  ];

  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        {/* 4-Stage Delivery Blueprint */}
        <div className="section-header" style={{ marginTop: '3rem' }}>
          <div className="minimal-badge">Our Blueprint</div>
          <h2>The 4-Stage Executive Delivery Framework</h2>
          <p>
            How we take complex digital ambitions and engineer high-performance, scalable realities with clinical precision.
          </p>
        </div>

        <div className="grid-4" style={{ gap: '1.75rem', marginBottom: '5rem' }}>
          {steps.map((st, i) => {
            const IconComp = st.icon;
            return (
              <div key={i} className="agency-card agency-card-top-accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconComp size={24} />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--border-color)' }}>
                      {st.step}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.8rem', color: 'var(--text-main)' }}>{st.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technology Stack & Standards */}
        <div className="agency-card" style={{ background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)', padding: '3.5rem 2.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              <Code2 size={16} />
              <span>Technology Arsenal</span>
            </div>
            <h3 style={{ fontSize: '2.1rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Built on Modern, State-of-the-Art Foundations</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.7 }}>
              We reject outdated legacy systems and bloated templates. Every application is engineered from scratch using industry-leading modern frameworks.
            </p>
          </div>

          <div className="grid-3" style={{ gap: '1.5rem' }}>
            {techStack.map((ts, idx) => (
              <div key={idx} style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.15rem', color: 'var(--text-main)', fontWeight: 700 }}>{ts.name}</h4>
                    <span style={{ fontSize: '0.74rem', background: 'var(--primary-subtle)', color: 'var(--primary)', padding: '0.25rem 0.65rem', borderRadius: '9999px', fontWeight: 600, border: '1px solid var(--primary-border)' }}>
                      {ts.badge}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem' }}>{ts.category}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              onClick={() => { setActiveTab('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-primary"
              style={{ padding: '0.85rem 2rem', fontSize: '1rem', display: 'inline-flex' }}
            >
              <span>See Our Stack in Action</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   PORTFOLIO EXPANSION: Impact & Benchmarks
   ========================================================================= */
export function PortfolioExpansion({ setActiveTab }) {
  const metrics = [
    { title: "Sub-Second Response", stat: "0.8s", desc: "Average initial page load speed across all custom web applications delivered by Wyklive." },
    { title: "Organic Growth Factor", stat: "+340%", desc: "Average surge in high-intent search engine leads within 90 days of SEO deployment." },
    { title: "Core Web Vitals", stat: "99/100", desc: "Consistently scoring maximum performance and accessibility benchmarks on Google PageSpeed." },
    { title: "Client Retention", stat: "100%", desc: "Long-term partnership satisfaction rate across startups, enterprises, and global brands." }
  ];

  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <div className="section-header" style={{ marginTop: '3rem' }}>
          <div className="minimal-badge">Executive Metrics</div>
          <h2>Measurable ROI & Engineering Dominance</h2>
          <p>
            We don't measure success by aesthetics alone. Every digital product we release is audited against strict commercial and technical KPIs.
          </p>
        </div>

        <div className="grid-4" style={{ gap: '1.75rem', marginBottom: '4.5rem' }}>
          {metrics.map((m, idx) => (
            <div key={idx} className="agency-card" style={{ textAlign: 'center', padding: '2.2rem 1.5rem' }}>
              <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem', lineHeight: 1 }}>
                {m.stat}
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                {m.title}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Start Your Custom Build CTA Banner */}
        <div className="agency-card agency-card-top-accent" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', padding: '3rem 2.5rem' }}>
          <div style={{ maxWidth: '600px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <Sparkles size={16} />
              <span>Ready for Next-Level Architecture?</span>
            </div>
            <h3 style={{ fontSize: '1.9rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>Let's Build Your Flagship Case Study</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7 }}>
              Schedule a direct consultation with CEO Muhammad Nazam Ud deen and receive a customized technical proposal for your brand.
            </p>
          </div>
          <button
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-primary"
            style={{ padding: '1rem 2.2rem', fontSize: '1.02rem', flexShrink: 0 }}
          >
            <span>Initiate Project Brief</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   ABOUT EXPANSION: Global Footprint & Core Pillars
   ========================================================================= */
export function AboutExpansion({ setActiveTab }) {
  const pillars = [
    { title: "Uncompromising Speed", desc: "We optimize every line of code, asset bundle, and database query to ensure instant loading across all devices worldwide." },
    { title: "Bespoke Aesthetics", desc: "Every visual element, gradient, and animation is tailored specifically to elevate your brand prestige and authority." },
    { title: "Strategic Transparency", desc: "Direct communication channels, regular executive updates, and clear timelines from project kickoff to final deployment." },
    { title: "Global Scale", desc: "Headquartered in Gujrat, Pakistan, with seamless 24/7 delivery pipelines serving clients in North America, Europe, and GCC." }
  ];

  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <div className="section-header" style={{ marginTop: '3rem' }}>
          <div className="minimal-badge">Our Pillars</div>
          <h2>The Wyklive Engineering Philosophy</h2>
          <p>
            Why hundreds of ambitious founders and global enterprises entrust their core digital assets to our strategy team.
          </p>
        </div>

        <div className="grid-4" style={{ gap: '1.75rem', marginBottom: '4.5rem' }}>
          {pillars.map((pl, i) => (
            <div key={i} className="agency-card agency-card-top-accent" style={{ padding: '2rem 1.6rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <CheckCircle2 size={22} />
              </div>
              <h3 style={{ fontSize: '1.28rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>{pl.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                {pl.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Global Operations Map & HQ Highlight */}
        <div className="agency-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2.5rem', background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)', padding: '3rem 2.5rem' }}>
          <div style={{ maxWidth: '580px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.88rem', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              <Globe size={18} />
              <span>International Delivery Channels</span>
            </div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Headquartered in Gujrat, Serving the World</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              CEO Muhammad Nazam Ud deen oversees our core engineering lab in Gujrat, Pakistan, while maintaining synchronized communication schedules for international time zones across USA, Canada, UK, and UAE.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <MapPin size={17} color="var(--primary)" />
                <span>Gujrat HQ (Pakistan)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <Clock size={17} color="var(--primary)" />
                <span>24/7 Priority SLA</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: '1 1 280px' }}>
            <button
              onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-primary"
              style={{ padding: '1rem 1.8rem', justifyContent: 'center', fontSize: '1rem' }}
            >
              <span>Schedule CEO Consultation</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-secondary"
              style={{ padding: '1rem 1.8rem', justifyContent: 'center', fontSize: '1rem' }}
            >
              <span>Explore Our Capabilities</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   INSIGHTS EXPANSION: Executive Intelligence Subscription
   ========================================================================= */
export function BlogExpansion({ setActiveTab }) {
  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <div className="agency-card agency-card-top-accent" style={{ padding: '3.5rem 2.5rem', textAlign: 'center', maxWidth: '900px', margin: '3rem auto 0 auto' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.4rem auto', border: '1px solid var(--primary-border)' }}>
            <Sparkles size={28} />
          </div>
          <h3 style={{ fontSize: '2.1rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Subscribe to Executive Engineering Memos</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.04rem', lineHeight: 1.7, maxWidth: '620px', margin: '0 auto 2.2rem auto' }}>
            Receive exclusive breakdowns on Next.js performance optimizations, Google search algorithm shifts, and high-conversion UI architecture directly from our research team.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '500px', margin: '0 auto' }}>
            <input
              type="email"
              placeholder="Enter your executive email..."
              style={{
                flex: '1 1 240px', padding: '0.85rem 1.25rem', borderRadius: '8px',
                background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none'
              }}
            />
            <button
              onClick={() => alert("Thank you for subscribing! You will receive our next engineering memo.")}
              className="btn-primary"
              style={{ padding: '0.85rem 1.8rem', fontSize: '0.96rem', flexShrink: 0 }}
            >
              <span>Subscribe Free</span>
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Quick Consultation CTA */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.96rem', marginBottom: '1.2rem' }}>Have a custom project that requires aggressive technical dominance?</p>
          <button
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-secondary"
            style={{ padding: '0.8rem 1.8rem', fontSize: '0.94rem' }}
          >
            <span>Connect with CEO Muhammad Nazam Ud deen</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   TESTIMONIALS EXPANSION: Client Guarantee & Benchmarks
   ========================================================================= */
export function TestimonialsExpansion({ setActiveTab }) {
  const guarantees = [
    { title: "100% Custom Engineering", desc: "No pre-made templates or generic themes. Every component is crafted by hand for maximum speed and uniqueness." },
    { title: "Under 2 Hours SLA", desc: "Priority 24/7 technical support and rapid response times for all active client projects globally." },
    { title: "Fixed Price & Timeline Guarantees", desc: "Clear project milestones with zero hidden fees, delivered precisely on our committed delivery schedule." }
  ];

  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <div className="section-header" style={{ marginTop: '3rem' }}>
          <div className="minimal-badge">Our Commitment</div>
          <h2>The Wyklive Client Guarantee</h2>
          <p>
            When you partner with Wyklive, your project is backed by clinical technical discipline and ironclad delivery protocols.
          </p>
        </div>

        <div className="grid-3" style={{ gap: '1.75rem', marginBottom: '4.5rem' }}>
          {guarantees.map((g, i) => (
            <div key={i} className="agency-card agency-card-top-accent" style={{ padding: '2.2rem 1.6rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <ShieldCheck size={24} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.8rem', color: 'var(--text-main)' }}>{g.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                {g.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '2.5rem', background: 'var(--surface-color)', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>Ready to Experience Executive Digital Engineering?</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 1.8rem auto' }}>
            Submit your project requirements today and let our strategy team prepare a comprehensive architectural proposal.
          </p>
          <button
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-primary"
            style={{ padding: '0.95rem 2.2rem', fontSize: '1rem' }}
          >
            <span>Initiate Project Brief</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   CONTACT EXPANSION: Onboarding Protocol & Global SLA
   ========================================================================= */
export function ContactExpansion({ setActiveTab }) {
  const steps = [
    { num: "Step 1", title: "Brief Submission", desc: "You submit your goals via our Web3Forms brief above or reach out directly on WhatsApp." },
    { num: "Step 2", title: "Executive Consultation", desc: "CEO Muhammad Nazam Ud deen or our lead strategist reviews your scope within 2 hours." },
    { num: "Step 3", title: "Architectural Proposal", desc: "We deliver a detailed technical roadmap, exact cost estimate, and milestone timeline." },
    { num: "Step 4", title: "Rapid Engineering & Launch", desc: "We initiate development with weekly executive demos until sub-second deployment." }
  ];

  return (
    <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
      <div className="container">
        
        <div className="section-header" style={{ marginTop: '3rem' }}>
          <div className="minimal-badge">Onboarding Protocol</div>
          <h2>What Happens After You Reach Out?</h2>
          <p>
            Our seamless 4-step onboarding journey designed for busy executive leaders and high-growth founders.
          </p>
        </div>

        <div className="grid-4" style={{ gap: '1.75rem', marginBottom: '4.5rem' }}>
          {steps.map((s, idx) => (
            <div key={idx} className="agency-card" style={{ padding: '2rem 1.5rem', position: 'relative' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '0.3rem 0.8rem', borderRadius: '9999px', display: 'inline-block', marginBottom: '1.25rem', border: '1px solid var(--primary-border)' }}>
                {s.num}
              </span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => { setActiveTab('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-secondary"
            style={{ padding: '0.85rem 2rem', fontSize: '0.96rem' }}
          >
            <span>Explore Selected Case Studies</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
