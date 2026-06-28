const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');

function readArticleFiles() {
  return fs
    .readdirSync(path.join(ROOT, 'blogs'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => {
      const slug = entry.name.replace(/\.html$/, '');
      return {
        filePath: path.join(ROOT, 'blogs', entry.name),
        slug,
        url: `https://hendersonassociates.ca/sred-resources/${slug}`
      };
    });
}

function readCanonical(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const match = html.match(/<link rel="canonical" href="([^"]+)"/);
  return match ? match[1] : null;
}

test('article pages declare their SR&ED resource URL as canonical', () => {
  for (const article of readArticleFiles()) {
    assert.equal(
      readCanonical(article.filePath),
      article.url,
      `${article.slug}.html canonical must match sitemap URL`
    );
  }
});
