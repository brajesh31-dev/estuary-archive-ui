const validPattern=value=>Array.isArray(value)?Array.from({length:8},(_,i)=>value[i]===true):[true,false,false,true,false,false,false,false];
const speed=value=>value==null||value===""||!Number.isFinite(Number(value))?450:Math.round(Math.min(1000,Math.max(400,Number(value)))/50)*50;
export class BeaconSequence extends HTMLElement{
 static formAssociated=true;static observedAttributes=["interval","disabled"];
 #internals=this.attachInternals();#state={pattern:validPattern(null),interval:450};#disabled=false;#initialized=false;#timer=null;#step=-1;
 constructor(){super();this.attachShadow({mode:"open"});this.shadowRoot.innerHTML=`<style>
:host{display:block;color:#dbe7df;font-family:system-ui,sans-serif;--ink:#dcece5;--faint:#87a8a1;--sea:#153b3f;--line:#315959;--accent:#d7b17e}
*{box-sizing:border-box}
.instrument{background:radial-gradient(ellipse at 20% 10%,#214748 0%,#102f33 54%,#132a30 100%);border:1px solid #597474;border-radius:10px;box-shadow:inset 0 1px 1px #dbe7df33,0 9px 18px #1c302528;padding:1rem;display:grid;gap:1rem;overflow:hidden}
.header{display:flex;align-items:flex-start;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:.85rem}
.serial{font:600 10px/1.4 ui-monospace,monospace;letter-spacing:.14em;color:#b7c5ad;text-transform:uppercase}
.readout{font:400 28px/1 ui-monospace,monospace;color:#e2b780;font-variant-numeric:tabular-nums}
.small{font:500 11px/1.4 ui-monospace,monospace;color:#b2c4b9}
fieldset{border:none;margin:0;padding:0;min-width:0;display:grid;gap:.7rem}
label{font-size:12px;color:#c1d7ca;font-weight:600;display:block;line-height:1.4}
input[type=range]{width:100%;accent-color:#d1ab79;min-height:26px}
input[type=number],select,button{min-height:42px;background:#183a3d;border:1px solid #76938b;color:var(--ink);border-radius:6px;font:600 13px/1.4 system-ui;padding:.6rem}
button{cursor:pointer;touch-action:manipulation}
button[aria-pressed=true],button.active{background:#cfa575;color:#102d30;border-color:#e6cfac}
button:disabled,input:disabled,select:disabled{opacity:.55;cursor:not-allowed}
button:focus-visible,input:focus-visible,select:focus-visible,svg:focus-visible{outline:2px solid #fff3b5;outline-offset:3px}
.meter{background:#0a2326;border:1px solid #597a72;border-radius:6px;position:relative;box-shadow:inset 0 0 15px #07161980}
.output{font-size:12px;color:#d1ddd3;line-height:1.5}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}


.station{height:170px;position:relative;overflow:hidden;background:linear-gradient(#274854,#355863 53%,#183e45 54%,#18333a);isolation:isolate}.station::before{content:"";position:absolute;inset:auto 0 0;height:49%;background:repeating-linear-gradient(-14deg,#8cc5b32b 0,#8cc5b32b 1px,transparent 2px,transparent 15px);mask-image:linear-gradient(#0008,#000)}.rocks{position:absolute;bottom:0;left:4%;width:55%;height:25%;background:#153036;clip-path:polygon(0 100%,0 68%,18% 52%,38% 8%,59% 23%,74% 59%,100% 72%,100% 100%)}.tower{position:absolute;left:25%;bottom:9%;width:45px;height:100px;background:repeating-linear-gradient(165deg,#d6d9c6 0,#d6d9c6 22px,#72908a 23px,#72908a 43px);clip-path:polygon(25% 0,75% 0,100% 100%,0 100%);filter:drop-shadow(2px 2px 3px #12232a)}.lantern{position:absolute;left:calc(25% + 6px);bottom:calc(9% + 94px);width:33px;height:25px;border:2px solid #b6c1a8;border-radius:3px;background:#1b363d;box-shadow:inset 0 0 0 2px #677c77}.lantern::before{content:"";position:absolute;top:-13px;left:-5px;width:39px;height:13px;background:#bcaa83;clip-path:polygon(50% 0,100% 100%,0 100%)}.station.lit .lantern{background:#fce8aa;box-shadow:0 0 12px #fae8a7,0 0 24px #f2d58c77}.beam{position:absolute;left:calc(25% + 20px);bottom:calc(9% + 101px);width:78%;height:81px;transform:translateY(45%);clip-path:polygon(0 50%,100% 0,100% 100%);background:linear-gradient(90deg,#fceba98c,#f0e2b322 77%,transparent);opacity:0;transition:opacity .08s}.station.lit .beam{opacity:1}.monitor{position:absolute;right:.6rem;top:.5rem;font:10px ui-monospace;color:#bbd1c7;text-align:right}.steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem}.steps button{min-width:0;padding:.35rem;font:600 11px ui-monospace;position:relative}.steps button::after{content:"";position:absolute;bottom:2px;width:9px;height:3px;background:#788d81;left:calc(50% - 4.5px)}.steps button[aria-pressed=true]::after{background:#fff1b3}.steps button.current{outline:2px solid #fff0ba;outline-offset:0}.play-row{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}.field-title{display:flex;justify-content:space-between}.foot{font:11px ui-monospace;color:#bad0c4}.playing .beam{transition:none}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 09 / Beacon sequence</div><div class="small">Illustrative light pattern editor</div></div><div class="readout" id="lit-count">2/8</div></div>
<div class="station meter" id="station" aria-hidden="true"><div class="rocks"></div><div class="tower"></div><div class="beam"></div><div class="lantern"></div><div class="monitor" id="monitor">FRAME / —</div></div>
<div class="steps" aria-label="Light sequence frames">${Array.from({length:8},(_,i)=>`<button type="button" data-frame="${i}" aria-label="Frame ${i+1} light" aria-pressed="false">${i+1}</button>`).join("")}</div>
<fieldset><label for="interval" class="field-title">Frame interval<span class="small" id="time">450 ms</span></label><input id="interval" type="range" min="400" max="1000" step="50" aria-label="Frame interval"></fieldset>
<div class="play-row"><button id="play" type="button" aria-pressed="false">Preview sequence</button><button id="clear" type="button">Clear frames</button></div><div class="foot" id="status" aria-live="polite">PREVIEW STOPPED</div></div>`;
 const r=this.shadowRoot;r.querySelectorAll("[data-frame]").forEach(el=>el.addEventListener("click",()=>{if(this.disabled)return;const pattern=this.value.pattern,i=Number(el.dataset.frame);pattern[i]=!pattern[i];this.#commit({...this.value,pattern},true,true)}));
 const range=r.getElementById("interval");let changed=false;range.addEventListener("input",e=>{e.stopPropagation();const before=this.#state.interval;this.#commit({...this.value,interval:Number(range.value)},true,false);changed||=before!==this.#state.interval});range.addEventListener("change",e=>{e.stopPropagation();if(changed&&!this.disabled)this.#emit("change");changed=false});
 r.getElementById("play").addEventListener("click",()=>{if(!this.disabled){if(this.#timer)this.#stop();else this.#start()}});r.getElementById("clear").addEventListener("click",()=>{if(!this.disabled)this.#commit({...this.value,pattern:Array(8).fill(false)},true,true)});
 }
 connectedCallback(){if(!this.#initialized){this.#initialized=true;this.#reset()}this.#render()}disconnectedCallback(){this.#stop()}attributeChangedCallback(name){if(!this.isConnected)return;if(name==="interval")this.#commit({...this.value,interval:this.getAttribute("interval")});else{if(this.disabled)this.#stop();this.#render()}}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return{pattern:[...this.#state.pattern],interval:this.#state.interval}}set value(next){this.#commit(next)}
 #reset(){this.#stop();this.value={pattern:validPattern(null),interval:this.getAttribute("interval")??450}}
 formResetCallback(){this.#reset()}formDisabledCallback(v){this.#disabled=v;if(v)this.#stop();this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #commit(v,user=false,final=false){if(user&&this.disabled)return;const next={pattern:validPattern(v?.pattern),interval:speed(v?.interval)},intervalChanged=next.interval!==this.#state.interval,changed=intervalChanged||next.pattern.some((n,i)=>n!==this.#state.pattern[i]);this.#state=next;if(intervalChanged&&this.#timer){clearInterval(this.#timer);this.#timer=setInterval(()=>this.#tick(),next.interval)}this.#render();if(user&&changed){this.#emit("input");if(final)this.#emit("change")}}
 #start(){if(this.#timer||this.disabled)return;this.#step=0;this.#timer=setInterval(()=>this.#tick(),this.#state.interval);this.#render()}
 #tick(){this.#step=(this.#step+1)%8;this.#render()}
 #stop(){if(this.#timer)clearInterval(this.#timer);this.#timer=null;this.#step=-1;this.#render()}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("station"))return;const{pattern,interval}=this.#state,playing=this.#timer!==null,lit=playing&&pattern[this.#step];r.getElementById("station").classList.toggle("lit",lit);r.getElementById("station").classList.toggle("playing",playing);r.getElementById("monitor").textContent="FRAME / "+(playing?this.#step+1:"—");r.getElementById("lit-count").textContent=pattern.filter(Boolean).length+"/8";
 r.querySelectorAll("[data-frame]").forEach(el=>{const i=Number(el.dataset.frame);el.disabled=this.disabled;el.classList.toggle("current",playing&&this.#step===i);el.setAttribute("aria-pressed",String(pattern[i]))});const play=r.getElementById("play");play.textContent=playing?"Pause preview":"Preview sequence";play.setAttribute("aria-pressed",String(playing));play.disabled=this.disabled;r.getElementById("clear").disabled=this.disabled;r.getElementById("interval").disabled=this.disabled;r.getElementById("interval").value=interval;r.getElementById("time").textContent=interval+" ms";const status=r.getElementById("status"),message=playing?"PREVIEW RUNNING":"PREVIEW STOPPED";if(status.textContent!==message)status.textContent=message;const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-beacon-sequence"))customElements.define("ea-beacon-sequence",BeaconSequence);
