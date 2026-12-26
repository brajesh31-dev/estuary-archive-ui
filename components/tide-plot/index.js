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

export class TidePlot extends Instrument {
  static observedAttributes=["hour","range","disabled"];
  #state={hour:6,range:2.4};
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
<style>.plot svg{display:block;width:100%;height:auto}.plot{overflow:hidden}.grid{stroke:#416267;stroke-width:1}.axis{fill:#a9c2b6;font:10px monospace}.wave{fill:none;stroke:#e2bb83;stroke-width:2.5}.fill{fill:#285e61}.cursor{stroke:#d9e6d5;stroke-width:1;stroke-dasharray:4 4}.marker{fill:#e6c18b;stroke:#193b40;stroke-width:2}.legend{display:flex;justify-content:space-between;gap:.5rem}.plot svg{cursor:crosshair;touch-action:pan-y}</style>
<div class="instrument" part="instrument"><div class="header"><div><div class="serial">EA — 01 / Tidal chart</div><div class="small">24-hour synthetic station</div></div><div class="readout" aria-live="polite"><span id="height">0.0</span>m</div></div>
<div class="plot meter" part="plot"><svg viewBox="0 0 320 156" role="img" aria-label="Illustrative tide curve. Use the observation hour slider to inspect it.">
<path class="grid" d="M26 16H304M26 50H304M26 84H304M26 118H304M26 16V118M95.5 16V118M165 16V118M234.5 16V118M304 16V118"/>
<path id="area" class="fill"/><path id="wave" class="wave"/><path id="cursor" class="cursor"/><circle id="marker" class="marker" r="5"/>
<text class="axis" x="23" y="137">00</text><text class="axis" x="88" y="137">06</text><text class="axis" x="158" y="137">12</text><text class="axis" x="227" y="137">18</text><text class="axis" x="290" y="137">24</text>
</svg></div>
<fieldset><label>Observation hour <span class="small" id="time"></span><input type="range" id="hour" min="0" max="24" step=".25" aria-label="Observation hour"></label>
<label>Tidal range <span class="small" id="range-display"></span><input type="range" id="range" min=".5" max="4" step=".1" aria-label="Tidal range"></label></fieldset>
<div class="legend output"><span id="direction"></span><span>ILLUSTRATIVE MODEL</span></div></div>`;
    const root=this.shadowRoot;
    for(const key of ["hour","range"])root.getElementById(key).addEventListener("input",e=>{e.stopPropagation();this.commit({...this.value,[key]:Number(e.target.value)})});
    const svg=root.querySelector("svg");
    svg.addEventListener("click",e=>{
      const bounds=svg.getBoundingClientRect();
      const hour=Math.round(clamp((e.clientX-bounds.left)/bounds.width*320-26,0,278)/278*24*4)/4;
      this.commit({...this.value,hour});
    });
  }
  connectedCallback(){if(!this.initialized){this.initialized=true;this.reset()}this.render()}
  attributeChangedCallback(name){if(this.isConnected){if(name==="hour"||name==="range")this.setState({...this.value,[name]:this.getAttribute(name)});this.render()}}
  reset(){this.setState({hour:this.getAttribute("hour")??6,range:this.getAttribute("range")??2.4})}
  setState(next){this.#state={hour:Math.round(clamp(next?.hour,0,24,6)*4)/4,range:Math.round(clamp(next?.range,.5,4,2.4)*10)/10}}
  get value(){return {...this.#state}}
  set value(next){this.commit(next,false)}
  #height(hour){return this.#state.range*(.5-.5*Math.cos((hour-2)*Math.PI/6.2))}
  render(){
    const root=this.shadowRoot;if(!root?.getElementById("wave"))return;
    const {hour,range}=this.value, h=this.#height(hour);
    const x=t=>26+t/24*278,y=h=>118-h/4*102;
    const points=Array.from({length:97},(_,i)=>[x(i/4),y(this.#height(i/4))]);
    const path=points.map(([x,y],i)=>(i===0?"M":"L")+format(x,2)+" "+format(y,2)).join(" ");
    root.getElementById("wave").setAttribute("d",path);
    root.getElementById("area").setAttribute("d",path+" L304 118 L26 118Z");
    root.getElementById("cursor").setAttribute("d",`M${x(hour)} 16V118`);
    root.getElementById("marker").setAttribute("cx",x(hour));
    root.getElementById("marker").setAttribute("cy",y(h));
    root.getElementById("height").textContent=format(h,2);
    root.getElementById("hour").value=hour;root.getElementById("range").value=range;
    root.getElementById("time").textContent=String(Math.floor(hour)).padStart(2,"0")+":"+String(Math.round((hour%1)*60)).padStart(2,"0");
    root.getElementById("range-display").textContent=format(range)+"m";
    root.getElementById("direction").textContent=this.#height(hour+.01)>h?"↗ Rising water":"↘ Falling water";
    this.syncForm();
  }
}
if(!customElements.get("ea-tide-plot"))customElements.define("ea-tide-plot",TidePlot);
