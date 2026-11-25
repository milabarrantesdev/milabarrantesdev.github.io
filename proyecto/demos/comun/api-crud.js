/* Mila · API simulada de "CRUD Backend" (tarea1_crud_backend)
 * Mismas rutas, roles y respuestas que los controladores de Spring Boot:
 *  AuthController, ProductoController, CategoriaController, UsuarioController
 * Reglas de SecurityConfig:
 *  /api/auth/**            -> público
 *  GET productos/categorías -> cualquier usuario autenticado
 *  POST/PUT/DELETE         -> solo SUPER-ADMIN-ROLE
 *  /api/usuarios/**        -> solo SUPER-ADMIN-ROLE
 */
(function () {
  "use strict";
  const Sim = window.MilaSim;
  const ADMIN = "SUPER-ADMIN-ROLE";

  const estado = Sim.estado("mila-demo-crud", () => ({
    sigCategoria: 5,
    sigProducto: 9,
    sigUsuario: 3,
    categorias: [
      { id: 1, nombre: "Electrónica", descripcion: "Dispositivos y accesorios tecnológicos" },
      { id: 2, nombre: "Papelería", descripcion: "Útiles escolares y de oficina" },
      { id: 3, nombre: "Hogar", descripcion: "Artículos para la casa y la cocina" },
      { id: 4, nombre: "Deportes", descripcion: "Equipo para actividad física" }
    ],
    productos: [
      { id: 1, nombre: "Audífonos inalámbricos", descripcion: "Bluetooth 5.3 con cancelación de ruido", precio: 59.99, cantidadStock: 25, categoriaId: 1 },
      { id: 2, nombre: "Teclado mecánico", descripcion: "Switches rojos, distribución en español", precio: 74.5, cantidadStock: 12, categoriaId: 1 },
      { id: 3, nombre: "Mouse ergonómico", descripcion: "Vertical, recargable por USB-C", precio: 32, cantidadStock: 40, categoriaId: 1 },
      { id: 4, nombre: "Cuaderno universitario", descripcion: "100 hojas cuadriculadas", precio: 3.25, cantidadStock: 150, categoriaId: 2 },
      { id: 5, nombre: "Set de marcadores", descripcion: "12 colores, punta biselada", precio: 8.9, cantidadStock: 60, categoriaId: 2 },
      { id: 6, nombre: "Taza térmica", descripcion: "Acero inoxidable, 450 ml", precio: 14.75, cantidadStock: 33, categoriaId: 3 },
      { id: 7, nombre: "Lámpara de escritorio", descripcion: "LED con regulador de intensidad", precio: 27.4, cantidadStock: 18, categoriaId: 3 },
      { id: 8, nombre: "Botella deportiva", descripcion: "Libre de BPA, 1 litro", precio: 11.5, cantidadStock: 0, categoriaId: 4 }
    ],
    usuarios: [
      { id: 1, username: "admin", password: "admin1234", rol: ADMIN },
      { id: 2, username: "user", password: "user1234", rol: "USER" }
    ]
  }));
  const db = () => estado.datos;

  const categoria = (id) => db().categorias.find((c) => c.id === Number(id)) || null;
  // la entidad Producto tiene @ManyToOne(fetch = EAGER) -> la categoría viaja completa
  const conCategoria = (p) => ({
    id: p.id, nombre: p.nombre, descripcion: p.descripcion, precio: p.precio,
    cantidadStock: p.cantidadStock, categoria: p.categoriaId ? Sim.copia(categoria(p.categoriaId)) : null
  });

  // RuntimeException("... no encontrado") sin @ControllerAdvice -> 500 de Spring
  function error500(req, msg) {
    throw { status: 500, cuerpo: { timestamp: Sim.ahoraIso(), status: 500, error: "Internal Server Error", message: msg, path: req.ruta } };
  }
  // sin token: Spring Security responde 403 (no hay entry point configurado)
  const prohibido = (req) => ({ status: 403, cuerpo: { timestamp: Sim.ahoraIso(), status: 403, error: "Forbidden", path: req.ruta } });

  const autenticado = (req) => (req.usuario ? null : prohibido(req));
  const soloAdmin = (req) => (req.usuario && req.usuario.rol === ADMIN ? null : prohibido(req));

  function leerProducto(req) {
    const b = req.cuerpo || {};
    const catId = b.categoria && b.categoria.id ? Number(b.categoria.id) : null;
    return {
      nombre: b.nombre ?? null,
      descripcion: b.descripcion ?? null,
      precio: b.precio === undefined || b.precio === null ? null : Number(b.precio),
      cantidadStock: b.cantidadStock === undefined || b.cantidadStock === null ? null : Number(b.cantidadStock),
      categoriaId: catId && categoria(catId) ? catId : null
    };
  }

  const rutas = [
    /* ---------- AuthController ---------- */
    {
      verbo: "POST", ruta: "/api/auth/login", grupo: "Auth", seguro: "Público",
      resumen: "Inicia sesión y devuelve un JWT con el usuario (sub) y su rol",
      ejemplo: { username: "admin", password: "admin1234" },
      accion(req, api) {
        const b = req.cuerpo || {};
        const u = db().usuarios.find((x) => x.username === b.username && x.password === b.password);
        if (!u) return api.error(401, { timestamp: Sim.ahoraIso(), status: 401, error: "Unauthorized", message: "Bad credentials", path: req.ruta });
        return api.respuesta(200, { token: Sim.crearJwt({ sub: u.username, rol: u.rol }) });
      }
    },
    {
      verbo: "POST", ruta: "/api/auth/register", grupo: "Auth", seguro: "Público",
      resumen: "Registra un usuario nuevo con rol USER (contraseña cifrada con BCrypt)",
      ejemplo: { username: "camila", password: "clave1234" },
      accion(req, api) {
        const b = req.cuerpo || {};
        if (!b.username || !b.password) return api.error(400, { mensaje: "Usuario y contraseña son obligatorios" });
        if (db().usuarios.some((x) => x.username === b.username)) return api.error(400, { mensaje: "El nombre de usuario ya existe" });
        db().usuarios.push({ id: db().sigUsuario++, username: b.username, password: b.password, rol: "USER" });
        estado.guardar();
        return api.respuesta(200, { mensaje: "Usuario registrado correctamente" });
      }
    },

    /* ---------- ProductoController ---------- */
    {
      verbo: "GET", ruta: "/api/productos", grupo: "Productos", seguro: "Autenticado", seguridad: autenticado,
      resumen: "Lista todos los productos con su categoría",
      accion: (req, api) => api.respuesta(200, db().productos.map(conCategoria))
    },
    {
      verbo: "GET", ruta: "/api/productos/{id}", grupo: "Productos", seguro: "Autenticado", seguridad: autenticado,
      resumen: "Obtiene un producto por id", parametros: { id: 1 },
      accion(req, api) {
        const p = db().productos.find((x) => x.id === Number(req.params.id));
        if (!p) error500(req, "Producto no encontrado");
        return api.respuesta(200, conCategoria(p));
      }
    },
    {
      verbo: "POST", ruta: "/api/productos", grupo: "Productos", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Crea un producto",
      ejemplo: { nombre: "Mochila escolar", descripcion: "Impermeable, 25 litros", precio: 35.9, cantidadStock: 20, categoria: { id: 2 } },
      accion(req, api) {
        const p = Object.assign({ id: db().sigProducto++ }, leerProducto(req));
        db().productos.push(p);
        estado.guardar();
        return api.respuesta(200, conCategoria(p));
      }
    },
    {
      verbo: "PUT", ruta: "/api/productos/{id}", grupo: "Productos", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Actualiza nombre, descripción, precio, stock y categoría", parametros: { id: 1 },
      ejemplo: { nombre: "Audífonos inalámbricos", descripcion: "Bluetooth 5.3 con cancelación de ruido", precio: 54.99, cantidadStock: 30, categoria: { id: 1 } },
      accion(req, api) {
        const p = db().productos.find((x) => x.id === Number(req.params.id));
        if (!p) error500(req, "Producto no encontrado");
        Object.assign(p, leerProducto(req));
        estado.guardar();
        return api.respuesta(200, conCategoria(p));
      }
    },
    {
      verbo: "DELETE", ruta: "/api/productos/{id}", grupo: "Productos", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Elimina un producto", parametros: { id: 8 },
      accion(req, api) {
        db().productos = db().productos.filter((x) => x.id !== Number(req.params.id));
        estado.guardar();
        return api.respuesta(200, { mensaje: "Producto eliminado correctamente" });
      }
    },

    /* ---------- CategoriaController ---------- */
    {
      verbo: "GET", ruta: "/api/categorias", grupo: "Categorías", seguro: "Autenticado", seguridad: autenticado,
      resumen: "Lista todas las categorías",
      accion: (req, api) => api.respuesta(200, Sim.copia(db().categorias))
    },
    {
      verbo: "GET", ruta: "/api/categorias/{id}", grupo: "Categorías", seguro: "Autenticado", seguridad: autenticado,
      resumen: "Obtiene una categoría por id", parametros: { id: 1 },
      accion(req, api) {
        const c = categoria(req.params.id);
        if (!c) error500(req, "Categoría no encontrada");
        return api.respuesta(200, Sim.copia(c));
      }
    },
    {
      verbo: "POST", ruta: "/api/categorias", grupo: "Categorías", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Crea una categoría", ejemplo: { nombre: "Juguetes", descripcion: "Juegos didácticos y de mesa" },
      accion(req, api) {
        const b = req.cuerpo || {};
        const c = { id: db().sigCategoria++, nombre: b.nombre ?? null, descripcion: b.descripcion ?? null };
        db().categorias.push(c);
        estado.guardar();
        return api.respuesta(200, Sim.copia(c));
      }
    },
    {
      verbo: "PUT", ruta: "/api/categorias/{id}", grupo: "Categorías", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Actualiza una categoría", parametros: { id: 4 },
      ejemplo: { nombre: "Deportes y aire libre", descripcion: "Equipo para actividad física y camping" },
      accion(req, api) {
        const c = categoria(req.params.id);
        if (!c) error500(req, "Categoría no encontrada");
        const b = req.cuerpo || {};
        c.nombre = b.nombre ?? null;
        c.descripcion = b.descripcion ?? null;
        estado.guardar();
        return api.respuesta(200, Sim.copia(c));
      }
    },
    {
      verbo: "DELETE", ruta: "/api/categorias/{id}", grupo: "Categorías", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Elimina una categoría (falla si hay productos que la usan)", parametros: { id: 4 },
      accion(req, api) {
        const id = Number(req.params.id);
        if (db().productos.some((p) => p.categoriaId === id)) {
          // la llave foránea de productos.categoria_id lo impide en PostgreSQL
          error500(req, "could not execute statement; constraint [fk_productos_categoria]");
        }
        db().categorias = db().categorias.filter((c) => c.id !== id);
        estado.guardar();
        return api.respuesta(200, { mensaje: "Categoría eliminada correctamente" });
      }
    },

    /* ---------- UsuarioController ---------- */
    {
      verbo: "GET", ruta: "/api/usuarios", grupo: "Usuarios", seguro: "SUPER-ADMIN-ROLE", seguridad: soloAdmin,
      resumen: "Lista los usuarios (DTO sin contraseña)",
      accion: (req, api) => api.respuesta(200, db().usuarios.map((u) => ({ id: u.id, username: u.username, rol: u.rol })))
    }
  ];

  window.ApiCrud = Sim.crearApi({
    nombre: "CRUD Backend",
    prefijo: "/api/",
    coincide: (url) => /localhost:8080\/api\//.test(url) || /\/api\/(auth|productos|categorias|usuarios)/.test(url),
    rutas,
    autenticar(req) {
      if (!req.token) return null;
      const datos = Sim.leerJwt(req.token);
      return datos ? { username: datos.sub, rol: datos.rol } : null;
    },
    noEncontrada: (req) => ({ status: req.usuario ? 404 : 403, cuerpo: { timestamp: Sim.ahoraIso(), status: req.usuario ? 404 : 403, error: req.usuario ? "Not Found" : "Forbidden", path: req.ruta } })
  });
  window.ApiCrud.estado = estado;
  window.ApiCrud.cuentas = [
    { usuario: "admin", clave: "admin1234", rol: ADMIN },
    { usuario: "user", clave: "user1234", rol: "USER" }
  ];
})();
