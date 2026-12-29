/* Membri care nu mai vin · Tempo (date fictive). Un punct = un membru, așezat după zilele de la ultima clasă. */
(() => {
  const { rng, sum, num, hover, tipRows } = D, $ = (s) => document.querySelector(s), lei = (n) => num(n) + "\u00a0lei";
  const de = (n) => n % 100 > 19 || (n && n % 100 === 0) ? "de " : "", zile = (n) => n === 1 ? "o zi" : `${n} ${de(n)}zile`;
  const LIM = 10, BACK = 3; // peste 10 zile = în pericol; estimare: se întoarce unul din trei
  const PLAN = { p8: ["8 ședințe", 260, 2], p12: ["12 ședințe", 340, 3], nelim: ["Nelimitat", 420, 4] };
  const CLS = { func: ["Funcțional", "marți la 18:30", "Radu"], hiit: ["HIIT", "vineri la 07:00", "Vlad"], forta: ["Forță", "luni la 18:30", "Radu"], yoga: ["Yoga", "sâmbătă la 08:30", "Sara"], mob: ["Mobilitate", "joi la 10:00", "Ilinca"], box: ["Box", "luni la 20:00", "Vlad"] };
  const RECENT = [38, 33, 27, 20, 14, 10, 7, 5, 4, 3, 2]; // membri veniți azi, ieri, acum 2 zile...
  // nume, zile de la ultima clasă, abonament, clasa preferată, zile până expiră
  const L = [["Mihai T.", 14, "p12", "box", 4], ["Alexandra D.", 11, "nelim", "hiit", 12], ["Cosmin R.", 11, "p8", "func", 9], ["Bianca S.", 11, "p12", "yoga", 15], ["Darius P.", 12, "p12", "forta", 6], ["Oana M.", 12, "p8", "mob", 17], ["Sergiu V.", 13, "nelim", "box", 3], ["Larisa C.", 13, "p8", "yoga", 11], ["Paul G.", 14, "p8", "func", 13], ["Teodora N.", 15, "p12", "hiit", 5], ["Rareș B.", 15, "p8", "box", 10], ["Iulia F.", 16, "p12", "func", 14], ["Claudiu A.", 17, "p8", "forta", 2], ["Monica L.", 18, "p8", "yoga", 8], ["Vlad O.", 18, "nelim", "forta", 7], ["Denisa H.", 19, "p12", "hiit", 1], ["Robert I.", 20, "p8", "box", 6], ["Carmen Z.", 21, "p8", "mob", 5], ["Andreea U.", 22, "p12", "func", 3], ["Tudor S.", 24, "p8", "hiit", 4], ["Raluca E.", 26, "p12", "yoga", 2], ["Emil C.", 27, "p8", "func", 1], ["Sorina B.", 29, "p8", "mob", 1]]
    .map(([n, d, p, c, x], i) => {
      const r = rng(40 + i), b = PLAN[p][2], last = Math.floor(d / 7);
      return { n, d, p, c, x, v: PLAN[p][1], wk: Array.from({ length: 8 }, (_, j) => { const k = 7 - j; return k < last ? 0 : k === last ? 1 : Math.max(1, b - (k === last + 1 ? 1 : 0) + Math.round(r() * 1.4 - .7)); }), ini: n[0] + n.split(" ")[1][0] };
    });
  const soon = L.filter((m) => m.x <= 5), risk = sum(L.map((m) => m.v));
  let sel = L[0];

  /* ---------- Terenul: patru zone, câte o coloană pe zi ---------- */
  const zone = [[0, LIM, ""], [11, 16, "11–16 zile"], [17, 23, "17–23 de zile"], [24, 30, "24–30 de zile"]];
  $("#plot").innerHTML = zone.map(([a, b, t], z) => `<div class="z z${z}" style="flex:${b - a + 1}"><p class="z__t">${z ? `<span>${t}</span>` : `<b>${sum(RECENT)}</b> au venit în ultimele 10 zile`}</p><div class="z__d">${Array.from({ length: b - a + 1 }, (_, i) => `<div class="day" data-d="${a + i}">${z ? "" : "<i></i>".repeat(RECENT[a + i])}</div>`).join("")}</div></div>`).join("") + `<p class="big"><b>${L.length}</b> nu au mai venit de&nbsp;peste 10 zile</p>`;
  L.forEach((m) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "m"; b.textContent = m.ini; m.el = b;
    b.setAttribute("aria-label", `${m.n}, nu a mai venit de ${zile(m.d)}`);
    b.onclick = () => { sel = m; draw(); if (innerWidth <= 960) $("#who").scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    hover(b, () => tipRows(m.n, [{ label: "Ultima clasă", value: `acum ${zile(m.d)}` }, { label: "Abonament", value: lei(m.v) }, { label: "Expiră", value: m.x === 1 ? "mâine" : `peste ${zile(m.x)}` }]));
    $(`.day[data-d="${m.d}"]`).appendChild(b);
  });
  document.querySelectorAll(".z0 .day").forEach((e, i) => hover(e, () => tipRows(i ? i === 1 ? "Ieri" : `Acum ${zile(i)}` : "Azi", [{ label: "Membri veniți", value: num(RECENT[i]) }])));

  $("#axis").innerHTML = Array.from({ length: 31 }, (_, i) => `<span>${i % 5 ? "" : i ? i : "azi"}</span>`).join("");

  /* ---------- Mesajul ---------- */
  const text = (m) => { const c = CLS[m.c], w = Math.round(m.d / 7); return `Salut, ${m.n.split(" ")[0]}! Nu ne-am mai văzut la ${c[0]} de vreo ${w === 1 ? "săptămână" : w === 2 ? "două săptămâni" : w === 3 ? "trei săptămâni" : "patru săptămâni"}. ${c[1][0].toUpperCase() + c[1].slice(1)} e clasă cu ${c[2]} și mai sunt locuri. Îți țin unul?`; };
  const next = () => L.filter((m) => !m.sent).sort((a, b) => a.x - b.x || b.v - a.v)[0];
  $("#who").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "send") { sel.sent = true; draw(); ($("#next") || $("#who button"))?.focus({ preventScroll: true }); }
    else if (b.id === "next") { sel = next(); draw(); $("#send").focus({ preventScroll: true }); }
    else if (b.id === "undo") { sel.sent = false; draw(); $("#send").focus({ preventScroll: true }); }
  });
  $("#all").onclick = () => { const any = L.some((m) => m.sent); if (any) { L.forEach((m) => (m.sent = false)); sel = L[0]; } else { soon.forEach((m) => (m.sent = true)); sel = soon[0]; } draw(); };

  function draw() {
    L.forEach((m) => { m.el.classList.toggle("on", m === sel); m.el.classList.toggle("sent", !!m.sent); m.el.setAttribute("aria-pressed", m === sel); });
    const m = sel, S = L.filter((x) => x.sent), n = S.length, mx = Math.max(...m.wk, 4);
    $("#who").innerHTML = `<h2>${m.n}</h2><p class="abs">Nu a mai venit de <b>${zile(m.d)}</b></p>
      <div class="wk" role="img" aria-label="Clase pe săptămână, în ultimele 8 săptămâni: ${m.wk.join(", ")}">${m.wk.map((v) => `<div><b>${v}</b><i style="height:${v ? v / mx * 54 : 2}px"${v ? "" : ' class="no"'}></i></div>`).join("")}</div><p class="wk__l"><span>acum 8 săptămâni</span><span>acum</span></p>
      <dl><div><dt>Venea la</dt><dd>${CLS[m.c][0]}, cu ${CLS[m.c][2]}</dd></div><div><dt>Abonament</dt><dd>${PLAN[m.p][0]}, ${lei(m.v)}</dd></div><div><dt>Expiră</dt><dd>${m.x === 1 ? "mâine" : `peste ${zile(m.x)}`}</dd></div></dl>
      <p class="msg">${text(m)}</p>
      ${m.sent ? `<div class="ok"><p><b>Mesaj trimis</b></p><button type="button" id="undo" class="lnk">Anulează</button></div>${next() ? '<button type="button" id="next" class="go2">Următorul membru</button>' : ""}` : '<button type="button" id="send" class="go2">Trimite mesajul</button>'}`;
    $("#say").innerHTML = !n ? `${L.length} ${de(L.length)}membri lipsesc de peste 10 zile. <em>Abonamentele lor fac ${lei(risk)} pe lună.</em>`
      : `${n === 1 ? "Ai scris unui membru" : `Ai scris la ${n} ${de(n)}membri`}${n === L.length ? ", adică tuturor" : ` din ${L.length}`}. <em>${n === 1 ? "E un abonament de" : "Abonamentele lor fac"} ${lei(sum(S.map((x) => x.v)))} pe lună.</em>`;
    $("#all").textContent = n ? "Ia de la capăt" : `Scrie-le celor ${soon.length} care expiră în 5 zile`;
    const back = Math.round(n / BACK);
    $("#hint").innerHTML = n ? (back ? `Estimare: dacă se întoarce unul din trei, păstrezi ${back === 1 ? "un membru" : back + " membri"}, adică <b>cam ${lei(Math.round(sum(S.map((x) => x.v)) / BACK / 10) * 10)} pe lună</b>.` : "Mai scrie câtorva: de obicei se întoarce cam unul din trei.") + " În demo nu pleacă niciun mesaj." : "Cercurile cu inițiale sunt membrii care lipsesc. Apasă pe unul ca să vezi de când și ce i-ai putea scrie.";
  }

  /* ---------- Clasele: [nume, locuri, ocupate în medie, la coadă] ---------- */
  const C = [["Pilates Reformer", 8, 8, 3], ["Box", 14, 13, 0], ["Funcțional", 14, 11, 0], ["Forță", 12, 9, 0], ["HIIT", 16, 11, 0], ["Yoga", 14, 9, 0], ["Mobilitate", 14, 4, 0]];
  $("#seats").innerHTML = C.map(([n, s, o, q]) => `<div class="st${o / s < .4 ? " bad" : ""}"><b>${n}</b><span class="sq" aria-hidden="true">${"<i></i>".repeat(o)}${'<i class="fr"></i>'.repeat(s - o)}${q ? `<em></em>${'<i class="q"></i>'.repeat(q)}` : ""}</span><span class="st__n">${q ? `plină, <b>${q} la coadă</b>` : `<b>${o}</b> din ${s} locuri`}</span></div>`).join("");

  /* ---------- Cine rămâne ---------- */
  const A = [100, 94, 88, 84, 81, 79, 78], B = [100, 68, 41, 31, 26, 23, 21];
  const stay = () => {
    const box = $("#stay"), W = Math.max(280, box.clientWidth), sm = W < 480, H = sm ? 290 : 330, l = 34, r = sm ? 92 : 150, t = 14, b = 34;
    const x = (i) => l + i * (W - l - r) / 6, y = (v) => t + (100 - v) / 100 * (H - t - b), p = (a) => a.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
    const lab = (v, a, c) => `<text x="${x(6) + 13}" y="${y(v) - 1}" class="n ${c}">${v}</text>${a.map((s, i) => `<text x="${x(6) + 13}" y="${y(v) + 17 + i * 17}" class="s">${s}</text>`).join("")}`;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="După șase luni rămân 78 din 100 dintre cei care au venit de cel puțin 8 ori în prima lună și 21 din 100 dintre ceilalți">
      ${[0, 50, 100].map((v) => `<line x1="${l}" x2="${x(6)}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${l - 9}" y="${y(v) + 5}" text-anchor="end" class="s">${v}</text>`).join("")}
      ${A.map((_, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="s">${i || "start"}</text>`).join("")}
      <path d="${p(B)}" class="l b"/><path d="${p(A)}" class="l a"/><circle cx="${x(6)}" cy="${y(78)}" r="6" class="a"/><circle cx="${x(6)}" cy="${y(21)}" r="6" class="b"/>
      ${lab(78, sm ? ["8 clase sau", "mai multe"] : ["au venit de 8 ori", "sau mai mult"], "")}${lab(21, sm ? ["mai puțin", "de 8 clase"] : ["au venit mai rar"], "")}
      <line id="cx" y1="${t}" y2="${H - b}" class="cx" opacity="0"/><rect x="${l - 10}" y="0" width="${x(6) - l + 20}" height="${H - b}" fill="transparent"/></svg><p class="ax">luni de la înscriere</p>`;
    const hit = box.querySelector("rect"), cx = box.querySelector("#cx");
    hover(hit, (e) => { const R = box.querySelector("svg").getBoundingClientRect(), i = Math.max(0, Math.min(6, Math.round(((e.clientX - R.left) * W / R.width - l) / (x(1) - l)))); cx.setAttribute("x1", x(i)); cx.setAttribute("x2", x(i)); cx.setAttribute("opacity", 1); return tipRows(i ? i === 1 ? "După o lună" : `După ${i} luni` : "La înscriere", [{ label: "8 clase sau mai multe", value: num(A[i]) }, { label: "Mai puțin de 8 clase", value: num(B[i]) }]); });
    hit.addEventListener("mouseleave", () => cx.setAttribute("opacity", 0));
  };
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(stay, 120); });
  draw(); stay();
})();
