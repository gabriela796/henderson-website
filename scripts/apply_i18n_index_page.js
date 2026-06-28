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

// Hero (common patterns)
html = addKeyOnExactText(html, 'h1', 'Funding, Technology & E-Commerce Advisory', 'home.hero.title');
html = addKeyOnExactText(html, 'p', 'Henderson Consulting & Associates helps you secure government funding, deliver software and ERP projects, implement AI solutions, and grow global e-commerce operations.', 'home.hero.subtitle');

// Primary buttons often already have cta.schedule; leave.

// Section headings / value props (best-effort exact strings)
html = addKeyOnExactText(html, 'h2', 'How We Help', 'home.how.title');
html = addKeyOnExactText(html, 'p', 'Our integrated advisory and implementation services are designed to accelerate growth, improve operations, and maximize funding outcomes.', 'home.how.subtitle');

html = addKeyOnExactText(html, 'h3', 'Funding Strategy & Grant Applications', 'home.services.funding.title');
html = addKeyOnExactText(html, 'p', 'Identify, prioritize, and secure funding from federal, provincial, and regional programs.', 'home.services.funding.desc');

html = addKeyOnExactText(html, 'h3', 'SR&ED Tax Credits', 'home.services.sred.title');
html = addKeyOnExactText(html, 'p', 'Maximize SR&ED claims with compliant documentation and expert technical narratives.', 'home.services.sred.desc');

html = addKeyOnExactText(html, 'h3', 'Software, ERP & AI Delivery', 'home.services.software.title');
html = addKeyOnExactText(html, 'p', 'Plan and deliver digital projects—from ERP implementations to AI-enabled workflows.', 'home.services.software.desc');

html = addKeyOnExactText(html, 'h3', 'Global E-Commerce Growth', 'home.services.ecom.title');
html = addKeyOnExactText(html, 'p', 'Scale cross-border sales with marketplace strategy, operations, and performance marketing.', 'home.services.ecom.desc');

// Contact section
html = addKeyOnExactText(html, 'h2', 'Schedule a Consultation', 'home.contact.title');
html = addKeyOnExactText(html, 'p', 'Tell us about your business goals and we will recommend the best next steps.', 'home.contact.subtitle');

html = addKeyOnExactText(html, 'label', 'Name', 'form.name');
html = addKeyOnExactText(html, 'label', 'Email', 'form.email');
html = addKeyOnExactText(html, 'label', 'Company', 'form.company');
html = addKeyOnExactText(html, 'label', 'Message', 'form.message');

html = addPlaceholderKey(html, 'name', 'Your name', 'form.name.placeholder');
html = addPlaceholderKey(html, 'email', 'you@company.com', 'form.email.placeholder');
html = addPlaceholderKey(html, 'company', 'Company name', 'form.company.placeholder');
html = addPlaceholderKey(html, 'message', 'How can we help?', 'form.message.placeholder');

html = addKeyOnExactText(html, 'button', 'Send Message', 'form.submit');

// Footer: ensure tagline key exists if present
html = addKeyOnExactText(html, 'span', 'Funding Advisory • Software • ERP • AI • E-Commerce', 'footer.tagline');

if (html === before) {
  console.log('No changes made (strings may differ).');
} else {
  fs.writeFileSync(file, html, 'utf8');
  console.log('Patched index.html');
}
