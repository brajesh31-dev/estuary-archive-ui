const specimens=[{id:"silt",name:"Silt",detail:"Fine cohesive sediment",color:"#b7a180",pattern:"fine"},{id:"sand",name:"Sand",detail:"Granular mineral sample",color:"#d7b67b",pattern:"sand"},{id:"shell",name:"Shell",detail:"Calcareous fragments",color:"#e4e1c7",pattern:"shell"},{id:"algae",name:"Algae",detail:"Organic coastal matter",color:"#809d75",pattern:"algae"}];
export class SpecimenCarousel extends HTMLElement{
 static formAssociated=true;static observedAttributes=["selected","locked","disabled"];
 #internals=this.attachInternals();#state={selected:"silt",locked:false};#fieldDisabled=false;#init=false;#turn=0;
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


.stage{position:relative;aspect-ratio:320/185;overflow:hidden;background:linear-gradient(155deg,#315d5c,#102d32);isolation:isolate}.wheel{position:absolute;inset:3% 17%;width:66%;height:94%;transform:rotate(var(--rotation,0deg));transition:transform .55s cubic-bezier(.22,.79,.17,1.13);transform-origin:center;filter:drop-shadow(0 4px 5px #0008)}.bezel{fill:#23494b;stroke:#b5a179;stroke-width:3}.ring{fill:none;stroke:#8eae9e;stroke-width:.8}.pin{position:absolute;top:4%;left:calc(50% - 10px);width:20px;height:24px;clip-path:polygon(0 0,100% 0,50% 100%);background:linear-gradient(#f2d19b,#b77f46);z-index:2;filter:drop-shadow(0 2px 3px #0e2428)}.glass{position:absolute;inset:6% 17%;border-radius:50%;box-shadow:inset 0 0 15px #8adad91d;pointer-events:none}.selection{display:flex;align-items:center;justify-content:space-between;gap:.6rem}.selection .small{display:block}.selection strong{font:19px Georgia;color:#f0d49e}.actions{display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:.4rem}.options{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem}.options button{min-width:0;font-size:11px;padding:.45rem .15rem}.actions button{font-size:11px;min-width:0;padding:.4rem .2rem}.lock{color:#f6ddad}.sealed .pin{background:#d9e7c6}.sealed{border-color:#a4bda4}.status{font:11px ui-monospace;color:#b9ced0}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 05 / Sample wheel</div><div class="small">Keyed classification index</div></div><div class="readout" id="code">01</div></div>
<div class="stage meter" id="stage"><div class="pin"></div><svg class="wheel" viewBox="0 0 200 200" aria-hidden="true">
<defs><pattern id="fine" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#a88f70"/><circle cx="1" cy="2" r=".7" fill="#74674f"/><circle cx="5" cy="5" r=".6" fill="#d6c19b"/></pattern><pattern id="sand" width="13" height="11" patternUnits="userSpaceOnUse"><rect width="13" height="11" fill="#b49765"/><circle cx="3" cy="4" r="2.1" fill="#e6ca8b"/><circle cx="10" cy="9" r="1.6" fill="#77613e"/><circle cx="9" cy="2" r="1.4" fill="#f0d5a1"/></pattern><pattern id="shell" width="19" height="16" patternUnits="userSpaceOnUse"><rect width="19" height="16" fill="#c0c1a5"/><path d="M3 12l7-8 5 8zM14 2l4 3-5 2z" fill="#f2e8cb" stroke="#8e917b" stroke-width=".5"/></pattern><pattern id="algae" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#617b58"/><path d="M3 16Q4 7 14 6M6 12l-3-6M10 10l2-6M4 15l7 2" stroke="#b1b985" stroke-width="2.4" fill="none" stroke-linecap="round"/></pattern></defs>
<circle class="bezel" cx="100" cy="100" r="94"/><circle class="ring" cx="100" cy="100" r="87"/>
${specimens.map((s,i)=>`<g transform="rotate(${i*90} 100 100)"><path d="M100 100L42 42A82 82 0 0 1 158 42Z" fill="url(#${s.pattern})" stroke="#203f40" stroke-width="3"/><path d="M100 19V28" stroke="#efce9b" stroke-width="2"/></g>`).join("")}
<circle cx="100" cy="100" r="32" fill="#183a3c" stroke="#d2b387" stroke-width="2"/><circle cx="100" cy="100" r="23" fill="#285154" stroke="#749282"/><path d="M90 100h20M100 90v20" stroke="#c9ad7f" stroke-width="1.6"/></svg><div class="glass"></div></div>
<div class="selection"><div><strong id="name" aria-live="polite">Silt</strong><span id="detail" class="small">Fine cohesive sediment</span></div><span id="status" class="status">UNSEALED</span></div>
<div class="actions"><button id="prev" type="button" aria-label="Previous specimen">◀</button><button id="lock" type="button" aria-pressed="false">Seal selection</button><button id="next" type="button" aria-label="Next specimen">▶</button></div>
<div class="options">${specimens.map(s=>`<button type="button" data-id="${s.id}" aria-pressed="false">${s.name}</button>`).join("")}</div></div>`;
 const r=this.shadowRoot;r.getElementById("prev").addEventListener("click",()=>this.#step(-1));r.getElementById("next").addEventListener("click",()=>this.#step(1));r.getElementById("lock").addEventListener("click",()=>{if(!this.disabled)this.#commit({...this.value,locked:!this.#state.locked},true)});r.querySelectorAll("[data-id]").forEach(el=>el.addEventListener("click",()=>{if(!this.disabled&&!this.#state.locked)this.#commit({...this.value,selected:el.dataset.id},true)}))}
 connectedCallback(){if(!this.#init){this.#init=true;this.#reset()}this.#render()}
 attributeChangedCallback(name){if(!this.isConnected)return;if(name==="selected")this.#commit({...this.value,selected:this.getAttribute("selected")});else if(name==="locked")this.#commit({...this.value,locked:this.hasAttribute("locked")});else this.#render()}
 get disabled(){return this.hasAttribute("disabled")||this.#fieldDisabled}get value(){return {...this.#state}}set value(next){this.#commit(next)}
 #reset(){this.#commit({selected:this.getAttribute("selected")??"silt",locked:this.hasAttribute("locked")})}
 formResetCallback(){this.#reset()}formDisabledCallback(v){this.#fieldDisabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #step(direction){if(this.disabled||this.#state.locked)return;const i=specimens.findIndex(s=>s.id===this.#state.selected);this.#commit({...this.value,selected:specimens[(i+direction+4)%4].id},true)}
 #commit(next,user=false){const selected=specimens.some(s=>s.id===next?.selected)?next.selected:"silt",locked=next?.locked===true;const before=specimens.findIndex(s=>s.id===this.#state.selected),after=specimens.findIndex(s=>s.id===selected);let delta=after-before;if(delta>2)delta-=4;if(delta<-2)delta+=4;this.#turn-=delta*90;const changed=selected!==this.#state.selected||locked!==this.#state.locked;this.#state={selected,locked};this.#render();if(user&&changed){for(const type of ["input","change"])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("name"))return;const{selected,locked}=this.#state,i=specimens.findIndex(s=>s.id===selected),s=specimens[i];
 r.getElementById("stage").style.setProperty("--rotation",this.#turn+"deg");r.getElementById("stage").classList.toggle("sealed",locked);r.getElementById("name").textContent=s.name;r.getElementById("detail").textContent=s.detail;r.getElementById("code").textContent=String(i+1).padStart(2,"0");r.getElementById("status").textContent=locked?"SEALED":"UNSEALED";
 const lock=r.getElementById("lock");lock.textContent=locked?"Unseal selection":"Seal selection";lock.setAttribute("aria-pressed",String(locked));lock.disabled=this.disabled;
 for(const id of ["prev","next"])r.getElementById(id).disabled=this.disabled||locked;
 r.querySelectorAll("[data-id]").forEach(el=>{el.disabled=this.disabled||locked;el.setAttribute("aria-pressed",String(el.dataset.id===selected))});
 const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-specimen-carousel"))customElements.define("ea-specimen-carousel",SpecimenCarousel);
