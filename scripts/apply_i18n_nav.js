const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));

const rules = [
  { href: 'index.html', text: 'Home', key: 'nav.home' },
  { href: 'about-us.html', text: 'About', key: 'nav.about' },
  { href: 'services.html', text: 'Services', key: 'nav.services' },
  { href: 'government-grants-and-funding-programs.html', text: 'Funding Programs', key: 'nav.funding' },
  { href: 'sector-specific-expertise.html', text: 'Industries', key: 'nav.industries' },
  { href: '/sred-resources', text: 'SR&ED Knowledge', key: 'nav.blogs' }
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function patchAnchors(html, { href, text, key }) {
  const hrefEsc = escapeRegExp(href);
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<a\\s+([^>]*?href=\\"${hrefEsc}\\"[^>]*?)>\\s*${textEsc}\\s*<\\/a>`, 'gi');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<a data-i18n=\"${key}\" ${attrs}>${text}</a>`;
  });
}

function patchScheduleCta(html) {
  const re = /<a\s+([^>]*?)>\s*Schedule a Consultation\s*<\/a>/gi;
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<a data-i18n=\"cta.schedule\" ${attrs}>Schedule a Consultation</a>`;
  });
}

let updated = [];
for (const f of pages) {
  const full = path.join(root, f);
  const before = fs.readFileSync(full, 'utf8');
  let after = before;

  for (const r of rules) after = patchAnchors(after, r);
  after = patchScheduleCta(after);

  if (after !== before) {
    fs.writeFileSync(full, after, 'utf8');
    updated.push(f);
  }
}

console.log(JSON.stringify({ updatedCount: updated.length, updated }, null, 2));
