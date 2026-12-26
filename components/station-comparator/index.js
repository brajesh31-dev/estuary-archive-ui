const stations=[{id:"mudflat",label:"Mudflat",temperature:18.1,salinity:12.8,turbidity:33},{id:"marsh",label:"Salt marsh",temperature:17.3,salinity:18.4,turbidity:25},{id:"channel",label:"Channel",temperature:15.7,salinity:24.6,turbidity:14},{id:"shelf",label:"Outer shelf",temperature:13.2,salinity:31.7,turbidity:5}];
const measures=[{id:"temperature",name:"TEMPERATURE",unit:"°C",max:25},{id:"salinity",name:"SALINITY",unit:"PSU",max:35},{id:"turbidity",name:"TURBIDITY",unit:"NTU",max:40}];
const valid=(id,fallback)=>stations.some(s=>s.id===id)?id:fallback;
export class StationComparator extends HTMLElement{
 static formAssociated=true;static observedAttributes=["left","right","disabled"];
 #internals=this.attachInternals();#state={left:"mudflat",right:"shelf"};#disabled=false;#initialized=false;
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


.comparison{display:grid;grid-template-columns:1fr 1px 1fr;gap:8px;background:linear-gradient(130deg,#254d50,#102e35);padding:9px;border:1px solid #78958a;border-radius:5px}.rule{background:linear-gradient(transparent,#b2bca4,transparent)}.column{display:grid;gap:12px;min-width:0}.station-tag{font:11px ui-monospace;letter-spacing:1px;color:#cfc3a0;text-align:center}.metric{display:grid;gap:4px}.metric span{font:9px ui-monospace;color:#bbd0be}.metric strong{font:15px ui-monospace;color:#e5c591}.tube{height:12px;background:#0d272d;border:1px solid #5f837a;border-radius:3px;overflow:hidden}.tube i{display:block;height:100%;width:0;background:linear-gradient(90deg,#a27b4b,#e9c88f);transition:width .35s ease}.column.right .tube i{background:linear-gradient(90deg,#476f6b,#99c8ad)}.delta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.delta div{display:grid;gap:2px}.delta strong{font:13px ui-monospace;color:#d4e0d1}.choose{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.choose select{display:block;width:100%;min-width:0;font-size:11px;padding:.5rem .25rem}.swap{width:100%;min-height:34px}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 12 / Station comparator</div><div class="small">Synthetic side-by-side reference values</div></div><div class="readout">A:B</div></div>
<div class="choose"><label for="left">Reference A<select id="left">${stations.map(s=>`<option value="${s.id}">${s.label}</option>`).join("")}</select></label><label for="right">Reference B<select id="right">${stations.map(s=>`<option value="${s.id}">${s.label}</option>`).join("")}</select></label></div>
<div class="comparison meter"><div class="column left"><div id="left-label" class="station-tag">A</div>${measures.map(m=>`<div class="metric"><span>${m.name}</span><strong id="left-${m.id}"></strong><div class="tube"><i id="left-fill-${m.id}"></i></div></div>`).join("")}</div><div class="rule"></div><div class="column right"><div id="right-label" class="station-tag">B</div>${measures.map(m=>`<div class="metric"><span>${m.name}</span><strong id="right-${m.id}"></strong><div class="tube"><i id="right-fill-${m.id}"></i></div></div>`).join("")}</div></div>
<div class="delta" aria-live="polite">${measures.map(m=>`<div><span class="small">Δ ${m.name.slice(0,4)}</span><strong id="delta-${m.id}"></strong></div>`).join("")}</div>
<button type="button" id="swap" class="swap">Swap stations A ⇄ B</button></div>`;
 const r=this.shadowRoot;for(const id of ["left","right"]){const select=r.getElementById(id);select.addEventListener("input",e=>e.stopPropagation());select.addEventListener("change",e=>{e.stopPropagation();if(!this.disabled)this.#commit({...this.value,[id]:e.target.value},true)})}r.getElementById("swap").addEventListener("click",()=>{if(!this.disabled)this.#commit({left:this.#state.right,right:this.#state.left},true)});
 }
 connectedCallback(){if(!this.#initialized){this.#initialized=true;this.#reset()}this.#render()}attributeChangedCallback(name){if(!this.isConnected)return;if(name==="disabled")this.#render();else this.#commit({...this.value,[name]:this.getAttribute(name)})}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return {...this.#state}}set value(v){this.#commit(v)}#reset(){this.value={left:this.getAttribute("left")??"mudflat",right:this.getAttribute("right")??"shelf"}}
 formResetCallback(){this.#reset()}formDisabledCallback(v){this.#disabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #commit(v,user=false){if(user&&this.disabled)return;const next={left:valid(v?.left,"mudflat"),right:valid(v?.right,"shelf")},changed=next.left!==this.#state.left||next.right!==this.#state.right;this.#state=next;this.#render();if(user&&changed)for(const type of ["input","change"])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("left-label"))return;const a=stations.find(s=>s.id===this.#state.left),b=stations.find(s=>s.id===this.#state.right);for(const [side,station] of [["left",a],["right",b]]){r.getElementById(side+"-label").textContent=station.label.toUpperCase();r.getElementById(side).value=station.id;for(const measure of measures){const val=station[measure.id];r.getElementById(side+"-"+measure.id).textContent=val.toFixed(1)+" "+measure.unit;r.getElementById(side+"-fill-"+measure.id).style.width=(val/measure.max*100)+"%"}}
 for(const measure of measures){const difference=b[measure.id]-a[measure.id];r.getElementById("delta-"+measure.id).textContent=(difference>0?"+":"")+difference.toFixed(1)}r.querySelectorAll("select,button").forEach(el=>el.disabled=this.disabled);const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-station-comparator"))customElements.define("ea-station-comparator",StationComparator);
