/* ==========================================================
   diagramas.js  ·  Dibuja los circuitos como imágenes SVG
   Se usa así:   dibujarDiagrama({ tipo: "lazo", ... })
   Tipos: lazo · paralelo · divisorV · divisorI · nodo · nodal
   Todos se dibujan en un lienzo de 400 x 240.
   ========================================================== */

/* ---------- Símbolos básicos (dibujados centrados en 0,0) ---------- */
const SIMBOLOS = {
  // resistencia: zigzag
  res: `<rect x="-26" y="-12" width="52" height="24" class="cubre"/>
        <path class="trazo" d="M-26 0H-17L-12 -9L-4 9L4 -9L12 9L17 0H26"/>`,
  // batería: placa larga (+) y placa corta (−)
  bat: `<rect x="-26" y="-18" width="52" height="36" class="cubre"/>
        <path class="trazo" d="M-26 0H-4M4 0H26"/>
        <path class="trazo grueso" d="M-4 -16V16"/><path class="trazo grueso" d="M4 -9V9"/>`,
  // amperímetro: círculo con A
  amp: `<circle r="16" class="cubre trazo"/>`,
  // fuente de corriente: círculo con flecha
  fi:  `<circle r="18" class="cubre trazo"/>
        <path class="trazo" d="M0 10V-9M-6 -3L0 -10L6 -3"/>`,
};

/* Texto dentro del SVG (clase: etq = nombre, val = valor, incog = incógnita) */
function texto(x, y, contenido, ancla = "middle", clase = "etq") {
  return `<text x="${x}" y="${y}" text-anchor="${ancla}" class="${clase}">${contenido}</text>`;
}

/* Signo + / − que no se gira junto con la batería */
function signo(s, x, y, giro) {
  return `<text class="signo" text-anchor="middle" dominant-baseline="central"
            transform="translate(${x} ${y}) rotate(${-giro})">${s}</text>`;
}

/* Coloca un símbolo en (x, y) con un giro en grados */
function pieza(tipo, x, y, giro) {
  let dentro = SIMBOLOS[tipo];
  if (tipo === "bat") dentro += signo("+", -14, -10, giro) + signo("−", 14, -10, giro);
  if (tipo === "amp") dentro += signo("A", 0, 1, giro).replace('class="signo"', 'class="letra-amp"');
  return `<g transform="translate(${x} ${y}) rotate(${giro})">${dentro}</g>`;
}

const punto = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" class="nodo-punto"/>`;
const terminal = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" class="terminal"/>`;
const tierra = (x, y) =>
  `<path class="trazo" transform="translate(${x} ${y})" d="M-14 0H14M-9 6H9M-4 12H4"/>`;

/* Etiquetas de un elemento: hasta 3 líneas (n = nombre, v = valor, v2 = extra) */
function etiquetas(el, lado, x, y) {
  const lineas = [];
  const claseDe = (s) => (s.includes("?") ? "incog" : "val");
  if (el.etq) lineas.push([el.etq, claseDe(el.etq)]);
  else {
    if (el.n) lineas.push([el.n, "etq"]);
    if (el.v) lineas.push([el.v, claseDe(el.v)]);
  }
  if (el.v2) lineas.push([el.v2, claseDe(el.v2)]);

  const ancla = lado === "izq" ? "end" : lado === "der" ? "start" : "middle";
  const n = lineas.length;
  return lineas.map(([s, clase], i) => {
    let yy;
    if (lado === "arr") yy = y - 17 * (n - 1 - i);
    else if (lado === "aba") yy = y + 17 * i;
    else yy = y + 5 - 8.5 * (n - 1) + 17 * i;
    return texto(x, yy, s, ancla, clase);
  }).join("");
}

/* ---------- 1) LAZO: un rectángulo con elementos en sus 4 lados ---------- */
function dibujarLazo(d) {
  const X0 = 80, X1 = 320, Y0 = 60, Y1 = 180;
  let svg = `<path class="trazo" d="M${X0} ${Y0}H${X1}V${Y1}H${X0}Z"/>`;

  const lados = {
    arr: { pos: (f) => [X0 + (X1 - X0) * f, Y0], giro: 0,  eti: [0, -24] },
    aba: { pos: (f) => [X0 + (X1 - X0) * f, Y1], giro: 0,  eti: [0, 34] },
    izq: { pos: (f) => [X0, Y0 + (Y1 - Y0) * f], giro: 90, eti: [-26, 0] },
    der: { pos: (f) => [X1, Y0 + (Y1 - Y0) * f], giro: 90, eti: [26, 0] },
  };

  for (const nombre in lados) {
    const lista = d[nombre] || [];
    lista.forEach((el, i) => {
      const [x, y] = lados[nombre].pos((i + 1) / (lista.length + 1));
      const giro = lados[nombre].giro + (el.inv ? 180 : 0);
      svg += pieza(el.t, x, y, giro);
      svg += etiquetas(el, nombre, x + lados[nombre].eti[0], y + lados[nombre].eti[1]);
    });
  }
  return svg;
}

/* ---------- 2) PARALELO: fuente a la izquierda y ramas verticales ---------- */
function dibujarParalelo(d) {
  const n = d.ramas.length;
  const xs = n === 2 ? [190, 305] : [170, 245, 320];
  const xFin = xs[n - 1];
  let svg = `<path class="trazo" d="M80 60H${xFin}V180H80Z"/>`;

  svg += pieza("bat", 80, 120, 90);
  svg += etiquetas({ etq: d.fuente }, "izq", 54, 120);

  d.ramas.forEach((rama, i) => {
    const x = xs[i];
    svg += `<path class="trazo" d="M${x} 60V180"/>`;
    svg += pieza("res", x, 120, 90);
    svg += etiquetas(rama, "der", x + 26, 120);
    if (i < n - 1) svg += punto(x, 60) + punto(x, 180);
  });
  return svg;
}

/* ---------- 3) DIVISOR DE VOLTAJE: Vin - R1 - (Vout) - R2 - tierra ---------- */
function dibujarDivisorV(d) {
  const x = 170;
  let svg = `<path class="trazo" d="M${x} 24V205"/>`;
  svg += terminal(x, 24) + texto(x - 14, 28, d.vin, "end", "val");
  svg += pieza("res", x, 65, 90) + etiquetas(d.r1, "der", x + 26, 65);
  svg += punto(x, 110);
  svg += pieza("res", x, 157, 90) + etiquetas(d.r2, "der", x + 26, 157);
  svg += tierra(x, 205);
  // salida Vout
  svg += `<path class="trazo" d="M${x} 110H280"/>` + terminal(280, 110);
  svg += texto(294, 115, d.vout, "start", d.vout.includes("?") ? "incog" : "val");
  return svg;
}

/* ---------- 4) DIVISOR DE CORRIENTE: fuente de corriente y 2 ramas ---------- */
function dibujarDivisorI(d) {
  const xs = [200, 310];
  let svg = `<path class="trazo" d="M90 60H${xs[1]}V180H90Z"/>`;
  svg += pieza("fi", 90, 120, 0);
  const [nombreI, valorI] = d.itot.split(" = ");
  svg += etiquetas({ n: nombreI, v: "= " + valorI }, "izq", 90 - 28, 120);
  d.ramas.forEach((rama, i) => {
    const x = xs[i];
    svg += `<path class="trazo" d="M${x} 60V180"/>` + pieza("res", x, 120, 90);
    svg += etiquetas(rama, "der", x + 26, 120);
    if (i === 0) svg += punto(x, 60) + punto(x, 180);
  });
  return svg;
}

/* ---------- 5) NODO: un punto con corrientes que entran y salen ---------- */
function flechaEnLinea(x1, y1, x2, y2, t) {
  const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
  const angulo = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return `<path class="flecha" transform="translate(${x} ${y}) rotate(${angulo})" d="M6 0L-7 -6V6Z"/>`;
}

function dibujarNodo(d) {
  const cx = 200, cy = 120;
  const alturas = (n) => (n === 1 ? [120] : n === 2 ? [55, 185] : [50, 120, 190]);
  let svg = "";

  const ramas = (lista, xFin, entra) => {
    alturas(lista.length).forEach((y, i) => {
      const [ini, fin] = entra ? [[xFin, y], [cx, cy]] : [[cx, cy], [xFin, y]];
      svg += `<path class="trazo" d="M${ini[0]} ${ini[1]}L${fin[0]} ${fin[1]}"/>`;
      svg += flechaEnLinea(ini[0], ini[1], fin[0], fin[1], 0.52);
      const clase = lista[i].includes("?") ? "incog" : "val";
      const dy = y < cy ? -10 : y > cy ? 22 : 5;
      svg += texto(entra ? xFin - 8 : xFin + 8, y + dy, lista[i], entra ? "end" : "start", clase);
    });
  };
  ramas(d.entran, 90, true);
  ramas(d.salen, 310, false);
  svg += `<circle cx="${cx}" cy="${cy}" r="8" class="nodo-punto"/>`;
  return svg;
}

/* ---------- 6) NODAL: fuente - R1 - nodo A - R2 (y R3) - tierra ---------- */
function dibujarNodal(d) {
  const xA = 220;
  const xFin = d.r3 ? 320 : xA;
  let svg = `<path class="trazo" d="M70 60H${xFin}V180H70Z"/>`;
  if (d.r3) svg += `<path class="trazo" d="M${xA} 60V180"/>`;

  svg += pieza("bat", 70, 120, 90) + etiquetas({ etq: d.vs }, "izq", 44, 120);
  svg += pieza("res", 145, 60, 0) + etiquetas(d.r1, "arr", 145, 60 - 24);
  svg += pieza("res", xA, 120, 90) + etiquetas(d.r2, "der", xA + 26, 120);
  if (d.r3) svg += pieza("res", 320, 120, 90) + etiquetas(d.r3, "der", 346, 120);

  svg += punto(xA, 60) + texto(xA + 11, 50, "A", "start", "etq");
  svg += texto(xA, 30, d.va, "middle", d.va.includes("?") ? "incog" : "val");
  svg += tierra(145, 180);
  return svg;
}

/* ---------- Función principal ---------- */
function dibujarDiagrama(d) {
  if (!d) return "";
  if (d.svg) {
    const descripcion = String(d.descripcion || "Diagrama del circuito")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    const svg = d.ocultarDescripcion
      ? d.svg.replace("<svg ", `<svg role="img" aria-label="${descripcion}" `)
      : d.svg;
    return `<figure class="diagrama diagrama-original">
      ${svg}
      ${d.ocultarDescripcion ? "" : `<figcaption>${descripcion}</figcaption>`}
    </figure>`;
  }
  const dibujos = {
    lazo: dibujarLazo, paralelo: dibujarParalelo, divisorV: dibujarDivisorV,
    divisorI: dibujarDivisorI, nodo: dibujarNodo, nodal: dibujarNodal,
  };
  const dibujo = dibujos[d.tipo];
  if (!dibujo) throw new Error(`Tipo de diagrama desconocido: ${d.tipo}`);
  return `
  <figure class="diagrama">
    <svg viewBox="0 0 400 240" role="img" aria-label="Diagrama del circuito del ejercicio">
      ${dibujo(d)}
    </svg>
  </figure>`;
}
