/* Tempo · părțile comune: clase, antrenori, orar, antet, subsol și apariții */
const Tempo = (() => {
  const TIP = { func: "Funcțional", hiit: "HIIT", forta: "Forță", pilates: "Pilates Reformer", yoga: "Yoga", mob: "Mobilitate", box: "Box" };
  const NIVEL = ["Pentru toți", "Începători", "Mediu", "Avansați"];
  /* [id, nume, ce predă, ani de experiență, pe scurt] */
  const ANTR = [
    ["radu", "Radu Mureșan", "Forță și funcțional", 12, "Fost halterofil. Îți corectează poziția până iese, apoi abia pune greutate pe bară."],
    ["ilinca", "Ilinca Pop", "Pilates Reformer și mobilitate", 9, "Kinetoterapeut. Lucrează cu grupe de cel mult opt, ca să vadă fiecare spate."],
    ["vlad", "Vlad Chiș", "Box și HIIT", 8, "Antrenează amatori, nu luptători. Pleci transpirat și fără nicio vânătaie."],
    ["sara", "Sara Lung", "Yoga", 7, "Predă yoga fără incantații: respirație, echilibru și un spate care nu mai doare."]
  ];
  /* orarul săptămânii, 1 = luni: [ora, tip, antrenor, nivel, locuri, minute] */
  const ORAR = {
    1: [["07:00", "func", "radu", 0, 14, 50], ["08:30", "pilates", "ilinca", 1, 8, 50], ["12:30", "hiit", "vlad", 2, 16, 40], ["17:00", "yoga", "sara", 0, 14, 60], ["18:30", "forta", "radu", 2, 12, 60], ["20:00", "box", "vlad", 0, 14, 50]],
    2: [["07:00", "hiit", "vlad", 2, 16, 40], ["10:00", "pilates", "ilinca", 2, 8, 50], ["17:00", "mob", "ilinca", 0, 14, 45], ["18:30", "func", "radu", 0, 14, 50], ["20:00", "yoga", "sara", 1, 14, 60]],
    3: [["07:00", "forta", "radu", 1, 12, 60], ["08:30", "yoga", "sara", 0, 14, 60], ["12:30", "pilates", "ilinca", 1, 8, 50], ["17:00", "box", "vlad", 1, 14, 50], ["18:30", "hiit", "vlad", 3, 16, 40], ["20:00", "pilates", "ilinca", 2, 8, 50]],
    4: [["07:00", "func", "radu", 0, 14, 50], ["10:00", "mob", "ilinca", 0, 14, 45], ["17:00", "pilates", "ilinca", 3, 8, 50], ["18:30", "forta", "radu", 3, 12, 60], ["20:00", "box", "vlad", 2, 14, 50]],
    5: [["07:00", "hiit", "vlad", 2, 16, 40], ["08:30", "pilates", "ilinca", 1, 8, 50], ["12:30", "func", "radu", 0, 14, 50], ["17:00", "yoga", "sara", 2, 14, 60], ["18:30", "box", "vlad", 0, 14, 50]],
    6: [["08:30", "yoga", "sara", 0, 14, 60], ["10:00", "pilates", "ilinca", 1, 8, 50], ["12:30", "mob", "ilinca", 0, 14, 45]]
  };
  const ORE = ["07:00", "08:30", "10:00", "12:30", "17:00", "18:30", "20:00"], ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
  const zar = (n) => { const x = Math.sin(n * 53.9 + 11.3) * 43758.5453; return x - Math.floor(x); };
  /* locuri ocupate: fictive, dar aceleași de fiecare dată */
  const libere = (zi, c) => { const r = zar(zi * 31 + ORE.indexOf(c[0]) * 7 + c[4]); return r < .16 ? 0 : Math.max(1, Math.round(c[4] * (1 - (.25 + r * .7)))); };
  const redus = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* următoarea clasă, socotită de la ceasul adevărat */
  function urmatoarea(acum = new Date()) {
    for (let k = 0; k < 8; k++) { const d = new Date(acum); d.setDate(d.getDate() + k); for (const c of ORAR[d.getDay()] || []) { const t = new Date(d); t.setHours(+c[0].slice(0, 2), +c[0].slice(3), 0, 0); if (t > acum) return { c, t, zi: d.getDay(), peste: k }; } }
    return null;
  }
  /* abonamente: [id, nume, preț, câte ședințe (0 = nelimitat), zile de valabilitate, pe scurt] */
  const ABON = [["zi", "Pas de o zi", 45, 1, 1, "o singură clasă, fără abonament"], ["p8", "8 ședințe", 260, 8, 30, "de două ori pe săptămână"], ["p12", "12 ședințe", 340, 12, 30, "de trei ori pe săptămână"], ["nelim", "Nelimitat", 420, 0, 30, "orice clasă, oricând"]];
  /* Contul de membru. E o demonstrație: nu există server, datele stau doar în acest browser. */
  const cheie = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const peste = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const cont = {
    get() { try { return JSON.parse(localStorage.getItem("tempo-cont")) || null; } catch (_) { return null; } },
    pune(c) { try { localStorage.setItem("tempo-cont", JSON.stringify(c)); } catch (_) {} },
    intra() {
      /* membrul de exemplu: abonament de 12 ședințe care expiră peste nouă zile și două clase deja rezervate */
      const viitoare = []; for (let k = 1; k < 8 && viitoare.length < 2; k++) { const d = peste(k), L = ORAR[d.getDay()] || []; if (L.length) { const c = L[viitoare.length ? 0 : L.length - 2] || L[0]; viitoare.push({ zi: cheie(d), ora: c[0], tip: c[1], antr: c[2] }); } }
      const trecute = []; for (let k = 1; k < 30 && trecute.length < 7; k += 2 + (k % 3)) { const d = peste(-k), L = ORAR[d.getDay()] || []; if (L.length) { const c = L[k % L.length]; trecute.push({ zi: cheie(d), ora: c[0], tip: c[1], antr: c[2] }); } }
      const c = { nume: "Andrei Pop", mail: "andrei@exemplu.ro", din: 2024, abon: { tip: "p12", ramase: 7, expira: cheie(peste(9)) }, rez: viitoare, trecute, inghetat: null }; cont.pune(c); return c;
    },
    iesi() { try { localStorage.removeItem("tempo-cont"); } catch (_) {} },
    are(c, zi, ora) { return !!c && c.rez.some((r) => r.zi === zi && r.ora === ora); },
    rezerva(zi, cl) { const c = cont.get(); if (!c) return "Intră în cont ca să rezervi cu abonamentul."; const a = ABON.find((x) => x[0] === c.abon.tip); if (cont.are(c, zi, cl[0])) return "Ai deja loc la clasa asta."; if (zi > c.abon.expira) return "Abonamentul tău expiră înainte de ziua aceasta. Prelungește-l din cont."; if (a[3] && c.abon.ramase < 1) return "Nu mai ai ședințe pe abonament. Prelungește-l din cont."; if (a[3]) c.abon.ramase--; c.rez.push({ zi, ora: cl[0], tip: cl[1], antr: cl[2] }); c.rez.sort((x, y) => (x.zi + x.ora).localeCompare(y.zi + y.ora)); cont.pune(c); return ""; },
    anuleaza(zi, ora) { const c = cont.get(); if (!c) return; const a = ABON.find((x) => x[0] === c.abon.tip), n = c.rez.length; c.rez = c.rez.filter((r) => !(r.zi === zi && r.ora === ora)); if (c.rez.length < n && a[3]) c.abon.ramase++; cont.pune(c); }
  };
  const PAGINI = [["orar.html", "Orar"], ["abonamente.html", "Abonamente"], ["antrenori.html", "Antrenori"], ["contact.html", "Contact"]];
  const aici = location.pathname.split("/").pop() || "index.html", azi = new Date().getDay();
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · sală și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru sală de antrenament și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html" aria-label="Tempo, pagina de început"><i></i>Tempo</a>
    <ul data-menu>${PAGINI.map(([h, n]) => `<li><a href="${h}" ${h === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}</ul>
    <a class="cont-l" href="cont.html">${cont.get() ? `<b>${cont.get().nume.split(" ").map((x) => x[0]).join("")}</b>Contul meu` : "Intră în cont"}</a>
    <a class="btn" href="orar.html?proba=1">Clasă de probă gratuită</a>
    <button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button>
  </nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap"><div class="subsol">
    <div><p class="mare">Prima clasă e din partea casei.</p><p style="margin-top:24px"><a class="btn" href="orar.html?proba=1">Alege clasa</a></p></div>
    <div><h3>PROGRAM</h3><ul>${[1, 2, 3, 4, 5, 6, 0].map((z) => `<li class="${z === azi ? "azi" : ""}">${ZILE[z]} · ${z === 0 ? "închis" : z === 6 ? "08:00–14:00" : "06:30–21:30"}</li>`).join("")}</ul></div>
    <div><h3>SALA</h3><ul><li>Str. Primăriei 22, Oradea</li><li><a href="tel:+40750210645">0750 210 645</a></li><li>salut@tempo.example</li><li>Parcare în curte</li></ul></div>
    <div><h3>SITE</h3><ul><li><a href="index.html">Acasă</a></li>${PAGINI.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}<li><a href="cont.html">Contul meu</a></li></ul></div>
  </div><p>© ${new Date().getFullYear()} Tempo · sală fictivă, site demonstrativ realizat de Adelin Solutions</p></div></footer>`);
  let devazut = [];
  function numara(el) { const tinta = +el.dataset.numar, t0 = performance.now(); if (redus) return (el.textContent = tinta); (function pas(t) { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(tinta * k * (2 - k)); k < 1 && requestAnimationFrame(pas); })(t0); }
  function vezi() { const H = innerHeight; devazut = devazut.filter((el) => { if (el.getBoundingClientRect().top > H * .9) return true; el.classList.add("vazut"); el.dataset.numar && numara(el); return false; }); }
  const recauta = () => { devazut = [...document.querySelectorAll("[data-taie]:not(.vazut), [data-sus]:not(.vazut), .foto:not(.vazut), [data-numar]:not(.vazut)")]; vezi(); };
  /* benzile de text se înclină după cât de repede derulezi */
  let y0 = scrollY, v = 0; const benzi = () => [...document.querySelectorAll("[data-viteza]")];
  if (!redus) (function bucla() { const d = scrollY - y0; y0 = scrollY; v += (Math.max(-40, Math.min(40, d)) - v) * .12; benzi().forEach((b) => (b.style.transform = `skewX(${(-v * .5).toFixed(2)}deg)`)); requestAnimationFrame(bucla); })();
  addEventListener("scroll", vezi, { passive: true }); addEventListener("resize", vezi); addEventListener("load", recauta); document.addEventListener("DOMContentLoaded", recauta);
  return { ABON, cont, cheie, peste, TIP, NIVEL, ANTR, ORAR, ORE, ZILE, zar, libere, urmatoarea, redus, recauta, antr: (id) => ANTR.find((a) => a[0] === id) };
})();
