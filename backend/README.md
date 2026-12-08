# Datos y persistencia

VoltiQuest no necesita un servidor de aplicación para funcionar. La capa de datos del cliente está separada en `frontend/js/almacen.js`, y utiliza `localStorage` del navegador para conservar el apodo y los resultados de niveles completados.

La clave `voltiquest_progreso_v1` guarda un objeto JSON con resultados por nivel. `database/progreso.esquema.json` documenta la forma de esos datos para una futura API o base persistente. El navegador no escribe en este archivo: una página estática no puede modificar archivos del repositorio por seguridad.

El contenido académico y los diagramas se sirven como JavaScript estático desde `frontend/data/contenido.js`, de modo que se puede ejecutar el proyecto sin dependencias, compilación ni conexión a un servicio backend.
