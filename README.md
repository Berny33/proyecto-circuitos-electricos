# VoltiQuest

VoltiQuest es una plataforma educativa en español para aprender circuitos eléctricos de corriente directa. Presenta seis niveles en tres unidades, ejemplos resueltos con diagramas SVG, 24 ejercicios interactivos y seguimiento del avance, con una interfaz adaptable a computadora y teléfono.

## Cómo ejecutar

No requiere instalar paquetes ni compilar el proyecto.

### En tu computadora

1. Abre una terminal en la carpeta raíz del proyecto (donde está este `README.md`).
2. Inicia un servidor local:

   ```powershell
   python -m http.server 8000
   ```

3. Abre <http://localhost:8000>. El `index.html` de la raíz te llevará a la aplicación.
4. Para detener el servidor, presiona `Ctrl+C` en la terminal.

También puedes usar la extensión Live Server de VS Code: haz clic derecho sobre el `index.html` de la raíz y selecciona **Open with Live Server**. Si prefieres, puedes abrir `frontend/index.html` directamente con Live Server.

### En GitHub Pages

En el repositorio, ve a **Settings → Pages**, elige **Deploy from a branch**, selecciona la rama publicada (por ejemplo, `main`) y la carpeta `/(root)`. Cuando termine la publicación, abre la URL que aparece en esa página; el `index.html` raíz redirige a `frontend/`.

Al entrar por primera vez, escribe un nombre o apodo. Es un perfil local de demostración, no una cuenta ni un sistema de autenticación. El nombre y el avance se guardan en el almacenamiento del mismo navegador; no se envían a ningún servidor.

Para comprobar la estructura del banco y la validación numérica desde la raíz del proyecto:

```powershell
node tests\validacion.test.js
```

## Estructura del proyecto

```text
VoltiQuest/
├── README.md
├── index.html
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── data/
│   │   └── contenido.js
│   └── js/
│       ├── app.js
│       ├── almacen.js
│       ├── diagramas.js
│       ├── mascota.js
│       ├── validacion.js
│       └── vistas.js
├── backend/
│   ├── README.md
│   └── database/
│       └── progreso.esquema.json
├── docs/
│   ├── VoltiQuest_Contenido_CD.md
│   └── voltiquest_design_system.md
└── tests/
    └── validacion.test.js
```

### Organización y persistencia

- `frontend/data/contenido.js` contiene las tres unidades, seis lecciones, ejemplos resueltos, diagramas SVG y banco de ejercicios.
- `frontend/js/` separa la navegación, las vistas, los diagramas, la mascota, la validación y el almacenamiento.
- `frontend/css/styles.css` define la interfaz adaptable, siguiendo la paleta azul, violeta, verde y roja de los diseños de Stitch.
- `backend/` documenta el contrato de datos y el esquema JSON de referencia. Para mantener el proyecto sencillo y ejecutable como página estática, no necesita un servidor de aplicación ni una base de datos remota.
- `frontend/js/almacen.js` persiste los resultados y el perfil en `localStorage` (`voltiquest_progreso_v1` y `voltiquest_estudiante_v1`). `backend/database/progreso.esquema.json` describe la estructura del progreso; no es un archivo que el navegador modifique.
- `docs/VoltiQuest_Contenido_CD.md` conserva el banco original proporcionado. El contenido de la aplicación reproduce sus respuestas, tolerancias, pistas, procedimientos y SVG.

## Flujo y puntuación

Cada nivel muestra la explicación, fórmulas y ejemplo resuelto antes de comenzar cuatro ejercicios. Una respuesta incorrecta muestra la pista y habilita un segundo intento; si vuelve a fallar, se presenta la respuesta y el procedimiento completo. El estudiante puede abrir el procedimiento también después de acertar.

- Acierto al primer intento: **25 puntos**.
- Acierto al segundo intento: **15 puntos**.
- Sin resolver después de dos intentos: **0 puntos**.
- Máximo: **100 puntos por nivel**.
- La validación numérica convierte unidades compatibles y aplica la tolerancia absoluta indicada en el banco para cada pregunta.
- Se conserva la mejor puntuación de cada nivel. Reiniciar el avance borra los resultados, pero no el nombre local.

## Checklist de la rúbrica (33 puntos)

- [x] **1. Producto final (2 pts):** página funcional en navegador, implementada con HTML, CSS y JavaScript vanilla.
- [x] **2. Acceso del estudiante (3 pts):** perfil local de nombre/apodo, tres unidades y seis niveles con los temas solicitados.
- [x] **3. Contenido de cada nivel (3 pts):** explicación, fórmulas y ejemplo resuelto con diagrama antes de los ejercicios.
- [x] **4. Cantidad de ejercicios (4 pts):** cuatro por nivel, 24 en total, con respuestas del banco verificado.
- [x] **5. Tipos de ejercicios (3 pts):** 12 de opción múltiple y 12 numéricos; diagramas SVG donde corresponde.
- [x] **6. Validación de respuestas (3 pts):** comprobación de unidades compatibles y tolerancias particulares de redondeo.
- [x] **7. Retroalimentación (3 pts):** acierto/error, pista y reintento; respuesta y procedimiento al terminar.
- [x] **8. Resultados por nivel (3 pts):** aciertos, errores, puntos, estrellas y resumen de cada ejercicio.
- [x] **9. Progreso y navegación (3 pts):** selección libre de unidades y niveles, estados completado/pendiente y consulta del progreso.
- [x] **10. Progreso y navegación (3 pts):** el avance terminado persiste al volver a entrar desde el mismo navegador.
- [x] **11. Presentación y funcionamiento (3 pts):** navegación clara, tipografía legible y diseño adaptable a escritorio y móvil.

## Contenido académico

1. **Fundamentos:** voltaje, corriente y resistencia; Ley de Ohm y potencia.
2. **Circuitos básicos:** serie y paralelo; divisores de voltaje y corriente.
3. **Análisis de circuitos:** leyes de Kirchhoff; introducción a nodos y mallas.

Consulta [`docs/VoltiQuest_Contenido_CD.md`](docs/VoltiQuest_Contenido_CD.md) para el banco íntegro y [`backend/README.md`](backend/README.md) para la persistencia local.

## Integrantes del equipo

- José Gibrán Alonso Bocanegra — ID: 552651
- Luis Bernardo Arenas Ramírez — ID: 557308
- Valeria Martín de Santos — ID: 343508
- Jessica Vanessa Martínez de la Rosa — ID: 550222
- Danna Sofía Morales Esparza — ID: 550210
