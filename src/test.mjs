import {readFile,stat} from 'node:fs/promises';import {services} from './content.mjs';import assert from 'node:assert/strict';
for(const lang of ['fr','en'])for(const path of ['', 'about','expertise','news','contact','legal','privacy',...services.map(s=>'expertise/'+s.slug)]){const html=await readFile(`dist/${lang}/${path}/index.html`,'utf8');assert.match(html,new RegExp(`<html lang="${lang}">`));assert.match(html,/<h1[ >]/);assert.match(html,/noindex,nofollow/);assert.match(html,/\/brand\/optima-logo.jpg/);for(const [,href] of html.matchAll(/href="(\/(?:fr|en)\/[^"]*)"/g)){const url=new URL(href,'https://example.test');const file='dist'+url.pathname+'index.html';await stat(file);if(url.hash){const target=await readFile(file,'utf8');assert.ok(target.includes(`id="${url.hash.slice(1)}"`),`Missing anchor ${href}`)}}}for(const image of ['hero','academy','travel','cleaning','maintenance','delivery','personnel','property'])assert.ok((await stat(`dist/images/${image}.webp`)).size>0);console.log('All bilingual routes, internal links and visual assets verified.');

for (const lang of ['fr','en']) {
  const html = await readFile(`dist/${lang}/index.html`, 'utf8');
  for (const service of services) {
    assert.ok(html.includes(`id="service-${service.slug}"`), `Missing ${lang} service card: ${service.slug}`);
    assert.ok(!html.includes(`href="/${lang}/expertise/${service.slug}/"`), `Homepage links away to ${service.slug}`);
  }
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${anchor}"`), `Missing ${lang} anchor: ${anchor}`);
  }
}
