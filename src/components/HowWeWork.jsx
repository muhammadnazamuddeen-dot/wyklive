const steps = [
  [
    'Discovery',
    'On a free call, we discuss your customers, what you need and your budget. You get a scope and price before work begins.',
  ],
  [
    'Design together',
    'We show you a first draft. You tell us what feels right and what needs to change while there is still room to explore.',
  ],
  [
    'Launch & support',
    'We prepare your final files or publish your site, walk you through the handover and help with updates after launch.',
  ],
];
export default function HowWeWork() {
  return (
    <section className="section" id="how-we-work">
      <div className="wrap">
        <div className="section-head">
          <h2>
            How we work<span className="dot">.</span>
          </h2>
        </div>
        <ol className="steps">
          {steps.map(([title, desc]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
