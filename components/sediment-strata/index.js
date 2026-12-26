const samples=[{id:"silt",name:"Fine silt",height:26,paint:"repeating-linear-gradient(9deg,#ae9774 0,#ae9774 5px,#8a7b62 6px,#c7ae8a 8px)"},{id:"sand",name:"Coarse sand",height:34,paint:"radial-gradient(circle at 25% 40%,#e9cd8e 0 2px,transparent 3px),radial-gradient(circle at 70% 70%,#987444 0 2px,transparent 3px),#c9a66e"},{id:"shell",name:"Shell bed",height:18,paint:"repeating-linear-gradient(140deg,#e6e1c4 0,#e6e1c4 8px,#aab2a0 9px,#c5c5a7 13px)"},{id:"peat",name:"Organic peat",height:22,paint:"repeating-linear-gradient(22deg,#627c5e 0,#627c5e 6px,#38594e 7px,#9ba77a 10px)"}];
const defaultOrder=samples.map(s=>s.id);
export class SedimentStrata extends HTMLElement{
 static formAssociated=true;static observedAttributes=["disabled"];
 #internals=this.attachInternals();#state={order:[...defaultOrder]};#disabled=false;#drag=null;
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


.strata{position:relative;display:grid;grid-template-columns:1fr 65px;gap:14px;padding:12px 16px;min-height:185px;background:linear-gradient(145deg,#355e5d,#153138)}.core{border:2px solid #b9c6af;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;background:#0e282b;position:relative;box-shadow:0 0 0 5px #72958928,inset 0 0 12px #0b2427}.core::after{content:"";pointer-events:none;position:absolute;inset:0;background:linear-gradient(90deg,#001c2555,transparent 20%,#f8eccd22 48%,transparent 74%,#0a20295c);border-radius:25px}.layer{position:relative;width:100%;border-bottom:1px solid #293e3860;display:flex;align-items:center;padding:.2rem 1rem;color:#10292a;font:750 10px ui-monospace;letter-spacing:.04em;cursor:grab;text-shadow:0 1px #f8eed33b;transition:transform .25s}.layer:active{cursor:grabbing}.layer[data-id=shell]{color:#1c3736}.layer[data-id=peat]{color:#f5edc5;text-shadow:0 1px #123c3b}.ruler{display:flex;flex-direction:column;justify-content:space-between;font:11px ui-monospace;color:#aad0bc;padding-block:5px;border-left:1px solid #84a393}.ruler span{position:relative;padding-left:12px}.ruler span::before{content:"";position:absolute;top:50%;left:0;width:8px;border-top:1px solid #b9ceba}.layer-list{display:grid;gap:.35rem}.layer-row{display:grid;grid-template-columns:12px 1fr 36px 36px;align-items:center;gap:.45rem;border-bottom:1px solid #597975;padding:.2rem 0}.swatch{width:12px;height:12px;border-radius:2px;border:1px solid #b3bda1}.layer-row strong{font-size:12px;color:#d7e4d5;min-width:0}.layer-row button{min-height:31px;padding:.2rem;font-size:15px}.foot{font:10px ui-monospace;color:#acd0b7}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 08 / Strata core</div><div class="small">Ordered sediment layer record</div></div><div class="readout">100cm</div></div>
<div class="strata meter"><div class="core" id="core" role="img" aria-label="Sediment layers in the current order. Drag layers or use move buttons."></div><div class="ruler" aria-hidden="true"><span>0cm</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>
<div id="layer-list" class="layer-list" aria-label="Sediment layer order"></div><button type="button" id="reset">Restore natural order</button><div class="foot" id="summary" aria-live="polite">TOP → BOTTOM</div></div>`;
 const r=this.shadowRoot;r.getElementById("reset").addEventListener("click",()=>{if(!this.disabled)this.#commit(defaultOrder,true)});
 }
 connectedCallback(){this.#render()}attributeChangedCallback(){if(this.isConnected)this.#render()}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return{order:[...this.#state.order]}}set value(v){this.#commit(v?.order)}
 formResetCallback(){this.value={order:defaultOrder}}formDisabledCallback(v){this.#disabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #commit(order,user=false){if(user&&this.disabled)return;const list=Array.isArray(order)?[...new Set(order.filter(id=>defaultOrder.includes(id)))]:[];for(const id of defaultOrder)if(!list.includes(id))list.push(id);const changed=list.some((id,i)=>id!==this.#state.order[i]);this.#state={order:list};this.#render();if(user&&changed)for(const type of ["input","change"])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #move(id,delta){const list=this.value.order,from=list.indexOf(id),to=from+delta;if(from<0||to<0||to>=list.length)return;list.splice(to,0,list.splice(from,1)[0]);this.#commit(list,true);const button=this.shadowRoot.querySelector(`button[data-move="${delta}"][data-id="${id}"]`),fallback=this.shadowRoot.querySelector(`button:not(:disabled)[data-id="${id}"]`);(button&&!button.disabled?button:fallback)?.focus()}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("core"))return;const order=this.#state.order,core=r.getElementById("core"),list=r.getElementById("layer-list");core.replaceChildren();list.replaceChildren();let top=0;
 for(const [i,id] of order.entries()){const sample=samples.find(s=>s.id===id),layer=document.createElement("div");layer.className="layer";layer.dataset.id=id;layer.style.minHeight=sample.height+"px";layer.style.flex=sample.height;layer.style.background=sample.paint;layer.draggable=!this.disabled;layer.textContent=sample.name+" · "+sample.height+" cm";
 layer.addEventListener("dragstart",e=>{if(this.disabled){e.preventDefault();return}this.#drag=id;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",id)});layer.addEventListener("dragover",e=>{if(this.#drag&&!this.disabled)e.preventDefault()});layer.addEventListener("drop",e=>{e.preventDefault();if(!this.#drag||this.#drag===id||this.disabled)return;const next=this.value.order,from=next.indexOf(this.#drag);next.splice(from,1);next.splice(i,0,this.#drag);this.#drag=null;this.#commit(next,true)});layer.addEventListener("dragend",()=>{this.#drag=null});core.append(layer);
 const row=document.createElement("div");row.className="layer-row";const swatch=document.createElement("i");swatch.className="swatch";swatch.style.background=sample.paint;const name=document.createElement("strong");name.textContent=sample.name+" · "+top+"–"+(top+sample.height)+"cm";top+=sample.height;row.append(swatch,name);
 for(const [delta,word,symbol] of [[-1,"up","↑"],[1,"down","↓"]]){const button=document.createElement("button");button.type="button";button.dataset.id=id;button.dataset.move=delta;button.textContent=symbol;button.setAttribute("aria-label","Move "+sample.name+" "+word);button.disabled=this.disabled||(delta<0?i===0:i===order.length-1);button.addEventListener("click",()=>this.#move(id,delta));row.append(button)}list.append(row)
 }
 r.getElementById("reset").disabled=this.disabled;r.getElementById("summary").textContent="TOP → "+order.map(id=>samples.find(s=>s.id===id).name).join(" → ");const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-sediment-strata"))customElements.define("ea-sediment-strata",SedimentStrata);
