/* World Trades Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    hammer: h => `<path d="M80 128l46-46" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><path d="M108 40h44l12 16-12 16h-44z" fill="#cbd5e1"/><path d="M108 40h10v32h-10z" fill="#94a3b8"/>`,
    saw: h => `<path d="M48 70h112l10 30H58z" fill="#cbd5e1"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${58 + i * 8} 100l4 7 4-7" fill="#94a3b8"/>`).join("")}<rect x="150" y="58" width="34" height="44" rx="10" fill="#b45309"/><rect x="160" y="68" width="14" height="24" rx="6" fill="#14100b"/>`,
    wrench: h => `<path d="M64 120l52-52" stroke="#cbd5e1" stroke-width="14" stroke-linecap="round"/><path d="M118 40a24 24 0 1 0 22 34l-14-4-6-14z" fill="#cbd5e1"/><circle cx="64" cy="120" r="6" fill="#14100b"/>`,
    drill: h => `<rect x="60" y="54" width="80" height="34" rx="12" fill="hsl(${h} 70% 50%)"/><path d="M140 64h36v14h-36z" fill="#94a3b8"/><path d="M176 70h12" stroke="#cbd5e1" stroke-width="4"/><path d="M82 88l-8 40h28l4-40z" fill="#1f2937"/>`,
    digger: h => `<rect x="44" y="96" width="92" height="22" rx="11" fill="#1f2937"/><rect x="56" y="64" width="56" height="32" rx="4" fill="#facc15"/><rect x="62" y="70" width="20" height="16" fill="#bae6fd"/><path d="M112 72l40-26 22 34" stroke="#facc15" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M166 80l20 4-6 18-18-6z" fill="#a16207"/>`,
    brick: h => `${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${48 + c * 42 + (r % 2 ? 21 : 0)}" y="${36 + r * 22}" width="38" height="18" rx="2" fill="hsl(${12 + (r * 3 + c) % 5 * 4} 60% ${42 + (c % 2) * 6}%)"/>`).join("")).join("")}`,
    wood: h => `<rect x="44" y="54" width="132" height="44" rx="6" fill="hsl(${28 + h % 20} 55% 45%)"/>${[64, 74, 84].map(y => `<path d="M50 ${y}q40-8 80 0t44 0" stroke="hsl(${28 + h % 20} 50% 30%)" stroke-width="2" fill="none"/>`).join("")}<ellipse cx="176" cy="76" rx="10" ry="22" fill="hsl(${32 + h % 20} 60% 62%)"/><ellipse cx="176" cy="76" rx="5" ry="11" fill="none" stroke="hsl(${28 + h % 20} 50% 35%)" stroke-width="2"/>`,
    screw: h => `<path d="M96 36h28l-4 12h-20z" fill="#cbd5e1"/><path d="M102 48h16v62l-8 14-8-14z" fill="#94a3b8"/>${[56, 68, 80, 92, 104].map(y => `<path d="M100 ${y}l20 6" stroke="#64748b" stroke-width="3"/>`).join("")}<path d="M104 42h12" stroke="#475569" stroke-width="3"/>`,
    pipe: h => `<path d="M40 60h70a20 20 0 0 1 20 20v44" stroke="#94a3b8" stroke-width="18" fill="none"/><path d="M40 60h70a20 20 0 0 1 20 20v44" stroke="#cbd5e1" stroke-width="6" fill="none"/><rect x="118" y="34" width="24" height="16" rx="3" fill="#ef4444"/><path d="M130 50v10" stroke="#475569" stroke-width="5"/><path d="M130 128q-6 10 0 14q6-4 0-14" fill="#60a5fa"/>`,
    plug: h => `<rect x="76" y="56" width="68" height="50" rx="14" fill="#e5e7eb"/><path d="M96 56V34M124 56V34" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/><path d="M110 106v22q0 12 30 12h30" stroke="#1f2937" stroke-width="7" fill="none"/>`,
    roof: h => `<path d="M40 90L110 34l70 56" fill="none" stroke="hsl(${h} 55% 45%)" stroke-width="12" stroke-linejoin="round"/><rect x="60" y="88" width="100" height="40" fill="#e7d3b0"/><rect x="100" y="100" width="20" height="28" fill="#7c4a1e"/>`,
    joint: h => `<rect x="44" y="70" width="70" height="30" fill="#c08457"/><path d="M114 70h20l-6 10h-14zM114 90h14l6 10h-20z" fill="#c08457"/><rect x="128" y="50" width="46" height="70" fill="#a16207"/><path d="M128 70h-14l6 10h8zM128 90h-8l-6 10h14z" fill="#14100b" opacity=".35"/>`,
    flame: h => `<path d="M110 30q30 34 20 62q-6 18-20 22q-14-4-20-22q-10-28 20-62z" fill="#f97316"/><path d="M110 60q14 18 8 36q-4 8-8 10q-4-2-8-10q-6-18 8-36z" fill="#fde68a"/><rect x="62" y="116" width="96" height="10" rx="3" fill="#64748b"/>`,
    knot: h => `<path d="M40 100q30 0 50-30t40-20q20 10 0 30t-40 0q-10-14 20-24t50 24" stroke="hsl(${h} 50% 65%)" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    person: h => `<circle cx="110" cy="44" r="14" fill="#f1c9a5"/><path d="M92 36q18-16 36 0z" fill="#f59e0b"/><path d="M84 124q0-56 26-56t26 56z" fill="hsl(${h} 40% 45%)"/><path d="M138 84l24-24" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M154 52h14l4 6-4 6h-14z" fill="#cbd5e1"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "maker") return "person";
    if (k === "handtool") return /saw/.test(t) ? "saw" : /wrench|spanner|plier/.test(t) ? "wrench" : /screw|drill|bit/.test(t) ? "screw" : "hammer";
    if (k === "powertool") return /saw/.test(t) ? "saw" : "drill";
    if (k === "machine") return "digger";
    if (k === "material") return /wood|timber|plywood|board/.test(t) ? "wood" : "brick";
    if (k === "wood") return "wood";
    if (k === "fastener") return "screw";
    if (k === "plumbing") return "pipe";
    if (k === "electrical") return "plug";
    if (k === "roof") return "roof";
    if (k === "joint") return "joint";
    if (k === "metal") return "flame";
    if (k === "knot") return "knot";
    return /plumb|pipe/.test(t) ? "pipe" : /electr/.test(t) ? "plug" : /mason|brick|stone/.test(t) ? "brick" : /wood|carpent|join/.test(t) ? "wood" : /smith|metal|weld/.test(t) ? "flame" : "hammer";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f7efe4" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.TradesArt = { draw, E };
})();