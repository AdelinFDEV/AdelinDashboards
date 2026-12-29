/* Programări · Studio Bella (date fictive). Sus: săptămâna viitoare, care se mai poate umple. Jos: ce s-a pierdut deja. */
(() => {
  const { rng, sum, num, hover, tipRows } = D, lei = (n) => num(n) + "\u00a0lei", $ = (s) => document.querySelector(s);
  const DAY = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"], SH = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ"], H0 = 9, H1 = 19;
  const FILL = [.42, .5, .66, .74, .92, .95];
  // nume, ore, preț, materiale
  const S = { gene: ["Extensii gene", 2, 320, 44], facial: ["Tratament facial", 1, 165, 44], mani: ["Manichiură semipermanentă", 1.5, 160, 16], spr: ["Laminare sprâncene", 1, 110, 18], vops: ["Vopsit și coafat", 2.5, 290, 70], epil: ["Epilare", 1, 100, 12], pedi: ["Pedichiură", 1, 90, 16], tuns: ["Tuns și coafat", 1, 75, 13] };
  const STAFF = [["Andreea", "unghii", ["mani", "pedi"], 9, 17], ["Ioana", "coafor", ["vops", "tuns"], 11, 19], ["Maria", "gene, sprâncene", ["gene", "spr"], 9, 17], ["Elena", "cosmetică", ["facial", "epil"], 11, 19]];
  const NAMES = ["Ana", "Bianca", "Carmen", "Daria", "Denisa", "Diana", "Ema", "Flavia", "Georgiana", "Iulia", "Larisa", "Laura", "Mara", "Mihaela", "Monica", "Oana", "Paula", "Roxana", "Sorina", "Teodora"];
  // cliente care nu au mai venit: nume, angajata, serviciul, zile de la ultima vizită
  const LOST = [["Raluca P.", 2, "gene", 91], ["Simona T.", 3, "facial", 82], ["Cristina D.", 0, "mani", 74], ["Irina V.", 2, "spr", 71], ["Alina M.", 1, "vops", 68], ["Corina B.", 1, "tuns", 66], ["Gabriela S.", 0, "pedi", 63], ["Nicoleta R.", 3, "epil", 61]].map(([n, w, s, d]) => ({ n, w, s, d }));

  const hh = (t) => `${Math.floor(t)}:${t % 1 ? "30" : "00"}`;
  const hrs = (h) => `${String(h).replace(".", ",")} ${h === 1 ? "oră" : "ore"}`;
  const ofN = (n, one, many) => n === 1 ? one : `${num(n)} ${n % 100 > 19 || (n % 100 === 0 && n) ? "de " : ""}${many}`;
  const worth = (w, h) => Math.max(...STAFF[w][2].map((k) => Math.floor(h / S[k][1]) * S[k][2]));

  /* ---------- Săptămâna viitoare ---------- */
  const monday = new Date(); monday.setDate(monday.getDate() + (8 - (monday.getDay() || 7)));
  const dateOf = (d) => { const x = new Date(monday); x.setDate(x.getDate() + d); return x; };
  const slots = [], r = rng(24);
  DAY.forEach((_, d) => STAFF.forEach(([, , ks, a, b], w) => {
    let t = a;
    while (t < b) {
      const left = b - t, ok = (h) => h <= left && (left - h === 0 || left - h >= 1), eve = t >= 15 ? .2 : t < 11 ? -.1 : 0;
      const fit = ks.filter((k) => ok(S[k][1]));
      if (fit.length && r() < FILL[d] + eve) {
        const k = fit[Math.floor(r() * fit.length)];
        slots.push({ d, w, t, h: S[k][1], type: r() < .17 ? "maybe" : "full", k, n: NAMES[Math.floor(r() * NAMES.length)], p: S[k][2] }); t += S[k][1];
      } else {
        const last = slots[slots.length - 1], h = left < 2 ? left : 1;
        if (last && last.type === "gap" && last.d === d && last.w === w && last.h + h <= 3) last.h += h; else slots.push({ d, w, t, h, type: "gap" });
        t += h;
      }
    }
  }));
  slots.forEach((s, i) => (s.id = i));
  let nextId = slots.length, day = 0, won = 0, sel = null, busy = false, lastWon = "";
  const gaps = () => slots.filter((s) => s.type === "gap");
  const fits = (g) => LOST.filter((c) => !c.done && c.w === g.w && S[c.s][1] <= g.h);
  sel = gaps().filter((g) => fits(g).length).sort((a, b) => worth(b.w, b.h) - worth(a.w, a.h))[0] || gaps()[0]; day = sel.d;

  function agenda() {
    const pos = (t) => ((t - H0) / (H1 - H0)) * 100;
    $("#axis").innerHTML = [...Array(H1 - H0 + 1)].map((_, i) => `<span style="left:${i * 10}%">${H0 + i}</span>`).join("");
    $("#nav").innerHTML = SH.map((n, d) => `<button type="button" data-day="${d}" aria-pressed="${d === day}" aria-label="${DAY[d]}">${n}<small>${gaps().filter((g) => g.d === d).length} goale</small></button>`).join("");
    $("#week").innerHTML = DAY.map((n, d) => `<div class="day${d === day ? " is-day" : ""}"><h3>${n}<small>${dateOf(d).toLocaleDateString("ro-RO", { day: "numeric", month: "short" }).replace(".", "")}</small></h3>` + STAFF.map((p, w) => `<div class="who" style="grid-column:2">${p[0]}</div><div class="lane" style="grid-column:3">` + slots.filter((s) => s.d === d && s.w === w).map((s) => {
      const st = `style="left:${pos(s.t)}%;width:calc(${s.h * 10}% - 2px)"`;
      if (s.type === "gap") return `<button type="button" class="slot gap" data-id="${s.id}" aria-pressed="${s === sel}" aria-label="Loc gol, ${n}, ${p[0]}, ${hh(s.t)}–${hh(s.t + s.h)}, ${lei(worth(w, s.h))}" ${st}>${num(worth(w, s.h))}<span class="lei"> lei</span></button>`;
      return `<span class="slot ${s.type === "maybe" ? "maybe" : s.type === "won" ? "won-s" : ""}" data-id="${s.id}" ${st}>${s.n}</span>`;
    }).join("") + "</div>").join("") + "</div>").join("");
    document.querySelectorAll(".slot").forEach((e) => {
      const s = slots.find((x) => x.id === +e.dataset.id);
      hover(e, () => tipRows(`${STAFF[s.w][0]}, ${hh(s.t)}–${hh(s.t + s.h)}`, s.type === "gap" ? [{ label: "Loc gol", value: lei(worth(s.w, s.h)) }] : [{ label: s.k ? S[s.k][0] : "Ofertă", value: lei(s.p) }, { label: s.n, value: s.type === "maybe" ? "neconfirmată" : "confirmată" }]));
    });
    const G = gaps(), money = sum(G.map((g) => worth(g.w, g.h)));
    $("#say").innerHTML = G.length ? `Săptămâna viitoare ai ${ofN(G.length, "un loc gol", "locuri goale")}. Adică <em>${lei(money)}</em> pe care încă îi poți câștiga.` : "Săptămâna viitoare ești plin. Nu mai ai niciun loc gol.";
    $("#won").innerHTML = won ? `<b>+${lei(won)}</b>ai umplut până acum` : "";
  }

  function panel() {
    const m = slots.filter((s) => s.type === "maybe");
    $("#risk").innerHTML = m.length ? `${ofN(m.length, "O programare", "programări")} fără confirmare, în valoare de ${lei(sum(m.map((s) => s.p)))}.<br><button type="button" class="btn" id="remind">Trimite un reminder</button>` : "Toate programările sunt confirmate.";
    if (!sel) { $("#pick").innerHTML = `<h2>Totul e ocupat</h2><p>${lastWon}</p>`; return; }
    const c = fits(sel).sort((a, b) => S[b.s][2] - S[a.s][2]), v = worth(sel.w, sel.h), p = STAFF[sel.w];
    $("#pick").innerHTML = `<h2>${DAY[sel.d]}, <span style="white-space:nowrap">${hh(sel.t)}–${hh(sel.t + sel.h)}</span>, la ${p[0]}</h2><p>${lastWon || `Loc gol de ${hrs(sel.h)}, ${p[1]}. Cui îi scrii?`}</p><ul class="cand">` +
      c.map((x) => `<li><b>${x.n}<span style="margin:0;color:inherit;font-size:inherit">${lei(S[x.s][2])}</span></b><span>${S[x.s][0]}. Nu a mai venit de ${ofN(x.d, "o zi", "zile")}.</span><button type="button" class="btn" data-c="${LOST.indexOf(x)}">Trimite mesaj</button></li>`).join("") +
      `<li><b>Ofertă −15%<span style="margin:0;color:inherit;font-size:inherit">${lei(v * .85)}</span></b><span>Mesaj către clientele care vin de obicei la ${p[0]}.</span><button type="button" class="btn" data-c="offer">Trimite oferta</button></li></ul>`;
  }

  function book(key) {
    const g = sel, c = key === "offer" ? null : LOST[+key], before = worth(g.w, g.h);
    const h = c ? S[c.s][1] : g.h, rest = g.h - h, use = rest >= 1 ? h : g.h;
    slots.splice(slots.indexOf(g), 1, { id: nextId++, d: g.d, w: g.w, t: g.t, h: use, type: "won", n: c ? c.n : "Ofertă", k: c && c.s, p: c ? S[c.s][2] : before * .85 });
    if (rest >= 1) slots.push({ id: nextId++, d: g.d, w: g.w, t: g.t + use, h: rest, type: "gap" });
    if (c) c.done = true;
    const gain = c ? S[c.s][2] : before * .85; won += gain;
    lastWon = `${c ? c.n + " a confirmat" : "Oferta a fost luată"}: +${lei(gain)}. Următorul loc gol:`;
    const same = gaps().filter((x) => x.d === g.d), pool = same.length ? same : gaps();
    sel = pool.sort((a, b) => fits(b).length - fits(a).length || worth(b.w, b.h) - worth(a.w, a.h))[0] || null;
    if (!sel) lastWon = `Ai câștigat ${lei(won)} în plus.`; else day = sel.d;
    agenda(); panel(); clients();
  }

  document.querySelector(".desk").addEventListener("click", (e) => {
    if (busy) return;
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.day) { day = +b.dataset.day; lastWon = ""; sel = gaps().find((g) => g.d === day) || sel; agenda(); panel(); }
    else if (b.dataset.id) { sel = slots.find((s) => s.id === +b.dataset.id); lastWon = ""; agenda(); panel(); $(`.gap[data-id="${sel.id}"]`).focus({ preventScroll: true }); }
    else if (b.dataset.c) { busy = true; b.disabled = true; b.textContent = "Trimis, aștept răspuns"; setTimeout(() => { busy = false; book(b.dataset.c); }, 1100); }
    else if (b.id === "remind") { slots.forEach((s) => s.type === "maybe" && (s.type = "full")); agenda(); panel(); }
  });

  /* ---------- Cliente de adus înapoi ---------- */
  function clients() {
    $("#back").innerHTML = LOST.map((c, i) => `<li><b>${c.n}</b><span>${S[c.s][0]}, acum ${ofN(c.d, "o zi", "zile")}</span>${c.done ? "<em>Programată</em>" : gaps().some((g) => g.w === c.w && S[c.s][1] <= g.h) ? `<button type="button" class="btn" data-find="${i}">Găsește-i un loc</button>` : "<em>Niciun loc potrivit</em>"}</li>`).join("");
  }
  $("#back").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || busy) return;
    const c = LOST[+b.dataset.find];
    sel = gaps().filter((g) => g.w === c.w && S[c.s][1] <= g.h).sort((x, y) => x.h - y.h)[0]; day = sel.d; lastWon = "";
    agenda(); panel(); $(innerWidth > 1080 ? ".desk" : ".fill").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- Istoric ---------- */
  const DAYS = 180, q = rng(11), CAP = [30, 30, 32, 32, 34, 28, 0], F = [.52, .58, .71, .78, .93, .96, 0], TICKET = 148, hist = [];
  for (let i = 0; i < DAYS; i++) {
    const x = new Date(); x.setDate(x.getDate() - (DAYS - 1 - i));
    const dow = (x.getDay() + 6) % 7, cap = CAP[dow], booked = Math.min(cap, Math.round(cap * F[dow] * (.9 + q() * .2) * (.94 + i / 2800))), ns = Math.round(booked * (.05 + q() * .07));
    hist.push({ cap, booked, ns });
  }
  function past(P) {
    const c = hist.slice(-P), cap = sum(c.map((x) => x.cap)), bk = sum(c.map((x) => x.booked)), ns = sum(c.map((x) => x.ns)), used = bk - ns, empty = cap - bk;
    $("#past-h").textContent = `În ultimele ${ofN(P, "", "zile")} ai încasat ${lei(used * TICKET)}. Ai mai fi putut încasa ${lei((empty + ns) * TICKET)}.`;
    const part = (cls, v, t) => `<div class="${cls}" style="flex:${v} 1 0;--w:${(v / cap) * 100}%"><i></i><p><b>${lei(v * TICKET)}</b>${t}</p></div>`;
    $("#split").innerHTML = part("", used, `încasați din ${ofN(used, "o programare", "programări")}`) + part("g", empty, `pierduți pe ${ofN(empty, "un loc gol", "locuri goale")}`) + part("n", ns, `pierduți pe ${ofN(ns, "o neprezentare", "neprezentări")}`);
    const occ = used / cap, K = [1.2, 1.06, 1, .74];
    $("#staff").innerHTML = STAFF.map((p, i) => { const o = Math.min(.99, occ * K[i]); return `<div class="row"><p><b>${p[0]}</b><span>${num(o * 100)}% ocupată</span></p><div class="tr tr--occ"><i style="width:${o * 100}%"></i><i></i></div><small>${lei((cap / 4) * o * TICKET)} încasați, ${lei((cap / 4) * (1 - o) * TICKET)} pierduți</small></div>`; }).join("");
  }

  const hr = rng(3), HR = [...Array(10)].map((_, i) => H0 + i);
  const emp = DAY.map((_, d) => HR.map((_, h) => Math.round(100 - Math.min(100, F[d] * (.55 + .25 * Math.exp(-((h - 2) ** 2) / 5) + .6 * Math.exp(-((h - 8.5) ** 2) / 6)) * 105 * (.9 + hr() * .2)))));
  const mix = (t) => { const A = [250, 236, 234], B = [196, 23, 74]; return `rgb(${A.map((a, i) => Math.round(a + (B[i] - a) * t))})`; };
  $("#heat").innerHTML = "<span></span>" + HR.map((h) => `<span class="heat__lab heat__lab--c">${h}</span>`).join("") + emp.map((row, d) => `<span class="heat__lab">${SH[d]}</span>` + row.map((v, h) => `<span class="heat__cell" data-d="${d}" data-h="${h}" style="background:${mix(Math.min(1, v / 75))}"></span>`).join("")).join("");
  document.querySelectorAll(".heat__cell").forEach((e) => { const { d, h } = e.dataset; hover(e, () => tipRows(`${DAY[d]}, ${HR[h]}–${HR[h] + 1}`, [{ label: "Locuri goale", value: emp[d][h] + "%" }])); });
  $("#scale").style.background = `linear-gradient(90deg, ${mix(0)}, ${mix(1)})`;

  const sv = Object.values(S).map(([n, h, p, m]) => ({ n, h, p, v: (p - m) / h })).sort((a, b) => b.v - a.v);
  $("#serv").innerHTML = sv.map((s) => `<div class="row"><p><b>${s.n}</b><span>${num(s.v)} lei pe oră</span></p><div class="tr"><i style="width:${(s.v / sv[0].v) * 100}%"></i></div></div>`).join("");
  $("#serv-h").textContent = `O oră de gene îți lasă ${num(sv[0].v)} lei, una de tuns ${num(sv[sv.length - 1].v)}`;

  const a = dateOf(0), z = dateOf(5), mo = (x) => x.toLocaleDateString("ro-RO", { month: "long" });
  $("#range").textContent = `Agenda ${a.getDate()}${mo(a) !== mo(z) ? " " + mo(a) : ""} – ${z.getDate()} ${mo(z)}`;
  D.seg("#period", (v) => past(+v));
  agenda(); panel(); clients(); past(30);
})();
