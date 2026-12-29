/* Vânzări și profit · Casa Nordică (date fictive, dar toate cifrele se leagă între ele) */
(() => {
  const { rng, sum, lei, num, dec, esc, tipRows, hover } = D;
  const $ = (s) => document.querySelector(s), NS = "http://www.w3.org/2000/svg";
  const el = (t, a, p, txt) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (txt != null) n.textContent = txt; p && p.appendChild(n); return n; };

  /* ---------- Date ---------- */
  const DAYS = 180, r = rng(42), wk = [0.92, 0.88, 0.95, 1.02, 1.18, 1.3, 1.1]; // L..D
  const dates = [...Array(DAYS)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (DAYS - 1 - i)); return d; });
  const raw = dates.map((d, i) => ({ v: (3100 + i * 9.5) * wk[(d.getDay() + 6) % 7] * (0.82 + r() * 0.36), a: 172 + r() * 26 }));
  // ultimele 30 de zile sunt aduse la +10,3%, cifra arătată și pe prima pagină a portofoliului
  const s = (a, b) => sum(raw.slice(a, b).map((x) => x.v)), k = (1.103 * s(-60, -30)) / s(-30);
  raw.slice(-30).forEach((x) => (x.v *= k));
  const rev = raw.map((x) => x.v), ord = raw.map((x) => Math.round(x.v / x.a));

  // nume, parte din vânzări, cât rămâne după costul mărfii
  const PRODUCTS = [["Covor lână 160×230", .16, .34], ["Set 4 perne decorative", .14, .44], ["Lampă de masă Oslo", .115, .62], ["Oglindă rotundă 80 cm", .105, .48],
    ["Lumânări parfumate (set)", .095, .72], ["Pătură tricotată", .085, .56], ["Vază ceramică Fjord", .07, .66], ["Ramă foto stejar", .05, .6], ["Restul produselor", .18, .5]];
  // nume, parte din comenzi, cost pe comandă
  const CH = [["Marketplace", .22, 46], ["Instagram și Facebook", .27, 31], ["Site propriu, din Google", .41, 14], ["Email către clienți vechi", .10, 3]];
  const VERDICT = ["<b>Scump.</b> Mută cât poți pe site-ul tău.", "<b>Merge.</b> Păstrează bugetul.", "<b>Aici merită</b> să pui mai mulți bani.", "<b>Cel mai ieftin.</b> Trimite o campanie pe lună."];
  const GOODS = 1 - sum(PRODUCTS.map((p) => p[1] * p[2])), SHIP = .08, CPO = sum(CH.map((c) => c[1] * c[2]));

  const model = (rv, od) => {
    const R = sum(rv), O = sum(od), goods = R * GOODS, ship = R * SHIP, ads = O * CPO;
    return { R, O, goods, ship, ads, profit: R - goods - ship - ads };
  };
  let P = 30, by = "profit", on = new Set([0]), M, V;

  /* ---------- Drumul banilor ---------- */
  function flow() {
    const node = $("#flow"), W = Math.max(node.clientWidth, 280), small = W < 560, H = small ? 330 : 318;
    const lab = small ? 128 : 214, bw = small ? 12 : 16, top = 34, x1 = W - lab, avail = small ? 214 : 216, gap = 22;
    node.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img", "aria-label": `Din ${lei(M.R)} vânzări: ${lei(M.profit)} îți rămân, ${lei(M.goods)} marfa, ${lei(M.ads)} reclame și comisioane, ${lei(M.ship)} transport.` }, node);
    const list = [
      { n: "Îți rămân", v: M.profit, f: "#f5ae3d", o: .92, keep: 1, tip: [["Din fiecare 100 lei", num((M.profit / M.R) * 100) + " lei"], ["Pe zi, în medie", lei(M.profit / P)]] },
      { n: small ? "Marfa" : "Costul mărfii", v: M.goods, f: "#3c8a83", o: .8, tip: PRODUCTS.map((p) => [p[0], M.R * p[1] * (1 - p[2])]).sort((a, b) => b[1] - a[1]).slice(0, 4).map((p) => [p[0], lei(p[1])]) },
      { n: small ? "Reclame" : "Reclame și comisioane", v: M.ads, f: "#2f716d", o: .8, tip: CH.map((c) => [c[0], lei(M.O * c[1] * c[2])]) },
      { n: small ? "Transport" : "Transport și ambalare", v: M.ship, f: "#285f5d", o: .85, tip: [["Pe comandă, în medie", lei(M.ship / M.O)]] },
    ];
    const srcY = top + (gap * 3) / 2; let a = srcY, b = top - 12;
    el("text", { x: 0, y: srcY - 24, class: "n" }, svg, "Vânzări");
    if (!small) el("text", { x: 0, y: srcY - 7, class: "c" }, svg, lei(M.R));
    list.forEach((f) => {
      const h = (f.v / M.R) * avail, x0 = bw + 2, c = (x0 + x1) / 2, slot = Math.max(h, 40), y = b + (slot - h) / 2;
      const g = el("g", { class: "st" + (f.keep ? " keep" : "") }, svg);
      el("path", { d: `M${x0},${a}C${c},${a} ${c},${y} ${x1},${y}V${y + h}C${c},${y + h} ${c},${a + h} ${x0},${a + h}Z`, fill: f.f, opacity: f.o }, g);
      el("rect", { x: x1, y, width: 5, height: h, fill: f.keep ? "#ffc15c" : "#7fb5ae" }, g);
      const tx = x1 + 18, ty = b + slot / 2;
      el("text", { x: tx, y: ty - 5, class: "n" }, g, f.n);
      const v = el("text", { x: tx, y: ty + 16, class: "v" }, g, lei(f.v));
      if (!small) el("tspan", { class: "c", dx: 8 }, v, num((f.v / M.R) * 100) + "%");
      el("rect", { x: x0, y: Math.min(y, ty - 20), width: W - x0, height: Math.max(h, 40), fill: "transparent" }, g);
      hover(g, () => tipRows(f.n + ": " + lei(f.v), f.tip.map(([label, value]) => ({ label, value }))));
      a += h; b += slot + gap - (slot > h ? 8 : 0);
    });
    el("rect", { x: 0, y: srcY, width: bw, height: avail, class: "src" }, svg);
  }

  /* ---------- Vânzări pe zile ---------- */
  function daily() {
    const node = $("#c-days"), W = Math.max(node.clientWidth, 260), H = W < 560 ? 230 : 300, m = { t: 22, r: 0, b: 26, l: P > 60 ? 46 : 38 };
    // la 90 de zile, coloanele sunt săptămâni: 90 de bare subțiri nu se pot citi
    const week = P > 60, pack = (a) => { if (!week) return a; const o = []; for (let e = a.length; e > 0; e -= 7) o.unshift(sum(a.slice(Math.max(0, e - 7), e))); return o; };
    const cur = pack(rev.slice(-P)), prev = pack(rev.slice(-2 * P, -P)), N = cur.length;
    const ds = week ? cur.map((_, i) => dates[Math.max(DAYS - P, DAYS - (N - i) * 7)]) : dates.slice(-P), best = cur.indexOf(Math.max(...cur));
    const max = Math.ceil(Math.max(...cur, ...prev) / (week ? 10000 : 2000)) * (week ? 10000 : 2000), y = (v) => H - m.b - (v / max) * (H - m.t - m.b), bw = (W - m.l) / N;
    node.innerHTML = "";
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img", "aria-label": `Vânzări pe ${week ? "săptămâni" : "zile"}, ultimele ${P} zile. Cel mai mult: ${lei(cur[best])}.` }, node);
    for (let v = 0; v <= max; v += week ? 10000 : 2000) {
      el("line", { x1: m.l, x2: W, y1: y(v), y2: y(v), class: v ? "gl" : "bl" }, svg);
      el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end", class: "ax" }, svg, v ? v / 1000 + " mii" : "0");
    }
    const w = Math.max(1.5, Math.min(44, bw * .68)), step = Math.ceil(N / Math.floor((W - m.l) / 74));
    const f = (d) => d.toLocaleDateString("ro-RO", { day: "numeric", month: "short" }).replace(".", "");
    const name = (d) => week ? "cea care începe pe " + d.toLocaleDateString("ro-RO", { day: "numeric", month: "long" }) : d.toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });
    cur.forEach((v, i) => {
      const x = m.l + bw * i + (bw - w) / 2, h = H - m.b - y(v), q = Math.min(4, w / 2), g = el("g", { class: "col" }, svg);
      el("path", { d: `M${x},${H - m.b}v${-(h - q)}q0,${-q} ${q},${-q}h${w - 2 * q}q${q},0 ${q},${q}v${h - q}z`, fill: "#007d75" }, g);
      const pw = Math.min(bw - 1, w + 4);
      el("rect", { x: x + w / 2 - pw / 2, y: y(prev[i]) - 2, width: pw, height: 4, fill: "#fff" }, svg).style.pointerEvents = "none";
      el("rect", { x: x + w / 2 - pw / 2, y: y(prev[i]) - 1, width: pw, height: 2, fill: "#6f8583" }, svg).style.pointerEvents = "none";
      el("rect", { x: m.l + bw * i, y: 0, width: bw, height: H - m.b, fill: "transparent" }, g);
      if (i % step === 0) el("text", { x: x + w / 2, y: H - 6, "text-anchor": i ? "middle" : "start", class: "ax" }, svg, f(ds[i]));
      hover(g, () => tipRows(week ? "Săptămâna din " + f(ds[i]) : name(ds[i]), [{ label: "Acum", value: lei(v), color: "#1fa59b" }, { label: `Cu ${P} zile înainte`, value: lei(prev[i]), color: "#a9c3bf" }]));
    });
    const bx = Math.min(W - 36, Math.max(m.l + 36, m.l + bw * (best + .5)));
    el("text", { x: bx, y: Math.min(y(cur[best]), y(prev[best])) - 7, "text-anchor": "middle", class: "dl" }, svg, lei(cur[best])).style.pointerEvents = "none";
    $("#days-sub").textContent = `Cea mai bună ${week ? "săptămână" : "zi"}: ${name(ds[best])}, cu ${lei(cur[best])}.`;
  }

  /* ---------- Ce poți câștiga în plus ---------- */
  function gains() {
    const avg = M.R / M.O, left = avg * (1 - GOODS - SHIP), carts = Math.round(M.O * .62);
    const A = [
      ["Recuperează coșurile abandonate", carts * .1 * left, `${num(carts)} de oameni au pus produse în coș și au plecat. Un email automat aduce înapoi cam 10% dintre ei.`],
      ["Mută jumătate din marketplace pe site", M.O * CH[0][1] * .5 * (CH[0][2] - CH[2][2]), `O comandă costă ${CH[0][2]} lei acolo și ${CH[2][2]} lei pe site-ul tău.`],
      ["Scrie-le clienților vechi", M.O * .05 * (left - CH[3][2]), `Calculat pentru 5% comenzi în plus, la ${CH[3][2]} lei fiecare.`],
    ];
    const t = sum(A.filter((_, i) => on.has(i)).map((a) => a[1]));
    $("#acts").innerHTML = A.map((a, i) => `<li><button type="button" data-i="${i}" aria-pressed="${on.has(i)}"><span class="bx" aria-hidden="true">✓</span><b>${a[0]}</b><em>+${lei(a[1])}</em><small>${a[2]}</small></button></li>`).join("");
    $("#total").innerHTML = t ? `Ți-ar rămâne, în loc de ${lei(M.profit)}<b>${lei(M.profit + t)}</b>` : `Alege ce ai face și vezi cât ți-ar rămâne<b>${lei(M.profit)}</b>`;
  }

  /* ---------- Produse și canale ---------- */
  function products() {
    const over = (M.ads + M.ship) / M.R;
    const all = PRODUCTS.map(([n, sh, m], i) => ({ n, rev: M.R * sh, profit: M.R * sh * (m - over), rest: i === PRODUCTS.length - 1 }));
    const named = all.filter((x) => !x.rest), top = (key) => [...named].sort((a, b) => b[key] - a[key]);
    const list = [...top(by), all.find((x) => x.rest)], max = Math.max(...all.map((x) => x.rev));
    $("#prods").innerHTML = list.map((x) => `<div class="prod"><span>${esc(x.n)}</span><div class="bar"><span style="width:${(x.rev / max) * 100}%"><i style="width:${(x.profit / x.rev) * 100}%"></i><i></i></span></div><b>${lei(x[by])}</b></div>`).join("");
    [...$("#prods").children].forEach((row, i) => hover(row, () => tipRows(list[i].n, [{ label: "Vânzări", value: lei(list[i].rev) }, { label: "Îți rămân", value: lei(list[i].profit), color: "#f5ae3d" }, { label: "Din 100 lei", value: num((list[i].profit / list[i].rev) * 100) + " lei" }])));
    const s1 = top("rev")[0], p1 = top("profit")[0];
    $("#prod-sub").innerHTML = `${esc(s1.n)} aduce ${lei(s1.rev)}, dar îți lasă ${lei(s1.profit)}. ${esc(p1.n)} îți lasă ${lei(p1.profit)}.`;
  }
  function channels() {
    const left = (M.R / M.O) * (1 - GOODS - SHIP);
    $("#chans").innerHTML = CH.map((c, i) => `<div class="chan"><p><b>${c[0]}</b><span>${num(M.O * c[1])} comenzi</span></p><div class="cost"><i style="width:${(c[2] / 46) * 78}%"></i>${c[2]} lei</div><p class="v">${VERDICT[i]} Îți rămân ${lei(left - c[2])} pe comandă.</p></div>`).join("");
  }

  /* ---------- Ore ---------- */
  function hours() {
    const HR = [...Array(15)].map((_, i) => i + 8), DOW = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"], full = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă", "Duminică"], q = rng(7);
    const val = DOW.map((_, d) => HR.map((_, h) => (0.5 + Math.exp(-((h - 5) ** 2) / 6) * 2.2 + Math.exp(-((h - 12.5) ** 2) / 4) * 4.4) * wk[d] * (0.85 + q() * 0.3)));
    const max = Math.max(...val.flat()), A = [226, 238, 235], B = [0, 125, 117], C = [4, 62, 60];
    const mix = (t) => { const [a, b, u] = t < .6 ? [A, B, t / .6] : [B, C, (t - .6) / .4]; return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * u))})`; };
    const n = $("#heat");
    n.className = "heat"; n.style.gridTemplateColumns = "26px repeat(15, minmax(0, 1fr))";
    n.innerHTML = val.map((row, d) => `<span class="heat__lab">${DOW[d]}</span>` + row.map((v, h) => `<span class="heat__cell" data-d="${d}" data-h="${h}" style="background:${mix(v / max)}"></span>`).join("")).join("") + "<span></span>" + HR.map((h) => `<span class="heat__lab heat__lab--c">${h}</span>`).join("");
    n.querySelectorAll(".heat__cell").forEach((c) => { const { d, h } = c.dataset; hover(c, () => tipRows(`${full[d]}, ora ${HR[h]}`, [{ label: "Comenzi, în medie", value: dec(val[d][h]) }])); });
    $("#scale").style.background = `linear-gradient(90deg, ${mix(0)}, ${mix(.6)}, ${mix(1)})`;
  }

  function render() {
    M = model(rev.slice(-P), ord.slice(-P)); V = model(rev.slice(-2 * P, -P), ord.slice(-2 * P, -P));
    const g = (a, b) => ((a - b) / b) * 100, gr = g(M.R, V.R), sg = (x) => `${x >= 0 ? "▲ +" : "▼ −"}${dec(Math.abs(x))}%`;
    $("#keep").innerHTML = `${num(M.profit)}<small>lei</small>`;
    $("#sold").textContent = lei(M.R); $("#days").textContent = P > 19 ? `${P} de zile` : `${P} zile`;
    $("#f-ord").innerHTML = `${num(M.O)}<small>${sg(g(M.O, V.O))}</small>`;
    $("#f-avg").innerHTML = `${lei(M.R / M.O)}<small>${sg(g(M.R / M.O, V.R / V.O))}</small>`;
    $("#days-h").textContent = `Vânzările au ${gr >= 0 ? "crescut" : "scăzut"} cu ${dec(Math.abs(gr))}%`;
    const month = sum(rev.slice(-30)), T = 165000;
    $("#goal").innerHTML = `<div>Obiectiv pe 30 de zile: <b>${lei(T)}</b></div><span><i style="width:${Math.min(100, (month / T) * 100)}%"></i></span><div>${month < T ? `mai ai <b>${lei(T - month)}</b>` : "<b>atins</b>"}</div>`;
    flow(); daily(); gains(); products(); channels();
  }

  D.seg("#period", (v) => { P = +v; render(); });
  D.seg("#sort", (v) => { by = v; products(); });
  $("#acts").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); gains(); $(`#acts [data-i="${i}"]`).focus({ preventScroll: true });
  });
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { flow(); daily(); }, 120); });
  hours(); render();
})();
