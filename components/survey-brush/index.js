const clamp=(v,l,h,f=l)=>v==null||v===""||!Number.isFinite(Number(v))?f:Math.max(l,Math.min(h,Number(v)));
const startX=22,endX=298,dist=12;
const chartValue=x=>2.7+1.25*Math.sin(x*.37)+.7*Math.sin(x*1.14+.5)+.35*Math.cos(x*2.5);
export class SurveyBrush extends HTMLElement{
  static formAssociated=true;
  static observedAttributes=["start","end","disabled"];
  #internals=this.attachInternals();#state={start:3,end:9};#fieldDisabled=false;#drag=null;#initialized=false;
  constructor(){super();this.attachShadow({mode:"open"});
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


.profile{display:block;width:100%;height:auto;touch-action:pan-y;cursor:crosshair}.profile .rule{stroke:#4e7373;stroke-width:1}.profile text{font:10px ui-monospace,monospace;fill:#b7d0c4}.area{fill:#2c6064}.wave{fill:none;stroke:#9fd0bf;stroke-width:2.3}.window{fill:#d4ae7740;stroke:#ddb879;stroke-width:1.4}.handle{fill:#d9ad73;stroke:#efd39e;stroke-width:.8;cursor:ew-resize}.hair{stroke:#e9d5aa;stroke-width:1.5;stroke-dasharray:3 3}.range-pair{display:grid;gap:.45rem}.range-pair label{display:flex;justify-content:space-between}.summary{display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid var(--line);padding-top:10px}.summary div{display:grid;gap:.2rem}.summary b{font:16px ui-monospace;color:#e8c58f}.foot{font:10px ui-monospace;color:#a8c9ba}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 04 / Profile brush</div><div class="small">Sediment signal / range selection</div></div><div class="readout" id="span">6.0km</div></div>
<div class="meter"><svg class="profile" viewBox="0 0 320 160" role="img" aria-label="Synthetic sediment profile. Drag either handle to select a section, or use the endpoint sliders."><path class="rule" d="M22 18H298M22 48H298M22 78H298M22 108H298M22 138H298M22 18V138M91 18V138M160 18V138M229 18V138M298 18V138"/><path class="area" id="area"/><path class="wave" id="wave"/><rect class="window" id="window" y="18" height="120" rx="2"/><path class="hair" id="left-line"/><path class="hair" id="right-line"/><rect class="handle" id="left-handle" y="56" width="12" height="44" rx="3"/><rect class="handle" id="right-handle" y="56" width="12" height="44" rx="3"/><text x="18" y="153">0</text><text x="84" y="153">3</text><text x="154" y="153">6</text><text x="222" y="153">9</text><text x="285" y="153">12</text></svg></div>
<fieldset class="range-pair"><label for="start">Start endpoint <span id="start-text" class="small">3.0 km</span></label><input id="start" type="range" min="0" max="12" step=".5" aria-label="Start endpoint"><label for="end">End endpoint <span id="end-text" class="small">9.0 km</span></label><input id="end" type="range" min="0" max="12" step=".5" aria-label="End endpoint"></fieldset>
<div class="summary"><div><span class="small">SELECTED LENGTH</span><b id="length">6.0 km</b></div><div><span class="small">MEAN SIGNAL</span><b id="mean" aria-live="polite">—</b></div></div></div>`;
  const r=this.shadowRoot;
  for(const key of ["start","end"]){const el=r.getElementById(key);el.addEventListener("input",e=>{e.stopPropagation();this.#move(key,Number(el.value),true)});el.addEventListener("change",e=>{e.stopPropagation();if(!this.disabled)this.#event("change")})}
  const svg=r.querySelector("svg");
  const pointerValue=e=>{const bounds=svg.getBoundingClientRect();return Math.round(clamp((e.clientX-bounds.left)/bounds.width*320-startX,0,endX-startX)/(endX-startX)*dist*2)/2};
  svg.addEventListener("pointerdown",e=>{if(this.disabled||e.button!==0)return;const v=pointerValue(e);this.#drag={id:e.pointerId,key:Math.abs(v-this.#state.start)<=Math.abs(v-this.#state.end)?"start":"end",initial:this.value};svg.setPointerCapture(e.pointerId);this.#move(this.#drag.key,v,true);e.preventDefault()});
  svg.addEventListener("pointermove",e=>{if(this.#drag?.id===e.pointerId&&!this.disabled)this.#move(this.#drag.key,pointerValue(e),true)});
  const finish=e=>{if(this.#drag?.id!==e.pointerId)return;const changed=this.#drag.initial.start!==this.#state.start||this.#drag.initial.end!==this.#state.end;this.#drag=null;if(changed&&!this.disabled)this.#event("change")};
  svg.addEventListener("pointerup",finish);svg.addEventListener("lostpointercapture",finish);svg.addEventListener("pointercancel",e=>{if(this.#drag?.id!==e.pointerId)return;const prior=this.#drag.initial;this.#drag=null;this.value=prior});
  }
  connectedCallback(){if(!this.#initialized){this.#initialized=true;this.#reset()}this.#render()}
  attributeChangedCallback(name){if(!this.isConnected)return;if(name==="start"||name==="end")this.#move(name,this.getAttribute(name),false);else this.#render()}
  get disabled(){return this.hasAttribute("disabled")||this.#fieldDisabled}
  get value(){return {...this.#state}}
  set value(next){this.#state=this.#normalize(next);this.#render()}
  #normalize(next){let a=Math.round(clamp(next?.start,0,12,3)*2)/2,b=Math.round(clamp(next?.end,0,12,9)*2)/2;return{start:Math.min(a,b),end:Math.max(a,b)}}
  #reset(){this.value={start:this.getAttribute("start")??3,end:this.getAttribute("end")??9}}
  formResetCallback(){this.#reset()}
  formDisabledCallback(value){this.#fieldDisabled=value;this.#render()}
  formStateRestoreCallback(value){try{this.value=JSON.parse(value)}catch{}}
  #event(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
  #move(key,v,user){if(user&&this.disabled)return;const before=this.#state[key],other=key==="start"?this.#state.end:this.#state.start;const rounded=Math.round(clamp(v,0,12,key==="start"?3:9)*2)/2;this.#state={...this.#state,[key]:key==="start"?Math.min(rounded,other):Math.max(rounded,other)};this.#render();if(user&&before!==this.#state[key])this.#event("input")}
  #render(){const r=this.shadowRoot;if(!r?.getElementById("wave"))return;const{start,end}=this.#state,x=v=>startX+v/dist*(endX-startX),y=v=>138-v/5.3*120;
  const points=Array.from({length:121},(_,i)=>[x(i/10),y(chartValue(i/10))]);const wave=points.map(([a,b],i)=>(i?"L":"M")+a.toFixed(2)+" "+b.toFixed(2)).join(" ");
  r.getElementById("wave").setAttribute("d",wave);r.getElementById("area").setAttribute("d",wave+" L298 138 L22 138 Z");
  r.getElementById("window").setAttribute("x",x(start));r.getElementById("window").setAttribute("width",x(end)-x(start));
  for(const [key,v] of [["left",start],["right",end]]){r.getElementById(key+"-handle").setAttribute("x",x(v)-6);r.getElementById(key+"-line").setAttribute("d",`M${x(v)} 18V138`)}
  for(const key of ["start","end"]){const input=r.getElementById(key);input.value=this.#state[key];input.disabled=this.disabled;r.getElementById(key+"-text").textContent=this.#state[key].toFixed(1)+" km"}
  const samples=Array.from({length:Math.max(1,Math.round((end-start)*10)+1)},(_,i)=>chartValue(start+i*.1));
  const mean=samples.reduce((sum,n)=>sum+n,0)/samples.length,length=(end-start).toFixed(1)+" km";
  r.getElementById("length").textContent=length;r.getElementById("span").textContent=length.replace(" ","");r.getElementById("mean").textContent=mean.toFixed(2);
  const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-survey-brush"))customElements.define("ea-survey-brush",SurveyBrush);
