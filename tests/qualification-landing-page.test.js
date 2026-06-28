const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');
const PAGE_PATH = path.join(ROOT, 'funding-assessment.html');
const REDIRECTS_PATH = path.join(ROOT, '_redirects');

function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

test('qualification landing page exists', () => {
  assert.equal(fs.existsSync(PAGE_PATH), true);
});

test('qualification landing page introduces Henderson and direct booking', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /Henderson Associates/);
  assert.match(html, /Get up to \$250K in new 2026 non repayable grant funding/i);
  assert.doesNotMatch(html, /\$500K/);
  assert.match(html, /No upfront fee/);
  assert.match(html, /Canadian businesses/i);
  assert.doesNotMatch(html, /SR(?:&amp;|&)ED/i);
  assert.match(html, /Book a consultation/i);
  assert.match(html, /team\/team-henderson\/grants-info-meeting-google/);
  assert.doesNotMatch(html, /qualification-form/);
  assert.doesNotMatch(html, /Is your company a privately incorporated company\?/);
  assert.doesNotMatch(html, /Does your company have an annual T4 payroll of \$70,000 or more\(including owners\)\?/);
});

test('qualification landing page lists basic qualification requirements', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /Canadian private company with at least 1 year of operations/i);
  assert.match(html, /annual payroll of \$50,000\+/i);
  assert.match(html, /Potential funding:\s*\$50K(?:&ndash;|–|-)\$250K\/year/i);
});

test('qualification landing page uses a full-width stacked booking layout', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /<a href="#booking"/);
  assert.match(html, /<section id="booking" class="pt-12 lg:pt-16 pb-20 lg:pb-24">/);
  assert.match(html, /<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-10">/);
  assert.match(html, /class="w-full min-h-\[920px\] bg-white"/);
  assert.doesNotMatch(html, /A focused advisory relationship\./);
  assert.doesNotMatch(html, /panel-hidden/);
  assert.doesNotMatch(html, /How it works/i);
  assert.doesNotMatch(html, /Three steps from first call to funded/i);
});

test('qualification landing page tracks successful Cal.com bookings as website lead submissions', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /https:\/\/app\.cal\.com\/embed\/embed\.js/);
  assert.match(html, /window\.Cal\('inline'/);
  assert.match(html, /window\.Cal\('on'/);
  assert.match(html, /bookingSuccessfulV2/);
  assert.match(html, /manual_event_SUBMIT_LEAD_FORM/);
  assert.match(html, /window\.gtag\(['"]event['"],\s*(?:['"]manual_event_SUBMIT_LEAD_FORM['"]|TRACK_EVENT_NAME)/);
  assert.match(html, /dataLayer\.push\(/);
});

test('qualification landing page supports SMS ad traffic with a dedicated Cal.com link', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /params\.get\(['"]source['"]\)/);
  assert.match(html, /sms:\s*['"]team\/team-henderson\/grants-info-meeting-sms['"]/);
  assert.match(html, /email:\s*['"]team\/team-henderson\/grants-info-meeting-email['"]/);
  assert.match(html, /linkedin:\s*['"]team\/team-henderson\/grants-info-meeting-linkedin['"]/);
  assert.match(html, /grants-info-meeting-sms/);
  assert.match(html, /grants-info-meeting-email/);
  assert.match(html, /grants-info-meeting-linkedin/);
  assert.match(html, /grants-info-meeting-google/);
});

test('qualification landing page installs LinkedIn Insight and tracks booking conversions', () => {
  const html = readFile(PAGE_PATH);

  assert.match(html, /window\._linkedin_data_partner_ids/);
  assert.match(html, /9522324/);
  assert.match(html, /https:\/\/snap\.licdn\.com\/li\.lms-analytics\/insight\.min\.js/);
  assert.match(html, /window\.lintrk\(['"]track['"],\s*\{\s*conversion_id:\s*26474260\s*\}\)/);
});

test('qualification landing page route is explicitly redirected', () => {
  const redirects = readFile(REDIRECTS_PATH);

  assert.match(redirects, /^\/funding-assessment \/funding-assessment\.html 301$/m);
  assert.match(redirects, /^\/funding-assessment\/ \/funding-assessment\.html 301$/m);
});
