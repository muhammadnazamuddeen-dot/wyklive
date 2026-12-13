import { tools } from '../data/tools';
import '../tools/tools.css';

const components = import.meta.glob('../tools/*/index.jsx', {
  eager: true,
  import: 'default',
});

export default function Tools({ path }) {
  const tool = tools.find(
    (t) => t.slug === (path === '/tool' ? 'cipherlab' : path.split('/')[2]),
  );
  const Component = tool && components['../tools/' + tool.slug + '/index.jsx'];
  return (
    <section className="wrap wy-tools">
      <div className="wt-title">
        <div>
          <a href="/tools" className="eyebrow">
            <span className="dash" /> {tool ? '← All tools' : 'Wyklive tools'}
          </a>
          <h1>
            {tool?.name || 'Free tools'}
            <span className="dot">.</span>
          </h1>
        </div>
        {tool && <p className="lead">{tool.description}</p>}
      </div>
      {tool ? (
        <Component />
      ) : (
        tools.map((t) => (
          <a
            key={t.slug}
            className="wt-list"
            href={t.slug === 'cipherlab' ? '/tool' : '/tools/' + t.slug}
          >
            <h2>{t.name} ↗</h2>
            <p className="lead">{t.description}</p>
          </a>
        ))
      )}
    </section>
  );
}
