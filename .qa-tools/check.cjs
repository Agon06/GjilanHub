const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const results = [];
  for (const route of ['/', '/login', '/signup', '/verify-email', '/advertise', '/user', '/admin']) {
    await page.goto('http://localhost:5173' + route, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1200);
    results.push({ route, finalPath: new URL(page.url()).pathname, textLength: (await page.locator('body').innerText()).length, errors: errors.splice(0) });
  }
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  const buttons = await page.getByRole('button').allTextContents();
  const links = await page.locator('a[href]').evaluateAll(els => els.map(e => ({text:e.textContent.trim(),href:e.getAttribute('href')})));
  await page.screenshot({ path: '.qa-tools/desktop.png' });
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({ path: '.qa-tools/mobile.png' });
  const mobile = await page.evaluate(() => ({width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
  const source = fs.readFileSync('backend/index.js','utf8');
  const endpoints = [...source.matchAll(/app\.(get|post|put|delete)\('([^']+)'/g)].map(m=>({method:m[1].toUpperCase(),path:m[2].replace(':id','000000000000000000000000')}));
  const api = await Promise.all(endpoints.map(async item => {
    const r = await fetch('http://localhost:5173'+item.path,{method:item.method, ...(item.method==='GET'?{}:{headers:{'Content-Type':'application/json'},body:'{}'}),signal:AbortSignal.timeout(20000)});
    const body = await r.json();
    return {...item,status:r.status,source:r.headers.get('x-gjilanhub-news-source'),detail:body.error||body.database||(Array.isArray(body)?`items: ${body.length}`:Object.keys(body).join(', '))};
  }));
  const report = { routes:results, mobile, buttons,links, api, errors };
  fs.writeFileSync('.qa-tools/results.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify({routes:results,mobile,api,errors},null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});
