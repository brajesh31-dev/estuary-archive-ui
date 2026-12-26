const modes=["empty","algae","shell","stone"];
const colors={empty:"#315c59",algae:"#91ac74",shell:"#dfcca0",stone:"#829b9d"};
const normalize=v=>Array.from({length:16},(_,i)=>modes.includes(v?.[i])?v[i]:"empty");
export class QuadratCounter extends HTMLElement{
 static formAssociated=true;static observedAttributes=["disabled"];
 #internals=this.attachInternals();#state={cells:normalize([])};#tool="algae";#disabled=false;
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


.quadrat{position:relative;background:repeating-linear-gradient(20deg,#264e4c 0,#264e4c 17px,#214442 18px,#2b5150 23px);padding:10px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;border:3px solid #b7a57f;border-radius:5px;box-shadow:inset 0 0 0 1px #f2ddac,inset 0 0 12px #081d22}.cell{position:relative;aspect-ratio:1;min-height:0;overflow:hidden;padding:0;background:#193f3e88;border:1px solid #759789;border-radius:2px;color:#e0d5b3}.cell:hover{background:#466f61}.cell .symbol{display:block;width:55%;height:55%;position:absolute;inset:22%;border-radius:45%;transition:transform .2s cubic-bezier(.3,.75,.35,1.2);transform:scale(.92);opacity:1;box-shadow:0 2px 4px #0d272d55}.cell[data-species=empty] .symbol{opacity:0;transform:scale(.2)}.cell[data-species=algae] .symbol{border-radius:45% 3% 48% 7%;transform:rotate(-28deg);background:repeating-linear-gradient(50deg,#9eb77b 0,#9eb77b 5px,#597e56 6px,#6c925e 8px)}.cell[data-species=shell] .symbol{border-radius:50% 50% 20% 20%;background:repeating-conic-gradient(from 0deg,#ead6a3 0deg,#ead6a3 14deg,#a99d72 15deg,#d2c08b 21deg)}.cell[data-species=stone] .symbol{border-radius:37% 54% 33% 46%;background:radial-gradient(ellipse at 33% 24%,#c6d2c7,#6d8a8c 49%,#395c63 93%);transform:rotate(16deg)}.coordinate{position:absolute;left:3px;bottom:2px;font:8px ui-monospace;color:#d4e1be7d}.tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.tools button{min-width:0;padding:5px 2px;font-size:10px}.hist{display:flex;gap:2px;height:10px;background:#122c31;border:1px solid #607c70;border-radius:3px;overflow:hidden}.hist i{display:block;transition:width .2s}.legend{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}.legend div{display:grid;gap:1px}.legend strong{font:13px ui-monospace;color:#e0cb98}.actions{display:flex;justify-content:space-between;align-items:center;gap:6px}.actions button{min-height:32px;font-size:11px}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 11 / Quadrat count</div><div class="small">Sixteen survey cells / keyed coverage</div></div><div class="readout" id="coverage">0%</div></div>
<div class="quadrat" aria-label="Sixteen observation cells">${Array.from({length:16},(_,i)=>`<button class="cell" data-cell="${i}" data-species="empty" type="button" aria-label="Cell ${i+1}: empty"><i class="symbol" aria-hidden="true"></i><span class="coordinate" aria-hidden="true">${String.fromCharCode(65+Math.floor(i/4))}${i%4+1}</span></button>`).join("")}</div>
<div class="tools" aria-label="Marking tool">${modes.map(mode=>`<button type="button" data-tool="${mode}" aria-pressed="false">${mode==="empty"?"Erase":mode[0].toUpperCase()+mode.slice(1)}</button>`).join("")}</div>
<div class="hist" aria-hidden="true">${modes.map(mode=>`<i data-count="${mode}" style="background:${colors[mode]}"></i>`).join("")}</div>
<div class="legend" aria-live="polite">${modes.slice(1).map(mode=>`<div><span class="small">${mode.toUpperCase()}</span><strong id="${mode}-count">0</strong></div>`).join("")}</div>
<div class="actions"><span id="total" class="small">0 / 16 marked</span><button type="button" id="clear">Clear quadrat</button></div></div>`;
 const r=this.shadowRoot;r.querySelectorAll("[data-tool]").forEach(button=>button.addEventListener("click",()=>{if(!this.disabled){this.#tool=button.dataset.tool;this.#render()}}));r.querySelectorAll("[data-cell]").forEach(button=>button.addEventListener("click",()=>{if(this.disabled)return;const cells=this.value.cells;cells[Number(button.dataset.cell)]=this.#tool;this.#commit(cells,true)}));r.getElementById("clear").addEventListener("click",()=>{if(!this.disabled)this.#commit([],true)});
 }
 connectedCallback(){this.#render()}attributeChangedCallback(){if(this.isConnected)this.#render()}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return{cells:[...this.#state.cells]}}set value(v){this.#commit(v?.cells)}
 formResetCallback(){this.#tool="algae";this.value={cells:[]}}formDisabledCallback(v){this.#disabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #commit(cells,user=false){if(user&&this.disabled)return;const next=normalize(cells),changed=next.some((v,i)=>v!==this.#state.cells[i]);this.#state={cells:next};this.#render();if(user&&changed)for(const type of ["input","change"])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("coverage"))return;const cells=this.#state.cells,counts=Object.fromEntries(modes.map(mode=>[mode,cells.filter(v=>v===mode).length])),occupied=16-counts.empty;
 r.querySelectorAll("[data-cell]").forEach(el=>{const i=Number(el.dataset.cell),mode=cells[i];el.dataset.species=mode;el.setAttribute("aria-label",`Cell ${i+1}: ${mode}. Mark as ${this.#tool}.`);el.disabled=this.disabled});
 r.querySelectorAll("[data-tool]").forEach(el=>{el.disabled=this.disabled;el.setAttribute("aria-pressed",String(el.dataset.tool===this.#tool))});r.querySelectorAll("[data-count]").forEach(el=>el.style.width=(counts[el.dataset.count]/16*100)+"%");
 for(const mode of modes.slice(1))r.getElementById(mode+"-count").textContent=counts[mode];r.getElementById("coverage").textContent=Math.round(occupied/16*100)+"%";r.getElementById("total").textContent=occupied+" / 16 marked";r.getElementById("clear").disabled=this.disabled;
 const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-quadrat-counter"))customElements.define("ea-quadrat-counter",QuadratCounter);
