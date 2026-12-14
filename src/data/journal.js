import { cipherGuide } from './cipherGuide';
const posts = import.meta.glob('./posts/*.json', {
  eager: true,
  import: 'default',
});
const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const journal = [[null, cipherGuide], ...Object.entries(posts)]
  .map(([file, post]) => {
    const published =
      post.published ?? file.slice('./posts/'.length, -'.json'.length);
    const content = post.body.join('\n');
    const words = content
      .replace(/<[^>]*>/g, ' ')
      .trim()
      .split(/\s+/).length;
    return {
      title: post.title,
      slug: post.slug,
      category: post.category,
      excerpt: post.excerpt,
      thumbnail: post.thumbnail,
      imageAlt: post.imageAlt,
      imageWidth: post.imageWidth,
      imageHeight: post.imageHeight,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      modified: post.modified,
      content,
      published,
      date: dateFormat.format(new Date(published)),
      author: 'Wyklive',
      readTime: Math.max(1, Math.ceil(words / 220)) + ' min read',
    };
  })
  .sort((a, b) => b.published.localeCompare(a.published));
