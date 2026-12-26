// Shared lifecycle only. Every instrument owns its geometry, semantics and state.
class Instrument extends HTMLElement {
  static formAssociated = true;
  #internals = this.attachInternals();
  #disabled = false;
  constructor(){super();this.attachShadow({mode:"open"});}
  get disabled(){return this.hasAttribute("disabled") || this.#disabled}
  formDisabledCallback(value){this.#disabled=value;this.render();}
  formResetCallback(){this.reset();this.render();}
  formStateRestoreCallback(value){try{this.value=JSON.parse(value)}catch{/* malformed history state */}}
  commit(next, user=true){
    if(user && this.disabled)return;
    this.setState(next);
    this.render();
    if(user){this.dispatchEvent(new Event("input",{bubbles:true,composed:true}));this.dispatchEvent(new Event("change",{bubbles:true,composed:true}));}
  }
  syncForm(){
    const encoded=JSON.stringify(this.value);
    this.#internals.setFormValue(this.disabled?null:encoded,encoded);
    this.shadowRoot.querySelectorAll("input,select,button").forEach(el=>el.disabled=this.disabled);
  }
}
const clamp=(value,min,max,fallback=min)=>{
  if(value===null||value===""||!Number.isFinite(Number(value)))return fallback;
  return Math.max(min,Math.min(max,Number(value)));
};
const format=(value,digits=1)=>Number(value).toFixed(digits);

const stations=[{id:"A",x:43,y:115,name:"Mudflat",depth:1.4},{id:"B",x:113,y:79,name:"Salt marsh",depth:2.7},{id:"C",x:190,y:109,name:"Channel",depth:4.1},{id:"D",x:269,y:45,name:"Outer shelf",depth:6.3}];
export class TransectPicker extends Instrument{
  static observedAttributes=["disabled"];
  #state={stations:[]};
  constructor(){
    super();
    this.shadowRoot.innerHTML=`<style>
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

</style>
<style>.map{position:relative;aspect-ratio:320/150;overflow:hidden;background:#245358}.map svg{position:absolute;width:100%;height:100%;display:block}.point{position:absolute;transform:translate(-50%,-50%);font:750 15px ui-monospace,monospace;width:36px;height:36px;min-height:36px;border-radius:50%;padding:0;background:#25494c;border:2px solid #d4ba91;box-shadow:0 2px 6px #0006}.point[aria-pressed=true]{background:#d4ba91;color:#132d30}.route{stroke:#edcc91;stroke-width:3;stroke-linejoin:round;stroke-dasharray:6 4;fill:none}.map-legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem}.map-legend button{text-align:left;display:flex;justify-content:space-between;gap:.2rem;font-size:11px}.actions{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.actions button{font-size:11px}</style>
<div class="instrument"><div class="header"><div><div class="serial">EA — 03 / Transect log</div><div class="small">Select ordered field stations</div></div><div class="readout"><span id="count">0</span>/4</div></div>
<div class="map meter"><svg viewBox="0 0 320 150" aria-hidden="true"><path fill="#91a69b" d="M0 0H320V32Q290 18 254 40Q211 64 157 38T66 74Q40 82 0 63Z"/><path fill="#bdc7ae" d="M0 0H320V20Q260 15 234 28T160 23T86 39T0 43Z"/><path fill="none" stroke="#b5d2b7" opacity=".32" d="M0 95Q48 115 95 89T170 84T241 73T320 60M0 125Q48 140 95 117T170 112T241 95T320 83"/><path fill="none" stroke="#e3e5cd" opacity=".75" stroke-width="1" d="M0 65Q40 83 73 64T140 41Q173 50 213 44T280 28T320 32"/><polyline id="route" class="route" points=""/></svg>
${stations.map(s=>`<button class="point" style="left:${s.x/320*100}%;top:${s.y/150*100}%" type="button" data-id="${s.id}" aria-label="Map station ${s.id}, ${s.name}" aria-pressed="false">${s.id}</button>`).join("")}</div>
<div class="map-legend">${stations.map(s=>`<button type="button" data-id="${s.id}" aria-pressed="false"><span>${s.id} / ${s.name}</span><span>${s.depth}m</span></button>`).join("")}</div>
<div class="actions"><span class="output" id="summary" aria-live="polite">No stations selected.</span><button id="clear" type="button">Clear</button></div></div>`;
    this.shadowRoot.querySelectorAll("[data-id]").forEach(button=>button.addEventListener("click",()=>{
      const id=button.dataset.id,items=this.value.stations;this.commit({stations:items.includes(id)?items.filter(v=>v!==id):[...items,id]});
    }));
    this.shadowRoot.getElementById("clear").addEventListener("click",()=>this.commit({stations:[]}));
  }
  connectedCallback(){this.render()}
  attributeChangedCallback(){if(this.isConnected)this.render()}
  reset(){this.setState({stations:[]})}
  setState(next){this.#state={stations:Array.isArray(next?.stations)?[...new Set(next.stations.filter(id=>stations.some(s=>s.id===id)))]:[]}}
  get value(){return {stations:[...this.#state.stations]}}
  set value(next){this.commit(next,false)}
  render(){
    const root=this.shadowRoot;if(!root?.getElementById("route"))return;
    const {stations:ids}=this.value;const selected=ids.map(id=>stations.find(s=>s.id===id));
    root.getElementById("route").setAttribute("points",selected.map(s=>s.x+","+s.y).join(" "));
    root.getElementById("count").textContent=ids.length;
    root.querySelectorAll("[data-id]").forEach(button=>button.setAttribute("aria-pressed",String(ids.includes(button.dataset.id))));
    root.getElementById("summary").textContent=ids.length?"Order: "+ids.join(" → "):"No stations selected.";
    this.syncForm();
  }
}
if(!customElements.get("ea-transect-picker"))customElements.define("ea-transect-picker",TransectPicker);
