import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { siteData } from '../data/siteData';
import { filterJournal } from '../data/journalSearch';

const categories = [
  'All',
  ...new Set(siteData.articles.map((article) => article.category)),
];
export default function Blog({ limit }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const reset = () => { setQuery(''); setCategory('All'); };
  const articles = limit
    ? siteData.articles.slice(0, limit)
    : filterJournal(siteData.articles, category, query);
  const Heading = limit ? 'h2' : 'h1';
  const CardHeading = limit ? 'h3' : 'h2';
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
          <>
          <div className="journal-search">
            <label htmlFor="journal-query"><Search size={18} aria-hidden="true" /> Search articles</label>
            <input id="journal-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by topic or keyword" />
            <button type="button" onClick={reset} disabled={!query && category === 'All'}>Clear filters</button>
          </div>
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
          <p className="journal-count" role="status">{articles.length} of {siteData.articles.length} articles</p>
          </>
        )}
        {!articles.length && <p className="journal-empty">No matching articles. Try a different search or <button type="button" onClick={reset}>show all articles</button>.</p>}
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
                <CardHeading>{article.title}</CardHeading>
              </a>
              <p>{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
