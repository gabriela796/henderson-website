const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function ensureKeyOnA(html, href, text, key) {
  const hrefEsc = escapeRegExp(href);
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<a\\s+([^>]*?href=\\"${hrefEsc}\\"[^>]*?)>\\s*${textEsc}\\s*<\\/a>`, 'gi');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<a data-i18n=\"${key}\" ${attrs}>${text}</a>`;
  });
}

function ensureKeyOnHeading(html, tag, text, key) {
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<${tag}([^>]*)>\\s*${textEsc}\\s*<\\/${tag}>`, 'gi');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<${tag} data-i18n=\"${key}\"${attrs}>${text}</${tag}>`;
  });
}

function ensureKeyOnSpan(html, text, key) {
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<span([^>]*)>\\s*${textEsc}\\s*<\\/span>`, 'gi');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<span data-i18n=\"${key}\"${attrs}>${text}</span>`;
  });
}

function ensureKeyOnP(html, text, key) {
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<p([^>]*)>\\s*${textEsc}\\s*<\\/p>`, 'gi');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<p data-i18n=\"${key}\"${attrs}>${text}</p>`;
  });
}

function patchFile(filePath) {
  const before = fs.readFileSync(filePath, 'utf8');
  let after = before;

  // Footer headings
  after = ensureKeyOnHeading(after, 'h4', 'Services', 'footer.services');
  after = ensureKeyOnHeading(after, 'h4', 'Company', 'footer.company');

  // Footer links (common)
  after = ensureKeyOnA(after, 'services.html', 'Services Overview', 'footer.services_overview');
  after = ensureKeyOnA(after, 'scientific-research-and-experimental-development-tax-credits.html', 'SR&ED Advisory', 'footer.sred');
  after = ensureKeyOnA(after, 'build-integrate-and-modernize-the-systems-your-business-depends-on.html', 'Software Development, ERP & AI', 'footer.software');
  after = ensureKeyOnA(after, 'launch-scale-and-optimize-your-international-online-business.html', 'Global E-Commerce', 'footer.ecommerce');

  after = ensureKeyOnA(after, 'government-grants-and-funding-programs.html', 'Funding Programs', 'footer.funding');
  after = ensureKeyOnA(after, 'sector-specific-expertise.html', 'Industries', 'footer.industries');
  after = ensureKeyOnA(after, 'about-us.html', 'About Us', 'footer.about');
  after = ensureKeyOnA(after, '/sred-resources', 'SR&ED Knowledge', 'footer.blogs');
  after = ensureKeyOnA(after, 'index.html#contact', 'Contact', 'footer.contact');
  after = ensureKeyOnA(after, 'privacy.html', 'Privacy Policy', 'footer.privacy');
  after = ensureKeyOnA(after, 'terms.html', 'Terms of Service', 'footer.terms');

  // Footer copyright
  after = ensureKeyOnP(after, '© 2014–2026 Henderson Consulting & Associates. All rights reserved.', 'footer.copyright');

  // Breadcrumb common
  after = ensureKeyOnSpan(after, 'Services', 'nav.services');
  after = ensureKeyOnSpan(after, 'Funding Programs', 'nav.funding');
  after = ensureKeyOnSpan(after, 'Industries', 'nav.industries');
  after = ensureKeyOnSpan(after, 'SR&ED Knowledge', 'nav.blogs');
  after = ensureKeyOnSpan(after, 'About', 'nav.about');

  // Breadcrumb Home link
  after = ensureKeyOnA(after, 'index.html', 'Home', 'nav.home');

  return { before, after };
}

let updated = [];
for (const f of pages) {
  const full = path.join(root, f);
  const { before, after } = patchFile(full);
  if (after !== before) {
    fs.writeFileSync(full, after, 'utf8');
    updated.push(f);
  }
}

console.log(JSON.stringify({ updatedCount: updated.length, updated }, null, 2));
