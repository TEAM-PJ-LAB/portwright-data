"use strict";
const SYS = [ // fixed order = fixed colour slot
  { key: "b2n", name: "Portwright (no LLM)", color: "var(--series-1)" },
  { key: "b0", name: "git am -3", color: "var(--series-2)" },
  { key: "b7", name: "TSBPort", color: "var(--series-3)" },
];
const SETS = ["s2", "s5", "s3"];
const OUT = { correct: "✓ correct", wrong: "✗ wrong", no_claim: "– no claim", error: "error" };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pct = (a, b) => (b ? (100 * a / b).toFixed(1) + " %" : "–");
const pval = (p) => (p < 0.001 ? p.toExponential(0) : p.toFixed(3));

async function load(name) {
  const r = await fetch("data/" + name, { cache: "no-store" });
  if (!r.ok) throw new Error(name + ": " + r.status);
  return r.json();
}

function tip(el, html) {
  const t = $("tip");
  el.addEventListener("pointermove", (e) => {
    t.innerHTML = html; t.hidden = false;
    t.style.left = Math.min(e.clientX + 12, innerWidth - 240) + "px"; t.style.top = e.clientY + 12 + "px";
  });
  el.addEventListener("pointerleave", () => { t.hidden = true; });
}

function bars(host, rows, max) { // rows: [{sys, v, tipHtml}]
  const W = 420, rowH = 30, left = 140, right = 44, H = rows.length * rowH + 8;
  const x = (v) => left + (W - left - right) * v / max;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("role", "img");
  const mk = (tag, attrs, text) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    svg.appendChild(e); return e;
  };
  mk("line", { x1: left, x2: left, y1: 0, y2: H, stroke: "var(--axis)", "stroke-width": 1 });
  rows.forEach((r, i) => {
    const y = i * rowH + 6, h = rowH - 12;
    mk("text", { x: left - 8, y: y + h / 2 + 4, "text-anchor": "end" }, r.sys.name);
    const w = Math.max(0, x(r.v) - left);
    if (w > 0) mk("path", { d: `M${left},${y} h${Math.max(0, w - 4)} a4,4 0 0 1 4,4 v${h - 8} a4,4 0 0 1 -4,4 h${-Math.max(0, w - 4)} z`, fill: r.sys.color });
    mk("text", { x: left + w + 6, y: y + h / 2 + 4, class: "val" }, r.v);
    const hit = mk("rect", { x: 0, y: i * rowH, width: W, height: rowH, fill: "transparent" });
    tip(hit, r.tipHtml);
  });
  svg.setAttribute("aria-label", rows.map((r) => `${r.sys.name}: ${r.v}`).join(", "));
  host.replaceChildren(svg);
}

function main(summary, tasks, meta) {
  $("meta").textContent = `Updated ${meta.updated}. Runs used engine ${meta.engine_at_run}; current engine ${meta.engine_now}.`;
  // headline: E-A pooled over S2 + S5 + S3 (all 350)
  const pool = {};
  for (const s of SYS) {
    pool[s.key] = { tasks: 0, claims: 0, W: 0, C: 0 };
    for (const k of SETS) for (const f of ["tasks", "claims", "W", "C"]) pool[s.key][f] += summary[k].systems[s.key][f];
  }
  let real = 0, fixed = 0;
  for (const k of SETS) for (const t of tasks[k]) {
    const rv = t.b2n && t.b2n.review;
    if (rv && rv.real) { real++; if (rv.fixed_in) fixed++; }
  }
  const pw = pool.b2n;
  const tiles = [
    [pw.tasks, "held-out porting tasks (S2 + S5 + S3)"],
    [pct(pw.W, pw.claims), `of Portwright's claims are wrong (judge), vs ${pct(pool.b0.W, pool.b0.claims)} git am -3, ${pct(pool.b7.W, pool.b7.claims)} TSBPort`],
    [pct(real, pw.claims), `really wrong after reading each by hand (${real} of ${pw.claims} claims)`],
    [`${fixed} / ${real}`, "real wrong claims fixed in later engine versions"],
  ];
  $("headline").innerHTML = tiles.map(([v, k]) => `<div class="tile"><div class="v">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join("");
  $("legend").innerHTML = SYS.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("");

  const pick = $("setpick");
  const keys = ["s2", "s5", "s3", "s3paid"];
  keys.forEach((k, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "radio"); b.textContent = summary[k].label;
    b.setAttribute("aria-checked", i === 0); b.onclick = () => showSet(k);
    pick.appendChild(b);
  });
  function showSet(k) {
    [...pick.children].forEach((b, i) => b.setAttribute("aria-checked", keys[i] === k));
    const sys = summary[k].systems;
    const max = Math.max(...SYS.map((s) => Math.max(sys[s.key].C, sys[s.key].W)));
    const tipFor = (s) => { const x = sys[s.key];
      return `<b>${esc(s.name)}</b><br>${x.claims} claims of ${x.tasks} tasks<br>${x.C} correct, ${x.W} wrong<br>score ${x.score}`; };
    bars($("c-correct"), SYS.map((s) => ({ sys: s, v: sys[s.key].C, tipHtml: tipFor(s) })), max);
    bars($("c-wrong"), SYS.map((s) => ({ sys: s, v: sys[s.key].W, tipHtml: tipFor(s) })), max);
    $("sumtable").innerHTML = `<tr><th>Tool</th><th class="n">Tasks</th><th class="n">Claims</th><th class="n">Correct</th><th class="n">Wrong</th>
      <th class="n">Wrong / claims</th><th class="n">Exact match</th><th class="n">Claimed, build fails</th><th class="n">Median s</th><th class="n">Score</th></tr>` +
      SYS.map((s) => { const x = sys[s.key];
        return `<tr><td>${esc(s.name)}</td><td class="n">${x.tasks}</td><td class="n">${x.claims}</td><td class="n">${x.C}</td><td class="n">${x.W}</td>
        <td class="n">${pct(x.W, x.claims)}</td><td class="n">${x.E}</td><td class="n">${x.F}</td><td class="n">${x.wall_median}</td><td class="n">${x.score > 0 ? "+" : ""}${x.score}</td></tr>`; }).join("");
    const b0 = sys.b0.vs_portwright;
    $("setnote").textContent = b0 ? `Paired on the same ${b0.paired} tasks, Portwright vs git am -3 (exact McNemar, discordant pairs): ` +
      `wrong claims ${b0.wrong_only_pw_only_other_p[0]} vs ${b0.wrong_only_pw_only_other_p[1]} (p = ${pval(b0.wrong_only_pw_only_other_p[2])}), ` +
      `correct claims ${b0.correct_only_pw_only_other_p[0]} vs ${b0.correct_only_pw_only_other_p[1]} (p = ${pval(b0.correct_only_pw_only_other_p[2])}).` : "";
  }
  showSet("s2");

  // wrong claims list
  const wrong = [];
  for (const k of SETS) for (const t of tasks[k]) if (t.b2n && t.b2n.outcome === "wrong") wrong.push([k, t]);
  $("wrongtable").innerHTML = `<tr><th>Set</th><th>Task</th><th>Real?</th><th>What</th><th>Fixed in</th></tr>` +
    wrong.map(([k, t]) => { const r = t.b2n.review || {};
      return `<tr><td>${k.toUpperCase()}</td><td><code>${esc(t.id)}</code></td><td>${r.real ? '<span class="bad">✗ real</span>' : /^ground truth/.test(r.note || "") ? "no, ground truth wrong" : "no, equivalent"}</td>
      <td>${esc(r.note)}</td><td>${r.real ? (r.fixed_in ? '<span class="ok">✓ ' + esc(r.fixed_in) + "</span>" : '<span class="bad">open</span>') : ""}</td></tr>`; }).join("");

  // task explorer
  const fset = $("f-set");
  fset.innerHTML = `<option value="">all sets</option>` + SETS.map((k) => `<option value="${k}">${esc(summary[k].label)}</option>`).join("");
  const cell = (o) => (o ? `<span class="${o.outcome === "correct" ? "ok" : o.outcome === "wrong" ? "bad" : "muted"}">${OUT[o.outcome] || esc(o.outcome)}</span>` : "–");
  function render() {
    const s = fset.value, o = $("f-out").value, q = $("f-q").value.trim().toLowerCase();
    const rows = [];
    for (const k of SETS) if (!s || s === k) for (const t of tasks[k]) {
      if (o && (!t.b2n || t.b2n.outcome !== o)) continue;
      if (q && !(t.id.toLowerCase().includes(q) || (t.cve || "").toLowerCase().includes(q))) continue;
      rows.push([k, t]);
    }
    $("f-count").textContent = `${rows.length} tasks`;
    $("tasktable").innerHTML = `<tr><th>Set</th><th>Task</th><th>CVE</th>` + SYS.map((x) => `<th>${esc(x.name)}</th>`).join("") + `</tr>` +
      rows.map(([k, t]) => `<tr><td>${k.toUpperCase()}</td><td><code>${esc(t.id)}</code></td><td>${esc(t.cve || "")}</td>` +
        SYS.map((x) => `<td>${cell(t[x.key])}</td>`).join("") + `</tr>`).join("");
  }
  for (const id of ["f-set", "f-out", "f-q"]) $(id).addEventListener("input", render);
  render();

  const eb = meta.experiments.eb;
  $("ebnote").textContent = eb.status === "done" ? eb.note : `Running: ${eb.note}. Results appear here when scoring finishes.`;
}

Promise.all([load("ea-summary.json"), ...SETS.map((k) => load(`ea-${k}.json`)), load("meta.json")])
  .then(([summary, s2, s5, s3, meta]) => main(summary, { s2, s5, s3 }, meta))
  .catch((e) => { document.querySelector("header").insertAdjacentHTML("beforeend", `<p class="bad">Could not load data: ${esc(e.message)}</p>`); });
