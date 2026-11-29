/* OIDD 6140 Innovation: course data (deadlines, links, steps, readings).
   Times are as listed on Canvas (your Canvas time zone). */
window.IN=window.IN||{};
(function(){
const C="https://canvas.upenn.edu/courses/1963666", M=id=>C+"/modules/items/"+id;
IN.canvas=C;
IN.days=[
 {id:"sun",name:"Sun 11/29",title:"Get ready (today)",date:"2026-11-29",color:"#6b46c1"},
 {id:"mon",name:"Mon 11/30",title:"Day 1 · Intro to Innovation & Idea Generation",date:"2026-11-30",color:"#0f7b6c"},
 {id:"tue",name:"Tue 12/1",title:"Day 2 · Opportunity Evaluation, Business Models, Pitches",date:"2026-12-01",color:"#2a63c7"},
 {id:"wed",name:"Wed 12/2",title:"Day 3 · Product-Market Fit, Concept Pitches, Risks",date:"2026-12-02",color:"#b7791f"},
 {id:"thu",name:"Thu 12/3",title:"Day 4 · Investor Pitches",date:"2026-12-03",color:"#c0392b"}
];
/* kind: graded | ungraded | prep | class */
IN.tasks=[
// ---------- SUNDAY: prep ----------
{id:"t_agree",day:"sun",kind:"graded",pts:1,due:"2026-11-30T12:30",title:"Submit “I agree” on Course Policies & Grading",link:M(38697245),
 why:"1 point, takes 1 minute. Canvas says Mon 12:30 PM (the syllabus says 2 PM); go by the earlier time and just do it now.",
 steps:["Open the Canvas assignment (button above).","Skim the policies (the summary is in Readings → Course Policies).","Type <b>I agree</b> in the text box and submit.","Check it off here ✅"]},
{id:"t_photo",day:"sun",kind:"prep",title:"Add a current photo to your Canvas profile",link:"https://canvas.upenn.edu/profile",
 why:"The professor asked for it to learn names.",steps:["Canvas → Account → Profile → upload a clear headshot."]},
{id:"t_survey",day:"sun",kind:"prep",due:"2026-11-30T12:30",title:"Complete the pre-course survey",link:C,
 why:"Listed in the syllabus under “Before Monday”. Find it on the Canvas course home/announcements.",steps:["Open the course on Canvas → look for the survey link (Home/Announcements/Modules).","Fill it in and submit."]},
{id:"t_tools",day:"sun",kind:"prep",title:"Set up AI + prototyping tools",link:C,
 why:"The course uses Generative AI and vibe-coding every day. Have it working before class.",
 steps:["Confirm ChatGPT access through Wharton (log in once).","Activate the prototyping tool(s) listed on Canvas.","Build a tiny test page or mockup (5 minutes; any topic) so you know the tool works.","Save your logins somewhere you'll find them in class."]},
{id:"t_ideaspark_acc",day:"sun",kind:"prep",title:"Accept your IdeaSpark invitation & explore",link:M(38697265),
 why:"You'll enter your best 5 ideas there Tuesday by noon (10 pts) and rate 100 ideas (9 pts).",steps:["Find the IdeaSpark invitation email / open IdeaSpark from Canvas.","Set up your account.","Click around: where do you submit an idea? where do you rate?"]},
{id:"t_interviewees",day:"sun",kind:"prep",title:"Line up 3–5 real people to interview Tuesday evening",
 why:"Customer Discovery (due Wed 9 AM) needs real interviews, and the syllabus says to arrange access before class.",
 steps:["List people you can actually reach Tue evening (colleagues, friends, clients, LinkedIn).","Message them now: “Could I ask you 15 minutes of questions Tuesday evening about how you handle X?”","Note who said yes in Notes below."]},
{id:"t_blogs",day:"sun",kind:"ungraded",due:"2026-11-30T14:00",title:"Add Blogs (ungraded) + follow innovation sources",link:M(38697246),
 why:"Follow TechCrunch, Springwise, VentureBeat: great idea triggers for Monday night.",steps:["Open the Canvas item and do what it asks.","Bookmark: techcrunch.com · springwise.com · venturebeat.com"]},
{id:"t_newideas",day:"sun",kind:"ungraded",due:"2026-11-30T14:00",title:"New Business Ideas (ungraded): start a list",link:M(38697247),
 why:"Head start on Opportunity Generation I. Prefer ideas testable with little money, reachable customers, no novel tech.",
 steps:["Open the Canvas item.","Jot 5 raw problems you've noticed this week in the 💡 Ideas tab (don't polish).","Submit on Canvas if it asks for anything."]},
{id:"t_logistics",day:"sun",kind:"prep",title:"Calendar, WiFi, name card",why:"Odd deadline times; laptops away in class; attention checks at the start.",
 steps:["Click “📅 Add all deadlines to my calendar” on the Dashboard tab.","Set up classroom WiFi on your laptop/phone.","Pack your name card. Plan to arrive early."]},
// ---------- MONDAY ----------
{id:"m_read",day:"mon",kind:"prep",title:"(Optional) 15-min skim of Day 1 readings",why:"Fun readings, not graded. The triggers in them power tonight's assignment.",
 steps:["Readings tab → Why Not? (4 tools) and Ideas Are Dimes a Dozen (how to prompt AI).","Write down the 4 tools: WWCD · Internalization · Translation · Symmetry."]},
{id:"m_class",day:"mon",kind:"class",due:"2026-11-30T14:00",title:"Class Day 1: The Fairy Tales of Entrepreneurship + Opportunity Generation I",
 why:"Be on time (attention checks). Laptop away unless asked.",steps:["Arrive 10 min early with name card.","Note the triggers the professor gives: write them in Notes.","Note anything about IdeaSpark and tomorrow's timeline."]},
{id:"m_og1",day:"mon",kind:"graded",pts:5,due:"2026-12-01T09:00",title:"Opportunity Generation I: 10+ ideas, 5+ triggers",link:M(38697252),
 why:"5 pts. 1 minute late = 0. Do it tonight, submit before bed.",
 steps:["💡 Ideas tab → set “Set I”. Start with YOUR observations: what bugs you, colleagues, customers?",
 "Pick 5+ triggers (e.g., WWCD, Internalization, Translation, Symmetry, a trend from TechCrunch/Springwise). Use a SEPARATE AI prompt per trigger (copy the prompt from the Ideas tab).",
 "Generate several varied batches; delete duplicates; keep the strongest 10–12.",
 "For each: title, trigger, need, solution, novel element, and a 50-word engaging description (the word counter helps).",
 "Favor ideas testable fast with reachable customers and little money.",
 "Click “Copy Set I for Canvas”, paste into the assignment, submit. ✅"]},
// ---------- TUESDAY ----------
{id:"tu_og2",day:"tue",kind:"graded",pts:5,due:"2026-12-01T12:00",title:"Opportunity Generation II: 10+ more ideas, 5+ BUSINESS-MODEL triggers",link:M(38697254),
 why:"5 pts. Total ≥ 20 ideas. Business-model triggers = change WHAT / WHEN / WHO / WHY (Girotra & Netessine), customers, payers, timing, incentives.",
 steps:["💡 Ideas tab → “Set II”. Use the business-model trigger list (What/When/Who/Why + payer, timing, offering, incentive).","One AI prompt per trigger; de-duplicate; refine.","Title + 50-word description (need, solution, novel element) for each.","Copy Set II for Canvas → submit by noon."]},
{id:"tu_is5",day:"tue",kind:"graded",pts:10,due:"2026-12-01T12:00",title:"IdeaSpark: submit your best 5 ideas (separately)",link:M(38697264),
 why:"10 pts. If you enter more than 5, you must rate 20× the number you submit.",steps:["⭐ Star your top 5 in the Ideas tab.","Enter each one separately in IdeaSpark.","Screenshot confirmation."]},
{id:"tu_rate",day:"tue",kind:"graded",pts:9,due:"2026-12-01T13:25",title:"IdeaSpark: rate at least 100 ideas (over lunch)",link:M(38697266),
 why:"9 pts, due 1:25 PM. Wisdom of crowds works only if you judge independently. Rate honestly and fast.",steps:["Eat first (5 min).","Set a 30-min timer; rate ~4 ideas/min.","Note 2–3 classmates' ideas you like (possible partners)."]},
{id:"tu_pitchslide",day:"tue",kind:"graded",pts:15,due:"2026-12-01T14:25",title:"Opportunity Pitch: ONE slide PDF (16:9) + 55-second pitch",link:M(38697267),
 why:"15 pts. Exactly one slide, PDF 16:9, your name + opportunity name, one strong visual, very little text, nothing smaller than 24 pt, no animation.",
 steps:["Pick ONE opportunity using IdeaSpark feedback + your judgment.","🎤 Pitch tab → fill customer & problem → solution → why it fits / why now (≈130 words).","Make the single slide (one big visual). Export as PDF 16:9.","Submit on Canvas by 2:25 PM.","Rehearse 3× with the 55-second timer. Don't read."]},
{id:"tu_pitches",day:"tue",kind:"class",title:"Class: 78 pitches → vote → 39 advance → form pairs",link:M(38697269),
 why:"Be ready when the person before you starts. No Q&A. If your idea advances, recruit one partner whose idea didn't; if not, join a winner. Register teams before 4:10 PM.",
 steps:["Read “Class Logistics for Pitch Day” on Canvas.","Take notes on pitches you like (Notes box).","Vote as instructed.","Form/register your team of two immediately."]},
{id:"tu_interviews",day:"tue",kind:"graded",pts:5,due:"2026-12-02T09:00",title:"Customer Discovery: interview guide + REAL interview notes",link:M(38697276),
 why:"5 pts, due Wed 9 AM. Interviews Tuesday evening. AI persona answers are hypotheses, not evidence; report them separately.",
 steps:["🧰 Canvases → Interview guide: questions about recent behavior, workarounds, costs, frustrations (not “would you buy?”).","Interview several real customers/stakeholders (include buyers/approvers).","Write notes per interview in the template.","Discuss with partner: what surprised you, what changed, what's uncertain?","Submit questions + notes on Canvas before 9 AM."]},
// ---------- WEDNESDAY ----------
{id:"w_vpc",day:"wed",kind:"graded",pts:5,due:"2026-12-02T10:30",title:"Value Proposition Canvas (one per team, PDF)",link:M(38697277),
 why:"5 pts. One primary segment: jobs, pains, gains (concrete, measurable) ↔ benefits mapped to top needs. Revise after peer feedback.",
 steps:["🧰 Canvases → Value Proposition Canvas.","20 min initial design with partner.","Swap feedback with another team; revise; note what changed after interviews/feedback.","Export PDF (or clear photo → PDF) and submit."]},
{id:"w_bmc",day:"wed",kind:"graded",pts:5,due:"2026-12-02T12:00",title:"Business Model Canvas + unit economics (one per team, PDF)",link:M(38697286),
 why:"5 pts. Customer, payer, value prop, channels, activities, resources, partners, revenues, costs. Choose the unit, then: revenue, direct cost, contribution, CAC, payback.",
 steps:["🧰 Canvases → BMC; fill all 9 blocks.","Pick the unit (order / customer-month / transaction / account).","Unit-economics calculator → contribution, CAC, payback.","Swap feedback; revise; submit PDF by noon."]},
{id:"w_concept",day:"wed",kind:"graded",pts:15,due:"2026-12-02T13:25",title:"Concept Pitch deck: 120 seconds (over lunch)",link:M(38697291),
 why:"15 pts. Show progress: customer findings, value-prop changes, differentiation, monetization, key unit-economics assumptions. Visuals, not pasted canvases. Company + team names.",
 steps:["🎤 Pitch tab → Concept pitch outline.","Build 3–5 slides (animation/video allowed).","Decide who presents.","Rehearse with the 2:00 timer; submit by 1:25 PM."]},
{id:"w_class",day:"wed",kind:"class",title:"Class: 39 concept pitches → 20 teams advance → final teams of 3–4",
 why:"Register final teams during the 3:00–3:10 PM transition. Start the prototype/pilot plan in risk management.",steps:["Vote.","Join/recruit a final team.","Register the team 3:00–3:10 PM."]},
{id:"w_test",day:"wed",kind:"graded",pts:5,due:"2026-12-03T09:00",title:"Risk ranking + Test Card (one per final team)",link:M(38697293),
 why:"5 pts, due Thu 9 AM. Top 3 risks in your BMC → most important assumption → one cheap experiment: hypothesis, experiment, metric, success threshold.",
 steps:["🧰 Canvases → Test Card.","Rank top 3 risks; pick the riskiest assumption.","Design one low-cost experiment; set metric + threshold.","Peer feedback → revise → submit.","Overnight: start the prototype/pilot; split roles; seek first customer evidence."]},
// ---------- THURSDAY ----------
{id:"th_deck",day:"thu",kind:"graded",pts:20,due:"2026-12-03T13:25",title:"Investor Pitch deck (4 minutes) + prototype/demo",link:M(38697303),
 why:"20 pts, the biggest item. Centered on ONE experiment: need, solution, differentiation, business model, top risk, evidence. Ask for funds for the next step (no speculative forecast).",
 steps:["🎤 Pitch tab → Investor pitch outline (YC-style).","Prototype: webpage/app mockup/video: only what the test needs.","Report actual results, what you learned, next experiment/pivot. Separate evidence from plans.","Embed videos (play on click), verify claims, team names.","Rehearse within 4:00; submit by 1:25 PM."]},
{id:"th_class",day:"thu",kind:"class",title:"Class: 20 investor pitches (1:30–3:00) + wrap-up",
 why:"Be ready when the previous team starts. Evaluate others and allocate your simulated $10,000.",steps:["Arrive early; know your slot.","Pitch.","Fill the survey + allocate $10k.","Wrap-up 3:00–3:30: ISP options if you want to continue."]}
];
/* idea triggers */
IN.triggers={
 I:[["WWCD: What would Croesus do?","How would someone with unlimited money solve this? Then deliver 99% of the benefit for 1% of the cost."],
    ["Internalization: Why don't you feel my pain?","Find a choice that hurts others more than it helps the decision-maker; make the decider feel the cost."],
    ["Translation: Where else would it work?","Move a proven solution from one industry/context to another and adapt it."],
    ["Symmetry: Would flipping it work?","Reverse price, default, timing, or roles (who pays, who decides, who does the work)."],
    ["Personal pain point","Something that bugged you, your team or your customers this month."],
    ["Trend (TechCrunch / Springwise / VentureBeat)","A new technology, regulation or behavior → who now has a new problem or option?"],
    ["AI-native redesign","A workflow that's slow because of human paperwork/coordination; redesign it around AI (not a mere “LLM wrapper”)."],
    ["Underserved customer","A group ignored by current offers (age, location, profession, budget)."],
    ["Luxury → mass (or mass → luxury)","Bring a premium service to everyone, or a premium twist to a commodity."]],
 II:[["WHAT: change the offering","Bundle/unbundle, product → service, ownership → subscription/usage, reduce variety risk."],
    ["WHEN: change the timing of decisions","Postpone commitments until demand is known (pre-orders, made-to-order, Zara-style fast response)."],
    ["WHO: change who decides / carries risk","Move a decision to the party with better information or lower cost (marketplaces, consignment, user-generated)."],
    ["WHY: change incentives","Align incentives: pay-per-outcome, revenue sharing, “power by the hour”, guarantees."],
    ["Change the payer","Someone else pays (employer, advertiser, insurer, landlord, brand)."],
    ["Change the customer","Same product, new segment (B2C → B2B, consumers → SMBs)."],
    ["Change the revenue model","Freemium, usage-based, value-based pricing, commission, licensing."],
    ["Change the channel","Direct-to-consumer, via an existing platform, embedded in another product."],
    ["Asset-light / sharing","Use idle assets of others (peer-to-peer, rental, pooling)."]]
};
IN.aiPrompt=(trig,set)=>`You are helping me generate business opportunities for a Wharton innovation class.
Trigger to use: ${trig}.
${set==="II"?"Focus on BUSINESS-MODEL innovation (what is offered, when decisions are made, who decides/pays, why incentives work) in existing industries.":"Focus on new products and services."}
Constraints: testable within a week with reachable customers, little capital, no novel technology needed.
Persona: answer as a [pick one: nurse / small-restaurant owner / logistics manager / parent of toddlers / retired engineer / Gen-Z student].
Generate 15 ideas that are very different from one another. For each: Title; Customer need; Solution; Novel element; a 50-word engaging description.
Avoid generic “AI assistant for X” ideas unless the workflow redesign is the novelty.`;
/* readings */
IN.readings=[
 {day:"mon",title:"Course Policies & Grading (required)",link:M(38697245),tl:["1 min late = 0; no partial credit, no make-ups; only your advisor can approve exceptions.","Attend every session; attention checks in the first minutes; laptops/phones away.","Score = simple sum of points (total 100), curved. Presentations graded by peers + professor.","Teams: alone → pairs → teams of 3–4. Survivors recruit; eliminated ideas join a survivor.","Ideas belong to whoever submits them. AI use is unrestricted (verify facts!)."]},
 {day:"mon",title:"Future of AI: Perspectives for Startups (Google Cloud)",link:M(38697242),tl:["Build specialized applications; don't be a mere LLM wrapper.","Agents are coming but slower than hype (reasoning, infrastructure, last mile).","Moats: proprietary data, network effects, deep workflow integration.","Price by usage/value, not per seat; you compete with the incumbent's business model.","Test: when a new model ships, are you happy (good) or sad (too close to model limits)?"]},
 {day:"mon",title:"J.P. Morgan Startup Insights H1 2026",link:M(38762091),tl:["VC money near 2021–22 peak but concentrated in mega-rounds.","Median seed $3.0M, Series A $20M; ~21–23% dilution per round.","SF dominates; manufacturing & robotics are rising (AI share of manufacturing VC 8% → 56%).","Benchmark against median deals; budget AI compute."]},
 {day:"mon",title:"Deloitte Tech Trends 2026",link:M(38762090),tl:["2026 = AI from experiments to measurable results.","5 trends: physical AI, agents reality check (11% in production), infrastructure costs, AI-native IT, AI cyber.","Winners redesign processes rather than just automating them.","Signals: GEO (optimizing for AI answers) overtaking SEO; edge AI; AI wearables."]},
 {day:"mon",title:"Where the best and worst ideas come from (MIT SMR)",link:"https://www.dropbox.com/s/vcirq2j169cpa1l/02-MIT%2BSMR-Interview.pdf?dl=0",tl:["Hybrid brainstorming (alone first, then group) → more and better ideas on average.","Groups vary more → sometimes the single best idea, but they're bad at picking their own best ideas.","Separate idea GENERATION from EVALUATION (that's what IdeaSpark does).","In innovation the extremes (best ideas) matter, not the average."]},
 {day:"mon",title:"Good Ideas and How to Generate Them (Why Not?, ch. 2)",link:"https://www.dropbox.com/s/tkngr2bk8tpnoj9/02-ch2-from-Why-Not.pdf?dl=0",tl:["Two routes: problem → solution, and solution → problem.","WWCD (What would Croesus do?): rich-person solution at 1% of the cost (airline callbacks).","Internalization (Why don't you feel my pain?): make the decider bear the cost (LoJack).","Translation (Where else would it work?): Spin Pop motor → $5 Spinbrush (sold to P&G for $475M).","Symmetry (Would flipping it work?): Priceline, opt-out defaults. Courage to try the silly-looking flip."]},
 {day:"mon",title:"Could anyone have thought of Hotmail? (Po Bronson)",link:"https://www.u-cursos.cl/ingenieria/2008/1/EI2A1/25/material_docente/bajar?id_material=159949",tl:["Not uploaded: open the link. Theme: great ideas often look obvious in hindsight; execution and timing matter."]},
 {day:"mon",title:"Ideas are Dimes a Dozen: LLMs for Idea Generation (SSRN)",link:"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4526071",tl:["GPT-4 ideas beat MBA students' ideas: purchase intent 40% (humans) vs 46% (GPT-4) vs 49% (GPT-4 with good examples).","Of the top 40 ideas, only 5 were human: AI ideas ≈7× more likely in the top 10%.","But AI ideas are ~2× more similar to each other (low diversity).","Fixes: several models, random personas, random constraints, step-by-step reasoning, humans pick the problem. Generate many."]},
 {day:"tue",title:"How to Build Risk into Your Business Model / Four Paths to BMI (Girotra & Netessine, HBR)",link:"https://hbr.org/2014/07/four-paths-to-business-model-innovation",tl:["A business model = a set of decisions: WHAT is offered, WHEN decisions are made, WHO makes them, WHY (incentives).","Business-model innovation = changing one of those to reduce information risk or incentive risk.","WHEN: postpone decisions until better information (pre-orders, fast fashion).","WHO: move the decision to whoever has better info/lower cost (marketplaces).","WHY: align incentives (outcome-based pricing, revenue sharing: Blockbuster & studios)."]},
 {day:"tue",title:"The Risk-Driven Business Model (Girotra & Netessine, book; summary from public sources)",link:"https://www.amazon.com/Risk-Driven-Business-Model-Questions-Company/dp/B01MTISDU7/",tl:["Core claim: lasting business-model innovation comes from reducing risk and inefficiency in an industry's decisions, not just new tech.","Four questions define a company: What? (offering/portfolio) · When? (timing/sequence of decisions) · Who? (decision rights & risk bearer) · Why? (incentives & payment).","Use each question as a trigger: “what if we decided this LATER / let SOMEONE ELSE decide / PAID differently / OFFERED less variety?”","Great for Opportunity Generation II: name the question you changed as your trigger."]},
 {day:"tue",title:"The Most Important AI Model Is the Business Model (Madrona)",link:"https://www.madrona.com/the-most-important-ai-model-is-the-business-model/",tl:["Open the link. Theme: in AI, how you charge (usage, outcomes) and capture value matters more than the model you use."]},
 {day:"tue",title:"The Importance of the Raw Idea: Sow's Ear Hypothesis (Kornish & Ulrich)",link:"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2035643",tl:["Tests whether the quality of the raw idea predicts later success: it does. Starting with better raw ideas matters (“you can't make a silk purse from a sow's ear”).","Implication: generate many ideas and select carefully before investing."]},
 {day:"tue",title:"The Wisdom of Crowds (Surowiecki; summary from public sources)",link:"https://www.amazon.com/Wisdom-Crowds-James-Surowiecki/dp/0385721706",tl:["Groups' aggregated judgments often beat individual experts (Galton's ox: 787 guesses averaged 1,197 lb vs actual 1,198).","Works only with 4 conditions: DIVERSITY of opinion, INDEPENDENCE, DECENTRALIZATION, and a way to AGGREGATE.","Fails with herding/information cascades, homogeneity, centralization.","For class: rate IdeaSpark ideas independently and honestly; that's why the crowd vote can pick winners."]},
 {day:"tue",title:"How to Use AI to Do Stuff (Ethan Mollick)",link:"https://www.oneusefulthing.org/p/how-to-use-ai-to-do-stuff-an-opinionated",tl:["Use a frontier model; give it context and a role; iterate in conversation; verify facts.","Use AI for ideas, critique, drafts, visuals, code/prototypes."]},
 {day:"tue",title:"Pitching: Elevator pitch (HBR), media-trainer tips, 7 sins of storytelling (First Round)",link:"https://hbr.org/2018/10/the-art-of-the-elevator-pitch",tl:["Start with the customer's problem in a vivid moment; one clear message.","Rehearse until natural; don't read; end with a crisp line.","Avoid jargon, feature lists, and burying the point."]},
 {day:"tue",title:"Edward Tufte (Wikipedia)",link:"http://en.wikipedia.org/wiki/Edward_Tufte",tl:["Data-ink ratio: remove chartjunk; let the visual carry the message. Perfect for your one-slide pitch."]},
 {day:"tue",title:"Customer discovery: interviews handbook, AI tools, user-interview video",link:"https://www.growthramp.io/articles/customer-discovery-interviews",tl:["Ask about past behavior (“Tell me about the last time…”), not hypotheticals (“Would you buy…?”).","Probe workarounds, money/time spent, frustrations. Listen more than you talk.","Talk to buyers/approvers too, not just users."]},
 {day:"wed",title:"Value Proposition Design (Osterwalder) + Jobs to Be Done (Christensen)",link:"https://hbr.org/ideacast/2016/12/the-jobs-to-be-done-theory-of-innovation",tl:["Customer profile: jobs, pains, gains. Value map: products, pain relievers, gain creators → fit.","JTBD: customers “hire” products to get a job done (the milkshake example)."]},
 {day:"wed",title:"Business Model Generation + Unit Economics + profitability",link:"https://www.strategyzer.com/library/business-model-generation",tl:["9 blocks: segments, value prop, channels, relationships, revenue, resources, activities, partners, costs.","Unit economics: revenue per unit − direct cost = contribution; CAC; payback = CAC ÷ monthly contribution; LTV."]},
 {day:"wed",title:"Lean Startup (Blank, HBR) + online experiments + prototyping resources",link:"https://hbr.org/2013/05/why-the-lean-start-up-changes-everything",tl:["Hypotheses, not plans: get out of the building, test the riskiest assumption with an MVP, pivot or persevere.","Online A/B tests are cheap and powerful. Build only what the test needs."]},
 {day:"thu",title:"Investor pitch: YC seed deck, Paul Graham, LinkedIn → Greylock, equity, funding",link:"https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck",tl:["YC deck: problem, solution, traction/evidence, why now, market, team, the ask.","Show evidence over forecasts; ask for funds for the next experiment.","Equity allocation page on Canvas covers splitting founder equity."]}
];
})();
