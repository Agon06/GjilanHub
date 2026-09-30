const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
 const browser = await chromium.launch({channel:'chrome',headless:true});
 const page = await browser.newPage();
 const errors=[]; const checks=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:5173/');
 for(const name of ['Blej','Shes','Kerkoj','Shpallje','Evente']) {
   await page.getByRole('button',{name,exact:true}).first().click();
   await page.waitForTimeout(250);
   checks.push({category:name,errors:errors.splice(0)});
 }
 await page.goto('http://localhost:5173/');
 const search=page.getByPlaceholder('Kerko lokacionin...');
 await search.fill('zzzz-no-match');
 checks.push({mapEmptyState:await page.getByText('Nuk u gjet asnje lokacion per kerkimin tend.').isVisible()});
 await search.fill('Policia');
 await page.getByRole('button',{name:/Policia.*Kliko/}).click();
 checks.push({mapSelection:await page.locator('iframe').getAttribute('title')});
 await page.route('**/api/posts',route=>route.fulfill({json:[{_id:'000000000000000000000001',title:'QA candidate',category:'Kerkoj',content:'Kerkoj: QA pune\nMosha: 25\nAftesite: Testim',location:'Gjilan',createdAt:new Date().toISOString(),status:'approved',images:[]}]}));
 await page.goto('http://localhost:5173/');
 await page.getByRole('button',{name:'Kerkoj',exact:true}).first().click();
 await page.waitForTimeout(500);
 let reportDialog=false;
 page.on('dialog',async dialog=>{reportDialog=true;await dialog.dismiss()});
 const report=page.getByRole('button',{name:'Raporto',exact:true}).first();
 if(await report.count()) {await report.click();await page.waitForTimeout(200);}
 checks.push({reportCallbackWithMockPost:reportDialog,errors:errors.splice(0)});
 fs.writeFileSync('.qa-tools/interactions.json',JSON.stringify(checks,null,2));
 console.log(JSON.stringify(checks,null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
