import { useEffect, useState } from 'react';

// Keep third-party scripts outside the page and its forms.
const banner = `<!doctype html><html><head><style>
body { margin: 0; overflow: hidden; }
</style></head><body>
<script data-cfasync="false" src="https://afders.org/1/e62d50dc71ef1ae55167e3de338076b8"></script>
</body></html>`;

export default function Advertisement() {
  // createRoot replaces prerendered markup. Mount once on the client only.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="ad-slot">
      <iframe title="Advertisement" sandbox="allow-scripts allow-popups"
        referrerPolicy="no-referrer" width="728" height="90" srcDoc={banner} />
    </div>
  );
}
