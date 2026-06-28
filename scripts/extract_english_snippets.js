const fs = require('fs');

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/extract_english_snippets.js <htmlfile>');
  process.exit(1);
}

const html = fs.readFileSync(file, 'utf8');

// crude extraction: text between tags (ignores nested tags perfectly, but good for audit)
const raw = [...html.matchAll(/>\s*([^<>\n][^<>]*?)\s*</g)].map(m => m[1].trim());

const keep = raw.filter(t => {
  if (!t) return false;
  // keep things with ascii letters
  if (!/[A-Za-z]/.test(t)) return false;
  // ignore mostly symbols/numbers
  if (/^(\d+|\$|©|•)/.test(t)) return false;
  return true;
});

const seen = new Set();
const out = [];
for (const t of keep) {
  const norm = t.replace(/\s+/g, ' ');
  if (seen.has(norm)) continue;
  seen.add(norm);
  out.push(norm);
}

console.log(JSON.stringify({
  file,
  uniqueEnglishishSnippets: out.length,
  samples: out.slice(0, 120)
}, null, 2));
