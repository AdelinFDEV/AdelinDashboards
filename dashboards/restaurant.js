/* Meniu și câștig pe fel · Ograda (date fictive). Lungimea barei = lei pe porție, grosimea = porții vândute, suprafața = bani pe lună. */
(() => {
  const { sum, num, hover, tipRows } = D, $ = (s) => document.querySelector(s), NB = "\u00a0";
  const lei = (n) => num(n) + NB + "lei", bani = (n) => (Math.abs(n - Math.round(n)) < .005 ? num(n) : n.toFixed(2).replace(".", ",")) + NB + "lei";
  const por = (n) => n === 1 ? "o porție" : `${num(n)} ${n % 100 > 19 || (n && n % 100 === 0) ? "de " : ""}porții`;
  const LOW = .55, DROP = .6, MAXP = 68;
  // [nume, preț, ingrediente pe porție, porții pe lună]
  const M = [
    ["Lipie cu smântână, slănină și ceapă", 34, 8.5, 410], ["Ciorbă de văcuță", 26, 13.9, 380], ["Papanași cu smântână și afine", 28, 7.2, 330],
    ["Cartofi la cuptor cu rozmarin", 16, 3, 300], ["Ciorbă de fasole în pâine", 28, 8.4, 260], ["Pui de țară la cuptor", 48, 17, 240],
    ["Lipie cu ciuperci de pădure", 36, 10, 210], ["Ciolan de porc la cuptor", 62, 27.5, 190], ["Cârnați de casă cu fasole", 44, 15, 170],
    ["Plăcintă cu brânză și mărar", 26, 7, 160], ["Platoul Ogrăzii", 58, 29.5, 150], ["Păstrăv la cuptor", 52, 28, 120],
    ["Vinete umplute cu nuci", 38, 10.5, 110], ["Pastramă de berbecuț", 59, 31, 100],
  ].map(([n, p, c, q], i) => ({ i, n, p0: p, c0: c, q0: q, p, c }));
  const by = (n) => M.find((d) => d.n.startsWith(n));
  const TIPS = [
    { d: by("Ciorbă de văcuță"), p: 29, t: "Ciorba de văcuță la 29 lei", s: "Se vinde mult și lasă cel mai puțin" },
    { d: by("Platoul"), p: 63, t: "Platoul Ogrăzii la 63 lei", s: "Se împarte la masă, 5 lei se simt puțin" },
    { d: by("Păstrăv"), c: 24, t: "Păstrăv de la alt furnizor", s: "Ingrediente: 24 lei, nu 28" },
    { d: by("Pastramă"), p: 64, t: "Pastrama la 64 lei", s: "Cine o vrea nu o alege pentru preț" },
  ];
  const qty = (d) => Math.max(0, Math.round(d.q0 * (1 - DROP * (d.p - d.p0) / d.p0)));
  const left = (d) => d.p - d.c, month = (d) => left(d) * qty(d), base = (d) => (d.p0 - d.c0) * d.q0;
  const low = (d) => left(d) / d.p < LOW, touched = (d) => d.p !== d.p0 || d.c !== d.c0;
  const done = (t) => (t.p === undefined || t.d.p === t.p) && (t.c === undefined || t.d.c === t.c);
  const inRange = (k, v) => { const o = sel[k + "0"]; return v >= o * .7 && v <= o * 1.3 && (k === "p" ? v > sel.c && v <= MAXP : v < sel.p); }; // cel mult 30% față de azi
  const SORT = { all: base, one: (d) => d.p0 - d.c0, qty: (d) => d.q0 };
  let sel = TIPS[0].d, sort = "all";

  /* ---------- Meniul ---------- */
  const rows = $("#rows");
  M.forEach((d) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "row"; d.el = b;
    b.innerHTML = `<span class="nm">${d.n}</span><span class="lane"><i class="in-b"><em></em></i><i class="co-b"></i></span><span class="mo"></span>`;
    b.onclick = () => { sel = d; draw(); if (innerWidth <= 960) $("#edit").scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    hover(b.querySelector(".lane"), () => tipRows(d.n, [{ label: "Preț", value: bani(d.p) }, { label: "Ingrediente", value: bani(d.c) }, { label: "Îți rămâne", value: `${bani(left(d))} (${Math.round(left(d) / d.p * 100)}%)` }, { label: "Porții pe lună", value: num(qty(d)) }]));
  });
  const place = () => [...M].sort((a, b) => SORT[sort](b) - SORT[sort](a)).forEach((d) => rows.appendChild(d.el));

  /* ---------- Editorul ---------- */
  const ed = $("#edit");
  ed.innerHTML = `<h2 id="e-n"></h2><p class="e-big"><b id="e-l"></b><span id="e-p"></span></p>
    ${[["p", "Prețul din meniu", 1], ["c", "Ingredientele", 1]].map(([k, l]) => `<div class="step"><span id="l-${k}">${l}</span><div role="group" aria-labelledby="l-${k}"><button type="button" data-k="${k}" data-d="-1" aria-label="${l}: cu un leu mai puțin">−</button><output id="v-${k}"></output><button type="button" data-k="${k}" data-d="1" aria-label="${l}: cu un leu mai mult">+</button></div></div>`).join("")}
    <div class="e-res" id="e-r" aria-live="polite"></div>`;
  ed.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "undo") { sel.p = sel.p0; sel.c = sel.c0; draw(); ed.querySelector("[data-k]").focus({ preventScroll: true }); return; }
    const k = b.dataset.k, v = sel[k] + +b.dataset.d;
    if (inRange(k, v)) sel[k] = Math.round(v * 100) / 100;
    draw();
  });

  $("#tips").innerHTML = TIPS.map((t, i) => `<button type="button" class="tp" data-i="${i}" aria-pressed="false"><i aria-hidden="true"></i><span><b>${t.t}</b>${t.s}</span><strong></strong></button>`).join("");
  const set = (t, on) => { if (t.p !== undefined) t.d.p = on ? t.p : t.d.p0; if (t.c !== undefined) t.d.c = on ? t.c : t.d.c0; };
  const worth = (t) => { const x = { ...t.d, p: t.p ?? t.d.p0, c: t.c ?? t.d.c0 }; return month(x) - base(x); };
  $("#tips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const t = TIPS[b.dataset.i]; set(t, !done(t)); sel = t.d; draw(); });
  $("#all").onclick = () => { if (M.some(touched)) M.forEach((d) => { d.p = d.p0; d.c = d.c0; }); else TIPS.forEach((t) => set(t, true)); draw(); };
  $("#sort").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; sort = b.dataset.v;
    [...$("#sort").children].forEach((x) => x.setAttribute("aria-pressed", x === b)); place();
  });

  function draw() {
    M.forEach((d) => {
      const h = Math.max(18, qty(d) * .185), l = left(d), el = d.el;
      el.classList.toggle("low", low(d)); el.classList.toggle("on", d === sel); el.setAttribute("aria-pressed", d === sel);
      el.querySelector(".lane").style.height = h + "px";
      el.querySelector(".in-b").style.width = l / MAXP * 100 + "%"; el.querySelector(".co-b").style.width = d.c / MAXP * 100 + "%";
      el.querySelector("em").textContent = bani(l);
      const df = month(d) - base(d);
      el.querySelector(".mo").innerHTML = `<b>${lei(month(d))}</b>${touched(d) && Math.round(df) ? `<small>${df > 0 ? "+" : "−"}${num(Math.abs(df))}</small>` : ""}`;
    });
    const d = sel, df = month(d) - base(d), lost = d.q0 - qty(d);
    $("#e-n").textContent = d.n; $("#e-l").textContent = bani(left(d)); ed.classList.toggle("low", low(d));
    $("#e-p").textContent = `îți rămân dintr-o porție, adică ${Math.round(left(d) / d.p * 100)}% din preț`;
    $("#v-p").textContent = bani(d.p); $("#v-c").textContent = bani(d.c);
    $("#e-r").innerHTML = touched(d)
      ? `<p><b>${df >= 0 ? "+" : "−"}${lei(Math.abs(df))} pe lună</b>${lost > 0 ? `Vinzi cam ${por(lost)} mai puțin.` : lost < 0 ? `Vinzi cam ${por(-lost)} mai mult.` : "Vinzi la fel de mult."}</p><button type="button" id="undo">Anulează</button>`
      : `<p><b>${lei(month(d))} pe lună</b>din ${por(d.q0)} vândute</p>`;
    TIPS.forEach((t, i) => { const b = $("#tips").children[i]; b.setAttribute("aria-pressed", done(t)); b.querySelector("strong").textContent = "+" + lei(worth(t)); });
    const T = sum(M.map(month)) - sum(M.map(base)), any = M.some(touched), n = M.filter(touched).length, c = TIPS[0].d;
    $("#say").innerHTML = !any ? `Vinzi ${c.q0} de ciorbe de văcuță pe lună. <em>Îți rămân doar ${bani(c.p0 - c.c0)} din fiecare.</em>`
      : `${n === 1 ? "Cu o singură schimbare" : `Cu ${["", "", "două", "trei", "patru", "cinci"][n] || n} schimbări`} în meniu ${Math.round(T) >= 0 ? `îți rămân <em>cu ${lei(T)} mai mult pe lună.</em>` : `îți rămân <em>cu ${lei(-T)} mai puțin pe lună.</em>`}`;
    $("#say").className = any && T >= 0 ? "up" : "";
    $("#all").textContent = any ? "Înapoi la meniul de azi" : "Aplică cele patru schimbări";
  }

  /* ---------- Ingrediente: [nume, kg pe lună, preț în septembrie, preț azi, unde apare] ---------- */
  const ING = [["Carne de vită", 57, 52, 59, "ciorba de văcuță"], ["Păstrăv proaspăt", 48, 38, 45, "păstrăvul la cuptor"], ["Slănină afumată", 40, 34, 39, "lipia casei, platoul"], ["Smântână", 60, 17, 18, "papanașii, lipia casei"], ["Cartofi", 110, 3.2, 2.9, "cartofii, puiul la cuptor"]]
    .map(([n, k, a, b, w]) => ({ n, a, b, w, v: k * (b - a) })), mx = Math.max(...ING.map((x) => x.v));
  $("#ing-h").textContent = `Ingredientele te costă cu ${lei(sum(ING.map((x) => x.v)))} mai mult decât în septembrie`;
  $("#ing").innerHTML = ING.map((x) => `<div class="ig${x.v < 0 ? " less" : ""}"><div><b>${x.n}</b><span>${x.w}</span></div><div class="ig__b"><i style="width:${Math.abs(x.v) / mx * 52}%"></i><b>${x.v > 0 ? "+" : "−"}${lei(Math.abs(x.v))}</b></div><span class="ig__p">${bani(x.a)} → <b>${bani(x.b)}</b> pe kg</span></div>`).join("");

  /* ---------- Mâncarea aruncată ---------- */
  const W = [312, 268, 164, 141, 118, 126, 211], DAY = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];
  $("#waste-h").textContent = `Arunci mâncare de ${lei(sum(W))} pe lună, mai ales lunea`;
  $("#waste").innerHTML = W.map((v, i) => `<div class="${i ? "" : "top1"}"><b>${v}</b><i style="height:${v / 312 * 170}px"></i><span>${DAY[i]}</span></div>`).join("");

  place(); draw();
})();
