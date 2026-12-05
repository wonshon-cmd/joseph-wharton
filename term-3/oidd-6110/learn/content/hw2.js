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
OM.hw.hw2={title:"🧩 Homework 2 Prep: learn it step by step",
intro:`<div class="count"><div class="c urgent"><span class="sub" style="font-size:13px">HW2 due</span><b>Sat, Dec 5</b><span style="font-size:12.5px">= second half of last year's final · Q22–Q35 · 1 pt each · no partial credit</span></div><div class="c"><span class="sub" style="font-size:13px">Weight</span><b>6%</b><span style="font-size:12.5px">of the course grade</span></div></div>
<div class="callout prof"><b>🎓 Ground rules (syllabus)</b>No AI on the homework itself. This page <b>does not solve HW2</b>. It teaches each skill HW2 uses, one small lesson at a time. Every lesson is followed right away by questions you answer here. They're graded instantly, with 💡 hints, 👣 step-by-step solutions and 🎲 unlimited new numbers. All numbers differ from the HW.</div>
<div class="callout key"><b>How to use this page</b>① Read lesson 1 (2–3 minutes). ② Answer its questions <i>before</i> opening the steps. ③ Missed one? Open 👣 Step-by-step, then press 🎲 New numbers until you get 3 right in a row. ④ Go on to the next lesson. Anything you miss shows up later in 🎯 Weak Spots.</div>
<h2>Skill map: what each HW2 question needs</h2>
<table class="t hwmap"><tr><th>HW2</th><th>Case</th><th>Skill</th><th>Lesson</th></tr>
<tr><td>Q22–23</td><td>Magnificent Medals</td><td>Utilization and capacity with <b>scrap</b> (thrown away) and <b>rework</b> (second pass)</td><td>1–2</td></tr>
<tr><td>Q24–26</td><td>Bear Gear Bike Bar</td><td>Several servers, customers <b>wait</b>: utilization, T<sub>q</sub>, effect of adding a server</td><td>3–4</td></tr>
<tr><td>Q27</td><td>Benjamin Franklin</td><td>One server, customers wait: people in line I<sub>q</sub></td><td>3</td></tr>
<tr><td>Q28–31</td><td>Ben Franklin / Florence Fast Prints</td><td>Customers <b>leave</b> if busy (loss system): served/hr, lost/hr, utilization, how many servers</td><td>5</td></tr>
<tr><td>Q32–34</td><td>Cork Artisans</td><td>Process capability, units to make, required σ</td><td>6–7</td></tr>
<tr><td>Q35</td><td>BestStuff</td><td>Spec limits vs control limits; what really improves a process</td><td>8</td></tr></table>
<div class="callout trap"><b>⚠️ The two words that decide the formula</b>"Willing to <b>wait</b> / queue" → waiting-time formula (lessons 3–4). "<b>Walks away</b> / not willing to wait / skips it" → Erlang loss (lesson 5). Read the case for this first!</div>`,
sets:[
/* ===== LESSON 1 ===== */
{title:"Lesson 1 · Scrap: work backward from the customer",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>The idea in plain English</h3>
<p>If a step <b>ruins and throws away</b> some units, you have to <b>start more</b> units than you want to finish. And every step <i>before</i> that one has to do the extra work too, because it made the units that got thrown away.</p>
<div class="formula"><div class="eq">units that must ENTER a scrap step = units you need OUT ÷ (1 − scrap rate)</div><div class="why">💡 20% scrap → only 80% survive → to finish 8 you must start 8 ÷ 0.8 = 10.</div></div>
<p><b>Utilization</b> of a step = (minutes of work it must do per hour) ÷ (workers × 60).</p></div>
<div class="lsec"><h3><span class="stepnum">2</span>Worked example: Trophy Co.</h3>
<p>CUT: 1 worker, 5 min. → CARVE: 3 workers, 12 min, <b>10% scrapped</b>. → POLISH. Goal: <b>9 good trophies/hr</b>.</p>
<div class="wex">① Walk backward. CARVE must start 9 ÷ 0.9 = <b>10/hr</b>.<br>② CUT feeds CARVE, so CUT also makes <b>10/hr</b>, not 9!<br>③ CUT's work per hour = 10 × 5 = 50 min → 50 ÷ (1 × 60) = <b>83.3%</b>.<br>④ CARVE: 10 × 12 = 120 min ÷ (3 × 60) = <b>66.7%</b>.</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>Using 9 (the finished number) for steps <i>before</i> the scrap. Forgetting the number of workers. Mixing minutes and hours.</div>`,
qs:[
{id:"h2a1",q:"A step scraps 25% of the units it works on. To finish 30 good units per hour, how many must enter it per hour?",ans:40,unit:"units/hr",hint:"Divide by the fraction that survives (1 − 0.25).",steps:["Survival = 1 − 0.25 = 0.75","30 ÷ 0.75 = <b>40/hr</b>"],why:"Dividing (not multiplying by 1.25) is correct: 40 × 0.75 = 30 ✔. 30 × 1.25 = 37.5 would leave you short."},
{id:"h2a2",q:"PRINT (2 workers, 6 min) feeds PAINT, which scraps 25%. You need 12 good signs/hr. How many signs must PRINT make per hour?",ans:16,unit:"signs/hr",hint:"PRINT makes the signs that PAINT later throws away.",steps:["PAINT must start 12 ÷ 0.75 = 16","PRINT feeds PAINT → <b>16/hr</b>"]},
{id:"h2a3",q:"Same shop. Utilization of PRINT (%)?",ans:80,unit:"%",hint:"(units/hr × minutes each) ÷ (workers × 60).",steps:["16 × 6 = 96 min of work per hour","÷ (2 × 60 = 120) = <b>80%</b>"]},
{id:"h2a4",q:"Same shop. PAINT has 3 workers, 15 min per sign. Utilization PAINT would need (implied utilization, %)?",ans:133.33,unit:"%",tol:0.5,hint:"PAINT works on 16 signs per hour, including the ones it ruins.",steps:["16 × 15 = 240 min of work per hour","÷ (3 × 60 = 180) = <b>133%</b>"],why:"Over 100% means PAINT can't keep up with this demand. Implied utilization is allowed to exceed 100%; it tells you the demand is infeasible."},
{id:"h2a5",q:"Where does scrap at step 2 add work?",opts:["Only at step 2","At step 2 and every step BEFORE it","At step 2 and every step AFTER it","At every step equally"],a:1,why:"Scrapped units never reach later steps, so later steps only see the survivors. Earlier steps made the scrapped units, so they carry the extra load."}
],gens:[["hw2_scrap","Utilization with scrap"]]},

/* ===== LESSON 2 ===== */
{title:"Lesson 2 · Rework and the bottleneck in GOOD units",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>Rework ≠ scrap</h3>
<p><b>Rework</b> = a bad unit gets <b>another pass at the same step</b> and is then fine. Nothing is thrown away. The step just spends more time per unit on average.</p>
<div class="formula"><div class="eq">effective time = p × (1 + rework rate)</div><div class="why">💡 6 min, 25% need one extra pass → 6 × 1.25 = 7.5 min per unit on average.</div></div></div>
<div class="lsec"><h3><span class="stepnum">2</span>Maximum output: compare steps in the SAME currency</h3>
<p>To find the bottleneck when there is scrap, convert every step's capacity into <b>good finished units per hour</b>:</p>
<div class="formula"><div class="eq">good capacity = (workers × 60 ÷ effective time) × (survival rate of every LATER scrap step)</div><div class="why">💡 A step that is <i>at</i> or <i>after</i> the scrap point isn't multiplied by its own scrap: use the survivors of the steps after it. For the scrap step itself, multiply by its own survival rate, because its output is what's left after scrapping.</div></div>
<div class="wex"><b>Trophy Co.</b> CUT 1 worker 5 min · CARVE 3 workers 12 min, 10% scrap · POLISH 2 workers 6 min, 25% rework<br>
CUT: 12 raw/hr × 0.9 = <b>10.8</b> good/hr<br>CARVE: 15 raw/hr × 0.9 = <b>13.5</b><br>POLISH: 2 × 60 ÷ 7.5 = <b>16</b><br>
Bottleneck = CUT, at 10.8/hr → in 8 hours: <b>86.4</b> trophies.</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>Treating rework as scrap (dividing output). Forgetting that steps before the scrap lose output too. Comparing raw capacities, which mixes up the units.</div>`,
qs:[
{id:"h2b1",q:"CHECK: 1 worker, 3 min per pass; 50% of units need one extra pass. Effective minutes per unit?",ans:4.5,unit:"min",steps:["3 × (1 + 0.5) = <b>4.5 min</b>"]},
{id:"h2b2",q:"Same CHECK step. Capacity in finished units per hour?",ans:13.33,unit:"units/hr",tol:0.05,steps:["60 ÷ 4.5 = <b>13.33/hr</b>"]},
{id:"h2b3",q:"PRINT: 2 workers × 6 min. PAINT (after PRINT): 3 workers × 15 min, 25% scrapped. CHECK: 13.33/hr. Capacity of PRINT in GOOD finished signs/hr?",ans:15,unit:"signs/hr",hint:"PRINT's raw capacity × survival at PAINT.",steps:["Raw: 2 × 60/6 = 20/hr","× 0.75 survive PAINT = <b>15</b> good/hr"]},
{id:"h2b4",q:"Same shop. Maximum good signs in an 8-hour day?",ans:72,unit:"signs",hint:"Find the smallest good capacity: PRINT 15, PAINT ?, CHECK 13.33.",steps:["PAINT: 3 × 60/15 = 12 raw × 0.75 = 9 good/hr","Bottleneck = PAINT (9/hr)","9 × 8 = <b>72</b>"]},
{id:"h2b5",q:"Which statement about rework (one extra pass, always fixed) is correct?",opts:["It reduces the number of units that come out","It increases the time per unit at that step but loses no units","It has no effect on capacity","It only matters for steps after it"],a:1,why:"Rework uses more capacity (time) at that step. Every unit still comes out good."}
],gens:[["hw2_rework","Capacity with rework"],["multi_yield","Units to start with several yields"]]},

/* ===== LESSON 3 ===== */
{title:"Lesson 3 · Waiting lines: the waiting-time formula",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>Why people wait even when capacity is enough</h3>
<p>Arrivals come in random bunches and service times vary. A burst arrives → a line forms. The busier the server (utilization close to 100%) and the more random things are, the longer the wait.</p></div>
<div class="lsec"><h3><span class="stepnum">2</span>Collect 5 inputs first</h3>
<table class="t" style="max-width:620px"><tr><th>Symbol</th><th>Meaning</th><th>Watch out</th></tr>
<tr><td>a</td><td>average time between arrivals</td><td>"every 4.5 min" → a = 4.5</td></tr>
<tr><td>CV<sub>a</sub></td><td>st. dev. of arrivals ÷ a</td><td>divide by the <b>mean</b></td></tr>
<tr><td>p</td><td>service time</td><td></td></tr>
<tr><td>CV<sub>p</sub></td><td>st. dev. of service ÷ p</td><td>"exactly" → 0</td></tr>
<tr><td>m</td><td>number of servers</td><td></td></tr></table></div>
<div class="lsec"><h3><span class="stepnum">3</span>The formulas</h3>
<div class="formula"><div style="font-weight:800">Utilization</div><div class="eq">u = p ÷ (a × m)</div></div>
<div class="formula"><div style="font-weight:800">Waiting time in line (m servers)</div><div class="eq">T<sub>q</sub> = (p/m) × [u<sup>√(2(m+1)) − 1</sup> ÷ (1 − u)] × [(CV<sub>a</sub>² + CV<sub>p</sub>²) ÷ 2]</div><div class="why">💡 With m = 1 the exponent is √4 − 1 = 1, so T<sub>q</sub> = p × u/(1−u) × (CV<sub>a</sub>² + CV<sub>p</sub>²)/2.</div></div>
<div class="formula"><div style="font-weight:800">People in line (Little's Law)</div><div class="eq">I<sub>q</sub> = T<sub>q</sub> ÷ a</div></div></div>
<div class="lsec"><h3><span class="stepnum">4</span>Worked example (4 servers)</h3>
<div class="wex">Arrivals every 6 min (st. dev. 3 → CV<sub>a</sub> = 0.5); 4 servers; exactly 20 min (CV<sub>p</sub> = 0).<br>
u = 20 ÷ 24 = 0.833 · exponent = √10 − 1 = 2.162 · 0.833<sup>2.162</sup> = 0.674 · ÷ 0.167 = 4.045<br>
variability = (0.25 + 0)/2 = 0.125 · T<sub>q</sub> = 5 × 4.045 × 0.125 = <b>2.53 min</b> · I<sub>q</sub> = 2.53/6 = <b>0.42</b></div>
<p class="sub">Calculator tip: 0.8333 ^ 2.162 (the ^ or x<sup>y</sup> key). In Excel: =0.8333^2.162</p></div>`,
qs:[
{id:"h2c1",q:"Arrivals every 4 min with st. dev. 3 min. CVa?",ans:0.75,unit:"",tol:0.005,steps:["3 ÷ 4 = <b>0.75</b>"]},
{id:"h2c2",q:"Each server takes 'exactly 8 minutes'. CVp?",ans:0,unit:"",tol:0.001,steps:["No variation → <b>0</b>"]},
{id:"h2c3",q:"3 nurses, 8 min each, patients every 4 min. Utilization (%)?",ans:66.67,unit:"%",tol:0.3,steps:["u = 8 ÷ (4 × 3) = <b>66.7%</b>"]},
{id:"h2c4",q:"Same clinic (CVa = 0.75, CVp = 0). Average wait Tq (min)?",ans:1.07,unit:"min",tol:0.03,hint:"Exponent = √(2×4) − 1 = 1.828.",steps:["0.667<sup>1.828</sup> = 0.477 ; ÷ (1 − 0.667) = 1.43","Variability = 0.75² / 2 = 0.281","p/m = 8/3 = 2.667","T<sub>q</sub> = 2.667 × 1.43 × 0.281 = <b>1.07 min</b>"]},
{id:"h2c5",q:"Same clinic. Average number of patients waiting in line?",ans:0.27,unit:"patients",tol:0.01,steps:["I<sub>q</sub> = T<sub>q</sub> ÷ a = 1.07 ÷ 4 = <b>0.27</b>"]},
{id:"h2c6",q:"One barista: orders every 5 min (st. dev. 5); service averages 3 min (st. dev. 3). Average wait Tq (min)?",ans:4.5,unit:"min",tol:0.05,steps:["CVa = 1, CVp = 1, u = 0.6","T<sub>q</sub> = 3 × (0.6/0.4) × (1 + 1)/2 = <b>4.5 min</b>"]},
{id:"h2c7",q:"Same barista. Average number of people in line?",ans:0.9,unit:"people",tol:0.01,steps:["4.5 ÷ 5 = <b>0.9</b>"]},
{id:"h2c8",q:"Which input is WRONG if you compute CVa = 3 for 'arrivals every 4 minutes, st. dev. 3 minutes'?",opts:["You used the st. dev. instead of st. dev. ÷ mean","You forgot to square it","You should use p instead of a","Nothing, CVa = 3 is right"],a:0,why:"CV is always relative: 3 ÷ 4 = 0.75. You square it only inside the formula."}
],gens:[["hw2_iq","One server: people in line"],["wait_multi","Several servers: Tq"]]},

/* ===== LESSON 4 ===== */
{title:"Lesson 4 · Adding a server: why waiting falls so much",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>The idea</h3>
<p>Waiting is <b>very non-linear</b> in utilization: going from 90% to 75% busy can cut waiting by more than half. Adding one server changes <b>two</b> things in the formula: m goes up (so the exponent and p/m change), and u goes down.</p></div>
<div class="lsec"><h3><span class="stepnum">2</span>Recipe</h3>
<div class="wex">① Compute T<sub>q</sub> with m servers.<br>② Recompute <b>everything</b> with m + 1: u = p/(a(m+1)), exponent √(2(m+2)) − 1, factor p/(m+1).<br>③ % reduction = (old − new) ÷ old.</div>
<div class="wex"><b>Example:</b> 4 → 5 servers (20 min, arrivals every 6, CV<sub>a</sub> 0.5)<br>Old T<sub>q</sub> = 2.53 · New: u = 0.667, exponent 2.464, u-term 1.105, T<sub>q</sub> = 4 × 1.105 × 0.125 = 0.55<br>Reduction = (2.53 − 0.55)/2.53 ≈ <b>78%</b>, even though capacity rose only 25%.</div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>Keeping the old exponent or the old p/m. Reporting the new wait instead of the % reduction. Assuming the reduction equals the % capacity added.</div>`,
qs:[
{id:"h2d1",q:"2 servers, exactly 10 min each, arrivals every 6 min with CVa = 1. Tq (min)?",ans:11.52,unit:"min",tol:0.2,hint:"u = 10/12; exponent √6 − 1 = 1.449.",steps:["u = 0.833; 0.833<sup>1.449</sup> = 0.768; ÷ (1 − 0.833) = 4.607","Variability = (1² + 0²)/2 = 0.5","T<sub>q</sub> = (10/2) × 4.607 × 0.5 = <b>11.52 min</b>"]},
{id:"h2d2",q:"Same, but with 3 servers. Tq (min)?",ans:1.28,unit:"min",tol:0.04,hint:"u = 10/18; exponent √8 − 1 = 1.828.",steps:["u = 0.556; 0.556<sup>1.828</sup> = 0.341; ÷ (1 − 0.556) = 0.768","T<sub>q</sub> = (10/3) × 0.768 × 0.5 = <b>1.28 min</b>"],why:"Recompute every part: u, the exponent AND p/m all change with m."},
{id:"h2d2b",q:"% reduction in Tq from adding the third server?",ans:88.9,unit:"%",tol:1,steps:["(11.52 − 1.28) ÷ 11.52 = <b>88.9%</b>"]},
{id:"h2d3",q:"The third server added 50% more capacity. Waiting fell by…",opts:["About 50%, the same as the capacity added","Less than 50%","Far more than 50%","Nothing, because variability didn't change"],a:2,why:"From 11.5 to 1.3 minutes is about 89%. Waiting is very non-linear in utilization."},
{id:"h2d4",q:"Why is the reduction so much larger than the capacity added?",opts:["Variability falls","Waiting rises explosively as utilization approaches 100%, so moving away from it helps a lot","Arrival rate falls","Service time falls"],a:1}
],gens:[["hw2_reduce","% reduction in waiting from one more server"]]},

/* ===== LESSON 5 ===== */
{title:"Lesson 5 · Loss systems: customers who walk away",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>The idea</h3>
<p>If customers <b>won't wait</b>, there is no line. Some customers arrive while every server is busy, and they're <b>lost</b>. The question becomes: <i>what fraction is lost?</i></p></div>
<div class="lsec"><h3><span class="stepnum">2</span>Recipe (Erlang loss)</h3>
<div class="formula"><div class="eq">r = p ÷ a &nbsp;&nbsp;(how many servers' worth of work arrives)</div></div>
<div class="formula"><div class="eq">P(all m busy) = (r<sup>m</sup>/m!) ÷ (1 + r + r²/2! + … + r<sup>m</sup>/m!)</div><div class="why">💡 Or look it up in the Erlang loss table at the end of the HW: row = r, column = m. One server: P = r/(1+r).</div></div>
<div class="wex">Arrivals/hr = 60/a · <b>Lost/hr</b> = arrivals × P · <b>Served/hr</b> = arrivals × (1 − P)<br><b>Utilization</b> = served/hr × p ÷ (m × 60), using SERVED customers, not all arrivals.</div></div>
<div class="lsec"><h3><span class="stepnum">3</span>Worked example: 3 photo kiosks</h3>
<div class="wex">15-min sessions; arrivals every 5 min → r = 3. P = (27/6) ÷ (1 + 3 + 4.5 + 4.5) = 4.5/13 = <b>0.346</b><br>Arrivals 12/hr → lost 4.15/hr, served 7.85/hr · utilization = 7.85 × 15 ÷ 180 = <b>65.4%</b><br>Need at least 9 served/hr? m = 4 → P = 0.206 → served 9.53 ✔ → <b>4 kiosks</b></div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>r = a/p (upside down). Using all arrivals for utilization. Using the waiting-time formula when nobody waits. In loss systems the standard deviations don't matter, only the averages.</div>`,
qs:[
{id:"h2e1",q:"Food truck: 2 cooks, 10 min per order, customers every 5 min, leave if both busy. r = ?",ans:2,unit:"",tol:0.01,steps:["r = p/a = 10/5 = <b>2</b>"]},
{id:"h2e2",q:"Same truck. Probability both cooks are busy (%)?",ans:40,unit:"%",tol:0.5,hint:"(r²/2) ÷ (1 + r + r²/2).",steps:["(4/2) ÷ (1 + 2 + 2) = 2/5 = <b>40%</b>"]},
{id:"h2e3",q:"Same truck. Customers lost per hour?",ans:4.8,unit:"customers/hr",steps:["Arrivals 60/5 = 12/hr","12 × 0.4 = <b>4.8</b>"]},
{id:"h2e4",q:"Same truck. Utilization of the cooks (%)?",ans:60,unit:"%",tol:0.5,hint:"Use the customers actually served.",steps:["Served = 12 × 0.6 = 7.2/hr","7.2 × 10 = 72 min of work ÷ (2 × 60) = <b>60%</b>"]},
{id:"h2e5",q:"One tour guide; a tour takes 6 min; people arrive every 12 min and leave if the guide is busy. Tours per hour?",ans:3.33,unit:"tours/hr",tol:0.03,steps:["r = 0.5 → P = 0.5/1.5 = 1/3","Arrivals 5/hr × (2/3) = <b>3.33</b>"]},
{id:"h2e6",q:"Kiosks (r = 3). Minimum number of kiosks to serve at least 10.5 customers/hr (arrivals 12/hr)?",ans:5,unit:"kiosks",tol:0.01,hint:"Try m = 4, 5, … and compute served = 12 × (1 − P).",steps:["m = 4: P = 0.206 → 9.53 ✘","m = 5: P = 0.110 → 10.68 ✔ → <b>5</b>"]},
{id:"h2e7",q:"The case says 'anyone who arrives while all printers are busy walks away.' Which tool do you use?",opts:["The waiting-time formula","The Erlang loss formula / table","Little's Law only","Process capability"],a:1}
],gens:[["hw2_loss","Loss system: lost / served / utilization"],["loss_p","Probability all servers busy"]]},

/* ===== LESSON 6 ===== */
{title:"Lesson 6 · Process capability and % defective",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>The idea</h3>
<p>Outputs vary (normal distribution, mean μ, standard deviation σ). The customer sets <b>spec limits</b> (LSL, USL). Anything outside is a defect. <b>Capability</b> asks: how wide are the specs compared to the process's natural spread of 6σ?</p>
<div class="formula"><div class="eq">C<sub>p</sub> = (USL − LSL) ÷ 6σ &nbsp;&nbsp;&nbsp; C<sub>pk</sub> = min(USL − μ, μ − LSL) ÷ 3σ</div><div class="why">💡 Centered process → C<sub>p</sub> = C<sub>pk</sub>. Off-center → C<sub>pk</sub> is smaller.</div></div></div>
<div class="lsec"><h3><span class="stepnum">2</span>From capability to % defective</h3>
<div class="wex">z = (USL − μ) ÷ σ · one tail = 1 − Φ(z) · two-sided specs → P(defect) = 2 × one tail (if centered)<br>Excel: <code>=2*(1-NORM.S.DIST(z,TRUE))</code></div>
<table class="t" style="max-width:600px"><tr><th>z</th><td>1.5</td><td>2.0</td><td>2.5</td><td>3.0</td></tr><tr><th>one tail</th><td>0.0668</td><td>0.0228</td><td>0.00621</td><td>0.00135</td></tr><tr><th>C<sub>pk</sub> = z/3</th><td>0.5</td><td>0.67</td><td>0.83</td><td>1.0</td></tr></table></div>
<div class="lsec"><h3><span class="stepnum">3</span>How many to make to ship N good ones</h3>
<div class="formula"><div class="eq">units to make = N ÷ (1 − P(defect))</div><div class="why">💡 Bolts, mean 50, σ 0.4, specs 49–51: z = 2.5 → P = 1.24% → 100 ÷ 0.9876 = 101.26</div></div></div>`,
qs:[
{id:"h2f1",q:"Coffee bags: mean 500 g, σ = 4 g, specs 490–510 g. Cp?",ans:0.833,unit:"",tol:0.005,steps:["20 ÷ (6 × 4) = <b>0.833</b>"]},
{id:"h2f2",q:"Same bags. Fraction defective (%)?",ans:1.24,unit:"%",tol:0.03,hint:"z = 10/4; two tails.",steps:["z = 2.5 → one tail 0.00621","× 2 = 0.0124 = <b>1.24%</b>"]},
{id:"h2f3",q:"Same bags. How many must be filled to ship 1,000 conforming bags?",ans:1012.58,unit:"bags",tol:0.3,steps:["1,000 ÷ (1 − 0.0124) = <b>1,012.6</b>"],why:"1,000 × 1.0124 = 1,012.4 is close but not exact. The right operation is to divide by the yield."},
{id:"h2f4",q:"The mean drifts to 504 g (σ still 4, specs 490–510). Cpk?",ans:0.5,unit:"",tol:0.005,steps:["min(510 − 504, 504 − 490) = 6","6 ÷ (3 × 4) = <b>0.5</b>"]},
{id:"h2f5",q:"Mean 10.0, σ 0.1, specs 9.7–10.3. Fraction defective (%)?",ans:0.27,unit:"%",tol:0.01,steps:["z = 0.3/0.1 = 3 → one tail 0.00135","× 2 = <b>0.27%</b>"]}
],gens:[["hw2_cap","Capability & units to make"],["qual_cp","Cp or % defective"]]},

/* ===== LESSON 7 ===== */
{title:"Lesson 7 · Working backward: the σ you need",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>Recipe</h3>
<div class="wex">① Turn the target into a probability: "46 per 10,000" → 0.0046<br>② Centered, two-sided → <b>halve it</b>: 0.0023 per tail<br>③ z = NORM.S.INV(1 − 0.0023) = 2.83 (or read the z-table backward)<br>④ σ = (USL − μ) ÷ z</div>
<div class="wex"><b>Example:</b> mean 50, specs 49–51 → σ = 1 ÷ 2.83 = <b>0.353</b></div></div>
<div class="callout trap"><b>⚠️ Classic mistakes</b>Not halving (that gives a z that's too small and a σ that's too big). Using (USL − LSL) instead of (USL − μ). Forgetting "per 10,000".</div>`,
qs:[
{id:"h2g1",q:"Target: 124 defects per 10,000. Probability per tail (as a decimal)?",ans:0.0062,unit:"",tol:0.0001,steps:["124/10,000 = 0.0124","÷ 2 = <b>0.0062</b>"]},
{id:"h2g2",q:"From the z-table, which z has a one-tail probability of 0.0062?",ans:2.5,unit:"",tol:0.02,steps:["1 − Φ(2.5) = 0.00621 → <b>z = 2.5</b>"]},
{id:"h2g3",q:"Mean 500, specs 490–510, same target (124 per 10,000). Required σ?",ans:4,unit:"g",tol:0.05,steps:["σ = (510 − 500) ÷ 2.5 = <b>4</b>"]},
{id:"h2g4",q:"Target: 456 defects per 10,000, mean 20, specs 18–22. Required σ? (hint: one tail ≈ 0.0228)",ans:1,unit:"",tol:0.02,steps:["0.0456 ÷ 2 = 0.0228 → z = 2.0","σ = 2 ÷ 2 = <b>1.0</b>"]},
{id:"h2g5",q:"To cut defects further with the same specs and mean, σ must…",opts:["increase","decrease","stay the same","it depends on the control limits"],a:1}
],gens:[["hw2_sigma","Required σ for a defect target"]]},

/* ===== LESSON 8 ===== */
{title:"Lesson 8 · Concepts: spec limits, control limits, gaming the index",intro:`
<div class="lsec"><h3><span class="stepnum">1</span>Two kinds of limits</h3>
<table class="t" style="max-width:640px"><tr><th></th><th>Spec limits</th><th>Control limits</th></tr>
<tr><td>Set by</td><td>Customer or design</td><td>Calculated from the process's own data</td></tr>
<tr><td>Question</td><td>Is the unit acceptable?</td><td>Is the process stable (only normal variation)?</td></tr>
<tr><td>In C<sub>p</sub>/C<sub>pk</sub>?</td><td><b>Yes</b></td><td><b>No</b></td></tr></table></div>
<div class="lsec"><h3><span class="stepnum">2</span>Real improvement vs a better-looking number</h3>
<p><b>Real:</b> reduce σ, or center the mean. Fewer bad parts.<br><b>Cosmetic:</b> redefine the specs. The formula's numerator changes, so the index moves, but every part is exactly as before (and the customer may not accept it).</p></div>`,
qs:[
{id:"h2h1",q:"Control limits are…",opts:["set by the customer","computed from the process's own variation","the same as spec limits","part of the Cp formula"],a:1},
{id:"h2h2",q:"The customer demands TIGHTER specs; the process is unchanged. Cp…",opts:["rises","falls","stays the same","can't tell"],a:1,why:"A smaller (USL − LSL) means a smaller Cp. The formula is mechanical in both directions."},
{id:"h2h3",q:"Which actions make the parts themselves better?",opts:["Tighten the control limits on the chart","Reduce σ","Widen the spec limits","Recalculate Cp more often"],a:1},
{id:"h2h4",q:"True or false: a process 'in statistical control' always meets its specs.",opts:["True","False"],a:1,why:"Stable ≠ good. A stable process with a large σ can produce many defects."}
]}
],
outro:`<div class="callout key"><b>✅ Ready for the real HW2 when…</b>you can get every lesson's questions right <u>without</u> opening the steps, and get 3 🎲 problems in a row right for each generator. Then do HW2 on your own: read each case, decide <b>which lesson</b> applies (wait vs walk away!), and use the Erlang table and the z-table from the HW.</div>
<p>Deeper lessons: <a href="#m/wait">WAIT</a> · <a href="#m/loss">LOSS</a> · <a href="#m/quality">QUALITY</a> · <a href="#m/multi">MULTI (yields)</a>. Printable version: <a href="../hw2-prep/">HW2 study guide (page + PDF)</a>.</p>`};
})();
