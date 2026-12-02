import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { getPath, getWhatsappUrl } from '../src/i18n/ui.ts';

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const built = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');

test('Airbnb routes and reciprocal language navigation follow project conventions', async () => {
  const [config, header, enPage, esPage] = await Promise.all([
    source('src/i18n/config.ts'),
    source('src/components/Header.astro'),
    source('src/pages/services/airbnb-cleaning.astro'),
    source('src/pages/es/servicios/limpieza-airbnb.astro')
  ]);

  assert.equal(getPath('en', 'airbnbService'), '/services/airbnb-cleaning/');
  assert.equal(getPath('es', 'airbnbService'), '/es/servicios/limpieza-airbnb/');
  assert.match(config, /airbnbService: \{ en: 'services\/airbnb-cleaning', es: 'servicios\/limpieza-airbnb' \}/);
  assert.match(header, /'\/services\/airbnb-cleaning\/': '\/es\/servicios\/limpieza-airbnb\/'/);
  assert.match(header, /'\/es\/servicios\/limpieza-airbnb\/': '\/services\/airbnb-cleaning\/'/);
  assert.match(enPage, /routeKey="airbnbService"/);
  assert.match(esPage, /routeKey="airbnbService"/);
});

test('Airbnb landing has service-specific actions and substantial bilingual content', async () => {
  const [landing, translations] = await Promise.all([
    source('src/components/ServiceLanding.astro'),
    source('src/i18n/ui.ts')
  ]);

  assert.match(landing, /airbnbService: \{ serviceId: 'airbnb-cleaning', contentKey: 'airbnbLanding', analyticsPrefix: 'airbnb' \}/);
  assert.match(landing, /const whatsappUrl = getWhatsappUrl\(locale, serviceId\)/);
  assert.equal((landing.match(/href=\{whatsappUrl\}/g) ?? []).length, 2);
  assert.match(landing, /getPath\(locale, 'contact'\).*service=\$\{serviceId\}/);
  assert.match(landing, /<h1/);
  assert.match(landing, /sm:flex-row/);
  assert.match(landing, /md:grid-cols-2/);
  assert.match(landing, /lg:grid-cols-3/);
  assert.match(landing, /focus-visible:outline-2/);
  assert.match(landing, /aria-labelledby=\{`\$\{analyticsPrefix\}-scope-title`\}/);
  // GA4 cta_location values stay airbnb_hero / airbnb_cta for the Airbnb page.
  assert.match(landing, /data-analytics-location=\{`\$\{analyticsPrefix\}_hero`\}/);
  assert.match(landing, /data-analytics-location=\{`\$\{analyticsPrefix\}_cta`\}/);

  for (const phrase of [
    'Cleaning between stays',
    'Property checks and reports',
    'follow-up photos or videos when included in the agreed coordination',
    'Laundry, deep cleaning',
    'portfolios with multiple listings',
    'Limpieza entre reservas',
    'Inspección y reportes',
    'fotografías o videos de seguimiento cuando formen parte de la coordinación acordada',
    'La lavandería, limpieza profunda',
    'administradores con varios alojamientos',
    'Punta Cana, Bávaro, Cap Cana, Verón'
  ]) {
    assert.ok(translations.includes(phrase), `localized content includes: ${phrase}`);
  }
  assert.doesNotMatch(translations, /guaranteed availability|disponibilidad garantizada|fixed package|paquete fijo/i);
});

test('Airbnb service card has two actions while other cards retain service details', async () => {
  const [grid, translations] = await Promise.all([
    source('src/components/ServicesGrid.astro'),
    source('src/i18n/ui.ts')
  ]);
  assert.match(grid, /landingRoutes: \(RouteKey \| null\)\[\] = \['airbnbService', 'villaService', null, null, 'officeService'\]/);
  assert.match(grid, /showComplementary && !landing/);
  assert.match(grid, /getPath\(locale, landing\)/);
  assert.match(grid, /dict\.buttons\.airbnbDetails/);
  assert.match(grid, /\?service=\$\{serviceIds\[index\]/);
  assert.match(grid, /getPath\(locale, 'contact'\)/);
  assert.match(translations, /airbnbDetails: "Explore the service"/);
  assert.match(translations, /airbnbDetails: "Conocer el servicio"/);
});

test('built Airbnb pages have reciprocal SEO, specific links, and sitemap entries', async () => {
  const [en, es, sitemap] = await Promise.all([
    built('services/airbnb-cleaning/index.html'),
    built('es/servicios/limpieza-airbnb/index.html'),
    built('sitemap-0.xml')
  ]);

  const enPath = '/services/airbnb-cleaning/';
  const esPath = '/es/servicios/limpieza-airbnb/';
  assert.match(en, /<title>Airbnb Cleaning Services in Punta Cana \| Clean GO<\/title>/);
  assert.match(es, /<title>Limpieza de Airbnb en Punta Cana \| Clean GO<\/title>/);
  assert.match(en, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${enPath}">`));
  assert.match(es, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${esPath}">`));
  assert.match(en, new RegExp(`hreflang="es" href="https://www\\.cleangopuntacana\\.com${esPath}"`));
  assert.match(es, new RegExp(`hreflang="en" href="https://www\\.cleangopuntacana\\.com${enPath}"`));

  for (const [html, locale] of [[en, 'en'], [es, 'es']]) {
    assert.equal((html.match(/<h1/g) ?? []).length, 1, `${locale} has one H1`);
    assert.ok(html.includes(`${locale === 'es' ? '/es/contacto/' : '/contact/'}?service=airbnb-cleaning`));
    const whatsapp = getWhatsappUrl(locale, 'airbnb-cleaning').replaceAll('&', '&amp;');
    assert.ok(html.includes(whatsapp), `${locale} includes the service-specific WhatsApp URL`);
    assert.doesNotMatch(html, /"@type":"FAQPage"/);
  }

  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${enPath}`));
  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${esPath}`));
});

test('built service cards keep exactly two Airbnb actions and existing actions for other services', async () => {
  const [en, es] = await Promise.all([
    built('services/index.html'),
    built('es/servicios/index.html')
  ]);

  for (const [html, locale] of [[en, 'en'], [es, 'es']]) {
    const card = html.match(new RegExp(
      locale === 'es'
        ? '<h3[^>]*>Limpieza de Airbnb y Alquileres Vacacionales<\\/h3>([\\s\\S]*?)<\\/article>'
        : '<h3[^>]*>Airbnb &amp; Vacation Rental Cleaning<\\/h3>([\\s\\S]*?)<\\/article>'
    ))?.[1] ?? '';
    assert.ok(card, `${locale} Airbnb card is present`);
    assert.equal((card.match(/<a /g) ?? []).length, 2, `${locale} Airbnb card has exactly two actions`);
    assert.ok(card.includes(locale === 'es' ? 'Conocer el servicio' : 'Explore the service'));
    assert.ok(card.includes('?service=airbnb-cleaning'));
    assert.doesNotMatch(card, /<details/);
    assert.equal((html.match(/<details/g) ?? []).length, 2, `${locale} cards without a landing page retain details`);
  }
});

test('built Airbnb pages keep their GA4 cta locations and show real work photos', async () => {
  for (const path of ['services/airbnb-cleaning/index.html', 'es/servicios/limpieza-airbnb/index.html']) {
    const html = await built(path);
    assert.ok(html.includes('data-analytics-location="airbnb_hero"'));
    assert.ok(html.includes('data-analytics-location="airbnb_cta"'));
    assert.equal((html.match(/src="\/images\/work\/airbnb-[a-z-]+\.webp"/g) ?? []).length, 4);
  }
});

test('villa and apartment landing has reciprocal SEO, specific actions, and real photos', async () => {
  const [config, header, translations, en, es, sitemap, enServices, esServices] = await Promise.all([
    source('src/i18n/config.ts'),
    source('src/components/Header.astro'),
    source('src/i18n/ui.ts'),
    built('services/villa-apartment-cleaning/index.html'),
    built('es/servicios/limpieza-villas-apartamentos/index.html'),
    built('sitemap-0.xml'),
    built('services/index.html'),
    built('es/servicios/index.html')
  ]);

  const enPath = '/services/villa-apartment-cleaning/';
  const esPath = '/es/servicios/limpieza-villas-apartamentos/';
  assert.equal(getPath('en', 'villaService'), enPath);
  assert.equal(getPath('es', 'villaService'), esPath);
  assert.match(config, /villaService: \{ en: 'services\/villa-apartment-cleaning', es: 'servicios\/limpieza-villas-apartamentos' \}/);
  assert.ok(header.includes(`'${enPath}': '${esPath}'`));
  assert.ok(header.includes(`'${esPath}': '${enPath}'`));

  assert.match(en, /<title>Villa &amp; Apartment Cleaning in Punta Cana \| Clean GO<\/title>/);
  assert.match(es, /<title>Limpieza de villas y apartamentos en Punta Cana \| Clean GO<\/title>/);
  assert.match(en, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${enPath}">`));
  assert.match(es, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${esPath}">`));
  assert.match(en, new RegExp(`hreflang="es" href="https://www\\.cleangopuntacana\\.com${esPath}"`));
  assert.match(es, new RegExp(`hreflang="en" href="https://www\\.cleangopuntacana\\.com${enPath}"`));

  for (const [html, locale] of [[en, 'en'], [es, 'es']]) {
    assert.equal((html.match(/<h1/g) ?? []).length, 1, `${locale} has one H1`);
    assert.ok(html.includes(`${locale === 'es' ? '/es/contacto/' : '/contact/'}?service=villa-apartment-cleaning`));
    const whatsapp = getWhatsappUrl(locale, 'villa-apartment-cleaning').replaceAll('&', '&amp;');
    assert.equal(html.split(whatsapp).length - 1, 2, `${locale} hero and final CTA use the villa WhatsApp message`);
    assert.ok(html.includes('data-analytics-location="villa_hero"'));
    assert.ok(html.includes('data-analytics-location="villa_cta"'));
    assert.doesNotMatch(html, /"@type":"FAQPage"/);
    const photos = [...html.matchAll(/<img src="(\/images\/work\/villa-[a-z-]+\.webp)" alt="([^"]+)"/g)];
    assert.equal(photos.length, 4, `${locale} shows four real photos`);
    for (const [, , alt] of photos) assert.ok(alt.length > 15, `${locale} photo has a descriptive alt`);
  }

  for (const phrase of ['Visits during longer absences', 'Visitas durante ausencias prolongadas', 'copy: "Real photos from villas and apartments serviced by Clean GO."', 'copy: "Fotos reales de villas y apartamentos atendidos por Clean GO."']) {
    assert.ok(translations.includes(phrase), `localized content includes: ${phrase}`);
  }

  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${enPath}`));
  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${esPath}`));

  for (const [html, locale] of [[enServices, 'en'], [esServices, 'es']]) {
    const card = html.match(new RegExp(
      locale === 'es'
        ? '<h3[^>]*>Limpieza de Villas y Apartamentos<\\/h3>([\\s\\S]*?)<\\/article>'
        : '<h3[^>]*>Villa &amp; Apartment Cleaning<\\/h3>([\\s\\S]*?)<\\/article>'
    ))?.[1] ?? '';
    assert.ok(card.includes(locale === 'es' ? esPath : enPath), `${locale} villa card links to its landing`);
    assert.ok(card.includes('?service=villa-apartment-cleaning'));
    assert.doesNotMatch(card, /<details/);
  }
});

test('office landing has reciprocal SEO, office-specific actions, and no unverified photo gallery', async () => {
  const [config, header, landing, en, es, sitemap, enServices, esServices] = await Promise.all([
    source('src/i18n/config.ts'),
    source('src/components/Header.astro'),
    source('src/components/ServiceLanding.astro'),
    built('services/office-cleaning/index.html'),
    built('es/servicios/limpieza-oficinas/index.html'),
    built('sitemap-0.xml'),
    built('services/index.html'),
    built('es/servicios/index.html')
  ]);

  const enPath = '/services/office-cleaning/';
  const esPath = '/es/servicios/limpieza-oficinas/';
  assert.equal(getPath('en', 'officeService'), enPath);
  assert.equal(getPath('es', 'officeService'), esPath);
  assert.match(config, /officeService: \{ en: 'services\/office-cleaning', es: 'servicios\/limpieza-oficinas' \}/);
  assert.ok(header.includes(`'${enPath}': '${esPath}'`));
  assert.ok(header.includes(`'${esPath}': '${enPath}'`));
  assert.match(landing, /\{content\.gallery && \(/);

  assert.match(en, /<title>Office Cleaning in Punta Cana \| Clean GO<\/title>/);
  assert.match(es, /<title>Limpieza de oficinas en Punta Cana \| Clean GO<\/title>/);
  assert.match(en, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${enPath}">`));
  assert.match(es, new RegExp(`<link rel="canonical" href="https://www\\.cleangopuntacana\\.com${esPath}">`));
  assert.match(en, new RegExp(`hreflang="es" href="https://www\\.cleangopuntacana\\.com${esPath}"`));
  assert.match(es, new RegExp(`hreflang="en" href="https://www\\.cleangopuntacana\\.com${enPath}"`));

  for (const [html, locale] of [[en, 'en'], [es, 'es']]) {
    assert.equal((html.match(/<h1/g) ?? []).length, 1, `${locale} has one H1`);
    assert.ok(html.includes(`${locale === 'es' ? '/es/contacto/' : '/contact/'}?service=office-cleaning`));
    const whatsapp = getWhatsappUrl(locale, 'office-cleaning').replaceAll('&', '&amp;');
    assert.equal(html.split(whatsapp).length - 1, 2, `${locale} hero and final CTA use the office WhatsApp message`);
    assert.ok(html.includes('data-analytics-location="office_hero"'));
    assert.ok(html.includes('data-analytics-location="office_cta"'));
    assert.doesNotMatch(html, /office-gallery-title|\/images\/work\//, `${locale} shows no work-photo gallery without real office photos`);
    assert.doesNotMatch(html, /"@type":"FAQPage"/);
  }

  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${enPath}`));
  assert.ok(sitemap.includes(`https://www.cleangopuntacana.com${esPath}`));

  for (const [html, locale] of [[enServices, 'en'], [esServices, 'es']]) {
    const card = html.match(new RegExp(
      locale === 'es'
        ? '<h3[^>]*>Limpieza de Oficinas<\\/h3>([\\s\\S]*?)<\\/article>'
        : '<h3[^>]*>Office Cleaning<\\/h3>([\\s\\S]*?)<\\/article>'
    ))?.[1] ?? '';
    assert.ok(card.includes(locale === 'es' ? esPath : enPath), `${locale} office card links to its landing`);
    assert.ok(card.includes('?service=office-cleaning'));
    assert.doesNotMatch(card, /<details/);
  }
});
