import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';

const categories = [
  'All',
  ...new Set(siteData.articles.map((article) => article.category)),
];
export default function Blog({ limit }) {
  const [category, setCategory] = useState('All');
  const articles = limit
    ? siteData.articles.slice(0, limit)
    : siteData.articles.filter(
        (article) => category === 'All' || article.category === category,
      );
  const Heading = limit ? 'h2' : 'h1';
  return (
    <section
      id="blog"
      className={'journal section' + (limit ? '' : ' standalone')}
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dash" />
              Field notes
            </p>
            <Heading>
              Studio journal<span className="dot">.</span>
            </Heading>
          </div>
          {limit ? (
            <a className="text-link" href="/blog">
              All articles <ArrowUpRight size={16} />
            </a>
          ) : (
            <p>
              Practical reading on everyday life, studies, careers, technology and small business.
            </p>
          )}
        </div>
        {!limit && (
          <div
            className="filters"
            role="group"
            aria-label="Filter articles by topic"
          >
            {categories.map((value) => (
              <button
                key={value}
                aria-pressed={value === category}
                onClick={() => setCategory(value)}
              >
                {value}
              </button>
            ))}
          </div>
        )}
        <div className="article-grid">
          {articles.map((article, index) => (
            <article className="article-card" key={article.slug}>
              <a href={'/blog/' + article.slug}>
                <img
                  src={article.thumbnail}
                  alt=""
                  loading={!limit && index === 0 ? "eager" : "lazy"}
                  width={article.imageWidth || 640}
                  height={article.imageHeight || 400}
                />
                <div className="card-meta">
                  {article.category}
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
              </a>
              <p>{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
