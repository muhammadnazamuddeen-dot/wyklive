import { useEffect, useState } from 'react';

// Keep third-party scripts outside the page and its forms.
const banner = `<!doctype html><html><head><meta name="referrer" content="origin"><style>
body { margin: 0; overflow: hidden; }
</style></head><body>
<script data-cfasync="false" src="https://afders.org/1/e62d50dc71ef1ae55167e3de338076b8"></script>
<script>
  window.atOptions = {
    'key': 'b6bcfe80a3e04d6cace10c0927067db2',
    'format': 'iframe',
    'height': 90,
    'width': 728,
    'params': {}
  };
</script>
<script data-cfasync="false" src="https://bicea.org/22/b6bcfe80a3e04d6cace10c0927067db2"></script>
<script data-cfasync="false" src="https://bicea.org/14/ba1979789bc40ce6792196cab26ac7db"></script>
</body></html>`;

export default function Advertisement() {
  // createRoot replaces prerendered markup. Mount once on the client only.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="ad-slot">
      <iframe title="Advertisement" sandbox="allow-scripts allow-popups"
        referrerPolicy="origin" width="728" height="90" srcDoc={banner} />
    </div>
  );
}
