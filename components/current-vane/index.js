const clamp=(v,l,h,f=l)=>v==null||v===""||!Number.isFinite(Number(v))?f:Math.max(l,Math.min(h,Number(v)));
const cardinal=["N","NE","E","SE","S","SW","W","NW"];
export class CurrentVane extends HTMLElement{
 static formAssociated=true;static observedAttributes=["bearing","speed","disabled"];
 #internals=this.attachInternals();#state={bearing:45,speed:1.5};#fieldDisabled=false;#init=false;#drag=null;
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


.rose{display:block;width:100%;height:auto;touch-action:none;cursor:grab}.rose:active{cursor:grabbing}.ring{fill:none;stroke:#638b83;stroke-width:1}.tick{stroke:#90a9a0;stroke-width:1.2}.mark{font:10px ui-monospace,monospace;fill:#a7c7b7;text-anchor:middle;dominant-baseline:middle}.needle{stroke:#f0cd91;stroke-width:4;stroke-linecap:round}.tip{fill:#e0b77d;stroke:#f6dda7;stroke-width:1.3}.base{fill:#23484b;stroke:#b1a080;stroke-width:1.7}.wind{stroke:#83bbae;stroke-width:1.7;stroke-linecap:round;opacity:.65;stroke-dasharray:8 9;animation:drift var(--rate,3s) linear infinite}.wind-back{stroke:#568176;stroke-width:1;opacity:.45}.stilled .wind{animation:none;opacity:.15}@keyframes drift{to{stroke-dashoffset:-34}}.axis-label{display:flex;justify-content:space-between}.pad{display:grid;gap:.6rem}.reset{width:100%;min-height:34px}.foot{font:11px ui-monospace;color:#c2d7cc}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 06 / Current vane</div><div class="small">Polar vector / drag bearing and speed</div></div><div class="readout"><span id="speed">1.5</span>kt</div></div>
<div class="meter"><svg class="rose" viewBox="0 0 320 194" role="img" aria-label="Current vector rose. Drag the brass tip to set bearing and speed, or use the sliders.">
<defs><radialGradient id="field"><stop stop-color="#24494c"/><stop offset="1" stop-color="#112e34"/></radialGradient><clipPath id="disc"><circle cx="160" cy="97" r="76"/></clipPath></defs>
<circle cx="160" cy="97" r="84" fill="url(#field)" stroke="#9baf9f" stroke-width="1.4"/><circle class="ring" cx="160" cy="97" r="76"/><circle class="ring" cx="160" cy="97" r="57"/><circle class="ring" cx="160" cy="97" r="38"/><circle class="ring" cx="160" cy="97" r="19"/>
${Array.from({length:24},(_,i)=>`<path class="tick" transform="rotate(${i*15} 160 97)" d="M160 13V${i%6===0?25:19}"/>`).join("")}
<g clip-path="url(#disc)"><g id="flow"><path class="wind-back" d="M87 52H233M87 67H233M87 82H233M87 112H233M87 127H233M87 142H233"/><path class="wind" d="M87 52H233M87 67H233M87 82H233M87 112H233M87 127H233M87 142H233"/></g></g>
<g class="mark"><text x="160" y="7">N</text><text x="253" y="97">E</text><text x="160" y="187">S</text><text x="67" y="97">W</text></g>
<path id="needle" class="needle"/><circle id="tip" class="tip" r="7"/><circle class="base" cx="160" cy="97" r="8"/><circle cx="160" cy="97" r="2.5" fill="#ddd0b0"/></svg></div>
<fieldset class="pad"><label for="bearing" class="axis-label">Bearing <span class="small" id="bearing-text">045° NE</span></label><input id="bearing" type="range" min="0" max="359" step="1" aria-label="Current bearing"><label for="speed-input" class="axis-label">Current speed <span class="small" id="speed-text">1.5 kt</span></label><input id="speed-input" type="range" min="0" max="4" step=".1" aria-label="Current speed"></fieldset>
<button class="reset" id="still" type="button">Still water (zero speed)</button><div class="foot" id="summary" aria-live="polite">VECTOR / NE</div></div>`;
 const r=this.shadowRoot;
 for(const [id,key] of [["bearing","bearing"],["speed-input","speed"]]){const el=r.getElementById(id);el.addEventListener("input",e=>{e.stopPropagation();this.#commit({...this.value,[key]:Number(el.value)},true,false)});el.addEventListener("change",e=>{e.stopPropagation();if(!this.disabled)this.#emit("change")})}
 r.getElementById("still").addEventListener("click",()=>this.#commit({...this.value,speed:0},true,true));
 const svg=r.querySelector("svg");const point=e=>{const bounds=svg.getBoundingClientRect(),x=(e.clientX-bounds.left)/bounds.width*320-160,y=(e.clientY-bounds.top)/bounds.height*194-97;const length=Math.hypot(x,y);return{bearing:length<3?this.#state.bearing:Math.round((Math.atan2(x,-y)*180/Math.PI+360)%360)%360,speed:Math.round(clamp(length/72*4,0,4)*10)/10}};
 svg.addEventListener("pointerdown",e=>{if(this.disabled||e.button!==0)return;this.#drag={id:e.pointerId,initial:this.value};svg.setPointerCapture(e.pointerId);this.#commit(point(e),true,false);e.preventDefault()});
 svg.addEventListener("pointermove",e=>{if(this.#drag?.id===e.pointerId)this.#commit(point(e),true,false)});
 const finish=e=>{if(this.#drag?.id!==e.pointerId)return;const {initial}=this.#drag;this.#drag=null;if(!this.disabled&&(initial.bearing!==this.#state.bearing||initial.speed!==this.#state.speed))this.#emit("change")};
 svg.addEventListener("pointerup",finish);svg.addEventListener("lostpointercapture",finish);svg.addEventListener("pointercancel",e=>{if(this.#drag?.id===e.pointerId){const initial=this.#drag.initial;this.#drag=null;this.value=initial}});
 }
 connectedCallback(){if(!this.#init){this.#init=true;this.#reset()}this.#render()}attributeChangedCallback(name){if(!this.isConnected)return;if(name==="bearing"||name==="speed")this.#commit({...this.value,[name]:this.getAttribute(name)});else this.#render()}
 get disabled(){return this.hasAttribute("disabled")||this.#fieldDisabled}get value(){return {...this.#state}}set value(next){this.#commit(next)}
 #reset(){this.value={bearing:this.getAttribute("bearing")??45,speed:this.getAttribute("speed")??1.5}}formResetCallback(){this.#reset()}formDisabledCallback(v){this.#fieldDisabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #commit(next,user=false,final=false){if(user&&this.disabled)return;const bearing=Math.round(clamp(next?.bearing,0,359,45)),speed=Math.round(clamp(next?.speed,0,4,1.5)*10)/10,changed=bearing!==this.#state.bearing||speed!==this.#state.speed;this.#state={bearing,speed};this.#render();if(changed&&user){this.#emit("input");if(final)this.#emit("change")}}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("needle"))return;const{bearing,speed}=this.#state,rad=bearing*Math.PI/180,length=speed/4*72,x=160+Math.sin(rad)*length,y=97-Math.cos(rad)*length,direction=cardinal[Math.round(bearing/45)%8];
 r.getElementById("needle").setAttribute("d",`M160 97L${x} ${y}`);const tip=r.getElementById("tip");tip.setAttribute("cx",x);tip.setAttribute("cy",y);
 r.getElementById("flow").setAttribute("transform",`rotate(${bearing-90} 160 97)`);const svg=r.querySelector("svg");svg.style.setProperty("--rate",Math.max(.6,4-speed*.83)+"s");svg.classList.toggle("stilled",speed===0);
 r.getElementById("speed").textContent=speed.toFixed(1);r.getElementById("speed-text").textContent=speed.toFixed(1)+" kt";r.getElementById("bearing-text").textContent=String(bearing).padStart(3,"0")+"° "+direction;r.getElementById("summary").textContent=speed===0?"VECTOR / STILL":"VECTOR / "+direction;
 r.getElementById("bearing").value=bearing;r.getElementById("speed-input").value=speed;r.querySelectorAll("input,button").forEach(el=>el.disabled=this.disabled);const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-current-vane"))customElements.define("ea-current-vane",CurrentVane);
