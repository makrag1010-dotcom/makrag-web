import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PASSCODE_HASH, DEFAULT_PORTFOLIO_DATA } from '../data/defaultData';
import {
  buildWhatsappLink,
  createCategorySlug,
  createExportBundle,
  filterProjects,
  hashPasscode,
  moveSection,
  normalizePortfolioData,
  parseImportBundle,
  parseVideoEmbedUrl,
  safeUrl,
  t,
  toggleSectionVisibility,
  validateContactForm,
  verifyPasscode,
} from './portfolioLogic';

test('default seed data has 6 services, 6 clients, 6 projects, and 3 process steps', () => {
  assert.equal(DEFAULT_PORTFOLIO_DATA.services.length, 6);
  assert.equal(DEFAULT_PORTFOLIO_DATA.clients.length, 6);
  assert.equal(DEFAULT_PORTFOLIO_DATA.projects.length, 6);
  assert.equal(DEFAULT_PORTFOLIO_DATA.process.length, 3);
  assert.equal(DEFAULT_PORTFOLIO_DATA.categories.length, 6);
});

test('localized text helper selects active language with fallback', () => {
  assert.equal(t({ ar: 'مرحباً', en: 'Hello' }, 'ar'), 'مرحباً');
  assert.equal(t({ ar: 'مرحباً', en: 'Hello' }, 'en'), 'Hello');
  assert.equal(t({ ar: '', en: 'Fallback' }, 'ar'), 'Fallback');
  assert.equal(t({ ar: 'بديل', en: '' }, 'en'), 'بديل');
});

test('section reordering and visibility toggling work predictably', () => {
  const sections = DEFAULT_PORTFOLIO_DATA.sections;
  const movedDown = moveSection(sections, 0, 'down');
  assert.equal(movedDown[0].id, 'about');
  assert.equal(movedDown[1].id, 'hero');

  const boundaryUp = moveSection(sections, 0, 'up');
  assert.equal(boundaryUp[0].id, 'hero');

  const toggled = toggleSectionVisibility(sections, 'clients');
  assert.equal(toggled.find((s) => s.id === 'clients')?.visible, false);
});

test('project filtering matches all and specific category keys', () => {
  const all = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'all');
  assert.equal(all.length, 6);

  const packaging = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'packaging');
  assert.equal(packaging.length, 1);
  assert.equal(packaging[0].id, 'prj-packaging-velvet');

  const empty = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'nonexistent');
  assert.equal(empty.length, 0);
});

test('safeUrl blocks javascript: URIs and preserves valid http/https/relative paths', () => {
  assert.equal(safeUrl('javascript:alert(1)'), null);
  assert.equal(safeUrl('/src/assets/images/test.jpg'), '/src/assets/images/test.jpg');
  assert.equal(safeUrl('https://example.com'), 'https://example.com/');
});

test('parseVideoEmbedUrl converts YouTube and Vimeo links safely', () => {
  assert.equal(
    parseVideoEmbedUrl('https://www.youtube.com/watch?v=aqz-KE-bpKQ'),
    'https://www.youtube.com/embed/aqz-KE-bpKQ',
  );
  assert.equal(
    parseVideoEmbedUrl('https://youtu.be/aqz-KE-bpKQ'),
    'https://www.youtube.com/embed/aqz-KE-bpKQ',
  );
  assert.equal(
    parseVideoEmbedUrl('https://vimeo.com/76979871'),
    'https://player.vimeo.com/video/76979871',
  );
  assert.equal(parseVideoEmbedUrl('https://example.com/page'), null);
});

test('passcode hashing verifies default 1234 and rejects wrong codes', () => {
  const computed = hashPasscode('1234');
  assert.equal(computed, DEFAULT_PASSCODE_HASH);
  assert.equal(verifyPasscode('1234', DEFAULT_PASSCODE_HASH), true);
  assert.equal(verifyPasscode('9999', DEFAULT_PASSCODE_HASH), false);
});

test('contact form validation enforces name, email, service, and message length', () => {
  const invalid = validateContactForm(
    { name: 'A', email: 'bad', serviceKey: '', message: 'short' },
    'en',
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.serviceKey);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm(
    {
      name: 'Sara',
      email: 'sara@example.com',
      serviceKey: 'branding',
      message: 'Need a complete brand identity package for our launch.',
    },
    'ar',
  );
  assert.equal(valid.valid, true);
});

test('export and import JSON backup round-trips data and rejects malformed JSON', () => {
  const bundle = createExportBundle(DEFAULT_PORTFOLIO_DATA, {
    'media-1': {
      id: 'media-1',
      name: 'logo.svg',
      mimeType: 'image/svg+xml',
      dataUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
      sizeBytes: 32,
      createdAt: '2026-12-19T13:00:00.000Z',
    },
  });
  const parsed = parseImportBundle(JSON.stringify(bundle));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.identity.brandName, 'Makrageh');
    assert.equal(Object.keys(parsed.media).length, 1);
  }

  const bad = parseImportBundle('{not-json');
  assert.equal(bad.ok, false);
});

test('category slug creation deduplicates existing keys and whatsapp builder formats cleanly', () => {
  assert.equal(createCategorySlug('Branding', ['branding']), 'branding-2');
  assert.equal(createCategorySlug('Print Design!', []), 'print-design');
  assert.equal(
    buildWhatsappLink('+966 50 123 4567', 'Hello'),
    'https://wa.me/966501234567?text=Hello',
  );
  const normalized = normalizePortfolioData({ identity: { brandName: 'Custom' } });
  assert.equal(normalized.identity.brandName, 'Custom');
  assert.equal(normalized.sections.length, 7);
});
