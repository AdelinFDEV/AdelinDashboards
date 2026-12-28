/* Patru Labe · părțile comune: servicii și prețuri, medici, antet, subsol și apariții */
const Labe = (() => {
  const LABA = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="6" cy="9.500" rx="2.200" ry="3"/><ellipse cx="10.300" cy="5.500" rx="2.200" ry="3"/><ellipse cx="15" cy="5.800" rx="2.200" ry="3"/><ellipse cx="18.800" cy="10.200" rx="2.200" ry="3"/><path d="M12.300 11.500c-3 0-6 3.300-6 6 0 2 1.600 3 3.300 3 1.200 0 1.800-.6 2.800-.6s1.600.6 2.800.6c1.700 0 3.200-1 3.200-3 0-2.700-3-6-6.100-6Z"/></svg>';
  const ANIMALE = { caine: ["Câine", "cățelul", "câinele"], pisica: ["Pisică", "puiul de pisică", "pisica"], iepure: ["Iepure", "puiul de iepure", "iepurele"], alt: ["Altceva", "puiul", "animalul"] };
  /* [id, nume, de la, până la, minute, pentru cine, pe scurt] */
  const SERV = {
    "Prevenție": [["consult", "Consultație", 120, 120, 30, "toți", "examinare completă, cântărire, sfaturi de hrană"], ["vaccin", "Vaccinare", 90, 140, 20, "câini, pisici, iepuri", "cu consultație scurtă și trecere în carnet"], ["deparazitare", "Deparazitare internă și externă", 40, 90, 15, "toți", "după greutate"], ["microcip", "Microcip și pașaport", 120, 190, 20, "câini, pisici", "obligatoriu la câini"]],
    "Când ceva nu e în regulă": [["urgenta", "Consultație de urgență", 180, 180, 40, "toți", "în aceeași zi; în afara programului, +100 lei"], ["analize", "Analize de sânge", 160, 260, 20, "toți", "rezultatul în aceeași zi"], ["eco", "Ecografie", 180, 180, 30, "toți", "fără anestezie"], ["rx", "Radiografie", 150, 220, 25, "toți", "una sau două incidențe"], ["piele", "Consultație de dermatologie", 160, 160, 40, "câini, pisici", "cu raclaj și examen la microscop"]],
    "Operații": [["steril-p", "Sterilizare pisică", 350, 450, 45, "pisici", "pleacă acasă în aceeași zi"], ["castrare-m", "Castrare motan", 250, 250, 25, "pisici", "pleacă acasă în aceeași zi"], ["steril-c", "Sterilizare cățea", 600, 900, 75, "câini", "după greutate, cu analize înainte"], ["castrare-c", "Castrare câine", 450, 650, 50, "câini", "după greutate"], ["detartraj", "Detartraj cu ultrasunete", 350, 500, 50, "câini, pisici", "sub anestezie ușoară"]]
  };
  const TOT = Object.values(SERV).flat(), dupaId = Object.fromEntries(TOT.map((s) => [s[0], s]));
  /* [id, nume, ce face, ani, zile lucrate, pe scurt] */
  const MEDICI = [["mates", "Dr. Irina Mateș", "Chirurgie", 13, [1, 2, 4, 5], "Operează de treisprezece ani. Te sună ea după operație, nu asistenta."], ["negru", "Dr. Paul Negru", "Medicină internă și animale mici", 10, [1, 3, 4, 6], "Vede și iepuri, porcușori de Guineea și papagali. Explică analizele pe înțelesul tău."], ["suciu", "Dr. Daria Suciu", "Dermatologie și pisici", 7, [2, 3, 5, 6], "Are răbdare cu pisicile speriate. Consultă pe podea, dacă acolo stă pisica mai liniștită."]];
  const lei = (n) => n.toLocaleString("ro-RO") + " lei", interval = (a, b) => (a === b ? lei(a) : `${a}–${lei(b)}`);
  const zar = (n) => { const x = Math.sin(n * 71.3 + 19.7) * 43758.5453; return x - Math.floor(x); };
  const redus = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROGRAM = [null, [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [9, 15]], ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
  const acum = new Date(), p = PROGRAM[acum.getDay()], h = acum.getHours() + acum.getMinutes() / 60, deschis = !!p && h >= p[0] && h < p[1];
  const PAGINI = [["vizita.html", "Ce vizită îi trebuie"], ["vaccinuri.html", "Vaccinuri"], ["servicii.html", "Servicii și prețuri"], ["contact.html", "Echipă și contact"]];
  const aici = location.pathname.split("/").pop() || "index.html";
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · cabinet și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru cabinet veterinar și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <div class="urg"><div class="wrap"><span><i class="${deschis ? "" : "x"}"></i>${deschis ? `Deschis acum, până la ${p[1]}:00` : "Închis acum · pentru urgențe, sună"}</span><span>Urgențe: <a href="tel:+40750210645">0750 210 645</a></span></div></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html" aria-label="Patru Labe, pagina de început">${LABA}Patru Labe</a>
    <ul data-menu>${PAGINI.map(([hr, n]) => `<li><a href="${hr}" ${hr === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}</ul>
    <a class="btn" href="programare.html">${LABA}Programează</a>
    <button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button>
  </nav></header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap"><div class="subsol">
    <div><p class="mare">Îl tratăm ca pe al nostru.</p><p style="margin-top:24px"><a class="btn btn--gal" href="programare.html">${LABA}Programează o vizită</a></p></div>
    <div><h3>Program</h3><ul>${[1, 2, 3, 4, 5, 6, 0].map((z) => `<li class="${z === acum.getDay() ? "azi" : ""}">${ZILE[z]} · ${PROGRAM[z] ? `${PROGRAM[z][0]}:00–${PROGRAM[z][1]}:00` : "doar urgențe"}</li>`).join("")}</ul></div>
    <div><h3>Cabinetul</h3><ul><li>Str. Dimitrie Cantemir 18, Oradea</li><li><a href="tel:+40750210645">0750 210 645</a></li><li>salut@patrulabe.example</li><li>Parcare în față</li></ul></div>
    <div><h3>Site</h3><ul><li><a href="index.html">Acasă</a></li>${PAGINI.map(([hr, n]) => `<li><a href="${hr}">${n}</a></li>`).join("")}<li><a href="programare.html">Programare</a></li></ul></div>
  </div><p>© ${acum.getFullYear()} Patru Labe · cabinet fictiv, site demonstrativ realizat de Adelin Solutions. Informațiile de aici nu înlocuiesc consultația.</p></div></footer>`);
  /* etichetele primesc o lăbuță */
  document.querySelectorAll(".eticheta").forEach((e) => e.insertAdjacentHTML("afterbegin", LABA));
  /* urmele de pe margine */
  const main = document.querySelector("main"); let urme = [];
  if (main && !redus) { const u = document.createElement("div"); u.className = "urme"; u.setAttribute("aria-hidden", "true"); main.style.position = "relative"; main.prepend(u); requestAnimationFrame(() => { const H = main.scrollHeight; u.style.height = H + "px"; let hh = ""; for (let y = 520, i = 0; y < H - 200; y += 150, i++) hh += LABA.replace("<svg", `<svg style="top:${y}px;left:${i % 2 ? 26 : 0}px;--r:${i % 2 ? 14 : -14}deg"`); u.innerHTML = hh; urme = [...u.children]; vezi(); }); }
  let devazut = [];
  function vezi() { const H = innerHeight; devazut = devazut.filter((el) => { if (el.getBoundingClientRect().top > H * .9) return true; el.classList.add("vazut"); return false; }); urme.forEach((s) => s.classList.toggle("on", s.getBoundingClientRect().top < H * .8)); }
  const recauta = () => { devazut = [...document.querySelectorAll("[data-sare]:not(.vazut), h1:not(.vazut), h2:not(.vazut)")]; vezi(); };
  addEventListener("scroll", vezi, { passive: true }); addEventListener("resize", vezi); addEventListener("load", recauta); document.addEventListener("DOMContentLoaded", recauta);
  return { LABA, ANIMALE, SERV, TOT, dupaId, MEDICI, lei, interval, zar, redus, PROGRAM, ZILE, recauta, deschis };
})();
