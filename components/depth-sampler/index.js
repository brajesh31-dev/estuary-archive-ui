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

export class DepthSampler extends Instrument{
  static observedAttributes=["depth","disabled"];
  #state={depth:0,samples:[]};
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
<style>.column{height:210px;border-radius:7px;position:relative;background:linear-gradient(#365c61,#1b4654 39%,#0b2332);overflow:hidden}.column::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0,transparent 39px,#adc4bc40 40px);opacity:.95}.line{position:absolute;left:50%;top:0;width:2px;background:#c6d3cf;height:var(--line-length,0%);transition:height .35s}.bottle{position:absolute;top:calc(var(--line-length,0%) - 13px);left:calc(50% - 15px);width:30px;height:49px;border:2px solid #bfcac5;border-radius:6px;background:linear-gradient(90deg,#2a7779,#72b7a7 45%,#315e61 70%);box-shadow:0 2px 9px #0007;transition:top .35s}.bottle::before,.bottle::after{content:"";position:absolute;left:-4px;right:-4px;height:8px;border-radius:2px;background:linear-gradient(#d2b58b,#6f6453);border:1px solid #b29672}.bottle::before{top:-4px}.bottle::after{bottom:-4px}.ticks{position:absolute;right:.7rem;inset-block:8px;display:flex;flex-direction:column;justify-content:space-between;font:11px monospace;color:#c1d8d3}.sample-row{display:flex;gap:.5rem}.sample-row button{flex:1}.history{display:flex;gap:.4rem;min-height:26px;flex-wrap:wrap;align-items:center}.chip{background:#294b4d;border:1px solid #76918a;border-radius:4px;padding:.3rem .45rem;font:11px monospace;color:#d9eadb}</style>
<div class="instrument"><div class="header"><div><div class="serial">EA — 02 / Water sampler</div><div class="small">Bottle messenger / local simulation</div></div><div class="readout"><span id="depth">0</span>m</div></div>
<div class="column meter" aria-hidden="true" id="column"><div class="line"></div><div class="bottle"></div><div class="ticks"><span>0</span><span>25</span><span>50</span><span>75</span><span>100m</span></div></div>
<fieldset><label>Lower to depth <input type="range" min="0" max="100" step="5" id="depth-input" aria-label="Sampler depth in metres"></label><div class="sample-row"><button id="collect" type="button">Capture sample</button><button id="clear" type="button">Clear log</button></div></fieldset>
<div id="history" class="history" aria-live="polite"></div></div>`;
    const r=this.shadowRoot;r.getElementById("depth-input").addEventListener("input",e=>{e.stopPropagation();this.commit({...this.value,depth:Number(e.target.value)})});
    r.getElementById("collect").addEventListener("click",()=>this.commit({...this.value,samples:[...this.value.samples,this.value.depth].slice(-5)}));
    r.getElementById("clear").addEventListener("click",()=>this.commit({...this.value,samples:[]}));
  }
  connectedCallback(){if(!this.initialized){this.initialized=true;this.reset()}this.render()}
  attributeChangedCallback(name){if(!this.isConnected)return;if(name==="depth")this.setState({...this.value,depth:this.getAttribute("depth")});this.render()}
  reset(){this.setState({depth:this.getAttribute("depth")??0,samples:[]})}
  setState(next){this.#state={depth:Math.round(clamp(next?.depth,0,100)/5)*5,samples:Array.isArray(next?.samples)?next.samples.filter(x=>Number.isFinite(x)&&x>=0&&x<=100).slice(-5):[]}}
  get value(){return {depth:this.#state.depth,samples:[...this.#state.samples]}}
  set value(next){this.commit(next,false)}
  render(){
    const root=this.shadowRoot;if(!root?.getElementById("column"))return;
    const {depth,samples}=this.value;root.getElementById("column").style.setProperty("--line-length",`${5+depth*.73}%`);
    root.getElementById("depth").textContent=format(depth,0);root.getElementById("depth-input").value=depth;
    const history=root.getElementById("history");history.replaceChildren();
    if(!samples.length)history.textContent="No samples captured.";
    else samples.forEach((value,i)=>{const chip=document.createElement("span");chip.className="chip";chip.textContent=`#${i+1} • ${value}m`;history.append(chip)});
    this.syncForm();
  }
}
if(!customElements.get("ea-depth-sampler"))customElements.define("ea-depth-sampler",DepthSampler);
