const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'government-grants-and-funding-programs.html');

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

function addKeyOnPExact(html, classFragment, text, key) {
  const textEsc = escapeRegExp(text);
  const clsEsc = escapeRegExp(classFragment);
  const re = new RegExp(`<p([^>]*class=\"[^\"]*${clsEsc}[^\"]*\"[^>]*)>\\s*${textEsc}\\s*<\\/p>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<p data-i18n=\"${key}\"${attrs}>${text}</p>`;
  });
}

function addKeyOnSpanExact(html, text, key) {
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<span([^>]*)>\\s*${textEsc}\\s*<\\/span>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<span data-i18n=\"${key}\"${attrs}>${text}</span>`;
  });
}

function addKeyOnAExact(html, href, text, key) {
  const hrefEsc = escapeRegExp(href);
  const textEsc = escapeRegExp(text);
  const re = new RegExp(`<a\\s+([^>]*?href=\"${hrefEsc}\"[^>]*?)>\\s*${textEsc}\\s*<\\/a>`, 'g');
  return html.replace(re, (m, attrs) => {
    if (/data-i18n\s*=/.test(attrs)) return m;
    return `<a data-i18n=\"${key}\" ${attrs}>${text}</a>`;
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

// Page header
html = addKeyOnPExact(html, 'text-navy-300 font-medium tracking-wide uppercase text-sm mb-4', 'Funding Programs', 'funding.hero.kicker');
html = addKeyOnExactText(html, 'h1', 'Government Grants & Funding Programs', 'funding.hero.title');
html = addKeyOnExactText(html, 'p', 'Beyond SR&ED, numerous federal and provincial programs offer grants, contributions, and subsidies. We help you identify and access every program you qualify for.', 'funding.hero.subtitle');

// Overview
html = addKeyOnPExact(html, 'text-navy-600 font-medium tracking-wide uppercase text-sm mb-4', 'Our Approach', 'funding.overview.kicker');
html = addKeyOnExactText(html, 'h2', 'Comprehensive Funding Strategy', 'funding.overview.title');
html = addKeyOnExactText(html, 'p', 'The Canadian government offers over 1,500 funding programs across federal, provincial, and regional agencies. Navigating this landscape requires specialized knowledge of program requirements, application processes, and evaluation criteria.', 'funding.overview.p1');
html = addKeyOnExactText(html, 'p', 'At Henderson Consulting, we take a comprehensive approach to funding strategy. Rather than focusing on a single program, we assess your business activities against our database of 50+ programs to identify all opportunities you may qualify for.', 'funding.overview.p2');
html = addKeyOnExactText(html, 'p', 'Our team prepares compelling applications that clearly articulate your project\'s alignment with program objectives, increasing your chances of approval and maximizing your funding.', 'funding.overview.p3');

html = addKeyOnExactText(html, 'p', 'Programs Tracked', 'funding.stats.programs_tracked');
html = addKeyOnExactText(html, 'p', 'Approval Rate', 'funding.stats.approval_rate');
html = addKeyOnExactText(html, 'p', 'Funding Secured', 'funding.stats.funding_secured');
html = addKeyOnExactText(html, 'p', 'Years Experience', 'funding.stats.years_experience');

// Program Categories
html = addKeyOnPExact(html, 'text-navy-600 font-medium tracking-wide uppercase text-sm mb-4', 'Program Categories', 'funding.categories.kicker');
html = addKeyOnExactText(html, 'h2', 'Types of Funding Available', 'funding.categories.title');
html = addKeyOnExactText(html, 'h3', 'Non-Repayable Grants', 'funding.categories.nonrepayable.title');
html = addKeyOnExactText(html, 'p', 'Direct funding that does not need to be repaid. Typically requires project completion and reporting but offers the most favorable terms.', 'funding.categories.nonrepayable.desc');
html = addKeyOnExactText(html, 'h3', 'Tax Credits & Incentives', 'funding.categories.taxcredits.title');
html = addKeyOnExactText(html, 'p', 'Federal and provincial tax credits that reduce your tax liability or provide refundable credits, including SR&ED and digital media tax credits.', 'funding.categories.taxcredits.desc');
html = addKeyOnExactText(html, 'h3', 'Repayable Contributions', 'funding.categories.repayable.title');
html = addKeyOnExactText(html, 'p', 'Government-backed loans and contributions with favorable terms, including low or no interest and flexible repayment conditions.', 'funding.categories.repayable.desc');

// Featured Programs section headers
html = addKeyOnPExact(html, 'text-navy-600 font-medium tracking-wide uppercase text-sm mb-4', 'Featured Programs', 'funding.featured.kicker');
html = addKeyOnExactText(html, 'h2', 'Key Funding Programs We Support', 'funding.featured.title');

// Featured program meta labels (Funding Amount etc.)
html = addKeyOnExactText(html, 'p', 'Funding Amount', 'funding.program.label.funding_amount');
html = addKeyOnExactText(html, 'p', 'Eligible Costs', 'funding.program.label.eligible_costs');
html = addKeyOnExactText(html, 'p', 'Best For', 'funding.program.label.best_for');
html = addKeyOnExactText(html, 'p', 'Credit Rate', 'funding.program.label.credit_rate');

// NOTE: Program names kept in English (no keys on h3 titles), but descriptions translated
html = addKeyOnExactText(html, 'p', 'NRC-IRAP provides financial support and advisory services to help Canadian SMEs increase their innovation capacity and commercialize technologies. The program offers contributions for R&D projects, youth employment, and access to technical and business expertise.', 'funding.program.irap.desc');
html = addKeyOnExactText(html, 'p', 'CanExport provides direct financial assistance to Canadian SMEs seeking to develop new export opportunities and markets. The program supports international market development activities including market research, trade shows, and business travel.', 'funding.program.canexport.desc');
html = addKeyOnExactText(html, 'p', 'Federal Economic Development Agency for Southern Ontario supports economic growth and diversification through various programs including the Regional Innovation Ecosystem program and Business Scale-up and Productivity initiative.', 'funding.program.feddev.desc');
html = addKeyOnExactText(html, 'p', 'The OIDMTC provides a refundable tax credit for eligible corporations that develop interactive digital media products in Ontario. The credit applies to qualifying labour expenditures and marketing and distribution expenses.', 'funding.program.oidmtc.desc');

// Additional Programs section
html = addKeyOnPExact(html, 'text-navy-300 font-medium tracking-wide uppercase text-sm mb-4', 'Additional Programs', 'funding.additional.kicker');
html = addKeyOnExactText(html, 'h2', 'Other Programs We Support', 'funding.additional.title');
// Keep program names (h4) in English; translate descriptions
html = addKeyOnExactText(html, 'p', 'Large-scale R&D and commercialization projects', 'funding.additional.sif.desc');
html = addKeyOnExactText(html, 'p', 'Training and skills development funding', 'funding.additional.cjg.desc');
html = addKeyOnExactText(html, 'p', 'Clean technology development and demonstration', 'funding.additional.sdtc.desc');
html = addKeyOnExactText(html, 'p', 'Production services and labour credits', 'funding.additional.film.desc');
html = addKeyOnExactText(html, 'p', 'Support for women-owned businesses', 'funding.additional.wes.desc');
html = addKeyOnExactText(html, 'p', 'Financing and advisory services', 'funding.additional.bdc.desc');
html = addKeyOnExactText(html, 'p', 'Export financing and insurance', 'funding.additional.edc.desc');
html = addKeyOnExactText(html, 'p', 'Province-specific R&D incentives', 'funding.additional.provincial.desc');
html = addKeyOnExactText(html, 'p', 'Agriculture and agri-food innovation', 'funding.additional.agri.desc');

// Our Process
html = addKeyOnPExact(html, 'text-navy-600 font-medium tracking-wide uppercase text-sm mb-4', 'Our Process', 'funding.process.kicker');
html = addKeyOnExactText(html, 'h2', 'How We Help You Access Funding', 'funding.process.title');
html = addKeyOnExactText(html, 'h3', 'Funding Assessment', 'funding.process.step1.title');
html = addKeyOnExactText(html, 'p', 'We review your business activities and growth plans to identify all applicable funding programs.', 'funding.process.step1.desc');
html = addKeyOnExactText(html, 'h3', 'Strategy Development', 'funding.process.step2.title');
html = addKeyOnExactText(html, 'p', 'We develop a prioritized funding strategy based on program fit, timing, and probability of success.', 'funding.process.step2.desc');
html = addKeyOnExactText(html, 'h3', 'Application Preparation', 'funding.process.step3.title');
html = addKeyOnExactText(html, 'p', 'We prepare comprehensive applications with compelling narratives and accurate financial projections.', 'funding.process.step3.desc');
html = addKeyOnExactText(html, 'h3', 'Ongoing Support', 'funding.process.step4.title');
html = addKeyOnExactText(html, 'p', 'We manage the submission process and support you through evaluation, approval, and compliance.', 'funding.process.step4.desc');

// Funding resources
html = addKeyOnPExact(html, 'text-navy-600 font-medium tracking-wide uppercase text-sm mb-4', 'Funding Resources', 'funding.resources.kicker');
html = addKeyOnExactText(html, 'h2', 'Explore Government Funding Articles', 'funding.resources.title');
html = addKeyOnExactText(html, 'p', 'Browse our curated collection of funding program guides, eligibility requirements, and application tips.', 'funding.resources.subtitle');

html = addPlaceholderKey(html, 'resource-search', 'Search funding resources...', 'funding.resources.search_placeholder');

html = addKeyOnAExact(html, 'scientific-research-and-experimental-development-tax-credits.html', 'Read More <i class="fas fa-arrow-right ml-2 text-xs"></i>', 'funding.resources.read_more');
// Learn More occurrences are external links; add key on exact anchor text without icon by matching innerHTML is hard; skip for now.

// No results
html = addKeyOnExactText(html, 'p', 'No resources found matching your search. Try different keywords.', 'funding.resources.no_results');

// CTA
html = addKeyOnExactText(html, 'h2', 'Discover Your Funding Opportunities', 'funding.cta.title');
html = addKeyOnExactText(html, 'p', "Contact us for a complimentary funding assessment. We'll identify all programs you may qualify for and outline a strategy to maximize your funding.", 'funding.cta.subtitle');
html = addKeyOnAExact(html, 'index.html#contact', 'Schedule a Consultation\n      <i class="fas fa-arrow-right ml-3 text-sm"></i>', 'cta.schedule');

// Footer: fix missing keys discovered (SR&ED + software links)
html = html.replace(/<a href="sred\.html" class="text-navy-300 hover:text-white transition">SR&amp;ED Advisory<\/a>/g,
  '<a data-i18n="footer.sred" href="scientific-research-and-experimental-development-tax-credits.html" class="text-navy-300 hover:text-white transition">SR&amp;ED Advisory</a>');
html = html.replace(/<a href="software-development\.html" class="text-navy-300 hover:text-white transition">Software Development, ERP &amp; AI<\/a>/g,
  '<a data-i18n="footer.software" href="build-integrate-and-modernize-the-systems-your-business-depends-on.html" class="text-navy-300 hover:text-white transition">Software Development, ERP &amp; AI</a>');

// Footer bottom line
html = addKeyOnExactText(html, 'span', 'Funding Advisory • Software • ERP • AI • E-Commerce', 'footer.tagline');
html = addKeyOnExactText(html, 'p', '© 2014–2026 Henderson Consulting & Associates. All rights reserved.', 'footer.copyright');

if (html === before) {
  console.log('No changes made (already patched).');
} else {
  fs.writeFileSync(file, html, 'utf8');
  console.log('Patched government-grants-and-funding-programs.html');
}
