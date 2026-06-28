const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'index.html');

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function addKeyOnExactText(html, tag, text, key) {
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<${tag}([^>]*)>\\s*${textEsc}\\s*<\\/${tag}>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<${tag} data-i18n=\"${key}\"${attrs}>${text}</${tag}>`;
  });
}

function addKeyOnAByHref(html, href, innerText, key) {
  const hrefEsc = escapeRegExp(href);
  const textEsc = escapeRegExp(innerText);
  const re = new RegExp(`<a\\s+([^>]*?href=\"${hrefEsc}\"[^>]*?)>\\s*${textEsc}\\s*<\\/a>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<a data-i18n=\"${key}\" ${attrs}>${innerText}</a>`;
  });
}

function addKeyOnPWithClass(html, classFragment, text, key) {
  const textEsc = escapeRegExp(text);
  const clsEsc = escapeRegExp(classFragment);
  const re = new RegExp(`<p([^>]*class=\"[^\"]*${clsEsc}[^\"]*\"[^>]*)>\\s*${textEsc}\\s*<\\/p>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<p data-i18n=\"${key}\"${attrs}>${text}</p>`;
  });
}

function addPlaceholderKey(html, inputId, placeholderText, key) {
  const phEsc = escapeRegExp(placeholderText);
  const re = new RegExp(`(<input[^>]*id=\"${escapeRegExp(inputId)}\"[^>]*?)\\splaceholder=\"${phEsc}\"`, 'g');
  return html.replace(re, (m, start) => {
    if (/data-i18n-placeholder\s*=/.test(m)) return m;
    return `${start} data-i18n-placeholder=\"${key}\" placeholder=\"${placeholderText}\"`;
  });
}

let html = fs.readFileSync(file, 'utf8');
const before = html;

// Hero
html = addKeyOnExactText(html, 'p', 'Funding, Technology, and Growth Advisory', 'home.hero.kicker');
html = addKeyOnExactText(html, 'h1', 'Strategic Support for SR&ED Funding, Software, ERP, AI, and Global E-Commerce', 'home.hero.title');
html = addKeyOnExactText(html, 'p', 'We help businesses secure funding, deliver software initiatives, implement ERP systems, build AI applications, and expand through global e-commerce with practical execution support.', 'home.hero.subtitle');

// Hero buttons
html = addKeyOnAByHref(html, '#services', 'Our Services', 'home.hero.services');

// Credentials bar
html = addKeyOnPWithClass(html, 'text-navy-600 text-sm font-medium uppercase tracking-wide', 'Funding Secured', 'home.cred.funding_secured');
html = addKeyOnPWithClass(html, 'text-navy-600 text-sm font-medium uppercase tracking-wide', 'Approval Rate', 'home.cred.approval_rate');
html = addKeyOnPWithClass(html, 'text-navy-600 text-sm font-medium uppercase tracking-wide', 'Years Experience', 'home.cred.years_experience');
html = addKeyOnPWithClass(html, 'text-navy-600 text-sm font-medium uppercase tracking-wide', 'Clients Served', 'home.cred.clients_served');

// About section
html = addKeyOnExactText(html, 'p', 'About Our Firm', 'home.about.kicker');
html = addKeyOnExactText(html, 'h2', 'A Trusted Partner for Growth, Technology, and Expansion', 'home.about.title');
html = addKeyOnExactText(html, 'p', 'Henderson Consulting & Associates is an advisory and implementation firm supporting businesses across funding strategy, software delivery, ERP implementation, AI applications, and global e-commerce growth.', 'home.about.p1');
html = addKeyOnExactText(html, 'p', 'Our team combines financial, operational, and technical perspectives to support clients through complex initiatives that require both strategic planning and practical execution.', 'home.about.p2');

// Contact form labels/placeholders/buttons (common)
html = addKeyOnExactText(html, 'label', 'Name', 'form.name');
html = addKeyOnExactText(html, 'label', 'Email', 'form.email');
html = addKeyOnExactText(html, 'label', 'Company', 'form.company');
html = addKeyOnExactText(html, 'label', 'Message', 'form.message');

html = addPlaceholderKey(html, 'name', 'Your name', 'form.name.placeholder');
html = addPlaceholderKey(html, 'email', 'you@company.com', 'form.email.placeholder');
html = addPlaceholderKey(html, 'company', 'Company name', 'form.company.placeholder');
html = addPlaceholderKey(html, 'message', 'How can we help?', 'form.message.placeholder');

html = addKeyOnExactText(html, 'button', 'Send Message', 'form.submit');

// Footer tagline key (if present)
html = addKeyOnExactText(html, 'span', 'Funding Advisory • Software • ERP • AI • E-Commerce', 'footer.tagline');

if (html === before) {
  console.log('No changes made (already patched or strings differ).');
} else {
  fs.writeFileSync(file, html, 'utf8');
  console.log('Patched index.html');
}
