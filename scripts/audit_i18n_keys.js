/* Audit data-i18n/data-i18n-placeholder keys used in HTML pages vs keys defined in js/i18n.js */
const fs = require('fs');
const path = require('path');

const pages = [
  'about-us.html',
  'blogs.html',
  'launch-scale-and-optimize-your-international-online-business.html',
  'government-grants-and-funding-programs.html',
  'index.html',
  'sector-specific-expertise.html',
  'privacy.html',
  'services.html',
  'build-integrate-and-modernize-the-systems-your-business-depends-on.html',
  'scientific-research-and-experimental-development-tax-credits.html',
  'terms.html'
];

function extractKeys(html) {
  const keys = [...html.matchAll(/\bdata-i18n\s*=\s*"([^"]+)"/g)].map(m => m[1]);
  const placeholders = [...html.matchAll(/\bdata-i18n-placeholder\s*=\s*"([^"]+)"/g)].map(m => m[1]);
  return { keys: new Set(keys), placeholders: new Set(placeholders) };
}

const i18nPath = path.join(process.cwd(), 'js', 'i18n.js');
const i18nText = fs.readFileSync(i18nPath, 'utf8');

function keyInDict(k) {
  // Conservative presence check (string literal occurrence). This does not guarantee both en/zh exist,
  // but it flags completely missing keys.
  return i18nText.includes(`'${k}'`) || i18nText.includes(`\"${k}\"`);
}

let totalI18nAttrs = 0;
let missing = [];

for (const page of pages) {
  const htmlPath = path.join(process.cwd(), page);
  const html = fs.readFileSync(htmlPath, 'utf8');
  const { keys, placeholders } = extractKeys(html);

  for (const k of keys) {
    totalI18nAttrs++;
    if (!keyInDict(k)) missing.push({ page, type: 'text', key: k });
  }
  for (const k of placeholders) {
    if (!keyInDict(k)) missing.push({ page, type: 'placeholder', key: k });
  }
}

console.log(JSON.stringify({
  pages: pages.length,
  totalDataI18nAttrs: totalI18nAttrs,
  missingCount: missing.length,
  missing: missing.slice(0, 200)
}, null, 2));
