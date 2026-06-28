const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');
const GTM_ID = 'GTM-NCLB958D';

function readHtmlFiles(dirPath) {
  const htmlFiles = [];

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const entryPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      htmlFiles.push(...readHtmlFiles(entryPath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.html')) {
      htmlFiles.push(entryPath);
    }
  }

  return htmlFiles;
}

test('all html pages install Google Tag Manager in head and body', () => {
  const htmlFiles = readHtmlFiles(ROOT);

  for (const filePath of htmlFiles) {
    const html = fs.readFileSync(filePath, 'utf8');
    const relativePath = path.relative(ROOT, filePath);

    assert.match(
      html,
      /googletagmanager\.com\/gtm\.js\?id=/,
      `${relativePath} must load the GTM script host`
    );

    assert.match(
      html,
      new RegExp(`['"]${GTM_ID}['"]`),
      `${relativePath} must load the GTM script`
    );

    assert.match(
      html,
      new RegExp(`<noscript><iframe src="https://www\\.googletagmanager\\.com/ns\\.html\\?id=${GTM_ID}"`),
      `${relativePath} must include the GTM noscript iframe`
    );
  }
});
