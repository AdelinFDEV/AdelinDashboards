/* Ambalaje · Adelin Solutions — exemple de ambalaje desenate în SVG, fără dependențe */
const Pack = (() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /* Produse de exemplu („Hambar” este o marcă inventată) */
  const PRODUCTS = [
    { id: "granola", name: "Granola cu miere și migdale", desc: "coaptă lent, cu miere de salcâm", color: "#d9912b", deep: "#6e3f0c", motif: ["#f6d9a0", "#b5651d", "#fff3d6", "#8a4a12"], seed: 7 },
    { id: "seminte", name: "Mix de semințe crocante", desc: "dovleac, floarea-soarelui, in", color: "#7fa650", deep: "#2f4a1c", motif: ["#dfeab8", "#4f6f2c", "#f3f6dc", "#a8c46b"], seed: 21 },
    { id: "fructe", name: "Granola cu fructe de pădure", desc: "zmeură, afine și coacăze", color: "#b5476f", deep: "#571a33", motif: ["#f3b6cb", "#7a1f45", "#ffe3ec", "#3f2a63"], seed: 45 },
  ];
  const mix = (hex, k, to) => "#" + [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (to - v) * k).toString(16).padStart(2, "0"); }).join("");

  // împarte denumirea pe două rânduri cât mai egale
  function splitName(name) {
    const w = name.trim().split(/\s+/); if (w.length === 1) return [w[0], ""];
    let best = 1, diff = Infinity;
    for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(" ").length - w.slice(i).join(" ").length); if (d < diff) { diff = d; best = i; } }
    return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
  }

  let uid = 0;
  const CREAM = "#f6f0e2", INK = "#2a2420";
  /* Grafica feței: aceeași pe pungă și pe cutie */
  function art(p, weight, id) {
    const [l1, l2] = splitName(p.name.toUpperCase());
    const fs = Math.max(11, Math.min(25, 372 / Math.max(l1.length, l2.length, 1)));
    const r = rng(p.seed); let bits = "";
    for (let i = 0; i < 44; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 58, x = (150 + Math.cos(a) * d).toFixed(1), y = (298 + Math.sin(a) * d).toFixed(1);
      bits += `<ellipse cx="${x}" cy="${y}" rx="${(5.4 + r() * 6.8).toFixed(1)}" ry="${(3 + r() * 3.5).toFixed(1)}" fill="${p.motif[Math.floor(r() * p.motif.length)]}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`;
    }
    return `
      <rect x="0" y="0" width="300" height="420" fill="${p.color}"/>
      <rect x="34" y="70" width="232" height="150" rx="14" fill="${CREAM}"/>
      <g font-family="'Space Grotesk', system-ui, sans-serif" text-anchor="middle" fill="${INK}">
        <circle cx="107" cy="92" r="5" fill="${p.color}"/>
        <text x="156" y="97" font-size="14.5" font-weight="700" letter-spacing="3.2">hambar</text>
        <rect x="126" y="108" width="48" height="1.4" fill="${INK}" opacity=".3"/>
        <text x="150" y="${l2 ? 146 : 160}" font-size="${fs.toFixed(1)}" font-weight="700" letter-spacing="-.2">${esc(l1)}</text>
        ${l2 ? `<text x="150" y="${(146 + fs * 1.08).toFixed(1)}" font-size="${fs.toFixed(1)}" font-weight="700" letter-spacing="-.2">${esc(l2)}</text>` : ""}
        <text x="150" y="207" font-size="9.4" font-family="Inter, sans-serif" font-weight="500" opacity=".7">${esc(p.desc)}</text>
      </g>
      <clipPath id="${id}w"><circle cx="150" cy="298" r="60"/></clipPath>
      <circle cx="150" cy="298" r="60" fill="${p.deep}"/>
      <g clip-path="url(#${id}w)">${bits}</g>
      <circle cx="150" cy="298" r="60" fill="none" stroke="${CREAM}" stroke-width="2" opacity=".55"/>
      <rect x="34" y="339" width="${weight.length * 8.6 + 30}" height="25" rx="12.5" fill="${p.deep}"/>
      <text x="46" y="356" font-size="12.5" font-weight="700" fill="${CREAM}" font-family="'Space Grotesk', system-ui, sans-serif"><tspan font-family="Arial, sans-serif" font-weight="400">℮</tspan> ${esc(weight)}</text>`;
  }
  const defs = (id) => `
    <linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".13" stop-color="#000" stop-opacity="0"/>
      <stop offset=".3" stop-color="#fff" stop-opacity=".34"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".7" stop-color="#fff" stop-opacity=".12"/><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".36"/>
    </linearGradient>
    <pattern id="${id}c" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="1.1" height="10" fill="#000" opacity=".2"/></pattern>`;

  /* Pungă, văzută din față */
  function bag(p, weight = "300 g") {
    const id = "pk" + ++uid, sil = "M24 20H276Q283 58 286 112V308Q283 362 276 400H24Q17 362 14 308V112Q17 58 24 20Z";
    return `<svg viewBox="0 0 300 420" role="img" aria-label="Exemplu de pungă: ${esc(p.name)}"><defs>${defs(id)}<clipPath id="${id}b"><path d="${sil}"/></clipPath></defs>
      <g clip-path="url(#${id}b)">${art(p, weight, id)}
        <rect x="0" y="20" width="300" height="24" fill="#000" opacity=".12"/><rect x="0" y="20" width="300" height="24" fill="url(#${id}c)"/>
        <rect x="0" y="376" width="300" height="24" fill="#000" opacity=".12"/><rect x="0" y="376" width="300" height="24" fill="url(#${id}c)"/>
        <rect x="0" y="0" width="300" height="420" fill="url(#${id}s)"/>
        <path d="M70 44Q62 210 72 376H86Q76 210 84 44Z" fill="#fff" opacity=".22"/>
      </g></svg>`;
  }
  /* Cutie, în trei sferturi */
  function box(p, weight = "500 g") {
    const id = "pk" + ++uid;
    return `<svg viewBox="0 0 300 420" role="img" aria-label="Exemplu de cutie: ${esc(p.name)}"><defs>${defs(id)}<clipPath id="${id}b"><rect x="0" y="33" width="300" height="387"/></clipPath></defs>
      <path d="M22 96L60 62H288L250 96Z" fill="${mix(p.color, 0.22, 255)}"/>
      <path d="M250 96L288 62V356L250 390Z" fill="${mix(p.color, 0.38, 0)}"/>
      <g transform="translate(22 71) scale(.76)"><g clip-path="url(#${id}b)">${art(p, weight, id)}</g>
        <rect x="0" y="33" width="300" height="387" fill="url(#${id}s)" opacity=".6"/></g>
      <path d="M22 96H250V390H22Z" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`;
  }

  return { PRODUCTS, bag, box };
})();
