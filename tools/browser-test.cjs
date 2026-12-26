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
   await page.waitForFunction(()=>['ea-tide-plot','ea-depth-sampler','ea-transect-picker','ea-survey-brush','ea-specimen-carousel','ea-current-vane','ea-sample-divider','ea-sediment-strata','ea-beacon-sequence','ea-ledger-seal','ea-quadrat-counter','ea-station-comparator','ea-bubble-level','ea-field-timer'].every(tag=>customElements.get(tag)));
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

   // Direct chart drag changes one endpoint, and the opposite endpoint cannot be crossed.
   const brush=page.locator("ea-survey-brush"),profile=brush.locator("svg"),windowRect=brush.locator("#window");
   const originalMean=await brush.locator("#mean").innerText();
   await profile.scrollIntoViewIfNeeded();const profileBox=await profile.boundingBox();
   const px=v=>profileBox.x+(22+v/12*276)/320*profileBox.width,py=profileBox.y+profileBox.height*.48;
   await page.mouse.move(px(3),py);await page.mouse.down();await page.mouse.move(px(5),py,{steps:5});await page.mouse.up();
   assert.deepEqual(await brush.evaluate(el=>el.value),{start:5,end:9});
   assert.equal(await windowRect.getAttribute("width"),"92");
   assert.notEqual(await brush.locator("#mean").innerText(),originalMean);
   await brush.getByRole("slider",{name:"Start endpoint",exact:true}).press("End");
   assert.deepEqual(await brush.evaluate(el=>el.value),{start:9,end:9});
   await brush.getByRole("slider",{name:"End endpoint",exact:true}).press("ArrowRight");
   assert.deepEqual(await brush.evaluate(el=>el.value),{start:9,end:9.5});
   // A keyed wheel rotation is genuine state; sealing prevents all selection operations.
   const carousel=page.locator("ea-specimen-carousel"),next=carousel.getByRole("button",{name:"Next specimen"});
   await next.click();
   assert.deepEqual(await carousel.evaluate(el=>el.value),{selected:"sand",locked:false});
   assert.equal(await carousel.locator("#stage").evaluate(el=>el.style.getPropertyValue("--rotation")),"-90deg");
   await carousel.getByRole("button",{name:"Seal selection"}).click();
   assert.deepEqual(await carousel.evaluate(el=>el.value),{selected:"sand",locked:true});
   assert.equal(await next.isDisabled(),true);
   assert.equal(await carousel.getByRole("button",{name:"Shell",exact:true}).isDisabled(),true);
   await carousel.getByRole("button",{name:"Unseal selection"}).click();
   await carousel.getByRole("button",{name:"Shell",exact:true}).click();
   assert.deepEqual(await carousel.evaluate(el=>el.value),{selected:"shell",locked:false});
   // Polar pointer setting and native increment must both update vector and flow.
   const vane=page.locator("ea-current-vane"),rose=vane.locator("svg");
   await rose.scrollIntoViewIfNeeded();const box=await rose.boundingBox();
   const vx=v=>box.x+v/320*box.width,vy=v=>box.y+v/194*box.height;
   await page.mouse.move(vx(160),vy(97));await page.mouse.down();await page.mouse.move(vx(196),vy(97),{steps:5});await page.mouse.up();
   const vector=await vane.evaluate(el=>el.value);
   assert.equal(Math.abs(vector.bearing-90)<=2,true);
   assert.equal(Math.abs(vector.speed-2)<=.1,true);
   assert.equal(Number(await vane.locator("#tip").getAttribute("cx"))>190,true);
   await vane.getByRole("slider",{name:"Current speed",exact:true}).press("ArrowRight");
   assert.equal((await vane.evaluate(el=>el.value)).speed,Math.round((vector.speed+.1)*10)/10);
   await vane.getByRole("button",{name:"Still water (zero speed)"}).click();
   assert.equal((await vane.evaluate(el=>el.value)).speed,0);
   assert.equal(await rose.evaluate(el=>el.classList.contains("stilled")),true);

   // The linked allocation conserves 100 units and moves an actual balance beam.
   const divider=page.locator("ea-sample-divider");
   await divider.getByRole("slider",{name:"Field portion",exact:true}).press("ArrowRight");
   const allocated=await divider.evaluate(el=>el.value);
   assert.deepEqual(allocated,{field:41,lab:39,archive:20});
   assert.equal(allocated.field+allocated.lab+allocated.archive,100);
   assert.notEqual(await divider.locator("#balance").evaluate(el=>el.style.getPropertyValue("--tilt")),"0deg");
   await divider.getByRole("slider",{name:"Field portion",exact:true}).press("End");
   assert.deepEqual(await divider.evaluate(el=>el.value),{field:100,lab:0,archive:0});
   await divider.getByRole("button",{name:"Divide equally"}).click();
   assert.deepEqual(await divider.evaluate(el=>el.value),{field:34,lab:33,archive:33});
   const strata=page.locator("ea-sediment-strata");
   await strata.getByRole("button",{name:"Move Shell bed up",exact:true}).click();
   assert.deepEqual(await strata.evaluate(el=>el.value.order),["silt","shell","sand","peat"]);
   const peat=strata.locator(".layer[data-id=peat]"),silt=strata.locator(".layer[data-id=silt]");
   await peat.dragTo(silt);
   assert.deepEqual(await strata.evaluate(el=>el.value.order),["peat","silt","shell","sand"]);
   assert.deepEqual(await strata.locator(".layer").evaluateAll(els=>els.map(e=>e.dataset.id)),["peat","silt","shell","sand"]);
   assert.equal(await strata.getByText("Fine silt · 22–48cm",{exact:true}).count(),1);
   await strata.getByRole("button",{name:"Restore natural order"}).click();
   assert.deepEqual(await strata.evaluate(el=>el.value.order),["silt","sand","shell","peat"]);

   // Local light sequence uses the selected frames, and stopping removes timer-driven display state.
   const beacon=page.locator("ea-beacon-sequence");
   await beacon.getByRole("button",{name:"Frame 3 light",exact:true}).click();
   assert.deepEqual((await beacon.evaluate(el=>el.value)).pattern,[true,false,true,true,false,false,false,false]);
   await beacon.getByRole("slider",{name:"Frame interval",exact:true}).press("ArrowRight");
   assert.equal((await beacon.evaluate(el=>el.value)).interval,500);
   await beacon.getByRole("button",{name:"Preview sequence",exact:true}).click();
   assert.equal(await beacon.locator("#station").evaluate(el=>el.classList.contains("lit")),true);
   await page.waitForFunction(()=>{const r=document.querySelector("ea-beacon-sequence").shadowRoot;return r.getElementById("monitor").textContent==="FRAME / 2"&&!r.getElementById("station").classList.contains("lit")});
   await beacon.getByRole("button",{name:"Pause preview",exact:true}).click();
   assert.equal(await beacon.locator("#monitor").innerText(),"FRAME / —");
   assert.equal(await beacon.locator("#station").evaluate(el=>el.classList.contains("lit")),false);
   // Hold-to-seal commits only after real duration. A short hold cancels; the explicit review route is keyboard-friendly.
   const seal=page.locator("ea-ledger-seal"),hold=seal.getByRole("button",{name:"Hold to seal ledger",exact:true});
   await hold.scrollIntoViewIfNeeded();const holdBox=await hold.boundingBox(),hx=holdBox.x+holdBox.width/2,hy=holdBox.y+holdBox.height/2;
   await page.mouse.move(hx,hy);await page.mouse.down();await page.waitForTimeout(180);await page.mouse.up();
   assert.equal(await seal.evaluate(el=>el.value),false);
   assert.equal(await seal.getByRole("progressbar").getAttribute("aria-valuenow"),"0");
   await page.mouse.move(hx,hy);await page.mouse.down();await page.waitForTimeout(820);await page.mouse.up();
   assert.equal(await seal.evaluate(el=>el.value),true);
   assert.equal(await seal.locator("#stage").evaluate(el=>el.classList.contains("sealed")),true);
   await seal.getByRole("button",{name:"Clear seal",exact:true}).click();
   assert.equal(await seal.evaluate(el=>el.value),false);
   await seal.getByRole("button",{name:"Review seal",exact:true}).click();
   await seal.getByRole("button",{name:"Confirm seal",exact:true}).click();
   assert.equal(await seal.evaluate(el=>el.value),true);

   // Spatial classification is an actual sixteen-cell dataset with derived counts and coverage.
   const quadrat=page.locator("ea-quadrat-counter");
   await quadrat.getByRole("button",{name:"Cell 1: empty. Mark as algae.",exact:true}).click();
   assert.equal((await quadrat.evaluate(el=>el.value.cells))[0],"algae");
   assert.equal(await quadrat.locator("#algae-count").innerText(),"1");
   await quadrat.getByRole("button",{name:"Shell",exact:true}).click();
   await quadrat.getByRole("button",{name:"Cell 2: empty. Mark as shell.",exact:true}).click();
   assert.equal((await quadrat.evaluate(el=>el.value.cells))[1],"shell");
   assert.equal(await quadrat.locator("#coverage").innerText(),"13%");
   await quadrat.getByRole("button",{name:"Erase",exact:true}).click();
   await quadrat.getByRole("button",{name:"Cell 1: algae. Mark as empty.",exact:true}).click();
   assert.equal(await quadrat.locator("#algae-count").innerText(),"0");
   assert.equal(await quadrat.locator("#shell-count").innerText(),"1");
   await quadrat.getByRole("button",{name:"Clear quadrat"}).click();
   assert.equal(await quadrat.locator("#coverage").innerText(),"0%");
   // Independent station selectors and swap update actual selected keys and signed deltas.
   const comparator=page.locator("ea-station-comparator");
   await comparator.getByLabel("Reference A").selectOption("marsh");
   assert.deepEqual(await comparator.evaluate(el=>el.value),{left:"marsh",right:"shelf"});
   assert.equal(await comparator.locator("#delta-temperature").innerText(),"-4.1");
   assert.equal(await comparator.locator("#left-temperature").innerText(),"17.3 °C");
   await comparator.getByRole("button",{name:"Swap stations A ⇄ B",exact:true}).click();
   assert.deepEqual(await comparator.evaluate(el=>el.value),{left:"shelf",right:"marsh"});
   assert.equal(await comparator.locator("#delta-temperature").innerText(),"+4.1");

   // Two-axis reference zero is a real tare independent of raw tilt, then direct pointer adjusts raw state.
   const level=page.locator("ea-bubble-level");
   await level.getByRole("button",{name:"Set reference zero",exact:true}).click();
   assert.deepEqual(await level.evaluate(el=>el.value),{x:3,y:-2,zeroX:3,zeroY:-2});
   assert.equal(await level.locator("#rel-x").innerText(),"0.0°");
   await level.getByRole("slider",{name:"Raw X tilt",exact:true}).press("ArrowRight");
   assert.equal(await level.locator("#rel-x").innerText(),"0.1°");
   await level.getByRole("button",{name:"Clear reference",exact:true}).click();
   assert.equal(await level.locator("#rel-x").innerText(),"3.1°");
   const dial=level.locator(".dial");await dial.scrollIntoViewIfNeeded();const dialBox=await dial.boundingBox();
   await page.mouse.move(dialBox.x+dialBox.width/2,dialBox.y+dialBox.height/2);await page.mouse.down();
   await page.mouse.move(dialBox.x+dialBox.width*.75,dialBox.y+dialBox.height*.5,{steps:5});await page.mouse.up();
   assert.equal(Math.abs((await level.evaluate(el=>el.value)).x-9)<=.4,true);
   assert.equal(Math.abs((await level.evaluate(el=>el.value)).y)<=.4,true);
   // Local timer uses real elapsed time, maintains pause state, resumes and resets.
   const timer=page.locator("ea-field-timer");
   await timer.getByRole("button",{name:"10s",exact:true}).click();
   await timer.getByRole("button",{name:"Start timer",exact:true}).click();
   await page.waitForFunction(()=>document.querySelector("ea-field-timer").value.remaining<10);
   await timer.getByRole("button",{name:"Pause timer",exact:true}).click();
   const paused=await timer.evaluate(el=>el.value);
   assert.equal(paused.running,false);
   await page.waitForTimeout(350);
   assert.deepEqual(await timer.evaluate(el=>el.value),paused);
   await timer.getByRole("button",{name:"Resume timer",exact:true}).click();
   await page.waitForFunction(previous=>document.querySelector("ea-field-timer").value.remaining<previous,paused.remaining);
   await timer.getByRole("button",{name:"Reset timer",exact:true}).click();
   assert.deepEqual(await timer.evaluate(el=>el.value),{duration:10,remaining:10,running:false,complete:false});
   if(width===1280){
      await timer.getByRole("slider",{name:"Observation duration",exact:true}).press("Home");
      await timer.evaluate(el=>{el.dataset.completed="no";el.addEventListener("complete",()=>el.dataset.completed="yes",{once:true})});
      await timer.getByRole("button",{name:"Start timer",exact:true}).click();
      await page.waitForFunction(()=>document.querySelector("ea-field-timer").dataset.completed==="yes",{},{timeout:8000});
      assert.deepEqual(await timer.evaluate(el=>el.value),{duration:5,remaining:0,running:false,complete:true});
   }
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.deepEqual(errors,[]);
   await page.close();
  }
  let page=await browser.newPage();
  for(const [slug,tag,val] of [["tide-plot","ea-tide-plot",{hour:6,range:2.4}],["depth-sampler","ea-depth-sampler",{depth:25,samples:[]}],["transect-picker","ea-transect-picker",{stations:[]}],["survey-brush","ea-survey-brush",{start:3,end:9}],["specimen-carousel","ea-specimen-carousel",{selected:"silt",locked:false}],["current-vane","ea-current-vane",{bearing:45,speed:1.5}],["sample-divider","ea-sample-divider",{field:40,lab:40,archive:20}],["sediment-strata","ea-sediment-strata",{order:["silt","sand","shell","peat"]}],["beacon-sequence","ea-beacon-sequence",{pattern:[true,false,false,true,false,false,false,false],interval:450}],["ledger-seal","ea-ledger-seal",false],["quadrat-counter","ea-quadrat-counter",{cells:Array(16).fill("empty")}],["station-comparator","ea-station-comparator",{left:"mudflat",right:"shelf"}],["bubble-level","ea-bubble-level",{x:3,y:-2,zeroX:0,zeroY:0}],["field-timer","ea-field-timer",{duration:20,remaining:20,running:false,complete:false}]]) {
   await page.goto("http://127.0.0.1:8849/components/"+slug+"/demo.html");
   await page.waitForFunction(tag=>!!customElements.get(tag),tag);
   assert.deepEqual(await page.locator(tag).evaluate(el=>el.value),val);
   assert.deepEqual(await page.locator("form").evaluate(form=>JSON.parse(new FormData(form).get("control"))),val);
   await page.locator(tag).evaluate((el,tag)=>{el.value=tag==="ea-tide-plot"?{hour:0,range:1}:tag==="ea-depth-sampler"?{depth:60,samples:[30]}:tag==="ea-transect-picker"?{stations:["D"]}:tag==="ea-survey-brush"?{start:2,end:10}:tag==="ea-specimen-carousel"?{selected:"algae",locked:true}:tag==="ea-current-vane"?{bearing:270,speed:3}:tag==="ea-sample-divider"?{field:20,lab:60,archive:20}:tag==="ea-sediment-strata"?{order:["peat"]}:tag==="ea-beacon-sequence"?{pattern:[true,true],interval:800}:tag==="ea-ledger-seal"?true:tag==="ea-quadrat-counter"?{cells:["algae"]}:tag==="ea-station-comparator"?{left:"marsh",right:"channel"}:tag==="ea-bubble-level"?{x:6,y:8,zeroX:1,zeroY:2}:{duration:15,remaining:7,running:false,complete:false}},tag);
   await page.getByRole("button",{name:"Reset form"}).click();
   assert.deepEqual(await page.locator(tag).evaluate(el=>el.value),val);
   // Independent instance must not mirror the first element's mutable state.
   await page.locator(tag).evaluate(el=>{const other=document.createElement(el.localName);el.after(other);other.value=el.localName==="ea-survey-brush"?{start:0,end:1}:el.localName==="ea-specimen-carousel"?{selected:"sand",locked:true}:el.localName==="ea-current-vane"?{bearing:180,speed:3}:el.localName==="ea-transect-picker"?{stations:["B"]}:el.localName==="ea-tide-plot"?{hour:0,range:1}:el.localName==="ea-sample-divider"?{field:20,lab:60,archive:20}:el.localName==="ea-sediment-strata"?{order:["peat"]}:el.localName==="ea-beacon-sequence"?{pattern:[true,true],interval:800}:el.localName==="ea-ledger-seal"?true:el.localName==="ea-quadrat-counter"?{cells:["algae"]}:el.localName==="ea-station-comparator"?{left:"marsh",right:"channel"}:el.localName==="ea-bubble-level"?{x:6,y:8,zeroX:1,zeroY:2}:el.localName==="ea-field-timer"?{duration:15,remaining:7,running:false,complete:false}:{depth:55,samples:[5]}});
   assert.deepEqual(await page.locator(tag).first().evaluate(el=>el.value),val);
   await page.locator(tag).first().evaluate(el=>{el.setAttribute("disabled","")});
   assert.equal(await page.locator("form").evaluate(form=>new FormData(form).get("control")),null);
   await page.locator(tag).nth(1).evaluate(el=>el.remove());
  }
  await page.close();console.log("Interactive geometry, input, form reset, disabled, hero and responsive checks passed.");
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
