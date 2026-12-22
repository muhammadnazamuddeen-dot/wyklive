import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Share2 } from 'lucide-react';
import { siteData } from '../data/siteData';
import { servicePages, servicePath } from '../data/servicePages';

export default function BlogDetail({ article }) {
  const serviceId = { Website: 'web-design', SEO: 'seo-optimization', Branding: 'branding', Marketing: 'digital-marketing' }[article.category];
  const service = servicePages.find(item => item.id === serviceId);
  // Link adjacent guides so older posts remain reachable as the journal grows.
  const peers = siteData.articles.filter(item => item.category === article.category)
  const index = peers.findIndex(item => item.slug === article.slug)
  const related = [...new Set([peers[index + 1], peers[index - 1], peers[0], peers.at(-1)])]
    .filter(item => item && item.slug !== article.slug).slice(0, 2)
  const [shareStatus, setShareStatus] = useState('');
  async function share() {
    try {
      if (navigator.share)
        await navigator.share({
          title: article.title,
          url: window.location.href,
        });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus('Link copied.');
      }
    } catch (error) {
      if (error.name !== 'AbortError')
        setShareStatus(
          'Copy the address from your browser to share this article.',
        );
    }
  }
  return (
    <article className="reading section">
      <div className="wrap">
        <div className="reading-head">
          <a href="/blog" className="text-link">
            <ArrowLeft size={16} />
            All articles
          </a>
          <p className="eyebrow">
            {article.category} / {article.readTime}
          </p>
          <h1>{article.title}</h1>
          <p className="lead">{article.excerpt}</p>
          <div className="byline">
            <span>{article.author}</span>
            {article.published ? <time dateTime={article.published}>{article.date}</time> : <span>{article.date}</span>}
            {article.modified && article.modified !== article.published && <span>Updated <time dateTime={article.modified}>{new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.modified))}</time></span>}
          </div>
        </div>
        <img
          className="reading-image"
          fetchPriority="high"
          src={article.thumbnail}
          alt={article.imageAlt || ''}
          width={article.imageWidth || 1200}
          height={article.imageHeight || 600}
        />
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
        {article.slug === 'weekly-grocery-shopping-budget' && <p className="prose">Ready to shop? <a href="/tools/grocery-budget-planner">Build a priced grocery list</a> and check each item against your spending limit.</p>}
        {article.slug === 'plan-a-one-day-trip' && <p className="prose">Traveling with friends? <a href="/tools/shared-expense-tracker">Track shared trip expenses</a> and settle transport and meal costs separately.</p>}
        {(service || related.length > 0) && <div className="prose article-takeaway">
          {service && <p>Need help putting this into practice? <a href={servicePath(service)}>Explore {service.title.toLowerCase()}</a>.</p>}
          {related.length > 0 && <><h3>Related guides</h3><ul>{related.map(item => <li key={item.slug}><a href={'/blog/' + item.slug}>{item.title}</a></li>)}</ul></>}
        </div>}
        <div className="reading-footer">
          <a
            className="text-link"
            href={
              siteData.whatsappUrl +
              '?text=' +
              encodeURIComponent(
                'Hi Nazam, I read your article “' +
                  article.title +
                  '” and would like to discuss a project.',
              )
            }
          >
            Discuss this with Nazam <ArrowUpRight size={16} />
          </a>
          <button type="button" className="text-link" onClick={share}>
            <Share2 size={16} />
            Share article
          </button>
          <span role="status">{shareStatus}</span>
        </div>
      </div>
    </article>
  );
}
