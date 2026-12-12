// Run from the site root with node tools/check-site.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const origin = 'https://goortani.com';
const pages = ['/', '/cv/', '/contact/', '/resume/', '/resume-cto/', '/resume-master/'];
const redirects = {
  '/cv/': ['short', 'magazine', 'terminal'],
  '/resume-cto/': ['resume-cofounder', 'resume-contractor', 'resume-fde', 'resume-staff'],
};

function load(path) {
  const html = readFileSync('.' + path + 'index.html', 'utf8');
  const { document } = new JSDOM(html, { url: origin + path }).window;
  const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')];
  assert.deepEqual(sheets.map(link => link.href), [origin + '/profile.css'], path);
  assert.equal(document.querySelector('style, [style]'), null, path);
  assert.equal(document.querySelector('meta[name="theme-color"]').content, '#eef5fe', path);
  return document;
}

const documents = new Map(pages.map(path => [path, load(path)]));
function sharedMarkup(doc, selector) {
  const copy = doc.querySelector(selector).cloneNode(true);
  for (const a of copy.querySelectorAll('a')) {
    a.href = a.href;
    a.removeAttribute('aria-current');
  }
  return copy.outerHTML.replace(/>\s+</g, '><');
}

for (const [path, doc] of documents) {
  for (const selector of ['.site-header', '.site-footer']) {
    assert.equal(sharedMarkup(doc, selector), sharedMarkup(documents.get('/'), selector), path + selector);
  }
  assert.equal(doc.querySelectorAll('h1').length, 1, path);
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) JSON.parse(script.textContent);
  for (const a of doc.querySelectorAll('a[href]')) {
    const target = new URL(a.href);
    if (target.origin !== origin) continue;
    if (target.pathname.endsWith('.pdf')) {
      assert.ok(a.hasAttribute('download'), a.href);
      assert.equal(readFileSync('.' + target.pathname).toString('ascii', 0, 4), '%PDF');
      continue;
    }
    const page = documents.get(target.pathname);
    assert.ok(page, a.href);
    if (target.hash) assert.ok(page.getElementById(target.hash.slice(1)), a.href);
  }
}
for (const [destination, aliases] of Object.entries(redirects)) {
  for (const alias of aliases) {
    const doc = load('/' + alias + '/');
    const redirect = doc.querySelector('meta[http-equiv="refresh"]').content;
    assert.equal(new URL(redirect.split('url=')[1], doc.URL).href, origin + destination);
    assert.equal(doc.querySelector('a').href, origin + destination);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, origin + destination);
  }
}
console.log('Site layout, navigation, local links, PDF downloads and redirects passed.');
