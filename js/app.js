/* SIS6117 Learning Lab: engine (router, quizzes, mocks, papers, calculation lab) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const T = id => TOPICS.find(t => t.id === id);
const store = {
  get(k, d) { try { const v = localStorage.getItem("sis6117lab:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("sis6117lab:" + k, JSON.stringify(v)); } catch (e) {} }
};
let PROG = store.get("progress", {});   // { topicId: { qIndex: chosenOptionIndex } }  option 0 is always the correct one
let BEST = store.get("best", {});       // { mockN: percent }
const saveProg = () => { store.set("progress", PROG); paintRings(); };

/* ---------- question objects ---------- */
const ALL = [];
TOPICS.forEach(t => (BANK[t.id] || []).forEach((r, i) => ALL.push({ id: t.id + ":" + i, topic: t.id, i, src: r[0], q: r[1], opts: [r[2], r[4], r[5], r[6]], why: r[3] })));
const byTopic = id => ALL.filter(q => q.topic === id);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(a, r = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* fixed mock tests: every question of the bank is used exactly once across the mocks */
const NM = 20;
const MOCKS = (() => {
  const r = rng(6117), per = TOPICS.map(t => shuffle(byTopic(t.id), r)), each = 40 / TOPICS.length;
  return Array.from({ length: NM }, (_, m) => shuffle(per.flatMap(p => Array.from({ length: each }, (_, k) => p[(m * each + k) % p.length])), rng(100 + m)));
})();

/* ---------- small UI helpers ---------- */
const IC = { pin: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/></svg>',
  file: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/></svg>',
  target: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>' };
const srcTag = s => `<span class="tag src" title="Source in your module folder">${IC.file}${esc(s)}</span>`;
const topTag = id => { const t = T(id); return `<span class="tag" style="--t:var(${t.c})">${IC.pin}${esc(t.sess)} · ${esc(t.name)}</span>`; };
function block(kind, title, body, extra = "", tags = "") {
  return `<section class="block"><div class="block-head"><h2><span class="kind">${kind}</span>${title}</h2>${extra}</div>${tags ? `<div class="tags">${tags}</div>` : ""}${body}</section>`;
}
function heroHTML(code, kicker, title, one, outcome) {
  return `<header class="hero"><div><div class="hero-kicker"><span class="pill" style="color:var(--t)">${code}</span>${kicker}</div><h1>${title}</h1><p class="one">${one}</p>${outcome ? `<p class="outcome">${IC.target}<span><b style="color:var(--ink)">Learning outcome (module catalogue):</b> ${esc(outcome)}</span></p>` : ""}</div><div class="hero-code" aria-hidden="true">${code}</div></header>`;
}
const seg = (id, opts, sel) => `<div class="seg" id="${id}" role="group">${opts.map(o => `<button data-v="${o[0]}" aria-pressed="${String(o[0]) === String(sel)}">${o[1]}</button>`).join("")}</div>`;
function onSeg(id, fn) { const el = document.getElementById(id); if (!el) return; el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", el).forEach(x => x.setAttribute("aria-pressed", x === b)); fn(b.dataset.v); }); }
function topicScore(id) { const bank = byTopic(id), p = PROG[id] || {}; const done = Object.keys(p).length, right = Object.values(p).filter(v => v === 0).length; return { total: bank.length, done, right }; }

/* ---------- the quiz component: nothing is revealed until an option is chosen ---------- */
function qHTML(q, n, total) {
  const order = shuffle([0, 1, 2, 3]);
  return `<div class="q" data-id="${q.id}"><div class="q-top"><span class="q-n">Q${n} / ${total}</span><span class="tags">${topTag(q.topic)}${srcTag(q.src)}</span></div>
    ${q.ctx ? `<div class="mini ctx">${q.ctx}</div>` : ""}<h3>${esc(q.q)}</h3>
    <div class="opts">${order.map((oi, k) => `<button class="opt" data-oi="${oi}"><span class="l">${"ABCD"[k]}</span><span>${esc(q.opts[oi])}</span></button>`).join("")}</div>
    <div class="verdict qv" hidden></div></div>`;
}
/* opts: { instant, saved(q) -> chosen|undefined, onPick(q, oi), onChange() }  returns { answers, reveal(), stats() } */
function mountQuiz(container, qs, o) {
  const answers = {}; const map = Object.fromEntries(qs.map(q => [q.id, q]));
  function show(el, chosen) {
    const q = map[el.dataset.id], good = chosen === 0;
    $$(".opt", el).forEach(b => { const oi = +b.dataset.oi; b.disabled = true; b.removeAttribute("aria-pressed"); b.style.outline = ""; if (oi === 0) b.classList.add("right"); else if (oi === chosen) b.classList.add("wrong"); });
    const v = $(".qv", el); v.hidden = false; v.className = "verdict qv " + (chosen === undefined ? "mid" : good ? "ok" : "no");
    v.innerHTML = (chosen === undefined ? "<b>Not answered.</b> " : good ? "<b>✓ Correct.</b> " : "<b>✗ Wrong.</b> ") + `The answer is: <b>${esc(q.opts[0])}</b>` + (q.steps ? `<span class="ex"><b>Step by step</b><ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join("")}</ol></span>` : `<span class="ex">${esc(q.why)}</span>`);
    el.dataset.done = good ? "ok" : "no";
  }
  $$(".q", container).forEach(el => {
    const q = map[el.dataset.id]; const sv = o.saved && o.saved(q);
    if (sv !== undefined) { answers[q.id] = sv; show(el, sv); }
    el.addEventListener("click", e => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return;
      const oi = +b.dataset.oi; answers[q.id] = oi;
      if (o.instant()) show(el, oi);
      else $$(".opt", el).forEach(x => { const on = x === b; x.style.outline = on ? "2.5px solid var(--t)" : ""; x.setAttribute("aria-pressed", on); });
      o.onPick && o.onPick(q, oi); o.onChange && o.onChange();
    });
  });
  return { answers, reveal() { $$(".q", container).forEach(el => { if (!el.dataset.done) show(el, answers[el.dataset.id]); }); },
    stats() { const ids = qs.map(q => q.id); return { n: ids.length, done: ids.filter(i => answers[i] !== undefined).length, right: ids.filter(i => answers[i] === 0).length }; } };
}

/* ================= VIEWS ================= */
const VIEWS = {};
let TICK = null;
const NAV = [["mocks", "MCQ", "MCQ mock tests", "--c-mock", `${NM} tests × 40 MCQs, like the real test`], ["random", "RND", "Random mixed mock", "--c-mock", "new questions every time"], ["scen", "SCN", "Scenario mocks", "--c-ca", `${SCEN.length} cases, chapters mixed`], ["steps", "STP", "Step-by-step worked", "--c-ont", "calculations and diagrams"], ["calcq", "NUM", "Calculation drill", "--c-lab", "random numbers, full working"], ["papers", "WRT", "Written mock papers", "--c-paper", "4 × 10 marks, model answers"], ["drill", "DRL", "Custom drill", "--c-exam", "pick topics, random questions"], ["lab", "CAL", "Calculation lab", "--c-lab", "metrics, neuron, k-means, CNN"], ["cheat", "KEY", "Last-minute sheet", "--c-cheat", "everything on one page"]];

VIEWS.home = { c: "--c-home", html() {
  const tot = ALL.length, right = TOPICS.reduce((s, t) => s + topicScore(t.id).right, 0);
  return heroHTML("6117", `<span class="tag">${IC.pin}MSc AI · UoM · 2026/27 · Semester I</span>${srcTag("Modulle Catalog SIS 6117_2026.pdf")}`, "Machine Learning, ready for the test",
    `Ten chapters, one for each lecture week. Read the notes, then prove it: <b>${tot} multiple-choice questions</b>, <b>${NM} timed mock tests of 40 MCQs (the real test format)</b>, <b>${SCEN.length} scenario mocks</b>, unlimited <b>random mixed mocks</b> and <b>${PAPERS.length} written mock papers</b> with step-by-step answers. Answers stay hidden until you choose.`) +
  block("Start", "How to use this site", `<div class="grid3">
    <div class="mini"><span class="k">1 · Learn</span><p>Open a chapter. Every section names the lecture file and slides it comes from. Flip the key-word cards.</p></div>
    <div class="mini"><span class="k">2 · Check</span><p>Answer the chapter questions. Pick an option and the site tells you right or wrong, shows the correct answer and explains why.</p></div>
    <div class="mini"><span class="k">3 · Test</span><p>Work the step-by-step examples, drill the calculations with random numbers, then sit the timed mocks and written papers.</p></div></div>
    <div class="score"><div class="bar"><i style="width:${tot ? right / tot * 100 : 0}%"></i></div><span class="mono">${right} / ${tot} chapter questions answered correctly</span></div>`) +
  block("Chapters", "The ten chapters", `<div class="map">${TOPICS.map(t => { const s = topicScore(t.id); return `<a class="tile" href="#t/${t.id}" style="--tc:var(${t.c})"><span class="tag">${esc(t.sess)}</span><b>${t.name}</b><span>${s.right}/${s.total} correct</span></a>`; }).join("")}</div>`) +
  block("Practice", "Test yourself", `<div class="map">${NAV.map(n => `<a class="tile" href="#${n[0]}" style="--tc:var(${n[3]})"><span class="tag">${n[1]}</span><b>${n[2]}</b><span>${n[4]}</span></a>`).join("")}</div>`) +
  block("Check", "Module catalogue coverage", TB(["Catalogue item (outline syllabus / module map)", "Where it is on this site"], [
    ["Fundamentals of machine learning; Introduction to ML (week 1)", '<a href="#t/intro">Chapter 1</a>'],
    ["Python for ML; Tools (week 2)", '<a href="#t/py">Chapter 2</a>: NumPy, pandas, scikit-learn, pre-processing'],
    ["Supervised learning; Regression; Support vector machines; Evaluation metrics (week 3)", '<a href="#t/sup">Chapter 3</a>: regression models, logistic regression, SVM, confusion matrix'],
    ["Boosting techniques; Bagging, boosting, Random Forest (week 4)", '<a href="#t/ens">Chapter 4</a>'],
    ["Unsupervised learning: agglomerative and divisive (week 5)", '<a href="#t/uns">Chapter 5</a>: K-means, PCA, hierarchical clustering'],
    ["Hidden Markov models; Bayesian networks; Markov models (week 6)", '<a href="#t/hmm">Chapter 6</a>'],
    ["Neural networks: perceptron, feed-forward, recurrent; ANN single layer (week 7)", '<a href="#t/ann">Chapter 7</a>'],
    ["Back-propagation; perceptron and training rules; activation functions; regularisation; optimiser", '<a href="#t/dl">Chapter 8</a>'],
    ["Deep learning: methodology and applications; case studies", '<a href="#t/cnn">Chapter 9</a>: cross-entropy, CNNs, applications'],
    ["LLM, Generative AI", '<a href="#t/llm">Chapter 10</a>'],
    ["All 4 learning outcomes", "Quoted at the top of each chapter page"]]), "", srcTag("Modulle Catalog SIS 6117_2026.pdf")) +
  block("Facts", "What the module catalogue says about the assessment", TB(["Item", "Detail"], [
    ["Test", "<b>40 multiple-choice questions only.</b> It counts for 60% of the module; assignments 40% (Assignment 1: 15%, Assignment 2: 25%)."],
    ["How to practise", 'Every <a href="#mocks">MCQ mock test</a> has exactly 40 questions, 4 from each chapter, like the real test. The <a href="#random">random mixed mock</a> is also 40 questions.'],
    ["Lecturer", "Dr M. Heenaye-Mamode Khan; several slide sets are by Dr Ammar Belatreche."],
    ["Chapter order", "The site follows the lecture files (weeks 1 to 10). The catalogue's module map lists the same topics in a slightly different order (generative AI in week 8, deep learning in weeks 9 and 10)."],
    ["Topics with no slide content", "Agglomerative / divisive clustering, Bayesian networks, regularisation and optimisers are named in the catalogue but barely in the slides. Those sections use standard definitions and are marked with a source note."]]),
    "", srcTag("Modulle Catalog SIS 6117_2026.pdf"));
} };

VIEWS.t = { html(id) {
  const t = T(id); if (!t) return VIEWS.home.html();
  const bank = byTopic(id), sets = Math.ceil(bank.length / 10);
  return heroHTML(t.code, topTag(id) + srcTag(t.src) + `<span class="lec">Lecturer ${t.lec}</span>`, t.name, t.one, t.outcome) +
    THEORY[id].map(s => block("Learn", s.t, `<div class="th">${s.h}</div>`, "", srcTag(s.src))).join("") +
    block("Key words", "Flip to remember", `<div class="grid4">${CARDS[id].map(c => `<button class="flip" aria-pressed="false"><div class="flip-in"><div class="flip-f"><b>${esc(c[0])}</b><small>TAP TO FLIP</small></div><div class="flip-b">${esc(c[1])}</div></div></button>`).join("")}</div>`) +
    block("Quiz", `Check yourself: ${bank.length} questions`, `<p class="lead">Choose an answer. Only then does the site show whether you were right, the correct answer and the reason. Your answers are saved on this device.</p>
      <div class="score"><div class="bar"><i id="tq-bar"></i></div><span class="mono" id="tq-txt"></span><button class="btn" id="tq-reset">Reset this chapter</button></div>
      ${seg("tq-set", Array.from({ length: sets }, (_, i) => [i, `Set ${i + 1}`]), 0)}<div class="qwrap" id="tq"></div>
      <div class="row"><button class="btn primary" id="tq-next">Next set →</button><a class="btn" href="#mocks">Go to the mock tests</a></div>`);
}, mount(id) {
  const bank = byTopic(id); if (!bank.length) return; let cur = 0; const sets = Math.ceil(bank.length / 10);
  const paint = () => { const s = topicScore(id); $("#tq-bar").style.width = s.right / s.total * 100 + "%"; $("#tq-txt").textContent = `${s.right}/${s.total} correct · ${s.done}/${s.total} answered`; };
  const draw = () => { const qs = bank.slice(cur * 10, cur * 10 + 10); $("#tq").innerHTML = qs.map((q, k) => qHTML(q, cur * 10 + k + 1, bank.length)).join("");
    mountQuiz($("#tq"), qs, { instant: () => true, saved: q => (PROG[id] || {})[q.i], onPick: (q, oi) => { (PROG[id] = PROG[id] || {})[q.i] = oi; saveProg(); paint(); } });
    $$("#tq-set button").forEach((b, i) => b.setAttribute("aria-pressed", i === cur)); $("#tq-next").hidden = cur >= sets - 1; };
  onSeg("tq-set", v => { cur = +v; draw(); });
  $("#tq-next").onclick = () => { cur++; draw(); $("#tq-set").scrollIntoView({ behavior: "smooth", block: "start" }); };
  $("#tq-reset").onclick = () => { delete PROG[id]; saveProg(); draw(); paint(); };
  draw(); paint();
} };

VIEWS.mocks = { c: "--c-mock", html() {
  return heroHTML("MCQ", `<span class="tag">${IC.pin}Real test format: 40 MCQs · ${NM} fixed tests</span>`, "MCQ mock tests", `The real test is <b>40 multiple-choice questions</b>, so every mock here is exactly <b>40 MCQs: 4 from each of the ten chapters</b>, calculations included. A 40-minute clock runs and your best score is kept. Switch to "Exam style" to see the answers only at the end, like the real thing.`) +
    block("Tests", "Choose a test", `<div class="cardlist">${MOCKS.map((m, i) => `<a class="mcard" href="#mock/${i + 1}"><b>Mock test ${i + 1}</b><span>${m.length} questions · ${m.length} minutes</span><span class="best">${BEST[i + 1] !== undefined ? "Best: " + BEST[i + 1] + "%" : "Not attempted yet"}</span></a>`).join("")}</div>`) +
    block("More", "Want something different?", `<div class="row"><a class="btn primary" href="#random">Random mixed mock (new every time)</a><a class="btn primary" href="#scen">Scenario mocks</a><a class="btn" href="#drill">Build a custom drill</a><a class="btn" href="#papers">Written papers (4 × 10 marks)</a></div>`);
} };

function runTest(qs, title, minutes, bestKey, intro = "") {
  return { html: `<div class="mock-bar"><b>${title}</b><span class="clock" id="mk-clock"></span><span class="mono" id="mk-prog"></span>
      ${seg("mk-mode", [["instant", "Show answer after each question"], ["end", "Exam style: answers at the end"]], "instant")}
      <button class="btn primary" id="mk-end" style="margin-left:auto">Finish and mark</button></div>
    <div id="mk-res"></div>${intro}<div class="qwrap" id="mk">${qs.map((q, k) => qHTML(q, k + 1, qs.length)).join("")}</div>
    <div class="row"><button class="btn primary" id="mk-end2">Finish and mark</button></div>`,
  mount() {
    let mode = "instant", over = false, left = minutes * 60;
    const quiz = mountQuiz($("#mk"), qs, { instant: () => mode === "instant", onChange: () => { $$("#mk-mode button").forEach(b => b.disabled = true); paint(); } });
    const paint = () => { const s = quiz.stats(); $("#mk-prog").textContent = `${s.done}/${s.n} answered`; };
    const clock = () => { const c = $("#mk-clock"); if (!c) return; c.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; c.classList.toggle("low", left < 120); };
    function finish(timeUp) {
      if (over) return; over = true; clearInterval(TICK); quiz.reveal();
      const s = quiz.stats(), pct = Math.round(s.right / s.n * 100);
      if (bestKey && (BEST[bestKey] === undefined || pct > BEST[bestKey])) { BEST[bestKey] = pct; store.set("best", BEST); }
      const rows = TOPICS.map(t => { const q = qs.filter(x => x.topic === t.id); if (!q.length) return null; const r = q.filter(x => quiz.answers[x.id] === 0).length; return [t.name, `${r} / ${q.length}`, r === q.length ? "Strong" : r / q.length >= .6 ? "OK" : `<a href="#t/${t.id}">Revise this chapter</a>`]; }).filter(Boolean);
      $("#mk-res").innerHTML = block("Result", `${timeUp ? "Time is up. " : ""}You scored ${s.right} / ${s.n} (${pct}%)`, `<div class="verdict ${pct >= 70 ? "ok" : pct >= 50 ? "mid" : "no"}">${pct >= 70 ? "Good. Keep that level across all the mocks." : pct >= 50 ? "Nearly there. Revise the weak chapters below, then try the next mock." : "Go back to the chapter notes for the weak areas, then try again."}</div>${TB(["Chapter", "Score", ""], rows)}
        <div class="row"><button class="btn" id="mk-wrong">Show only the questions I got wrong</button><button class="btn" id="mk-all">Show all</button><a class="btn primary" href="#mocks">Other mock tests</a></div>`);
      $("#mk-wrong").onclick = () => $$("#mk .q").forEach(el => el.hidden = el.dataset.done === "ok");
      $("#mk-all").onclick = () => $$("#mk .q").forEach(el => el.hidden = false);
      $("#mk-end").hidden = $("#mk-end2").hidden = true; $("#mk-res").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onSeg("mk-mode", v => mode = v);
    $("#mk-end").onclick = $("#mk-end2").onclick = () => finish(false);
    clearInterval(TICK); TICK = setInterval(() => { left--; clock(); if (left <= 0) finish(true); }, 1000); clock(); paint();
  } };
}
let RUN = null;
VIEWS.mock = { c: "--c-mock", html(n) { n = +n; const qs = MOCKS[n - 1]; if (!qs) return VIEWS.mocks.html(); RUN = runTest(qs, `Mock test ${n}`, qs.length, n); return RUN.html; }, mount() { RUN && RUN.mount(); } };

let DR = { topics: TOPICS.map(t => t.id), n: 20, running: false };
VIEWS.drill = { c: "--c-exam", html() {
  if (DR.running) { const pool = shuffle(ALL.filter(q => DR.topics.includes(q.topic))).slice(0, DR.n); RUN = runTest(pool, "Custom drill", Math.max(5, pool.length), null); return RUN.html + `<div class="row"><button class="btn" id="dr-back">← New drill</button></div>`; }
  return heroHTML("DRL", `<span class="tag">${IC.pin}Random questions from the full bank</span>`, "Custom drill", "Pick the chapters you are weak on and how many questions you want. Every drill is a fresh random draw.") +
    block("Set up", "Build your drill", `<label class="f">Topics</label><div class="chips" id="dr-t">${TOPICS.map(t => `<button class="btn" data-id="${t.id}" aria-pressed="${DR.topics.includes(t.id)}" style="--t:var(${t.c})">${t.code} · ${t.name} (${byTopic(t.id).length})</button>`).join("")}</div>
      <label class="f">Number of questions</label>${seg("dr-n", [[10, "10"], [20, "20"], [40, "40"], [60, "60"]], DR.n)}
      <div class="row"><button class="btn primary" id="dr-go">Start drill</button></div>`);
}, mount() {
  if (DR.running) { RUN.mount(); $("#dr-back").onclick = () => { DR.running = false; route(true); }; DR.running = false; return; }
  $("#dr-t").onclick = e => { const b = e.target.closest("button"); if (!b) return; const id = b.dataset.id; DR.topics = DR.topics.includes(id) ? DR.topics.filter(x => x !== id) : DR.topics.concat(id); b.setAttribute("aria-pressed", DR.topics.includes(id)); };
  onSeg("dr-n", v => DR.n = +v);
  $("#dr-go").onclick = () => { if (!DR.topics.length) return; DR.running = true; route(true); };
} };

VIEWS.papers = { c: "--c-paper", html() {
  return heroHTML("WRT", `<span class="tag">${IC.pin}1 hour · 4 questions × 10 marks</span>`, "Written mock papers", "Write your answers on paper against the clock, then open each model answer and mark yourself. <b>Marks = points</b>: a 3-mark part wants three clear points.") +
    block("Revision class", "Sample papers from the revision class", `<p>The two sample question papers handed out in the revision class, with worked answers, plus extra AdaBoost calculation practice in the same style.</p><div class="cardlist">${PAPERS.map((p, i) => p.real ? `<a class="mcard" href="#paper/${i + 1}"><b>${p.name}</b><span>${p.tag}</span></a>` : "").join("")}</div>`) +
    block("Papers", "Choose a mock paper", `<div class="cardlist">${PAPERS.map((p, i) => p.real ? "" : `<a class="mcard" href="#paper/${i + 1}"><b>${p.name}</b><span>${p.qs.map(q => q.t.split("· ")[1]).join(" · ")}</span></a>`).join("")}</div>`) +
    block("Method", "How to score in a written answer", `<div class="th">${OL(["Read all four questions first and start with your strongest.", "Give one point per mark, each with a short reason or example.", "Use the words of the scenario in every point (the hospital, the insurer).", "For calculations write the formula, substitute, then give the result.", "Draw small labelled diagrams for pipelines and flows.", "Never leave a part blank: write the definition and one example."])}</div>`);
} };
VIEWS.paper = { c: "--c-paper", html(n) { const p = PAPERS[+n - 1]; if (!p) return VIEWS.papers.html();
  return `<div class="mock-bar"><b>${p.name}</b><span class="clock" id="pp-clock">60:00</span><button class="btn primary" id="pp-start">Start 60-minute timer</button><button class="btn" id="pp-show" style="margin-left:auto">Open all model answers</button></div>` +
    (p.note ? `<div class="verdict mid"><b>About this paper:</b> ${p.note}</div>` : "") +
    p.qs.map(q => block(q.m || "10 marks", q.t, (q.intro ? `<p>${q.intro}</p>` : "") + q.parts.map((pt, k) => `<div class="mq"><span class="mk">${pt[3] || `(${"abcdefgh"[k]})`} · ${pt[1]} mark${pt[1] > 1 ? "s" : ""}</span><div>${pt[0]}</div><details class="sol"><summary>Show model answer</summary><div class="th"><div class="ans">${pt[2]}</div></div></details></div>`).join(""))).join("") +
    `<div class="row"><a class="btn" href="#papers">← All papers</a>${+n < PAPERS.length ? `<a class="btn primary" href="#paper/${+n + 1}">Next paper →</a>` : ""}</div>`;
}, mount() {
  let left = 3600; const c = $("#pp-clock");
  $("#pp-start").onclick = () => { clearInterval(TICK); left = 3600; $("#pp-start").textContent = "Restart timer"; TICK = setInterval(() => { left--; c.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; c.classList.toggle("low", left < 300); if (left <= 0) { clearInterval(TICK); c.textContent = "Time is up"; } }, 1000); };
  $("#pp-show").onclick = () => $$("details.sol").forEach(d => d.open = true);
} };

VIEWS.cheat = { c: "--c-cheat", html() {
  return heroHTML("KEY", `<span class="tag">${IC.pin}All chapters</span>`, "Last-minute sheet", "The key words of every chapter on one page. If you can explain each line without looking, you are ready.") +
    TOPICS.map(t => `<div style="--t:var(${t.c})">${block(t.code, t.name, TB(["Term", "Meaning"], CARDS[t.id].map(c => [`<b>${esc(c[0])}</b>`, esc(c[1])])), `<a class="btn" href="#t/${t.id}">Open chapter</a>`)}</div>`).join("") +
    block("Formulas", "Calculations to know by heart", `<div class="th">${FX("Accuracy = (TP + TN) ÷ total &nbsp;·&nbsp; Precision = TP ÷ (TP + FP) &nbsp;·&nbsp; Recall = TP ÷ (TP + FN) &nbsp;·&nbsp; Specificity = TN ÷ (TN + FP)")}${FX("F score = 2 × precision × recall ÷ (precision + recall)")}${FX("Linear regression: y = p0 + p1·x &nbsp;·&nbsp; Cost J = (1 ÷ (2m)) × Σ(ŷ − y)²")}${FX("Sigmoid = 1 ÷ (1 + e^(−z)) &nbsp;·&nbsp; ReLU = max(0, z) &nbsp;·&nbsp; neuron: z = Σ wᵢxᵢ + bias")}${FX("Min-max: (x − min) ÷ (max − min) &nbsp;·&nbsp; Standardize: (x − mean) ÷ SD")}${FX("K-means: distance = √(Δx² + Δy²) &nbsp;·&nbsp; centroid = mean of the cluster's points")}${FX("HMM path: start × emission × transition × emission … &nbsp;·&nbsp; unknown state: add the cases")}${FX("Gradient descent: w ← w − η × gradient &nbsp;·&nbsp; Δw = η × δ × input")}${FX("Output δ = y(1 − y)(target − y) &nbsp;·&nbsp; hidden δ = y(1 − y) × w × δ(next)")}${FX("Cross-entropy: L = −( y·ln ŷ + (1 − y)·ln(1 − ŷ) )")}${FX("Convolution output = (n − f + 2p) ÷ s + 1 &nbsp;·&nbsp; Dense parameters = inputs × units + units")}</div>`);
} };

/* ---------- scenario mocks ---------- */
VIEWS.scen = { c: "--c-ca", html(n) {
  if (n !== undefined && SCEN[+n - 1]) { const sc = SCEN[+n - 1], qs = SCENQ.filter(q => q.sc === +n - 1).map(q => Object.assign({}, q, { ctx: null }));
    RUN = runTest(qs, `Scenario ${n}: ${sc.t}`, qs.length * 2, "s" + n, block("Scenario", sc.t, `<p class="lead" style="color:var(--ink)">${sc.s}</p><p class="note">Every question below is about this organisation. The questions jump between topics, like an integrated test question.</p>`));
    return RUN.html + `<div class="row"><a class="btn" href="#scen">← All scenarios</a>${+n < SCEN.length ? `<a class="btn primary" href="#scen/${+n + 1}">Next scenario →</a>` : ""}</div>`; }
  RUN = null;
  return heroHTML("SCN", `<span class="tag">${IC.pin}${SCEN.length} organisations · ${SCENQ.length} questions</span>`, "Scenario mocks", "One real-world story, then questions that mix <b>data preparation, regression, classification, ensembles, clustering, HMMs, neural networks, CNNs and LLMs</b>. After you choose, every answer is explained step by step.") +
    block("Cases", "Choose a scenario", `<div class="cardlist">${SCEN.map((s, i) => `<a class="mcard" href="#scen/${i + 1}"><b>${i + 1}. ${s.t}</b><span>${s.q.length} mixed questions · ${s.q.length * 2} minutes</span><span class="best">${BEST["s" + (i + 1)] !== undefined ? "Best: " + BEST["s" + (i + 1)] + "%" : "Not attempted yet"}</span></a>`).join("")}</div>`) +
    block("More", "Mix everything", `<div class="row"><a class="btn primary" href="#random">Random mixed mock</a><a class="btn" href="#papers">Written integrated papers</a></div>`);
}, mount() { RUN && RUN.mount(); } };

/* ---------- random mixed mock: bank + scenarios + freshly generated calculations ---------- */
VIEWS.random = { c: "--c-mock", html() {
  const qs = shuffle([...shuffle(ALL).slice(0, 24), ...shuffle(SCENQ).slice(0, 8), ...genCalcs(8)]);
  RUN = runTest(qs, "Random mixed mock", 40, null, `<p class="note">40 MCQs drawn at random, the same length as the real test: 24 from the bank, 8 scenario questions and 8 calculations with new numbers. Press "New random mock" for a different paper.</p>`);
  return RUN.html + `<div class="row"><button class="btn primary" id="rnd-new">New random mock</button><a class="btn" href="#mocks">Fixed mock tests</a></div>`;
}, mount() { RUN.mount(); $("#rnd-new").onclick = () => route(); } };

/* ---------- calculation drill ---------- */
VIEWS.calcq = { c: "--c-lab", html() {
  const qs = genCalcs(10);
  RUN = runTest(qs, "Calculation drill", 20, null, `<p class="note">Ten calculation questions with freshly generated numbers: confusion-matrix metrics, logistic regression, cost function, scaling, k-means, HMM, neuron output, parameters, gradient descent, backpropagation delta, cross-entropy, convolution and pooling. Work each one on paper first, then choose. The full working appears after you answer.</p>`);
  return RUN.html + `<div class="row"><button class="btn primary" id="rnd-new">New set of 10</button><a class="btn" href="#steps">Step-by-step worked examples</a><a class="btn" href="#lab">Calculation lab</a></div>`;
}, mount() { RUN.mount(); $("#rnd-new").onclick = () => route(); } };

/* ---------- step-by-step walkthroughs ---------- */
VIEWS.steps = { c: "--c-ont", html() {
  return heroHTML("STP", `<span class="tag">${IC.pin}${WALK.length} worked examples with diagrams</span>`, "Step by step", "Every calculation and every diagram-type question, solved one step at a time. Try the step yourself first, then press <b>Show next step</b>.") +
    WALK.map((w, i) => `<div style="--t:var(${T(w.topic).c})">${block(T(w.topic).code, w.t, `<div class="mq"><span class="mk">QUESTION</span><div>${w.q}</div></div>${w.d ? `<div class="mini">${w.d}</div>` : ""}
      <div class="qwrap" data-walk="${i}">${w.steps.map((s, k) => `<div class="mq" hidden><span class="mk">STEP ${k + 1} OF ${w.steps.length} · ${s[0].toUpperCase()}</span><div class="stp">${s[1]}</div></div>`).join("")}</div>
      <div class="row"><button class="btn primary" data-next="${i}">Show next step</button><button class="btn" data-all="${i}">Show all steps</button><button class="btn" data-hide="${i}">Hide steps</button><span class="mono" data-count="${i}">0 / ${w.steps.length}</span></div>`, "", topTag(w.topic))}</div>`).join("") +
    block("Practise", "Now do it with new numbers", `<div class="row"><a class="btn primary" href="#calcq">Calculation drill (random numbers)</a><a class="btn" href="#lab">Calculation lab</a><a class="btn" href="#scen">Scenario mocks</a></div>`);
}, mount() {
  if (VIEWS.steps.bound) return; VIEWS.steps.bound = true;
  $("#main").addEventListener("click", e => { const b = e.target.closest("[data-next],[data-all],[data-hide]"); if (!b) return;
    const i = b.dataset.next ?? b.dataset.all ?? b.dataset.hide, els = $$(`[data-walk="${i}"] > .mq`);
    if (b.dataset.next !== undefined) { const nx = els.find(x => x.hidden); if (nx) { nx.hidden = false; nx.scrollIntoView({ behavior: "smooth", block: "nearest" }); } }
    else els.forEach(x => x.hidden = b.dataset.hide !== undefined);
    $(`[data-count="${i}"]`).textContent = `${els.filter(x => !x.hidden).length} / ${els.length}`; });
} };

/* ---------- calculation lab ---------- */
const f4 = x => Number.isInteger(x) ? String(x) : (+x.toFixed(4)).toString();
const num = id => parseFloat($("#" + id).value) || 0;
const inp = (id, label, v, step = "any") => `<div><label class="f">${label}</label><input type="number" id="${id}" value="${v}" step="${step}"></div>`;
VIEWS.lab = { c: "--c-lab", html() {
  return heroHTML("CAL", `<span class="tag">${IC.pin}Every calculation type in the module</span>`, "Calculation lab", "Type your own numbers. The working appears step by step, the way you should write it in the test.") +
  block("Try it", "Confusion matrix metrics", `<div class="row">${inp("m-tp", "TP", 140)}${inp("m-fn", "FN", 30)}${inp("m-fp", "FP", 20)}${inp("m-tn", "TN", 10)}</div><div id="m-o" class="th"></div>`, "", srcTag("Lecture 3, slides 43–51")) +
  block("Try it", "Logistic regression (sigmoid)", `<div class="row">${inp("s-p0", "p0 (intercept)", -120)}${inp("s-p1", "p1 (slope)", 0.5)}${inp("s-x", "X", 244)}</div><div id="s-o" class="th"></div>`, "", srcTag("Lecture 3, slides 39–41")) +
  block("Try it", "Scaling a feature", `<div class="row"><div><label class="f">Values (commas or spaces)</label><input type="text" id="c-v" value="20 30 40 60"></div>${inp("c-x", "Value to scale", 30)}</div><div id="c-o" class="th"></div>`, "", srcTag("Lecture 2, slides 20–23")) +
  block("Try it", "K-means: one iteration at a time", `<div class="row"><div><label class="f">Points, one per line: x,y</label><textarea id="k-p" rows="5">1,1
2,1
4,3
5,4</textarea></div><div><label class="f">Centroids, one per line: x,y</label><textarea id="k-c" rows="5">1,1
2,1</textarea><div class="row" style="margin-top:8px"><button class="btn primary" id="k-go">Use the new centroids (next iteration)</button></div></div></div><div id="k-o" class="th"></div>`, "", srcTag("week 5 part a (K-means)")) +
  block("Try it", "HMM: probability of a state and observation sequence", `<p class="note">Weather HMM from the practical: start Sunny 0.6 / Rainy 0.4; stay 0.7, switch 0.3; Dry|Sunny 0.9, Dry|Rainy 0.2.</p><div class="row">${["h-s1", "h-s2", "h-s3"].map((id, i) => `<div><label class="f">State ${i + 1}</label><select id="${id}"><option>Sunny</option><option>Rainy</option>${i === 2 ? "<option selected>(none)</option>" : ""}</select></div>`).join("")}${["h-o1", "h-o2", "h-o3"].map((id, i) => `<div><label class="f">Observation ${i + 1}</label><select id="${id}"><option>Dry</option><option>Wet</option></select></div>`).join("")}</div><div id="h-o" class="th"></div>`, "", srcTag("Example1_HMM_predicting_the_weather.ipynb")) +
  block("Try it", "One neuron: forward pass", `<div class="row">${inp("n-x1", "x₁", 1)}${inp("n-x2", "x₂", 0.5)}${inp("n-w1", "w₁", 0.4)}${inp("n-w2", "w₂", -0.2)}${inp("n-b", "bias", 0.1)}</div><div id="n-o" class="th"></div>`, "", srcTag("Lecture 7, slide 7 + Lecture 8, slides 23–29")) +
  block("Try it", "Gradient descent on L = (w − target)²", `<div class="row">${inp("g-t", "Target (minimum)", 3)}${inp("g-w", "Starting w", 0)}${inp("g-e", "Learning rate η", 0.1)}${inp("g-n", "Steps", 5, 1)}</div><div id="g-o" class="th"></div>`, "", srcTag("Lecture 8, slides 21–22")) +
  block("Try it", "Backpropagation deltas (sigmoid units)", `<div class="row">${inp("d-y", "Output y", 0.51)}${inp("d-t", "Target", 1)}${inp("d-h", "Hidden unit output", 0.982)}${inp("d-w", "Weight hidden → output", 2)}${inp("d-e", "Learning rate η", 0.1)}${inp("d-i", "Input to the hidden unit", 1)}</div><div id="d-o" class="th"></div>`, "", srcTag("Lecture 8, slides 44–50")) +
  block("Try it", "Convolution and max pooling", `<div class="row"><div><label class="f">Input matrix (rows on lines)</label><textarea id="v-i" rows="6">4 9 2 5 8 3
5 6 2 4 0 3
2 4 5 4 5 2
5 6 5 4 7 8
5 7 7 9 2 1
5 8 5 3 8 4</textarea></div><div><label class="f">Filter (kernel)</label><textarea id="v-k" rows="3">1 0 -1
1 0 -1
1 0 -1</textarea>${inp("v-s", "Stride", 1, 1)}</div></div><div id="v-o" class="th"></div>`, "", srcTag("Week 9, slides 14–16")) +
  block("Try it", "Cross-entropy and Dense-layer parameters", `<div class="row">${inp("x-y", "True label (0 or 1)", 1, 1)}${inp("x-p", "Predicted ŷ", 0.9)}${inp("p-i", "Dense: inputs", 10, 1)}${inp("p-u", "Dense: units", 32, 1)}</div><div id="x-o" class="th"></div>`, "", srcTag("Week 9, slides 6–8 + Week 7 Practical"));
}, mount() {
  const on = (ids, fn) => { ids.forEach(i => { $("#" + i).oninput = fn; $("#" + i).onchange = fn; }); fn(); };
  const pct = x => f4(x * 100) + "%";
  on(["m-tp", "m-fn", "m-fp", "m-tn"], () => { const tp = num("m-tp"), fn = num("m-fn"), fp = num("m-fp"), tn = num("m-tn"), t = tp + fn + fp + tn, P = tp / (tp + fp), R = tp / (tp + fn);
    $("#m-o").innerHTML = TB(["Measure", "Working", "Result"], [["Accuracy", `(${tp} + ${tn}) ÷ ${t}`, pct((tp + tn) / t)], ["Error rate", `(${fp} + ${fn}) ÷ ${t}`, pct((fp + fn) / t)], ["Precision", `${tp} ÷ (${tp} + ${fp})`, pct(P)], ["Recall / sensitivity", `${tp} ÷ (${tp} + ${fn})`, pct(R)], ["Specificity", `${tn} ÷ (${tn} + ${fp})`, pct(tn / (tn + fp))], ["F score", `2 × ${f4(P)} × ${f4(R)} ÷ (${f4(P)} + ${f4(R)})`, f4(2 * P * R / (P + R))]]); });
  on(["s-p0", "s-p1", "s-x"], () => { const z = num("s-p0") + num("s-p1") * num("s-x"), y = 1 / (1 + Math.exp(-z));
    $("#s-o").innerHTML = FX(`z = p0 + p1 × X = ${num("s-p0")} + ${num("s-p1")} × ${num("s-x")} = <b>${f4(z)}</b>`) + FX(`Y = 1 ÷ (1 + e^(−z)) = 1 ÷ (1 + ${Math.exp(-z) > 1e6 ? Math.exp(-z).toExponential(2) : f4(Math.exp(-z))}) = <b>${y < 1e-4 ? y.toExponential(3) : f4(y)}</b>`) + FX(`${y >= .5 ? "Y ≥ 0.5 → predicted class 1" : "Y &lt; 0.5 → predicted class 0"}`); });
  on(["c-v", "c-x"], () => { const v = $("#c-v").value.split(/[\s,]+/).filter(Boolean).map(Number).filter(x => !isNaN(x)), x = num("c-x"); if (!v.length) return; const mn = Math.min(...v), mx = Math.max(...v), mean = v.reduce((a, b) => a + b, 0) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
    $("#c-o").innerHTML = FX(`Min-max: (${x} − ${mn}) ÷ (${mx} − ${mn}) = <b>${f4((x - mn) / (mx - mn))}</b>`) + FX(`Mean = ${f4(mean)} &nbsp;·&nbsp; SD = ${f4(sd)} &nbsp;·&nbsp; Standardized: (${x} − ${f4(mean)}) ÷ ${f4(sd)} = <b>${f4((x - mean) / sd)}</b>`) + TB(["Value", ...v], [["Min-max", ...v.map(a => f4((a - mn) / (mx - mn)))], ["Standardized", ...v.map(a => f4((a - mean) / sd))]]); });
  const parse = id => $("#" + id).value.split("\n").map(l => l.split(/[\s,]+/).filter(Boolean).map(Number)).filter(r => r.length >= 2 && r.every(x => !isNaN(x)));
  let newC = [];
  const km = () => { const P = parse("k-p"), C = parse("k-c"); if (!P.length || !C.length) return; const asg = P.map(p => { const d = C.map(c => Math.hypot(p[0] - c[0], p[1] - c[1])); return { d, k: d.indexOf(Math.min(...d)) }; });
    newC = C.map((c, k) => { const m = P.filter((_, i) => asg[i].k === k); return m.length ? [m.reduce((a, p) => a + p[0], 0) / m.length, m.reduce((a, p) => a + p[1], 0) / m.length] : c; });
    const same = newC.every((c, k) => Math.abs(c[0] - C[k][0]) < 1e-9 && Math.abs(c[1] - C[k][1]) < 1e-9), sse = P.reduce((a, p, i) => a + Math.hypot(p[0] - newC[asg[i].k][0], p[1] - newC[asg[i].k][1]) ** 2, 0);
    $("#k-o").innerHTML = TB(["Point", ...C.map((c, k) => `Distance to c${k + 1} (${f4(c[0])}, ${f4(c[1])})`), "Cluster"], P.map((p, i) => [`(${p[0]}, ${p[1]})`, ...asg[i].d.map(f4), `<b>${asg[i].k + 1}</b>`])) + UL(newC.map((c, k) => `New c${k + 1} = mean of its points = <b>(${f4(c[0])}, ${f4(c[1])})</b>`)) + FX(`SSE with the new centroids = ${f4(sse)}`) + `<div class="verdict ${same ? "ok" : "mid"}">${same ? "The centroids did not change: converged." : "The centroids moved: press the button to run the next iteration."}</div>`; };
  $("#k-p").oninput = $("#k-c").oninput = km; $("#k-go").onclick = () => { $("#k-c").value = newC.map(c => f4(c[0]) + "," + f4(c[1])).join("\n"); km(); }; km();
  on(["h-s1", "h-s2", "h-s3", "h-o1", "h-o2", "h-o3"], () => { const S = ["h-s1", "h-s2", "h-s3"].map(i => $("#" + i).value).filter(s => s !== "(none)"), O = ["h-o1", "h-o2", "h-o3"].map(i => $("#" + i).value).slice(0, S.length), st = { Sunny: .6, Rainy: .4 }, em = { Sunny: { Dry: .9, Wet: .1 }, Rainy: { Dry: .2, Wet: .8 } }; let p = 1; const parts = [];
    S.forEach((s, i) => { const t = i === 0 ? st[s] : (s === S[i - 1] ? .7 : .3); parts.push(`${t} <small>(${i === 0 ? "start " + s : S[i - 1] + "→" + s})</small>`, `${em[s][O[i]]} <small>(${O[i]}|${s})</small>`); p *= t * em[s][O[i]]; });
    $("#h-o").innerHTML = FX(parts.join(" × ") + ` = <b>${f4(p)}</b>`) + `<p class="note">Multiply along the path: start, emission, then transition and emission for each further day.</p>`; });
  on(["n-x1", "n-x2", "n-w1", "n-w2", "n-b"], () => { const z = num("n-x1") * num("n-w1") + num("n-x2") * num("n-w2") + num("n-b");
    $("#n-o").innerHTML = FX(`z = ${num("n-x1")} × ${num("n-w1")} + ${num("n-x2")} × ${num("n-w2")} + ${num("n-b")} = <b>${f4(z)}</b>`) + TB(["Activation", "Formula", "Output"], [["Sigmoid", "1 ÷ (1 + e^(−z))", f4(1 / (1 + Math.exp(-z)))], ["tanh", "tanh(z)", f4(Math.tanh(z))], ["ReLU", "max(0, z)", f4(Math.max(0, z))], ["Softsign", "z ÷ (1 + |z|)", f4(z / (1 + Math.abs(z)))], ["Softplus", "ln(1 + e^z)", f4(Math.log(1 + Math.exp(z)))]]); });
  on(["g-t", "g-w", "g-e", "g-n"], () => { const t = num("g-t"), e = num("g-e"); let w = num("g-w"); const rows = []; for (let i = 1; i <= Math.min(30, Math.max(1, num("g-n"))); i++) { const g = 2 * (w - t), nw = w - e * g; rows.push([i, f4(w), f4(g), `${f4(w)} − ${e} × (${f4(g)})`, `<b>${f4(nw)}</b>`, f4((nw - t) ** 2)]); w = nw; }
    $("#g-o").innerHTML = TB(["Step", "w", "Gradient 2(w − target)", "w − η × gradient", "New w", "Loss"], rows); });
  on(["d-y", "d-t", "d-h", "d-w", "d-e", "d-i"], () => { const y = num("d-y"), t = num("d-t"), h = num("d-h"), w = num("d-w"), e = num("d-e"), i = num("d-i"), d5 = y * (1 - y) * (t - y), dh = h * (1 - h) * w * d5;
    $("#d-o").innerHTML = FX(`Output δ = y(1 − y)(target − y) = ${y} × ${f4(1 - y)} × ${f4(t - y)} = <b>${f4(d5)}</b>`) + FX(`Hidden δ = h(1 − h) × w × δ(output) = ${h} × ${f4(1 - h)} × ${w} × ${f4(d5)} = <b>${f4(dh)}</b>`) + FX(`Δw (hidden → output) = η × δ(output) × h = ${e} × ${f4(d5)} × ${h} = <b>${f4(e * d5 * h)}</b> → new weight ${f4(w + e * d5 * h)}`) + FX(`Δw (input → hidden) = η × δ(hidden) × input = ${e} × ${f4(dh)} × ${i} = <b>${f4(e * dh * i)}</b>`); });
  on(["v-i", "v-k", "v-s"], () => { const M = $("#v-i").value.split("\n").map(l => l.trim().split(/[\s,]+/).filter(Boolean).map(Number)).filter(r => r.length), K = $("#v-k").value.split("\n").map(l => l.trim().split(/[\s,]+/).filter(Boolean).map(Number)).filter(r => r.length), s = Math.max(1, num("v-s") | 0); if (!M.length || !K.length) return;
    const n = M.length, f = K.length, o = Math.floor((n - f) / s) + 1; if (o < 1 || M.some(r => r.length !== n) || K.some(r => r.length !== f)) { $("#v-o").innerHTML = TIP("Use a square input and a square filter that fits inside it."); return; }
    const out = []; for (let r = 0; r < o; r++) for (let c = 0; c < o; c++) { let t = 0; for (let i = 0; i < f; i++) for (let j = 0; j < f; j++) t += M[r * s + i][c * s + j] * K[i][j]; out.push(t); }
    const first = []; for (let i = 0; i < f; i++) for (let j = 0; j < f; j++) first.push(`${M[i][j]}×${K[i][j]}`);
    const po = Math.floor(o / 2), pool = []; for (let r = 0; r < po; r++) for (let c = 0; c < po; c++) pool.push(Math.max(out[2 * r * o + 2 * c], out[2 * r * o + 2 * c + 1], out[(2 * r + 1) * o + 2 * c], out[(2 * r + 1) * o + 2 * c + 1]));
    $("#v-o").innerHTML = FX(`Output size = (n − f + 2p) ÷ s + 1 = (${n} − ${f} + 0) ÷ ${s} + 1 = <b>${o} × ${o}</b>`) + FX(`First value = ${first.join(" + ")} = <b>${out[0]}</b>`) + `<div><span class="capt">FEATURE MAP</span>${NG(out, o)}${po ? `<span class="capt" style="display:inline-block;margin:0 8px">→ 2 × 2 MAX POOLING →</span>${NG(pool, po)}` : ""}</div>`; });
  on(["x-y", "x-p", "p-i", "p-u"], () => { const y = num("x-y") >= .5 ? 1 : 0, p = Math.min(.999999, Math.max(1e-6, num("x-p"))), L = -(y * Math.log(p) + (1 - y) * Math.log(1 - p)), i = num("p-i"), u = num("p-u");
    $("#x-o").innerHTML = FX(`L = −( y·ln ŷ + (1 − y)·ln(1 − ŷ) ) = −ln(${y ? f4(p) : f4(1 - p)}) = <b>${f4(L)}</b>`) + FX(`Dense parameters = inputs × units + units = ${i} × ${u} + ${u} = <b>${i * u + u}</b>`); });
} };

/* ================= SHELL ================= */
function ring(p, c) { const C = 2 * Math.PI * 8; return `<svg class="ring" viewBox="0 0 22 22" style="--tc:var(${c})"><circle class="bg" cx="11" cy="11" r="8"/><circle class="fg" cx="11" cy="11" r="8" stroke-dasharray="${p * C} ${C}"/></svg>`; }
function railHTML() {
  const h = location.hash.slice(1) || "home";
  const a = (href, code, name, sub, c, r) => `<a href="#${href}" style="--tc:var(${c})" ${h === href || (href !== "home" && h.startsWith(href.replace(/s$/, "") + "/")) ? 'aria-current="page"' : ""}><span class="nav-code">${code}</span><span><span class="nav-name">${name}</span><span class="nav-sess">${sub}</span></span>${r || ""}</a>`;
  return `<div class="brand"><div class="brand-mark">6117</div><div><b>SIS6117 Learning Lab</b><span>Machine Learning</span></div></div>
    <nav class="nav">${a("home", "MAP", "Module map", "Start here", "--c-home")}<div class="nav-label">Chapters</div>
    ${TOPICS.map(t => { const s = topicScore(t.id); return a("t/" + t.id, t.code, t.name, t.sess, t.c, `<span data-ring="${t.id}">${ring(s.total ? s.right / s.total : 0, t.c)}</span>`); }).join("")}
    <div class="nav-label">Practice</div>${NAV.map(n => a(n[0], n[1], n[2], n[4], n[3])).join("")}</nav>
    <div class="rail-foot"><button class="themebtn" id="theme">Light / dark</button><button class="reset" id="reset">Reset all progress</button><span>Built from your SIS 6117 module files.</span></div>`;
}
function paintRings() { TOPICS.forEach(t => { const el = $(`[data-ring="${t.id}"]`); if (el) { const s = topicScore(t.id); el.innerHTML = ring(s.total ? s.right / s.total : 0, t.c); } }); }
function route(keep) {
  clearInterval(TICK);
  const [name, arg] = (location.hash.slice(1) || "home").split("/");
  const v = VIEWS[name] || VIEWS.home, main = $("#main");
  main.style.setProperty("--t", `var(${name === "t" && T(arg) ? T(arg).c : v.c || "--c-home"})`);
  main.innerHTML = `<div class="view">${v.html(arg)}</div>`;
  $("#rail").innerHTML = railHTML();
  v.mount && v.mount(arg);
  if (!keep) window.scrollTo(0, 0);
  const cur = $('#rail [aria-current="page"]'); if (cur && cur.scrollIntoView && innerWidth <= 860) cur.scrollIntoView({ block: "nearest", inline: "center" });
}
document.addEventListener("click", e => {
  const f = e.target.closest(".flip"); if (f) f.setAttribute("aria-pressed", f.getAttribute("aria-pressed") !== "true");
  if (e.target.id === "reset" && confirm("Clear all saved answers and best scores on this device?")) { PROG = {}; BEST = {}; store.set("progress", PROG); store.set("best", BEST); route(); }
  if (e.target.id === "theme") { const d = document.documentElement, dark = d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; d.dataset.theme = dark ? "light" : "dark"; store.set("theme", d.dataset.theme); }
});
const th = store.get("theme", null); if (th) document.documentElement.dataset.theme = th;
window.addEventListener("hashchange", () => route());
route();
