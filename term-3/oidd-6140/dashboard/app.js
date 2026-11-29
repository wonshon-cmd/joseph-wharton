/* OIDD 6140 Innovation Command Center. State is saved under localStorage key
   "oidd6140_v1" and synced online by assets/sync.js. The AI key is stored only
   on this device ("oidd6140_ai_key") and is never synced. */
(function(){"use strict";
const KEY="oidd6140_v1",AIKEY="oidd6140_ai_key",APP=document.getElementById("app");
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* ---------- state ---------- */
function load(){let s;try{s=JSON.parse(localStorage.getItem(KEY));}catch(e){}s=s||{};
  s.done=s.done||{};s.notes=s.notes||{};s.dayNotes=s.dayNotes||{};s.custom=s.custom||[];s.ideas=s.ideas||[];s.pitch=s.pitch||{};s.canvas=s.canvas||{};s.chat=s.chat||[];s.steps=s.steps||{};s.moved=s.moved||{};return s;}
let S=load();
function save(){S.updated=Date.now();localStorage.setItem(KEY,JSON.stringify(S));}
window.addEventListener("storage",e=>{if(e.key===KEY){S=load();route();}});
const DAYIDS=["sun","mon","tue","wed","thu"];
const tasks=()=>IN.tasks.concat(S.custom).map(t=>S.moved&&S.moved[t.id]&&S.moved[t.id]!==t.day?Object.assign({},t,{day:S.moved[t.id],movedFrom:t.day}):t);
function moveTask(id,day){S.moved=S.moved||{};const orig=IN.tasks.concat(S.custom).find(x=>x.id===id);if(!orig)return;if(day===orig.day)delete S.moved[id];else S.moved[id]=day;save();}
const dayName=id=>(IN.days.find(d=>d.id===id)||{}).name||id;
const dueDate=t=>t.due?new Date(t.due):null;
function fmtDue(t){const d=dueDate(t);if(!d)return"";const loc=d.toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"})+" "+d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
  let pt="";try{const p=d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:"America/Los_Angeles"});const l=d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});if(p!==l)pt=" ("+p+" PT class time)";}catch(e){}return loc+pt;}
function left(d){const ms=d-Date.now();if(ms<0)return"past due";const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);return h>=48?Math.floor(h/24)+" days":h>0?h+"h "+m+"m":m+" min";}
function isDone(t){return !!S.done[t.id]||!!t.submitted;}
function toggle(id,v){if(v)S.done[id]=Date.now();else delete S.done[id];save();}
/* ---------- task rendering ---------- */
function taskHTML(t,opts={}){const d=dueDate(t),soon=d&&!isDone(t)&&d-Date.now()<36*3600000&&d>Date.now();
  return `<div class="task ${t.kind} ${isDone(t)?"isdone":""}" id="task-${t.id}"><input type="checkbox" data-t="${t.id}" ${isDone(t)?"checked":""} ${t.submitted?"disabled":""} aria-label="done">
  <div style="flex:1;min-width:0"><div class="ttl">${esc(t.title)}</div>${t.submitted?`<div class="pill done">✅ ${esc(t.submitted)}</div>`:""}
  <div>${t.pts?`<span class="pill pts">${t.pts} pts</span>`:""}<span class="pill ${t.kind}">${t.kind}</span>${t.movedFrom?`<span class="pill" style="background:#fff3cd;color:#8a5a00">⏭ moved from ${esc(dayName(t.movedFrom))}</span>`:""}${d?`<span class="pill ${soon?"soon":""}">⏰ ${fmtDue(t)}${!isDone(t)?" · "+left(d):""}</span>`:""}${!isDone(t)?` <select data-move="${t.id}" style="width:auto;padding:3px 6px;font-size:13px;font-weight:700"><option value="">⏭ Do later…</option>${DAYIDS.filter(x=>x!==t.day).map(x=>`<option value="${x}">Move to ${esc(dayName(x))}</option>`).join("")}${t.movedFrom?`<option value="${t.movedFrom}">↩ Back to ${esc(dayName(t.movedFrom))}</option>`:""}</select>`:""}${t.link?` <a class="btn small ghost" href="${esc(t.link)}" target="_blank" rel="noopener">${/canvas\.upenn/.test(t.link)?"Open on Canvas ↗":"Open link ↗"}</a>`:""}</div>
  ${opts.compact?"":`<details class="more" ${opts.open?"open":""}><summary>Why it matters · steps · my notes</summary>${t.why?`<p>${t.why}</p>`:""}${(t.steps||[]).length?`<ol>${t.steps.map(s=>`<li>${s}</li>`).join("")}</ol>`:""}<label class="f">My notes</label><textarea data-note="${t.id}" placeholder="Anything to remember…">${esc(S.notes[t.id]||"")}</textarea>${t.custom?`<button class="btn small ghost" data-deltask="${t.id}">Delete this task</button>`:""}</details>`}</div></div>`;}
/* ---------- pages ---------- */
function nav(on){document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+on));}
function pHome(){nav("home");const all=tasks();const graded=all.filter(t=>t.kind==="graded");const ptsDone=graded.filter(isDone).reduce((a,t)=>a+(t.pts||0),0),ptsAll=graded.reduce((a,t)=>a+(t.pts||0),0);
  const open=all.filter(t=>!isDone(t)&&t.due).sort((a,b)=>dueDate(a)-dueDate(b));const next=open.find(t=>t.kind==="graded")||open[0];
  const todayId=(()=>{const d=new Date();const iso=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");const f=IN.days.find(x=>x.date===iso);return f?f.id:(d<new Date("2026-11-30")?"sun":"thu");})();
  const todays=all.filter(t=>t.day===todayId);
  APP.innerHTML=`<h1>🚀 OIDD 6140 · Innovation</h1><p class="sub">Prof. Serguei Netessine · WEMBA block week Nov 30 – Dec 3 · “American Idol + The Apprentice + Survivor” for startup ideas. <b>1 minute late = 0 points.</b></p>
  ${next?`<div class="hero"><div style="font-size:14px;font-weight:800;opacity:.85">⏰ NEXT DEADLINE</div><div class="big" id="cd">${left(dueDate(next))}</div><div style="font-size:20px;font-weight:800;margin:4px 0">${esc(next.title)}</div><div>${fmtDue(next)}${next.pts?` · ${next.pts} pts`:""}</div>
   <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">${next.link?`<a class="btn acc big" href="${esc(next.link)}" target="_blank" rel="noopener">Do it now ↗</a>`:""}<button class="btn big ghost" style="background:transparent;color:#fff;border-color:#fff" data-focusday="${next.day}">🎯 Focus mode</button><button class="btn big green" data-t-done="${next.id}">✅ Mark done</button></div></div>`:`<div class="callout ok"><b>🎉 Every task with a deadline is done.</b></div>`}
  <div class="card"><b>Points secured: ${ptsDone} / ${ptsAll}</b><div class="bar"><div style="width:${ptsAll?ptsDone/ptsAll*100:0}%"></div></div><span class="sub" style="font-size:14px">Counts graded items you've checked off. Process points: on time + following instructions.</span></div>
  <h2>🎯 Focus mode: one thing at a time, full screen</h2><p class="sub">Pick a day → it goes full screen → hit <b>Next</b>. Each task is broken into tiny steps you can tick. Arrow keys work; Esc exits.</p>
  <div class="daychips">${IN.days.map(d=>{const ts=all.filter(t=>t.day===d.id);const dn=ts.filter(isDone).length;return `<button class="daychip" style="background:${d.color}" data-focusday="${d.id}">${d.name}<small>${dn}/${ts.length} done · ${esc(d.title.split("·")[1]||d.title)}</small></button>`;}).join("")}</div>
  <h2>📌 Today (${IN.days.find(d=>d.id===todayId).name})</h2>${todays.map(t=>taskHTML(t,{compact:true})).join("")}
  <h2>⏭️ Coming up</h2>${open.slice(0,6).map(t=>taskHTML(t,{compact:true})).join("")}
  <div class="card"><b>Quick links</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><a class="btn small ghost" href="${IN.canvas}" target="_blank" rel="noopener">Canvas course ↗</a><a class="btn small ghost" href="${IN.canvas}/modules" target="_blank" rel="noopener">Modules ↗</a><a class="btn small ghost" href="${IN.canvas}/modules/items/38697265" target="_blank" rel="noopener">IdeaSpark ↗</a><button class="btn small" id="ics">📅 Add all deadlines to my calendar</button></div></div>`;
  startCD(next);}
let cdTimer=null;function startCD(t){clearInterval(cdTimer);if(!t)return;cdTimer=setInterval(()=>{const el=document.getElementById("cd");if(!el){clearInterval(cdTimer);return;}el.textContent=left(dueDate(t));},30000);}
function pDays(){nav("days");APP.innerHTML=`<h1>✅ Checklist by day</h1><div class="callout info">🕐 ${IN.tzNote}</div><p class="sub">Red = graded (points, hard deadline). Purple = ungraded. Blue = prep. Gold = class. Tap a task for steps and notes. Everything saves online.</p>
  ${IN.days.map(d=>{const ts=tasks().filter(t=>t.day===d.id).sort((a,b)=>(dueDate(a)||9e15)-(dueDate(b)||9e15));return `<h2 style="color:${d.color}">${d.name} · ${esc(d.title)} <button class="btn small" style="background:${d.color}" data-focusday="${d.id}">🎯 Focus</button></h2>${ts.map(t=>taskHTML(t)).join("")}
  <label class="f">📝 Notes for ${d.name}</label><textarea data-daynote="${d.id}" placeholder="Triggers the professor mentioned, people to interview, team info…">${esc(S.dayNotes[d.id]||"")}</textarea>`;}).join("")}
  <div class="card"><b>➕ Add your own task</b><div class="two"><div><label class="f">Title</label><input type="text" id="nt_title"></div><div><label class="f">Day</label><select id="nt_day">${IN.days.map(d=>`<option value="${d.id}">${d.name}</option>`).join("")}</select></div><div><label class="f">Due (optional)</label><input type="text" id="nt_due" placeholder="2026-12-01T18:00"></div><div><label class="f">Link (optional)</label><input type="text" id="nt_link"></div></div><p><button class="btn" id="nt_add">Add task</button></p></div>`;}
/* ---------- ideas ---------- */
const wc=s=>(String(s||"").trim().match(/\S+/g)||[]).length;
let ideaSet="I";
function pIdeas(){nav("ideas");const list=S.ideas.filter(i=>i.set===ideaSet);const tops=S.ideas.filter(i=>i.top).length;const trigUsed=new Set(list.map(i=>i.trigger).filter(Boolean));
  APP.innerHTML=`<h1>💡 Idea workspace</h1><p class="sub">An opportunity = a <b>new match between a customer need and a solution or delivery model</b>. Quantity and variety first; polish later.</p>
  <div class="daychips"><button class="daychip" style="background:${ideaSet==="I"?"#0f7b6c":"#9aa"}" data-set="I">Set I: products & services<small>Opp. Gen I · due Tue 9:00 AM · ${S.ideas.filter(i=>i.set==="I").length}/10 ideas</small></button><button class="daychip" style="background:${ideaSet==="II"?"#2a63c7":"#9aa"}" data-set="II">Set II: business models<small>Opp. Gen II · due Tue 12:00 PM · ${S.ideas.filter(i=>i.set==="II").length}/10 ideas</small></button></div>
  <div class="card"><b>Requirement check (Set ${ideaSet}):</b> <span class="pill ${list.length>=10?"done":"graded"}">${list.length}/10 ideas</span><span class="pill ${trigUsed.size>=5?"done":"graded"}">${trigUsed.size}/5 different triggers</span><span class="pill ${list.every(i=>wc(i.desc)>=40&&wc(i.desc)<=60)&&list.length?"done":"graded"}">50-word descriptions</span><span class="pill ${tops>=5?"done":"prep"}">⭐ ${tops}/5 picked for IdeaSpark</span>
   <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="copyset">📋 Copy Set ${ideaSet} for Canvas</button><button class="btn ghost" id="copytop">📋 Copy ⭐ top 5 for IdeaSpark</button></div></div>
  <h2>🎲 Triggers for Set ${ideaSet} (click one → copy an AI prompt)</h2><div class="grid">${IN.triggers[ideaSet].map((t,k)=>`<div class="card" style="margin:0"><b>${esc(t[0])}</b><p class="sub" style="margin:4px 0 8px;font-size:14.5px">${esc(t[1])}</p><button class="btn small teal" data-prompt="${k}">Copy AI prompt</button> <button class="btn small ghost" data-usetrig="${k}">Use for new idea</button></div>`).join("")}</div>
  <div class="callout tip"><b>From “Ideas are Dimes a Dozen”:</b> separate prompt per trigger · give the AI good examples · switch personas · you pick the problem · generate many, then cut duplicates. Or ask the 🤖 Copilot: “Generate 10 Set ${ideaSet} ideas using Symmetry and add them.”</div>
  <h2>✍️ New idea</h2><div class="card" id="newidea">${ideaForm({set:ideaSet})}<p><button class="btn" id="addidea">➕ Add idea</button></p></div>
  <h2>📋 My Set ${ideaSet} ideas (${list.length})</h2>${list.map((i,k)=>`<div class="idea"><div style="display:flex;gap:8px;align-items:center"><button class="top" data-top="${i.id}" title="Top 5 for IdeaSpark">${i.top?"⭐":"☆"}</button><b style="flex:1">${k+1}. ${esc(i.title||"(untitled)")}</b><span class="pill">${esc(i.trigger||"no trigger")}</span><button class="btn small ghost" data-editidea="${i.id}">Edit</button><button class="btn small ghost" data-delidea="${i.id}">🗑</button></div>
   <div style="font-size:15px;margin-top:6px"><b>Need:</b> ${esc(i.need)} · <b>Solution:</b> ${esc(i.solution)} · <b>Novel:</b> ${esc(i.novel)}</div><div style="margin-top:6px">${esc(i.desc)} <span class="wc ${wc(i.desc)>=40&&wc(i.desc)<=60?"ok":"bad"}">(${wc(i.desc)} words)</span></div><div id="edit-${i.id}"></div></div>`).join("")||"<p class='sub'>No ideas yet. Start with one thing that annoyed you this week.</p>"}`;}
function ideaForm(i){const trigs=IN.triggers[i.set||"I"].map(t=>t[0]);return `<div class="two"><div><label class="f">Title</label><input type="text" data-if="title" value="${esc(i.title||"")}"></div><div><label class="f">Trigger</label><input type="text" data-if="trigger" list="trigs" value="${esc(i.trigger||"")}"><datalist id="trigs">${trigs.map(t=>`<option value="${esc(t)}">`).join("")}</datalist></div>
  <div><label class="f">Customer need (who hurts, how?)</label><textarea data-if="need">${esc(i.need||"")}</textarea></div><div><label class="f">Solution</label><textarea data-if="solution">${esc(i.solution||"")}</textarea></div></div>
  <label class="f">Novel element</label><input type="text" data-if="novel" value="${esc(i.novel||"")}"><label class="f">50-word engaging description <span class="wc" data-wc>${wc(i.desc)} words</span></label><textarea data-if="desc" style="min-height:90px">${esc(i.desc||"")}</textarea>`;}
function readForm(root){const o={};root.querySelectorAll("[data-if]").forEach(el=>o[el.dataset.if]=el.value.trim());return o;}
function ideaText(list){return list.map((i,k)=>`${k+1}. ${i.title}\nTrigger: ${i.trigger}\nCustomer need: ${i.need}\nSolution: ${i.solution}\nNovel element: ${i.novel}\nDescription (${wc(i.desc)} words): ${i.desc}`).join("\n\n");}
/* ---------- pitch ---------- */
const P55=[["customer","1. Customer & problem","Who exactly, and the painful moment. (~35 words)"],["solution","2. Solution","What you offer, concretely. (~35 words)"],["fit","3. Why it fits (why you / why it works)","Evidence, insight, unfair advantage. (~30 words)"],["now","4. Why now","Trend, technology, regulation, behavior change. (~25 words)"]];
const PCON=[["name","Company + team names",""],["finding","Customer findings (from interviews)",""],["vp","How the value proposition changed",""],["diff","Differentiation",""],["money","Monetization",""],["ue","Key unit-economics assumptions",""]];
const PINV=[["problem","Problem (customer need)",""],["solution","Solution + prototype/demo",""],["diff","Differentiation / why now",""],["bm","Business model",""],["risk","Top risk + the ONE experiment",""],["evidence","Evidence: actual results & what you learned",""],["next","Next experiment / pivot",""],["ask","The ask: funds needed for the next step",""],["team","Team",""]];
function pitchBlock(key,fields,title,secs,hint){const v=S.pitch[key]||{};const all=fields.map(f=>v[f[0]]||"").join(" ");return `<div class="card"><h3 style="margin-top:0">${title}</h3><p class="sub" style="margin:0 0 6px">${hint}</p>
  ${fields.map(f=>`<label class="f">${f[1]} ${f[2]?`<span class="sub" style="font-weight:400">· ${f[2]}</span>`:""}</label><textarea data-pitch="${key}" data-pf="${f[0]}">${esc(v[f[0]]||"")}</textarea>`).join("")}
  <p><span class="wc ${key==="p55"?(wc(all)<=145?"ok":"bad"):""}" data-pwc="${key}">${wc(all)} words${key==="p55"?" (aim ≈ 120–140 for 55 s)":""}</span></p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn teal" data-timer="${secs}">⏱ Rehearse (${secs>=60?Math.round(secs/60)+" min":secs+" s"})</button><span class="timer" data-tdisp="${secs}" style="font-size:28px;font-weight:900"></span><button class="btn ghost" data-copypitch="${key}">📋 Copy script</button></div></div>`;}
function pPitch(){nav("pitch");APP.innerHTML=`<h1>🎤 Pitch builder</h1><p class="sub">Rehearse; don't read. The timer turns red near the end. Ask the 🤖 Copilot to critique or tighten any script.</p>
  ${pitchBlock("p55",P55,"Opportunity pitch: 55 seconds (Tue)",55,"Exactly ONE slide (PDF, 16:9): your name + opportunity name, one strong visual, very little text, ≥ 24 pt. You're cut off at 55 s; no Q&A.")}
  <div class="callout tip"><b>Slide checklist:</b> one big image/diagram (Tufte: no chart-junk) · opportunity name huge · your name · ≤ 10 words · no animation · export PDF 16:9.</div>
  ${pitchBlock("concept",PCON,"Concept pitch: 120 seconds (Wed)",120,"Show progress: customer findings, value-prop changes, differentiation, monetization, unit economics. Visuals, not pasted canvases. Multiple slides OK.")}
  ${pitchBlock("investor",PINV,"Investor pitch: 4 minutes (Thu)",240,"Centered on one experiment. Evidence vs plans clearly separated. Ask for the next step's funds, not a 5-year forecast. Embed demo/video (play on click).")}`;}
/* ---------- canvases ---------- */
const VPC=[["seg","Primary customer segment"],["jobs","Customer jobs (what they're trying to get done)"],["pains","Pains (concrete, measurable)"],["gains","Gains (concrete, measurable)"],["products","Products & services"],["relievers","Pain relievers"],["creators","Gain creators"],["changed","What changed after interviews / peer feedback"]];
const BMC=[["segments","Customer segments"],["payer","Payer (if different)"],["vp","Value proposition"],["channels","Channels"],["rel","Customer relationships"],["revenue","Revenue streams"],["resources","Key resources"],["activities","Key activities"],["partners","Key partners"],["costs","Cost structure"]];
const TEST=[["risks","Top 3 risks (ranked)"],["hyp","We believe that… (hypothesis)"],["exp","To verify that, we will… (experiment)"],["metric","And measure… (metric)"],["thresh","We are right if… (success threshold)"]];
const GUIDE_DEFAULT="1. Tell me about the last time you [did the job / had the problem]. What happened?\n2. How do you handle it today? What tools or workarounds?\n3. What does it cost you (time, money, stress)? How often?\n4. What's the most frustrating part?\n5. Have you tried to fix it? What happened?\n6. Who else is involved in deciding or paying?\n7. If you could wave a magic wand, what would change?\n8. Who else should I talk to?";
function fieldsHTML(key,fields){const v=S.canvas[key]||{};return fields.map(f=>`<label class="f">${f[1]}</label><textarea data-cv="${key}" data-cf="${f[0]}">${esc(v[f[0]]||"")}</textarea>`).join("");}
function ueCalc(){const u=S.canvas.ue||{};const n=k=>parseFloat(u[k])||0;const contrib=n("price")-n("cost");const monthly=contrib*n("freq");const payback=monthly>0?n("cac")/monthly:Infinity;const ltv=monthly*n("life");return {contrib,monthly,payback,ltv,ratio:n("cac")?ltv/n("cac"):0};}
function pCanvas(){nav("canvas");const r=ueCalc();const iv=S.canvas.interviews||[];
  APP.innerHTML=`<h1>🧰 Canvases & templates</h1><p class="sub">Fill here (saved online), copy into slides/PDFs for Canvas submission. The 🤖 Copilot can read and help improve these.</p>
  <div class="card"><h3 style="margin-top:0">🗣️ Customer discovery: interview guide (Tue eve → due Wed 9 AM)</h3><p class="sub" style="margin:0">Ask about <b>past behavior</b> (“last time…”), workarounds, costs, frustrations. Not “would you buy?”. Include buyers/approvers.</p>
   <textarea data-cv="guide" data-cf="q" style="min-height:190px">${esc((S.canvas.guide||{}).q||GUIDE_DEFAULT)}</textarea>
   <h3>Interview notes (${iv.length})</h3>${iv.map((x,k)=>`<div class="idea"><b>${k+1}. ${esc(x.who)}</b> <span class="pill ${x.ai?"ungraded":"done"}">${x.ai?"AI persona (hypothesis)":"REAL interview"}</span> <button class="btn small ghost" data-deliv="${k}">🗑</button><div style="white-space:pre-wrap;font-size:15px">${esc(x.notes)}</div></div>`).join("")}
   <div class="two"><div><label class="f">Who (role, company)</label><input type="text" id="iv_who"></div><div><label class="f">Type</label><select id="iv_ai"><option value="">Real interview</option><option value="1">AI-generated persona (label separately!)</option></select></div></div><label class="f">Notes: quotes, surprises, workarounds, $</label><textarea id="iv_notes"></textarea><p><button class="btn" id="iv_add">Add interview</button> <button class="btn ghost" data-copycv="interviews">📋 Copy guide + notes</button></p></div>
  <div class="card"><h3 style="margin-top:0">🎯 Value Proposition Canvas (Wed 10:30 AM)</h3>${fieldsHTML("vpc",VPC)}<p><button class="btn ghost" data-copycv="vpc">📋 Copy</button></p></div>
  <div class="card"><h3 style="margin-top:0">🧩 Business Model Canvas (Wed noon)</h3><div class="two">${fieldsHTML("bmc",BMC)}</div><p><button class="btn ghost" data-copycv="bmc">📋 Copy</button></p>
   <h3>💵 Unit economics</h3><div class="two"><div><label class="f">Unit (order / customer-month / transaction / account)</label><input type="text" data-ue="unit" value="${esc((S.canvas.ue||{}).unit||"")}"></div><div><label class="f">Revenue per unit ($)</label><input type="number" data-ue="price" value="${esc((S.canvas.ue||{}).price||"")}"></div><div><label class="f">Direct cost per unit ($)</label><input type="number" data-ue="cost" value="${esc((S.canvas.ue||{}).cost||"")}"></div><div><label class="f">Units per customer per month</label><input type="number" data-ue="freq" value="${esc((S.canvas.ue||{}).freq||"")}"></div><div><label class="f">Customer acquisition cost CAC ($)</label><input type="number" data-ue="cac" value="${esc((S.canvas.ue||{}).cac||"")}"></div><div><label class="f">Customer lifetime (months)</label><input type="number" data-ue="life" value="${esc((S.canvas.ue||{}).life||"")}"></div></div>
   <p id="ueout"><span class="pill">Contribution/unit $${r.contrib.toFixed(2)}</span><span class="pill">Monthly contribution/customer $${r.monthly.toFixed(2)}</span><span class="pill">Payback ${isFinite(r.payback)?r.payback.toFixed(1)+" months":"never"}</span><span class="pill">LTV $${r.ltv.toFixed(0)}</span><span class="pill">LTV/CAC ${r.ratio.toFixed(1)}×</span></p></div>
  <div class="card"><h3 style="margin-top:0">🧪 Risk ranking + Test Card (Thu 9 AM)</h3>${fieldsHTML("test",TEST)}<p><button class="btn ghost" data-copycv="test">📋 Copy</button></p></div>`;}
function canvasText(k){const v=S.canvas[k]||{};const F={vpc:VPC,bmc:BMC,test:TEST}[k];if(k==="interviews"){return "INTERVIEW GUIDE\n"+((S.canvas.guide||{}).q||GUIDE_DEFAULT)+"\n\nINTERVIEWS\n"+(S.canvas.interviews||[]).map((x,i)=>`${i+1}. ${x.who} [${x.ai?"AI persona: hypothesis only":"REAL interview"}]\n${x.notes}`).join("\n\n");}
  return F.map(f=>`${f[1]}:\n${v[f[0]]||""}`).join("\n\n");}
/* ---------- readings ---------- */
function longFor(r){return (IN.long||[]).find(l=>l.match===r.title);}
function pRead(){nav("read");const sub=(location.hash.split("/")[1]);if(sub!=null&&sub!==""){return pReadOne(+sub);}
  const rd=S.readDone||{};const n=IN.readings.length,dn=IN.readings.filter(r=>rd[r.title]).length;
  APP.innerHTML=`<div class="card" style="border:2px solid var(--teal)"><b>⬇️ Downloads</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><a class="btn teal" href="../pdfs/OIDD6140_Reading_Pack.pdf" download>📕 Color Reading Pack (all 37, PDF)</a><a class="btn ghost" href="../pdfs/NotebookLM_Part1_Days1-2.pdf" download>🎧 NotebookLM Part 1 (Days 1–2)</a><a class="btn ghost" href="../pdfs/NotebookLM_Part2_Days3-4.pdf" download>🎧 NotebookLM Part 2 (Days 3–4)</a><a class="btn ghost" href="../pdfs/NotebookLM_All_Readings.pdf" download>🎧 NotebookLM: all in one</a></div><p class="sub" style="font-size:14px;margin:8px 0 0">NotebookLM: upload Part 1 → Audio Overview, then a new notebook with Part 2 → Audio Overview = two listening files. Works offline after the first visit (checkmarks sync when you're back online).</p></div>
  <h1>📚 Readings, digested</h1><p class="sub">All “fun readings” are optional (only the policies are required). Tap <b>📖 Read</b> for a 1–2 page version with a “remember these” box, big comfortable text, one reading at a time. ${dn}/${n} read.</p>
  ${IN.days.filter(d=>d.id!=="sun").map(d=>`<h2 style="color:${d.color}">${d.name}</h2>${IN.readings.map((r,i)=>({r,i})).filter(o=>o.r.day===d.id).map(({r,i})=>{const L=longFor(r);return `<div class="card" style="${rd[r.title]?"opacity:.65":""}"><div style="display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap"><b style="flex:1;min-width:220px">${rd[r.title]?"✅ ":""}${esc(r.title)}</b>${L?`<a class="btn small teal" href="#read/${i}">📖 Read (${L.minutes||6} min)</a>`:""}<a class="btn small ghost" href="${esc(r.link)}" target="_blank" rel="noopener">Original ↗</a></div><ul style="margin:6px 0 0;padding-left:20px;font-size:15.5px">${r.tl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;}).join("")}`).join("")}`;}
function pReadOne(i){const r=IN.readings[i];if(!r){location.hash="#read";return;}const L=longFor(r);const rd=S.readDone||{};
  const prev=i>0?i-1:null,next=i<IN.readings.length-1?i+1:null;
  APP.innerHTML=`<div class="reader"><p><a href="#read">← All readings</a></p><span class="pill">${esc(dayName(r.day))}</span>${L&&L.minutes?`<span class="pill">⏱ ${L.minutes} min</span>`:""}${L&&L.source?`<span class="pill ${/general knowledge/i.test(L.source)?"ungraded":"done"}">${esc(L.source)}</span>`:""}
  <h1 style="font-size:32px">${esc(r.title)}</h1>
  ${L?`<div class="callout ok" style="font-size:19px"><b>🧠 Remember these</b><ol style="margin:6px 0 0;padding-left:24px">${L.remember.map(x=>`<li style="margin:6px 0">${x}</li>`).join("")}</ol></div>
  ${L.sections.map((sec,k)=>`<h2><span style="display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--teal);color:#fff;align-items:center;justify-content:center;font-size:16px;margin-right:8px">${k+1}</span>${esc(sec.h)}</h2><div class="rtext">${sec.html}</div>`).join("")}
  ${L.apply?`<div class="callout tip" style="font-size:18px"><b>👉 Use it in class this week</b>${L.apply}</div>`:""}`:`<ul>${r.tl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="sub">Long version coming soon.</p>`}
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:24px 0"><button class="btn big ${rd[r.title]?"ghost":"green"}" data-readdone="${i}">${rd[r.title]?"↩ Mark unread":"✅ Mark as read"}</button>${prev!=null?`<a class="btn big ghost" href="#read/${prev}">← Previous</a>`:""}${next!=null?`<a class="btn big" href="#read/${next}">Next reading →</a>`:""}<a class="btn big ghost" href="${esc(r.link)}" target="_blank" rel="noopener">Original ↗</a></div></div>`;}
/* ---------- focus mode ---------- */
const F=document.getElementById("focus");let FD=null,FI=0,ftimer=null,fleft=0;
function focusCards(day){const ts=tasks().filter(t=>t.day===day).sort((a,b)=>(isDone(a)-isDone(b))||((dueDate(a)||9e15)-(dueDate(b)||9e15)));const d=IN.days.find(x=>x.id===day);
  return [{intro:true,d,ts},...ts.map(t=>({t})),{end:true,d,ts}];}
function openFocus(day){FD=day;FI=0;F.classList.add("on");if(F.requestFullscreen)F.requestFullscreen().catch(()=>{});renderFocus();}
function closeFocus(){F.classList.remove("on");if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});clearInterval(ftimer);route();}
function renderFocus(){const cards=focusCards(FD);FI=Math.max(0,Math.min(FI,cards.length-1));const c=cards[FI];let body="";
  if(c.intro){const left_=c.ts.filter(t=>!isDone(t));body=`<div style="font-size:15px;font-weight:800;color:#9fb3c8">${esc(c.d.name)}</div><h2>${esc(c.d.title)}</h2><p class="why">${left_.length} of ${c.ts.length} things left · ${left_.filter(t=>t.kind==="graded").reduce((a,t)=>a+(t.pts||0),0)} points on the line. One card at a time. You've got this. 💪</p>
    <p style="color:#9fb3c8;font-size:15px;margin:0 0 6px">Tap ☐ to check off · tap a title to open its card · ↗ opens the link</p>
    ${c.ts.map((t,k)=>`<div class="step ${isDone(t)?"ok":""}" style="cursor:default;align-items:center"><span class="box" data-fcheck="${t.id}" style="cursor:pointer" title="check off">${isDone(t)?"✓":""}</span><span data-fgo="${k+1}" style="flex:1;cursor:pointer">${esc(t.title)}${t.due?` <small style="color:#9fb3c8">· ${fmtDue(t)}</small>`:""}</span>${t.link?`<a href="${esc(t.link)}" target="_blank" rel="noopener" class="btn small ghost" style="text-decoration:none">↗ Open</a>`:""}</div>`).join("")}`;}
  else if(c.end){const all=c.ts.every(isDone);body=`<h2>${all?"🎉 Day complete!":"Almost there"}</h2><p class="why">${all?"Everything for this day is checked off. Take a real break.":"Some cards are still open. Go back, or come back later. Progress is saved."}</p>`;}
  else{const t=c.t,st=(S.steps[t.id]||{});body=`<div style="display:flex;gap:6px;flex-wrap:wrap">${t.pts?`<span class="pill pts">${t.pts} pts</span>`:""}<span class="pill ${t.kind}">${t.kind}</span>${t.due?`<span class="pill">⏰ ${fmtDue(t)} · ${left(dueDate(t))}</span>`:""}</div><h2>${esc(t.title)}</h2>${t.why?`<p class="why">${t.why}</p>`:""}
    ${(t.steps||[]).map((s,k)=>`<div class="step ${st[k]?"ok":""}" data-fstep="${k}"><span class="box">${st[k]?"✓":k+1}</span><span>${s}</span></div>`).join("")}
    ${t.link?`<p style="margin-top:14px"><a class="btn acc big" href="${esc(t.link)}" target="_blank" rel="noopener">${/canvas\.upenn/.test(t.link)?"Open on Canvas ↗":"Open link ↗"}</a></p>`:""}`;}
  const prog=(cards.filter(x=>x.t&&isDone(x.t)).length)/(Math.max(1,cards.length-2))*100;
  F.innerHTML=`<div class="fbar"><b>🎯 ${esc(IN.days.find(x=>x.id===FD).name)}</b><div class="prog"><div style="width:${prog}%"></div></div><span class="timer" id="ftime">${fleft?fmtT(fleft):""}</span><button class="btn small ghost" data-fx="timer">⏱ 25-min focus</button><button class="btn small ghost" data-fx="close">✕ Exit</button></div>
  <div class="fcard"><div class="fin">${body}</div></div>
  <div class="fnav"><button class="btn big ghost" data-fx="back" ${FI===0?"disabled":""}>← Back</button>${c.t&&!isDone(c.t)&&FD!=="thu"?`<button class="btn big ghost" data-fx="later">⏭ Do later (${esc(dayName(DAYIDS[DAYIDS.indexOf(FD)+1]))})</button>`:""}${c.t?`<button class="btn big green" data-fx="done">${isDone(c.t)?"↩ Undo done":"✅ Done → Next"}</button>`:""}<button class="btn big" data-fx="next" ${FI===cards.length-1?"disabled":""}>Next →</button></div>`;}
const fmtT=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
F.addEventListener("click",e=>{const fc=e.target.closest("[data-fcheck]");if(fc){const t=tasks().find(x=>x.id===fc.dataset.fcheck);if(t&&!t.submitted){toggle(t.id,!isDone(t));renderFocus();}return;}
  const fg=e.target.closest("[data-fgo]");if(fg){FI=+fg.dataset.fgo;renderFocus();return;}
  const st=e.target.closest("[data-fstep]");if(st){const c=focusCards(FD)[FI];const k=+st.dataset.fstep;S.steps[c.t.id]=S.steps[c.t.id]||{};S.steps[c.t.id][k]=!S.steps[c.t.id][k];save();renderFocus();return;}
  const b=e.target.closest("[data-fx]");if(!b)return;const x=b.dataset.fx;const c=focusCards(FD)[FI];
  if(x==="close")closeFocus();if(x==="next"){FI++;renderFocus();}if(x==="back"){FI--;renderFocus();}
  if(x==="later"){moveTask(c.t.id,DAYIDS[DAYIDS.indexOf(FD)+1]);renderFocus();return;}
  if(x==="done"){const was=isDone(c.t);toggle(c.t.id,!was);if(!was)FI++;renderFocus();}
  if(x==="timer"){clearInterval(ftimer);fleft=25*60;ftimer=setInterval(()=>{fleft--;const el=document.getElementById("ftime");if(el)el.textContent=fmtT(fleft);if(fleft<=0){clearInterval(ftimer);fleft=0;if(el)el.textContent="⏰ break time!";}},1000);renderFocus();}});
document.addEventListener("keydown",e=>{if(!F.classList.contains("on"))return;if(e.target.matches("textarea,input"))return;if(e.key==="ArrowRight"){FI++;renderFocus();}if(e.key==="ArrowLeft"){FI--;renderFocus();}if(e.key==="Escape")closeFocus();});
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&F.classList.contains("on")){/* user pressed Esc in fullscreen: keep focus overlay open */}});
/* ---------- calendar export ---------- */
function ics(){const p=n=>String(n).padStart(2,"0");const dt=d=>d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"T"+p(d.getHours())+p(d.getMinutes())+"00";
  const ev=tasks().filter(t=>t.due).map(t=>{const d=t.end?new Date(t.end):dueDate(t);const s=t.start?new Date(t.start):new Date(d-30*60000);return ["BEGIN:VEVENT","UID:"+t.id+"@oidd6140","DTSTAMP:"+dt(new Date()),"DTSTART:"+dt(s),"DTEND:"+dt(d),"SUMMARY:"+(t.kind==="graded"?"⚠️ DUE: ":t.kind==="class"?"🎓 ":"")+t.title.replace(/[,;]/g," ")+(t.pts?" ("+t.pts+" pts)":""),"DESCRIPTION:"+(t.kind==="class"?"Room 660 · 2 Harrison St 6th Fl SF ":"")+(t.link||"").replace(/[,;]/g,""),"BEGIN:VALARM","TRIGGER:-PT60M","ACTION:DISPLAY","DESCRIPTION:Due in 90 min","END:VALARM","END:VEVENT"].join("\r\n");});
  const blob=new Blob(["BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//JW//OIDD6140//EN\r\n"+ev.join("\r\n")+"\r\nEND:VCALENDAR"],{type:"text/calendar"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="OIDD6140-deadlines.ics";a.click();}
/* ---------- copy helper ---------- */
async function copy(txt,btn){try{await navigator.clipboard.writeText(txt);}catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}if(btn){const o=btn.textContent;btn.textContent="✅ Copied";setTimeout(()=>btn.textContent=o,1400);}}
/* ---------- events ---------- */
let timers={};
APP.addEventListener("change",e=>{const el=e.target;if(el.dataset.t){toggle(el.dataset.t,el.checked);route();}if(el.dataset.move&&el.value){moveTask(el.dataset.move,el.value);route();}});
APP.addEventListener("input",e=>{const el=e.target;
  if(el.dataset.note!=null){S.notes[el.dataset.note]=el.value;save();}
  if(el.dataset.daynote!=null){S.dayNotes[el.dataset.daynote]=el.value;save();}
  if(el.dataset.if==="desc"){const w=el.closest(".card,.idea").querySelector("[data-wc]");if(w)w.textContent=wc(el.value)+" words";}
  if(el.dataset.pitch){S.pitch[el.dataset.pitch]=S.pitch[el.dataset.pitch]||{};S.pitch[el.dataset.pitch][el.dataset.pf]=el.value;save();const k=el.dataset.pitch;const all=Object.values(S.pitch[k]).join(" ");const w=APP.querySelector(`[data-pwc="${k}"]`);if(w)w.textContent=wc(all)+" words"+(k==="p55"?" (aim ≈ 120–140 for 55 s)":"");}
  if(el.dataset.cv){S.canvas[el.dataset.cv]=S.canvas[el.dataset.cv]||{};S.canvas[el.dataset.cv][el.dataset.cf]=el.value;save();}
  if(el.dataset.ue){S.canvas.ue=S.canvas.ue||{};S.canvas.ue[el.dataset.ue]=el.value;save();const r=ueCalc();const o=document.getElementById("ueout");if(o)o.innerHTML=`<span class="pill">Contribution/unit $${r.contrib.toFixed(2)}</span><span class="pill">Monthly contribution/customer $${r.monthly.toFixed(2)}</span><span class="pill">Payback ${isFinite(r.payback)?r.payback.toFixed(1)+" months":"never"}</span><span class="pill">LTV $${r.ltv.toFixed(0)}</span><span class="pill">LTV/CAC ${r.ratio.toFixed(1)}×</span>`;}});
APP.addEventListener("click",e=>{const b=e.target.closest("button,[data-focusday]");if(!b)return;const d=b.dataset;
  if(d.focusday){openFocus(d.focusday);return;}
  if(d.tDone){toggle(d.tDone,true);route();}
  if(b.id==="ics")ics();
  if(d.deltask){S.custom=S.custom.filter(t=>t.id!==d.deltask);save();route();}
  if(b.id==="nt_add"){const t=document.getElementById("nt_title").value.trim();if(!t)return;S.custom.push({id:uid("c_"),custom:true,kind:"prep",day:document.getElementById("nt_day").value,title:t,due:document.getElementById("nt_due").value.trim()||null,link:document.getElementById("nt_link").value.trim()||null,steps:[]});save();route();}
  if(d.set){ideaSet=d.set;route();}
  if(d.prompt!=null){copy(IN.aiPrompt(IN.triggers[ideaSet][+d.prompt][0],ideaSet),b);}
  if(d.usetrig!=null){const el=document.querySelector('#newidea [data-if="trigger"]');el.value=IN.triggers[ideaSet][+d.usetrig][0];el.scrollIntoView({behavior:"smooth",block:"center"});}
  if(b.id==="addidea"){const o=readForm(document.getElementById("newidea"));if(!o.title&&!o.desc)return;S.ideas.push(Object.assign({id:uid("i_"),set:ideaSet,ts:Date.now()},o));save();route();}
  if(d.top){const i=S.ideas.find(x=>x.id===d.top);i.top=!i.top;save();route();}
  if(d.delidea){if(confirm("Delete this idea?")){S.ideas=S.ideas.filter(x=>x.id!==d.delidea);save();route();}}
  if(d.editidea){const i=S.ideas.find(x=>x.id===d.editidea);const box=document.getElementById("edit-"+i.id);box.innerHTML=ideaForm(i)+`<p><button class="btn small" data-saveidea="${i.id}">Save</button></p>`;}
  if(d.saveidea){const i=S.ideas.find(x=>x.id===d.saveidea);Object.assign(i,readForm(document.getElementById("edit-"+i.id)));save();route();}
  if(b.id==="copyset")copy(ideaText(S.ideas.filter(i=>i.set===ideaSet)),b);
  if(b.id==="copytop")copy(ideaText(S.ideas.filter(i=>i.top)),b);
  if(d.copypitch){const k=d.copypitch;const F_={p55:P55,concept:PCON,investor:PINV}[k];copy(F_.map(f=>(S.pitch[k]||{})[f[0]]||"").filter(Boolean).join("\n\n"),b);}
  if(d.timer){const secs=+d.timer,disp=APP.querySelector(`[data-tdisp="${secs}"]`);clearInterval(timers[secs]);let l=secs;disp.textContent=fmtT(l);disp.style.color="";timers[secs]=setInterval(()=>{l--;disp.textContent=l>0?fmtT(l):"⏹ TIME";disp.style.color=l<=10?"#c0392b":"";if(l<=0)clearInterval(timers[secs]);},1000);}
  if(b.id==="iv_add"){const who=document.getElementById("iv_who").value.trim(),notes=document.getElementById("iv_notes").value.trim();if(!who&&!notes)return;S.canvas.interviews=S.canvas.interviews||[];S.canvas.interviews.push({who,notes,ai:!!document.getElementById("iv_ai").value,ts:Date.now()});save();route();}
  if(d.deliv!=null){S.canvas.interviews.splice(+d.deliv,1);save();route();}
  if(d.copycv)copy(canvasText(d.copycv),b);
  if(d.readdone!=null){const r=IN.readings[+d.readdone];S.readDone=S.readDone||{};if(S.readDone[r.title])delete S.readDone[r.title];else S.readDone[r.title]=Date.now();save();route();}});
document.getElementById("tabs").addEventListener("click",e=>{const a=e.target.closest("[data-focus]");if(a){e.preventDefault();const t=tasks().filter(x=>!isDone(x)&&x.due).sort((a,b)=>dueDate(a)-dueDate(b))[0];openFocus(t?t.day:"sun");}});
/* ---------- router ---------- */
function route(){const h=(location.hash||"#home").slice(1).split("/")[0];({home:pHome,days:pDays,ideas:pIdeas,pitch:pPitch,canvas:pCanvas,read:pRead}[h]||pHome)();}
window.addEventListener("hashchange",()=>{scrollTo(0,0);route();});
window.addEventListener("jw-sync-updated",()=>{S=load();if(!F.classList.contains("on")&&!APP.contains(document.activeElement)||document.activeElement===document.body)route();});
setInterval(()=>{const n=load();if((n.updated||0)>(S.updated||0)){S=n;if(!(document.activeElement&&document.activeElement.matches("textarea,input")))route();}},5000);

/* ======================= AI COPILOT ======================= */
const AI=document.getElementById("ai"),AIB=document.getElementById("aibtn");
const MODEL="claude-opus-5-5";
const TOOLS=[
 {name:"get_dashboard",description:"Read the current dashboard: all tasks (id, day, title, due, done, points), all ideas (id, set, title, trigger, top), notes, pitch drafts and canvases. Call this before changing anything you haven't seen.",input_schema:{type:"object",properties:{},additionalProperties:false}},
 {name:"add_task",description:"Add a custom task to the checklist.",input_schema:{type:"object",properties:{title:{type:"string"},day:{type:"string",enum:["sun","mon","tue","wed","thu"]},due:{type:"string",description:"Local time, format YYYY-MM-DDTHH:MM, optional"},link:{type:"string"},steps:{type:"array",items:{type:"string"}}},required:["title","day"],additionalProperties:false}},
 {name:"update_task",description:"Check off / un-check a task, move it to another day (day), edit a custom task's title/due, or set the task's note.",input_schema:{type:"object",properties:{id:{type:"string"},done:{type:"boolean"},day:{type:"string",enum:["sun","mon","tue","wed","thu"]},title:{type:"string"},due:{type:"string"},note:{type:"string"}},required:["id"],additionalProperties:false}},
 {name:"add_ideas",description:"Add one or more business ideas to the idea workspace. set 'I' = products/services (Opportunity Generation I), 'II' = business-model triggers (Opportunity Generation II). desc should be an engaging ~50-word description.",input_schema:{type:"object",properties:{ideas:{type:"array",items:{type:"object",properties:{set:{type:"string",enum:["I","II"]},title:{type:"string"},trigger:{type:"string"},need:{type:"string"},solution:{type:"string"},novel:{type:"string"},desc:{type:"string"}},required:["set","title","trigger","need","solution","novel","desc"],additionalProperties:false}}},required:["ideas"],additionalProperties:false}},
 {name:"update_idea",description:"Edit fields of an existing idea, or star/unstar it as a top-5 IdeaSpark pick.",input_schema:{type:"object",properties:{id:{type:"string"},title:{type:"string"},trigger:{type:"string"},need:{type:"string"},solution:{type:"string"},novel:{type:"string"},desc:{type:"string"},top:{type:"boolean"},set:{type:"string",enum:["I","II"]}},required:["id"],additionalProperties:false}},
 {name:"delete_idea",description:"Delete an idea by id (only when the user asks).",input_schema:{type:"object",properties:{id:{type:"string"}},required:["id"],additionalProperties:false}},
 {name:"set_pitch",description:"Write or replace fields of a pitch draft. which: p55 (fields customer, solution, fit, now), concept (name, finding, vp, diff, money, ue), investor (problem, solution, diff, bm, risk, evidence, next, ask, team).",input_schema:{type:"object",properties:{which:{type:"string",enum:["p55","concept","investor"]},fields:{type:"object",additionalProperties:{type:"string"}}},required:["which","fields"],additionalProperties:false}},
 {name:"set_canvas",description:"Write fields of a canvas. which: vpc (seg, jobs, pains, gains, products, relievers, creators, changed), bmc (segments, payer, vp, channels, rel, revenue, resources, activities, partners, costs), test (risks, hyp, exp, metric, thresh), guide (q).",input_schema:{type:"object",properties:{which:{type:"string",enum:["vpc","bmc","test","guide"]},fields:{type:"object",additionalProperties:{type:"string"}}},required:["which","fields"],additionalProperties:false}},
 {name:"set_day_note",description:"Write the notes box of a day (append=true adds to the end).",input_schema:{type:"object",properties:{day:{type:"string",enum:["sun","mon","tue","wed","thu"]},text:{type:"string"},append:{type:"boolean"}},required:["day","text"],additionalProperties:false}}];
function snapshot(){return {now:new Date().toString(),tasks:tasks().map(t=>({id:t.id,day:t.day,title:t.title,due:t.due||null,points:t.pts||0,kind:t.kind,done:isDone(t),note:S.notes[t.id]||""})),ideas:S.ideas.map(i=>({id:i.id,set:i.set,title:i.title,trigger:i.trigger,need:i.need,solution:i.solution,novel:i.novel,desc:i.desc,words:wc(i.desc),top:!!i.top})),dayNotes:S.dayNotes,pitch:S.pitch,canvas:{vpc:S.canvas.vpc,bmc:S.canvas.bmc,test:S.canvas.test,ue:S.canvas.ue,interviews:(S.canvas.interviews||[]).map(x=>({who:x.who,ai:x.ai,notes:x.notes}))}};}
function runTool(name,inp){try{
  if(name==="get_dashboard")return JSON.stringify(snapshot());
  if(name==="add_task"){const t={id:uid("c_"),custom:true,kind:"prep",day:inp.day,title:String(inp.title),due:inp.due||null,link:inp.link||null,steps:inp.steps||[]};S.custom.push(t);save();return "added task "+t.id;}
  if(name==="update_task"){const t=tasks().find(x=>x.id===inp.id);if(!t)return "error: no task "+inp.id;if(inp.done!=null)toggle(t.id,inp.done);if(inp.day)moveTask(t.id,inp.day);if(inp.note!=null){S.notes[t.id]=inp.note;}if(t.custom){if(inp.title)t.title=inp.title;if(inp.due)t.due=inp.due;}save();return "updated "+t.id;}
  if(name==="add_ideas"){const ids=[];(inp.ideas||[]).forEach(i=>{const o={id:uid("i_"),ts:Date.now(),set:i.set==="II"?"II":"I",title:i.title,trigger:i.trigger,need:i.need,solution:i.solution,novel:i.novel,desc:i.desc};S.ideas.push(o);ids.push(o.id);});save();return "added "+ids.length+" ideas: "+ids.join(", ");}
  if(name==="update_idea"){const i=S.ideas.find(x=>x.id===inp.id);if(!i)return "error: no idea "+inp.id;["title","trigger","need","solution","novel","desc","top","set"].forEach(k=>{if(inp[k]!=null)i[k]=inp[k];});save();return "updated "+i.id;}
  if(name==="delete_idea"){const n=S.ideas.length;S.ideas=S.ideas.filter(x=>x.id!==inp.id);save();return n===S.ideas.length?"error: not found":"deleted";}
  if(name==="set_pitch"){S.pitch[inp.which]=Object.assign(S.pitch[inp.which]||{},inp.fields||{});save();return "pitch updated";}
  if(name==="set_canvas"){S.canvas[inp.which]=Object.assign(S.canvas[inp.which]||{},inp.fields||{});save();return "canvas updated";}
  if(name==="set_day_note"){S.dayNotes[inp.day]=inp.append?((S.dayNotes[inp.day]||"")+"\n"+inp.text):inp.text;save();return "note saved";}
  return "error: unknown tool";}catch(e){return "error: "+e.message;}}
const SYSTEM=`You are the AI copilot inside Joseph's OIDD 6140 "Innovation through identifying new business models" dashboard (Wharton WEMBA block week Nov 30–Dec 3 2026, Prof. Serguei Netessine). Joseph has ADHD: be brief, concrete, encouraging; use short bullets; give one clear next action.
Course flow: Day 1 idea generation → Opportunity Generation I (10+ ideas, 5+ product/service triggers, title + 50-word description with need/solution/novel element; due Tue 9 AM) → Day 2 Opportunity Generation II (10+ ideas with business-model triggers: what/when/who/why, payer, timing, incentives; due Tue noon) → IdeaSpark submit best 5 (noon) and rate 100 (1:25 PM) → one-slide 55-second pitch (PDF 16:9 by 2:25 PM) → vote, pairs → customer discovery interviews (due Wed 9 AM; real interviews separate from AI personas) → Value Proposition Canvas (Wed 10:30) → Business Model Canvas + unit economics (Wed noon) → 120-s concept pitch (Wed 1:25 PM) → teams of 3–4 → risk ranking + Test Card (Thu 9 AM) → 4-min investor pitch centered on one experiment (Thu 1:25 PM). Deadlines are strict: 1 minute late = 0. AI use is fully allowed by the syllabus.
Good ideas: testable within days with reachable customers, little capital, no novel technology. Use idea triggers (WWCD, internalization, translation, symmetry, trends; business-model what/when/who/why). For variety: different personas and constraints per batch, avoid generic "AI assistant for X".
You can read and change the dashboard with tools. When asked to generate ideas, add them with add_ideas (each with trigger, need, solution, novel element, ~50-word desc) unless the user only wants to see them. Confirm briefly what you changed. Don't invent facts or statistics; mark assumptions.`;
function aiKey(){try{return localStorage.getItem(AIKEY)||"";}catch(e){return "";}}
function renderAI(){const k=aiKey();
  AI.innerHTML=`<div class="hd"><b style="flex:1">🤖 AI Copilot</b><button class="btn small ghost" style="background:transparent;color:#fff;border-color:#fff" id="aiset">⚙️</button><button class="btn small ghost" style="background:transparent;color:#fff;border-color:#fff" id="aiclose">✕</button></div>
  ${!k||AI.dataset.settings?`<div class="log"><p><b>Connect Claude</b> (one time per device)</p><p class="sub" style="font-size:14px">Paste an Anthropic API key (console.anthropic.com → API keys). It is stored <b>only in this browser</b> and sent only to api.anthropic.com, never to your sync file. Model: Claude Opus 5.5. Each message costs a few cents.</p><input type="password" id="aikeyin" placeholder="sk-ant-..." value="${esc(k)}"><p><button class="btn" id="aikeysave">Save key</button> ${k?`<button class="btn ghost" id="aikeydel">Remove key</button>`:""}</p><p><button class="btn small ghost" id="aiclear">🧹 Clear chat history</button></p></div>`:
  `<div class="log" id="ailog">${chatHTML()}</div><div class="quick">${["What should I do right now?","Generate 5 Set I ideas with Symmetry and add them","Check my ideas against the requirements","Tighten my 55-second pitch","Write 8 interview questions for my idea"].map(q=>`<button data-q="${esc(q)}">${esc(q)}</button>`).join("")}</div><div class="in"><textarea id="aiin" placeholder="Ask, brainstorm, or tell me to change things…"></textarea><button class="btn" id="aisend">➤</button></div>`}`;
  const lg=document.getElementById("ailog");if(lg)lg.scrollTop=lg.scrollHeight;}
function chatHTML(){if(!S.chat.length)return `<div class="m a">Hi Joseph! I can see your checklist, ideas, pitches and canvases, and I can change them. Try a quick button below. 👇</div>`;
  return S.chat.map(m=>{if(m.role==="user"){if(typeof m.content==="string")return `<div class="m u">${esc(m.content)}</div>`;return m.content.filter(b=>b.type==="tool_result").map(b=>`<div class="m t">🔧 ${esc(String(b.content).slice(0,140))}</div>`).join("");}
    return (m.content||[]).filter(b=>b.type==="text"&&b.text.trim()).map(b=>`<div class="m a">${esc(b.text)}</div>`).join("");}).join("");}
let busy=false;
async function send(text){if(busy||!text.trim())return;busy=true;S.chat.push({role:"user",content:text});save();renderAI();const lg=document.getElementById("ailog");lg.insertAdjacentHTML("beforeend",`<div class="m a" id="aithink">💭 thinking…</div>`);lg.scrollTop=lg.scrollHeight;
  try{for(let i=0;i<8;i++){
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":aiKey(),"anthropic-version":"2026-10-21","anthropic-beta":"server-side-fallback-2026-07-01","anthropic-dangerous-direct-browser-access":"true"},
      body:JSON.stringify({model:MODEL,max_tokens:16000,system:SYSTEM,tools:TOOLS,fallbacks:"default",messages:trimmed()})});
    const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||("HTTP "+r.status));
    S.chat.push({role:"assistant",content:j.content});save();
    if(j.stop_reason==="refusal"){S.chat.push({role:"user",content:"(The request was declined by a safety filter. Please rephrase.)"});break;}
    if(j.stop_reason!=="tool_use")break;
    const results=j.content.filter(b=>b.type==="tool_use").map(b=>({type:"tool_result",tool_use_id:b.id,content:runTool(b.name,b.input||{})}));
    S.chat.push({role:"user",content:results});save();}
  }catch(e){S.chat.push({role:"assistant",content:[{type:"text",text:"⚠️ "+e.message}]});
}
  finally{busy=false;cleanChat();save();renderAI();if(!F.classList.contains("on"))route();}}
function cleanChat(){/* remove error-only assistant messages we created locally so the API transcript stays valid */S.chat=S.chat.filter(m=>!(m.role==="assistant"&&m.content.length===1&&m.content[0].type==="text"&&m.content[0].text.startsWith("⚠️")&&m!==S.chat[S.chat.length-1]));
  // merge consecutive user text messages (can happen after an error)
  const out=[];S.chat.forEach(m=>{const p=out[out.length-1];if(p&&p.role===m.role&&m.role==="user"&&typeof p.content==="string"&&typeof m.content==="string")p.content+="\n"+m.content;else out.push(m);});S.chat=out.slice(-60);
  while(S.chat.length&&!(S.chat[0].role==="user"&&typeof S.chat[0].content==="string"))S.chat.shift();}
function trimmed(){// send a valid transcript: drop local error markers, start at a plain user message
  let msgs=S.chat.filter(m=>!(m.role==="assistant"&&m.content.length===1&&m.content[0].type==="text"&&m.content[0].text.startsWith("⚠️")));
  const blocks=c=>typeof c==="string"?[{type:"text",text:c}]:c;
  const out=[];msgs.forEach(m=>{const p=out[out.length-1];if(p&&p.role===m.role){p.content=blocks(p.content).concat(blocks(m.content));}else out.push(Object.assign({},m));});
  while(out.length&&!(out[0].role==="user"&&typeof out[0].content==="string"))out.shift();return out;}
AIB.addEventListener("click",()=>{AI.classList.add("on");AIB.style.display="none";delete AI.dataset.settings;renderAI();});
AI.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.id==="aiclose"){AI.classList.remove("on");AIB.style.display="";}
  if(b.id==="aiset"){AI.dataset.settings=AI.dataset.settings?"":"1";if(!AI.dataset.settings)delete AI.dataset.settings;renderAI();}
  if(b.id==="aikeysave"){const v=document.getElementById("aikeyin").value.trim();try{localStorage.setItem(AIKEY,v);}catch(e){}delete AI.dataset.settings;renderAI();}
  if(b.id==="aikeydel"){try{localStorage.removeItem(AIKEY);}catch(e){}renderAI();}
  if(b.id==="aiclear"){if(confirm("Clear the chat history?")){S.chat=[];save();delete AI.dataset.settings;renderAI();}}
  if(b.id==="aisend"){const t=document.getElementById("aiin");send(t.value);t.value="";}
  if(b.dataset.q)send(b.dataset.q);});
AI.addEventListener("keydown",e=>{if(e.target.id==="aiin"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();send(e.target.value);e.target.value="";}});
route();
})();
