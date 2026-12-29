/* Reclame și clienți noi · DentaCare (date fictive). Același buget, împărțit altfel, aduce alt număr de clienți. */
(() => {
  const { rng, sum, num, dec, hover, tipRows } = D, $ = (s) => document.querySelector(s), lei = (n) => num(n) + "\u00a0lei";
  const DAYS = 190, VAL = 1150, POW = .7; // POW: fiecare leu în plus pe același canal aduce tot mai puțin
  const CH = [
    { n: "Google Ads", c: "var(--g)", hex: "#2b3de0", day: 95, cpl: 24, close: .34, imp: 38, ctr: .052 },
    { n: "Facebook și Instagram", s: "Meta", c: "var(--f)", hex: "#00889c", day: 110, cpl: 31, close: .22, imp: 140, ctr: .014 },
    { n: "TikTok", c: "var(--t)", hex: "#e8481f", day: 70, cpl: 58, close: .08, imp: 260, ctr: .009 },
    { n: "Google Maps", c: "var(--m)", hex: "#8a3fa0", day: 0, free: 1.9, close: .46 },
  ];
  CH.forEach((c, k) => {
    const r = rng(100 + k * 17); c.spend = []; c.leads = [];
    for (let i = 0; i < DAYS; i++) {
      const sp = c.day * (.85 + r() * .3), base = c.day ? sp / (c.cpl * (k === 2 ? .9 + i / 900 : 1.08 - i / 1500)) : c.free * (.9 + i / 600);
      c.spend.push(sp); c.leads.push(base * (.55 + r() * .9));
    }
  });
  const ofN = (n, one, many) => n === 1 ? one : `${num(n)} ${n % 100 > 19 || (n && n % 100 === 0) ? "de " : ""}${many}`;
  const cl = (n) => ofN(n, "un client", "clienți");

  const word = (k) => k === 1 ? "client" : k % 100 > 19 || (k && k % 100 === 0) ? "de clienți" : "clienți";
  let P = 30, S, B, cut; // S: ce s-a întâmplat, B: bugetul total, cut: cele două margini din bară (0–1)
  const real = () => [S[0].spend / B, (S[0].spend + S[1].spend) / B];
  const now = () => {
    const b = [cut[0], cut[1] - cut[0], 1 - cut[1]].map((x) => x * B);
    return b.map((v, i) => ({ b: v, k: Math.abs(v - S[i].spend) < B * .004 ? S[i].k : Math.round(S[i].raw * Math.pow(v / S[i].spend, POW)) }));
  };
  const changed = () => real().some((x, i) => Math.abs(x - cut[i]) > .004);

  function load() {
    S = CH.map((c) => { const spend = sum(c.spend.slice(-P)), leads = sum(c.leads.slice(-P)), raw = leads * c.close; return { spend, leads, raw, k: Math.round(raw) }; });
    B = sum(S.map((s) => s.spend)); cut = real();
    build(); draw(); below();
  }

  function build() {
    $("#chs").innerHTML = CH.map((c, i) => `<section class="ch" style="--c:${c.c}"><h2><i></i>${c.n}</h2><p class="big" id="k${i}"></p><div class="ppl${P > 60 ? " sm" : ""}" id="p${i}" aria-hidden="true"></div><p class="cost" id="c${i}"></p></section>`).join("");
    $("#k3").innerHTML = `${S[3].k} <small>${word(S[3].k)}</small>`;
    $("#p3").innerHTML = "<i></i>".repeat(S[3].k);
    $("#c3").innerHTML = "<b>Gratis</b>Cere recenzii după vizită";
  }

  function draw() {
    const v = now(), pc = [cut[0], cut[1] - cut[0], 1 - cut[1]], W = $("#budget").clientWidth, ch = changed();
    [0, 1, 2].forEach((i) => {
      const g = $("#s" + i), w = pc[i] * W; g.style.width = pc[i] * 100 + "%"; g.style.paddingLeft = w < 40 ? 0 : "";
      g.innerHTML = w < 74 ? "" : `<b>${lei(v[i].b)}</b><span>${w < 180 && CH[i].s ? CH[i].s : CH[i].n}</span>`;
      const a = S[i].k, k = v[i].k, box = $("#p" + i), both = Math.max(a, k);
      while (box.children.length > both) box.lastChild.remove();
      while (box.children.length < both) box.appendChild(document.createElement("i"));
      [...box.children].forEach((e, j) => { const cls = j >= a ? "new" : j >= k ? "lost" : ""; if (e.className !== cls) e.className = cls; });
      $("#k" + i).innerHTML = `${k} <small>${word(k)}${k !== a ? `, erau ${a}` : ""}</small>`;
      $("#c" + i).innerHTML = v[i].b < 1 ? "<b>0 lei</b>Nu mai plătești nimic aici" : k ? `<b>${lei(v[i].b / k)}</b>te costă un client` : `<b>Niciun client</b>din ${lei(v[i].b)}`;
    });
    [0, 1].forEach((i) => {
      const h = $("#g" + i); h.style.left = cut[i] * 100 + "%"; h.setAttribute("aria-valuenow", Math.round(cut[i] * 100));
      h.setAttribute("aria-valuetext", `${CH[i].n}: ${lei(v[i].b)}, ${CH[i + 1].n}: ${lei(v[i + 1].b)}`);
    });
    const T0 = sum(S.slice(0, 3).map((s) => s.k)), T = sum(v.map((x) => x.k)), d = T - T0, t = $("#say");
    t.className = d > 0 ? "up" : "";
    t.innerHTML = "<span>" + (!ch ? `Ai plătit ${lei(B)} pe reclame și au venit ${cl(T0)}. <em>De pe TikTok, ${S[2].k === 1 ? "doar unul" : S[2].k ? "doar " + S[2].k : "niciunul"}.</em>`
      : d > 0 ? `Cu aceiași ${lei(B)} ar fi venit ${cl(T)}, <em>cu ${d} mai mulți.</em>` : d < 0 ? `Cu aceiași ${lei(B)} ar fi venit ${cl(T)}, <em>cu ${-d} mai puțini.</em>` : `Cu aceiași ${lei(B)} ar fi venit tot ${cl(T)}.`) + "</span>";
    $("#hint").innerHTML = !ch ? "<b>Trage de marginile albe</b> și împarte altfel aceiași bani." : `${d >= 0 ? "Încasări în plus" : "Încasări pierdute"}: <b>${lei(Math.abs(d) * VAL)}</b>, la ${lei(VAL)} de client.`;
    $("#move").textContent = ch ? "Înapoi la cum a fost" : "Mută banii din TikTok în Google";
  }

  /* ---------- Bara de buget ---------- */
  const bar = $("#budget");
  const setCut = (i, x) => { x = Math.round(x * 100) / 100; cut[i] = i ? Math.min(1, Math.max(cut[0], x)) : Math.max(0, Math.min(cut[1], x)); if (cut[0] < .01) cut[0] = 0; draw(); };
  [0, 1].forEach((i) => {
    const h = $("#g" + i);
    h.addEventListener("pointerdown", (e) => { e.preventDefault(); h.focus({ preventScroll: true }); bar.classList.remove("go"); h.setPointerCapture(e.pointerId); });
    h.addEventListener("pointermove", (e) => { if (!h.hasPointerCapture(e.pointerId)) return; const r = bar.getBoundingClientRect(); setCut(i, (e.clientX - r.left) / r.width); });
    h.addEventListener("keydown", (e) => { const s = { ArrowLeft: -.02, ArrowDown: -.02, ArrowRight: .02, ArrowUp: .02 }[e.key]; if (s) { e.preventDefault(); bar.classList.remove("go"); setCut(i, cut[i] + s); } });
  });
  $("#move").addEventListener("click", () => { bar.classList.add("go"); if (changed()) cut = real(); else { const r = real(); cut = [r[0] + 1 - r[1], 1]; } draw(); });
  addEventListener("resize", draw);

  /* ---------- Jos ---------- */
  function below() {
    const paid = [0, 1, 2], see = paid.map((i) => S[i].spend * CH[i].imp), sSee = sum(see), sK = sum(paid.map((i) => S[i].k)), top = Math.max(...see.map((x) => x / sSee), ...paid.map((i) => S[i].k / sK));
    const w = (x) => (x / top) * 74;
    $("#fly").innerHTML = `<div class="fr"><p class="h">Au văzut reclama</p><span></span><p class="h">Au devenit clienți</p></div>` + [2, 1, 0].map((i) => { const a = see[i] / sSee, b = S[i].k / sK; return `<div class="fr"><div class="b l" style="--c:${CH[i].c}" data-i="${i}"><i style="width:${w(a)}%"></i><b>${num(a * 100)}%</b></div><p class="n">${CH[i].n}</p><div class="b r" style="--c:${CH[i].c}" data-i="${i}"><i style="width:${w(b)}%"></i><b>${num(b * 100)}%</b></div></div>`; }).join("");
    document.querySelectorAll("#fly .b").forEach((e) => { const i = +e.dataset.i; hover(e, () => tipRows(CH[i].n, [{ label: "Vizualizări", value: num(see[i]) }, { label: "Clienți", value: num(S[i].k) }])); });
    $("#fly-h").textContent = `TikTok aduce ${num((see[2] / sSee) * 100)}% din vizualizări și ${num((S[2].k / sK) * 100)}% din clienți`;

    // cereri pe zi: aceeași scară pe toate rândurile
    const sm = CH.map((c) => c.leads.map((_, i) => { const s = c.leads.slice(Math.max(0, i - 6), i + 1); return sum(s) / s.length; }).slice(-P)), mx = Math.max(...sm.flat());
    $("#trend").innerHTML = CH.map((c, i) => {
      const a = sm[i], pt = a.map((v, j) => [(j / (P - 1)) * 300, 54 - (v / mx) * 50]), d = pt.map((p, j) => (j ? "L" : "M") + p.map((x) => x.toFixed(1))).join("");
      return `<div class="tr" data-i="${i}"><p>${c.n}<small>${ofN(Math.round(S[i].leads), "o cerere", "cereri")}</small></p><svg viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L300,56L0,56Z" fill="${c.hex}" opacity=".14"/><path d="${d}" fill="none" stroke="${c.hex}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><b>${dec(S[i].leads / P)}<small style="display:block;font-weight:400;font-size:14px;color:var(--ink-2)">pe zi</small></b></div>`;
    }).join("");
    document.querySelectorAll("#trend .tr").forEach((row) => { const i = +row.dataset.i, g = row.querySelector("svg"), days = D.dayLabels(P); hover(g, (e) => { const r = g.getBoundingClientRect(), j = Math.max(0, Math.min(P - 1, Math.round(((e.clientX - r.left) / r.width) * (P - 1)))); return tipRows(days[j], [{ label: "Cereri pe zi", value: dec(sm[i][j]) }]); }); });

    const clicks = sum(paid.map((i) => S[i].spend * CH[i].imp * CH[i].ctr)), leads = Math.round(sum(paid.map((i) => S[i].leads)));
    $("#steps").innerHTML = [[sSee, "au văzut o reclamă", ""], [clicks, "au dat click", `${dec((clicks / sSee) * 100)}% dintre cei care au văzut`], [leads, "au cerut o programare", `${dec((leads / clicks) * 100)}% dintre cei care au dat click`], [sK, "au devenit clienți", `${dec((sK / leads) * 100)}% dintre cei care au cerut`]].map(([v, a, b]) => `<li><span class="big">${num(v)}</span><span><b>${a}</b>${b ? `<small>${b}</small>` : ""}</span></li>`).join("");
    $("#steps-h").textContent = `${ofN(leads - sK, "Un om a cerut", "oameni au cerut")} programare și nu au mai venit`;
  }

  D.seg("#period", (v) => { P = +v; load(); });
  load();
})();
