const valid=n=>Number.isFinite(Number(n))&&n!==null&&n!==""?Math.min(100,Math.max(0,Math.round(Number(n)))):0;
const defaults={field:40,lab:40,archive:20};
export class SampleDivider extends HTMLElement{
 static formAssociated=true;static observedAttributes=["field","lab","archive","disabled"];
 #internals=this.attachInternals();#state={...defaults};#disabled=false;#initialized=false;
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


.balance{height:152px;position:relative;background:linear-gradient(135deg,#365b5b,#132f33);overflow:hidden}.pivot{position:absolute;left:50%;bottom:8px;width:40px;height:87px;transform:translateX(-50%);background:linear-gradient(90deg,#536a61,#a5a58b 48%,#526b61);clip-path:polygon(47% 0,53% 0,74% 82%,100% 100%,0 100%,26% 82%);filter:drop-shadow(1px 3px 2px #0008)}.beam{position:absolute;left:8%;right:8%;top:36px;height:8px;border-radius:2px;background:linear-gradient(#e1c08a,#8f7956);border:1px solid #d5b685;transform:rotate(var(--tilt,0deg));transform-origin:center;transition:transform .45s cubic-bezier(.2,.7,.2,1.15);box-shadow:0 3px 4px #10252a}.hanger{position:absolute;top:7px;width:1px;height:41px;background:#d4d3b4;left:12%}.hanger.right{left:88%}.pan{position:absolute;top:46px;left:12%;width:65px;height:34px;transform:translateX(-50%);background:linear-gradient(90deg,#9fb2a6,#cad8c7 45%,#678b80);clip-path:polygon(0 0,100% 0,83% 100%,17% 100%);box-shadow:0 2px 4px #12282b}.pan.right{left:88%}.fill{position:absolute;left:12%;right:12%;bottom:0;top:calc(100% - var(--fill,0%));background:repeating-linear-gradient(160deg,#d1a66c 0,#d1a66c 5px,#b58b55 6px,#d7b77d 9px);transition:top .35s;border-top:1px solid #f6d49a}.pan.right .fill{background:repeating-linear-gradient(40deg,#78b9ad 0,#78b9ad 4px,#4d8780 5px,#9cccb8 7px);border-top-color:#d2e8c9}.archive{position:absolute;bottom:11px;left:50%;transform:translateX(-50%);width:31px;height:37px;border:1px solid #9ba99b;border-radius:2px;background:#213f42;overflow:hidden}.archive::before{content:"";position:absolute;inset:calc(100% - var(--archive,0%)) 2px 2px;background:repeating-linear-gradient(45deg,#8ba98d 0,#8ba98d 5px,#4c7365 6px);transition:inset .3s}.axis{display:flex;justify-content:space-between}.split{height:12px;display:flex;border:1px solid #607f74;border-radius:4px;overflow:hidden}.split i{transition:width .3s;display:block;height:100%}.split .field{background:#d3ad73}.split .lab{background:#77b7a6}.split .archive-meter{background:#8aab84}.allocation{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.45rem}.allocation div{display:grid;gap:.1rem;align-content:start}.allocation strong{font:18px ui-monospace;color:#f1ce91}.mode{display:grid;gap:.5rem}.reset{width:100%;min-height:34px}
</style><div class="instrument"><div class="header"><div><div class="serial">EA — 07 / Sample divider</div><div class="small">100-unit allocation / linked mass balance</div></div><div class="readout">100%</div></div>
<div class="balance meter" id="balance" aria-hidden="true"><div class="pivot"></div><div class="beam" id="beam"><i class="hanger"></i><i class="hanger right"></i><div class="pan"><div class="fill" id="field-fill"></div></div><div class="pan right"><div class="fill" id="lab-fill"></div></div></div><div class="archive" id="archive-fill"></div></div>
<div class="split" aria-hidden="true"><i class="field" id="field-segment"></i><i class="lab" id="lab-segment"></i><i class="archive-meter" id="archive-segment"></i></div>
<div class="allocation" aria-live="polite"><div><span class="small">FIELD</span><strong id="field-read">40%</strong></div><div><span class="small">LAB</span><strong id="lab-read">40%</strong></div><div><span class="small">ARCHIVE</span><strong id="archive-read">20%</strong></div></div>
<fieldset class="mode"><label for="field" class="axis">Field portion</label><input type="range" id="field" min="0" max="100" step="1" aria-label="Field portion"><label for="lab" class="axis">Laboratory portion</label><input type="range" id="lab" min="0" max="100" step="1" aria-label="Laboratory portion"></fieldset><button class="reset" id="equal" type="button">Divide equally</button></div>`;
 const r=this.shadowRoot;for(const key of ["field","lab"]){let changed=false;const el=r.getElementById(key);el.addEventListener("input",e=>{e.stopPropagation();if(this.disabled)return;const before=this.#state[key];this.#adjust(key,Number(el.value),true);changed||=before!==this.#state[key]});el.addEventListener("change",e=>{e.stopPropagation();if(changed&&!this.disabled)this.#emit("change");changed=false})}
 r.getElementById("equal").addEventListener("click",()=>{if(this.disabled)return;this.#commit({field:34,lab:33,archive:33},true,true)});
 }
 connectedCallback(){if(!this.#initialized){this.#initialized=true;this.#reset()}this.#render()}
 attributeChangedCallback(name){if(!this.isConnected)return;if(name==="disabled")this.#render();else this.#reset()}
 get disabled(){return this.hasAttribute("disabled")||this.#disabled}get value(){return {...this.#state}}set value(v){this.#commit(v)}
 #reset(){this.value={field:this.getAttribute("field")??40,lab:this.getAttribute("lab")??40,archive:this.getAttribute("archive")??20}}
 formResetCallback(){this.#reset()}formDisabledCallback(v){this.#disabled=v;this.#render()}formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #emit(type){this.dispatchEvent(new Event(type,{bubbles:true,composed:true}))}
 #normalize(v){const given=[valid(v?.field),valid(v?.lab),valid(v?.archive)],sum=given.reduce((a,b)=>a+b,0);if(sum===0)return{...defaults};const field=Math.round(given[0]/sum*100),lab=Math.min(100-field,Math.round(given[1]/sum*100));return{field,lab,archive:100-field-lab}}
 #adjust(key,v,user){if(user&&this.disabled)return;const other=key==="field"?"lab":"field",active=valid(v),remaining=100-active,priorOther=this.#state[other],priorArchive=this.#state.archive,denominator=priorOther+priorArchive,otherValue=denominator?Math.round(remaining*priorOther/denominator):Math.round(remaining/2);this.#commit({[key]:active,[other]:otherValue,archive:remaining-otherValue},user,false)}
 #commit(v,user=false,final=false){if(user&&this.disabled)return;const next=this.#normalize(v),changed=Object.keys(next).some(k=>next[k]!==this.#state[k]);this.#state=next;this.#render();if(user&&changed){this.#emit("input");if(final)this.#emit("change")}}
 #render(){const r=this.shadowRoot;if(!r?.getElementById("beam"))return;const{field,lab,archive}=this.#state;r.getElementById("balance").style.setProperty("--tilt",((lab-field)*.13)+"deg");r.getElementById("field-fill").style.setProperty("--fill",field+"%");r.getElementById("lab-fill").style.setProperty("--fill",lab+"%");r.getElementById("archive-fill").style.setProperty("--archive",archive+"%");
 for(const key of ["field","lab","archive"]){r.getElementById(key+"-read").textContent=this.#state[key]+"%";r.getElementById(key+"-segment").style.width=this.#state[key]+"%"}r.getElementById("field").value=field;r.getElementById("lab").value=lab;r.querySelectorAll("input,button").forEach(el=>el.disabled=this.disabled);const encoded=JSON.stringify(this.value);this.#internals.setFormValue(this.disabled?null:encoded,encoded)}
}
if(!customElements.get("ea-sample-divider"))customElements.define("ea-sample-divider",SampleDivider);
