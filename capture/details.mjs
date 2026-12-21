import {chromium} from 'playwright';import fs from 'node:fs';
const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await page.goto('https://afends.com/',{waitUntil:'domcontentloaded'});await page.waitForTimeout(5000);
console.log('buttons',await page.locator('button').evaluateAll(es=>es.filter(e=>e.getBoundingClientRect().height).map(e=>({t:e.innerText,a:e.getAttribute('aria-label'),c:e.className})).slice(-20)));
await page.getByRole('button',{name:/close dialog/i}).click({timeout:1500}).catch(()=>{});
await page.locator('[aria-label="Close form"]').click({timeout:1500}).catch(()=>{});
await page.evaluate(()=>{document.querySelectorAll('[class*=klaviyo-form]').forEach(e=>e.remove());document.body.style.overflow='auto';});
const data=await page.evaluate(()=>({cards:[...document.querySelectorAll('product-card')].slice(0,100).map(e=>({text:e.innerText,html:e.outerHTML.slice(0,1800),href:e.querySelector('a')?.getAttribute('href'),imgs:[...e.querySelectorAll('img')].map(i=>({src:i.currentSrc||i.src,alt:i.alt}))})),footer:document.querySelector('footer')?.innerText,header:document.querySelector('header')?.innerText}));fs.writeFileSync('capture/details.json',JSON.stringify(data,null,2));
for(const width of [1440,768,390]){await page.setViewportSize({width,height:900});for(let y=0;y<4000;y+=600){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(350)}await page.evaluate(()=>{scrollTo(0,0);document.querySelectorAll('video').forEach(v=>{v.pause();v.currentTime=0});document.querySelectorAll('[class*=klaviyo-form]').forEach(e=>e.remove())});await page.screenshot({path:`capture/source/page-${width}.png`,fullPage:true});}
console.log('cards',data.cards.length,JSON.stringify(data.cards.slice(0,1)));await browser.close();
