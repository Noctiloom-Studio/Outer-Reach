import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {chromium} from "playwright";
const port=4173,base="http://127.0.0.1:"+port;const server=spawn(process.execPath,["tools/serve.mjs"],{stdio:"inherit",env:{...process.env,PORT:String(port)}});let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===49)throw new Error("Serveur indisponible");await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 for(const [width,height] of [[320,568],[360,640],[390,844],[430,932],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,hasTouch:true});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});await page.goto(base);await page.locator("#play").click();await page.waitForFunction(()=>document.querySelector("#launch").hidden);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight),"Débordement "+width+"x"+height);
  const bounds=await page.locator("#game").boundingBox();assert.ok(bounds.width<=width&&bounds.height<=height&&bounds.height>=bounds.width);
  await page.keyboard.down("ArrowRight");await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)>50);await page.keyboard.up("ArrowRight");
  await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)<10);
  const stick=await page.locator("#stick").boundingBox();await page.mouse.move(stick.x+stick.width*.8,stick.y+stick.height*.5);await page.mouse.down();await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)>30);await page.mouse.up();
  for(const id of ["map","ship","inventory","missions","comms"]){await page.locator('[data-window="'+id+'"]').click();await page.waitForFunction(()=>document.querySelector("#panel").open);const box=await page.locator("#panel").boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width+.5&&box.y+box.height<=height+.5);await page.locator("#panel-close").click();await page.waitForFunction(()=>!document.querySelector("#panel").open);}
  assert.deepEqual(errors,[],"Erreurs navigateur "+width+"x"+height);await context.close();console.log(width+"x"+height+" OK");
 }
}finally{if(browser)await browser.close();server.kill();}
