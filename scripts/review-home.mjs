import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

// Start an isolated preview so a running development server is unaffected.
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','3100'],{stdio:['ignore','pipe','pipe'],windowsHide:true});
let output='';
server.stdout.on('data',data=>{output+=data;});
server.stderr.on('data',data=>{output+=data;});
let browser;
try {
 for(let i=0;i<60;i++){
  if(server.exitCode!==null)throw new Error(output);
  try{if((await fetch('http://127.0.0.1:3100')).ok)break;}catch{}
  await new Promise(resolve=>setTimeout(resolve,500));
 }
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-proxy-server']});
 const page=await browser.newPage({viewport:{width:1904,height:996}});
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('http://127.0.0.1:3100');
 await page.evaluate(()=>document.fonts.ready);
 await mkdir('scratch',{recursive:true});
 assert.equal(await page.locator('.hero h1').innerText(),'Zen Zhai');
 assert.equal(await page.locator('.hero-subtitle,.hero-copy>.eyebrow').count(),0);
 assert.equal(await page.locator('.hero-copy .painting-caption').count(),1);
 assert.ok(await page.evaluate(()=>document.fonts.check('16px "Zen Zhai Brush"')));
 await page.screenshot({path:'scratch/home-desktop.png'});
 await page.getByRole('slider',{name:'Feng shui preference'}).fill('2');
 assert.equal(await page.locator('.hero-meter .level-value').innerText(),'High');
 await page.getByRole('button',{name:'Switch to dark mode'}).click();
 await page.screenshot({path:'scratch/home-dark.png'});
 await page.getByRole('button',{name:'Switch to light mode'}).click();
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:844});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow at ${width}px`);
  const caption=await page.locator('.painting-caption').boundingBox();
  const meter=await page.locator('.hero-meter').boundingBox();
  assert.ok(caption.y>meter.y+meter.height,`caption overlaps meter at ${width}px`);
  if(width===390)await page.screenshot({path:'scratch/home-mobile.png'});
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.getByRole('button',{name:'Find a home',exact:true}).click();
 assert.ok(await page.locator('.property-card').count()>0);
 await page.locator('.favorite-button').first().click();
 await page.getByRole('button',{name:/^Favorites/}).click();
 assert.equal(await page.locator('.property-card').count(),1);
 await page.locator('.image-link').first().click();
 assert.ok(await page.getByRole('dialog').isVisible());
 await page.getByRole('button',{name:'Close property'}).click();
 await page.getByRole('button',{name:'The art of feng shui',exact:true}).click();
 assert.ok(await page.locator('.criterion-card').count()>0);
 assert.deepEqual(errors,[]);
 console.log('Verified original font, removed copy, preference slider, responsive layout, themes, navigation, favorites, and property dialog.');
} finally {
 await browser?.close();server.kill();
}
