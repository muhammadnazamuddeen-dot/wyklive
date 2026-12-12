const concepts = [
  {
    type: 'web',
    label: 'Web design',
    name: 'A storefront for a ceramics studio',
    word: 'Earthform',
    line: 'Objects in clay',
  },
  {
    type: 'brand',
    label: 'Brand identity',
    name: 'An identity for a neighbourhood bakery',
    word: 'Daily Loaf',
    line: 'Baked in small batches',
  },
  {
    type: 'social',
    label: 'Social media',
    name: 'A campaign for a coffee shop',
    word: 'Slow brew',
    line: 'Coffee club',
  },
  {
    type: 'search',
    label: 'Local SEO',
    name: 'A search listing for a flower shop',
    word: 'Petal House',
    line: 'Local flower studio',
  },
];
export default function WhatWeMake() {
  return (
    <section id="what-we-make" className="section work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dash" />
              What we make
            </p>
            <h2>
              Design in practice<span className="dot">.</span>
            </h2>
          </div>
          <p>
            Four studio concepts showing what we can make for your business.
          </p>
        </div>
        <div className="concept-grid">
          {concepts.map((item) => (
            <figure className="concept" key={item.type}>
              <div
                className={'concept-art art-' + item.type}
                aria-hidden="true"
              >
                <div className="specimen">
                  <small>{item.line}</small>
                  <b>{item.word}</b>
                  <i />
                </div>
              </div>
              <figcaption>
                <small>{item.label}</small>
                <h3>{item.name}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
