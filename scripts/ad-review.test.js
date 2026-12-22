import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('AdSense ownership stays verifiable without loading advertising code', () => {
  assert.match(read('index.html'), /<meta name="google-adsense-account" content="ca-pub-8164902953755207"\s*\/>/);
  assert.doesNotMatch(read('index.html'), /adsbygoogle\.js/);
  assert.doesNotMatch(read('src/App.jsx'), /AdBanner/);
  assert.equal(existsSync(new URL('../src/components/AdBanner.jsx', import.meta.url)), false);
  assert.equal(read('public/ads.txt'), 'google.com, pub-8164902953755207, DIRECT, f08c47fec0942fa0\n');
});

test('Firebase can return the static not-found page instead of rewriting unknown addresses to the homepage', () => {
  const { hosting } = JSON.parse(read('firebase.json'));
  assert.equal(hosting.cleanUrls, true);
  assert.ok(!hosting.rewrites?.some(rule => rule.source === '**'));
  assert.match(read('public/404.html'), /name="robots" content="noindex,follow"/);
  assert.ok(hosting.redirects.some(rule => rule.destination === '/tools/gpa-calculator'));
});
