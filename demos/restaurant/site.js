/* Ograda · părțile comune: anunț, antet, subsol, program și farfuriile care se rotesc */
const Ograda = (() => {
  const PAGINI = [["meniu.html", "Meniu"], ["comanda.html", "Comandă acasă"], ["evenimente.html", "Evenimente"], ["cadou.html", "Carduri cadou"], ["poveste.html", "Poveste"], ["contact.html", "Contact"]];
  /* program pe zile, duminică = 0: [deschide, închide] în ore */
  const PROGRAM = [[11, 22], [11, 23], [11, 23], [11, 23], [11, 23], [11, 24], [11, 24]];
  const ZILE = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
  const ora = (h) => (h === 24 ? "00" : String(h).padStart(2, "0")) + ":00";
  function stare(d = new Date()) {
    const [a, b] = PROGRAM[d.getDay()], h = d.getHours() + d.getMinutes() / 60;
    if (h >= a && h < b) return { deschis: true, text: `Deschis acum · bucătăria merge până la ${ora(b - 1)}` };
    const maine = h >= b, z = PROGRAM[(d.getDay() + (maine ? 1 : 0)) % 7];
    return { deschis: false, text: `Închis acum · deschidem ${maine ? "mâine" : "azi"} la ${ora(z[0])}` };
  }
  const aici = location.pathname.split("/").pop() || "index.html", s = stare();
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="demo-bar"><span>Site demonstrativ realizat de Adelin Solutions · restaurant și recenzii fictive</span><a href="https://wa.me/40750210645?text=${encodeURIComponent("Salut, Adelin! Am văzut site-ul demo pentru restaurant și aș vrea un site asemănător pentru afacerea mea.")}" target="_blank" rel="noopener" data-own>Vreau un site ca acesta</a><a href="../../index.html#proiecte">← Înapoi la portofoliu</a></div>
  <div class="anunt"><i class="pct ${s.deschis ? "" : "inchis"}"></i><b>${s.text}</b></div>
  <header><nav class="wrap nav" aria-label="Meniu principal">
    <a class="logo" href="index.html">Ograda <small>bistro cu cuptor · Oradea</small></a>
    <ul data-menu>${PAGINI.map(([h, n]) => `<li><a href="${h}" ${h === aici ? 'aria-current="page"' : ""}>${n}</a></li>`).join("")}</ul>
    ${aici === "rezervare.html" ? `<a class="btn" href="tel:+40750210645">Sună: 0750 210 645</a>` : `<a class="btn" href="rezervare.html">Rezervă o masă</a>`}
    <button type="button" class="burger" data-menu-toggle aria-expanded="false">Meniu</button>
  </nav></header>`);
  const azi = new Date().getDay();
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap"><div class="subsol">
    <div><a class="logo" href="index.html">Ograda</a><p style="margin-top:14px;max-width:34ch;color:#b9c2b3">Bistro cu cuptor pe lemne, în centrul vechi al Oradiei. Gătim cu ce aduc producătorii din Bihor în dimineața aceea.</p></div>
    <div><h3>Program</h3><ul>${[1, 2, 3, 4, 5, 6, 0].map((z) => `<li class="${z === azi ? "azi" : ""}">${ZILE[z]} · ${ora(PROGRAM[z][0])}–${ora(PROGRAM[z][1])}</li>`).join("")}</ul></div>
    <div><h3>Ne găsești</h3><ul><li>Str. Vasile Alecsandri 9, Oradea</li><li><a href="tel:+40750210645">0750 210 645</a></li><li><a href="contact.html">Întrebări frecvente</a></li></ul></div>
    <div><h3>Site</h3><ul><li><a href="rezervare.html">Rezervă o masă</a></li>${PAGINI.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}<li><a href="poveste.html#cariere">Cariere</a></li></ul></div>
  </div><p>© ${new Date().getFullYear()} Ograda · restaurant fictiv, site demonstrativ realizat de Adelin Solutions</p></div></footer>`);
  /* farfuriile se rotesc ușor când derulezi */
  const F = [...document.querySelectorAll("[data-farfurie]")];
  if (F.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const rot = () => F.forEach((f, i) => (f.style.transform = `rotate(${(scrollY * (i % 2 ? -0.03 : 0.04)).toFixed(2)}deg)`));
    addEventListener("scroll", rot, { passive: true }); rot();
  }
  return { PROGRAM, ZILE, ora, stare };
})();
