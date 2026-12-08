/* ==========================================================
   mascota.js  ·  Chispa, la luciérnaga eléctrica (dibujo SVG)
   Estados: "feliz" | "triste" | "celebra" | "piensa" | "correcto" | "incorrecto"
   La cola es un foco: brilla cuando aciertas y se apaga si fallas.
   ========================================================== */

function chispa(estado = "feliz", ancho = 120) {
  const foco = {
    feliz:   { color: "#BFDBFE", brillo: 0.45, clase: "foco-brilla" },
    celebra: { color: "#22C55E", brillo: 0.9,  clase: "foco-brilla" },
    piensa:  { color: "#FDE68A", brillo: 0.4,  clase: "foco-brilla" },
    triste:  { color: "#A8A29E", brillo: 0.0,  clase: "" },
    correcto:{ color: "#22C55E", brillo: 0.9,  clase: "foco-brilla" },
    incorrecto: { color: "#DC2626", brillo: 0.85, clase: "foco-brilla" },
  }[estado];

  const bocas = {
    feliz:   '<path d="M53 59 Q60 66 67 59" class="chispa-trazo" fill="none"/>',
    celebra: '<path d="M52 57 Q60 71 68 57 Z" fill="#1E293B"/>',
    piensa:  '<path d="M55 61 H65" class="chispa-trazo" fill="none"/>',
    triste:  '<path d="M53 63 Q60 56 67 63" class="chispa-trazo" fill="none"/>',
    correcto: '<path d="M53 59 Q60 66 67 59" class="chispa-trazo" fill="none"/>',
    incorrecto: '<path d="M53 63 Q60 56 67 63" class="chispa-trazo" fill="none"/>',
  };

  const brazos = estado === "celebra"
    ? '<path d="M43 90 L28 70 M77 90 L92 70" class="chispa-brazo"/>'
    : '<path d="M43 94 L33 108 M77 94 L87 108" class="chispa-brazo"/>';

  const extras = {
    celebra: `<path d="M14 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z M104 20 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#FACC15"/>`,
    triste:  '<path d="M74 56 q-3 6 0 9 q3 -3 0 -9z" fill="#60A5FA"/>',
    incorrecto: '<path d="M74 56 q-3 6 0 9 q3 -3 0 -9z" fill="#DC2626"/>',
    piensa:  '<circle cx="100" cy="24" r="3" fill="#C4B5FD"/><circle cx="108" cy="14" r="5" fill="#C4B5FD"/>',
    correcto: "",
    feliz:   "",
  }[estado];

  return `
  <svg class="chispa chispa-${estado}" viewBox="0 0 120 150" width="${ancho}" height="${Math.round(ancho * 1.25)}"
       role="img" aria-label="Chispa, la luciérnaga eléctrica, ${estado}">
    <!-- alas -->
    <ellipse cx="28" cy="82" rx="16" ry="30" transform="rotate(-20 28 82)" fill="#BFDBFE" opacity=".75"/>
    <ellipse cx="92" cy="82" rx="16" ry="30" transform="rotate(20 92 82)" fill="#BFDBFE" opacity=".75"/>
    <!-- antenas -->
    <path d="M50 24 Q44 10 38 8 M70 24 Q76 10 82 8" class="chispa-trazo" fill="none"/>
    <circle cx="38" cy="8" r="3.5" fill="#7C3AED"/><circle cx="82" cy="8" r="3.5" fill="#7C3AED"/>
    <!-- foco (cola) -->
    <circle cx="60" cy="124" r="25" fill="${foco.color}" opacity="${foco.brillo}" class="${foco.clase}"/>
    <path d="M54 112 h12 v6 h-12z" fill="#94A3B8"/>
    <circle cx="60" cy="126" r="13" fill="${foco.color}" stroke="#CA8A04" stroke-width="2"/>
    <path d="M55 128 l3 -5 2 5 2 -5 3 5" stroke="#CA8A04" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- cuerpo -->
    <ellipse cx="60" cy="96" rx="19" ry="22" fill="#7C3AED"/>
    <path d="M44 92 Q60 98 76 92 M45 104 Q60 110 75 104" stroke="#A78BFA" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${brazos}
    <!-- cabeza -->
    <circle cx="60" cy="46" r="29" fill="#2563EB"/>
    <ellipse cx="60" cy="50" rx="22" ry="19" fill="#EFF6FF"/>
    <circle cx="50" cy="47" r="7.5" fill="#fff" stroke="#1E293B" stroke-width="2"/>
    <circle cx="70" cy="47" r="7.5" fill="#fff" stroke="#1E293B" stroke-width="2"/>
    <circle cx="51" cy="48" r="3.6" fill="#1E293B"/><circle cx="71" cy="48" r="3.6" fill="#1E293B"/>
    <circle cx="52.2" cy="46.6" r="1.2" fill="#fff"/><circle cx="72.2" cy="46.6" r="1.2" fill="#fff"/>
    <circle cx="42" cy="57" r="4" fill="#F9A8D4" opacity=".7"/><circle cx="78" cy="57" r="4" fill="#F9A8D4" opacity=".7"/>
    ${bocas[estado]}
    ${extras}
  </svg>`;
}
