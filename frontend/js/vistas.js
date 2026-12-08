/* ==========================================================
   vistas.js  ·  Cada función devuelve el HTML de una pantalla
   (no tocan el estado; solo "dibujan" lo que reciben)
   ========================================================== */

/* ---------- Piezas pequeñas reutilizables ---------- */
function estrellas(cantidad, total = 3) {
  let html = "";
  for (let i = 1; i <= total; i++) {
    html += `<span class="estrella ${i <= cantidad ? "llena" : ""}">★</span>`;
  }
  return `<span class="estrellas" aria-label="${cantidad} de ${total} estrellas">${html}</span>`;
}

function barraProgreso(porcentaje, clase = "") {
  return `<div class="progreso ${clase}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${porcentaje}">
            <div class="progreso-relleno" style="width:${porcentaje}%"></div></div>`;
}

function escaparHtml(texto) {
  return String(texto).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[caracter]);
}

function vistaAcceso() {
  return `
  <section class="contenedor acceso">
    <div class="tarjeta acceso-tarjeta">
      <div>
        <p class="insignia">⚡ Tu laboratorio de circuitos CD</p>
        <h1>Aprende circuitos <span class="resalte">jugando</span></h1>
        <p class="lead">Avanza a tu ritmo por seis niveles con explicaciones, diagramas y ejercicios paso a paso.</p>
        <form id="form-acceso" class="form-acceso">
          <label for="nombre-acceso">¿Cómo te llamas?</label>
          <input id="nombre-acceso" name="nombre" type="text" maxlength="32" minlength="2"
                 autocomplete="name" placeholder="Tu nombre o apodo" required>
          <p id="aviso-acceso" class="aviso" role="alert" hidden></p>
          <button class="btn btn-primario grande ancho-completo" type="submit">Entrar a VoltiQuest</button>
        </form>
        <p class="suave nota-acceso">Tu nombre y avance se guardan solo en este navegador. No se crea una cuenta ni se envían datos.</p>
      </div>
      <div class="acceso-mascota">${chispa("feliz", 190)}</div>
    </div>
  </section>`;
}

/* ====================== INICIO ====================== */
function vistaInicio() {
  const r = resumenGlobal();
  const sig = r.siguiente;
  const estudiante = escaparHtml(Almacen.leerPerfil() || "estudiante");

  const botonContinuar = r.haEmpezado && sig
    ? `<button class="btn btn-secundario" data-accion="ir" data-hash="#nivel/${sig.id}">Continuar donde me quedé · Nivel ${sig.id}</button>`
    : "";

  const tarjetasUnidad = UNIDADES.map((u) => {
    const hechos = u.niveles.filter((id) => r.datos[id] && r.datos[id].completado).length;
    const pct = Math.round((hechos / u.niveles.length) * 100);
    const primerPendiente = u.niveles.find((id) => !(r.datos[id] && r.datos[id].completado)) || u.niveles[0];
    const listo = hechos === u.niveles.length;
    return `
      <article class="tarjeta tarjeta-unidad ${listo ? "unidad-lista" : ""}">
        <p class="etiqueta">Unidad ${u.id}</p>
        <h3>${u.nombre}</h3>
        <p class="suave">${u.subtitulo}</p>
        <ul class="lista-niveles">
          ${u.niveles.map((id) => `<li>Nivel ${id}: ${buscarNivel(id).titulo}</li>`).join("")}
        </ul>
        <div class="fila-progreso"><span>${hechos} de ${u.niveles.length} niveles</span><strong>${pct}%</strong></div>
        ${barraProgreso(pct, listo ? "verde" : "")}
        <button class="btn ${listo ? "btn-secundario" : "btn-primario"} ancho-completo"
                data-accion="ir" data-hash="#nivel/${primerPendiente}">
          ${listo ? "Repasar unidad" : hechos ? "Continuar unidad" : "Empezar unidad"}
        </button>
      </article>`;
  }).join("");

  return `
  <section class="contenedor">
    <div class="hero">
      <div class="hero-texto">
        <p class="insignia">⚡ Circuitos de corriente directa · Hola, ${estudiante}</p>
        <h1>Aprende circuitos <span class="resalte">jugando</span></h1>
        <p class="lead">Practica voltaje, Ley de Ohm, serie y paralelo, divisores y las leyes de Kirchhoff con niveles cortos y ejercicios paso a paso.</p>
        <div class="fila-botones">
          <button class="btn btn-primario grande" data-accion="ir" data-hash="${r.haEmpezado && sig ? "#nivel/" + sig.id : "#nivel/1"}">
            ${r.haEmpezado ? "Seguir aprendiendo" : "Comenzar aventura"}
          </button>
          ${botonContinuar || `<button class="btn btn-secundario" data-accion="ir" data-hash="#mapa">Ver el mapa de niveles</button>`}
        </div>
      </div>
      <div class="hero-mascota">
        <div class="globo-hero">${r.haEmpezado
          ? "¡Qué bueno verte de nuevo! Sigamos encendiendo circuitos."
          : "¡Hola! Soy Chispa. Te acompaño en cada nivel."}</div>
        ${chispa("feliz", 190)}
      </div>
    </div>

    <div class="fila-resumen">
      <div class="tarjeta dato">
        <p class="etiqueta">Tu progreso</p>
        <p class="numero-grande">${r.completados} <small>de ${NIVELES.length} niveles</small></p>
        ${barraProgreso(r.porcentaje, "verde")}
      </div>
      <div class="tarjeta dato">
        <p class="etiqueta">Puntos acumulados</p>
        <p class="numero-grande morado">${r.puntos} <small>de ${NIVELES.length * 100}</small></p>
        <p class="suave">Cada nivel vale hasta 100 puntos.</p>
      </div>
      <div class="tarjeta dato">
        <p class="etiqueta">Siguiente nivel</p>
        <p class="dato-texto">${sig ? `Nivel ${sig.id}: ${sig.titulo}` : "¡Completaste todos los niveles!"}</p>
        ${sig ? `<button class="btn btn-primario ancho-completo" data-accion="ir" data-hash="#nivel/${sig.id}">Ir al nivel</button>` : ""}
      </div>
    </div>

    <h2 class="titulo-seccion">Las 3 unidades</h2>
    <div class="rejilla-3">${tarjetasUnidad}</div>

    <h2 class="titulo-seccion">¿Cómo funciona cada nivel?</h2>
    <div class="rejilla-3">
      <div class="tarjeta paso"><span class="paso-icono azul">1</span><h3>Aprende</h3><p>Lee una explicación breve, las fórmulas y mira un ejemplo resuelto.</p></div>
      <div class="tarjeta paso"><span class="paso-icono morado">2</span><h3>Practica</h3><p>Resuelve 4 ejercicios. Si fallas, Chispa te da una pista y un segundo intento.</p></div>
      <div class="tarjeta paso"><span class="paso-icono verde">3</span><h3>Gana estrellas</h3><p>Al terminar ves tus aciertos, errores y puntuación. Tu avance se guarda solo.</p></div>
    </div>
  </section>`;
}

/* ====================== MAPA DE NIVELES ====================== */
function vistaMapa() {
  const r = resumenGlobal();

  const unidades = UNIDADES.map((u) => {
    const nodos = u.niveles.map((id, pos) => {
      const n = buscarNivel(id);
      const guardado = r.datos[id];
      const hecho = guardado && guardado.completado;
      const esSiguiente = r.siguiente && r.siguiente.id === id;
      const estado = hecho ? "completado" : esSiguiente ? "actual" : "pendiente";
      const marca = hecho ? "✓" : id;
      return `
        <div class="nodo-fila ${pos % 2 ? "derecha" : "izquierda"}">
          <button class="nodo nodo-${estado}" data-accion="ir" data-hash="#nivel/${id}"
                  aria-label="Nivel ${id}: ${n.titulo}. ${hecho ? "Completado" : "Pendiente"}">${marca}</button>
          <div class="nodo-info">
            ${esSiguiente ? '<span class="insignia-actual">Te toca aquí</span>' : ""}
            <strong>Nivel ${id}</strong>
            <span>${n.titulo}</span>
            ${hecho
              ? `<span class="nodo-puntaje">${estrellas(guardado.estrellas)} ${guardado.puntos}/100</span>`
              : `<span class="suave">Pendiente</span>`}
          </div>
          ${esSiguiente ? `<div class="nodo-mascota">${chispa("feliz", 70)}</div>` : ""}
        </div>`;
    }).join("");

    const hechos = u.niveles.filter((id) => r.datos[id] && r.datos[id].completado).length;
    return `
      <section class="unidad-bloque">
        <header class="unidad-cabecera u${u.id}">
          <div><p class="etiqueta claro">Unidad ${u.id}</p><h2>${u.nombre}</h2></div>
          <span class="chip">${hechos}/${u.niveles.length} completados</span>
        </header>
        <div class="camino">${nodos}</div>
      </section>`;
  }).join("");

  return `
  <section class="contenedor">
    <div class="tarjeta barra-mapa">
      <div class="barra-mapa-info">
        <p class="etiqueta">Ruta de aprendizaje</p>
        <p><strong>${r.completados} de ${NIVELES.length}</strong> niveles completados · ${r.porcentaje}%</p>
        ${barraProgreso(r.porcentaje, "verde")}
      </div>
      <button class="btn btn-fantasma" data-accion="pedir-reinicio">Reiniciar progreso</button>
    </div>
    <p class="suave centrado">Puedes entrar a cualquier nivel en el orden que quieras.</p>
    ${unidades}
  </section>`;
}

/* ====================== ANTES DE EMPEZAR (explicación) ====================== */
function vistaIntro(id) {
  const n = buscarNivel(id);
  const ej = n.ejemplo;
  return `
  <section class="contenedor angosto">
    <button class="enlace-volver" data-accion="ir" data-hash="#mapa">← Volver al mapa</button>
    <p class="etiqueta">Unidad ${n.unidad} · Nivel ${n.id}</p>
    <h1>${n.titulo}</h1>

    <div class="tarjeta">
      <h2>📘 ¿De qué trata?</h2>
      <p>${n.explicacion}</p>
    </div>

    <div class="tarjeta tarjeta-formulas">
      <h2>🧮 Fórmulas que necesitas</h2>
      <div class="lista-formulas">
        ${n.formulas.map((formula) => `
          <div class="formula">
            <p class="formula-texto">${formula}</p>
          </div>`).join("")}
      </div>
    </div>

    <div class="tarjeta">
      <h2>✏️ Ejemplo resuelto</h2>
      <p class="enunciado-ejemplo">${ej.enunciado}</p>
      ${ej.diagramas.map(dibujarDiagrama).join("")}
      <ol class="pasos">${ej.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>
      ${ej.resultado ? `<p class="resultado-ejemplo">Resultado: <strong>${ej.resultado}</strong></p>` : ""}
    </div>

    <button class="btn btn-exito grande ancho-completo" data-accion="comenzar" data-id="${n.id}">¡Comenzar ejercicios!</button>
  </section>`;
}

/* ====================== EJERCICIO ====================== */
function vistaEjercicio(s) {
  const nivel = buscarNivel(s.nivel);
  const ej = EJERCICIOS[s.nivel][s.indice];
  const total = EJERCICIOS[s.nivel].length;
  const bloqueado = s.retro && (s.retro.tipo === "ok" || s.retro.tipo === "mal1" || s.retro.tipo === "mal2");
  const porcentaje = Math.round((s.indice / total) * 100);

  /* --- zona de respuesta según el tipo --- */
  let respuesta = "";
  if (ej.tipo === "opcion") {
    respuesta = `<div class="opciones" role="radiogroup" aria-label="Opciones de respuesta">` +
      s.orden.map((indiceOriginal, posicion) => {
        let clase = "";
        if (s.seleccion === indiceOriginal) clase = "seleccionada";
        if (s.retro && s.seleccion === indiceOriginal && s.retro.tipo !== "ok") clase = "incorrecta";
        if (s.retro && (s.retro.tipo === "ok" || s.retro.tipo === "mal2") && indiceOriginal === ej.correcta) clase = "correcta";
        return `<button class="opcion ${clase}" role="radio" aria-checked="${s.seleccion === indiceOriginal}"
                  data-accion="elegir" data-i="${indiceOriginal}" ${bloqueado ? "disabled" : ""}>
                  <span class="letra">${"ABCD"[posicion]}</span>
                  <span class="opcion-texto">${ej.opciones[indiceOriginal]}</span>
                </button>`;
      }).join("") + `</div>`;
  } else {
    const claseCampo = s.retro ? (s.retro.tipo === "ok" ? "ok" : "mal") : "";
    const unidades = Object.keys(UNIDADES_VALIDAS);
    respuesta = `
      <div class="campo-numerico ${claseCampo}">
        <input id="entrada-num" type="text" inputmode="decimal" autocomplete="off"
               placeholder="Tu respuesta" value="${s.texto}" aria-label="Valor numérico" ${bloqueado ? "disabled" : ""}>
        <select id="entrada-unidad" aria-label="Unidad" ${bloqueado ? "disabled" : ""}>
          <option value="" ${s.unidad === "" ? "selected" : ""} disabled>Unidad</option>
          ${unidades.map((u) => `<option value="${u}" ${s.unidad === u ? "selected" : ""}>${u}</option>`).join("")}
        </select>
      </div>
      <p class="ayuda-campo">Escribe el número y elige la unidad. Puedes usar punto o coma decimal.</p>`;
  }

  const aviso = s.aviso ? `<p class="aviso" role="alert">${s.aviso}</p>` : "";
  const esUltimo = s.indice === total - 1;
  const boton = bloqueado ? "" :
    `<button class="btn btn-primario grande" data-accion="comprobar">Comprobar</button>`;

  return `
  <section class="contenedor ejercicio">
    <div class="ej-barra">
      <button class="btn-icono" data-accion="salir" aria-label="Salir del nivel">✕</button>
      ${barraProgreso(porcentaje, "verde")}
      <span class="ej-contador">${s.indice + 1} / ${total}</span>
    </div>

    <div class="ej-cuerpo ${ej.diagrama ? "con-diagrama" : ""}">
      ${ej.diagrama ? `<div class="tarjeta ej-diagrama"><p class="etiqueta">Nivel ${nivel.id} · ${nivel.titulo}</p>${dibujarDiagrama(ej.diagrama)}</div>` : ""}
      <div class="tarjeta ej-pregunta">
        <p class="etiqueta">${ej.tipo === "opcion" ? "Opción múltiple" : "Respuesta numérica"}</p>
        <h1 class="enunciado">${ej.enunciado}</h1>
        ${respuesta}
        ${aviso}
        <details class="formulas-ref">
          <summary>Ver fórmulas del nivel</summary>
          ${nivel.formulas.map((formula) => `<p><span class="formula-texto chico">${formula}</span></p>`).join("")}
        </details>
      </div>
    </div>

    <div class="ej-pie">${boton}</div>
    ${hojaRetro(s, ej, esUltimo)}
  </section>`;
}

/* Panel inferior con la retroalimentación (correcto / pista / procedimiento) */
function hojaRetro(s, ej, esUltimo) {
  if (!s.retro) return "";
  const siguiente = esUltimo ? "Ver resultados" : "Continuar";
  const detalle = `<details class="ver-procedimiento" open><summary>Ver el procedimiento</summary>
        <ol>${ej.pasos.map((p) => `<li>${p}</li>`).join("")}</ol></details>`;

  if (s.retro.tipo === "ok") {
    return `<div class="hoja hoja-ok" role="status">
      <div class="hoja-mascota">${chispa("correcto", 68)}</div>
      <div class="hoja-contenido">
        <h2>${s.retro.mensaje}</h2>
        <p>${s.intento === 2 ? "Lo lograste en tu segundo intento. ¡Sigue así!" : "¡Respuesta correcta a la primera!"}</p>
        ${detalle}
      </div>
      <button class="btn btn-exito grande" data-accion="continuar">${siguiente}</button>
    </div>`;
  }

  if (s.retro.tipo === "mal1") {
    return `<div class="hoja hoja-mal" role="status">
      <div class="hoja-mascota">${chispa("incorrecto", 68)}</div>
      <div class="hoja-contenido">
        <h2>Casi, ¡inténtalo de nuevo!</h2>
        ${s.retro.unidad ? `<p><strong>Revisa las unidades:</strong> el resultado de este ejercicio se expresa en otra magnitud.</p>` : ""}
        <p class="pista">💡 <strong>Pista:</strong> ${ej.pista}</p>
      </div>
      <button class="btn btn-peligro grande" data-accion="reintentar">Intentar de nuevo</button>
    </div>`;
  }

  return `<div class="hoja hoja-mal" role="status">
      <div class="hoja-mascota">${chispa("incorrecto", 68)}</div>
      <div class="hoja-contenido">
        <h2>Esta vez no salió</h2>
        <p>La respuesta correcta es <strong>${textoRespuestaCorrecta(ej)}</strong>. Así se resuelve:</p>
        <ol class="pasos">${ej.pasos.map((p) => `<li>${p}</li>`).join("")}</ol>
      </div>
      <button class="btn btn-peligro grande" data-accion="continuar">${siguiente}</button>
    </div>`;
}

/* ====================== RESULTADOS DEL NIVEL ====================== */
function vistaResultados(r) {
  const nivel = buscarNivel(r.nivel);
  const global = resumenGlobal();
  const hayCierre = global.completados === NIVELES.length;
  const siguiente = buscarNivel(r.nivel + 1);

  const mensaje = r.puntos >= 90 ? "¡Impecable! Dominas este tema."
    : r.puntos >= 60 ? "¡Muy bien! Ya casi lo dominas."
    : r.puntos > 0 ? "Buen intento. Repásalo y mejora tu puntaje."
    : "Repasa la explicación y vuelve a intentarlo, ¡tú puedes!";

  const confeti = Array.from({ length: 26 }, (_, i) => {
    const colores = ["#2563EB", "#7C3AED", "#22C55E", "#FACC15"];
    return `<i class="confeti" style="left:${(i * 37) % 100}%;background:${colores[i % 4]};animation-delay:${(i % 9) * 0.18}s"></i>`;
  }).join("");

  const detalle = r.detalle.map((d, i) => {
    const info = d === "primero" ? ["✓", "ok", "Correcto al primer intento"]
      : d === "segundo" ? ["✓", "ok", "Correcto en el segundo intento"]
      : ["✕", "mal", "Incorrecto"];
    return `<li class="${info[1]}"><span class="marca">${info[0]}</span> Ejercicio ${i + 1}: ${info[2]}</li>`;
  }).join("");

  return `
  <section class="contenedor angosto resultados">
    ${r.puntos >= 60 ? `<div class="confeti-caja" aria-hidden="true">${confeti}</div>` : ""}
    ${r.errorPersistencia ? '<p class="aviso" role="alert">No se pudo guardar este resultado en el navegador. Revisa los permisos de almacenamiento; el resultado seguirá visible mientras esta página permanezca abierta.</p>' : ""}
    <div class="centrado">
      ${chispa(r.puntos >= 60 ? "celebra" : "feliz", 150)}
      <p class="etiqueta">Nivel ${nivel.id} terminado</p>
      <h1>${nivel.titulo}</h1>
      <div class="estrellas-grandes">${estrellas(r.estrellas)}</div>
      <p class="lead">${mensaje}</p>
    </div>

    <div class="rejilla-3 estadisticas">
      <div class="tarjeta dato dato-verde"><p class="etiqueta">Aciertos</p><p class="numero-grande verde">${r.aciertos}<small>/${r.detalle.length}</small></p></div>
      <div class="tarjeta dato dato-rojo"><p class="etiqueta">Errores</p><p class="numero-grande rojo">${r.errores}<small>/${r.detalle.length}</small></p></div>
      <div class="tarjeta dato"><p class="etiqueta">Puntuación</p><p class="numero-grande morado">${r.puntos}<small>/100</small></p></div>
    </div>

    <div class="tarjeta">
      <h2>Resumen de tus ejercicios</h2>
      <ul class="detalle-ejercicios">${detalle}</ul>
    </div>

    ${hayCierre ? `<div class="tarjeta banner-final">
        ${chispa("celebra", 90)}
        <div><h2>🏆 ¡Completaste las 3 unidades!</h2>
        <p>Terminaste los 6 niveles con ${global.puntos} de ${NIVELES.length * 100} puntos. ¡Eres un experto en circuitos de corriente directa!</p></div>
      </div>` : ""}

    <div class="fila-botones centrada">
      ${siguiente ? `<button class="btn btn-exito grande" data-accion="ir" data-hash="#nivel/${siguiente.id}">Siguiente nivel</button>` : ""}
      <button class="btn btn-secundario" data-accion="ir" data-hash="#nivel/${nivel.id}">Repetir nivel</button>
      <button class="btn btn-secundario" data-accion="ir" data-hash="#mapa">Volver al mapa</button>
    </div>
  </section>`;
}

/* ====================== PROGRESO ====================== */
function vistaProgreso() {
  const r = resumenGlobal();
  const filas = NIVELES.map((n) => {
    const g = r.datos[n.id];
    const hecho = g && g.completado;
    return `<tr>
      <td><strong>Nivel ${n.id}</strong><br><span class="suave">${n.titulo}</span></td>
      <td><span class="chip ${hecho ? "chip-verde" : "chip-gris"}">${hecho ? "Completado" : "Pendiente"}</span></td>
      <td>${hecho ? g.aciertos : "–"}</td>
      <td>${hecho ? g.errores : "–"}</td>
      <td>${hecho ? g.puntos + "/100" : "–"}</td>
      <td>${hecho ? estrellas(g.estrellas) : "–"}</td>
      <td><button class="btn btn-chico btn-secundario" data-accion="ir" data-hash="#nivel/${n.id}">${hecho ? "Repetir" : "Empezar"}</button></td>
    </tr>`;
  }).join("");

  return `
  <section class="contenedor">
    <h1>Mi progreso</h1>
    <div class="fila-resumen">
      <div class="tarjeta dato"><p class="etiqueta">Niveles completados</p>
        <p class="numero-grande">${r.completados} <small>de ${NIVELES.length}</small></p>${barraProgreso(r.porcentaje, "verde")}</div>
      <div class="tarjeta dato"><p class="etiqueta">Puntos totales</p>
        <p class="numero-grande morado">${r.puntos} <small>de ${NIVELES.length * 100}</small></p></div>
      <div class="tarjeta dato"><p class="etiqueta">Pendientes</p>
        <p class="numero-grande">${NIVELES.length - r.completados}</p>
        <p class="suave">${r.siguiente ? "Sigue con el nivel " + r.siguiente.id : "¡No te falta ninguno!"}</p></div>
    </div>

    <div class="tarjeta tabla-caja">
      <table class="tabla">
        <thead><tr><th>Nivel</th><th>Estado</th><th>Aciertos</th><th>Errores</th><th>Puntos</th><th>Estrellas</th><th></th></tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>
    <div class="centrado"><button class="btn btn-peligro-suave" data-accion="pedir-reinicio">Reiniciar progreso</button></div>
  </section>`;
}

/* ====================== MODAL DE REINICIO ====================== */
function modalReinicio() {
  return `<div class="modal-fondo" data-accion="cerrar-modal">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="titulo-modal">
      ${chispa("triste", 80)}
      <h2 id="titulo-modal">¿Reiniciar todo tu progreso?</h2>
      <p>Se borrarán tus puntos, estrellas y niveles completados. Esta acción no se puede deshacer.</p>
      <div class="fila-botones centrada">
        <button class="btn btn-secundario" data-accion="cerrar-modal">Cancelar</button>
        <button class="btn btn-peligro" data-accion="confirmar-reinicio">Sí, reiniciar</button>
      </div>
    </div>
  </div>`;
}
