/*
  Key-based i18n for build-integrate-and-modernize-the-systems-your-business-depends-on.html additions (and key the whole hero/sections we touch).

  Usage:
    node scripts/apply_i18n_software_dev_page.js
*/
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PAGE = path.join(ROOT, 'build-integrate-and-modernize-the-systems-your-business-depends-on.html');
const I18N = path.join(ROOT, 'js', 'i18n.js');

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function addAttrToFirstTag(html, tagName, innerTextExact, attr) {
  // allow multiline content inside tag
  const re = new RegExp(`(<${tagName}\\b)([^>]*>)([\\s\\S]*?)(${escapeRegExp(innerTextExact)})([\\s\\S]*?)(<\\/${tagName}>)`);
  const m = html.match(re);
  if (!m) throw new Error(`Cannot find <${tagName}> with text: ${innerTextExact}`);
  const [full, start, mid, before, text, after, endTag] = m;
  if (full.includes('data-i18n=')) return html;
  const replaced = `${start} ${attr}${mid}${before}${text}${after}${endTag}`;
  return html.replace(full, replaced);
}

function addAttrToSpanContaining(html, innerTextExact, key) {
  // For list items where the <span> contains exact text
  const re = new RegExp(`(<span)([^>]*>)([\\s\\S]*?)(${escapeRegExp(innerTextExact)})([\\s\\S]*?)(<\\/span>)`);
  const m = html.match(re);
  if (!m) throw new Error(`Cannot find <span> with text: ${innerTextExact}`);
  const [full, start, mid, before, text, after, endTag] = m;
  if (full.includes('data-i18n=')) return html;
  const replaced = `${start} data-i18n=\"${key}\"${mid}${before}${text}${after}${endTag}`;
  return html.replace(full, replaced);
}

function injectDictEntries(i18nText, lang, entries) {
  const anchor = 'window.__HENDERSON_I18N__';
  const aIdx = i18nText.indexOf(anchor);
  if (aIdx < 0) throw new Error('Cannot find window.__HENDERSON_I18N__');

  const langNeedle = `${lang}: {`;
  const langIdx = i18nText.indexOf(langNeedle, aIdx);
  if (langIdx < 0) throw new Error('Cannot find lang block: ' + lang);

  let i = i18nText.indexOf('{', langIdx);
  let depth = 0;
  for (; i < i18nText.length; i++) {
    const ch = i18nText[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        const before = i18nText.slice(0, i);
        const after = i18nText.slice(i);
        const langBlockText = i18nText.slice(langIdx, i);
        const filtered = entries.filter(e => !langBlockText.includes(`'${e.key}'`));
        if (!filtered.length) return i18nText;
        const toInsert = '\n' + filtered.map(e => `      '${e.key}': ${JSON.stringify(e.value)},`).join('\n') + '\n';
        return before + toInsert + after;
      }
    }
  }
  throw new Error('Failed to find end of lang block for ' + lang);
}

let html = fs.readFileSync(PAGE, 'utf8');

const entries = [
  {
    key: 'software.deliver.p4',
    en: 'Common build work includes modern business websites (fast, SEO-friendly, and easy to maintain), CRM systems to manage leads and client pipelines, and practical AI workflows that connect documents, internal knowledge, and day-to-day operations.',
    zh: '常见交付包括：现代化业务官网（加载快、SEO 友好、便于维护）、用于管理线索与客户管道的 CRM 系统，以及将文档、内部知识与日常运营连接起来的务实 AI 工作流。'
  },
  {
    key: 'software.core.website',
    en: 'Business website design and build (marketing sites, landing pages, and scalable content updates)',
    zh: '业务官网搭建（品牌官网、落地页，以及可扩展的内容更新机制）'
  },
  {
    key: 'software.core.crm',
    en: 'CRM and internal system development (lead tracking, pipeline visibility, and client onboarding workflows)',
    zh: 'CRM 与内部系统开发（线索跟踪、销售/交付管道可视化、客户 onboarding 流程）'
  },
  {
    key: 'software.core.aiworkflows',
    en: 'AI workflows and agent enablement (document intake, knowledge retrieval, reporting, and routine task automation)',
    zh: 'AI 工作流与智能体落地（文档接入、知识检索、报告生成与日常任务自动化）'
  }
];

// 1) Tag the new paragraph
html = addAttrToFirstTag(
  html,
  'p',
  entries[0].en,
  `data-i18n=\"${entries[0].key}\"`
);

// 2) Tag the new list items
html = addAttrToSpanContaining(html, entries[1].en, entries[1].key);
html = addAttrToSpanContaining(html, entries[2].en, entries[2].key);
html = addAttrToSpanContaining(html, entries[3].en, entries[3].key);

fs.writeFileSync(PAGE, html, 'utf8');

// 3) Inject dictionary entries
let i18nText = fs.readFileSync(I18N, 'utf8');

i18nText = injectDictEntries(i18nText, 'en', entries.map(e => ({ key: e.key, value: e.en })));
i18nText = injectDictEntries(i18nText, 'zh', entries.map(e => ({ key: e.key, value: e.zh })));

fs.writeFileSync(I18N, i18nText, 'utf8');

console.log(JSON.stringify({ updated: true, keysAdded: entries.length }, null, 2));
