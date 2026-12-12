import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Share2 } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function BlogDetail({ article }) {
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
            <span>{article.date}</span>
          </div>
        </div>
        <img
          className="reading-image"
          src={article.thumbnail}
          alt=""
          width="1200"
          height="600"
        />
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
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
