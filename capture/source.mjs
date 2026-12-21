import { chromium } from 'playwright';
import fs from 'node:fs';
fs.mkdirSync('capture/source',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
await page.goto('https://afends.com/',{waitUntil:'domcontentloaded'});
await page.waitForTimeout(4000);
for(let y=0;y<7000;y+=700){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(180)}
await page.evaluate(()=>{scrollTo(0,0);document.querySelectorAll('video').forEach(v=>{v.pause();v.currentTime=0})});
const survey=await page.evaluate(()=>({title:document.title,description:document.querySelector('meta[name=description]')?.content,sections:[...document.querySelector('main').children].map(e=>({id:e.id,text:e.innerText.slice(0,2000),height:e.offsetHeight,images:[...e.querySelectorAll('img')].map(i=>({src:i.currentSrc||i.src,alt:i.alt})),videos:[...e.querySelectorAll('video')].map(v=>({src:v.currentSrc,poster:v.poster})),links:[...e.querySelectorAll('a[href]')].map(a=>({text:a.innerText,href:a.getAttribute('href')}))})),tokens:[...document.querySelectorAll('h1,h2,h3,header,a,button')].filter(e=>e.getBoundingClientRect().height).slice(0,80).map(e=>({text:e.textContent.trim().slice(0,70),font:getComputedStyle(e).font,fontFamily:getComputedStyle(e).fontFamily,color:getComputedStyle(e).color})),logo:[...document.querySelectorAll('header img')].map(i=>i.src),nav:[...document.querySelectorAll('header a')].map(a=>({text:a.textContent.trim(),href:a.getAttribute('href')}))}));
fs.writeFileSync('capture/survey.json',JSON.stringify(survey,null,2));
for(const width of [1440,768,390]){await page.setViewportSize({width,height:900});await page.waitForTimeout(500);await page.screenshot({path:`capture/source/page-${width}.png`,fullPage:true});}
console.log(JSON.stringify(survey.sections.map(s=>({id:s.id,text:s.text.slice(0,500),height:s.height,images:s.images.slice(0,3),videos:s.videos})),null,2));
await browser.close();
