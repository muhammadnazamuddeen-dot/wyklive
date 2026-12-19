import { useEffect, useState } from 'react';

const banner = `<!doctype html>
<html><head><style>body { margin: 0; overflow: hidden; }</style></head>
<body>
<script data-cfasync="false" type="text/javascript">
  atOptions = {
    'key' : 'b6bcfe80a3e04d6cace10c0927067db2',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" type="text/javascript" src="https://bicea.org/22/b6bcfe80a3e04d6cace10c0927067db2"></script>
</body></html>`;

export default function AdBanner() {
  // The client replaces prerendered markup. Load the banner only after that swap.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <aside className="ad-banner" aria-label="Advertisement">
      {mounted && <iframe title="Advertisement" sandbox="allow-scripts allow-popups"
        referrerPolicy="origin" width="728" height="90" srcDoc={banner} />}
    </aside>
  );
}
