# Demos en vivo del portafolio

Cada proyecto de la galería se puede usar dentro de su página de detalle.
GitHub Pages solo sirve archivos estáticos, así que el backend de cada
proyecto se **simula en el navegador** con las mismas rutas, reglas de
seguridad y forma de las respuestas que el código Spring Boot.

| Carpeta | Qué es |
|---|---|
| `focuskids-frontend/` | Build de producción de [focuskids-frontend](https://github.com/mila-proyectos/focuskids-frontend) (Angular 21) |
| `crud-frontend/` | Build de producción de [lab3_crud_frontend](https://github.com/mila-proyectos/lab3_crud_frontend) (Angular 17) |
| `explorador/` | Consola para probar los endpoints de [focuskids-backend](https://github.com/mila-proyectos/focuskids-backend) y [tarea1_crud_backend](https://github.com/mila-proyectos/tarea1_crud_backend) (`?api=focuskids` / `?api=crud`). Los endpoints y entidades de `datos-*.js` se generaron leyendo los controladores y las entidades JPA. |
| `comun/simulador.js` | Intercepta `XMLHttpRequest` y `fetch` y responde en el navegador |
| `comun/api-crud.js`, `comun/api-focuskids.js` | Rutas, roles y datos de ejemplo de cada backend |
| `comun/acceso-rapido.js` | `?entrar=padre|docente|admin` llena el login de FocusKids |

## Cambios hechos solo para compilar las demos
El código de los repos no se modificó. Para el build de la demo se usó:
- `withHashLocation()` en el router, para que funcione dentro de una subcarpeta.
- `ng build --base-href ./` y los scripts del simulador en `index.html`.
- FocusKids: rutas `/mascotas/` y `/data/` relativas, imágenes de mascotas
  comprimidas (39 MB → 3 MB) y `zone.js` para que la vista se actualice
  al llegar cada respuesta simulada.

Los datos que se crean o editan en una demo se guardan solo en la pestaña
(`sessionStorage`); el botón de la escoba los reinicia.

## Cuentas de prueba
- FocusKids: `padre@focuskids.com`, `docente@focuskids.com`, `admin@focuskids.com` — contraseña `demo1234`
- CRUD: `admin` / `admin1234`, `user` / `user1234`
