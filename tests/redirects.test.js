const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');

function readRedirects() {
  return fs
    .readFileSync(path.join(ROOT, '_redirects'), 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, status] = line.split(/\s+/);
      return { from, to, status };
    });
}

function readArticleSlugs() {
  return fs
    .readdirSync(path.join(ROOT, 'blogs'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => entry.name.replace(/\.html$/, ''));
}

function hasRedirect(redirects, from, to, status = '301') {
  return redirects.some((redirect) => (
    redirect.from === from
    && redirect.to === to
    && redirect.status === status
  ));
}

test('redirects every legacy root article URL to its canonical SR&ED resource URL', () => {
  const redirects = readRedirects();

  for (const slug of readArticleSlugs()) {
    assert.equal(
      hasRedirect(redirects, `/${slug}`, `/sred-resources/${slug}`),
      true,
      `missing redirect from /${slug} to /sred-resources/${slug}`
    );
  }
});

test('redirects every legacy root .html article URL to its canonical SR&ED resource URL', () => {
  const redirects = readRedirects();

  for (const slug of readArticleSlugs()) {
    assert.equal(
      hasRedirect(redirects, `/${slug}.html`, `/sred-resources/${slug}`),
      true,
      `missing redirect from /${slug}.html to /sred-resources/${slug}`
    );
  }
});

test('does not use the ambiguous root-level .html placeholder redirect', () => {
  const redirects = readRedirects();

  assert.equal(
    redirects.some((redirect) => redirect.from === '/:slug.html'),
    false,
    'replace /:slug.html with explicit article redirects so hosts do not emit /sred-resources/:slug'
  );
});
