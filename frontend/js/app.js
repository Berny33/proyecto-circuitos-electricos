/* ==========================================================
   app.js  ·  Control principal: rutas, clics y flujo del nivel
   Rutas (se leen del # de la URL):
     #inicio · #mapa · #progreso
     #nivel/N · #ejercicios/N · #resultados/N
   ========================================================== */

const PUNTOS_POR_EJERCICIO = { primero: 25, segundo: 15, fallo: 0 };
const FRASES_ACIERTO = ["¡Correcto!", "¡Excelente!", "¡Así se hace!", "¡Muy bien!", "¡Perfecto!"];

/* Estado de la aplicación */
const estado = {
  sesion: null,     // el nivel que se está resolviendo
  resultado: null,  // resultado del último nivel terminado
  modal: false,     // ¿se muestra el aviso de reinicio?
};

const $app = document.getElementById("app");

/* ---------- Utilidades ---------- */
function mezclar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function calcularEstrellas(puntos) {
  return puntos >= 90 ? 3 : puntos >= 60 ? 2 : puntos > 0 ? 1 : 0;
}

function irA(hash) {
  if (location.hash === hash) mostrar();
  else location.hash = hash;
}

/* ---------- Sesión de un nivel ---------- */
function crearSesion(idNivel) {
  return { nivel: Number(idNivel), indice: 0, resultados: [] , ...estadoEjercicioNuevo(Number(idNivel), 0) };
}

/* Datos que se reinician en cada ejercicio */
function estadoEjercicioNuevo(idNivel, indice) {
  const ej = EJERCICIOS[idNivel][indice];
  return {
    intento: 1, seleccion: null, texto: "", unidad: "",
    retro: null, aviso: "",
    orden: ej.tipo === "opcion" ? mezclar(ej.opciones.map((_, i) => i)) : [],
  };
}

function ejercicioActual() {
  return EJERCICIOS[estado.sesion.nivel][estado.sesion.indice];
}

/* ---------- Acciones del ejercicio ---------- */
function comprobar() {
  const s = estado.sesion;
  const ej = ejercicioActual();
  s.aviso = "";
  let respuesta;

  if (ej.tipo === "opcion") {
    if (s.seleccion === null) { s.aviso = "Elige una opción antes de comprobar."; return mostrar(); }
    respuesta = s.seleccion;
  } else {
    if (Number.isNaN(leerNumero(s.texto))) { s.aviso = "Escribe un número válido (por ejemplo 3.5)."; return mostrar(); }
    if (s.unidad === "") { s.aviso = "Elige la unidad de tu respuesta."; return mostrar(); }
    respuesta = { texto: s.texto, unidad: s.unidad };
  }

  const r = validarRespuesta(ej, respuesta);
  if (r.ok) {
    s.retro = { tipo: "ok", mensaje: FRASES_ACIERTO[Math.floor(Math.random() * FRASES_ACIERTO.length)] };
    s.resultados.push(s.intento === 1 ? "primero" : "segundo");
  } else if (s.intento === 1) {
    s.retro = { tipo: "mal1", unidad: r.motivo === "unidad" };
  } else {
    s.retro = { tipo: "mal2" };
    s.resultados.push("fallo");
  }
  mostrar();
}

function reintentar() {
  const s = estado.sesion;
  s.intento = 2;
  s.retro = null;
  s.seleccion = null;
  s.texto = "";
  s.unidad = "";
  mostrar();
}

function continuar() {
  const s = estado.sesion;
  if (s.indice < EJERCICIOS[s.nivel].length - 1) {
    s.indice += 1;
    Object.assign(s, estadoEjercicioNuevo(s.nivel, s.indice));
    mostrar();
    window.scrollTo(0, 0);
  } else {
    terminarNivel();
  }
}

function terminarNivel() {
  const s = estado.sesion;
  const puntos = s.resultados.reduce((suma, r) => suma + PUNTOS_POR_EJERCICIO[r], 0);
  const errores = s.resultados.filter((r) => r === "fallo").length;
  estado.resultado = {
    nivel: s.nivel,
    detalle: s.resultados,
    aciertos: s.resultados.length - errores,
    errores,
    puntos,
    estrellas: calcularEstrellas(puntos),
  };
  const guardado = Almacen.guardarNivel(s.nivel, {
    aciertos: estado.resultado.aciertos,
    errores,
    puntos,
    estrellas: estado.resultado.estrellas,
  });
  estado.resultado.errorPersistencia = !guardado;
  estado.sesion = null;
  irA("#resultados/" + s.nivel);
}

/* ---------- Pantalla actual según el # de la URL ---------- */
function mostrar() {
  const [ruta, parametro] = (location.hash.replace("#", "") || "inicio").split("/");
  const estudiante = Almacen.leerPerfil();
  if (!estudiante && ruta !== "acceso") {
    location.hash = "#acceso";
    return;
  }
  if (estudiante && ruta === "acceso") {
    location.hash = "#inicio";
    return;
  }
  let html;
  let navActiva = ruta;

  if (ruta === "acceso") html = vistaAcceso();
  else if (ruta === "mapa") html = vistaMapa();
  else if (ruta === "progreso") html = vistaProgreso();
  else if (ruta === "nivel" && buscarNivel(parametro)) { html = vistaIntro(parametro); navActiva = "mapa"; }
  else if (ruta === "ejercicios" && buscarNivel(parametro)) {
    if (!estado.sesion || estado.sesion.nivel !== Number(parametro)) estado.sesion = crearSesion(parametro);
    html = vistaEjercicio(estado.sesion);
    navActiva = "mapa";
  } else if (ruta === "resultados" && estado.resultado && estado.resultado.nivel === Number(parametro)) {
    html = vistaResultados(estado.resultado);
    navActiva = "mapa";
  } else { html = vistaInicio(); navActiva = "inicio"; }

  $app.innerHTML = html + (estado.modal ? modalReinicio() : "");
  document.body.classList.toggle("en-ejercicio", ruta === "ejercicios"); // oculta la barra inferior
  actualizarNavegacion(navActiva);
}

function actualizarNavegacion(activa) {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("activo", el.dataset.nav === activa);
    el.setAttribute("aria-current", el.dataset.nav === activa ? "page" : "false");
  });
  document.getElementById("puntos-total").textContent = resumenGlobal().puntos;
  document.getElementById("nombre-estudiante").textContent = Almacen.leerPerfil() || "Estudiante";
}

/* ---------- Clics (un solo "escuchador" para toda la página) ---------- */
document.addEventListener("click", (evento) => {
  const el = evento.target.closest("[data-accion]");
  if (!el) return;
  const accion = el.dataset.accion;

  // clic en el fondo oscuro del modal cierra; clic dentro del modal no
  if (accion === "cerrar-modal" && el.classList.contains("modal-fondo") && evento.target !== el) return;

  switch (accion) {
    case "ir":
      irA(el.dataset.hash);
      window.scrollTo(0, 0);
      break;
    case "comenzar":
      estado.sesion = crearSesion(el.dataset.id);
      irA("#ejercicios/" + el.dataset.id);
      window.scrollTo(0, 0);
      break;
    case "elegir":
      estado.sesion.seleccion = Number(el.dataset.i);
      estado.sesion.aviso = "";
      mostrar();
      break;
    case "comprobar":  comprobar();  break;
    case "reintentar": reintentar(); break;
    case "continuar":  continuar();  break;
    case "salir":
      if (confirm("¿Salir del nivel? Perderás el avance de este intento.")) {
        estado.sesion = null;
        irA("#mapa");
      }
      break;
    case "pedir-reinicio":    estado.modal = true;  mostrar(); break;
    case "cerrar-modal":      estado.modal = false; mostrar(); break;
    case "confirmar-reinicio":
      if (!Almacen.reiniciar()) {
        window.alert("No se pudo borrar el avance. Revisa los permisos de almacenamiento del navegador.");
        return;
      }
      estado.modal = false;
      estado.resultado = null;
      irA("#inicio");
      break;
  }
});

document.addEventListener("submit", (evento) => {
  if (evento.target.id !== "form-acceso") return;
  evento.preventDefault();
  const nombre = document.getElementById("nombre-acceso").value.trim();
  const aviso = document.getElementById("aviso-acceso");
  try {
    Almacen.guardarPerfil(nombre);
    irA("#inicio");
  } catch (error) {
    aviso.hidden = false;
    aviso.textContent = `No se pudo guardar el acceso local: ${error.message}`;
  }
});

/* Guardar lo que se escribe sin volver a dibujar (para no perder el cursor) */
document.addEventListener("input", (evento) => {
  if (!estado.sesion) return;
  if (evento.target.id === "entrada-num") estado.sesion.texto = evento.target.value;
  if (evento.target.id === "entrada-unidad") estado.sesion.unidad = evento.target.value;
});

/* Enter en el campo numérico = Comprobar */
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && evento.target.id === "entrada-num" && estado.sesion && !estado.sesion.retro) {
    comprobar();
  }
  if (evento.key === "Escape" && estado.modal) { estado.modal = false; mostrar(); }
});

window.addEventListener("hashchange", mostrar);
mostrar();
