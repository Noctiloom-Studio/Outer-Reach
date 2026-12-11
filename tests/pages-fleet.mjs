import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {chromium} from "playwright";
const base=process.env.SITE_URL;if(!base)throw new Error("SITE_URL missing");
const url=new URL(base);url.searchParams.set("fleet-test","1");url.searchParams.set("build",process.env.GITHUB_SHA||"");
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});
 await page.goto(url.href);await page.locator(".title-logo").evaluate(img=>img.decode());await page.locator(".title-background").evaluate(img=>img.decode());assert.deepEqual(await page.locator(".title-background").evaluate(img=>[img.naturalWidth,img.naturalHeight]),[1024,1536]);const backgroundUrl=await page.locator(".title-background").evaluate(img=>img.currentSrc);const backgroundResponse=await page.request.get(backgroundUrl);assert.ok(backgroundResponse.ok());assert.equal(createHash("sha256").update(await backgroundResponse.body()).digest("hex"),"ef5759b42dc37223010c126c625e7ed3ea1e79125d4e66d1f39195e311c73ad2");assert.equal(await page.title(),"Outer Reach");assert.equal(await page.locator("#account-play").isVisible(),true);await page.locator("#title-news").tap();await page.locator("#news-back").tap();await page.locator("#play").tap();assert.equal(await page.locator("#pilot-identity").getAttribute("data-state"),"guest");
 await page.waitForFunction(()=>document.querySelector("#world").dataset.shipArt==="astrion-vega");
 await page.locator('[data-window="ship"]').tap();
 assert.equal(await page.locator(".ship-preview").count(),16);
 await page.waitForFunction(()=>[...document.querySelectorAll(".ship-preview img")].every(i=>i.complete&&[64,96,128,192].includes(i.naturalWidth)));
 const ids=await page.locator("[data-test-fleet]").evaluateAll(els=>els.map(e=>e.dataset.testFleet));
 assert.equal(ids.length,16);
 for(const id of ids){const b=page.locator('[data-test-fleet="'+id+'"]');if(!await b.isDisabled())await b.tap();await page.waitForFunction(id=>document.querySelector("#world").dataset.shipArt===id,id);}
 assert.deepEqual(errors,[]);console.log("Site public : 16 coques, 16 aperçus et atlas chargés.");
}finally{await browser.close();}
