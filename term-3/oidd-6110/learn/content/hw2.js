(function(){const fmt=OM.fmt;
/* ---------- helpers ---------- */
function Phi(z){const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2);let p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
function invPhi(p){let lo=-8,hi=8;for(let i=0;i<80;i++){const m=(lo+hi)/2;if(Phi(m)<p)lo=m;else hi=m;}return (lo+hi)/2;}
function erl(r,m){let b=1;for(let k=1;k<=m;k++)b=r*b/(k+r*b);return b;}
function Tq(p,a,m,cva,cvp){const u=p/(a*m);return {u,t:(p/m)*(Math.pow(u,Math.sqrt(2*(m+1))-1)/(1-u))*((cva*cva+cvp*cvp)/2)};}

/* ---------- unlimited practice generators ---------- */
OM.gens.hw2_scrap=function(){const r=OM.rnd;const w1=r(1,2),p1=OM.pick([3,4,5,6]),w2=r(2,5),p2=OM.pick([10,12,15,20]),s=OM.pick([10,20,25,40]);const D=OM.pick([6,8,9,10,12]);
  const need=D/(1-s/100),u=need*p1/(w1*60)*100;
  return{q:`Step 1: ${w1} worker(s), ${p1} min/unit. Step 2: ${w2} workers, ${p2} min/unit; ${s}% of units are scrapped at step 2. The process must deliver ${D} good units/hr. Utilization of step 1 (%)?`,ans:u,unit:"%",tol:Math.max(0.3,u*0.01),
  steps:[`Step 2 must START ${D} ÷ (1 − ${s/100}) = ${fmt(need,3)} units/hr`,`Step 1 feeds step 2, so it also makes ${fmt(need,3)}/hr`,`Work per hour at step 1 = ${fmt(need,3)} × ${p1} = ${fmt(need*p1,2)} min`,`÷ (${w1} × 60) = <b>${fmt(u,1)}%</b>`]};};
OM.gens.hw2_rework=function(){const r=OM.rnd;const w=r(1,3),p=OM.pick([3,4,5,6,8]),rw=OM.pick([10,20,25,30,40,50]);const eff=p*(1+rw/100),cap=w*60/eff;
  return{q:`A step has ${w} worker(s) and takes ${p} min per pass. ${rw}% of units need exactly one extra pass (which always fixes them). Capacity of this step in finished units per hour?`,ans:cap,unit:"units/hr",tol:Math.max(0.05,cap*0.01),
  steps:[`Average passes per unit = 1 + ${rw/100} = ${1+rw/100}`,`Effective time = ${p} × ${1+rw/100} = ${fmt(eff,2)} min`,`Capacity = ${w} × 60 ÷ ${fmt(eff,2)} = <b>${fmt(cap,2)}/hr</b>`]};};
OM.gens.hw2_reduce=function(){const r=OM.rnd;const m=r(2,5),p=OM.pick([10,12,15,18,20,24]),u=OM.pick([0.75,0.8,0.85,0.9]);const a=Math.round(p/(u*m)*10)/10;const cva=OM.pick([0.4,0.5,0.6,0.8]);
  const A=Tq(p,a,m,cva,0),B=Tq(p,a,m+1,cva,0),red=(A.t-B.t)/A.t*100;
  return{q:`${m} servers, each takes exactly ${p} min. Customers arrive every ${a} min (CVa = ${cva}) and wait if all servers are busy. By what % does the average wait Tq fall if you add one more server?`,ans:red,unit:"%",tol:1.5,
  steps:[`Now: u = ${p}/(${a}×${m}) = ${fmt(A.u,3)}; Tq = ${fmt(A.t,3)} min`,`With ${m+1}: u = ${fmt(B.u,3)}; Tq = ${fmt(B.t,3)} min`,`Reduction = (${fmt(A.t,3)} − ${fmt(B.t,3)}) ÷ ${fmt(A.t,3)} = <b>${fmt(red,1)}%</b>`]};};
OM.gens.hw2_iq=function(){const a=OM.pick([4,5,6,8,10,12]),p=Math.round(a*OM.pick([0.4,0.5,0.6,0.7])*10)/10,sa=OM.pick([a/2,a,a*0.75]),sp=OM.pick([p/2,p,p*1.5]);const cva=sa/a,cvp=sp/p,R=Tq(p,a,1,cva,cvp),iq=R.t/a;
  return{q:`One server. Arrivals every ${a} min on average (st. dev. ${fmt(sa,2)}). Service takes ${p} min on average (st. dev. ${fmt(sp,2)}). Customers wait. Average number of people waiting in line?`,ans:iq,unit:"people",tol:Math.max(0.01,iq*0.02),
  steps:[`CVa = ${fmt(sa,2)}/${a} = ${fmt(cva,3)}; CVp = ${fmt(sp,2)}/${p} = ${fmt(cvp,3)}`,`u = ${p}/${a} = ${fmt(R.u,3)}`,`Tq = ${p} × ${fmt(R.u,3)}/(1−${fmt(R.u,3)}) × (${fmt(cva*cva,3)} + ${fmt(cvp*cvp,3)})/2 = ${fmt(R.t,3)} min`,`Iq = Tq ÷ a = <b>${fmt(iq,3)}</b>`]};};
OM.gens.hw2_loss=function(){const m=OM.rnd(1,4),a=OM.pick([2,3,4,5,6,10]),p=a*OM.pick([0.5,1,1.5,2,3]);const r=p/a,P=erl(r,m),arr=60/a,ask=OM.pick(["lost","served","util"]);
  const d=`${m} server(s), each service takes ${p} min. Customers arrive every ${a} min on average and leave if all servers are busy.`;const base=[`r = p/a = ${p}/${a} = ${fmt(r,2)}`,`P(all ${m} busy) = ${fmt(P,4)} (Erlang table / formula)`,`Arrivals = 60/${a} = ${fmt(arr,2)}/hr`];
  if(ask==="lost")return{q:d+" Customers lost per hour?",ans:arr*P,unit:"customers/hr",tol:Math.max(0.05,arr*P*0.02),steps:base.concat([`Lost = ${fmt(arr,2)} × ${fmt(P,4)} = <b>${fmt(arr*P,2)}/hr</b>`])};
  if(ask==="served")return{q:d+" Customers served per hour?",ans:arr*(1-P),unit:"customers/hr",tol:Math.max(0.05,arr*0.02),steps:base.concat([`Served = ${fmt(arr,2)} × (1 − ${fmt(P,4)}) = <b>${fmt(arr*(1-P),2)}/hr</b>`])};
  const u=arr*(1-P)*p/(m*60)*100;return{q:d+" Utilization of the servers (%)?",ans:u,unit:"%",tol:Math.max(0.3,u*0.02),steps:base.concat([`Served = ${fmt(arr*(1-P),3)}/hr`,`Utilization = served × p ÷ (m × 60) = ${fmt(arr*(1-P),3)} × ${p} ÷ ${m*60} = <b>${fmt(u,1)}%</b>`])};};
OM.gens.hw2_cap=function(){const mu=OM.pick([10,20,50,100,250]),h=OM.pick([0.5,1,1.5,2,3]),sd=Math.round(h/OM.pick([1.5,2,2.25,2.5,2.75])*1000)/1000;const z=h/sd,pd=2*(1-Phi(z)),ask=OM.pick(["cp","make"]);
  const d=`Output is normal with mean ${mu} and σ = ${sd}. Specs: ${mu-h} to ${mu+h}.`;
  if(ask==="cp")return{q:d+" Process capability index (Cp)?",ans:2*h/(6*sd),unit:"",tol:0.01,steps:[`Cp = (USL − LSL) ÷ 6σ = ${2*h} ÷ (6 × ${sd}) = <b>${fmt(2*h/(6*sd),3)}</b>`]};
  const N=OM.pick([100,200,500,1000]);return{q:d+` How many units must be made to ship ${N} conforming units on average? (no rework)`,ans:N/(1-pd),unit:"units",tol:Math.max(0.05,N/(1-pd)*0.0015),steps:[`z = ${h}/${sd} = ${fmt(z,3)}`,`P(defect) = 2 × (1 − Φ(${fmt(z,3)})) = ${fmt(pd,5)}`,`${N} ÷ (1 − ${fmt(pd,5)}) = <b>${fmt(N/(1-pd),2)}</b>`]};};
OM.gens.hw2_sigma=function(){const mu=OM.pick([10,30,60,100]),h=OM.pick([0.5,1,2,4]),per=OM.pick([[46,10000],[124,10000],[455,10000],[2,1000],[12,1000],[100,100000]]);const tot=per[0]/per[1],one=tot/2,z=invPhi(1-one),s=h/z;
  return{q:`Mean ${mu} (centered), specs ${mu-h} to ${mu+h}. Goal: ${per[0]} defects per ${per[1].toLocaleString()} units. Required standard deviation?`,ans:s,unit:"",tol:Math.max(0.002,s*0.015),
  steps:[`Total defect probability = ${per[0]}/${per[1]} = ${fmt(tot,5)}`,`Two tails → each tail = ${fmt(one,6)}`,`z = NORM.S.INV(1 − ${fmt(one,6)}) = ${fmt(z,3)}`,`σ = (USL − mean) ÷ z = ${h} ÷ ${fmt(z,3)} = <b>${fmt(s,4)}</b>`]};};

/* ---------- the page ---------- */
const CSS='<style>#app .formula .eq{overflow-wrap:anywhere}#app .wex{overflow-wrap:anywhere}</style>';
const S=(n,h)=>`<h3><span class="stepnum">${n}</span>${h}</h3>`;
OM.hw.hw2={title:"🧩 Homework 2 Prep: learn it step by step",
intro:CSS+`<div class="count"><div class="c urgent"><span class="sub" style="font-size:13px">HW2 due</span><b>Sat, Dec 5</b><span style="font-size:12.5px">= second half of last year's final · Q22–Q35 · 1 pt each · no partial credit</span></div><div class="c"><span class="sub" style="font-size:13px">Weight</span><b>6%</b><span style="font-size:12.5px">of the course grade</span></div></div>
<div class="callout prof"><b>🎓 Ground rules (syllabus)</b>No AI on the homework itself, so this page <b>does not solve HW2</b>. It teaches every skill HW2 uses, from zero, one small lesson at a time. Each lesson explains the idea and why it works, walks through an example slowly, then asks you questions. They're graded instantly, with 💡 hints and 👣 step-by-step solutions. All numbers here are different from the HW.</div>
<div class="callout key"><b>How to use this page (about 2 hours total)</b>
<b>①</b> Read a lesson's explanation, top to bottom. <b>②</b> Do the <b>🧭 Guided walk-through</b>: one problem split into small steps, one question per step. <b>③</b> Do <b>✅ Check yourself</b> without opening the steps. <b>④</b> Missed one? Open 👣 Step-by-step, then press 🎲 New numbers until you get 3 right in a row. <b>⑤</b> Next lesson. Missed questions are collected in 🎯 Weak Spots.</div>
<h2>The map: which lesson each HW2 question needs</h2>
<div style="overflow-x:auto"><table class="t hwmap"><tr><th>HW2</th><th>Case</th><th>What the question is really about</th><th>Lesson</th></tr>
<tr><td>Q22–23</td><td>Magnificent Medals</td><td>A 3-step process where some units are <b>thrown away</b> (scrap) and some get a <b>second pass</b> (rework): utilization and how many units you can make</td><td>0, 1, 2</td></tr>
<tr><td>Q24–26</td><td>Bear Gear Bike Bar</td><td>Several identical stands; riders <b>wait</b> in line: how busy the stands are, how long riders wait, what one more stand does</td><td>3, 4</td></tr>
<tr><td>Q27</td><td>Benjamin Franklin</td><td>One actor; travelers <b>wait</b>: how many people stand in line</td><td>3</td></tr>
<tr><td>Q28</td><td>Benjamin Franklin</td><td>Same actor, but travelers <b>leave</b> if he's busy: how many get greeted</td><td>5</td></tr>
<tr><td>Q29–31</td><td>Florence Fast Prints</td><td>Two printers; tourists <b>walk away</b> if both are busy: lost customers, utilization, how many printers</td><td>5</td></tr>
<tr><td>Q32–34</td><td>Cork Artisans</td><td>Cork sizes vary; customer has min/max sizes: capability score, how many to make, the σ needed</td><td>6, 7</td></tr>
<tr><td>Q35</td><td>BestStuff</td><td>Does changing the spec limits really make quality better?</td><td>8</td></tr></table></div>
<div class="callout trap"><b>⚠️ The single most important reading skill for HW2</b>Before any math, find the sentence that says what customers do when every server is busy.<br>
• "willing to <b>queue</b>", "<b>wait</b> patiently in line" → a <b>waiting line</b> → Lessons 3–4 (waiting-time formula).<br>
• "<b>walks away</b>", "not willing to wait", "<b>skip</b> it" → a <b>loss system</b> → Lesson 5 (Erlang table).<br>
The same numbers give completely different answers depending on this one sentence.</div>`,
sets:[
/* ===== LESSON 0 ===== */
{title:"Lesson 0 · Warm-up: capacity, utilization and units (5 minutes)",intro:`
<div class="lsec">${S(1,"Why start here?")}
<p>Every HW2 calculation reuses three basic ideas from the first half of the course. If these feel shaky, everything later feels hard, so let's make them automatic.</p></div>
<div class="lsec">${S(2,"Capacity: how much a step CAN do")}
<p>One worker who needs <b>10 minutes</b> per unit finishes <b>6 units per hour</b> (60 ÷ 10). Three such workers side by side finish 3 × 6 = <b>18 per hour</b>.</p>
<div class="formula"><div class="eq">capacity (units/hr) = number of workers × 60 ÷ minutes per unit</div><div class="why">💡 "Minutes per unit" is a time. "Units per hour" is a rate. They are upside-down versions of each other, and 60 converts minutes into hours.</div></div></div>
<div class="lsec">${S(3,"Utilization: how busy a step IS")}
<p>Utilization is the share of time the workers are actually working. The easiest way to compute it is with <b>minutes of work</b>:</p>
<div class="formula"><div class="eq">utilization = (minutes of work arriving per hour) ÷ (workers × 60 minutes available)</div><div class="why">💡 If 10 units arrive per hour and each takes 10 minutes, that's 100 minutes of work. Three workers have 180 minutes available → 100/180 = 55.6% busy.</div></div>
<div class="callout analogy"><b>🍕 Analogy</b>A pizza oven that could bake 20 pizzas an hour but only gets 15 orders is 75% utilized. It spends a quarter of its time empty.</div></div>
<div class="lsec">${S(4,"When the work is more than the capacity")}
<p>If the demand needs <i>more</i> minutes than the workers have, the number goes above 100%. That's called <b>implied utilization</b>. It doesn't mean workers magically work 133% of the time; it means <b>they can't keep up</b>, and the real output is stuck at capacity.</p></div>`,
qs:[
{id:"h2z1",q:"A station has 3 workers; each needs 10 minutes per unit. Capacity in units per hour?",ans:18,unit:"units/hr",hint:"One worker: 60 ÷ 10 per hour. Then times 3.",steps:["One worker: 60 ÷ 10 = 6 units/hr","Three workers: 3 × 6 = <b>18 units/hr</b>"]},
{id:"h2z2",q:"Same station. 12 units arrive per hour. How many minutes of work arrive per hour?",ans:120,unit:"min",steps:["12 units × 10 min each = <b>120 minutes</b> of work"]},
{id:"h2z3",q:"Same station. Utilization (%)?",ans:66.67,unit:"%",tol:0.3,hint:"Minutes of work ÷ minutes available (3 workers × 60).",steps:["Available = 3 × 60 = 180 minutes","120 ÷ 180 = <b>66.7%</b>","Check another way: demand 12 ÷ capacity 18 = 66.7% ✔"]},
{id:"h2z4",q:"Same station, but now 24 units arrive per hour. Implied utilization (%)?",ans:133.33,unit:"%",tol:0.5,steps:["24 × 10 = 240 minutes of work","240 ÷ 180 = <b>133%</b>, more than the station can do"],why:"Above 100% tells you the station is overloaded. It will produce only its capacity (18/hr), and a backlog grows."},
{id:"h2z5",q:"A rate of 0.25 units per minute equals how many units per hour?",ans:15,unit:"units/hr",steps:["0.25 × 60 = <b>15 per hour</b>"]}
]},

/* ===== LESSON 1 ===== */
{title:"Lesson 1 · Scrap: start more than you want to finish",intro:`
<div class="lsec">${S(1,"The situation")}
<p>Some processes make mistakes that <b>can't be fixed</b>: a deep engraving goes wrong, a cake falls, a glass cracks. The unit is <b>scrapped</b> (thrown away). This matters for operations because the work already put into that unit is wasted, so you must <b>start extra units</b> to end up with the number of good ones the customer wants.</p>
<div class="callout analogy"><b>🍪 Analogy</b>You need 8 good cookies, and 1 in 5 cookies burns (20% scrap). If you bake 8, you end up with about 6.4. You must bake 8 ÷ 0.8 = <b>10</b>: 10 × 0.8 = 8 good ones.</div></div>
<div class="lsec">${S(2,"The rule (and why it's DIVIDE)")}
<div class="formula"><div class="eq">units that must ENTER a scrap step = good units needed OUT ÷ (1 − scrap rate)</div><div class="why">💡 Only (1 − scrap) of what goes in comes out. So "in × 0.8 = out" → "in = out ÷ 0.8". Multiplying by 1.2 instead gives 9.6, which is too few: 9.6 × 0.8 = 7.68, not 8.</div></div></div>
<div class="lsec">${S(3,"Who does the extra work? Work BACKWARD from the customer")}
<p>Picture the line: step A → step B (scrap happens here) → step C.</p>
<ul><li><b>Step C</b> (after the scrap) only sees the survivors. It handles exactly what the customer wants.</li>
<li><b>Step B</b> must <i>start</i> the extra units, because it is where they get ruined.</li>
<li><b>Step A</b> (before the scrap) made those doomed units too, so it also handles the bigger number.</li></ul>
<p>So you always start at the <b>end</b> (what the customer needs) and walk <b>backward</b>, enlarging the number each time you pass a scrap step.</p></div>
<div class="lsec">${S(4,"The full method for utilization")}
<div class="wex"><b>Step 1.</b> Write down D = good units needed per hour at the end.<br>
<b>Step 2.</b> Walk backward through the steps. Each time you cross a scrap step, divide by (1 − scrap). Write the number of units each step handles.<br>
<b>Step 3.</b> For each step: minutes of work per hour = units it handles × minutes per unit.<br>
<b>Step 4.</b> Utilization = minutes of work ÷ (workers × 60).</div></div>
<div class="lsec">${S(5,"Worked example, slowly: Trophy Co.")}
<div class="wex"><div class="setup">CUT: 1 worker, 5 min → CARVE: 3 workers, 12 min, <b>10% scrapped</b> → POLISH. The customer needs <b>9 good trophies per hour</b>.</div>
<b>Step 1.</b> D = 9 per hour.<br>
<b>Step 2.</b> POLISH is after the scrap → it handles 9. CARVE scraps 10%, so it must start 9 ÷ 0.9 = <b>10</b>. CUT is before CARVE → it also makes <b>10</b> (not 9!).<br>
<b>Step 3.</b> CUT: 10 × 5 = 50 minutes of work per hour. CARVE: 10 × 12 = 120 minutes.<br>
<b>Step 4.</b> CUT: 50 ÷ (1 × 60) = <b>83.3%</b>. CARVE: 120 ÷ (3 × 60) = <b>66.7%</b>.</div></div>
<div class="callout trap"><b>⚠️ The 3 classic mistakes</b>① Using the finished number (9) for steps before the scrap. ② Multiplying by (1 + scrap) instead of dividing by (1 − scrap). ③ Forgetting how many workers the step has.</div>
<h3>🧭 Guided walk-through: Corner Bakery</h3>
<div class="wex setup">MIX: 1 baker, 4 min per cake → SHAPE: 2 bakers, 10 min per cake, <b>20% of cakes collapse and are thrown away</b> → DECORATE. The shop needs <b>10 good cakes per hour</b>. Answer the steps below in order.</div>`,
qs:[
{id:"h2a_g1",q:"Walk-through step 1: DECORATE comes after the scrap. How many cakes per hour does it handle?",ans:10,unit:"cakes/hr",steps:["After the scrap step, only good cakes arrive → exactly what the customer needs: <b>10</b>"]},
{id:"h2a_g2",q:"Walk-through step 2: how many cakes must SHAPE start per hour?",ans:12.5,unit:"cakes/hr",hint:"20% collapse → 80% survive. Divide.",steps:["10 ÷ (1 − 0.20) = 10 ÷ 0.8 = <b>12.5</b>","Check: 12.5 × 0.8 = 10 ✔"]},
{id:"h2a_g3",q:"Walk-through step 3: how many cakes must MIX make per hour?",ans:12.5,unit:"cakes/hr",steps:["MIX feeds SHAPE, including the cakes that later collapse → <b>12.5</b>"],why:"Steps before the scrap carry the extra load."},
{id:"h2a_g4",q:"Walk-through step 4: minutes of work per hour at MIX?",ans:50,unit:"min",steps:["12.5 × 4 = <b>50 minutes</b>"]},
{id:"h2a_g5",q:"Walk-through step 5: utilization of MIX (%)?",ans:83.33,unit:"%",tol:0.3,steps:["50 ÷ (1 baker × 60) = <b>83.3%</b>"]},
{id:"h2a_g6",q:"Walk-through step 6: utilization (implied) of SHAPE (%)?",ans:104.17,unit:"%",tol:0.4,steps:["SHAPE works on 12.5 cakes × 10 min = 125 minutes per hour","Available = 2 × 60 = 120","125 ÷ 120 = <b>104.2%</b>, so SHAPE can't quite keep up with this demand"]},
{id:"h2a1",q:"✅ Check: a step scraps 25% of what it works on. To finish 30 good units per hour, how many must enter it?",ans:40,unit:"units/hr",steps:["30 ÷ 0.75 = <b>40</b>"]},
{id:"h2a2",q:"✅ Check: PRINT (2 workers, 6 min) feeds PAINT, which scraps 25%. You need 12 good signs/hr. Utilization of PRINT (%)?",ans:80,unit:"%",hint:"First find how many PRINT must make.",steps:["PAINT must start 12 ÷ 0.75 = 16 → PRINT makes 16","16 × 6 = 96 minutes ÷ 120 = <b>80%</b>"]},
{id:"h2a5",q:"✅ Check: scrap at step 2 adds work at…",opts:["Only step 2","Step 2 and every step BEFORE it","Step 2 and every step AFTER it","Every step equally"],a:1,why:"Scrapped units never reach later steps. Earlier steps made them, so they carry the extra work."}
],gens:[["hw2_scrap","Utilization with scrap"]]},

/* ===== LESSON 2 ===== */
{title:"Lesson 2 · Rework, and how many good units the process can make",intro:`
<div class="lsec">${S(1,"Rework is different from scrap")}
<p>Some mistakes <b>can be fixed</b>: a light engraving is redone, a form is re-entered. The unit is <b>not lost</b>. It just goes through the same step <b>again</b>, using more of that step's time.</p>
<div class="callout analogy"><b>🧾 Analogy</b>A cashier rings up 10 customers; 3 of them need their receipt redone, which takes the same time again. The cashier did 13 "rings" for 10 customers: on average 1.3 rings per customer.</div>
<div class="formula"><div class="eq">effective minutes per unit = p × (1 + rework rate)</div><div class="why">💡 30% need one more pass → on average 1.3 passes → 4 min × 1.3 = 5.2 min per unit. (The problem says the second pass always works, so there's never a third.)</div></div></div>
<div class="lsec">${S(2,"Capacity of a rework step")}
<p>Use the effective time in the usual capacity formula: <b>workers × 60 ÷ effective minutes</b>. Every unit still comes out good, so this is already in good units.</p></div>
<div class="lsec">${S(3,"How many GOOD units can the whole process make?")}
<p>The process can only go as fast as its slowest step (the <b>bottleneck</b>). With scrap, there's a catch: a step before a scrap step might make 20 units per hour, but only 80% of them become good products. To compare steps fairly, convert every step's capacity into the <b>same currency: good finished units per hour</b>.</p>
<div class="wex"><b>Step 1.</b> Raw capacity of each step = workers × 60 ÷ minutes (use the effective minutes for a rework step).<br>
<b>Step 2.</b> Multiply each step's raw capacity by the survival rate (1 − scrap) of the scrap step(s) <b>at or after it</b>. Its units still have to survive those.<br>
<b>Step 3.</b> The smallest number is the bottleneck = the process capacity in good units per hour.<br>
<b>Step 4.</b> Over T hours: capacity × T. (HW2 says to ignore the time to produce the first units.)</div></div>
<div class="lsec">${S(4,"Worked example, slowly: Trophy Co.")}
<div class="wex"><div class="setup">CUT: 1 worker, 5 min → CARVE: 3 workers, 12 min, 10% scrapped → POLISH: 2 workers, 6 min, 25% need one more pass.</div>
<b>Step 1.</b> CUT 1 × 60 ÷ 5 = 12/hr · CARVE 3 × 60 ÷ 12 = 15/hr · POLISH effective time 6 × 1.25 = 7.5 min → 2 × 60 ÷ 7.5 = 16/hr<br>
<b>Step 2.</b> CUT's units must survive CARVE: 12 × 0.9 = <b>10.8</b> · CARVE's output is after its own scrap: 15 × 0.9 = <b>13.5</b> · POLISH is after the scrap: <b>16</b><br>
<b>Step 3.</b> Smallest = <b>10.8 good trophies/hr</b> → CUT is the bottleneck.<br>
<b>Step 4.</b> In 8 hours: 10.8 × 8 = <b>86.4 trophies</b>.</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① Treating rework like scrap (dividing the output). Rework costs time, not units. ② Comparing raw capacities. A step before the scrap looks bigger than it really is. ③ Forgetting a step's worker count.</div>
<h3>🧭 Guided walk-through: Corner Bakery, continued</h3>
<div class="wex setup">MIX: 1 baker, 4 min → SHAPE: 2 bakers, 10 min, 20% scrapped → DECORATE: 2 bakers, 8 min per pass, <b>25% need one more pass</b> (always fixed). How many good cakes in a 10-hour day?</div>`,
qs:[
{id:"h2b_g1",q:"Walk-through step 1: effective minutes per cake at DECORATE?",ans:10,unit:"min",steps:["8 × (1 + 0.25) = <b>10 minutes</b>"]},
{id:"h2b_g2",q:"Walk-through step 2: capacity of DECORATE in good cakes/hr?",ans:12,unit:"cakes/hr",steps:["2 × 60 ÷ 10 = <b>12</b> (after the scrap, so already good cakes)"]},
{id:"h2b_g3",q:"Walk-through step 3: capacity of MIX in GOOD cakes/hr?",ans:12,unit:"cakes/hr",hint:"Raw capacity × survival at SHAPE.",steps:["Raw: 1 × 60 ÷ 4 = 15/hr","Only 80% survive SHAPE: 15 × 0.8 = <b>12</b>"]},
{id:"h2b_g4",q:"Walk-through step 4: capacity of SHAPE in GOOD cakes/hr?",ans:9.6,unit:"cakes/hr",steps:["Raw: 2 × 60 ÷ 10 = 12/hr","× 0.8 = <b>9.6</b> good/hr"]},
{id:"h2b_g5",q:"Walk-through step 5: which step is the bottleneck?",opts:["MIX","SHAPE","DECORATE","MIX and DECORATE tie"],a:1,why:"Good capacities: MIX 12, SHAPE 9.6, DECORATE 12. The smallest is SHAPE."},
{id:"h2b_g6",q:"Walk-through step 6: good cakes in a 10-hour day?",ans:96,unit:"cakes",steps:["9.6 × 10 = <b>96</b>"]},
{id:"h2b1",q:"✅ Check: 1 worker, 3 min per pass, 50% need one more pass. Capacity in finished units/hr?",ans:13.33,unit:"units/hr",tol:0.05,steps:["Effective time 3 × 1.5 = 4.5 min","60 ÷ 4.5 = <b>13.33</b>"]},
{id:"h2b4",q:"✅ Check: PRINT 2 workers × 6 min → PAINT 3 workers × 15 min, 25% scrapped → CHECK 13.33 good/hr. Maximum good signs in 8 hours?",ans:72,unit:"signs",steps:["PRINT 20 × 0.75 = 15; PAINT 12 × 0.75 = 9; CHECK 13.33","Bottleneck 9/hr × 8 = <b>72</b>"]},
{id:"h2b5",q:"✅ Check: rework (one extra pass, always fixed) does what?",opts:["Reduces the number of units that come out","Increases time per unit at that step but loses no units","Has no effect on capacity","Only matters for steps after it"],a:1}
],gens:[["hw2_rework","Capacity with rework"],["multi_yield","Units to start with several yields"]]},

/* ===== LESSON 3 ===== */
{title:"Lesson 3 · Waiting lines: why people wait, and how long",intro:`
<div class="lsec">${S(1,"The surprising fact")}
<p>Imagine a coffee cart that can serve 12 customers an hour and gets 10 an hour on average. You might think nobody waits, since there's spare capacity. But people <b>do</b> wait, because arrivals are <b>random</b>: sometimes 3 people show up in one minute, then nobody for 10 minutes. The server can't "save up" idle time for later. That randomness (<b>variability</b>) plus how <b>busy</b> the server is (<b>utilization</b>) create the line.</p>
<div class="callout analogy"><b>🚗 Analogy</b>A highway at 50% of its capacity flows freely. At 95% it jams, even though it's technically "below capacity". Waiting explodes as utilization approaches 100%.</div></div>
<div class="lsec">${S(2,"Collect five numbers from the story")}
<div style="overflow-x:auto"><table class="t" style="max-width:680px"><tr><th>Symbol</th><th>What it is</th><th>How to read it from the text</th></tr>
<tr><td><b>a</b></td><td>average time between arrivals</td><td>"riders arrive every 4.5 minutes" → a = 4.5. If given a rate like "12 per hour", a = 60/12 = 5 min.</td></tr>
<tr><td><b>CV<sub>a</sub></b></td><td>how random arrivals are</td><td>standard deviation ÷ a. "every 5 min, st. dev. 5" → CV<sub>a</sub> = 1.</td></tr>
<tr><td><b>p</b></td><td>service time</td><td>"takes 18 minutes" → p = 18</td></tr>
<tr><td><b>CV<sub>p</sub></b></td><td>how random service is</td><td>st. dev. ÷ p. "<b>exactly</b> 18 minutes" → CV<sub>p</sub> = 0.</td></tr>
<tr><td><b>m</b></td><td>number of servers working in parallel</td><td>"five stands" → m = 5</td></tr></table></div>
<div class="callout why"><b>💡 Why divide by the mean?</b>A standard deviation of 2 minutes is a lot if people come every 3 minutes, but tiny if they come every 60. CV measures randomness <i>relative</i> to the average, so it has no units.</div></div>
<div class="lsec">${S(3,"Utilization first")}
<div class="formula"><div class="eq">u = p ÷ (a × m)</div><div class="why">💡 Same idea as Lesson 0: work arriving (p per customer, one customer every a minutes) divided by the servers available. It must be below 1 (100%), or the line grows forever.</div></div></div>
<div class="lsec">${S(4,"The waiting-time formula, piece by piece")}
<div class="formula"><div class="eq">T<sub>q</sub> = (p ÷ m) × [ u<sup>√(2(m+1)) − 1</sup> ÷ (1 − u) ] × [ (CV<sub>a</sub>² + CV<sub>p</sub>²) ÷ 2 ]</div></div>
<div style="overflow-x:auto"><table class="t" style="max-width:680px"><tr><th>Piece</th><th>What it means</th></tr>
<tr><td>p ÷ m</td><td>The time scale: longer services mean longer waits; more servers spread it out.</td></tr>
<tr><td>u<sup>…</sup> ÷ (1 − u)</td><td>The busyness factor. Small at 50%, enormous near 100% (1 − u is close to 0).</td></tr>
<tr><td>(CV<sub>a</sub>² + CV<sub>p</sub>²) ÷ 2</td><td>The randomness factor. If everything were perfectly regular (both CVs 0), nobody would wait.</td></tr></table></div>
<p><b>One server (m = 1):</b> the exponent is √(2×2) − 1 = 1, so the formula simplifies to <b>T<sub>q</sub> = p × u/(1 − u) × (CV<sub>a</sub>² + CV<sub>p</sub>²)/2</b>.</p>
<p><b>People in line:</b> by Little's Law, <b>I<sub>q</sub> = T<sub>q</sub> ÷ a</b>. (If someone arrives every a minutes and each waits T<sub>q</sub> minutes, on average T<sub>q</sub>/a people are in line at once.)</p></div>
<div class="lsec">${S(5,"Worked example, slowly: one barista")}
<div class="wex"><div class="setup">Orders arrive every 5 minutes on average (st. dev. 5). Making a drink takes 3 minutes on average (st. dev. 3). Customers wait.</div>
<b>Collect:</b> a = 5, CV<sub>a</sub> = 5/5 = 1, p = 3, CV<sub>p</sub> = 3/3 = 1, m = 1<br>
<b>Utilization:</b> u = 3 ÷ 5 = 0.6<br>
<b>Busyness factor:</b> 0.6 ÷ (1 − 0.6) = 1.5<br>
<b>Randomness factor:</b> (1² + 1²) ÷ 2 = 1<br>
<b>T<sub>q</sub></b> = 3 × 1.5 × 1 = <b>4.5 minutes</b> waiting before being served<br>
<b>I<sub>q</sub></b> = 4.5 ÷ 5 = <b>0.9 people</b> in line on average</div></div>
<div class="lsec">${S(6,"Worked example: several servers")}
<div class="wex"><div class="setup">Patients arrive every 4 min (st. dev. 3). 3 nurses, each takes <b>exactly</b> 8 minutes.</div>
a = 4, CV<sub>a</sub> = 0.75, p = 8, CV<sub>p</sub> = 0, m = 3 · u = 8 ÷ 12 = 0.667<br>
Exponent = √(2 × 4) − 1 = 2.828 − 1 = 1.828 · 0.667<sup>1.828</sup> = 0.477 (calculator: 0.6667 ^ 1.828) · ÷ (1 − 0.667) = 1.43<br>
Randomness = (0.75² + 0) ÷ 2 = 0.281 · Time scale = 8 ÷ 3 = 2.667<br>
T<sub>q</sub> = 2.667 × 1.43 × 0.281 = <b>1.07 min</b> · I<sub>q</sub> = 1.07 ÷ 4 = <b>0.27 patients</b></div>
<p class="sub">Calculator tip: the power key is ^ or x<sup>y</sup>. In Excel or Google Sheets: <code>=0.6667^1.828</code></p></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① Using the standard deviation instead of CV. ② Forgetting to square the CVs. ③ Using p instead of p/m. ④ Exponent √(2m) instead of √(2(m+1)). ⑤ I<sub>q</sub> = T<sub>q</sub>/p (wrong) instead of T<sub>q</sub>/a. ⑥ Answering total time T<sub>q</sub> + p when the question asks for the wait <i>before</i> service.</div>
<h3>🧭 Guided walk-through: Bike Repair Tent</h3>
<div class="wex setup">Cyclists arrive every <b>6 minutes</b> on average (st. dev. <b>3 minutes</b>). There are <b>4 repair stands</b>; each repair takes <b>exactly 20 minutes</b>. Cyclists wait in line if all stands are busy.</div>`,
qs:[
{id:"h2c_g1",q:"Walk-through step 1: CVa?",ans:0.5,unit:"",tol:0.005,steps:["3 ÷ 6 = <b>0.5</b>"]},
{id:"h2c_g2",q:"Walk-through step 2: CVp?",ans:0,unit:"",tol:0.001,steps:["'Exactly 20 minutes' → no variation → <b>0</b>"]},
{id:"h2c_g3",q:"Walk-through step 3: utilization of the stands (%)?",ans:83.33,unit:"%",tol:0.3,steps:["u = 20 ÷ (6 × 4) = 20 ÷ 24 = <b>83.3%</b>"]},
{id:"h2c_g4",q:"Walk-through step 4: the exponent √(2(m+1)) − 1? (3 decimals)",ans:2.162,unit:"",tol:0.005,steps:["m = 4 → √(2 × 5) − 1 = √10 − 1 = 3.162 − 1 = <b>2.162</b>"]},
{id:"h2c_g5",q:"Walk-through step 5: the busyness factor u^2.162 ÷ (1 − u)?",ans:4.045,unit:"",tol:0.06,steps:["0.8333 ^ 2.162 = 0.674","÷ (1 − 0.8333) = 0.674 ÷ 0.1667 = <b>4.045</b>"]},
{id:"h2c_g6",q:"Walk-through step 6: the randomness factor (CVa² + CVp²) ÷ 2?",ans:0.125,unit:"",tol:0.002,steps:["(0.25 + 0) ÷ 2 = <b>0.125</b>"]},
{id:"h2c_g7",q:"Walk-through step 7: Tq, the average wait before a stand frees up (minutes)?",ans:2.53,unit:"min",tol:0.04,steps:["Time scale p/m = 20/4 = 5","5 × 4.045 × 0.125 = <b>2.53 min</b>"]},
{id:"h2c_g8",q:"Walk-through step 8: average number of cyclists waiting in line?",ans:0.42,unit:"cyclists",tol:0.01,steps:["I<sub>q</sub> = T<sub>q</sub> ÷ a = 2.53 ÷ 6 = <b>0.42</b>"]},
{id:"h2c6",q:"✅ Check: one server, arrivals every 10 min (st. dev. 10), service 6 min on average (st. dev. 3). Tq (minutes)?",ans:5.625,unit:"min",tol:0.06,steps:["CVa = 1, CVp = 0.5, u = 0.6","6 × (0.6/0.4) × (1 + 0.25)/2 = 6 × 1.5 × 0.625 = <b>5.625</b>"]},
{id:"h2c7",q:"✅ Check: same server. Average number in line?",ans:0.5625,unit:"people",tol:0.01,steps:["5.625 ÷ 10 = <b>0.5625</b>"]},
{id:"h2c8",q:"✅ Check: 'arrivals every 4 minutes, st. dev. 3 minutes'. Someone writes CVa = 3. What went wrong?",opts:["They used the st. dev. instead of st. dev. ÷ mean","They forgot to square it","They should use p instead of a","Nothing, CVa = 3"],a:0}
],gens:[["hw2_iq","One server: people in line"],["wait_multi","Several servers: Tq"]]},

/* ===== LESSON 4 ===== */
{title:"Lesson 4 · What happens when you add one more server",intro:`
<div class="lsec">${S(1,"Why this question is interesting")}
<p>Managers often think "one more server out of 4 is 25% more capacity, so waiting falls about 25%." It's usually <b>far more</b>. The busyness factor u<sup>…</sup>/(1 − u) is <b>very steep</b> near 100%. Moving utilization from 83% down to 67% takes you off the steep part of the curve, so waiting can fall 70–90%.</p>
<div class="callout analogy"><b>🛒 Analogy</b>At a busy supermarket, opening one more checkout lane often makes the lines nearly disappear, much more than you'd expect from one extra cashier.</div></div>
<div class="lsec">${S(2,"Method: recompute EVERYTHING with m + 1")}
<div class="wex"><b>Step 1.</b> Compute T<sub>q</sub> with m servers (Lesson 3).<br>
<b>Step 2.</b> With m + 1 servers, three pieces change: <b>u</b> = p ÷ (a(m+1)), the <b>exponent</b> = √(2(m+2)) − 1, and the <b>time scale</b> = p ÷ (m+1). The randomness factor does <b>not</b> change.<br>
<b>Step 3.</b> % reduction = (old T<sub>q</sub> − new T<sub>q</sub>) ÷ old T<sub>q</sub> × 100.</div></div>
<div class="lsec">${S(3,"Worked example: Bike Repair Tent, 4 → 5 stands")}
<div class="wex">Old (4 stands): T<sub>q</sub> = 2.53 min (from Lesson 3)<br>
New (5 stands): u = 20 ÷ 30 = 0.667 · exponent √12 − 1 = 2.464 · 0.667<sup>2.464</sup> = 0.368 · ÷ 0.333 = 1.105 · time scale 20 ÷ 5 = 4 · randomness 0.125<br>
New T<sub>q</sub> = 4 × 1.105 × 0.125 = <b>0.55 min</b><br>
Reduction = (2.53 − 0.55) ÷ 2.53 = <b>78%</b>, from 25% more capacity.</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① Keeping the old exponent or old p/m. ② Reporting the new wait instead of the % change. ③ Dividing by the new wait instead of the old one.</div>
<h3>🧭 Guided walk-through: Ticket Desk, 2 → 3 agents</h3>
<div class="wex setup">Customers arrive every <b>6 minutes</b> (CV<sub>a</sub> = 1). Each agent takes <b>exactly 10 minutes</b>. Customers wait.</div>`,
qs:[
{id:"h2d_g1",q:"Walk-through step 1: with 2 agents, utilization (%)?",ans:83.33,unit:"%",tol:0.3,steps:["10 ÷ (6 × 2) = <b>83.3%</b>"]},
{id:"h2d1",q:"Walk-through step 2: with 2 agents, Tq (min)?",ans:11.52,unit:"min",tol:0.2,hint:"Exponent √6 − 1 = 1.449. Randomness (1 + 0)/2 = 0.5.",steps:["0.8333 ^ 1.449 = 0.768; ÷ 0.1667 = 4.607","Time scale 10/2 = 5","5 × 4.607 × 0.5 = <b>11.52 min</b>"]},
{id:"h2d_g2",q:"Walk-through step 3: with 3 agents, utilization (%)?",ans:55.56,unit:"%",tol:0.3,steps:["10 ÷ (6 × 3) = <b>55.6%</b>"]},
{id:"h2d2",q:"Walk-through step 4: with 3 agents, Tq (min)?",ans:1.28,unit:"min",tol:0.04,hint:"Exponent √8 − 1 = 1.828.",steps:["0.5556 ^ 1.828 = 0.341; ÷ 0.4444 = 0.768","Time scale 10/3 = 3.333","3.333 × 0.768 × 0.5 = <b>1.28 min</b>"]},
{id:"h2d2b",q:"Walk-through step 5: % reduction in waiting?",ans:88.9,unit:"%",tol:1,steps:["(11.52 − 1.28) ÷ 11.52 = <b>88.9%</b>"]},
{id:"h2d3",q:"✅ Check: the third agent added 50% more capacity. Waiting fell by…",opts:["About 50%, same as the capacity added","Less than 50%","Far more than 50%","Nothing, because randomness didn't change"],a:2,why:"About 89%. Waiting is very non-linear in utilization."},
{id:"h2d4",q:"✅ Check: when you add a server, which piece of the formula does NOT change?",opts:["Utilization u","The exponent","The time scale p/m","The randomness factor (CVa² + CVp²)/2"],a:3}
],gens:[["hw2_reduce","% reduction in waiting from one more server"]]},

/* ===== LESSON 5 ===== */
{title:"Lesson 5 · Customers who walk away (loss systems)",intro:`
<div class="lsec">${S(1,"A different world: no line at all")}
<p>Sometimes customers <b>refuse to wait</b>: a tourist on a tight schedule, a caller who hangs up on a busy signal, a traveler who skips the photo op. There's no queue. If someone arrives while every server is busy, that customer is simply <b>lost</b>. The questions become: <i>what fraction do we lose? how many do we serve? how busy are the servers?</i></p>
<div class="callout analogy"><b>🅿️ Analogy</b>A small parking lot with 3 spaces: if all are full, drivers go elsewhere. More spaces → fewer lost drivers, but each space is empty more often.</div></div>
<div class="lsec">${S(2,"Step 1: how much work arrives, measured in servers (r)")}
<div class="formula"><div class="eq">r = p ÷ a</div><div class="why">💡 If a service takes 10 min and someone arrives every 5 min, there are on average 2 services' worth of work going on: r = 2. With only 2 servers that's tight; with 5 it's easy.</div></div></div>
<div class="lsec">${S(3,"Step 2: probability that all m servers are busy")}
<p>This is the <b>fraction of customers you lose</b>. Read it from the <b>Erlang loss table</b> at the end of the HW (row = r, column = m), or compute it:</p>
<div class="formula"><div class="eq">P<sub>m</sub>(r) = (r<sup>m</sup> ÷ m!) ÷ (1 + r + r²/2! + … + r<sup>m</sup>/m!)</div><div class="why">💡 One server: P = r ÷ (1 + r). Two servers: P = (r²/2) ÷ (1 + r + r²/2).</div></div>
<p><b>Small excerpt of the table</b> (probability all servers busy):</p>
<div style="overflow-x:auto"><table class="t" style="max-width:520px"><tr><th>r \\ m</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>0.5</td><td>0.3333</td><td>0.0769</td><td>0.0127</td><td>0.0016</td><td>0.0002</td></tr>
<tr><td>1.0</td><td>0.5000</td><td>0.2000</td><td>0.0625</td><td>0.0154</td><td>0.0031</td></tr>
<tr><td>2.0</td><td>0.6667</td><td>0.4000</td><td>0.2105</td><td>0.0952</td><td>0.0367</td></tr>
<tr><td>3.0</td><td>0.7500</td><td>0.5294</td><td>0.3462</td><td>0.2061</td><td>0.1101</td></tr></table></div></div>
<div class="lsec">${S(4,"Step 3: turn the probability into answers")}
<div class="wex">Arrivals per hour = 60 ÷ a<br>
<b>Lost per hour</b> = arrivals × P<br>
<b>Served per hour</b> = arrivals × (1 − P)<br>
<b>Utilization</b> = served per hour × p ÷ (m × 60), using only the customers actually <b>served</b>; lost customers create no work.<br>
<b>"How many servers to serve at least X?"</b> → try m = 1, 2, 3, … and stop at the first m where served ≥ X.</div>
<div class="callout why"><b>💡 Note</b>In a loss system the standard deviations given in the story don't enter the calculation. Only the averages (p and a) matter. Don't let them distract you.</div></div>
<div class="lsec">${S(5,"Worked example, slowly: 3 photo kiosks")}
<div class="wex"><div class="setup">Each session takes 15 min. Customers arrive every 5 min and leave if all 3 kiosks are busy.</div>
<b>r</b> = 15 ÷ 5 = 3 · <b>P</b> (table row 3.0, column 3) = 0.3462<br>
Arrivals = 60 ÷ 5 = 12/hr · <b>Lost</b> = 12 × 0.3462 = 4.15/hr · <b>Served</b> = 12 × 0.6538 = 7.85/hr<br>
<b>Utilization</b> = 7.85 × 15 ÷ (3 × 60) = 117.7 ÷ 180 = <b>65.4%</b><br>
<b>Serve at least 9/hr?</b> m = 3 → 7.85 ✘ · m = 4 → P = 0.2061 → 12 × 0.794 = 9.53 ✔ → <b>4 kiosks</b></div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① r = a/p (upside down). ② Utilization from all arrivals instead of served ones. ③ Using the waiting-time formula when nobody waits. ④ For "how many servers", stopping at the first m that's close instead of ≥ X.</div>
<h3>🧭 Guided walk-through: Food Truck</h3>
<div class="wex setup"><b>2 cooks</b>; each order takes <b>10 minutes</b>. Customers arrive every <b>5 minutes</b> on average and <b>leave</b> if both cooks are busy.</div>`,
qs:[
{id:"h2e1",q:"Walk-through step 1: r?",ans:2,unit:"",tol:0.01,steps:["r = p ÷ a = 10 ÷ 5 = <b>2</b>"]},
{id:"h2e2",q:"Walk-through step 2: probability both cooks are busy (%)?",ans:40,unit:"%",tol:0.5,hint:"Table row 2.0, column 2, or (r²/2) ÷ (1 + r + r²/2).",steps:["(4/2) ÷ (1 + 2 + 2) = 2 ÷ 5 = <b>40%</b>"]},
{id:"h2e_g3",q:"Walk-through step 3: arrivals per hour?",ans:12,unit:"customers/hr",steps:["60 ÷ 5 = <b>12</b>"]},
{id:"h2e3",q:"Walk-through step 4: customers lost per hour?",ans:4.8,unit:"customers/hr",steps:["12 × 0.40 = <b>4.8</b>"]},
{id:"h2e_g5",q:"Walk-through step 5: customers served per hour?",ans:7.2,unit:"customers/hr",steps:["12 × 0.60 = <b>7.2</b>"]},
{id:"h2e4",q:"Walk-through step 6: utilization of the cooks (%)?",ans:60,unit:"%",tol:0.5,steps:["Work = 7.2 × 10 = 72 minutes per hour","Available = 2 × 60 = 120","72 ÷ 120 = <b>60%</b>"]},
{id:"h2e_g7",q:"Walk-through step 7: with 3 cooks, how many served per hour? (table: r = 2, m = 3 → 0.2105)",ans:9.47,unit:"customers/hr",tol:0.05,steps:["12 × (1 − 0.2105) = <b>9.47</b>"]},
{id:"h2e5",q:"✅ Check: one tour guide, a tour takes 6 min, people arrive every 12 min and leave if the guide is busy. Tours per hour?",ans:3.33,unit:"tours/hr",tol:0.03,steps:["r = 0.5 → P = 0.5/1.5 = 1/3","Arrivals 5/hr × 2/3 = <b>3.33</b>"]},
{id:"h2e6",q:"✅ Check: kiosks (r = 3, 12 arrivals/hr). Minimum kiosks to serve at least 10.5 per hour?",ans:5,unit:"kiosks",tol:0.01,steps:["m = 4: 12 × (1 − 0.2061) = 9.53 ✘","m = 5: 12 × (1 − 0.1101) = 10.68 ✔ → <b>5</b>"]},
{id:"h2e7",q:"✅ Check: 'anyone who arrives while all printers are busy walks away.' Which tool?",opts:["Waiting-time formula","Erlang loss formula / table","Little's Law only","Process capability"],a:1}
],gens:[["hw2_loss","Loss system: lost / served / utilization"],["loss_p","Probability all servers busy"]]},

/* ===== LESSON 6 ===== */
{title:"Lesson 6 · Quality: capability score and % defective",intro:`
<div class="lsec">${S(1,"The situation")}
<p>No machine makes every piece identical. Cork diameters, bag weights and bolt lengths vary a little around an average. This variation usually follows a <b>bell curve</b> (normal distribution) with a mean <b>μ</b> (the average) and a standard deviation <b>σ</b> (the typical distance from the average).</p>
<p>The customer says what's acceptable: a <b>Lower Spec Limit (LSL)</b> and an <b>Upper Spec Limit (USL)</b>. Any piece outside them is <b>defective</b>.</p>
<div class="callout analogy"><b>🚗 Analogy</b>Parking a car in a garage. The garage width is the spec range; how much your parking wobbles is σ. A wide garage and a steady driver means no scratches (a high capability score).</div></div>
<div class="lsec">${S(2,"The capability score")}
<p>Almost every piece (99.73%) falls within ±3σ of the mean, a total width of <b>6σ</b>. Capability compares the allowed width to that natural width:</p>
<div class="formula"><div class="eq">C<sub>p</sub> = (USL − LSL) ÷ (6σ)</div><div class="why">💡 C<sub>p</sub> = 1: the natural spread exactly fills the specs. Above 1: room to spare. Below 1: the process regularly makes defects.</div></div>
<div class="formula"><div class="eq">C<sub>pk</sub> = min(USL − μ, μ − LSL) ÷ (3σ)</div><div class="why">💡 Use this when the mean isn't in the middle: it measures the distance to the <i>closer</i> limit. If the mean is centered, C<sub>p</sub> = C<sub>pk</sub>.</div></div></div>
<div class="lsec">${S(3,"From the bell curve to % defective")}
<div class="wex"><b>Step 1.</b> How many σ fit between the mean and a limit? z = (USL − μ) ÷ σ.<br>
<b>Step 2.</b> The probability of landing beyond that limit (one tail) = 1 − Φ(z), from the z-table or Excel <code>=1-NORM.S.DIST(z,TRUE)</code>.<br>
<b>Step 3.</b> Specs on both sides → add both tails. Centered → P(defect) = 2 × one tail.</div>
<div style="overflow-x:auto"><table class="t" style="max-width:600px"><tr><th>z (σ's to the limit)</th><td>1.0</td><td>1.5</td><td>2.0</td><td>2.5</td><td>3.0</td></tr><tr><th>one-tail probability</th><td>0.1587</td><td>0.0668</td><td>0.0228</td><td>0.00621</td><td>0.00135</td></tr></table></div></div>
<div class="lsec">${S(4,"How many to make so N good ones remain")}
<div class="formula"><div class="eq">units to make = N ÷ (1 − P(defect))</div><div class="why">💡 Same logic as scrap in Lesson 1: only the good fraction survives, so divide by it.</div></div></div>
<div class="lsec">${S(5,"Worked example, slowly: bolts")}
<div class="wex"><div class="setup">Bolt length: mean 50 mm, σ = 0.4 mm. Specs 49 to 51 mm.</div>
C<sub>p</sub> = (51 − 49) ÷ (6 × 0.4) = 2 ÷ 2.4 = <b>0.833</b> (centered, so C<sub>pk</sub> = 0.833 too)<br>
z = (51 − 50) ÷ 0.4 = 2.5 → one tail = 0.00621 → P(defect) = 2 × 0.00621 = <b>0.0124 = 1.24%</b><br>
To ship 100 good bolts: 100 ÷ (1 − 0.0124) = 100 ÷ 0.9876 = <b>101.26 bolts</b></div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① 6σ vs 3σ: C<sub>p</sub> uses 6σ (whole width); C<sub>pk</sub> uses 3σ (half width). ② Counting only one tail when there are two limits. ③ Multiplying N × (1 + defect rate) instead of dividing by the yield.</div>
<h3>🧭 Guided walk-through: Coffee Bags</h3>
<div class="wex setup">Bag weight: mean <b>500 g</b>, σ = <b>4 g</b>. Specs <b>490 to 510 g</b>. The roaster must ship <b>1,000</b> conforming bags.</div>`,
qs:[
{id:"h2f1",q:"Walk-through step 1: Cp?",ans:0.833,unit:"",tol:0.005,steps:["(510 − 490) ÷ (6 × 4) = 20 ÷ 24 = <b>0.833</b>"]},
{id:"h2f_g2",q:"Walk-through step 2: z, the number of σ from the mean to a limit?",ans:2.5,unit:"",tol:0.01,steps:["(510 − 500) ÷ 4 = <b>2.5</b>"]},
{id:"h2f_g3",q:"Walk-through step 3: probability of being above 510 g (one tail, in %)?",ans:0.621,unit:"%",tol:0.02,steps:["z-table at 2.5 → 0.00621 = <b>0.621%</b>"]},
{id:"h2f2",q:"Walk-through step 4: total fraction defective (%)?",ans:1.24,unit:"%",tol:0.03,steps:["Both tails: 2 × 0.00621 = 0.0124 = <b>1.24%</b>"]},
{id:"h2f3",q:"Walk-through step 5: how many bags must be filled to ship 1,000 conforming ones?",ans:1012.58,unit:"bags",tol:0.3,steps:["1,000 ÷ (1 − 0.0124) = <b>1,012.6</b>"],why:"1,000 × 1.0124 = 1,012.4 is close but slightly wrong. Divide by the good fraction."},
{id:"h2f4",q:"✅ Check: the mean drifts to 504 g (σ 4, specs 490–510). Cpk?",ans:0.5,unit:"",tol:0.005,steps:["Closer limit: 510 − 504 = 6","6 ÷ (3 × 4) = <b>0.5</b>"]},
{id:"h2f5",q:"✅ Check: mean 10.0, σ 0.1, specs 9.7–10.3. Fraction defective (%)?",ans:0.27,unit:"%",tol:0.01,steps:["z = 0.3 ÷ 0.1 = 3 → one tail 0.00135","× 2 = <b>0.27%</b>"]}
],gens:[["hw2_cap","Capability & units to make"],["qual_cp","Cp or % defective"]]},

/* ===== LESSON 7 ===== */
{title:"Lesson 7 · Working backward: what σ do we need?",intro:`
<div class="lsec">${S(1,"The question")}
<p>Management says "we want only <i>X</i> defects per 10,000" and the specs and mean stay the same. The only lever left is the spread <b>σ</b>: a tighter bell curve leaves less area outside the limits. You run Lesson 6 <b>in reverse</b>.</p></div>
<div class="lsec">${S(2,"Method")}
<div class="wex"><b>Step 1.</b> Turn the target into a probability: "46 per 10,000" → 46 ÷ 10,000 = 0.0046.<br>
<b>Step 2.</b> Centered with two limits → the defects are split equally between the two tails: <b>halve it</b> → 0.0023 per tail.<br>
<b>Step 3.</b> Find the z whose one-tail probability is that number: z-table read backward, or Excel <code>=NORM.S.INV(1-0.0023)</code> → 2.83.<br>
<b>Step 4.</b> z = (USL − μ) ÷ σ → <b>σ = (USL − μ) ÷ z</b>.</div>
<div class="wex"><b>Example:</b> mean 50, specs 49–51, target 46 per 10,000 → σ = 1 ÷ 2.83 = <b>0.353 mm</b> (down from 0.4).</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>① Not halving: you'd look up 0.0046, get a smaller z, and a σ that's too big. ② Using (USL − LSL) ÷ z instead of (USL − μ) ÷ z. ③ Forgetting to divide by 10,000.</div>
<h3>🧭 Guided walk-through: Coffee Bags, new target</h3>
<div class="wex setup">Mean 20 g, specs <b>18–22 g</b>. Goal: <b>456 defective per 10,000</b>.</div>`,
qs:[
{id:"h2g_g1",q:"Walk-through step 1: target defect probability (in %)?",ans:4.56,unit:"%",tol:0.02,steps:["456 ÷ 10,000 = 0.0456 = <b>4.56%</b>"]},
{id:"h2g_g2",q:"Walk-through step 2: probability per tail (in %)?",ans:2.28,unit:"%",tol:0.02,steps:["0.0456 ÷ 2 = 0.0228 = <b>2.28%</b>"]},
{id:"h2g_g3",q:"Walk-through step 3: z (from the table: one tail 0.0228)?",ans:2,unit:"",tol:0.02,steps:["1 − Φ(2.0) = 0.0228 → <b>z = 2.0</b>"]},
{id:"h2g4",q:"Walk-through step 4: required σ?",ans:1,unit:"g",tol:0.02,steps:["σ = (22 − 20) ÷ 2.0 = <b>1.0 g</b>"]},
{id:"h2g1",q:"✅ Check: target 124 per 10,000. Probability per tail (in %)?",ans:0.62,unit:"%",tol:0.01,steps:["0.0124 ÷ 2 = 0.0062 = <b>0.62%</b>"]},
{id:"h2g3",q:"✅ Check: mean 500, specs 490–510, target 124 per 10,000 (z = 2.5). Required σ?",ans:4,unit:"g",tol:0.05,steps:["σ = 10 ÷ 2.5 = <b>4</b>"]},
{id:"h2g5",q:"✅ Check: to cut defects further with the same mean and specs, σ must…",opts:["increase","decrease","stay the same","depends on the control limits"],a:1}
],gens:[["hw2_sigma","Required σ for a defect target"]]},

/* ===== LESSON 8 ===== */
{title:"Lesson 8 · Concepts: spec limits vs control limits, and 'gaming' the score",intro:`
<div class="lsec">${S(1,"Two kinds of limits that sound alike")}
<div style="overflow-x:auto"><table class="t" style="max-width:680px"><tr><th></th><th>Spec limits</th><th>Control limits</th></tr>
<tr><td>Who sets them?</td><td>The customer or the design</td><td>Calculated from the process's own data (usually mean ± 3 standard errors)</td></tr>
<tr><td>What question do they answer?</td><td>"Is this piece acceptable?"</td><td>"Is the process stable, or did something unusual happen?"</td></tr>
<tr><td>In the C<sub>p</sub>/C<sub>pk</sub> formula?</td><td><b>Yes</b></td><td><b>No</b></td></tr></table></div>
<p>A process can be <b>stable but bad</b> (in control, yet many defects because σ is big), or <b>good but unstable</b>.</p></div>
<div class="lsec">${S(2,"Real improvement vs a prettier number")}
<p><b>Real improvement</b> changes the parts: <b>reduce σ</b> (less variation) or <b>center the mean</b>. Fewer defects.</p>
<p><b>Cosmetic change</b>: redefine the spec limits. The formula's numerator (USL − LSL) changes, so the score moves, but every single part is exactly as before. (And the customer probably won't accept looser specs.)</p>
<div class="callout analogy"><b>📏 Analogy</b>Widening the "acceptable" range on a test to say more students passed: the pass rate goes up, but nobody learned more.</div></div>`,
qs:[
{id:"h2h1",q:"Control limits are…",opts:["set by the customer","computed from the process's own variation","the same as spec limits","part of the Cp formula"],a:1},
{id:"h2h2",q:"The customer demands TIGHTER specs; the process is unchanged. Cp…",opts:["rises","falls","stays the same","can't tell"],a:1,why:"Smaller (USL − LSL) means a smaller Cp. The formula works mechanically in both directions."},
{id:"h2h3",q:"Which action makes the parts themselves better?",opts:["Tighten the control limits on the chart","Reduce σ","Widen the spec limits","Recalculate Cp more often"],a:1},
{id:"h2h4",q:"True or false: a process 'in statistical control' always meets its specs.",opts:["True","False"],a:1,why:"Stable ≠ good. A stable process with a large σ can produce many defects."}
]}
],
outro:`<div class="callout key"><b>✅ You're ready for the real HW2 when…</b>you can do every 🧭 walk-through and ✅ check <u>without</u> opening the steps, and you get 3 🎲 problems in a row right for each lesson. Then do HW2 on your own. For each case: ① find the sentence about waiting vs walking away, ② list the numbers (a, CV, p, m, or specs, μ, σ), ③ pick the lesson, ④ follow its steps. Use the Erlang table and z-table printed in the HW.</div>
<p>Deeper lessons: <a href="#m/wait">WAIT</a> · <a href="#m/loss">LOSS</a> · <a href="#m/quality">QUALITY</a> · <a href="#m/multi">MULTI (yields)</a>. Printable version: <a href="../hw2-prep/">HW2 study guide (page + PDF)</a>.</p>`};
})();
