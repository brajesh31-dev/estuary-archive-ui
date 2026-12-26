const HOLD_MS=700;
export class LedgerSeal extends HTMLElement{
 static formAssociated=true;static observedAttributes=["sealed","disabled"];
 #internals=this.attachInternals();#value=false;#disabled=false;#active=null;#timer=null;#raf=null;#start=0;#review=false;#initialized=false;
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


.paper-stage{position:relative;height:174px;overflow:hidden;background:linear-gradient(150deg,#395d58,#1e3839)}.ledger{position:absolute;left:15%;right:15%;top:40%;bottom:11%;background:linear-gradient(110deg,#d1c7a5,#ece2c3 36%,#c7b98f);border:1px solid #948e72;box-shadow:0 6px 7px #0a2328a6;border-radius:3px;transform:rotate(-2deg)}.ledger::before{content:"";position:absolute;inset:9px 12px;background:repeating-linear-gradient(0deg,transparent 0,transparent 12px,#6b7b6b55 13px);border-left:1px solid #9a775f}.seal-mark{position:absolute;right:18%;bottom:19%;display:grid;place-items:center;width:44px;height:44px;background:radial-gradient(circle at 35% 27%,#bd8b67,#774939);border:2px solid #e0b28a;border-radius:43% 51% 48% 46%;box-shadow:1px 3px 4px #15292380;color:#f2d6a2;font-size:24px;font-family:Georgia;transform:scale(.2) rotate(-15deg);opacity:0;transition:transform .22s cubic-bezier(.2,.95,.3,1.3),opacity .18s}.sealed .seal-mark{transform:scale(1) rotate(-6deg);opacity:1}.stamp{position:absolute;right:19%;top:7%;width:41px;height:81px;background:linear-gradient(90deg,#784b33,#bd9468 40%,#593e2e);clip-path:polygon(27% 0,73% 0,82% 10%,73% 20%,63% 46%,70% 55%,94% 62%,100% 72%,100% 87%,0 87%,0 72%,6% 62%,30% 55%,37% 46%,27% 20%,18% 10%);filter:drop-shadow(2px 4px 3px #17322f);transform:translateY(calc(var(--press,0)*41px));transition:transform .1s linear}.stamp::after{content:"";position:absolute;left:0;right:0;bottom:12%;height:16%;background:linear-gradient(#d4c69a,#8a8e7c);border-top:1px solid #e6d2a5}.press-bar{border:1px solid #678b7d;background:#0c252a;height:8px;border-radius:8px;overflow:hidden}.press-bar i{display:block;height:100%;width:calc(var(--progress,0)*100%);background:linear-gradient(90deg,#8cbb9f,#ebca8e)}.actions{display:grid;gap:.5rem}.press-control{min-height:44px;background:#c8a477;color:#192f2f;border-color:#e7c79b;touch-action:none}.press-control:hover{filter:brightness(1.06)}.review-row{display:flex;gap:.4rem}.review-row button{flex:1;min-width:0;font-size:11px;padding:.4rem}.small-state{font:11px ui-monospace;color:#c2d6c6}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 10 / Ledger seal</div><div class="small">Deliberate commit / local record</div></div><div class="readout" id="badge">OPEN</div></div>
<div class="paper-stage meter" id="stage" aria-hidden="true"><div class="ledger"></div><div class="stamp"></div><div class="seal-mark">≋</div></div>
<div class="press-bar" id="bar" role="progressbar" aria-label="Seal press progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
<div class="actions"><button id="hold" class="press-control" type="button">Hold to seal ledger</button><div class="review-row"><button id="review" type="button">Review seal</button><button id="confirm" type="button" disabled>Confirm seal</button><button id="clear" type="button">Clear seal</button></div></div><div id="status" class="small-state" aria-live="polite">HOLD FOR 0.7 SECONDS OR REVIEW AND CONFIRM</div></div>`;
 const r=this.shadowRoot,hold=r.getElementById("hold");
 hold.addEventListener("pointerdown",e=>{if(e.button!==0||this.disabled||this.#value)return;hold.setPointerCapture(e.pointerId);this.#begin("pointer:"+e.pointerId);e.preventDefault()});
 for(const type of ["pointerup","pointercancel","lostpointercapture"])hold.addEventListener(type,e=>{if(this.#active==="pointer:"+e.pointerId)this.#cancel()});
 hold.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();this.#begin("keyboard")}});hold.addEventListener("keyup",e=>{if((e.key===" "||e.key==="Enter")&&this.#active==="keyboard"){e.preventDefault();this.#cancel()}});hold.addEventListener("blur",()=>{if(this.#active==="keyboard")this.#cancel()});
 r.getElementById("review").addEventListener("click",()=>{if(!this.disabled&&!this.#value){this.#review=true;this.#render()}});r.getElementById("confirm").addEventListener("click",()=>{if(!this.disabled&&this.#review&&!this.#value)this.#commit(true,true)});r.getElementById("clear").addEventListener("click",()=>{if(!this.disabled)this.#commit(false,true)});
 }
 connectedCallback(){if(!this.#initialized){this.#initialized=true;this.#reset()}this.#render()}disconnectedCallback(){this.#cancel()}attributeChangedCallback(name){if(!this.isConnected)return;if(name==="sealed")this.#commit(this.hasAttribute("sealed"));else{if(this.disabled)this.#cancel();this.#render()}}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return this.#value}set value(v){this.#commit(v===true)}
 #reset(){this.#commit(this.hasAttribute("sealed"))}
 formResetCallback(){this.#reset()}formDisabledCallback(v){this.#disabled=v;if(v)this.#cancel();this.#render()}formStateRestoreCallback(v){this.value=v==="true"}
 #begin(id){if(this.disabled||this.#value||this.#active)return;this.#review=false;this.#active=id;this.#start=performance.now();this.#timer=setTimeout(()=>{if(this.#active===id&&!this.disabled)this.#commit(true,true)},HOLD_MS);const animate=()=>{if(!this.#active)return;this.#paintProgress(Math.min(1,(performance.now()-this.#start)/HOLD_MS));this.#raf=requestAnimationFrame(animate)};this.#raf=requestAnimationFrame(animate);this.#render()}
 #cancel(){if(this.#timer!==null)clearTimeout(this.#timer);if(this.#raf!==null)cancelAnimationFrame(this.#raf);this.#timer=null;this.#raf=null;this.#active=null;this.#paintProgress(0);this.#render()}
 #paintProgress(progress){const r=this.shadowRoot;if(!r?.getElementById("bar"))return;const p=this.#value?1:progress;r.getElementById("stage").style.setProperty("--press",this.#value?0:p);r.getElementById("bar").style.setProperty("--progress",p);r.getElementById("bar").setAttribute("aria-valuenow",String(Math.round(p*100)))}
 #commit(v,user=false){if(user&&this.disabled)return;const changed=this.#value!==v;this.#value=v;this.#review=false;this.#cancel();if(changed&&user)for(const type of ["input","change"])this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("badge"))return;r.getElementById("stage").classList.toggle("sealed",this.#value);r.getElementById("badge").textContent=this.#value?"SEALED":"OPEN";r.getElementById("hold").disabled=this.disabled||this.#value;r.getElementById("review").disabled=this.disabled||this.#value||this.#review;r.getElementById("confirm").disabled=this.disabled||!this.#review||this.#value;r.getElementById("clear").disabled=this.disabled||(!this.#value&&!this.#review);r.getElementById("status").textContent=this.#value?"LOCAL RECORD SEALED":this.#review?"REVIEW READY — CONFIRM SEAL":this.#active?"HOLDING — RELEASE TO CANCEL":"HOLD FOR 0.7 SECONDS OR REVIEW AND CONFIRM";if(!this.#active)this.#paintProgress(0);this.#internals.setFormValue(this.disabled?null:String(this.#value),String(this.#value))}
}
if(!customElements.get("ea-ledger-seal"))customElements.define("ea-ledger-seal",LedgerSeal);
