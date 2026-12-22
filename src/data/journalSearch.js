// All guides remain in the initial HTML; filtering only affects the local view.
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function filterJournal(articles, category, query) {
  const terms = normalize(query).split(' ').filter(Boolean);
  return articles.filter(article => {
    if (category !== 'All' && category !== article.category) return false;
    const searchable = normalize([article.title, article.category, article.excerpt].join(' '));
    return terms.every(term => searchable.includes(term));
  });
}
