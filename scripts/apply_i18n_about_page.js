/*
  Apply key-based i18n tags to about-us.html main content.
  - Adds data-i18n="about.*" to headings/paragraphs/labels.
  - Adds corresponding en/zh entries into js/i18n.js window.__HENDERSON_I18N__ dictionaries.

  Usage:
    node scripts/apply_i18n_about_page.js
*/
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ABOUT = path.join(ROOT, 'about-us.html');
const I18N = path.join(ROOT, 'js', 'i18n.js');

function replaceOnce(src, oldStr, newStr) {
  if (!src.includes(oldStr)) throw new Error('Target not found: ' + oldStr.slice(0, 80));
  return src.replace(oldStr, newStr);
}

function addAttrToFirstTag(html, tagName, innerTextExact, attr) {
  // Match: <tag ...>innerTextExact</tag>
  // Only first occurrence.
  const re = new RegExp(`(<${tagName}\\b)([^>]*>\\s*)([\\s\\S]*?)(${escapeRegExp(innerTextExact)})([\\s\\S]*?)(<\\/${tagName}>)`);
  const m = html.match(re);
  if (!m) throw new Error(`Cannot find <${tagName}> with text: ${innerTextExact}`);
  const [full, start, mid, before, text, after, endTag] = m;
  if (full.includes(attr.split('=')[0])) return html; // already
  const replaced = `${start} ${attr}${mid}${before}${text}${after}${endTag}`;
  return html.replace(full, replaced);
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
}

function injectDictEntries(i18nText, lang, entries) {
  // Insert before the closing "}," of the lang block inside window.__HENDERSON_I18N__.
  // We locate "en: {" or "zh: {" after window.__HENDERSON_I18N__.
  const anchor = 'window.__HENDERSON_I18N__';
  const aIdx = i18nText.indexOf(anchor);
  if (aIdx < 0) throw new Error('Cannot find window.__HENDERSON_I18N__');

  const langNeedle = `${lang}: {`;
  const langIdx = i18nText.indexOf(langNeedle, aIdx);
  if (langIdx < 0) throw new Error('Cannot find lang block: ' + lang);

  // Find the matching block end by scanning braces.
  let i = i18nText.indexOf('{', langIdx);
  let depth = 0;
  for (; i < i18nText.length; i++) {
    if (i18nText[i] === '{') depth++;
    else if (i18nText[i] === '}') {
      depth--;
      if (depth === 0) {
        // i is position of closing }
        const before = i18nText.slice(0, i);
        const after = i18nText.slice(i);
        const toInsert = '\n' + entries.map(e => `      '${e.key}': ${JSON.stringify(e.value)},`).join('\n') + '\n';
        // Avoid duplicates: only insert entries whose key doesn't already exist in this lang block slice
        const langBlockText = i18nText.slice(langIdx, i);
        const filtered = entries.filter(e => !langBlockText.includes(`'${e.key}'`));
        if (!filtered.length) return i18nText;
        const toInsertFiltered = '\n' + filtered.map(e => `      '${e.key}': ${JSON.stringify(e.value)},`).join('\n') + '\n';
        return before + toInsertFiltered + after;
      }
    }
  }
  throw new Error('Failed to find end of lang block for ' + lang);
}

// 1) Update about-us.html
let html = fs.readFileSync(ABOUT, 'utf8');

const map = [
  // Hero
  { tag: 'p', text: 'About Us', key: 'about.hero.kicker', zh: '关于我们' },
  { tag: 'h1', text: 'Dedicated to Helping Canadian Businesses Thrive', key: 'about.hero.title', zh: '致力于帮助加拿大企业持续成长' },
  { tag: 'p', text: 'For over a decade, Henderson Consulting & Associates has supported businesses with practical advisory and implementation services across funding, technology, and growth initiatives.', key: 'about.hero.desc', zh: '十多年来，Henderson Consulting & Associates 以务实的咨询与落地执行，支持企业推进融资、技术与增长相关的重要项目。' },

  // Our Story
  { tag: 'p', text: 'Our Story', key: 'about.story.kicker', zh: '我们的故事' },
  { tag: 'h2', text: 'Built on Expertise, Driven by Results', key: 'about.story.title', zh: '以专业为基础，以结果为导向' },
  { tag: 'p', text: 'Henderson Consulting & Associates was founded in 2014 with a clear mission: to help businesses move important initiatives forward with sound advice, disciplined execution, and measurable results.', key: 'about.story.p1', zh: 'Henderson Consulting & Associates 成立于 2014 年，使命明确：用清晰可靠的建议、严谨的执行与可衡量的结果，帮助企业推进关键项目。' },
  { tag: 'p', text: 'Our early work centered on SR&ED and government funding, where clients needed specialized financial and technical support to navigate complex programs with confidence.', key: 'about.story.p2', zh: '早期我们主要聚焦 SR&ED 与政府补贴项目，客户需要专业的财务与技术支持，才能更有把握地应对复杂项目与申报要求。' },
  { tag: 'p', text: 'Today, we operate as a broader advisory and implementation firm, helping clients not only with funding strategy, but also with software delivery, ERP implementation, AI applications, and global e-commerce expansion. Our multidisciplinary team continues to bring rigorous financial, operational, and technical expertise to every engagement.', key: 'about.story.p3', zh: '如今我们已发展为更全面的咨询与实施机构：不仅提供融资策略支持，也覆盖软件交付、ERP 实施、AI 应用与全球电商扩张。我们的跨学科团队在每一次合作中都带来严谨的财务、运营与技术能力。' },
  { tag: 'p', text: 'We take pride in building long-term relationships with our clients, supporting them through changing priorities as they scale, modernize, and enter new markets.', key: 'about.story.p4', zh: '我们以与客户建立长期合作关系为荣，在企业规模化、现代化升级与开拓新市场的过程中，持续支持其应对不断变化的重点与挑战。' },

  // Foundation / Mission & Values
  { tag: 'p', text: 'Our Foundation', key: 'about.foundation.kicker', zh: '我们的根基' },
  { tag: 'h2', text: 'Mission & Values', key: 'about.values.title', zh: '使命与价值观' },
  { tag: 'h3', text: 'Our Mission', key: 'about.mission.title', zh: '我们的使命' },
  { tag: 'p', text: 'To help businesses move strategic initiatives forward through clear advice, disciplined execution, and a practical focus on outcomes.', key: 'about.mission.desc', zh: '以清晰建议、严谨执行并聚焦可落地成果，帮助企业推进战略性项目。' },
  { tag: 'h3', text: 'Our Vision', key: 'about.vision.title', zh: '我们的愿景' },
  { tag: 'p', text: 'To be recognized as a trusted advisory and implementation partner for businesses navigating funding, technology, operations, and expansion.', key: 'about.vision.desc', zh: '成为企业在融资、技术、运营与扩张过程中值得信赖的咨询与实施合作伙伴。' },

  { tag: 'h4', text: 'Integrity', key: 'about.values.integrity.title', zh: '诚信' },
  { tag: 'p', text: 'We maintain the highest ethical standards in every engagement.', key: 'about.values.integrity.desc', zh: '在每一次合作中坚持最高的职业道德标准。' },
  { tag: 'h4', text: 'Excellence', key: 'about.values.excellence.title', zh: '卓越' },
  { tag: 'p', text: 'We pursue the highest quality in our work and deliverables.', key: 'about.values.excellence.desc', zh: '在工作与交付成果中追求最高质量。' },
  { tag: 'h4', text: 'Partnership', key: 'about.values.partnership.title', zh: '合作' },
  { tag: 'p', text: 'We build lasting relationships based on trust and mutual success.', key: 'about.values.partnership.desc', zh: '以信任与共同成功为基础，建立长期合作关系。' },
  { tag: 'h4', text: 'Innovation', key: 'about.values.innovation.title', zh: '创新' },
  { tag: 'p', text: 'We continuously improve our methods and stay current with program changes.', key: 'about.values.innovation.desc', zh: '持续改进方法，并及时跟进项目政策变化。' },

  // Team
  { tag: 'p', text: 'Our Team', key: 'about.team.kicker', zh: '我们的团队' },
  { tag: 'h2', text: 'Leadership', key: 'about.team.title', zh: '领导团队' },
  { tag: 'p', text: 'Our leadership team brings together experience across finance, compliance, business operations, and complex client delivery.', key: 'about.team.desc', zh: '我们的领导团队汇聚了财务、合规、企业运营与复杂项目交付方面的丰富经验。' },
  { tag: 'p', text: 'Managing Director and Partner', key: 'about.team.gabriel.title', zh: '董事总经理兼合伙人' },
  { tag: 'p', text: 'Senior Chartered Professional Accountant with extensive experience in taxation, compliance, and strategic advisory work supporting complex client engagements.', key: 'about.team.gabriel.desc', zh: '资深特许专业会计师，在税务、合规与战略咨询方面经验丰富，长期支持复杂客户项目。' },
  { tag: 'p', text: 'Partner', key: 'about.team.gordon.title', zh: '合伙人' },
  { tag: 'p', text: 'Former senior financial executive at a multinational, specializing in complex financial structures and reporting strategies to support government subsidy applications.', key: 'about.team.gordon.desc', zh: '曾任跨国企业资深财务高管，擅长复杂财务结构与报告策略，以支持政府补贴项目申请。' },

  // Expertise
  { tag: 'p', text: 'Our Expertise', key: 'about.expertise.kicker', zh: '我们的专业能力' },
  { tag: 'h2', text: 'A Multidisciplinary Approach', key: 'about.expertise.title', zh: '跨学科方法' },
  { tag: 'p', text: 'Complex client engagements require expertise that spans financial, technical, operational, and regulatory domains. Our team brings together professionals from diverse backgrounds to deliver practical, integrated support.', key: 'about.expertise.desc', zh: '复杂项目需要覆盖财务、技术、运营与监管等多个领域的专业能力。我们汇聚多元背景的专业人士，提供务实且一体化的支持。' },
  { tag: 'h4', text: 'Financial Expertise', key: 'about.expertise.financial.title', zh: '财务专业' },
  { tag: 'p', text: 'CPAs and financial analysts who ensure accurate expenditure calculations and tax credit optimization.', key: 'about.expertise.financial.desc', zh: '由注册会计师与财务分析师负责，确保成本计算准确，并优化税务抵免/补贴结果。' },
  { tag: 'h4', text: 'Technical Expertise', key: 'about.expertise.technical.title', zh: '技术专业' },
  { tag: 'p', text: 'Engineers and scientists who evaluate project eligibility and document technological advancements.', key: 'about.expertise.technical.desc', zh: '由工程师与科学家评估项目资格并梳理技术创新点与证明材料。' },
  { tag: 'h4', text: 'Regulatory Expertise', key: 'about.expertise.regulatory.title', zh: '法规与合规专业' },
  { tag: 'p', text: 'Specialists with direct CRA experience who understand audit procedures and compliance requirements.', key: 'about.expertise.regulatory.desc', zh: '具备直接 CRA 相关经验的专家，熟悉审核流程与合规要求。' },
  { tag: 'h4', text: 'Technical Writing', key: 'about.expertise.writing.title', zh: '技术写作' },
  { tag: 'p', text: 'Skilled writers who translate complex R&D activities into clear, compelling claim narratives.', key: 'about.expertise.writing.desc', zh: '经验丰富的写作者将复杂研发活动整理为清晰、有说服力的申报叙述。' },

  // Stats / Affiliations
  { tag: 'p', text: 'Client Value Delivered', key: 'about.stats.value_label', zh: '已交付的客户价值' },
  { tag: 'p', text: 'Approval Rate', key: 'about.stats.approval_label', zh: '通过率' },
  { tag: 'p', text: 'Clients Served', key: 'about.stats.clients_label', zh: '服务客户' },
  { tag: 'p', text: 'Years Experience', key: 'about.stats.years_label', zh: '从业经验' },
  { tag: 'p', text: 'Professional Affiliations', key: 'about.affiliations.kicker', zh: '专业组织与资质' },
  { tag: 'h2', text: 'Recognized Credentials & Memberships', key: 'about.affiliations.title', zh: '权威资质与会员资格' },

  // CTA
  { tag: 'h2', text: 'Ready to Work Together?', key: 'about.cta.title', zh: '准备开始合作了吗？' },
  { tag: 'p', text: "We'd welcome the opportunity to learn about your business and discuss how we can support your next funding, technology, operations, or expansion initiative. Schedule a consultation with our team today.", key: 'about.cta.desc', zh: '我们期待了解您的业务，并讨论如何支持您下一步在融资、技术、运营或扩张方面的关键项目。欢迎立即与我们团队预约咨询。' },
];

for (const item of map) {
  html = addAttrToFirstTag(html, item.tag, item.text, `data-i18n=\"${item.key}\"`);
}

// Fix known mojibake sequences in about-us (Monday – Friday line, SR&ED • line)
html = html
  .replace(/Monday â€“ Friday, 9:00 AM â€“ 5:00 PM EST/g, 'Monday - Friday, 9:00 AM - 5:00 PM EST')
  .replace(/SR&ED â€¢ IRAP â€¢ CanExport â€¢ FedDev Ontario/g, 'SR&ED • IRAP • CanExport • FedDev Ontario');

fs.writeFileSync(ABOUT, html, 'utf8');

// 2) Update js/i18n.js dictionaries
let i18nText = fs.readFileSync(I18N, 'utf8');
const enEntries = map.map(x => ({ key: x.key, value: x.text }));
const zhEntries = map.map(x => ({ key: x.key, value: x.zh }));

i18nText = injectDictEntries(i18nText, 'en', enEntries);
i18nText = injectDictEntries(i18nText, 'zh', zhEntries);

// Also ensure common.learn_more has correct zh
// (keep fallback textTranslations already has Learn More => 了解更多)

fs.writeFileSync(I18N, i18nText, 'utf8');

console.log(JSON.stringify({ updated: true, tagged: map.length }, null, 2));
