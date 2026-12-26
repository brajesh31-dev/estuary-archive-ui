const {chromium}=require('playwright'); const assert=require('node:assert/strict'); const {spawn}=require('node:child_process');
(async()=>{
 const server=spawn("python",["-m","http.server","8849","--bind","127.0.0.1"],{stdio:"ignore"});
 let browser;
 try{
  await new Promise(resolve=>setTimeout(resolve,350));
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
  for(const width of [1280,390,320]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?"reduce":"no-preference"});
   const errors=[];page.on("pageerror",error=>errors.push(String(error)));
   await page.goto("http://127.0.0.1:8849/");
   await page.waitForFunction(()=>['ea-tide-plot','ea-depth-sampler','ea-transect-picker'].every(tag=>customElements.get(tag)));
   await page.waitForFunction(()=>document.querySelector("img").complete&&document.querySelector("img").naturalWidth>0);
   assert.equal(await page.locator("img").evaluate(el=>el.complete&&el.naturalWidth>0),true);
   const tide=page.locator("ea-tide-plot");const wave=tide.locator("#wave");
   const before=await wave.getAttribute("d");
   await tide.getByLabel("Tidal range").press("ArrowRight");
   assert.equal(await tide.evaluate(el=>el.value.range),2.5);
   assert.notEqual(await wave.getAttribute("d"),before);
   const time=await tide.locator("#time").innerText();
   await tide.getByRole("slider",{name:"Observation hour",exact:true}).press("ArrowRight");
   assert.notEqual(await tide.locator("#time").innerText(),time);
   const sampler=page.locator("ea-depth-sampler");
   await sampler.getByLabel("Sampler depth in metres").press("ArrowRight");
   assert.equal(await sampler.evaluate(el=>el.value.depth),30);
   await sampler.getByRole("button",{name:"Capture sample"}).click();
   assert.deepEqual(await sampler.evaluate(el=>el.value.samples),[30]);
   await sampler.getByRole("button",{name:"Clear log"}).click();
   assert.deepEqual(await sampler.evaluate(el=>el.value.samples),[]);
   const route=page.locator("ea-transect-picker");
   await route.getByRole("button",{name:"Map station C, Channel"}).click();
   await route.getByRole("button",{name:"Map station A, Mudflat"}).click();
   assert.deepEqual(await route.evaluate(el=>el.value.stations),["C","A"]);
   assert.equal(await route.locator("#route").getAttribute("points"),"190,109 43,115");
   await route.getByRole("button",{name:"Map station C, Channel"}).click();
   assert.deepEqual(await route.evaluate(el=>el.value.stations),["A"]);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.deepEqual(errors,[]);
   await page.close();
  }
  let page=await browser.newPage();
  for(const [slug,tag,val] of [["tide-plot","ea-tide-plot",{hour:6,range:2.4}],["depth-sampler","ea-depth-sampler",{depth:25,samples:[]}],["transect-picker","ea-transect-picker",{stations:[]}]]) {
   await page.goto("http://127.0.0.1:8849/components/"+slug+"/demo.html");
   await page.waitForFunction(tag=>!!customElements.get(tag),tag);
   assert.deepEqual(await page.locator(tag).evaluate(el=>el.value),val);
   assert.deepEqual(await page.locator("form").evaluate(form=>JSON.parse(new FormData(form).get("control"))),val);
   await page.locator(tag).evaluate((el,tag)=>{el.value=tag==="ea-tide-plot"?{hour:0,range:1}:tag==="ea-depth-sampler"?{depth:60,samples:[30]}:{stations:["D"]}},tag);
   await page.getByRole("button",{name:"Reset form"}).click();
   assert.deepEqual(await page.locator(tag).evaluate(el=>el.value),val);
   await page.locator(tag).evaluate(el=>{el.setAttribute("disabled","")});
   assert.equal(await page.locator("form").evaluate(form=>new FormData(form).get("control")),null);
  }
  await page.close();console.log("Interactive geometry, input, form reset, disabled, hero and responsive checks passed.");
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
