import { Plus } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap split">
        <h2>
          Common
          <br />
          <em>questions.</em>
        </h2>
        <div className="faq-list">
          {siteData.faqs.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <Plus size={19} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
