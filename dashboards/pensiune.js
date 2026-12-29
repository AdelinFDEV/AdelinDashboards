/* Nopți, comisioane și camere goale · Brumar (date fictive). O fereastră = o cameră într-o noapte. */
(() => {
  const { rng, sum, num, hover, tipRows } = D, $ = (s) => document.querySelector(s), lei = (n) => num(n) + "\u00a0lei";
  const COM = .17, COST = 110, N = 31; // comisionul Booking; curățenie, lenjerie și mic dejun pe noapte
  const nopti = (n) => n === 1 ? "o noapte" : `${num(n)} ${n % 100 > 19 || (n && n % 100 === 0) ? "de " : ""}nopți`;
  // nume, preț de bază (aceleași ca pe site)
  const R = [["Mansarda 1", 560], ["Mansarda 2", 560], ["Șemineu", 980], ["Creastă 1", 520], ["Creastă 2", 520], ["Familie", 720], ["Brad 1", 420], ["Brad 2", 420], ["Brad 3", 420]];
  const ZI = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"], wd = (d) => new Date(2027, 0, d).getDay();
  const we = (d) => wd(d) === 5 || wd(d) === 6, price = (r, d) => Math.round(R[r][1] * (we(d) ? 1.2 : 1) * (d <= 6 ? 1.25 : 1) / 10) * 10;
  const CH = { bk: "Booking", tel: "telefon", web: "site" };

  /* ---------- Rezervările lunii ---------- */
  const rnd = rng(61), cells = [], stays = [];
  R.forEach((_, r) => {
    let d = 1;
    while (d <= N) {
      const f = d <= 5 ? .86 : wd(d) === 5 ? .8 : wd(d) === 6 ? .72 : wd(d) === 4 ? .3 : .2;
      if (rnd() < f) {
        const len = Math.min(N - d + 1, d <= 4 ? 2 + Math.floor(rnd() * 3) : wd(d) === 5 ? 2 + (rnd() < .25) : 1 + Math.floor(rnd() * 2.4)), x = rnd();
        const s = { r, a: d, len, ch: x < .6 ? "bk" : x < .82 ? "tel" : "web", k: rnd() }; stays.push(s);
        for (let i = 0; i < len; i++) cells.push({ r, d: d + i, s, p: price(r, d + i) });
        d += len;
      } else { cells.push({ r, d, p: price(r, d), p0: price(r, d) }); d++; }
    }
  });
  const at = (r, d) => cells.find((c) => c.r === r && c.d === d);
  const sold = cells.filter((c) => c.s), bk = sold.filter((c) => c.s.ch === "bk"), total = sum(sold.map((c) => c.p)), fee0 = sum(bk.map((c) => c.p)) * COM, avg = total / sold.length;
  const order = stays.filter((s) => s.ch === "bk").sort((a, b) => a.k - b.k);
  const chan = (c) => c.s.moved ? "web" : c.s.ch;
  let pct = 0, sel = cells.filter((c) => !c.s && wd(c.d) === 2 && c.d > 9)[0];

  /* ---------- Casa ---------- */
  const house = $("#house");
  house.innerHTML = R.map(([n], r) => `<span class="rm" style="--r:${r + 1}">${n}</span>`).join("") + Array.from({ length: N }, (_, i) => `<span class="dn${we(i + 1) ? " we" : ""}" style="--d:${i + 1}">${i + 1}</span>`).join("");
  const label = (c) => `${R[c.r][0]}, ${ZI[wd(c.d)]} ${c.d} ianuarie, ${c.s ? "rezervată prin " + CH[chan(c)] : c.offer ? "la ofertă" : "goală"}`;
  cells.forEach((c) => {
    const b = document.createElement("button"); b.type = "button"; c.el = b; b.style.cssText = `--r:${c.r + 1};--d:${c.d}`;
    b.onclick = () => { sel = c; draw(); if (innerWidth <= 960) $("#one").scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    hover(b, () => tipRows(`${R[c.r][0]}, ${c.d} ianuarie`, [{ label: c.s ? "Rezervată prin " + CH[chan(c)] : c.offer ? "La ofertă" : "Goală", value: lei(c.p) }]));
    house.appendChild(b);
  });
  house.addEventListener("keydown", (e) => {
    const flip = innerWidth <= 760, k = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key]; if (!k) return;
    const [y, x] = flip ? [k[1], k[0]] : k, n = at(sel.r + y, sel.d + x); e.preventDefault(); if (n) { sel = n; draw(); n.el.focus(); }
  });

  /* ---------- Noaptea aleasă ---------- */
  const one = $("#one");
  one.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; const id = b.id;
    if (id === "offer") sel.offer = !sel.offer;
    else { const v = sel.p + (id === "up" ? 20 : -20); if (v >= sel.p0 * .55 && v <= sel.p0 * 1.3) sel.p = v; }
    draw(); $("#" + id).focus({ preventScroll: true });
  });
  const line = (a, b, cls = "") => `<div class="${cls}"><dt>${a}</dt><dd>${b}</dd></div>`;
  function card() {
    const c = sel, head = `<p class="when">${ZI[wd(c.d)][0].toUpperCase() + ZI[wd(c.d)].slice(1)}, ${c.d} ianuarie</p><h2>${R[c.r][0]}</h2>`;
    if (!c.s) {
      one.innerHTML = `${head}<p class="st0">${c.offer ? "La ofertă pe site" : "Încă goală"}</p>
        <div class="step"><span id="pl">Preț</span><div role="group" aria-labelledby="pl"><button type="button" id="dn" aria-label="Cu 20 de lei mai puțin">−</button><output>${lei(c.p)}</output><button type="button" id="up" aria-label="Cu 20 de lei mai mult">+</button></div></div>
        <dl>${line("Dacă se vinde pe site, îți rămân", lei(c.p - COST), "sum")}${line("Prin Booking, îți rămân", lei(c.p * (1 - COM) - COST))}</dl>
        <button type="button" class="go2" id="offer">${c.offer ? "Scoate oferta" : c.p < c.p0 ? `Pune-o la ofertă cu ${lei(c.p)}` : "Pune-o la ofertă pe site"}</button>`;
    } else {
      const s = c.s, T = sum(cells.filter((x) => x.s === s).map((x) => x.p)), f = chan(c) === "bk" ? T * COM : 0, w = chan(c);
      one.innerHTML = `${head}<p class="st0"><i class="${w}"></i>${s.moved ? "Mutată de pe Booking pe site" : "Rezervată prin " + CH[w]}, ${nopti(s.len)}</p>
        <dl>${line("Plătește oaspetele", lei(T))}${line("Comision", f ? "−" + lei(f) : "0 lei")}${line("Curățenie, lenjerie, mic dejun", "−" + lei(COST * s.len))}${line("Îți rămân", lei(T - f - COST * s.len), "sum")}</dl>`;
    }
  }

  function draw() {
    const goal = bk.length * pct / 100; let n = 0; order.forEach((s) => { s.moved = pct === 100 || n + s.len / 2 <= goal && pct > 0; if (s.moved) n += s.len; });
    cells.forEach((c) => { c.el.className = "w " + (c.s ? chan(c) : c.offer ? "of" : "no") + (c === sel ? " on" : ""); c.el.tabIndex = c === sel ? 0 : -1; c.el.setAttribute("aria-label", label(c)); c.el.setAttribute("aria-pressed", c === sel); });
    const cnt = (k) => sold.filter((c) => chan(c) === k).length, saved = sum(bk.filter((c) => c.s.moved).map((c) => c.p)) * COM, off = cells.filter((c) => c.offer);
    $("#key").innerHTML = [["web", "pe site-ul tău", cnt("web")], ["tel", "la telefon", cnt("tel")], ["bk", "prin Booking", cnt("bk")], ["no", "goale", cells.length - sold.length]].map(([k, t, v]) => `<span><i class="${k}"></i><b>${v}</b> ${t}</span>`).join("");
    $("#say").innerHTML = !pct ? `Booking oprește ${lei(fee0)} din ianuarie. <em>E cât ${nopti(Math.round(fee0 / avg))} vândute pe gratis.</em>`
      : `Cu ${pct === 100 ? "toate rezervările" : pct + "% din Booking"} pe site-ul tău, <em>păstrezi ${lei(saved)} în ianuarie.</em>`;
    $("#save").innerHTML = pct ? `Comision rămas: <b>${lei(fee0 - saved)}</b>, în loc de ${lei(fee0)}.` : `Comision acum: <b>${lei(fee0)}</b>, adică 17% din ce aduce Booking.`;
    $("#pct").value = pct; $("#pct").style.setProperty("--p", pct + "%"); $("#pct").setAttribute("aria-valuetext", `${pct}% din rezervările de pe Booking, păstrezi ${lei(saved)}`);
    $("#third").textContent = pct ? "Înapoi la cum e acum" : "Mută 30% pe site-ul tău";
    if (off.length) $("#save").innerHTML += ` La ofertă: ${nopti(off.length)}, de până la <b>${lei(sum(off.map((c) => c.p)))}</b>.`;
    card();
  }
  $("#pct").addEventListener("input", (e) => { pct = +e.target.value; draw(); });
  $("#third").onclick = () => { pct = pct ? 0 : 30; draw(); };

  /* ---------- Aceeași noapte, sume diferite ---------- */
  $("#split").innerHTML = [["Prin Booking", .17, "bk"], ["La telefon", 0, "tel"], ["Pe site-ul tău", 0, "web"]].map(([n, f, k]) => { const P = 520, c = P * f, l = P - c - COST, w = (v) => v / P * 100 + "%"; return `<div class="sp"><b>${n}</b><div class="sp__b"><i class="left" style="width:${w(l)}"><em>${lei(l)} îți rămân</em></i><i class="cost" style="width:${w(COST)}"><em>${num(COST)}</em></i>${c ? `<i class="fee" style="width:${w(c)}"><em>${num(c)}</em></i>` : ""}</div></div>`; }).join("") + '<p class="key2"><span><i class="cost"></i>curățenie, lenjerie, mic dejun</span><span><i class="fee"></i>comision</span></p>';

  /* ---------- Zilele săptămânii ---------- */
  const O = [1, 2, 3, 4, 5, 6, 0].map((w) => { const A = cells.filter((c) => wd(c.d) === w); return { w, v: Math.round(A.filter((c) => c.s).length / A.length * 100) }; });
  const mid = cells.filter((c) => wd(c.d) < 5), em = Math.round(mid.filter((c) => !c.s).length / mid.length * 100);
  $("#days-h").textContent = `De duminică până joi, ${em}% din camere sunt goale`;
  $("#days").innerHTML = O.map(({ w, v }) => `<div class="${w === 5 || w === 6 ? "we" : ""}"><b>${v}</b><i style="height:${v * 1.7}px"></i><span>${ZI[w][0].toUpperCase() + ZI[w][1]}</span></div>`).join("");
  draw();
})();
