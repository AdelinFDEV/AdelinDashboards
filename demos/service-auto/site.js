/* Cheia 13 · părțile comune: lucrări și prețuri, antet, subsol, apariții */
const Cheia = (() => {
  const CLASE = [["mica", "Mică", "Logan, Sandero, Polo, Corsa"], ["medie", "Medie", "Golf, Octavia, Focus, Astra"], ["mare", "Mare sau SUV", "Duster, Passat, Tiguan, Qashqai"], ["util", "Utilitară", "Dokker, Transit, Vito"]];
  /* [id, nume, preț pe clasă (piese și manoperă), ore, pe scurt, grupă] */
  const LUCRARI = [
    ["ulei", "Schimb de ulei și filtre", [320, 380, 460, 520], 1, "ulei, filtru de ulei, aer și polen", "Întreținere"],
    ["clima", "Încărcare climă", [220, 220, 260, 260], .75, "cu verificare de pierderi", "Întreținere"],
    ["roti", "Schimb roți de sezon", [100, 100, 120, 140], .5, "cu echilibrare", "Întreținere"],
    ["baterie", "Baterie nouă, montată", [420, 480, 560, 620], .5, "cu testarea alternatorului", "Întreținere"],
    ["itp", "Verificare înainte de ITP", [90, 90, 90, 110], .75, "lumini, frâne, noxe, jocuri la direcție", "Întreținere"],
    ["placute", "Plăcuțe de frână față", [280, 340, 420, 480], 1, "plăcuțe și curățarea etrierelor", "Frâne și direcție"],
    ["discuri", "Discuri și plăcuțe față", [620, 780, 980, 1100], 1.5, "discuri, plăcuțe, lichid verificat", "Frâne și direcție"],
    ["geometrie", "Geometrie roți", [150, 150, 180, 200], .75, "pe stand 3D, cu raport tipărit", "Frâne și direcție"],
    ["distributie", "Kit de distribuție și pompă de apă", [1400, 1700, 2200, 2400], 5, "curea sau lanț, role, pompă, antigel", "Motor"],
    ["ambreiaj", "Kit de ambreiaj", [1600, 1900, 2400, 2600], 6, "disc, placă, rulment", "Motor"],
    ["diagnoza", "Diagnoză pe calculator", [120, 120, 120, 120], .5, "se scade din preț dacă faci reparația la noi", "Motor"]
  ];
  const dupaId = Object.fromEntries(LUCRARI.map((l) => [l[0], l])), ci = (c) => Math.max(0, CLASE.findIndex((x) => x[0] === c));
  const lei = (n) => Math.round(n).toLocaleString("ro-RO") + " lei";
  const ore = (h) => (h < 1 ? Math.round(h * 60) + " min" : (Number.isInteger(h) ? h : h.toFixed(1).replace(".", ",")) + (h === 1 ? " oră" : " ore"));
  /* devizul: diagnoza nu se plătește dacă faci și o reparație */
  function deviz(clasa, ids) { const k = ci(clasa), L = ids.map((i) => dupaId[i]).filter(Boolean), repar = L.some((l) => l[0] !== "diagnoza" && l[0] !== "itp"); let total = 0, h = 0; const randuri = L.map((l) => { const gratis = l[0] === "diagnoza" && repar, p = gratis ? 0 : l[2][k]; total += p; h += l[3]; return { l, p, gratis }; }); return { randuri, total, h, gata: !L.length ? "" : h <= 2 ? `E gata în ${ore(h)}: poți aștepta la o cafea.` : h <= 5.5 ? "E gata în aceeași zi, dacă o aduci până la 10:00." : "E gata a doua zi.", schimb: h > 5.5 }; }
  const zar = (n) => { const x = Math.sin(n * 53.7 + 11.3) * 43758.5453; return x - Math.floor(x); };
  const redus = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* cifrele se rotesc până la valoarea nouă, ca un kilometraj */
  function ruleaza(el, n) { const de = +el.dataset.v || 0; el.dataset.v = n; if (redus || de === n) return (el.textContent = Math.round(n).toLocaleString("ro-RO")); const t0 = performance.now(); setTimeout(() => { if (+el.dataset.v === n) el.textContent = Math.round(n).toLocaleString("ro-RO"); }, 560); (function pas(t) { const p = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(de + (n - de) * e).toLocaleString("ro-RO"); if (p < 1 && +el.dataset.v === n) requestAnimationFrame(pas); })(t0); }
  const PROGRAM = [null, [7.5, 18], [7.5, 18], [7.5, 18], [7.5, 18], [7.5, 18], [8, 13]], ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"], hh = (x) => `${String(Math.floor(x)).padStart(2, "0")}:${x % 1 ? "30" : "00"}`;
  const acum = new Date(), p = PROGRAM[acum.getDay()], h = acum.getHours() + acum.getMinutes() / 60, deschis = !!p && h >= p[0] && h < p[1];
  const PAGINI = [["deviz.html", "Deviz"], ["martori.html", "Ce înseamnă becul"], ["contact.html", "Atelier și contact"]];
  const aici = location.pathname.split("/").pop() || "index.html";
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · service și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru service auto și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html" aria-label="Cheia 13, pagina de început"><b>13</b>Cheia 13</a>
    <ul data-menu>${PAGINI.map(([hr, n]) => `<li><a href="${hr}" ${hr === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}<li><a href="programare.html" ${aici === "programare.html" ? 'aria-current="page"' : ""}>Programare</a></li></ul>
    <div class="dr"><span class="stare"><i class="${deschis ? "" : "x"}"></i>${deschis ? `deschis până la ${hh(p[1])}` : "închis acum"}</span><a class="btn" href="programare.html">Programează</a><button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button></div>
  </nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <div class="dungi" aria-hidden="true"></div>
  <footer><div class="wrap"><div class="subsol">
    <div><p class="mare">Știi cât costă înainte să lași cheia.</p><p style="margin-top:22px"><a class="btn" href="deviz.html">Fă-ți devizul</a></p></div>
    <div><h3>Program</h3><ul>${[1, 2, 3, 4, 5, 6, 0].map((z) => `<li class="${z === acum.getDay() ? "azi" : ""}">${ZILE[z]} · ${PROGRAM[z] ? `${hh(PROGRAM[z][0])}–${hh(PROGRAM[z][1])}` : "închis"}</li>`).join("")}</ul></div>
    <div><h3>Atelierul</h3><ul><li>Str. Uzinelor 13, Oradea</li><li><a href="tel:+40750210645">0750 210 645</a></li><li>salut@cheia13.example</li></ul></div>
    <div><h3>Site</h3><ul><li><a href="index.html">Acasă</a></li>${PAGINI.map(([hr, n]) => `<li><a href="${hr}">${n}</a></li>`).join("")}<li><a href="programare.html">Programare</a></li></ul></div>
  </div><p class="jos">© ${acum.getFullYear()} Cheia 13 · service fictiv, site demonstrativ realizat de Adelin Solutions. Prețurile sunt exemple.</p></div></footer>`);
  let devazut = [];
  function vezi() { const H = innerHeight; devazut = devazut.filter((el) => { if (el.getBoundingClientRect().top > H * .92) return true; el.classList.add("vazut"); return false; }); }
  const recauta = () => { devazut = [...document.querySelectorAll("[data-urca]:not(.vazut), h1:not(.vazut), h2:not(.vazut)")]; vezi(); };
  addEventListener("scroll", vezi, { passive: true }); addEventListener("resize", vezi); addEventListener("load", recauta); document.addEventListener("DOMContentLoaded", recauta);
  return { CLASE, LUCRARI, dupaId, ci, lei, ore, deviz, zar, redus, ruleaza, PROGRAM, ZILE, hh, deschis, recauta };
})();
