/* Calendar de sejur: alegi ziua sosirii și ziua plecării, cu zilele ocupate tăiate și prețul pe noapte în fiecare zi.
   Fără biblioteci. Fiecare zi e un buton, deci merge și din tastatură. */
const Sejur = (() => {
  const zi = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const cheie = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dinCheie = (s) => { const [a, l, z] = String(s || "").split("-").map(Number); const d = new Date(a, l - 1, z); return a && !isNaN(d) ? d : null; };
  const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const nopti = (a, b) => Math.round((zi(b) - zi(a)) / 864e5);
  const lung = (d) => d.toLocaleDateString("ro-RO", { weekday: "short", day: "numeric", month: "long" });
  /* o: { luni, lunimax, minim(a) → nopți minime, ocupat(d), pret(d), schimba(a, b, nopti, mesaj), a, b } */
  function calendar(el, o) {
    const azi = zi(new Date()), prima = new Date(azi.getFullYear(), azi.getMonth(), 1), ultima = new Date(azi.getFullYear(), azi.getMonth() + (o.lunimax || 11), 1);
    const S = { luna: o.a ? new Date(o.a.getFullYear(), o.a.getMonth(), 1) : prima, a: o.a || null, b: o.b || null, peste: null };
    const ocupat = (d) => d < azi || !!(o.ocupat && o.ocupat(d));
    const liber = (a, b) => { if (o.liber) return a >= azi && o.liber(a, b); for (let d = a; d < b; d = plus(d, 1)) if (ocupat(d)) return false; return true; };
    if (S.a && (ocupat(S.a) || (S.b && !liber(S.a, S.b)))) S.a = S.b = null;
    const luni = () => (o.luni === "auto" ? (el.clientWidth > 620 ? 2 : 1) : o.luni || 2);
    function alege(d) {
      let mesaj = "";
      const minim = S.a ? (o.minim ? o.minim(S.a) : 1) : 1;
      if (!S.a || S.b || d <= S.a) { S.a = d; S.b = null; mesaj = `Sosire: ${lung(d)}. Alege acum ziua plecării.`; }
      else if (!liber(S.a, d)) { S.a = d; S.b = null; mesaj = "Nu avem nimic liber în toate nopțile dintre cele două zile. Am mutat sosirea aici: alege o plecare mai apropiată."; }
      else if (nopti(S.a, d) < minim) mesaj = `Pentru această sosire, sejurul minim este de ${minim} nopți.`;
      else { S.b = d; mesaj = `${lung(S.a)} – ${lung(d)}, ${nopti(S.a, d)} ${nopti(S.a, d) === 1 ? "noapte" : "nopți"}.`; }
      S.peste = null; arata(cheie(d)); o.schimba && o.schimba(S.a, S.b, S.b ? nopti(S.a, S.b) : 0, mesaj);
    }
    function luna(l) {
      const an = l.getFullYear(), m = l.getMonth(), n = new Date(an, m + 1, 0).getDate(), gol = (new Date(an, m, 1).getDay() + 6) % 7, capat = S.b || S.peste;
      let h = `<div class="cal__luna"><h4>${l.toLocaleDateString("ro-RO", { month: "long", year: "numeric" })}</h4><div class="cal__grila" role="grid"><span>L</span><span>Ma</span><span>Mi</span><span>J</span><span>V</span><span>S</span><span>D</span>${"<i></i>".repeat(gol)}`;
      for (let z = 1; z <= n; z++) {
        const d = new Date(an, m, z), oc = ocupat(d), plecare = S.a && !S.b && d > S.a && liber(S.a, d);
        const cl = [oc && !plecare ? "ocupat" : "", S.a && +d === +S.a ? "start" : "", S.b && +d === +S.b ? "final" : "", S.a && capat && d > S.a && d < capat ? "intre" : "", +d === +azi ? "azi" : "", d < azi ? "trecut" : ""].join(" ");
        const p = !oc && o.pret ? o.pret(d) : null;
        h += `<button type="button" class="cal__zi ${cl}" data-d="${cheie(d)}" ${oc && !plecare ? "disabled" : ""} aria-pressed="${!!((S.a && +d === +S.a) || (S.b && +d === +S.b))}" aria-label="${lung(d)}${oc && !plecare ? ", ocupat" : p ? ", " + p + " lei pe noapte" : ""}"><b>${z}</b>${p ? `<small>${p}</small>` : ""}</button>`;
      }
      return h + "</div></div>";
    }
    function arata(focus) {
      const k = luni(), L = Array.from({ length: k }, (_, i) => new Date(S.luna.getFullYear(), S.luna.getMonth() + i, 1));
      el.innerHTML = `<div class="cal__nav"><button type="button" data-luna="-1" ${+S.luna <= +prima ? "disabled" : ""} aria-label="Luna dinainte">←</button><button type="button" data-luna="1" ${+L[k - 1] >= +ultima ? "disabled" : ""} aria-label="Luna următoare">→</button></div><div class="cal__luni">${L.map(luna).join("")}</div>`;
      if (focus) el.querySelector(`[data-d="${focus}"]`)?.focus({ preventScroll: true });
    }
    el.classList.add("cal");
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.luna) { S.luna = new Date(S.luna.getFullYear(), S.luna.getMonth() + +b.dataset.luna, 1); arata(); el.querySelector(`[data-luna="${b.dataset.luna}"]:not(:disabled)`)?.focus(); }
      else if (b.dataset.d) alege(dinCheie(b.dataset.d));
    });
    /* cât timp alegi plecarea, zilele dintre ele se colorează sub cursor */
    el.addEventListener("mouseover", (e) => { const b = e.target.closest(".cal__zi"); if (!b || !S.a || S.b) return; const d = dinCheie(b.dataset.d); if (+d === +(S.peste || 0)) return; S.peste = d > S.a ? d : null; el.querySelectorAll(".cal__zi").forEach((x) => { const y = dinCheie(x.dataset.d); x.classList.toggle("intre", !!S.peste && y > S.a && y < S.peste); }); });
    let lat = el.clientWidth; addEventListener("resize", () => { if (o.luni === "auto" && (el.clientWidth > 620) !== (lat > 620)) arata(); lat = el.clientWidth; });
    arata();
    return { get a() { return S.a; }, get b() { return S.b; }, get nopti() { return S.a && S.b ? nopti(S.a, S.b) : 0; }, reface: () => { if (S.a && (ocupat(S.a) || (S.b && !liber(S.a, S.b)))) { S.a = S.b = null; } arata(); return !!S.a; } };
  }
  return { calendar, zi, cheie, dinCheie, plus, nopti, lung };
})();
