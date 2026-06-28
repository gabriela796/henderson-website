const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'index.html');

function addKeyOnExactTagText(html, tag, text, key) {
  const esc = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${tag}([^>]*)>\\s*${esc}\\s*<\\/${tag}>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<${tag} data-i18n=\"${key}\"${attrs}>${text}</${tag}>`;
  });
}

let html = fs.readFileSync(file, 'utf8');
const before = html;

// Fix common mojibake (keep it conservative)
html = html
  .replace(/\u00a0/g, ' ')
  .replace(/\u00c2\u00a9/g, '©')
  .replace(/\u00e2\u0080\u00a2/g, '•');

// Fix apostrophe wrong char if any
html = html.replace(/\u2019/g, "'");

// Tag industries cards
const industries = [
  { t: 'Software & Technology', k: 'home.industries.card.software.title' },
  { t: 'Advanced Manufacturing', k: 'home.industries.card.manufacturing.title' },
  { t: 'Life Sciences', k: 'home.industries.card.lifesciences.title' },
  { t: 'Clean Technology', k: 'home.industries.card.cleantech.title' },
  { t: 'Food & Agriculture', k: 'home.industries.card.food.title' },
  { t: 'Aerospace & Defense', k: 'home.industries.card.aerospace.title' },
  { t: 'Financial Services', k: 'home.industries.card.financial.title' },
  { t: 'Construction & Engineering', k: 'home.industries.card.construction.title' },
];
const industryDescs = [
  { t: 'Custom development, SaaS platforms, AI/ML applications', k: 'home.industries.card.software.desc' },
  { t: 'Process innovation, automation, materials development', k: 'home.industries.card.manufacturing.desc' },
  { t: 'Medical devices, pharmaceuticals, biotech research', k: 'home.industries.card.lifesciences.desc' },
  { t: 'Renewable energy, sustainability, environmental tech', k: 'home.industries.card.cleantech.desc' },
  { t: 'Food processing, AgTech, nutritional science', k: 'home.industries.card.food.desc' },
  { t: 'Aviation systems, defense technologies, space tech', k: 'home.industries.card.aerospace.desc' },
  { t: 'FinTech, blockchain, payment systems', k: 'home.industries.card.financial.desc' },
  { t: 'Building technologies, civil engineering, materials', k: 'home.industries.card.construction.desc' },
];
for (const it of industries) html = addKeyOnExactTagText(html, 'h3', it.t, it.k);
for (const it of industryDescs) html = addKeyOnExactTagText(html, 'p', it.t, it.k);

// View all industries cta
html = addKeyOnExactTagText(html, 'a', 'View All Industries', 'home.industries.cta');

// Our clients
html = addKeyOnExactTagText(html, 'p', 'Our Clients', 'home.clients.kicker');
html = addKeyOnExactTagText(html, 'h2', 'Trusted by Leading Organizations', 'home.clients.title');

// Why Henderson
html = addKeyOnExactTagText(html, 'p', 'Why Henderson', 'home.why.kicker');
html = addKeyOnExactTagText(html, 'h4', 'Multidisciplinary Expertise', 'home.why.b1.title');
html = addKeyOnExactTagText(html, 'p', 'Our team includes CPAs, P.Engs, and technical specialists who collaborate to address both the financial and technical aspects of your claim.', 'home.why.b1.desc');
html = addKeyOnExactTagText(html, 'h4', 'Audit-Ready Documentation', 'home.why.b2.title');
html = addKeyOnExactTagText(html, 'p', 'Every claim we prepare is built to withstand CRA scrutiny. We provide complete audit defense support at no additional cost.', 'home.why.b2.desc');
html = addKeyOnExactTagText(html, 'h4', 'Aligned Interests', 'home.why.b3.title');
html = addKeyOnExactTagText(html, 'p', "Our fee structure ensures we only succeed when you do. We're invested in maximizing your recovery while maintaining compliance.", 'home.why.b3.desc');
html = addKeyOnExactTagText(html, 'h4', 'Comprehensive Program Coverage', 'home.why.b4.title');
html = addKeyOnExactTagText(html, 'p', "We assess eligibility across 50+ federal and provincial programs to ensure you're accessing every available funding opportunity.", 'home.why.b4.desc');

// Credentials
html = addKeyOnExactTagText(html, 'h3', 'Professional Credentials', 'home.creds.title');
html = addKeyOnExactTagText(html, 'p', 'Chartered Professional Accountants', 'home.creds.cpa.title');
html = addKeyOnExactTagText(html, 'p', 'Licensed financial advisors', 'home.creds.cpa.desc');
html = addKeyOnExactTagText(html, 'p', 'Professional Engineers', 'home.creds.peng.title');
html = addKeyOnExactTagText(html, 'p', 'Technical evaluation specialists', 'home.creds.peng.desc');
html = addKeyOnExactTagText(html, 'p', 'SR&ED Certified Practitioners', 'home.creds.sred.title');
html = addKeyOnExactTagText(html, 'p', 'Specialized training and certification', 'home.creds.sred.desc');
html = addKeyOnExactTagText(html, 'p', 'Member of', 'home.creds.memberof');

// CTA with image
html = addKeyOnExactTagText(html, 'p', 'Ready to Get Started?', 'home.cta.kicker');
html = addKeyOnExactTagText(html, 'h2', "Let's Discuss Your Business Priorities", 'home.cta.title');
html = addKeyOnExactTagText(html, 'p', 'Our complimentary initial consultation provides a practical overview of the service paths that fit your business. We can assess funding priorities, technology initiatives, operating needs, and expansion goals in one discussion.', 'home.cta.desc');
html = addKeyOnExactTagText(html, 'li', 'Confidential, no-obligation discussion', 'home.cta.b1');
html = addKeyOnExactTagText(html, 'li', 'Preliminary eligibility assessment', 'home.cta.b2');
html = addKeyOnExactTagText(html, 'li', 'Clear explanation of next steps', 'home.cta.b3');
html = addKeyOnExactTagText(html, 'a', 'Schedule Your Consultation', 'home.cta.button');

// Contact section
html = addKeyOnExactTagText(html, 'span', 'Complimentary initial consultation', 'home.contact.kicker');
html = addKeyOnExactTagText(html, 'h2', "Let's Talk About Your Next Initiative", 'home.contact.title');
html = addKeyOnExactTagText(html, 'p', "Whether you're planning a funding strategy, software initiative, ERP rollout,\n        AI application, or e-commerce expansion, our team is happy to start the conversation.", 'home.contact.subtitle');
html = addKeyOnExactTagText(html, 'h3', 'Schedule a Meeting by Email', 'home.contact.email_title');
html = addKeyOnExactTagText(html, 'p', "Send us a brief note about your organization and current priorities, and we'll follow up\n          to arrange a meeting at a time that works for you.", 'home.contact.email_desc');
html = addKeyOnExactTagText(html, 'span', '100% Confidential', 'home.contact.trust1');
html = addKeyOnExactTagText(html, 'span', 'Senior-level advisors', 'home.contact.trust2');
html = addKeyOnExactTagText(html, 'span', 'No obligation', 'home.contact.trust3');

// Footer: description lines and contact link
html = addKeyOnExactTagText(html, 'p', 'Henderson Consulting & Associates supports Canadian businesses with funding advisory, technology delivery, ERP implementation, AI applications, and global e-commerce execution.', 'footer.blurb');
html = addKeyOnExactTagText(html, 'p', 'Serving clients across Canada and international growth markets.', 'footer.blurb2');

// Footer links
html = html.replace(/<a href="#contact" class="text-navy-300 hover:text-white transition">Contact<\/a>/g, '<a data-i18n="footer.contact" href="#contact" class="text-navy-300 hover:text-white transition">Contact</a>');
html = html.replace(/<a href="sred\.html" class="text-navy-300 hover:text-white transition">SR&amp;ED Advisory<\/a>/g, '<a data-i18n="footer.sred" href="scientific-research-and-experimental-development-tax-credits.html" class="text-navy-300 hover:text-white transition">SR&amp;ED Advisory</a>');
html = html.replace(/<a href="software-development\.html" class="text-navy-300 hover:text-white transition">Software Development, ERP &amp; AI<\/a>/g, '<a data-i18n="footer.software" href="build-integrate-and-modernize-the-systems-your-business-depends-on.html" class="text-navy-300 hover:text-white transition">Software Development, ERP &amp; AI</a>');

// Fix footer copyright mojibake if present
html = html.replace(/\u00c2\u00a9/g, '©');

// Keep program list English but fix bullet if mojibake
html = html.replace(/SR&ED \u00e2\u0080\u00a2 IRAP \u00e2\u0080\u00a2 CanExport \u00e2\u0080\u00a2 FedDev Ontario/g, 'SR&ED • IRAP • CanExport • FedDev Ontario');

if (html !== before) {
  fs.writeFileSync(file, html, 'utf8');
  console.log('Patched index.html');
} else {
  console.log('No changes');
}
