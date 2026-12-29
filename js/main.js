// Adelin Solutions — interacțiunile paginii principale
(() => {
  const WA = "40750210645";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Linkuri WhatsApp cu mesaj pregătit ---------- */
  $$("[data-wa]").forEach((a) => (a.href = wa(a.dataset.wa)));
  const choices = $("#choices"), preview = $("#wa-preview");
  const setMain = () => {
    const pick = $("input:checked", choices), what = pick && pick.value;
    const text = what ? `Salut, Adelin! Sunt interesat de ${what}. Putem discuta?` : "Salut, Adelin! Am văzut site-ul tău și aș vrea să aflu cum mă poți ajuta.";
    $("#wa-main").href = wa(text);
    // valorile vin din pagină, nu de la vizitator, deci pot fi puse direct în HTML
    preview.innerHTML = what ? text.replace(what, `<b>${what}</b>`) : text;
    preview.classList.remove("is-new"); void preview.offsetWidth; preview.classList.add("is-new");
    $$(".opt", choices).forEach((o) => o.classList.toggle("is-on", $("input", o).checked));
    choices.classList.toggle("has-pick", !!pick);
  };
  choices.addEventListener("change", setMain);
  setMain();

  /* ---------- Previzualizări live ale demo-urilor ---------- */
  const PV_W = 1280, PV_V = 37; // PV_V: se mărește când se schimbă un demo, ca browserul să nu arate coperta veche
  const fit = (pv) => {
    const f = pv.firstElementChild; if (!f || !pv.clientWidth) return;
    const s = pv.clientWidth / PV_W;
    f.style.transform = `scale(${s})`; f.style.height = Math.ceil(pv.clientHeight / s) + "px";
  };
  const ro = "ResizeObserver" in window ? new ResizeObserver((es) => es.forEach((e) => fit(e.target))) : null;
  function loadPreview(pv) {
    if (pv.dataset.loaded) return; pv.dataset.loaded = "1";
    const f = document.createElement("iframe");
    f.src = pv.dataset.src + "?v=" + PV_V; f.title = "Previzualizare demo"; f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.setAttribute("scrolling", "no");
    f.addEventListener("load", () => {
      try { // același domeniu: ascund barele de demo în previzualizare
        const st = f.contentDocument.createElement("style");
        st.textContent = ".demo-bar,.sticky-cta,.bar,.fab{display:none!important}body{padding-bottom:0!important;overflow:hidden!important}html{scroll-behavior:smooth}";
        f.contentDocument.head.appendChild(st);
      } catch (_) { /* deschis ca fișier local: previzualizarea rămâne nemodificată */ }
      pv.classList.add("is-ready");
    });
    pv.appendChild(f); fit(pv); ro && ro.observe(pv);
  }
  const previews = $$(".pv");
  previews.filter((p) => "eager" in p.dataset).forEach(loadPreview);
  addEventListener("resize", () => previews.forEach(fit));
  // la hover, demo-ul derulează singur ca să arate mai mult din pagină
  $$(".demo").forEach((card) => {
    const scrollTo = (top) => { try { $("iframe", card).contentWindow.scrollTo({ top, behavior: reduced ? "auto" : "smooth" }); } catch (_) {} };
    card.addEventListener("mouseenter", () => scrollTo(560));
    card.addEventListener("mouseleave", () => scrollTo(0));
  });

  /* ---------- Tot ce depinde de scroll ---------- */
  const cta = $(".cta"), fab = $(".fab"), tilt = $(".stage__tilt"), stage = $("#stage");
  const pending = $$(".reveal");
  pending.forEach((el, i) => (el.style.transitionDelay = (i % 3) * 90 + "ms"));
  const words = (() => {
    const m = $("#manifest"), accent = ["cifrele,", "programări,", "târziu", "raft.", "toate", "patru."];
    const all = m.textContent.trim().split(/\s+/), from = all.lastIndexOf("Eu"); // ultima frază primește altă literă
    m.innerHTML = all.map((w, i) => `<span class="${accent.includes(w) ? "hl" : ""}${from > -1 && i >= from ? " pn" : ""}">${w}</span>`).join(" ");
    return $$("span", m);
  })();

  let focusP = -1, lastY = 0, settle;
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    // focus pe contact: de cum apare cardul, restul paginii se stinge treptat, odată cu derularea
    if (!reduced) {
      const r = cta.getBoundingClientRect(), end = Math.max((vh - r.height) / 2, vh * 0.06);
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh - end)));
      if (p !== focusP) {
        focusP = p;
        const st = document.documentElement.style;
        st.setProperty("--focus", p.toFixed(3));
        st.setProperty("--veil", (1 - Math.pow(1 - p, 2.6)).toFixed(3)); // se întunecă repede la început
        document.body.classList.toggle("is-focusing", p > 0);
        document.body.classList.toggle("is-focus", p > 0.6);
      }
      // dacă te oprești aproape de final în timp ce cobori, focusul se închide singur, cu cardul exact în centru
      clearTimeout(settle);
      if (y > lastY && p > 0.7 && p < 1 && r.height <= vh - 60)
        settle = setTimeout(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" }), 160);
      lastY = y;
    }
    fab.classList.toggle("is-on", y > vh * 0.7);
    // scena se îndreaptă pe măsură ce derulezi
    if (!reduced && tilt) { const p = Math.min(1, y / (vh * 0.55)); tilt.style.setProperty("--rx", (22 * (1 - p)).toFixed(2) + "deg"); }
    for (let i = pending.length - 1; i >= 0; i--)
      if (pending[i].getBoundingClientRect().top < vh * 0.9) pending.splice(i, 1)[0].classList.add("is-visible");
    previews.forEach((pv) => { if (!pv.dataset.loaded && pv.clientWidth && pv.getBoundingClientRect().top < vh * 1.6) loadPreview(pv); });
    // textul se „aprinde” cuvânt cu cuvânt
    const r = $("#manifest").getBoundingClientRect();
    const prog = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5)));
    words.forEach((w, i) => w.classList.toggle("on", reduced || i < prog * words.length + 0.5));
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && focusP > 0.3) scrollBy({ top: -innerHeight, behavior: "smooth" }); });
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); addEventListener("load", onScroll);
  onScroll();

  /* ---------- Mouse: lumină, înclinare, reflexii ---------- */
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    const glow = $(".glow");
    addEventListener("mousemove", (e) => {
      glow.style.setProperty("--gx", e.clientX + "px"); glow.style.setProperty("--gy", e.clientY + "px");
      if (scrollY < innerHeight) tilt.style.setProperty("--ry", ((e.clientX / innerWidth - 0.5) * 7).toFixed(2) + "deg");
    }, { passive: true });
  }

  /* ---------- File de demo-uri ---------- */
  const tabs = $("#tabs"), glider = $(".tabs__glider"), demos = $$(".demo"), grid = $("#demos");
  function selectTab(filter, scroll, animate) {
    const btn = $(`[data-filter="${filter}"]`, tabs) || $("button", tabs);
    $$("button", tabs).forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    [["--x", btn.offsetLeft], ["--y", btn.offsetTop], ["--w", btn.offsetWidth], ["--h", btn.offsetHeight]].forEach(([k, v]) => glider.style.setProperty(k, v + "px"));
    $$("[data-intro]").forEach((el) => (el.hidden = el.dataset.intro !== btn.dataset.filter));
    let k = 0;
    demos.forEach((d) => { const off = d.dataset.cat !== btn.dataset.filter; d.classList.toggle("is-hidden", off); if (!off) d.style.setProperty("--k", k++); });
    if (animate && !reduced) { grid.classList.remove("is-switching"); void grid.offsetWidth; grid.classList.add("is-switching"); }
    onScroll();
    if (scroll) $("#proiecte").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && b.getAttribute("aria-selected") !== "true") selectTab(b.dataset.filter, false, true); });
  const fromHash = { "#dashboarduri": "dashboard", "#site-uri": "web", "#automatizari": "auto", "#ambalaje": "pack" }[location.hash];
  const placeLine = () => selectTab($('[aria-selected="true"]', tabs).dataset.filter);
  selectTab(fromHash || "web", !!fromHash);
  addEventListener("resize", placeLine);
  document.fonts && document.fonts.ready.then(placeLine);
})();
