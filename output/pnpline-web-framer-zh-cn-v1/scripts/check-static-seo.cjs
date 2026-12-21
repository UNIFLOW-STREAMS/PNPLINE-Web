// Run after build:static. Pass the expected mode explicitly to catch a mismatched build.
// node scripts/check-static-seo.cjs allow https://pnpline.cn [out]
// node scripts/check-static-seo.cjs block https://pnpline.cn [out]
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const {chromium} = require('playwright-core');

const [mode, site, directory = 'out'] = process.argv.slice(2);
assert.ok(['allow', 'block'].includes(mode) && site, 'Expected allow|block, site origin and optional export path');
const home = new URL('/', site).href;
const pages = [home, new URL('privacy/', home).href];
const read = name => readFileSync(resolve(directory, name), 'utf8');
const visibleText = s => s.replace(/\s+/g, ' ').trim();

async function checkExport() {
  const robots = read('robots.txt');
  assert.match(robots, /^User-Agent:\s*\*\s*$/im);
  assert.match(robots, /^Allow:\s*\/\s*$/im);
  assert.doesNotMatch(robots, /^Disallow:\s*\//im);
  const siteMaps = [...robots.matchAll(/^Sitemap:\s*(\S+)/gim)].map(m => m[1]);
  assert.deepEqual(siteMaps, mode === 'allow' ? [home + 'sitemap.xml'] : []);

  const browser = await chromium.launch({executablePath: process.env.PNPLINE_BROWSER_PATH || undefined});
  try {
    const page = await browser.newPage({javaScriptEnabled: false, serviceWorkers: 'block'});
    await page.route('**/*', route => route.abort());
    const urls = await page.evaluate(xml => {
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      if (doc.documentElement.localName !== 'urlset') throw Error('Invalid sitemap');
      return [...doc.getElementsByTagName('loc')].map(n => n.textContent.trim());
    }, read('sitemap.xml'));
    assert.deepEqual(urls.sort(), mode === 'allow' ? pages : []);

    for (const url of pages) {
      const path = new URL(url).pathname.slice(1);
      await page.setContent(read(path + 'index.html'), {waitUntil: 'domcontentloaded'});
      const result = await page.evaluate(() => {
        const all = selector => [...document.querySelectorAll(selector)];
        const one = selector => {
          const found = all(selector);
          if (found.length !== 1) throw Error('Expected one ' + selector + ', found ' + found.length);
          return found[0];
        };
        const ids = all('[id]').map(el => el.id);
        const targets = all('a[href^="#"]').map(a => a.hash.slice(1));
        const controls = all('[aria-controls], [aria-labelledby], [aria-describedby]').flatMap(el =>
          ['aria-controls', 'aria-labelledby', 'aria-describedby'].flatMap(attr =>
            el.getAttribute(attr)?.trim().split(/\s+/) || []));
        const tabs = all('[role="tab"]');
        const graph = JSON.parse(one('script[type="application/ld+json"]').textContent)['@graph'];
        return {
          language: document.documentElement.lang, title: one('title').textContent, h1: one('h1').textContent,
          description: one('meta[name="description"]').content,
          robots: all('meta[name="robots"]').map(el => el.content.toLowerCase()).join(','),
          canonical: one('link[rel="canonical"]').getAttribute('href'),
          og: Object.fromEntries(all('meta[property^="og:"]').map(el => [el.getAttribute('property'), el.content])),
          graph, duplicates: ids.filter((id, i) => ids.indexOf(id) !== i),
          broken: [...targets, ...controls].filter(id => !document.getElementById(id)),
          links: all('a').map(a => a.getAttribute('href')), targets,
          tabs: tabs.length,
          emptyPanels: tabs.filter(tab => !document.getElementById(tab.getAttribute('aria-controls'))?.textContent.trim()).length,
          emptyDetails: all('details').filter(d => d.textContent.trim() === d.querySelector('summary')?.textContent.trim()).length,
          cards: all('#services .service-card').map(card => ({
            title: card.querySelector('h3').textContent, text: card.textContent, link: card.querySelector('a').getAttribute('href')
          })),
          faq: all('#faq details.faq-question').map(d => ({
            name: d.querySelector('summary').textContent.trim(),
            answer: [...d.querySelectorAll('.faq-answer p')].map(el => el.textContent).join('\n\n'),
          })),
        };
      });
      assert.equal(result.language, 'zh-CN');
      assert.ok(result.h1.trim() && result.description.trim());
      assert.equal(result.canonical, url);
      assert.equal(result.robots.includes('noindex'), mode === 'block');
      assert.equal(result.robots.includes('nofollow'), mode === 'block');
      assert.deepEqual(result.broken, []);
      assert.deepEqual(result.duplicates, []);
      assert.equal(result.emptyPanels + result.emptyDetails, 0);
      for (const href of result.links) {
        assert.ok(href && !/localhost|127\.0\.0\.1/.test(href), href);
        const target = new URL(href, url);
        if (target.origin === new URL(home).origin) assert.ok(pages.includes(target.origin + target.pathname), href);
      }
      const webPage = result.graph.find(node => node['@type'] === 'WebPage');
      assert.equal(webPage.name, result.title);
      assert.equal(webPage.description, result.description);
      assert.equal(webPage.url, url);
      assert.equal(webPage.inLanguage, result.language);
      if (url !== home) continue;

      assert.equal(result.og['og:title'], result.title);
      assert.equal(result.og['og:description'], result.description);
      assert.equal(result.og['og:url'], home);
      assert.equal(result.og['og:locale'], 'zh_CN');
      const services = result.graph.filter(node => node['@type'] === 'Service');
      assert.equal(services.length, 4);
      assert.equal(services.length, result.cards.length);
      services.forEach((service, i) => {
        const card = result.cards[i];
        assert.equal(card.title, service.name);
        assert.ok(visibleText(card.text).includes(visibleText(service.description)), service.name);
        assert.equal(new URL(card.link, home).href, service.url);
      });
      const faq = result.graph.find(node => node['@id'] === home + '#faq');
      assert.ok(result.faq.length && new Set(result.faq.map(q => q.name)).size === result.faq.length);
      assert.deepEqual(faq.mainEntity.map(q => ({name: q.name, answer: q.acceptedAnswer.text})), result.faq);
      for (const id of ['services','fulfillment-options','warehouse','returns','pricing','faq','quote']) {
        assert.ok(result.targets.includes(id), 'Missing navigation to #' + id);
      }
      console.log({mode, urls, services: services.length, questions: result.faq.length,
        tabs: result.tabs, anchors: result.targets.length});
    }
  } finally {
    await browser.close();
  }
}

checkExport().catch(error => {console.error(error); process.exitCode = 1;});
