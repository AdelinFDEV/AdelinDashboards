/* Arcada · părțile comune: tratamente, medici, antet, subsol, apariții, cortina dintre pagini și arcada desenată */
const Arcada = (() => {
  /* [id, nume, preț de la, preț până la, unitate, vizite, durată, ce include] */
  const T = {
    "Implanturi": [["implant", "Implant cu coroană", 4200, 5400, "pe dinte", 3, "3–5 luni", "implant de titan, bont și coroană de zirconiu · garanție 10 ani"], ["allon4", "Arcadă fixă pe patru implanturi", 19500, 24000, "pe arcadă", 4, "4–6 luni", "dinți ficși pe toată arcada, cu lucrare provizorie din prima zi"], ["os", "Adiție de os", 1200, 2400, "pe zonă", 1, "4 luni de vindecare", "când osul e prea subțire pentru implant"]],
    "Estetică": [["fatete", "Fațete ceramice", 1900, 2600, "pe dinte", 3, "2 săptămâni", "probă digitală a zâmbetului înainte de a șlefui ceva"], ["albire", "Albire în cabinet", 900, 1200, "o ședință", 1, "60 de minute", "cu lampă, până la opt nuanțe mai deschis"], ["albire-acasa", "Albire acasă, cu gutiere", 600, 800, "pachet", 2, "2 săptămâni", "gutiere făcute pe măsură și gel pentru 14 nopți"], ["coroana", "Coroană de zirconiu", 1500, 2100, "pe dinte", 2, "5 zile", "fără metal, culoare potrivită cu dinții vecini"]],
    "Ortodonție": [["metalic", "Aparat fix metalic", 7000, 9500, "ambele arcade", 20, "18–24 de luni", "controale lunare incluse"], ["ceramic", "Aparat fix ceramic", 9000, 12000, "ambele arcade", 20, "18–24 de luni", "bracketuri de culoarea dintelui"], ["alignere", "Alignere transparente", 11000, 17000, "ambele arcade", 10, "8–18 luni", "se scot la masă · vezi rezultatul în simulare înainte să începi"]],
    "De bază": [["consult", "Consultație cu radiografie", 150, 150, "o dată", 1, "30 de minute", "gratuită dacă începi tratamentul la noi"], ["igienizare", "Igienizare completă", 350, 450, "o ședință", 1, "50 de minute", "detartraj, periaj profesional și jet de pulbere"], ["plomba", "Plombă", 250, 450, "pe dinte", 1, "40 de minute", "compozit de culoarea dintelui"], ["canal", "Tratament de canal", 600, 1100, "pe dinte", 2, "o săptămână", "la microscop, cu anestezie"], ["extractie", "Extracție", 250, 500, "pe dinte", 1, "30 de minute", "inclusiv controlul de după"]],
    "Copii": [["copil", "Prima vizită a copilului", 100, 100, "o dată", 1, "30 de minute", "fără tratament: doar ne cunoaștem"], ["sigilare", "Sigilare", 120, 120, "pe dinte", 1, "15 minute", "protejează măselele abia ieșite"], ["lapte", "Plombă pe dinte de lapte", 180, 260, "pe dinte", 1, "30 de minute", "colorată, dacă vrea copilul"]]
  };
  const TOT = Object.values(T).flat(), dupaId = Object.fromEntries(TOT.map((t) => [t[0], t]));
  /* [id, nume, specialitate, ani, zile în care lucrează (1 = luni), ce tratamente face, limbi] */
  const MEDICI = [
    ["lazar", "Dr. Andreea Lazăr", "Implantologie și chirurgie", 14, [1, 2, 4], ["implant", "allon4", "os", "extractie", "consult"], "română, engleză, maghiară"],
    ["bodea", "Dr. Mihai Bodea", "Estetică și protetică", 11, [1, 3, 4, 5], ["fatete", "albire", "albire-acasa", "coroana", "consult"], "română, engleză"],
    ["crisan", "Dr. Ioana Crișan", "Ortodonție", 9, [2, 3, 5], ["metalic", "ceramic", "alignere", "consult"], "română, engleză, germană"],
    ["pavel", "Dr. Tudor Pavel", "Stomatologie generală și endodonție", 7, [1, 2, 3, 4, 5, 6], ["consult", "igienizare", "plomba", "canal", "extractie", "copil", "sigilare", "lapte"], "română, maghiară"]
  ];
  const lei = (n) => n.toLocaleString("ro-RO") + " lei", interval = (a, b) => (a === b ? lei(a) : `${a.toLocaleString("ro-RO")}–${lei(b)}`);
  const zar = (n) => { const x = Math.sin(n * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };
  const redus = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* program, duminică = 0 */
  const PROGRAM = [null, [8, 20], [8, 20], [8, 20], [8, 20], [8, 18], [9, 14]], ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
  const acum = new Date(), p = PROGRAM[acum.getDay()], h = acum.getHours() + acum.getMinutes() / 60, deschis = !!p && h >= p[0] && h < p[1];
  const PAGINI = [["plan.html", "Calculator"], ["tratamente.html", "Tratamente și prețuri"], ["echipa.html", "Echipa"], ["contact.html", "Contact"]];
  const aici = location.pathname.split("/").pop() || "index.html";
  const DINTE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.200C10.300 3.600 6.300 2.600 4.600 5.400 2.800 8.400 4.600 11.300 5.300 14.300 6 17.400 6.500 21 8.600 21c1.900 0 1.600-5 3.400-5s1.500 5 3.400 5c2.100 0 2.600-3.600 3.300-6.700.7-3 2.500-5.900.7-8.900-1.700-2.800-5.700-1.800-7.400-.2Z" fill="var(--coral)"/></svg>`;
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · clinică și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru clinică dentară și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <div class="urgent"><div class="wrap"><span><i class="pct ${deschis ? "" : "x"}"></i><b>${deschis ? `Deschis acum, până la ${p[1]}:00` : "Închis acum"}</b> · urgențe în aceeași zi</span><a href="tel:+40750210645">0750 210 645</a></div></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html" aria-label="Arcada, pagina de început">${DINTE}Arcada</a>
    <ul data-menu>${PAGINI.map(([hr, n]) => `<li><a href="${hr}" ${hr === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}</ul>
    <a class="btn" href="programare.html">Programează-te <i>→</i></a>
    <button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button>
  </nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap"><div class="subsol">
    <div><p class="mare">Prețul îl afli <b style="font-weight:800">înainte</b>, nu după.</p><p style="margin-top:24px"><a class="btn btn--alb" href="plan.html">Calculează-ți tratamentul <i>→</i></a></p></div>
    <div><h3>Program</h3><ul>${[1, 2, 3, 4, 5, 6, 0].map((z) => `<li class="${z === acum.getDay() ? "azi" : ""}">${ZILE[z]} · ${PROGRAM[z] ? `${PROGRAM[z][0]}:00–${PROGRAM[z][1]}:00` : "închis"}</li>`).join("")}</ul></div>
    <div><h3>Clinica</h3><ul><li>Str. Republicii 31, Oradea</li><li><a href="tel:+40750210645">0750 210 645</a></li><li>salut@arcada.example</li><li><a href="programare.html">Programare online</a></li></ul></div>
    <div><h3>Site</h3><ul><li><a href="index.html">Acasă</a></li>${PAGINI.map(([hr, n]) => `<li><a href="${hr}">${n}</a></li>`).join("")}</ul></div>
  </div><p>© ${acum.getFullYear()} Arcada · clinică fictivă, site demonstrativ realizat de Adelin Solutions. Prețurile sunt orientative și se confirmă la consultație.</p></div></footer>
  <div class="mers" aria-hidden="true"><svg viewBox="0 0 24 24"><defs><clipPath id="mers-c"><rect id="mers-r" x="0" y="24" width="24" height="24"/></clipPath></defs><path d="M12 5.200C10.300 3.600 6.300 2.600 4.600 5.400 2.800 8.400 4.600 11.300 5.300 14.300 6 17.400 6.500 21 8.600 21c1.900 0 1.600-5 3.400-5s1.500 5 3.400 5c2.100 0 2.600-3.600 3.300-6.700.7-3 2.500-5.900.7-8.900-1.700-2.800-5.700-1.800-7.400-.2Z" fill="none" stroke="var(--petrol)" stroke-width="1.6"/><path clip-path="url(#mers-c)" d="M12 5.200C10.300 3.600 6.300 2.600 4.600 5.400 2.800 8.400 4.600 11.300 5.300 14.300 6 17.400 6.500 21 8.600 21c1.900 0 1.600-5 3.400-5s1.500 5 3.400 5c2.100 0 2.600-3.600 3.300-6.700.7-3 2.500-5.900.7-8.900-1.700-2.800-5.700-1.800-7.400-.2Z" fill="var(--coral)"/></svg></div>
  <div class="cortina sus" id="cortina" aria-hidden="true"></div>`);

  /* apariții la scroll și dintele care se umple */
  let devazut = [];
  const mersR = document.getElementById("mers-r");
  function vezi() {
    const H = innerHeight;
    devazut = devazut.filter((el) => { if (el.getBoundingClientRect().top > H * .9) return true; el.classList.add("vazut"); el.dataset.rola && rola(el); return false; });
    const max = document.documentElement.scrollHeight - H; mersR.setAttribute("y", (24 - 24 * (max > 0 ? scrollY / max : 0)).toFixed(2));
  }
  const recauta = () => { devazut = [...document.querySelectorAll("[data-apar]:not(.vazut), [data-sterge]:not(.vazut), .foto:not(.vazut), [data-rola]:not(.vazut)")]; vezi(); };
  /* numerele se rotesc cifră cu cifră, ca la un contor */
  function rola(el) { const tinta = +el.dataset.rola, t0 = performance.now(), fmt = (v) => Math.round(v).toLocaleString("ro-RO"); if (redus) return (el.textContent = fmt(tinta)); (function pas(t) { const k = Math.min(1, (t - t0) / 1400); el.textContent = fmt(tinta * (1 - Math.pow(1 - k, 4))); k < 1 && requestAnimationFrame(pas); })(t0); }
  addEventListener("scroll", vezi, { passive: true }); addEventListener("resize", vezi); addEventListener("load", recauta); document.addEventListener("DOMContentLoaded", recauta);
  /* cardurile se înclină după cursor */
  document.addEventListener("mousemove", (e) => { if (redus) return; const c = e.target.closest?.("[data-inclina]"); document.querySelectorAll("[data-inclina]").forEach((x) => { if (x !== c) x.style.transform = ""; }); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) translateY(-6px)`; }, { passive: true });
  /* cortina dintre pagini */
  const cortina = document.getElementById("cortina");
  const ridica = () => { cortina.classList.add("pleaca"); setTimeout(() => cortina.classList.remove("sus", "pleaca"), 600); };
  if (redus) cortina.classList.remove("sus"); else { requestAnimationFrame(() => requestAnimationFrame(ridica)); addEventListener("pageshow", (e) => e.persisted && ridica()); }
  document.addEventListener("click", (e) => { const a = e.target.closest("a[href]"); if (!a || redus || e.metaKey || e.ctrlKey || e.shiftKey || a.target || !/^[a-z-]+\.html(\?|#|$)/.test(a.getAttribute("href"))) return; e.preventDefault(); cortina.classList.remove("pleaca"); cortina.classList.add("sus"); setTimeout(() => (location.href = a.href), 430); });

  /* Arcada: cei 32 de dinți, desenați pe două curbe. Cu `alege`, fiecare dinte e un buton. */
  const FEL = [[26, 34, "incisiv central"], [24, 32, "incisiv lateral"], [25, 33, "canin"], [27, 29, "premolar"], [27, 29, "premolar"], [34, 32, "molar"], [34, 32, "molar"], [31, 29, "molar de minte"]];
  function arcada(el, o = {}) {
    const S = new Set(o.lipsa || []);
    const dinte = (sus, i) => { const k = i < 8 ? 7 - i : i - 8, semn = i < 8 ? -1 : 1, t = (k + .5) / 8 * 1.33, x = 200 + semn * 168 * Math.sin(t), y = sus ? 232 - 168 * Math.cos(t) : 308 + 168 * Math.cos(t), rot = (sus ? 1 : -1) * semn * t * 57.3, [w, h, nume] = FEL[k], nr = (sus ? (i < 8 ? 1 : 2) : (i < 8 ? 4 : 3)) * 10 + k + 1;
      return `<g class="d" data-nr="${nr}" style="--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px;--i:${(sus ? 0 : 16) + (i < 8 ? 7 - i : i - 8) * 2 + (i < 8 ? 0 : 1)}" ${o.alege ? `role="button" tabindex="0" aria-pressed="${S.has(nr)}" aria-label="${nume}, ${sus ? "sus" : "jos"}, ${i < 8 ? "dreapta" : "stânga"}"` : ""}><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w}" height="${h}" rx="${k > 4 ? 10 : 9}" transform="rotate(${rot.toFixed(1)})"/></g>`; };
    el.innerHTML = `<svg viewBox="0 0 400 540" ${o.alege ? 'role="group" aria-label="Arcadele dentare: apasă pe dinții care lipsesc"' : 'aria-hidden="true"'}>${Array.from({ length: 16 }, (_, i) => dinte(true, i)).join("")}${Array.from({ length: 16 }, (_, i) => dinte(false, i)).join("")}<text x="200" y="200" text-anchor="middle" class="a-t">sus</text><text x="200" y="350" text-anchor="middle" class="a-t">jos</text></svg>`;
    el.classList.add("arcada"); if (o.alege) el.classList.add("alege");
    const D = [...el.querySelectorAll(".d")], pune = () => D.forEach((d) => { const on = S.has(+d.dataset.nr); d.classList.toggle("lipsa", on); o.alege && d.setAttribute("aria-pressed", on); });
    if (o.alege) { const comuta = (d) => { const n = +d.dataset.nr; S.has(n) ? S.delete(n) : S.add(n); pune(); o.schimba && o.schimba([...S]); }; el.addEventListener("click", (e) => { const d = e.target.closest(".d"); d && comuta(d); }); el.addEventListener("keydown", (e) => { const d = e.target.closest(".d"); if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); comuta(d); } }); }
    /* fără alegere: dinții se ridică în val pe unde trece cursorul */
    else if (!redus) { el.addEventListener("mousemove", (e) => { const r = el.querySelector("svg").getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * 400, my = (e.clientY - r.top) / r.height * 540; D.forEach((d) => { const dx = parseFloat(d.style.getPropertyValue("--x")) - mx, dy = parseFloat(d.style.getPropertyValue("--y")) - my, f = Math.max(0, 1 - Math.hypot(dx, dy) / 130); d.style.setProperty("--s", (1 + f * .32).toFixed(3)); d.style.setProperty("--c", f.toFixed(2)); }); }); el.addEventListener("mouseleave", () => D.forEach((d) => { d.style.setProperty("--s", 1); d.style.setProperty("--c", 0); })); }
    pune();
    return { get lipsa() { return [...S]; }, goleste() { S.clear(); pune(); o.schimba && o.schimba([]); } };
  }
  const st = document.createElement("style"); st.textContent = `.arcada svg{width:100%;height:auto;display:block;overflow:visible}.arcada .d{transform:translate(var(--x),var(--y)) scale(var(--s,1));transition:transform .35s var(--arc);animation:iese .7s var(--arc) backwards;animation-delay:calc(var(--i)*30ms + 250ms)}@keyframes iese{from{transform:translate(var(--x),var(--y)) scale(0)}}.arcada rect{fill:color-mix(in srgb,var(--coral) calc(var(--c,0)*100%),#fff);stroke:var(--petrol);stroke-width:1.6;transition:fill .25s,stroke .25s}.arcada .a-t{font:600 12px var(--corp);fill:var(--text-2);letter-spacing:.08em}.arcada.alege .d{cursor:pointer;outline:none}.arcada.alege .d:hover rect{fill:var(--menta)}.arcada.alege .d:focus-visible rect{stroke:var(--coral);stroke-width:3.5}.arcada .d.lipsa rect{fill:var(--coral);stroke:var(--coral-d)}.arcada.alege .d.lipsa{--s:.86}@media(prefers-reduced-motion:reduce){.arcada .d{animation:none}}`; document.head.appendChild(st);

  return { T, TOT, dupaId, MEDICI, lei, interval, zar, redus, recauta, arcada, PROGRAM, ZILE, deschis };
})();
