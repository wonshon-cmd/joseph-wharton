/* TESTSWIPE: FNCE 6130 final drill. One question at a time; remembers right/wrong; wrong answers come back
   (and trigger follow-up questions on the same idea); ~80% L11–20 / ~20% L1–10; sample exam first. */
(function(){
"use strict";
const KEY="fnce6130_swipe_v1", AIKEY="jw_anthropic_key";
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LET="ABCDEFGH";

// ---------------- bank ----------------
const BANK=[];const BY={};
function add(x){if(!x||!x.id||BY[x.id])return;x.src=x.src||"notes";BANK.push(x);BY[x.id]=x;}
(window.BANK_PART||[]).forEach(add);
// professor's final review essays (answer key) -> essay items
((window.FINAL&&window.FINAL.lectures)||[]).forEach(l=>{const lec=+l.id.slice(1);l.questions.forEach(q=>q.parts.forEach(p=>{
  add({id:"R-"+l.id+"-"+q.n+(p.id||""),src:"review",lec,type:"es",topic:"review-"+l.id+"-q"+q.n,
   q:(q.stem?q.stem+"\n\n":"")+(p.q?"("+p.id+") "+p.q:""),model:p.answer,points:p.points||[],explain:p.trap?"⚠ "+p.trap:"",sheet:p.sheet,nums:p.nums});}));});
const SAMPLE=BANK.filter(x=>x.src==="sample");
const REVIEW=BANK.filter(x=>x.src==="review");
const isLate=x=>x.lec>=11;

// ---------------- state ----------------
let S;function load(){try{S=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){S={};}S.it=S.it||{};S.h=S.h||[];S.tp=S.tp||{};S.ph=S.ph||{p:1,i:0};S.st=S.st||0;S.best=S.best||0;}
load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
const rec=id=>S.it[id]||(S.it[id]={s:0,r:0,w:0,k:0,t:0});
function mark(id,ok,score,ans,extra){const r=rec(id);r.s++;r.t=Date.now();if(ok){r.r++;r.k++;}else{r.w++;r.k=0;}
  const it=BY[id]||extra;if(it){const t=S.tp[it.topic]||(S.tp[it.topic]={r:0,w:0,lec:it.lec});ok?t.r++:t.w++;}
  S.h.push({ts:Date.now(),id,ok:!!ok,sc:score==null?null:score,a:String(ans||"").slice(0,400),q:extra?String(extra.q).slice(0,300):undefined,lec:it&&it.lec});
  if(S.h.length>3000)S.h=S.h.slice(-3000);
  if(ok){S.st++;S.best=Math.max(S.best,S.st);}else S.st=0;save();}

// ---------------- scheduler ----------------
// round 1: every sample-exam question as-is; round 2: every review essay as-is (L11→L20); round 3+: adaptive.
let recent=[];
function nextItem(){
  if(S.ph.p===1){if(S.ph.i<SAMPLE.length)return SAMPLE[S.ph.i];S.ph={p:2,i:0};save();}
  if(S.ph.p===2){if(S.ph.i<REVIEW.length)return REVIEW[S.ph.i];S.ph={p:3,i:0};save();}
  const late=Math.random()<0.8;let pool=BANK.filter(x=>isLate(x)===late);if(!pool.length)pool=BANK;
  const now=Date.now();
  const w=pool.map(x=>{const r=S.it[x.id];let v=x.src==="sample"?3:x.src==="review"?2:1;
    if(!r||!r.s)v*=2;else if(r.k===0)v*=8;else if(r.k===1)v*=1.2;else v*=0.25;
    const t=S.tp[x.topic];if(t&&t.w>t.r)v*=2;
    if(r&&now-r.t<3*60000)v*=0.05;if(recent.includes(x.id))v*=0.01;return v;});
  let tot=w.reduce((a,b)=>a+b,0)*Math.random();for(let i=0;i<pool.length;i++){tot-=w[i];if(tot<=0)return pool[i];}return pool[0];}
function advance(item){if(S.ph.p<3&&item&&!item._fu){const arr=S.ph.p===1?SAMPLE:REVIEW;if(arr[S.ph.i]&&arr[S.ph.i].id===item.id){S.ph.i++;save();}}
  if(item){recent.push(item.id);if(recent.length>8)recent.shift();}}

// ---------------- figures ----------------
function lineSVG(c,w,h){w=w||320;h=h||190;const pad={l:40,r:10,t:c.title?22:10,b:c.xlabel?34:22};
  const xs=c.x||[],ser=(c.series||[]).slice(0,3);let ys=[];ser.forEach(s=>ys=ys.concat(s.y||[]));if(!xs.length||!ys.length)return"";
  let y0=Math.min(...ys),y1=Math.max(...ys);if(y0===y1){y0-=1;y1+=1;}const yp=(y1-y0)*0.1;y0-=yp;y1+=yp;
  const x0=Math.min(...xs),x1=Math.max(...xs)||1;const X=v=>pad.l+(v-x0)/((x1-x0)||1)*(w-pad.l-pad.r),Y=v=>h-pad.b-(v-y0)/(y1-y0)*(h-pad.t-pad.b);
  const col=["#000","#d40000","#999"];let g=`<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="10" font-weight="700">`;
  if(c.title)g+=`<text x="${w/2}" y="14" text-anchor="middle" font-size="12" font-weight="900">${esc(c.title)}</text>`;
  const tk=nice(y0,y1);tk.forEach(v=>{g+=`<line x1="${pad.l}" x2="${w-pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ddd"/><text x="${pad.l-4}" y="${Y(v)+3}" text-anchor="end">${+v.toFixed(2)}</text>`;});
  if(y0<0&&y1>0)g+=`<line x1="${pad.l}" x2="${w-pad.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="#000" stroke-width="1"/>`;
  g+=`<line x1="${pad.l}" x2="${pad.l}" y1="${pad.t}" y2="${h-pad.b}" stroke="#000" stroke-width="1.5"/><line x1="${pad.l}" x2="${w-pad.r}" y1="${h-pad.b}" y2="${h-pad.b}" stroke="#000" stroke-width="1.5"/>`;
  const step=Math.max(1,Math.ceil(xs.length/8));xs.forEach((v,i)=>{if(i%step===0)g+=`<text x="${X(v)}" y="${h-pad.b+12}" text-anchor="middle">${esc(c.xt?c.xt[i]:v)}</text>`;});
  if(c.xlabel)g+=`<text x="${(pad.l+w-pad.r)/2}" y="${h-4}" text-anchor="middle">${esc(c.xlabel)}</text>`;
  ser.forEach((s,k)=>{const pts=(s.y||[]).map((v,i)=>X(xs[i])+","+Y(v)).join(" ");g+=`<polyline fill="none" stroke="${col[k]}" stroke-width="2.4" ${k===2?'stroke-dasharray="5 3"':""} points="${pts}"/>`;
    if(ser.length>1)g+=`<text x="${w-pad.r-2}" y="${pad.t+12+k*12}" text-anchor="end" fill="${col[k]}">${esc(s.name||"")}</text>`;});
  return g+"</svg>";}
function nice(a,b){const r=b-a,st=Math.pow(10,Math.floor(Math.log10(r/4)));const m=[1,2,5,10].find(m=>r/(st*m)<=5)||10;const s=st*m;const out=[];for(let v=Math.ceil(a/s)*s;v<=b+1e-9;v+=s)out.push(+v.toFixed(6));return out;}
function curveSVG(kind,moves){const w=300,h=220,L=40,B=190,T=14,R=290;moves=moves||[];
  const X=x=>L+x/10*(R-L),Y=y=>B-y/10*(B-T);let g=`<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-weight="800" font-size="12">`;
  g+=`<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#d40000"/></marker></defs>`;
  g+=`<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#000" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#000" stroke-width="2"/>`;
  const yl=kind==="asad"?"Inflation π":"Real rate R",xl="Output gap Ỹ";g+=`<text x="${L+4}" y="${T+2}">${yl}</text><text x="${R}" y="${B+18}" text-anchor="end">${xl}</text>`;
  // line helpers: y = a + s*x
  const seg=(a,s,col,dash,lab)=>{const xa=0.5,xb=9.5;return `<line x1="${X(xa)}" y1="${Y(a+s*xa)}" x2="${X(xb)}" y2="${Y(a+s*xb)}" stroke="${col}" stroke-width="2.6" ${dash?'stroke-dasharray="6 4"':""}/><text x="${X(xb)+2}" y="${Y(a+s*xb)+(s<0?12:-4)}" fill="${col}" font-size="11" text-anchor="end">${lab}</text>`;};
  let d1,s1,d2,s2,n1="AD",n2="AS";if(kind==="asad"){d1=8;s1=-0.6;d2=2;s2=0.6;}else{d1=8;s1=-0.6;d2=5;s2=0;n1="IS";n2="MP";}
  let D1=d1,D2=d2;moves.forEach(m=>{const up=m.endsWith("+");if(m.startsWith(n1))D1+=up?2:-2;if(m.startsWith(n2))D2+=up?2:-2;});
  g+=seg(d1,s1,"#000",false,n1)+seg(d2,s2,"#000",false,n2);
  const ix=(a,b,c,d)=>{const x=(c-a)/(b-d);return[x,a+b*x];};const e0=ix(d1,s1,d2,s2);
  if(D1!==d1){g+=seg(D1,s1,"#d40000",true,n1+"′");g+=`<line x1="${X(2.2)}" y1="${Y(d1+s1*2.2)}" x2="${X(2.2+(D1-d1)/1.2*0.9)}" y2="${Y(d1+s1*2.2+(D1-d1)*0.45)}" stroke="#d40000" stroke-width="2" marker-end="url(#ar)"/>`;}
  if(D2!==d2){g+=seg(D2,s2,"#d40000",true,n2+"′");const xx=kind==="asad"?7.8:7.5;g+=`<line x1="${X(xx)}" y1="${Y(d2+s2*xx)}" x2="${X(xx)}" y2="${Y(d2+s2*xx+(D2-d2)*0.75)}" stroke="#d40000" stroke-width="2" marker-end="url(#ar)"/>`;}
  g+=`<circle cx="${X(e0[0])}" cy="${Y(e0[1])}" r="5" fill="#000"/>`;
  if(D1!==d1||D2!==d2){const e1=ix(D1,s1,D2,s2);g+=`<circle cx="${X(e1[0])}" cy="${Y(e1[1])}" r="5" fill="#d40000"/><line x1="${X(e1[0])}" y1="${Y(e1[1])}" x2="${X(e1[0])}" y2="${B}" stroke="#d40000" stroke-dasharray="2 3"/><line x1="${L}" y1="${Y(e1[1])}" x2="${X(e1[0])}" y2="${Y(e1[1])}" stroke="#d40000" stroke-dasharray="2 3"/>`;}
  g+=`<line x1="${X(e0[0])}" y1="${Y(e0[1])}" x2="${X(e0[0])}" y2="${B}" stroke="#000" stroke-dasharray="2 3"/><text x="${X(e0[0])}" y="${B+14}" text-anchor="middle" font-size="10">0</text>`;
  return g+"</svg>";}
function figHTML(f,hideMoves){if(!f)return"";
  if(f.img)return `<div class="fig"><a href="${esc(f.img)}" target="_blank" rel="noopener"><img src="${esc(f.img)}" alt="${esc(f.alt||"graph")}" loading="lazy"></a><div class="small" style="text-align:center">tap graph to zoom</div></div>`;
  if(f.kind==="asad"||f.kind==="ismp")return `<div class="fig">${curveSVG(f.kind,hideMoves?[]:f.moves)}</div>`;
  if(f.kind==="line")return `<div class="fig">${lineSVG(f,560,240)}</div>`;
  if(f.kind==="multi")return `<div class="fig"><div class="multi">${(f.charts||[]).map(c=>`<div>${lineSVG(c,240,170)}</div>`).join("")}</div></div>`;
  return"";}
// shift diagrams can give the answer away ("which curve shifts?"): show them only after answering when the question asks about shifts
const givesAway=it=>it.fig&&(it.fig.kind==="asad"||it.fig.kind==="ismp")&&/shift|curve|move/i.test(it.q+(it.options||[]).join(" "));

// ---------------- AI (Claude, with the student's own API key) ----------------
function aiKey(){let k="";try{k=localStorage.getItem(AIKEY)||"";if(!k){const m=JSON.parse(localStorage.getItem("mktg6110_site_v1")||"{}");k=(m.settings&&m.settings.apiKey)||"";}}catch(e){}return k;}
let _anth=null;
// ---- encrypted key vault: only ciphertext is synced (jw_ai_vault); a PIN unlocks it on each new device ----
const VAULT="jw_ai_vault";
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function vkey(pin,salt){const m=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);}
async function vaultLock(key,pin){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},await vkey(pin,salt),new TextEncoder().encode(key));localStorage.setItem(VAULT,JSON.stringify({v:1,salt:b64(salt),iv:b64(iv),ct:b64(ct)}));}
async function vaultOpen(pin){const v=vault();if(!v)throw new Error("NO_VAULT");const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:ub64(v.iv)},await vkey(pin,ub64(v.salt)),ub64(v.ct));return new TextDecoder().decode(pt);}
function vault(){try{const v=JSON.parse(localStorage.getItem(VAULT)||"null");return v&&v.ct?v:null;}catch(e){return null;}}
async function client(){const key=aiKey();if(!key)throw new Error(vault()?"LOCKED":"NO_KEY");if(!_anth){const mod=await import("https://esm.sh/@anthropic-ai/sdk");_anth=mod.default||mod.Anthropic;}return new _anth({apiKey:key,dangerouslyAllowBrowser:true});}
const SYS=`You are a sharp, encouraging tutor for Wharton FNCE 6130 (Macroeconomics and the Global Economy, Prof. André Kurmann, Fall 2026) preparing a student for the final exam (multiple choice + short essays; Lectures 11–20 focus: business cycles & the Great Recession, the IS-MP/AS-AD model, Great Inflation & Volcker, the Fed in practice (IOR, money multiplier, Taylor rule i = 4 + 1.5(π−2) + 0.5Ỹ, bond yields/term premium), COVID stabilization policy & fiscal multipliers, government debt dynamics, trade, exchange rates (PPP, UIP, pegs, trilemma); ~20% Lectures 1–10).
Course conventions: Ỹ = output gap; AD shifts left for negative demand shocks (output gap and inflation fall together); the AS curve shifts UP for cost-push shocks (output gap falls, inflation rises); R = R_ff + f̄ (borrowing rate = real fed funds rate + risk premium); IS: Ỹ = ā − b̄(R − r̄); Phillips: π_t = π_{t−1} + v̄Ỹ_t (+ shocks); the Fed raises its real rate when inflation is above target. Exchange rate E = foreign currency per 1 home currency (E up = home appreciates); real rate e = E·P/P*; UIP: the higher-rate currency is expected to depreciate.
Always treat the provided answer key/explanation as ground truth. Plain English, short sentences, no fluff. Reply with ONLY the JSON object requested.`;
async function ask(user,effort){const c=await client();
  const resp=await c.beta.messages.create({model:"claude-opus-5-5",max_tokens:8000,betas:["server-side-fallback-2026-07-01"],fallbacks:"default",output_config:{effort:effort||"low"},system:SYS,messages:[{role:"user",content:user}]});
  if(resp.stop_reason==="refusal")throw new Error("Claude declined this request.");
  const text=resp.content.filter(b=>b.type==="text").map(b=>b.text).join("");const m=text.match(/\{[\s\S]*\}/);if(!m)throw new Error("Unexpected reply from Claude. Try again.");return JSON.parse(m[0]);}
const FU_SPEC=`"followup": {"type":"mc","q":"a NEW question that tests the SAME idea from a different angle (new scenario or numbers), exam style","options":["4 options"],"answer":[index],"explain":"why the right option is right and the others wrong"}  (or {"type":"es","q":"...","model":"model answer, 60-120 words","points":["3-4 grading points"]} when a short explanation is the best test)`;
function itemText(it){let t=`QUESTION (lecture ${it.lec}, topic ${it.topic}):\n${it.q}\n`;if(it.fig&&it.fig.alt)t+=`[Graph: ${it.fig.alt}]\n`;else if(it.fig&&it.fig.kind)t+=`[Figure: ${JSON.stringify(it.fig)}]\n`;
  if(it.options)t+=it.options.map((o,i)=>`${LET[i]}. ${o}`).join("\n")+`\nCORRECT: ${it.answer.map(i=>LET[i]).join(", ")}\n`;
  if(it.model)t+=`\nMODEL ANSWER / KEY:\n${it.model}\n`;if(it.points&&it.points.length)t+=`GRADING POINTS:\n${it.points.map((p,i)=>(i+1)+". "+p).join("\n")}\n`;if(it.explain)t+=`\nEXPLANATION: ${it.explain}\n`;return t;}
function aiGrade(it,ans){return ask(itemText(it)+`\nSTUDENT ANSWER:\n${ans}\n\nGrade it like the professor would on the final (logic and direction of effects matter most; numbers must be right where asked). Return:\n{"verdict":"right"|"partial"|"wrong","score":0-10,"got":["what they got right, short"],"missing":["what is missing or wrong, short"],"feedback":"2-4 sentences directly to the student: what to fix and the key logic", ${FU_SPEC} }\nInclude "followup" only if the verdict is not "right".`,"medium");}
function aiWrongMC(it,picked){return ask(itemText(it)+`\nThe student picked: ${picked.map(i=>LET[i]).join(", ")} (wrong).\nReturn:\n{"why":"2-4 sentences: why their choice is tempting but wrong, and the one idea that makes the correct answer right", ${FU_SPEC} }`);}
function aiMore(it,ans){return ask(itemText(it)+`\nSTUDENT ANSWER: ${ans||"(none)"}\nThe student still doesn't get it. Explain it a different way: simpler, step by step, with an everyday analogy and a tiny numeric example if useful. Return {"text":"..."} (max 180 words, use \\n for line breaks).`);}
function errMsg(e){const st=e&&(e.status||(e.error&&e.error.status));const m=String(e&&e.message||e);
  if(m==="LOCKED")return"AI is locked on this device: open ⚙ AI and enter your PIN once to unlock your synced key.";
  if(m==="NO_KEY")return"AI is off: add your Anthropic API key under ⚙ AI to get AI grading and follow-ups.";
  if(st===401)return"API key rejected (401). Check it under ⚙ AI.";if(st===429)return"Rate-limited or out of credit (429). Wait a minute or check Anthropic billing.";
  if(st>=500)return"Anthropic's servers are busy ("+st+"). Try again.";if(/fetch|network|import|load failed/i.test(m))return"Couldn't reach Anthropic. Check your connection.";return m;}

// ---------------- screens ----------------
const app=$("#app");let cur=null,chain=0,lastScreen="home";
function stats(){const ids=Object.keys(S.it);let r=0,w=0;S.h.forEach(x=>x.ok?r++:w++);const weak=Object.values(S.it).filter(x=>x.s&&x.k===0).length;return{seen:ids.length,r,w,pct:r+w?Math.round(r/(r+w)*100):0,weak};}
function topbar(){const st=S.st>=3?`🔥 ${S.st}`:"";$("#streak").textContent=st;const tot=BANK.length,seen=Object.keys(S.it).filter(k=>BY[k]).length;$("#pb").style.width=(tot?seen/tot*100:0)+"%";}
function home(){lastScreen="home";topbar();const s=stats();const ph=S.ph.p;
  app.innerHTML=`<div class="hero"><h1>TEST<span>SWIPE</span></h1><div class="sub">FNCE 6130 FINAL · FRI DEC 11 · <span class="hl">ONE QUESTION AT A TIME</span></div></div>
  <div class="stats"><div class="stat"><b>${s.seen}</b><small>SEEN / ${BANK.length}</small></div><div class="stat"><b>${s.pct}%</b><small>RIGHT</small></div><div class="stat red"><b>${s.weak}</b><small>TO FIX</small></div><div class="stat"><b>${S.best}</b><small>BEST STREAK</small></div></div>
  <button class="big red" id="go">${s.seen?"KEEP GOING →":"START →"}</button>
  <div class="phase"><b>YOUR PATH</b><div class="st"><span class="${ph===1?"on":"done"}">1 · 2025 SAMPLE FINAL (${Math.min(S.ph.p>1?SAMPLE.length:S.ph.i,SAMPLE.length)}/${SAMPLE.length})</span><span class="${ph===2?"on":ph>2?"done":""}">2 · REVIEW ESSAYS (${ph>2?REVIEW.length:ph===2?S.ph.i:0}/${REVIEW.length})</span><span class="${ph===3?"on":""}">3 · DEEP MODE: MIX, WRONGS FIRST</span></div>
  <div class="small" style="margin-top:8px">Deep mode: ~80% Lectures 11–20, ~20% Lectures 1–10 · sample-exam questions weighted 3× · anything you missed comes back until you get it right twice.</div></div>
  <div class="row"><button class="big out" id="skip">${ph<3?"JUMP TO DEEP MODE":"RESTART PATH"}</button><button class="big out" id="weakB">DRILL MY WRONGS</button></div>
  <a class="big yel" style="text-align:center;text-decoration:none" href="cheat-sheet.pdf" download>⬇ 4-PAGE CHEAT SHEET (PDF)</a>
  <div class="hint">${aiKey()?"AI grading + follow-ups: ON":"AI is OFF (multiple choice still graded instantly). Tap ⚙ AI to add your key."} · Swipe left or press Enter for the next question.</div>`;
  $("#go").onclick=()=>ask1();$("#skip").onclick=()=>{S.ph=S.ph.p<3?{p:3,i:0}:{p:1,i:0};save();home();};$("#weakB").onclick=()=>drillWrong();}
function drillWrong(){const w=BANK.filter(x=>{const r=S.it[x.id];return r&&r.s&&r.k===0;});if(!w.length){toast("NOTHING TO FIX 🎉");return;}show(w[Math.floor(Math.random()*w.length)]);}
function ask1(){chain=0;show(nextItem());}
// where to look on the 4-page cheat sheet
function csRefs(it){const C=window.CS;if(!C)return[];let r=C.map[it.id];
  if(!r&&it.topic){const m=BANK.find(x=>x.topic===it.topic&&C.map[x.id]);if(m)r=C.map[m.id];}
  if(!r&&it.lec){const re=new RegExp("\\(L[^)]*\\b"+it.lec+"\\b");const i=C.box.findIndex(b=>re.test(b[1]));if(i>=0)r=[i+1];}
  return r||[];}
function csHTML(it){const r=csRefs(it);if(!r.length)return"";
  return `<div class="cs">📄 CHEAT SHEET: `+r.map(n=>{const b=window.CS.box[n-1];return `<a href="cheat-sheet.pdf#page=${b[0]}" target="_blank" rel="noopener"><b>p.${b[0]} · #${n}</b> ${esc(b[1])}</a>`;}).join(" ")+`</div>`;}
function srcTag(it){if(it._fu)return`<span class="tag red">FOLLOW-UP ${chain}</span>`;if(it.src==="sample")return`<span class="tag yel">2025 SAMPLE FINAL Q${+it.id.slice(4)}</span>`;if(it.src==="review")return`<span class="tag">REVIEW KEY · ${esc(it.id.slice(2))}</span>`;return"";}
function show(it){if(!it)return home();cur=it;lastScreen="q";topbar();const r=S.it[it.id];
  const lecT=it.lec===17?"L17/18":"L"+it.lec;const typ=it.type==="es"?"SHORT ESSAY":it.type==="ma"?"SELECT ALL THAT APPLY":"MULTIPLE CHOICE";
  let h=`<div class="card" id="card"><div class="tags">${srcTag(it)}<span class="tag">${lecT}</span><span class="tag">${typ}</span>${r&&r.s&&r.k===0?'<span class="tag red">MISSED BEFORE</span>':""}</div>
  ${csHTML(it)}<div class="qt">${esc(it.q)}</div>${figHTML(it.fig,givesAway(it))}`;
  if(it.type==="es")h+=`<textarea id="ans" placeholder="Write your answer: what shifts, which way, why, and the outcome (output gap, inflation, rates…)."></textarea><button class="big" id="sub">${aiKey()?"GRADE MY ANSWER":"SHOW KEY & SELF-GRADE"}</button>`;
  else{h+=`<div class="opts">${it.options.map((o,i)=>`<button class="opt" data-i="${i}"><span class="L">${LET[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;if(it.type==="ma")h+=`<button class="big" id="sub">SUBMIT</button>`;}
  h+=`<div id="res"></div></div><div class="hint">${it._fu?"Get this one right to lock in the idea.":"Tip: decide before you look at the options."}</div>`;
  app.innerHTML=h;window.scrollTo(0,0);
  if(it.type==="es"){$("#sub").onclick=()=>submitEs(it);}
  else{const sel=new Set();app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(it.type==="mc"){submitMC(it,[i]);}else{sel.has(i)?sel.delete(i):sel.add(i);b.classList.toggle("sel");}});
    if(it.type==="ma")$("#sub").onclick=()=>{if(!sel.size){toast("PICK AT LEAST ONE");return;}submitMC(it,[...sel].sort());};}}
function lockOpts(it,picked){app.querySelectorAll(".opt").forEach(b=>{const i=+b.dataset.i;b.disabled=true;b.classList.remove("sel");if(it.answer.includes(i))b.classList.add("right");else if(picked.includes(i))b.classList.add("wrong");});const s=$("#sub");if(s)s.remove();}
function submitMC(it,picked){const ok=picked.length===it.answer.length&&picked.every(i=>it.answer.includes(i));lockOpts(it,picked);
  if(givesAway(it)){const f=app.querySelector(".fig");if(f)f.outerHTML=figHTML(it.fig);}
  record(it,ok,null,picked.map(i=>LET[i]).join(","));
  let h=verdictHTML(ok)+`<div class="exp"><h4>Why</h4>${esc(it.explain||"")}</div>`;
  if(!ok)h+=`<div id="ai"></div>`;h+=nextBtns(ok);$("#res").innerHTML=h;bindNext(ok,it,picked.map(i=>LET[i]).join(", "));
  if(!ok)followUp(it,()=>aiWrongMC(it,picked),j=>j.why);scrollRes();}
function submitEs(it){const ans=$("#ans").value.trim();if(ans.length<15){toast("WRITE A REAL ANSWER FIRST");return;}$("#ans").readOnly=true;$("#sub").remove();
  if(aiKey()){$("#res").innerHTML=`<div class="load">GRADING…</div>`;aiGrade(it,ans).then(j=>{const ok=j.verdict==="right"||(+j.score>=7);record(it,ok,+j.score,ans);
      let h=verdictHTML(ok,j.verdict==="partial"&&!ok?"PARTLY":null,`${+j.score}/10`)+`<div class="exp">${esc(j.feedback||"")}`+(j.got&&j.got.length?`<h4>You got</h4><ul>${j.got.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")+(j.missing&&j.missing.length?`<h4 style="color:var(--red)">Missing / wrong</h4><ul>${j.missing.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")+`</div>`+keyHTML(it)+(ok?"":`<div id="ai"></div>`)+nextBtns(ok);
      $("#res").innerHTML=h;bindNext(ok,it,ans);if(!ok&&j.followup)queueFU(it,j.followup);scrollRes();})
    .catch(e=>{$("#res").innerHTML=`<div class="err">${esc(errMsg(e))}</div>`;selfGrade(it,ans);});}
  else selfGrade(it,ans);}
function selfGrade(it,ans){const box=document.createElement("div");box.innerHTML=keyHTML(it,true)+`<button class="big" id="sg">SCORE ME</button>`;$("#res").appendChild(box);scrollRes();
  $("#sg").onclick=()=>{const cb=[...app.querySelectorAll(".pts input")];const got=cb.filter(c=>c.checked).length;const sc=cb.length?Math.round(got/cb.length*10):5;const ok=sc>=6;record(it,ok,sc,ans);
    cb.forEach(c=>c.disabled=true);$("#sg").remove();const d=document.createElement("div");d.innerHTML=verdictHTML(ok,null,sc+"/10")+(ok?"":`<div id="ai"></div>`)+nextBtns(ok);$("#res").appendChild(d);bindNext(ok,it,ans);
    if(!ok)followUp(it,null,null);scrollRes();};}
function keyHTML(it,tick){let h=`<div class="exp"><h4>Answer key</h4>${esc(it.model||"")}`;
  if(it.points&&it.points.length)h+=tick?`<h4>Tick what you covered</h4><div class="pts">${it.points.map((p,i)=>`<label><input type="checkbox"> ${esc(p)}</label>`).join("")}</div>`:`<h4>Points a full answer hits</h4><ul>${it.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`;
  if(it.explain)h+=`<p style="color:var(--red);font-weight:800">${esc(it.explain)}</p>`;if(it.sheet&&it.sheet.length)h+=`<div class="small">Cheat sheet: ${it.sheet.map(esc).join(", ")}</div>`;return h+`</div>`;}
function verdictHTML(ok,label,score){return `<div class="verdict ${ok?"ok":label?"mid":"no"}">${label||(ok?"RIGHT ✓":"WRONG ✗")}${score?` · ${score}`:""}<small>${ok?(S.st>=3?`🔥 ${S.st} in a row`:"Locked in. Keep going."):"No worries: you'll get a follow-up on this idea."}</small></div>`;}
function nextBtns(ok){return `<div class="row" style="margin-top:12px">${ok?"":`<button class="big out" id="more">EXPLAIN DIFFERENTLY</button>`}<button class="big ${ok?"":"red"}" id="nx">${ok?"NEXT →":"FOLLOW-UP →"}</button></div>`;}
let pendingFU=null;
function bindNext(ok,it,ans){const nx=$("#nx");nx.onclick=()=>goNext(ok,it);const m=$("#more");if(m)m.onclick=()=>{m.disabled=true;m.textContent="THINKING…";aiMore(it,ans).then(j=>{const d=document.createElement("div");d.className="exp";d.innerHTML=`<h4>Another way to see it</h4>${esc(j.text)}`;m.closest(".row").before(d);m.remove();}).catch(e=>{m.textContent="EXPLAIN DIFFERENTLY";m.disabled=false;toast(errMsg(e));});};}
function record(it,ok,sc,ans){if(it._fu){const extra={id:it.id,topic:it.topic,lec:it.lec,q:it.q};mark(it.id,ok,sc,ans,extra);}else mark(it.id,ok,sc,ans);
  boom(ok);topbar();}
function boom(ok){const b=$("#boom");b.textContent=ok?"✓":"✗";b.style.color=ok?"#000":"var(--red)";b.classList.add("on");setTimeout(()=>b.classList.remove("on"),420);}
function scrollRes(){const r=$("#res");if(r)setTimeout(()=>r.scrollIntoView({behavior:"smooth",block:"start"}),60);}
function queueFU(it,fu){if(!fu||!fu.q)return;const id="FU-"+Date.now();pendingFU=Object.assign({id,_fu:true,_parent:it._parent||it.id,lec:it.lec,topic:it.topic,src:"ai"},fu,{type:fu.type==="es"?"es":(fu.answer&&fu.answer.length>1?"ma":"mc")});
  const a=$("#ai");if(a)a.innerHTML=`<div class="fu">NEXT: a follow-up question on this exact idea${fu.type==="es"?" (short essay)":""}.</div>`;}
function followUp(it,aiCall,pickText){pendingFU=null;const a=$("#ai");
  if(aiCall&&aiKey()){if(a)a.innerHTML=`<div class="load">AI IS WRITING YOUR FOLLOW-UP…</div>`;
    aiCall().then(j=>{const t=pickText&&pickText(j);if(a)a.innerHTML=(t?`<div class="exp"><h4>Where it went wrong</h4>${esc(t)}</div>`:"");queueFU(it,j.followup);}).catch(e=>{if(a)a.innerHTML=`<div class="err">${esc(errMsg(e))} Using a bank question on the same idea instead.</div>`;bankFU(it);});}
  else bankFU(it);}
function bankFU(it){const pid=it._parent||it.id;let c=BANK.filter(x=>x.id!==pid&&x.id!==it.id&&x.topic===it.topic&&x.type!=="es");if(!c.length)c=BANK.filter(x=>x.id!==pid&&x.id!==it.id&&x.lec===it.lec&&x.type!=="es"&&x.src!=="review");
  if(!c.length)return;const x=c[Math.floor(Math.random()*c.length)];pendingFU=Object.assign({},x,{_fu:true,_bank:true,_parent:pid});
  const a=$("#ai");if(a&&!a.innerHTML)a.innerHTML=`<div class="fu">NEXT: a related question from the same ${x.topic===it.topic?"idea":"lecture"}.</div>`;}
function goNext(ok,it){const card=$("#card");if(card)card.classList.add("out");
  setTimeout(()=>{if(!it._fu)advance(it);
    if(!ok&&pendingFU&&chain<3){chain++;const f=pendingFU;pendingFU=null;if(f._bank){const x=Object.assign({},f);x._fu=true;show(x);}else show(f);return;}
    pendingFU=null;chain=0;show(nextItem());},180);}
function toast(t){const b=$("#boom");b.style.fontSize="22px";b.style.color="#000";b.style.background="var(--yel)";b.style.padding="10px 16px";b.style.borderRadius="10px";b.textContent=t;b.classList.add("on");setTimeout(()=>{b.classList.remove("on");setTimeout(()=>{b.style.fontSize="";b.style.background="";b.style.padding="";},300);},1300);}

function weakScreen(){lastScreen="weak";topbar();const tps=Object.entries(S.tp).filter(([k,v])=>v.w).sort((a,b)=>(b[1].w-b[1].r)-(a[1].w-a[1].r)).slice(0,25);
  const lec={};S.h.forEach(x=>{if(!x.lec)return;const l=lec[x.lec]||(lec[x.lec]={r:0,w:0});x.ok?l.r++:l.w++;});
  let h=`<h2>WEAK SPOTS</h2><button class="big red" id="dw">DRILL MY WRONGS →</button><h2 style="font-size:18px">BY LECTURE</h2><div class="bars">`;
  Object.keys(lec).sort((a,b)=>a-b).forEach(k=>{const l=lec[k],n=l.r+l.w,p=Math.round(l.r/n*100);h+=`<div class="b"><span>L${k==17?"17/18":k}</span><i style="width:${p*2.2}px" class="${p<60?"r":""}"></i>${p}% <small class="small">(${n})</small></div>`;});
  h+=`</div><h2 style="font-size:18px">IDEAS YOU MISS MOST</h2><div class="list">`+(tps.length?tps.map(([k,v])=>`<div class="it"><span class="pill ${v.w>v.r?"no":"ok"}">${v.r}✓ ${v.w}✗</span> <b>L${v.lec}</b> · ${esc(k.replace(/-/g," "))}</div>`).join(""):`<div class="it">Nothing yet: answer some questions first.</div>`)+`</div>`;
  app.innerHTML=h;$("#dw").onclick=()=>drillWrong();}
function logScreen(){lastScreen="log";topbar();const h=S.h.slice(-150).reverse();
  app.innerHTML=`<h2>RECORDS</h2><div class="small">${S.h.length} answers saved${window.JWSync?" · synced to your other devices":""}.</div><div class="list">`+(h.length?h.map(x=>{const it=BY[x.id];const q=it?it.q:x.q||x.id;return `<div class="it"><span class="pill ${x.ok?"ok":"no"}">${x.ok?"RIGHT":"WRONG"}${x.sc!=null?" "+x.sc+"/10":""}</span> <b>${it?(it.lec===17?"L17/18":"L"+it.lec):"FOLLOW-UP"}</b> <span class="small">${new Date(x.ts).toLocaleString()}</span><div style="font-weight:700;margin-top:4px">${esc(String(q).slice(0,160))}${String(q).length>160?"…":""}</div>${x.a?`<div class="small">Your answer: ${esc(x.a.slice(0,140))}</div>`:""}</div>`;}).join(""):`<div class="it">No answers yet.</div>`)+`</div><button class="big out" id="rst" style="margin-top:24px">RESET ALL PROGRESS</button>`;
  $("#rst").onclick=()=>{if(confirm("Erase all TESTSWIPE progress on every device?")){try{localStorage.removeItem(KEY);}catch(e){}load();S.resetAt=Date.now();save();home();}};}
function setScreen(){lastScreen="set";topbar();const k=aiKey(),v=vault();
  const lockUI=v&&!k?`<div class="phase"><b>🔒 YOUR KEY IS SYNCED BUT LOCKED ON THIS DEVICE.</b><br>Enter your PIN once to unlock it here.<input type="password" id="pu" placeholder="PIN" style="margin-top:8px" inputmode="text" autocomplete="off"><button class="big red" id="pub">UNLOCK</button></div>`:"";
  app.innerHTML=`<h2>⚙ AI GRADING</h2><p style="font-weight:700">TESTSWIPE uses Claude to grade your essays, explain wrong answers and write follow-up questions. It uses <b>your own Anthropic API key</b>. The key is <b>encrypted with your PIN</b> before it syncs, so every device gets it but only your PIN can open it. Enter the PIN once per device.</p>${lockUI}
  <input type="password" id="k" placeholder="sk-ant-…" value="${k?"••••••••••••••••":""}" autocomplete="off">
  <input type="password" id="kp" placeholder="Choose a PIN (6+ characters, to unlock on other devices)" style="margin-top:8px" autocomplete="new-password">
  <div class="row" style="margin-top:8px"><button class="big" id="ks">SAVE &amp; SYNC</button><button class="big out" id="kt" ${k?"":"disabled"}>TEST</button><button class="big out" id="kd">REMOVE</button></div>
  <p id="km" style="font-weight:800">${k?"✓ AI is ON."+(v?" Key synced (encrypted).":" Not synced yet: re-enter the key with a PIN to sync it."):v?"":"AI is OFF: multiple choice is still graded instantly; essays use the answer key + self-grade; follow-ups come from the question bank."}</p>
  <p class="small">Get a key at console.anthropic.com → API Keys (it starts with sk-ant-api…). Each graded answer costs a few cents. Forgot the PIN? Just save the key again with a new PIN.</p>`;
  if($("#pub"))$("#pub").onclick=async()=>{$("#km").textContent="Unlocking…";try{const key=await vaultOpen($("#pu").value);localStorage.setItem(AIKEY,key);setScreen();toast("UNLOCKED");}catch(e){$("#km").textContent="✗ Wrong PIN. Try again.";}};
  $("#ks").onclick=async()=>{let v=$("#k").value.trim();const pin=$("#kp").value;if(v.startsWith("•"))v=aiKey();if(!v){toast("PASTE YOUR KEY");return;}if(!/^sk-ant-/.test(v)&&!confirm("That doesn't look like an Anthropic key (sk-ant-…). Save anyway?"))return;
    if(pin.length<6){toast("PIN: 6+ CHARACTERS");$("#kp").focus();return;}
    try{localStorage.setItem(AIKEY,v);await vaultLock(v,pin);}catch(e){toast("SAVE FAILED");return;}if(window.JWSync&&JWSync.syncNow)JWSync.syncNow();setScreen();toast("SAVED & SYNCED");};
  $("#kd").onclick=()=>{if(!confirm("Remove the key from this device AND from sync (all devices)?"))return;try{localStorage.removeItem(AIKEY);localStorage.removeItem(VAULT);}catch(e){}if(window.JWSync&&JWSync.syncNow)JWSync.syncNow();setScreen();};
  $("#kt").onclick=()=>{$("#km").textContent="Testing…";ask('Reply with {"ok":true}').then(()=>{$("#km").textContent="✓ Key works. AI is ON.";}).catch(e=>{$("#km").textContent=errMsg(e);});};}
$("#home").onclick=home;$("#bWeak").onclick=weakScreen;$("#bLog").onclick=logScreen;$("#bSet").onclick=setScreen;
// swipe left / Enter = next
let sx=null,sy=null;document.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
document.addEventListener("touchend",e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(dx<-70&&Math.abs(dy)<60){const n=$("#nx");if(n)n.click();}},{passive:true});
document.addEventListener("keydown",e=>{if(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT")return;if(e.key==="Enter"){const n=$("#nx");if(n)n.click();}else if(lastScreen==="q"&&/^[a-d]$/i.test(e.key)&&cur&&cur.type==="mc"){const b=app.querySelector(`.opt[data-i="${"abcd".indexOf(e.key.toLowerCase())}"]`);if(b&&!b.disabled)b.click();}});
window.addEventListener("storage",e=>{if(e.key===KEY){load();if(lastScreen==="home")home();}});
window.TESTSWIPE={BANK,S:()=>S,show};
home();
})();
