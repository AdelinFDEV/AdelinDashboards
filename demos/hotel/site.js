/* Brumar · părțile comune: camere și prețuri, antet, subsol, apariții la scroll, trecerea între pagini și cerul */
const Brumar = (() => {
  /* [id, nume, pe scurt, m², adulți max, copii max, pat, vedere, preț de bază pe noapte, bucăți, dotări] */
  const CAMERE = [
    ["brad", "Camera Brad", "Dublă, cu fereastra spre pădure.", 22, 2, 0, "pat dublu 160 cm", "spre pădure", 420, 3, ["duș cu efect de ploaie", "birou mic", "podea încălzită"]],
    ["creasta", "Camera Creastă", "Dublă mare, cu balcon spre creastă.", 28, 2, 1, "pat dublu 180 cm + fotoliu-pat", "spre creastă", 520, 2, ["balcon cu două scaune", "duș cu efect de ploaie", "podea încălzită"]],
    ["mansarda", "Mansarda", "Sub acoperiș, cu luminator deasupra patului.", 30, 2, 0, "pat dublu 180 cm", "spre cer", 560, 2, ["luminator deasupra patului", "cadă de lemn", "bârne la vedere"]],
    ["familie", "Camera Familiei", "Două încăperi, cu ușă între ele.", 42, 2, 2, "pat dublu 180 cm + două paturi de o persoană", "spre poiană", 720, 1, ["două încăperi", "colț de joacă", "duș și cadă"]],
    ["semineu", "Apartamentul cu Șemineu", "Cel mai mare, cu foc, cadă și terasă.", 55, 2, 2, "pat dublu 200 cm + canapea extensibilă", "spre creastă și poiană", 980, 1, ["șemineu cu lemne", "cadă lângă fereastră", "terasă privată"]]
  ];
  const EXTRA = [["cina", "Cină cu meniu fix", "trei feluri, în fiecare seară", 95, "persoană și noapte"], ["ciubar", "Ciubăr privat sub cer", "o seară, 90 de minute, doar pentru voi", 180, "o dată"], ["transfer", "Transfer din Oradea", "dus și întors, cu mașină 4×4", 600, "o dată"], ["caine", "Vin cu câinele", "pătură, bol și un loc lângă sobă", 40, "noapte"], ["tarziu", "Plecare târzie, la 15:00", "în loc de 11:00", 120, "o dată"]];
  /* sezon plin: 20 decembrie – 6 ianuarie și iulie – august. Vineri și sâmbătă noaptea costă mai mult. */
  const plin = (d) => { const l = d.getMonth(), z = d.getDate(); return (l === 11 && z >= 20) || (l === 0 && z <= 6) || l === 6 || l === 7; };
  const weekend = (d) => d.getDay() === 5 || d.getDay() === 6;
  const pret = (c, d) => Math.round(c[8] * (weekend(d) ? 1.2 : 1) * (plin(d) ? 1.25 : 1) / 10) * 10;
  /* ocupare fictivă, dar stabilă: aceeași zi arată la fel de fiecare dată */
  const zar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const ocupat = (c, d) => { const i = CAMERE.indexOf(c); return zar(Math.floor((+d + 432e5) / 864e5) * (i + 3) + i * 17) < [.08, .14, .16, .24, .28][i] + (weekend(d) ? .12 : 0) + (plin(d) ? .06 : 0); };
  const incape = (c, adulti, copii) => adulti <= c[4] && copii <= c[5];
  const minim = (a) => (plin(a) ? 3 : weekend(a) ? 2 : 1);

  const PAGINI = [["camere.html", "Camere"], ["experiente.html", "Experiențe"], ["oferte.html", "Oferte"], ["contact.html", "Cum ajungi"]];
  const aici = location.pathname.split("/").pop() || "index.html";
  if (aici === "index.html") document.body.classList.add("acasa");
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · hotel și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru hotel și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html" aria-label="Brumar, pagina de început">Brumar</a>
    <ul data-menu>${PAGINI.map(([h, n]) => `<li><a href="${h}" ${h === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}<li class="doar-mobil"><a href="rezervare.html">Rezervă</a></li></ul>
    <a class="btn" href="rezervare.html">Rezervă <i>→</i></a>
    <button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button>
  </nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap"><div class="subsol">
    <div><p class="mare">Liniștea are și ea un <em style="font-style:italic">anotimp</em>.</p><p style="margin-top:26px"><a class="btn" href="rezervare.html">Vezi zilele libere <i>→</i></a></p></div>
    <div><h3>Brumar</h3><ul><li>Poiana Brumarului, 1.104 m</li><li>Munții Apuseni, Bihor</li><li><a href="tel:+40750210645">0750 210 645</a></li><li>salut@brumar.example</li></ul></div>
    <div><h3>Site</h3><ul><li><a href="index.html">Acasă</a></li>${PAGINI.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}<li><a href="rezervare.html">Rezervare</a></li></ul></div>
    <div><h3>De știut</h3><ul><li>Sosire de la 15:00</li><li>Plecare până la 11:00</li><li>Mic dejun inclus</li><li>Nouă camere, fără televizor</li></ul></div>
  </div><p><span>© ${new Date().getFullYear()} Brumar · hotel fictiv, site demonstrativ realizat de Adelin Solutions</span><span>46.6903° N, 22.6217° E</span></p></div></footer>`);
  const st = document.createElement("style"); st.textContent = ".doar-mobil{display:none}@media(max-width:1000px){.doar-mobil{display:block}}"; document.head.appendChild(st);

  /* titlurile se despart în cuvinte, ca fiecare să urce din mască */
  document.querySelectorAll("[data-cuvinte]").forEach((el) => {
    let i = 0;
    const taie = (nod) => [...nod.childNodes].forEach((n) => {
      if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((t) => { if (!t.trim()) return f.append(t); const c = document.createElement("span"); c.className = "c"; c.innerHTML = `<span style="--i:${i++}"></span>`; c.firstChild.textContent = t; f.append(c); }); n.replaceWith(f); }
      else if (n.nodeType === 1) taie(n);
    });
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " ")); taie(el);
  });
  /* apariții, numere care cresc, paralaxă și antet care se ascunde la coborâre */
  const redus = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let devazut = [...document.querySelectorAll("[data-cuvinte], [data-urca], .cadru, [data-numar]")];
  const par = [...document.querySelectorAll("[data-par]")], antet = document.querySelector("header"), bara = document.querySelector(".demo-bar");
  let ultim = 0;
  function numara(el) { const tinta = +el.dataset.numar, t0 = performance.now(), fmt = (v) => Math.round(v).toLocaleString("ro-RO"); if (redus) return (el.textContent = fmt(tinta)); (function pas(t) { const p = Math.min(1, (t - t0) / 1600); el.textContent = fmt(tinta * (1 - Math.pow(1 - p, 3))); p < 1 && requestAnimationFrame(pas); })(t0); }
  function vezi() {
    const h = innerHeight;
    devazut = devazut.filter((el) => { if (el.getBoundingClientRect().top > h * .9) return true; el.classList.add("vazut"); el.dataset.numar && numara(el); return false; });
    if (!redus) par.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom > -200 && r.top < h + 200) el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - h / 2) * -+el.dataset.par).toFixed(1)}px, 0)`; });
    const y = scrollY; antet.style.top = Math.max(0, bara.offsetHeight - y) + "px"; antet.classList.toggle("plin", y > 60); antet.classList.toggle("ascuns", y > 400 && y > ultim && !document.querySelector("[data-menu].is-open")); ultim = y;
  }
  /* paginile își desenează o parte din conținut din script: îl căutăm din nou după ce s-a încărcat tot */
  const recauta = () => { devazut = [...document.querySelectorAll("[data-cuvinte]:not(.vazut), [data-urca]:not(.vazut), .cadru:not(.vazut), [data-numar]:not(.vazut)")]; vezi(); };
  addEventListener("scroll", vezi, { passive: true }); addEventListener("resize", vezi); addEventListener("load", recauta); document.addEventListener("DOMContentLoaded", recauta); vezi();
  /* trecere lină între pagini */
  requestAnimationFrame(() => document.body.classList.add("gata")); addEventListener("pageshow", () => { document.body.classList.remove("pleaca"); document.body.classList.add("gata"); });
  document.addEventListener("click", (e) => { const a = e.target.closest("a[href]"); if (!a || redus || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !/^[a-z-]+\.html(\?|#|$)/.test(a.getAttribute("href"))) return; e.preventDefault(); document.body.classList.add("pleaca"); setTimeout(() => (location.href = a.href), 260); });

  /* momentul zilei, după ceasul real; rămâne ales și când schimbi pagina */
  const MOMENTE = { zori: "Zori", zi: "Zi", apus: "Apus", noapte: "Noapte" };
  const dupaCeas = () => { const h = new Date().getHours(); return h >= 6 && h < 9 ? "zori" : h >= 9 && h < 16 ? "zi" : h >= 16 && h < 19 ? "apus" : "noapte"; };
  let moment = dupaCeas(); try { moment = sessionStorage.getItem("brumar-moment") || moment; } catch (_) {}
  const pune = (m) => { moment = m; document.documentElement.dataset.moment = m; try { sessionStorage.setItem("brumar-moment", m); } catch (_) {} };
  pune(MOMENTE[moment] ? moment : "zi");
  const lei = (n) => n.toLocaleString("ro-RO") + " lei";
  return { recauta, CAMERE, EXTRA, pret, ocupat, incape, minim, plin, weekend, MOMENTE, pune, lei, zar, redus, get moment() { return moment; }, dupaCeas };
})();
