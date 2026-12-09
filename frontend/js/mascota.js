/* ==========================================================
   mascota.js  ·  Chispa, la luciérnaga (dibujo SVG hecho a mano)
   Estados: "feliz" | "triste" | "celebra" | "piensa" | "correcto" | "incorrecto"
   Uso: chispa("feliz", 190)  →  devuelve el HTML del SVG (ancho en px).
   La cola parpadea en amarillo, verde al acertar y rojo al fallar.
   ========================================================== */

let _chispaContador = 0; // cada dibujo usa ids únicos para sus degradados

function chispa(estado = "feliz", ancho = 120) {
  const e = ["feliz", "triste", "celebra", "piensa", "correcto", "incorrecto"].includes(estado) ? estado : "feliz";
  const id = "chispa" + (++_chispaContador);
  const T = "#2D2A5E"; // trazo azul marino

  /* ---------- helpers ---------- */
  const espejo = (x) => 1024 - x;
  const estrella = (cx, cy, r, color) =>
    `<path d="M${cx} ${cy - r} Q${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy} Q${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r} Q${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy} Q${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r}Z" fill="${color}" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`;

  /* ---------- estado de la cola (luz) ---------- */
  const luz = {
    feliz:      { brillo: 0.95, color: "#FFE45C", abdomen: ["#FFF27A", "#FDE24A", "#F3C934"], linea: "#E8B520", apagada: false },
    celebra:    { brillo: 1,    color: "#FFE45C", abdomen: ["#FFF27A", "#FDE24A", "#F3C934"], linea: "#E8B520", apagada: false },
    correcto:   { brillo: 1,    color: "#54F06C", abdomen: ["#D4FF9C", "#70E37A", "#2CBF5B"], linea: "#168A43", apagada: false },
    piensa:     { brillo: 0.7,  color: "#FFE45C", abdomen: ["#FFF27A", "#FDE24A", "#F3C934"], linea: "#E8B520", apagada: false },
    incorrecto: { brillo: 1,    color: "#FF5147", abdomen: ["#FFD0B8", "#FF7668", "#E74343"], linea: "#B92F35", apagada: false },
    triste:     { brillo: 0,    color: "#FFE45C", abdomen: ["#EFE8BF", "#E2D79B", "#CFC27F"], linea: "#BDB07A", apagada: true  },
  }[e];

  /* ---------- brazos según el estado ---------- */
  const brazos = {
    feliz:      { d: "M402 562 Q362 548 336 506", h: [332, 497] },
    piensa:     { d: "M402 562 Q362 548 336 506", h: [332, 497] },
    correcto:   { d: "M402 560 Q354 526 328 462", h: [324, 452] },
    celebra:    { d: "M404 556 Q346 514 316 432", h: [312, 420] },
    incorrecto: { d: "M402 566 Q362 590 342 628", h: [338, 638] },
    triste:     { d: "M402 566 Q362 590 342 628", h: [338, 638] },
  }[e];

  const manoAbajo = (e === "incorrecto" || e === "triste"); // brazos caídos: dedos hacia abajo
  const mano = (hx, hy) => {
    const s = manoAbajo ? -1 : 1;
    return `<circle cx="${hx}" cy="${hy}" r="17"/><circle cx="${hx - 9}" cy="${hy - 13 * s}" r="8.5"/><circle cx="${hx + 10}" cy="${hy - 15 * s}" r="8.5"/>`;
  };

  const brazoIzq = () => {
    const [hx, hy] = brazos.h;
    return `
      <path d="${brazos.d}" fill="none" stroke="${T}" stroke-width="40" stroke-linecap="round"/>
      <g fill="${T}" stroke="${T}" stroke-width="14" stroke-linejoin="round">${mano(hx, hy)}</g>
      <path d="${brazos.d}" fill="none" stroke="#A98BF0" stroke-width="27" stroke-linecap="round"/>
      <g fill="#A98BF0">${mano(hx, hy)}</g>`;
  };
  const brazoDer = `<g transform="translate(1024 0) scale(-1 1)">${brazoIzq()}</g>`;

  /* ---------- alas (se espejan para el lado derecho) ---------- */
  const ala = `
      <ellipse cx="314" cy="614" rx="66" ry="44" transform="rotate(-30 314 614)" fill="url(#${id}ala)" stroke="#86A6D2" stroke-width="6"/>
      <ellipse cx="300" cy="618" rx="34" ry="14" transform="rotate(-30 300 618)" fill="#fff" opacity=".45"/>
      <ellipse cx="282" cy="480" rx="112" ry="70" transform="rotate(35 282 480)" fill="url(#${id}ala)" stroke="#86A6D2" stroke-width="6"/>
      <ellipse cx="262" cy="452" rx="74" ry="26" transform="rotate(35 262 452)" fill="#fff" opacity=".5"/>`;

  /* ---------- cara según el estado ---------- */
  const ojoAbierto = (cx, cy, dx = 0, dy = 0) => `
      <circle cx="${cx}" cy="${cy}" r="35" fill="#fff" stroke="${T}" stroke-width="7"/>
      <circle cx="${cx + 1.5 + dx}" cy="${cy + 1.5 + dy}" r="30" fill="#2F2B5A"/>
      <circle cx="${cx - 8 + dx}" cy="${cy - 11 + dy}" r="11" fill="#fff"/>
      <circle cx="${cx + 13 + dx}" cy="${cy + 15 + dy}" r="5.5" fill="#fff" opacity=".9"/>`;

  const ojoFeliz = (cx, cy) =>
    `<path d="M${cx - 33} ${cy + 8} Q${cx} ${cy - 38} ${cx + 33} ${cy + 8}" fill="none" stroke="${T}" stroke-width="9" stroke-linecap="round"/>`;

  const cejas = {
    incorrecto: `<path d="M396 364 Q428 350 460 344" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/>
                 <path d="M628 364 Q596 350 564 344" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/>`,
    triste:     `<path d="M394 368 Q428 352 462 340" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/>
                 <path d="M630 368 Q596 352 562 340" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/>`,
  }[e] || "";

  const ojos = e === "correcto"
    ? ojoFeliz(435, 400) + ojoFeliz(589, 400)
    : e === "piensa"
      ? ojoAbierto(435, 397, 7, -9) + ojoAbierto(589, 397, 7, -9)
      : ojoAbierto(435, 397) + ojoAbierto(589, 397);

  const boca = {
    feliz:      `<path d="M485 433 Q512 455 539 433" fill="none" stroke="${T}" stroke-width="6.5" stroke-linecap="round"/>`,
    piensa:     `<path d="M497 442 H527" fill="none" stroke="${T}" stroke-width="6.5" stroke-linecap="round"/>`,
    incorrecto: `<path d="M489 446 Q500 434 512 444 Q524 454 535 442" fill="none" stroke="${T}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    triste:     `<path d="M487 449 Q512 425 537 449" fill="none" stroke="${T}" stroke-width="6.5" stroke-linecap="round"/>`,
    correcto:   `<path d="M476 424 Q512 482 548 424 Q512 436 476 424 Z" fill="${T}" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
                 <path d="M495 450 Q512 440 529 450 Q512 464 495 450Z" fill="#F58AAE"/>`,
    celebra:    `<path d="M476 424 Q512 484 548 424 Q512 436 476 424 Z" fill="${T}" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
                 <path d="M495 451 Q512 440 529 451 Q512 466 495 451Z" fill="#F58AAE"/>`,
  }[e];

  const extras = {
    celebra:    estrella(200, 250, 30, "#FDE047") + estrella(840, 232, 24, "#FDE047") + estrella(250, 770, 20, "#C4B5FD") + estrella(800, 780, 26, "#86EFAC")
                + `<circle cx="168" cy="360" r="9" fill="#F9A8D4" stroke="${T}" stroke-width="4"/><circle cx="866" cy="372" r="9" fill="#93C5FD" stroke="${T}" stroke-width="4"/>`,
    correcto:   estrella(238, 262, 26, "#FDE047") + estrella(802, 250, 20, "#FDE047") + estrella(860, 330, 12, "#fff"),
    incorrecto: `<path d="M690 330 Q674 366 690 384 Q706 366 690 330Z" fill="#93C5FD" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>`,
    triste:     `<path d="M404 450 Q388 484 404 504 Q422 484 404 450Z" fill="#93C5FD" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>`,
    piensa:     `<circle cx="712" cy="262" r="12" fill="#fff" stroke="${T}" stroke-width="5"/><circle cx="752" cy="218" r="18" fill="#fff" stroke="${T}" stroke-width="5"/>`,
    feliz:      "",
  }[e];

  /* ---------- dibujo completo ---------- */
  const animar = (e === "feliz" || e === "celebra" || e === "correcto");
  return `
  <svg class="chispa chispa-${e}" viewBox="150 130 724 760" width="${ancho}" height="${Math.round(ancho * 760 / 724)}"
       role="img" aria-label="Chispa, la luciérnaga, ${e}">
    <defs>
      <linearGradient id="${id}cab" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="#A9CEF9"/><stop offset="1" stop-color="#84ACEF"/></linearGradient>
      <linearGradient id="${id}cue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A38AEE"/><stop offset="0.55" stop-color="#B892F6"/><stop offset="1" stop-color="#A56FEA"/></linearGradient>
      <radialGradient id="${id}abd" cx="0.5" cy="0.72" r="0.7"><stop offset="0" stop-color="${luz.abdomen[0]}"/><stop offset="0.55" stop-color="${luz.abdomen[1]}"/><stop offset="1" stop-color="${luz.abdomen[2]}"/></radialGradient>
      <radialGradient id="${id}glo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${luz.color}" stop-opacity="0.75"/><stop offset="0.55" stop-color="${luz.color}" stop-opacity="0.28"/><stop offset="1" stop-color="${luz.color}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}ala" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4F0FD"/><stop offset="1" stop-color="#C6DCF5"/></linearGradient>
      <clipPath id="${id}cAbd"><path d="M368 672 C360 770 420 856 512 856 C604 856 664 770 660 672 Z"/></clipPath>
      <clipPath id="${id}cCue"><path d="M438 512 C402 552 367 612 367 676 Q512 758 661 676 C661 612 622 552 586 512 Z"/></clipPath>
      <g id="${id}pie"><ellipse cx="426" cy="700" rx="22" ry="30" transform="rotate(-8 426 700)"/><circle cx="406" cy="684" r="11"/></g>
    </defs>

    <!-- brillo de la cola -->
    ${luz.brillo > 0 ? `<circle class="chispa-brillo${luz.apagada ? "" : " anim"}" cx="512" cy="770" r="205" fill="url(#${id}glo)" opacity="${luz.brillo}"/>` : ""}

    <!-- alas -->
    <g class="chispa-ala chispa-ala-i${animar ? " anim" : ""}">${ala}</g>
    <g class="chispa-ala chispa-ala-d${animar ? " anim" : ""}"><g transform="translate(1024 0) scale(-1 1)">${ala}</g></g>

    <!-- cola (abdomen) -->
    <g class="chispa-cola${luz.apagada ? "" : " anim"}">
    <path d="M368 672 C360 770 420 856 512 856 C604 856 664 770 660 672 Z" fill="url(#${id}abd)"/>
    <g clip-path="url(#${id}cAbd)" fill="none" stroke="${luz.linea}" stroke-width="5" stroke-linecap="round" opacity=".6">
      <path d="M372 748 Q512 780 652 748"/><path d="M384 800 Q512 832 640 800"/><path d="M420 836 Q512 858 604 836"/>
    </g>
    <ellipse cx="428" cy="768" rx="11" ry="30" transform="rotate(14 428 768)" fill="#fff" opacity=".6"/>
    <circle cx="452" cy="820" r="9" fill="#fff" opacity=".55"/>
    <path d="M368 672 C360 770 420 856 512 856 C604 856 664 770 660 672" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/>
    </g>

    <!-- brazos (detrás del cuerpo) -->
    ${brazoIzq()}
    ${brazoDer}

    <!-- cuerpo (tórax) -->
    <path d="M438 512 C402 552 367 612 367 676 Q512 758 661 676 C661 612 622 552 586 512 Q512 536 438 512 Z" fill="url(#${id}cue)" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>
    <g clip-path="url(#${id}cCue)" fill="none" stroke="#8461DA" stroke-width="4.5" stroke-linecap="round" opacity=".5">
      <path d="M380 566 Q512 590 644 566"/><path d="M369 618 Q512 644 656 618"/>
    </g>
    <ellipse cx="421" cy="590" rx="11" ry="34" transform="rotate(14 421 590)" fill="#fff" opacity=".5"/>
    <circle cx="401" cy="640" r="9" fill="#fff" opacity=".5"/>

    <!-- patitas -->
    <use href="#${id}pie" fill="${T}" stroke="${T}" stroke-width="14" stroke-linejoin="round"/>
    <use href="#${id}pie" fill="#A98BF0"/>
    <g transform="translate(1024 0) scale(-1 1)">
      <use href="#${id}pie" fill="${T}" stroke="${T}" stroke-width="14" stroke-linejoin="round"/>
      <use href="#${id}pie" fill="#A98BF0"/>
    </g>

    <!-- antenas -->
    <path d="M462 304 C462 260 440 224 402 206" fill="none" stroke="${T}" stroke-width="17" stroke-linecap="round"/>
    <path d="M462 304 C462 260 440 224 402 206" fill="none" stroke="#7B4FDC" stroke-width="7" stroke-linecap="round"/>
    <path d="M562 304 C562 260 584 224 622 206" fill="none" stroke="${T}" stroke-width="17" stroke-linecap="round"/>
    <path d="M562 304 C562 260 584 224 622 206" fill="none" stroke="#7B4FDC" stroke-width="7" stroke-linecap="round"/>
    <circle cx="378" cy="194" r="27" fill="#A988F2" stroke="${T}" stroke-width="7"/>
    <circle cx="646" cy="194" r="27" fill="#A988F2" stroke="${T}" stroke-width="7"/>
    <circle cx="368" cy="183" r="7.5" fill="#fff" opacity=".85"/><circle cx="636" cy="183" r="7.5" fill="#fff" opacity=".85"/>

    <!-- cabeza -->
    <ellipse cx="512" cy="395" rx="160" ry="134" fill="url(#${id}cab)" stroke="${T}" stroke-width="7"/>
    <ellipse cx="430" cy="322" rx="22" ry="9" transform="rotate(-38 430 322)" fill="#fff" opacity=".65"/>
    <circle cx="398" cy="352" r="6" fill="#fff" opacity=".6"/>

    <!-- cara -->
    <ellipse cx="410" cy="447" rx="23" ry="15" fill="#F6A0C6" opacity=".85"/>
    <ellipse cx="614" cy="447" rx="23" ry="15" fill="#F6A0C6" opacity=".85"/>
    ${ojos}
    ${cejas}
    ${boca}
    ${extras}
  </svg>`;
}