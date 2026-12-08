/* ==========================================================
   almacen.js  ·  Guarda y lee el progreso en el navegador
   Usa localStorage: el avance se conserva al volver a entrar
   desde el MISMO navegador (requisito 9 de la rúbrica).
   ========================================================== */

const CLAVE_PROGRESO = "voltiquest_progreso_v1";
const CLAVE_ESTUDIANTE = "voltiquest_estudiante_v1";

const Almacen = {
  /* Lee todo el progreso. Si no hay nada (o hay error) regresa vacío. */
  leer() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_PROGRESO));
      return datos && datos.niveles ? datos : { niveles: {} };
    } catch (error) {
      console.error("No se pudo leer el progreso guardado:", error);
      return { niveles: {} };
    }
  },

  leerPerfil() {
    try {
      return localStorage.getItem(CLAVE_ESTUDIANTE) || "";
    } catch (error) {
      console.error("No se pudo leer el nombre del estudiante:", error);
      return "";
    }
  },

  guardarPerfil(nombre) {
    const limpio = String(nombre).trim();
    if (limpio.length < 2) throw new Error("Escribe un nombre de al menos dos caracteres.");
    localStorage.setItem(CLAVE_ESTUDIANTE, limpio);
  },

  /* Guarda el resultado de un nivel. Conserva la MEJOR puntuación. */
  guardarNivel(idNivel, resultado) {
    const datos = this.leer();
    const anterior = datos.niveles[idNivel];
    if (!anterior || resultado.puntos >= anterior.puntos) {
      datos.niveles[idNivel] = { ...resultado, completado: true };
    } else {
      anterior.completado = true;
    }
    return this._escribir(datos);
  },

  /* Borra todo el progreso. */
  reiniciar() {
    try {
      localStorage.removeItem(CLAVE_PROGRESO);
      return true;
    } catch (error) {
      console.error("No se pudo borrar el progreso guardado:", error);
      return false;
    }
  },

  _escribir(datos) {
    try {
      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(datos));
      return true;
    } catch (error) {
      console.error("No se pudo guardar el progreso:", error);
      return false;
    }
  },
};

/* Resumen general que usan varias pantallas */
function resumenGlobal() {
  const datos = Almacen.leer().niveles;
  const completados = NIVELES.filter((n) => datos[n.id] && datos[n.id].completado).length;
  const puntos = NIVELES.reduce((suma, n) => suma + (datos[n.id] ? datos[n.id].puntos : 0), 0);
  const siguiente = NIVELES.find((n) => !(datos[n.id] && datos[n.id].completado)) || null;
  return {
    datos,
    completados,
    puntos,
    siguiente,
    porcentaje: Math.round((completados / NIVELES.length) * 100),
    haEmpezado: completados > 0,
  };
}
