/* Valida respuestas numéricas con las unidades y tolerancias del banco. */
const UNIDADES_VALIDAS = {
  V: { magnitud: "voltaje", factor: 1 },
  mV: { magnitud: "voltaje", factor: 1e-3 },
  kV: { magnitud: "voltaje", factor: 1e3 },
  A: { magnitud: "corriente", factor: 1 },
  mA: { magnitud: "corriente", factor: 1e-3 },
  "µA": { magnitud: "corriente", factor: 1e-6 },
  "Ω": { magnitud: "resistencia", factor: 1 },
  "kΩ": { magnitud: "resistencia", factor: 1e3 },
  "MΩ": { magnitud: "resistencia", factor: 1e6 },
  W: { magnitud: "potencia", factor: 1 },
  mW: { magnitud: "potencia", factor: 1e-3 },
  kW: { magnitud: "potencia", factor: 1e3 },
  C: { magnitud: "carga", factor: 1 },
  mC: { magnitud: "carga", factor: 1e-3 },
  J: { magnitud: "energia", factor: 1 },
  mJ: { magnitud: "energia", factor: 1e-3 },
  kJ: { magnitud: "energia", factor: 1e3 },
};

function leerNumero(texto) {
  const limpio = String(texto).trim().replace(",", ".");
  if (!limpio) return NaN;
  const numero = Number(limpio);
  return Number.isFinite(numero) ? numero : NaN;
}

function textoRespuestaCorrecta(ej) {
  return ej.tipo === "opcion"
    ? ej.opciones[ej.correcta]
    : ej.respuestaTexto || `${ej.valor} ${ej.unidad}`;
}

function validarRespuesta(ej, respuesta) {
  if (ej.tipo === "opcion") {
    return { ok: respuesta === ej.correcta, motivo: "valor" };
  }

  const numero = leerNumero(respuesta.texto);
  const unidadElegida = UNIDADES_VALIDAS[respuesta.unidad];
  const unidadCorrecta = UNIDADES_VALIDAS[ej.unidad];
  if (!Number.isFinite(numero)) return { ok: false, motivo: "valor" };
  if (!unidadElegida || !unidadCorrecta || unidadElegida.magnitud !== unidadCorrecta.magnitud) {
    return { ok: false, motivo: "unidad" };
  }

  const recibido = numero * unidadElegida.factor;
  const esperado = ej.valor * unidadCorrecta.factor;
  const tolerancia = ej.tolerancia * unidadCorrecta.factor;
  const margenFlotante = Number.EPSILON * Math.max(1, Math.abs(recibido), Math.abs(esperado)) * 8;
  return {
    ok: Math.abs(recibido - esperado) <= tolerancia + margenFlotante,
    motivo: "valor",
  };
}
