const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const raiz = path.resolve(__dirname, "..");
const contexto = vm.createContext({ console });
const bancoOriginal = fs.readFileSync(path.join(raiz, "docs/VoltiQuest_Contenido_CD.md"), "utf8");

for (const archivo of ["frontend/data/contenido.js", "frontend/js/validacion.js", "frontend/js/diagramas.js"]) {
  vm.runInContext(fs.readFileSync(path.join(raiz, archivo), "utf8"), contexto, { filename: archivo });
}

const resultado = vm.runInContext(`(() => {
  const ejercicios = Object.values(EJERCICIOS).flat();
  const numericos = ejercicios.filter((ejercicio) => ejercicio.tipo === "numerico");
  const opcionMultiple = ejercicios.filter((ejercicio) => ejercicio.tipo === "opcion");
  const conversiones = { V: ["mV", 1000], A: ["mA", 1000], mA: ["A", 0.001],
    "Ω": ["kΩ", 0.001], J: ["mJ", 1000], W: ["mW", 1000] };

  for (const ejercicio of numericos) {
    if (!validarRespuesta(ejercicio, { texto: String(ejercicio.valor), unidad: ejercicio.unidad }).ok) {
      throw new Error("No pasó la respuesta del banco: " + ejercicio.id);
    }

    const [unidadAlterna, escala] = conversiones[ejercicio.unidad];
    if (unidadAlterna && !validarRespuesta(ejercicio, {
      texto: String(ejercicio.valor * escala), unidad: unidadAlterna,
    }).ok) {
      throw new Error("No pasó la conversión de unidades: " + ejercicio.id);
    }

    if (!validarRespuesta(ejercicio, {
      texto: String(ejercicio.valor + ejercicio.tolerancia), unidad: ejercicio.unidad,
    }).ok) {
      throw new Error("No pasó el límite de tolerancia: " + ejercicio.id);
    }

    if (validarRespuesta(ejercicio, {
      texto: String(ejercicio.valor + ejercicio.tolerancia * 1.1), unidad: ejercicio.unidad,
    }).ok) {
      throw new Error("Aceptó un valor fuera de tolerancia: " + ejercicio.id);
    }

    const unidadIncompatible = ejercicio.unidad === "V" ? "A" : "V";
    if (validarRespuesta(ejercicio, {
      texto: String(ejercicio.valor), unidad: unidadIncompatible,
    }).ok) {
      throw new Error("Aceptó una unidad incompatible: " + ejercicio.id);
    }
  }

  for (const ejercicio of opcionMultiple) {
    if (!validarRespuesta(ejercicio, ejercicio.correcta).ok) {
      throw new Error("No pasó la opción correcta: " + ejercicio.id);
    }
    if (validarRespuesta(ejercicio, (ejercicio.correcta + 1) % ejercicio.opciones.length).ok) {
      throw new Error("Aceptó una opción incorrecta: " + ejercicio.id);
    }
  }

  return {
    niveles: NIVELES.length,
    ejercicios: ejercicios.length,
    numericos: numericos.length,
    opcionMultiple: opcionMultiple.length,
    diagramasEjemplo: NIVELES.reduce((total, nivel) => total + nivel.ejemplo.diagramas.length, 0),
  };
})()`, contexto);

assert.deepEqual(JSON.parse(JSON.stringify(resultado)), {
  niveles: 6,
  ejercicios: 24,
  numericos: 12,
  opcionMultiple: 12,
  diagramasEjemplo: 7,
});

const ejerciciosNivelUno = vm.runInContext(`EJERCICIOS["1"].map(
  ({ id, tipo, respuestaTexto, valor, unidad }) => ({ id, tipo, respuestaTexto, valor, unidad })
)`, contexto);
assert.deepEqual(JSON.parse(JSON.stringify(ejerciciosNivelUno)), [
  { id: "1.1", tipo: "opcion", respuestaTexto: "B) V empuja las cargas (volts) · I es el flujo de cargas (amperes) · R se opone al flujo (ohms)", valor: null, unidad: null },
  { id: "1.2", tipo: "numerico", respuestaTexto: "4700 Ω", valor: 4700, unidad: "Ω" },
  { id: "1.3", tipo: "opcion", respuestaTexto: "B) Voltímetro en paralelo con R y amperímetro en serie con el circuito", valor: null, unidad: null },
  { id: "1.4", tipo: "numerico", respuestaTexto: "2880 Ω", valor: 2880, unidad: "Ω" },
]);

const diagramasNivelUno = vm.runInContext(`[
  ...EJERCICIOS["1"].map((ejercicio) => dibujarDiagrama(ejercicio.diagrama)),
  ...NIVELES[0].ejemplo.diagramas.map(dibujarDiagrama),
]`, contexto);
assert.ok(diagramasNivelUno.every((diagrama) => !diagrama.includes("<figcaption>")));
assert.ok(diagramasNivelUno.every((diagrama) => diagrama.includes('role="img" aria-label=')));

const formulaParalelo = vm.runInContext('NIVELES[2].formulas.find((formula) => formula.startsWith("Paralelo:"))', contexto);
assert.match(formulaParalelo, /frac-num">1<\/span>/);
assert.match(formulaParalelo, /1\/R₁ \+ 1\/R₂/);

const claveOriginal = bancoOriginal
  .split("## Clave de respuestas (para revisión rápida)")[1]
  .split(/\n\n---\n/)[0];
const respuestasOriginales = new Map(
  [...claveOriginal.matchAll(/^\|\s*(\d+\.\d+)\s*\|\s*(?:MC|Num)\s*\|\s*(.*?)\s*\|$/gm)]
    .map(([, id, respuesta]) => [id, respuesta.trim()]),
);
const respuestasIntegradas = vm.runInContext(`Object.values(EJERCICIOS).flat().map(
  (ejercicio) => [ejercicio.id, ejercicio.respuestaTexto]
)`, contexto);

assert.equal(respuestasOriginales.size, 24, "El banco fuente debe tener 24 respuestas clave.");
for (const [id, respuesta] of respuestasIntegradas) {
  assert.equal(respuestasOriginales.get(id), respuesta, `La respuesta integrada ${id} debe coincidir con la clave fuente.`);
}

const diagramasFaltantes = vm.runInContext(
  `Object.values(EJERCICIOS).flat().filter((ejercicio) => !ejercicio.diagrama).map((ejercicio) => ejercicio.id)`,
  contexto,
);
assert.deepEqual(JSON.parse(JSON.stringify(diagramasFaltantes)), [], "Cada ejercicio debe conservar su diagrama SVG.");

console.log("Validación correcta:", resultado);
