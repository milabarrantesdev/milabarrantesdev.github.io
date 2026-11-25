/* Mila · API simulada de FocusKids (focuskids-backend)
 * Responde las rutas principales del backend Spring Boot con datos de
 * ejemplo coherentes: 4 roles, 12 juegos cognitivos, perfiles de niños,
 * sesiones de un mes, métricas, notificaciones, progreso y administración.
 * Las sesiones que se juegan en la demo se guardan y aparecen después en
 * los dashboards de padre/docente.
 */
(function () {
  "use strict";
  const Sim = window.MilaSim;
  const CLAVE_DEMO = "demo1234";

  /* ---------- datos base (iguales al DataSeeder del backend) ---------- */
  const JUEGOS = [
    ["Espejo Mental", "ATENCION", "Imita la secuencia de movimientos que aparece en pantalla para entrenar la memoria de trabajo y coordinación visoespacial."],
    ["Foco Extremo", "ATENCION", "Presiona el botón solo cuando aparece el estímulo objetivo e ignora los distractores para entrenar la inhibición de respuesta."],
    ["Cascada Numérica", "CALCULO", "Captura los números que caen y resuelve las operaciones antes de que lleguen al suelo para entrenar el cálculo mental."],
    ["Laberinto Cognitivo", "MEMORIA", "Navega el laberinto recordando el camino recorrido para entrenar la memoria espacial y planificación."],
    ["Palabras Ocultas", "LENGUAJE", "Encuentra las palabras escondidas en la grilla de letras para entrenar la atención selectiva y el vocabulario."],
    ["Ritmo y Patrón", "MEMORIA", "Repite la secuencia de sonidos y colores en el orden correcto para entrenar la memoria auditiva y de trabajo."],
    ["Piezas en Tiempo", "PERCEPCION", "Completa el rompecabezas antes de que se acabe el tiempo para entrenar la percepción visual y la velocidad de procesamiento."],
    ["Reacción Controlada", "ATENCION", "Presiona al ver el estímulo objetivo pero espera al ver el inhibidor para entrenar el control de impulsos."],
    ["Mapa Aventura", "GEOGRAFIA", "Explora el mapa interactivo respondiendo preguntas geográficas para entrenar la memoria a largo plazo."],
    ["Lab de Ciencias", "LOGICA", "Combina ingredientes para completar el experimento y descubrir la reacción correcta para entrenar el pensamiento lógico."],
    ["Maratón Mental", "CALCULO", "Resuelve operaciones matemáticas en cadena contra el tiempo para entrenar la velocidad de cálculo y resistencia cognitiva."],
    ["Historia Viva", "LECTURA", "Lee la historia y responde preguntas de comprensión inferencial con apoyo de audio para desarrollar la memoria episódica."]
  ].map((j, i) => ({ id: i + 1, nombre: j[0], tipo: j[1], descripcion: j[2], activo: true }));

  const NIVELES = ["FACIL", "MEDIO", "DIFICIL"];
  const PARAMS = {
    FACIL: { velocidad: 1, distractores: 1, tiempo: 60, umbralMin: 0, umbralMax: 0.5 },
    MEDIO: { velocidad: 2, distractores: 3, tiempo: 45, umbralMin: 0.51, umbralMax: 0.75 },
    DIFICIL: { velocidad: 3, distractores: 5, tiempo: 30, umbralMin: 0.76, umbralMax: 1 }
  };
  const nivelId = (juegoId, nivel) => (juegoId - 1) * 3 + NIVELES.indexOf(nivel) + 1;
  const nivelDe = (id) => {
    const juegoId = Math.floor((id - 1) / 3) + 1;
    const nivel = NIVELES[(id - 1) % 3];
    const p = PARAMS[nivel];
    return {
      id, nivel, juego: juego(juegoId),
      parametrosJson: JSON.stringify({ velocidad: p.velocidad, distractores: p.distractores, tiempo: p.tiempo }),
      umbralMin: p.umbralMin, umbralMax: p.umbralMax
    };
  };
  const juego = (id) => JUEGOS.find((j) => j.id === Number(id)) || JUEGOS[0];

  // generador pseudoaleatorio con semilla: los datos son siempre los mismos
  function rng(semilla) {
    return function () {
      semilla |= 0; semilla = (semilla + 0x6d2b79f5) | 0;
      let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function crearDatos() {
    const r = rng(2507);
    const usuarios = [
      { id: 1, nombre: "Laura Méndez", email: "padre@focuskids.com", rol: "PADRE", activo: true, fechaCreacion: Sim.haceDias(62) },
      { id: 2, nombre: "Andrés Solís", email: "docente@focuskids.com", rol: "DOCENTE", activo: true, fechaCreacion: Sim.haceDias(58) },
      { id: 3, nombre: "Admin FocusKids", email: "admin@focuskids.com", rol: "ADMINISTRADOR", activo: true, fechaCreacion: Sim.haceDias(90) },
      { id: 4, nombre: "Carlos Rojas", email: "carlos.rojas@correo.com", rol: "PADRE", activo: true, fechaCreacion: Sim.haceDias(40) },
      { id: 5, nombre: "María Vargas", email: "maria.vargas@correo.com", rol: "PADRE", activo: false, fechaCreacion: Sim.haceDias(33) },
      { id: 6, nombre: "Lucía Herrera", email: "lucia.herrera@escuela.cr", rol: "DOCENTE", activo: true, fechaCreacion: Sim.haceDias(21) },
      { id: 7, nombre: "Diego Castro", email: "diego.castro@correo.com", rol: "PADRE", activo: true, fechaCreacion: Sim.haceDias(9) }
    ];
    const docente = { id: 1, usuario: { id: 2, nombre: "Andrés Solís", email: "docente@focuskids.com" }, institucion: "Escuela Los Ángeles", gradoGrupo: "3° B" };
    const perfiles = [
      { id: 1, padreId: 1, nombre: "Sofía", avatar: "fox", edad: 8, diagnostico: "TDAH", activo: true, volumen: 75, docenteId: 1 },
      { id: 2, padreId: 1, nombre: "Mateo", avatar: "lion", edad: 10, diagnostico: null, activo: true, volumen: 50, docenteId: 1 },
      { id: 3, padreId: 1, nombre: "Valeria", avatar: "unicorn", edad: 7, diagnostico: null, activo: true, volumen: 75, docenteId: null },
      { id: 4, padreId: 4, nombre: "Daniel", avatar: "panda", edad: 9, diagnostico: "TDAH", activo: true, volumen: 75, docenteId: 1 },
      { id: 5, padreId: 7, nombre: "Emma", avatar: "cat", edad: 6, diagnostico: null, activo: true, volumen: 100, docenteId: null }
    ];

    // sesiones del último mes; cada niño mejora un poco con el tiempo
    const sesiones = [];
    const metricas = [];
    let idSesion = 1;
    perfiles.forEach((p) => {
      const cantidad = p.id <= 2 ? 34 : p.id === 3 ? 18 : 12;
      for (let k = 0; k < cantidad; k++) {
        // más sesiones en los días recientes, como un niño que juega seguido
        const dias = Math.floor(29 * Math.pow(1 - k / cantidad, 1.8) + r() * 1.2);
        const j = JUEGOS[Math.floor(r() * JUEGOS.length)];
        const progreso = k / cantidad;
        const nivel = progreso > 0.7 && r() > 0.3 ? "DIFICIL" : progreso > 0.3 && r() > 0.25 ? "MEDIO" : "FACIL";
        const intentos = 12 + Math.floor(r() * 14);
        const pct = Math.min(98, Math.round(52 + progreso * 30 + r() * 14 - (nivel === "DIFICIL" ? 6 : 0)));
        const aciertos = Math.round((intentos * pct) / 100);
        const duracion = 120 + Math.floor(r() * 300);
        const msInicio = Date.now() - dias * 864e5 - (1 + r() * 7) * 36e5;
        const inicio = Sim.isoLocal(msInicio);
        const fin = Sim.isoLocal(msInicio + duracion * 1000);
        const tiempoResp = Math.round(1900 - progreso * 600 + r() * 500);
        const s = {
          id: idSesion++, perfilId: p.id,
          juego: { id: j.id, nombre: j.nombre, tipo: j.tipo },
          nivel: { id: nivelId(j.id, nivel), nivel },
          inicio, fin, puntaje: aciertos * 10 + Math.floor(r() * 40), completada: r() > 0.08,
          duracionSesionSegundos: duracion, totalIntentos: intentos, totalAciertos: aciertos,
          porcentajeAciertos: pct, tiempoRespuestaPromedioMs: tiempoResp,
          rachaMaxAciertos: Math.max(2, Math.round(aciertos / (2 + r() * 2))),
          sesionConcentracionBaja: pct < 58, sesionValida: true
        };
        sesiones.push(s);
        metricas.push({
          id: s.id, sesion: { id: s.id }, tiempoReaccionProm: tiempoResp, precisionPct: pct,
          errores: intentos - aciertos, zonaFallo: ["SUPERIOR_IZQUIERDA", "SUPERIOR_DERECHA", "INFERIOR_IZQUIERDA", "INFERIOR_DERECHA"][Math.floor(r() * 4)]
        });
      }
    });
    sesiones.sort((a, b) => a.inicio.localeCompare(b.inicio));

    const notificaciones = [
      { id: 1, usuarioId: 1, tipo: "LOGRO", titulo: "¡Nuevo récord!", mensaje: "Sofía superó su mejor puntaje en Palabras Ocultas.", leida: false, fecha: Sim.haceDias(0, 3), ninoPerfil: { id: 1, nombre: "Sofía" }, juego: { id: 5, nombre: "Palabras Ocultas" } },
      { id: 2, usuarioId: 1, tipo: "ALERTA_REGRESION", titulo: "Baja de precisión", mensaje: "Mateo bajó su precisión en Foco Extremo en las últimas 3 sesiones.", leida: false, fecha: Sim.haceDias(1, 2), ninoPerfil: { id: 2, nombre: "Mateo" }, juego: { id: 2, nombre: "Foco Extremo" }, sesionesResaltadas: "[41,45,52]" },
      { id: 3, usuarioId: 1, tipo: "CITA", titulo: "Reunión con el docente", mensaje: "El profesor Andrés Solís agendó una reunión para revisar el avance de Sofía.", descripcion: "Revisión de avance del trimestre", fechaEvento: Sim.haceDias(-3).slice(0, 10), horaEvento: "15:30:00", contactoEmail: "docente@focuskids.com", leida: true, fecha: Sim.haceDias(2), ninoPerfil: { id: 1, nombre: "Sofía" } },
      { id: 4, usuarioId: 1, tipo: "RESUMEN_SEMANAL", titulo: "Resumen semanal", mensaje: "Esta semana tus hijos jugaron 14 sesiones y mejoraron 6% en precisión.", leida: true, fecha: Sim.haceDias(4) },
      { id: 5, usuarioId: 2, tipo: "ASIGNACION_COMPLETADA", titulo: "Asignación completada", mensaje: "Sofía completó la asignación «Practicar atención».", leida: false, fecha: Sim.haceDias(0, 5), ninoPerfil: { id: 1, nombre: "Sofía" } },
      { id: 6, usuarioId: 2, tipo: "ALERTA_REGRESION", titulo: "Revisar progreso", mensaje: "Daniel tiene 2 sesiones seguidas con concentración baja.", leida: false, fecha: Sim.haceDias(1), ninoPerfil: { id: 4, nombre: "Daniel" } }
    ];

    const asignaciones = [
      { id: 1, docenteId: 1, titulo: "Practicar atención", descripcion: "Jugar Foco Extremo al menos 3 veces esta semana.", minimoSesiones: 3, fechaLimite: Sim.haceDias(-4).slice(0, 10), juego: { id: 2, nombre: "Foco Extremo" }, perfilIds: [1, 2, 4], tema: "ATENCION" },
      { id: 2, docenteId: 1, titulo: "Lectura comprensiva", descripcion: "Completar dos historias en Historia Viva.", minimoSesiones: 2, fechaLimite: Sim.haceDias(-9).slice(0, 10), juego: { id: 12, nombre: "Historia Viva" }, perfilIds: [1, 2, 4], tema: "LECTURA" },
      { id: 3, docenteId: 1, titulo: "Cálculo mental", descripcion: "Refuerzo de sumas y restas.", minimoSesiones: 4, fechaLimite: Sim.haceDias(-2).slice(0, 10), juego: { id: 3, nombre: "Cascada Numérica" }, perfilIds: [2], tema: "CALCULO" }
    ];
    const progresoAsignaciones = { "1-1": 3, "1-2": 1, "1-4": 2, "2-1": 1, "2-2": 0, "2-4": 0, "3-2": 2 };

    const eventos = [
      { id: 1, docenteId: 1, origen: "EVENTO", tipo: "CITA", titulo: "Reunión con familia de Sofía", descripcion: "Revisión de avance", fecha: Sim.haceDias(-3).slice(0, 10), hora: "15:30:00", perfilId: 1, perfilNombre: "Sofía" },
      { id: 2, docenteId: 1, origen: "EVENTO", tipo: "RECORDATORIO", titulo: "Preparar reporte trimestral", descripcion: null, fecha: Sim.haceDias(-6).slice(0, 10), hora: null, perfilId: null, perfilNombre: null }
    ];

    const logs = [];
    const acciones = [["LOGIN", "Usuario", "Inicio de sesión"], ["CREAR_PERFIL", "PerfilNino", "Creó un perfil de niño"], ["EDITAR_CONFIG", "NivelDificultad", "Actualizó parámetros de dificultad"], ["LOGIN_FALLIDO", "Usuario", "Contraseña incorrecta"], ["FINALIZAR_SESION", "SesionJuego", "Sesión de juego finalizada"], ["DESACTIVAR_USUARIO", "Usuario", "Desactivó una cuenta"]];
    for (let i = 1; i <= 46; i++) {
      const a = acciones[Math.floor(r() * acciones.length)];
      const u = usuarios[Math.floor(r() * usuarios.length)];
      logs.push({ id: i, accion: a[0], entidad: a[1], descripcion: a[2], resultado: a[0] === "LOGIN_FALLIDO" ? "FALLO" : "EXITO", fecha: Sim.haceDias(Math.floor(r() * 20), r() * 10), ip: `190.10.${Math.floor(r() * 200)}.${Math.floor(r() * 200)}`, usuario: { id: u.id, nombre: u.nombre, email: u.email } });
    }
    logs.sort((a, b) => b.fecha.localeCompare(a.fecha));

    const configNiveles = [];
    JUEGOS.forEach((j) => NIVELES.forEach((n, i) => configNiveles.push({
      nivelId: nivelId(j.id, n), juegoId: j.id, juegoNombre: j.nombre, nivel: n, configVersion: "v1",
      velocidadEstimulos: i + 1, cantidadElementos: [6, 9, 12][i], tiempoLimite: [60, 45, 30][i], numRondas: [5, 7, 10][i]
    })));

    return {
      usuarios, docente, perfiles, sesiones, metricas, notificaciones, asignaciones, progresoAsignaciones,
      eventos, logs, configNiveles, nivelesAsignados: [], misiones: [], calificaciones: [],
      padre: { padreId: 1, nombre: "Laura Méndez", email: "padre@focuskids.com", telefono: "8888-1234", relacionConNino: "Madre" },
      prefs: { notificacionesInAppActivas: true, preferenciaResumenSemanal: true },
      sig: { sesion: idSesion, perfil: 6, notif: 7, asignacion: 4, evento: 3, usuario: 8, generico: 1000 }
    };
  }

  const estado = Sim.estado("mila-demo-focuskids", crearDatos);
  const db = () => estado.datos;
  const guardar = () => estado.guardar();
  const sig = (k) => db().sig[k]++;

  /* ---------- ayudas ---------- */
  const perfil = (id) => db().perfiles.find((p) => p.id === Number(id));
  const docenteJson = (p) => (p.docenteId ? Sim.copia(db().docente) : null);
  const perfilJson = (p) => ({
    id: p.id, nombre: p.nombre, avatar: p.avatar, edad: p.edad, diagnostico: p.diagnostico, activo: p.activo,
    volumen: p.volumen, docente: docenteJson(p),
    padre: { id: p.padreId, usuario: (() => { const u = db().usuarios.find((x) => x.id === p.padreId); return u ? { nombre: u.nombre, email: u.email } : undefined; })() }
  });
  const sesionesDe = (perfilId) => db().sesiones.filter((s) => s.perfilId === Number(perfilId));
  const pagina = (lista, q, tam) => {
    const size = Number(q.size || tam || 10);
    const number = Number(q.page || 0);
    return { content: lista.slice(number * size, number * size + size), totalPages: Math.max(1, Math.ceil(lista.length / size)), totalElements: lista.length, number, size };
  };
  const ok = (cuerpo) => ({ status: 200, cuerpo: Sim.copia(cuerpo) });
  const sinContenido = () => ({ status: 204, cuerpo: null });
  const noEncontrado = (req, msg) => ({ status: 404, cuerpo: { status: 404, error: "Not Found", message: msg || "Recurso no encontrado", path: req.ruta } });

  function progresoDe(p) {
    const ses = sesionesDe(p.id);
    const semana = ses.filter((s) => new Date(s.inicio) > Date.now() - 7 * 864e5);
    const conteo = {};
    semana.forEach((s) => (conteo[s.juego.nombre] = (conteo[s.juego.nombre] || 0) + 1));
    const masJugado = Object.keys(conteo).sort((a, b) => conteo[b] - conteo[a])[0] || null;
    const porJuegoNivel = {};
    ses.forEach((s) => {
      const k = s.juego.nombre + "|" + s.nivel.nivel;
      porJuegoNivel[k] = (porJuegoNivel[k] || 0) + 1;
    });
    const nivelesPorJuego = Object.keys(porJuegoNivel).map((k) => {
      const [juegoNombre, nivel] = k.split("|");
      return { juegoNombre, nivel, sesiones: porJuegoNivel[k], pctSesiones: Math.round((porJuegoNivel[k] / ses.length) * 100) };
    }).sort((a, b) => b.sesiones - a.sesiones).slice(0, 8);
    const hoy = new Date();
    const actividadSemanal = [], minutosSemanales = [];
    for (let i = 6; i >= 0; i--) {
      const dia = Sim.isoLocal(hoy.getTime() - i * 864e5).slice(0, 10);
      const del = ses.filter((s) => s.inicio.slice(0, 10) === dia);
      actividadSemanal.push(del.length > 0);
      minutosSemanales.push(Math.round(del.reduce((a, s) => a + (s.duracionSesionSegundos || 0), 0) / 60));
    }
    let racha = 0;
    for (let i = 0; i < 30; i++) {
      const dia = Sim.isoLocal(hoy.getTime() - i * 864e5).slice(0, 10);
      if (ses.some((s) => s.inicio.slice(0, 10) === dia)) racha++;
      else if (i > 0) break;
    }
    const prec = ses.length ? ses.reduce((a, s) => a + (s.porcentajeAciertos || 0), 0) / ses.length : 0;
    const prim = ses.slice(0, 5), ult = ses.slice(-5);
    const prom = (l) => (l.length ? l.reduce((a, s) => a + s.porcentajeAciertos, 0) / l.length : 0);
    const dif = prom(ult) - prom(prim);
    return {
      perfilId: p.id, nombre: p.nombre, avatar: p.avatar, edad: p.edad,
      ultimaSesion: ses.length ? ses[ses.length - 1].inicio : null, juegoMasJugadoSemana: masJugado,
      nivelesPorJuego, tendencia: dif > 3 ? "MEJORA" : dif < -3 ? "REGRESION" : "ESTABLE", actividadSemanal,
      totalSesiones: ses.length, tiempoTotalMinutos: Math.round(ses.reduce((a, s) => a + (s.duracionSesionSegundos || 0), 0) / 60),
      precisionMedia: Math.round(prec * 10) / 10, rachaActual: racha, minutosSemanales,
      ultimasActividades: ses.slice(-6).reverse().map((s) => ({ juegoNombre: s.juego.nombre, nivel: s.nivel.nivel, fecha: s.inicio, puntaje: s.puntaje ?? null, completada: !!s.completada }))
    };
  }

  function registrarSesion(perfilId, juegoId, nivel, extra) {
    const j = juego(juegoId);
    const s = Object.assign({
      id: sig("sesion"), perfilId: Number(perfilId), juego: { id: j.id, nombre: j.nombre, tipo: j.tipo },
      nivel: { id: nivelId(j.id, nivel), nivel }, inicio: Sim.ahoraIso(), completada: false, sesionValida: true
    }, extra || {});
    db().sesiones.push(s);
    guardar();
    return s;
  }
  function finalizarSesion(id, datos) {
    const s = db().sesiones.find((x) => x.id === Number(id));
    if (!s) return null;
    Object.assign(s, datos, { fin: Sim.ahoraIso(), completada: true });
    s.duracionSesionSegundos = Math.max(1, Math.round((new Date(s.fin) - new Date(s.inicio)) / 1000));
    db().metricas.push({ id: s.id, sesion: { id: s.id }, tiempoReaccionProm: s.tiempoRespuestaPromedioMs || null, precisionPct: s.porcentajeAciertos || 0, errores: (s.totalIntentos || 0) - (s.totalAciertos || 0), zonaFallo: null });
    guardar();
    return s;
  }
  const nivelTexto = (n) => (typeof n === "string" ? n.toUpperCase() : NIVELES[Math.max(0, Math.min(2, (n || 1) - 1))]);

  /* ---------- rutas ---------- */
  const R = [];
  const ruta = (verbo, path, resumen, accion, extra) => R.push(Object.assign({ verbo, ruta: path, resumen, accion }, extra || {}));

  // --- Auth ---
  ruta("POST", "/api/auth/login", "Inicia sesión con correo y contraseña; devuelve JWT, id, nombre y rol", (req, api) => {
    const b = req.cuerpo || {};
    const u = db().usuarios.find((x) => x.email.toLowerCase() === String(b.email || "").toLowerCase());
    if (!u || b.password !== CLAVE_DEMO) return api.error(401, { mensaje: "Correo o contraseña incorrectos" });
    if (!u.activo) return api.error(403, { mensaje: "La cuenta está desactivada" });
    return ok({ token: Sim.crearJwt({ sub: u.email, rol: u.rol, usuarioId: u.id }), usuarioId: u.id, nombre: u.nombre, email: u.email, rol: u.rol });
  }, { publico: true, ejemplo: { email: "padre@focuskids.com", password: CLAVE_DEMO } });
  ruta("POST", "/api/auth/register", "Registra una cuenta (queda inactiva hasta verificar el correo)", (req, api) => {
    const b = req.cuerpo || {};
    if (!b.email || !b.password || !b.nombre) return api.error(400, { mensaje: "Nombre, correo y contraseña son obligatorios" });
    if (db().usuarios.some((x) => x.email === b.email)) return api.error(400, { mensaje: "El correo ya está registrado" });
    const u = { id: sig("usuario"), nombre: b.nombre, email: b.email, rol: b.rol || "PADRE", activo: false, fechaCreacion: Sim.ahoraIso() };
    db().usuarios.push(u); guardar();
    return ok({ usuarioId: u.id, nombre: u.nombre, email: u.email, rol: u.rol, mensaje: "Cuenta creada. Revisa tu correo para activarla (en la demo no se envían correos)." });
  }, { publico: true, ejemplo: { nombre: "Ana Pérez", email: "ana@correo.com", password: "clave1234", rol: "PADRE", relacionConNino: "Madre" } });
  ruta("GET", "/api/auth/verify", "Verifica la cuenta con el token del correo", () => ok({ mensaje: "Cuenta verificada correctamente" }), { publico: true, query: { token: "abc123" } });

  // --- Juegos y niveles ---
  ruta("GET", "/api/juegos", "Catálogo de los 12 juegos cognitivos activos", () => ok(JUEGOS));
  ruta("GET", "/api/juegos/{id}", "Detalle de un juego", (req) => ok(juego(req.params.id)), { parametros: { id: 5 } });
  ruta("GET", "/api/juegos/{id}/niveles", "Niveles FÁCIL / MEDIO / DIFÍCIL con sus parámetros", (req) => ok(NIVELES.map((n) => nivelDe(nivelId(Number(req.params.id), n)))), { parametros: { id: 5 } });

  // --- Perfiles de niños ---
  ruta("GET", "/api/perfil/padre/{padreId}", "Perfiles de niños de una cuenta padre", (req) => ok(db().perfiles.filter((p) => p.padreId === Number(req.params.padreId)).map(perfilJson)), { parametros: { padreId: 1 } });
  ruta("GET", "/api/perfil/docente/{docenteUsuarioId}", "Alumnos asignados a un docente", () => ok(db().perfiles.filter((p) => p.docenteId === 1).map(perfilJson)), { parametros: { docenteUsuarioId: 2 } });
  ruta("GET", "/api/perfil/{id}", "Un perfil de niño", (req) => { const p = perfil(req.params.id); return p ? ok(perfilJson(p)) : noEncontrado(req, "Perfil no encontrado"); }, { parametros: { id: 1 } });
  ruta("POST", "/api/perfil/padre/{padreId}", "Crea un perfil de niño", (req) => {
    const b = req.cuerpo || {};
    const p = { id: sig("perfil"), padreId: Number(req.params.padreId), nombre: b.nombre || "Nuevo perfil", avatar: b.avatar || "fox", edad: b.edad ?? null, diagnostico: b.diagnostico ?? null, activo: true, volumen: 75, docenteId: null };
    db().perfiles.push(p); guardar();
    return ok(perfilJson(p));
  }, { parametros: { padreId: 1 }, ejemplo: { nombre: "Tomás", avatar: "koala", edad: 9, diagnostico: null } });
  ruta("PUT", "/api/perfil/{id}", "Edita nombre, avatar, edad o diagnóstico", (req) => {
    const p = perfil(req.params.id); if (!p) return noEncontrado(req);
    ["nombre", "avatar", "edad", "diagnostico"].forEach((k) => req.cuerpo && k in req.cuerpo && (p[k] = req.cuerpo[k]));
    guardar(); return ok(perfilJson(p));
  }, { parametros: { id: 3 }, ejemplo: { nombre: "Valeria", avatar: "unicorn", edad: 8, diagnostico: null } });
  ruta("PATCH", "/api/perfil/{id}/toggle", "Activa o desactiva un perfil", (req) => { const p = perfil(req.params.id); if (!p) return noEncontrado(req); p.activo = !p.activo; guardar(); return ok(perfilJson(p)); }, { parametros: { id: 3 } });
  ruta("PATCH", "/api/perfil/{id}/volumen", "Guarda el volumen de efectos del perfil", (req) => { const p = perfil(req.params.id); if (!p) return noEncontrado(req); p.volumen = Number((req.cuerpo || {}).volumen ?? 75); guardar(); return ok(perfilJson(p)); }, { parametros: { id: 1 }, ejemplo: { volumen: 50 } });
  ruta("DELETE", "/api/perfil/{id}", "Elimina un perfil y su historial", (req) => { db().perfiles = db().perfiles.filter((p) => p.id !== Number(req.params.id)); guardar(); return sinContenido(); }, { parametros: { id: 5 } });

  // --- Sesiones de juego genéricas ---
  ruta("POST", "/api/sesiones/iniciar", "Inicia una sesión de juego para un perfil y nivel", (req) => {
    const b = req.cuerpo || {};
    const n = nivelDe(Number(b.nivelId) || nivelId(Number(b.juegoId) || 1, "FACIL"));
    const s = registrarSesion(b.perfilId || 1, b.juegoId || n.juego.id, n.nivel);
    return ok({ id: s.id, inicio: s.inicio, completada: false, juego: s.juego, nivel: s.nivel });
  }, { ejemplo: { perfilId: 1, juegoId: 2, nivelId: 4 } });
  ruta("PUT", "/api/sesiones/{id}/finalizar", "Cierra la sesión y guarda puntaje, precisión y tiempos", (req) => {
    const s = finalizarSesion(req.params.id, req.cuerpo || {});
    return s ? ok(s) : noEncontrado(req, "Sesión no encontrada");
  }, { parametros: { id: 1 }, ejemplo: { puntaje: 180, totalIntentos: 20, totalAciertos: 17, porcentajeAciertos: 85, tiempoRespuestaPromedioMs: 1240, rachaMaxAciertos: 9, configVersion: "v1", sesionConcentracionBaja: false, intentosFallidosPorZona: "{}" } });
  ruta("POST", "/api/sesiones/{id}/eventos", "Registra un clic/evento dentro de la sesión", (req) => ok(Object.assign({ id: sig("generico") }, req.cuerpo || {})), { parametros: { id: 1 }, ejemplo: { clickX: 320, clickY: 180, elementoId: "estimulo-3", timestampMs: 5230, fueAcierto: true, tiempoReaccionElementoMs: 640 } });
  ruta("GET", "/api/sesiones/{id}/eventos", "Eventos registrados de una sesión", () => ok([]), { parametros: { id: 1 } });
  ruta("GET", "/api/sesiones/perfil/{perfilId}", "Historial de sesiones de un niño", (req) => ok(sesionesDe(req.params.perfilId)), { parametros: { perfilId: 1 } });

  // --- Juegos con lógica propia ---
  const iniciarJuego = (juegoId, extra) => (req) => {
    const b = req.cuerpo || {};
    const nivel = nivelTexto(b.nivel || "FACIL");
    const s = registrarSesion(b.perfilId || 1, juegoId, nivel);
    return ok(Object.assign({ sesionId: s.id, perfilId: s.perfilId, juegoId, nivelId: s.nivel.id }, extra(nivel)));
  };
  const contador = {};
  const registrar = (clave, extra) => (req) => {
    const k = clave + req.params.sesionId;
    contador[k] = (contador[k] || 0) + 1;
    return ok(Object.assign({ registrados: contador[k] }, extra(req, contador[k])));
  };

  ruta("POST", "/api/juegos/cascada-numerica/sesiones", "Inicia Cascada Numérica con dificultad adaptativa", iniciarJuego(3, () => ({ nivelInicial: 1, velocidadCaidaMs: 4200, maxOperaciones: 20, duracionMaximaSegundos: 120 })), { ejemplo: { perfilId: 1 } });
  ruta("POST", "/api/juegos/cascada-numerica/sesiones/{sesionId}/operaciones", "Registra una operación y sugiere el siguiente nivel", registrar("cn", (req, n) => ({ operacionId: n, operacionesRegistradas: n, nivelSugerido: Math.min(5, 1 + Math.floor(n / 4)), velocidadSugeridaMs: Math.max(1800, 4200 - n * 150), precisionUltimasOperaciones: 80, dificultadModificada: n % 4 === 0 })), { parametros: { sesionId: 1 } });
  ruta("PUT", "/api/juegos/cascada-numerica/sesiones/{sesionId}/finalizar", "Cierra la sesión y calcula precisión, combo y puntaje", (req) => {
    const b = req.cuerpo || {};
    const total = (b.aciertos || 0) + (b.errores || 0) + (b.omisiones || 0);
    const prec = total ? Math.round(((b.aciertos || 0) / total) * 100) : 0;
    finalizarSesion(req.params.sesionId, { puntaje: (b.aciertos || 0) * 10, porcentajeAciertos: prec, totalIntentos: total, totalAciertos: b.aciertos || 0, tiempoRespuestaPromedioMs: b.tiempoRespuestaPromedioMs || null });
    return ok(Object.assign({ sesionId: Number(req.params.sesionId), operacionesCompletadas: total, precisionPorcentaje: prec, tiempoRespuestaPromedioMs: 1500, velocidadPromedioMs: 3200, maxCombo: b.maxCombo || 0, nivelFinal: b.nivelFinal || 1, puntaje: (b.aciertos || 0) * 10, completada: true }, b));
  }, { parametros: { sesionId: 1 } });
  ruta("GET", "/api/juegos/cascada-numerica/sesiones/{sesionId}/operaciones", "Operaciones registradas", () => ok([]), { parametros: { sesionId: 1 } });

  ruta("POST", "/api/juegos/laberinto-cognitivo/sesiones", "Inicia Laberinto Cognitivo", iniciarJuego(4, () => ({ nivelInicial: 1, tamanoMapa: 7, obstaculosDinamicos: false, tiempoDespliegueMs: 3000 })), { ejemplo: { perfilId: 2 } });
  ruta("POST", "/api/juegos/laberinto-cognitivo/sesiones/{sesionId}/pasos", "Registra un paso (dirección y posición)", registrar("lb", (req, n) => ({ pasoId: n, pasosRegistrados: n, callejonesSinSalidaHastaAhora: (req.cuerpo || {}).esCallejonSinSalida ? 1 : 0 })), { parametros: { sesionId: 1 } });
  ruta("PUT", "/api/juegos/laberinto-cognitivo/sesiones/{sesionId}/finalizar", "Cierra la sesión y calcula la eficiencia del recorrido", (req) => {
    const b = req.cuerpo || {};
    const ef = b.pasosUsadosTotal ? Math.round(((b.pasosOptimosTotal || 0) / b.pasosUsadosTotal) * 100) : 0;
    finalizarSesion(req.params.sesionId, { puntaje: ef * 2, porcentajeAciertos: ef });
    return ok(Object.assign({ sesionId: Number(req.params.sesionId), porcentajeEficiencia: ef, puntaje: ef * 2, completada: true }, b));
  }, { parametros: { sesionId: 1 } });
  ruta("GET", "/api/juegos/laberinto-cognitivo/sesiones/{sesionId}/pasos", "Pasos registrados", () => ok([]), { parametros: { sesionId: 1 } });

  ruta("POST", "/api/juegos/maraton-mental/sesiones", "Inicia Maratón Mental (tarea dual)", iniciarJuego(11, (nivel) => ({ nivelSeleccionado: nivel, rondasCalibracionPorTarea: 3, rondasDuales: 6, tiempoRondaMs: 6000, objetosMin: 3, objetosMax: 7, opcionesConteo: 3, opcionesColor: 3 })), { ejemplo: { perfilId: 1, nivel: "FACIL" } });
  ruta("POST", "/api/juegos/maraton-mental/sesiones/{sesionId}/rondas", "Registra una ronda y el costo dual", registrar("mm", (req, n) => ({ rondaId: n, rondasRegistradas: n, reducirTareaA: false, reducirTareaB: false, costoDualAPorcentaje: 12, costoDualBPorcentaje: 9 })), { parametros: { sesionId: 1 } });
  ruta("PUT", "/api/juegos/maraton-mental/sesiones/{sesionId}/finalizar", "Calcula interferencia y carga cognitiva", (req) => {
    finalizarSesion(req.params.sesionId, { puntaje: 160, porcentajeAciertos: 78 });
    return ok({ sesionId: Number(req.params.sesionId), precisionIndividualAPorcentaje: 88, precisionIndividualBPorcentaje: 84, precisionDualAPorcentaje: 76, precisionDualBPorcentaje: 72, tiempoRespuestaIndividualAMs: 1350, tiempoRespuestaIndividualBMs: 1420, tiempoRespuestaDualAMs: 1810, tiempoRespuestaDualBMs: 1900, costoDualAPorcentaje: 13.6, costoDualBPorcentaje: 14.3, indiceInterferenciaPorcentaje: 13.9, cargaCognitivaEstimada: 0.46, cargaCognitivaCategoria: "MEDIA", nivelFinal: nivelTexto((req.cuerpo || {}).nivelFinal || "FACIL"), puntaje: 160, completada: true });
  }, { parametros: { sesionId: 1 } });
  ruta("GET", "/api/juegos/maraton-mental/sesiones/{sesionId}/rondas", "Rondas registradas", () => ok([]), { parametros: { sesionId: 1 } });

  ruta("POST", "/api/juegos/lab-ciencias/sesiones", "Inicia Lab de Ciencias", iniciarJuego(10, (nivel) => ({ nivelSeleccionado: nivel, ingredientesIniciales: 4, experimentosObjetivo: 3 })), { ejemplo: { perfilId: 3, nivel: "FACIL" } });
  ruta("POST", "/api/juegos/lab-ciencias/sesiones/{sesionId}/intentos", "Registra un intento de experimento", registrar("lc", (req, n) => ({ intentoId: n, intentosRegistrados: n, nivelSugerido: nivelTexto((req.cuerpo || {}).nivel || "FACIL"), ingredientesSugeridos: 4, dificultadModificada: false })), { parametros: { sesionId: 1 } });
  ruta("PUT", "/api/juegos/lab-ciencias/sesiones/{sesionId}/finalizar", "Cierra el laboratorio y calcula la precisión de hipótesis", (req) => {
    const b = req.cuerpo || {};
    const tot = (b.hipotesisCorrectas || 0) + (b.hipotesisIncorrectas || 0);
    const prec = tot ? Math.round(((b.hipotesisCorrectas || 0) / tot) * 100) : 0;
    finalizarSesion(req.params.sesionId, { puntaje: (b.experimentosCompletados || 0) * 50, porcentajeAciertos: prec });
    return ok(Object.assign({ sesionId: Number(req.params.sesionId), precisionPorcentaje: prec, tiempoDescubrimientoPromedioMs: Math.round((b.tiempoTotalMs || 0) / Math.max(1, b.experimentosCompletados || 1)), nivelSugerido: nivelTexto(b.nivelFinal || "FACIL"), puntaje: (b.experimentosCompletados || 0) * 50, completada: true }, b));
  }, { parametros: { sesionId: 1 } });
  ruta("GET", "/api/juegos/lab-ciencias/sesiones/{sesionId}/intentos", "Intentos registrados", () => ok([]), { parametros: { sesionId: 1 } });

  // Palabras Ocultas y Piezas en Tiempo (juegos de Camila)
  const guardarJuegoSimple = (juegoId) => (req) => {
    const b = req.cuerpo || {};
    const nivel = nivelTexto(b.nivel === "EXPERTO" ? "DIFICIL" : b.nivel || "FACIL");
    const s = registrarSesion(b.perfilId || 1, juegoId, nivel);
    const aciertos = b.palabrasEncontradas ?? b.piezasCorrectas ?? b.aciertos ?? 0;
    const total = b.totalPalabras ?? b.totalPiezas ?? b.total ?? Math.max(aciertos, 1);
    finalizarSesion(s.id, { puntaje: b.puntaje ?? aciertos * 20, totalIntentos: total, totalAciertos: aciertos, porcentajeAciertos: Math.round((aciertos / Math.max(1, total)) * 100) });
    return ok(Object.assign({ id: s.id }, b));
  };
  ruta("GET", "/api/sopa-letras/config/{tema}", "Configuración de la sopa de letras por tema", (req) => ok({ tema: req.params.tema.toUpperCase(), nivel: "FACIL", gridSize: 8, palabras: ["PLANETA", "ATOMO", "CELULA", "ENERGIA"], tiempoSegundos: 120, nivelSiguiente: "MEDIO" }), { parametros: { tema: "CIENCIAS" } });
  ruta("POST", "/api/sopa-letras/sesion", "Guarda el resultado de Palabras Ocultas", guardarJuegoSimple(5), { ejemplo: { perfilId: 1, tema: "ANIMALES", nivel: "MEDIO", palabrasEncontradas: 6, totalPalabras: 7, tiempoSegundos: 94, puntaje: 140 } });
  ruta("GET", "/api/sopa-letras/sesiones/{perfilId}", "Resultados de Palabras Ocultas de un niño", (req) => ok(sesionesDe(req.params.perfilId).filter((s) => s.juego.id === 5)), { parametros: { perfilId: 1 } });
  ruta("POST", "/api/piezas-tiempo/sesion", "Guarda el resultado de Piezas en Tiempo", guardarJuegoSimple(7), { ejemplo: { perfilId: 2, nivel: "FACIL", piezasCorrectas: 9, totalPiezas: 9, tiempoSegundos: 71, puntaje: 180 } });
  ruta("GET", "/api/piezas-tiempo/sesiones/{perfilId}", "Resultados de Piezas en Tiempo de un niño", (req) => ok(sesionesDe(req.params.perfilId).filter((s) => s.juego.id === 7)), { parametros: { perfilId: 2 } });
  ruta("POST", "/api/historia-viva/evaluar-respuesta", "Evalúa una respuesta abierta de comprensión lectora", (req) => {
    const txt = String((req.cuerpo || {}).respuesta || "");
    const puntuacion = Math.min(100, 40 + txt.split(/\s+/).filter(Boolean).length * 6);
    return ok({ puntuacion, feedback: puntuacion >= 70 ? "¡Muy bien! Explicaste la idea principal con tus propias palabras." : "Buen intento. Intenta contar qué pasó y por qué." });
  }, { ejemplo: { pregunta: "¿Por qué el zorro ayudó al conejo?", respuesta: "Porque eran amigos y el conejo estaba perdido en el bosque" } });

  // --- Misiones diarias ---
  ruta("GET", "/api/misiones/estado/{perfilId}", "Estado de la misión diaria del niño", (req) => {
    const hoy = Sim.ahoraIso().slice(0, 10);
    const m = db().misiones.find((x) => x.perfilId === Number(req.params.perfilId) && x.fecha === hoy);
    return ok(m ? { reclamado: true, recompensa: m.recompensa, misionIndex: m.misionIndex } : { reclamado: false });
  }, { parametros: { perfilId: 1 } });
  ruta("POST", "/api/misiones/reclamar/{perfilId}", "Reclama la recompensa de la misión del día", (req) => {
    const b = req.cuerpo || {};
    const m = { id: sig("generico"), perfilId: Number(req.params.perfilId), fecha: Sim.ahoraIso().slice(0, 10), misionIndex: b.misionIndex || 0, recompensa: b.recompensa || "⭐" };
    db().misiones.push(m); guardar(); return ok(m);
  }, { parametros: { perfilId: 1 }, ejemplo: { misionIndex: 0, recompensa: "🏅" } });
  ruta("GET", "/api/misiones/historial/{perfilId}", "Misiones reclamadas", (req) => ok(db().misiones.filter((m) => m.perfilId === Number(req.params.perfilId))), { parametros: { perfilId: 1 } });

  // --- Progreso, reportes y notificaciones ---
  ruta("GET", "/api/progreso/perfil/{perfilId}", "Dashboard de progreso de un niño", (req) => { const p = perfil(req.params.perfilId); return p ? ok(progresoDe(p)) : noEncontrado(req); }, { parametros: { perfilId: 1 } });
  ruta("GET", "/api/progreso/padre/{padreUsuarioId}", "Progreso de todos los hijos de un padre", (req) => ok(db().perfiles.filter((p) => p.padreId === Number(req.params.padreUsuarioId)).map(progresoDe)), { parametros: { padreUsuarioId: 1 } });
  ruta("GET", "/api/progreso/docente/{docenteUsuarioId}", "Progreso de los alumnos de un docente", () => ok(db().perfiles.filter((p) => p.docenteId === 1).map(progresoDe)), { parametros: { docenteUsuarioId: 2 } });
  ruta("GET", "/api/reportes/perfil/{perfilId}/metricas", "Métricas por sesión: precisión, tiempo de reacción, errores", (req) => { const ids = new Set(sesionesDe(req.params.perfilId).map((s) => s.id)); return ok(db().metricas.filter((m) => ids.has(m.sesion.id))); }, { parametros: { perfilId: 1 } });
  ruta("GET", "/api/reportes/perfil/{perfilId}/alertas", "Alertas de regresión detectadas", (req) => ok(Number(req.params.perfilId) === 2 ? [{ id: 1, fecha: Sim.haceDias(1), descripcion: "Baja sostenida de precisión en Foco Extremo (−11%)", vista: false }] : []), { parametros: { perfilId: 2 } });
  ruta("GET", "/api/reportes/perfil/{perfilId}/alertas/pendientes", "Alertas sin revisar", (req) => ok(Number(req.params.perfilId) === 2 ? [{ id: 1, fecha: Sim.haceDias(1), descripcion: "Baja sostenida de precisión en Foco Extremo (−11%)", vista: false }] : []), { parametros: { perfilId: 2 } });
  ruta("GET", "/api/reportes/perfil/{perfilId}/historial", "Historial paginado con filtros por juego, nivel y fecha", (req) => {
    let l = sesionesDe(req.params.perfilId).slice().reverse();
    const q = req.query;
    if (q.juegoId) l = l.filter((s) => s.juego.id === Number(q.juegoId));
    if (q.nivel) l = l.filter((s) => s.nivel.nivel === q.nivel);
    if (q.soloCompletadas === "true") l = l.filter((s) => s.completada);
    if (q.fechaDesde) l = l.filter((s) => s.inicio >= q.fechaDesde);
    if (q.fechaHasta) l = l.filter((s) => s.inicio <= q.fechaHasta);
    return ok(pagina(l, q, 10));
  }, { parametros: { perfilId: 1 }, query: { page: 0, size: 5 } });
  ruta("GET", "/api/reportes/perfil/{perfilId}/historial/{sesionId}/comparacion", "Compara una sesión con la anterior del mismo juego", (req) => {
    const l = sesionesDe(req.params.perfilId);
    const act = l.find((s) => s.id === Number(req.params.sesionId));
    if (!act) return noEncontrado(req);
    const ant = l.filter((s) => s.juego.id === act.juego.id && s.inicio < act.inicio).pop();
    if (!ant) return ok({ sesionActualId: act.id, haySesionAnterior: false });
    const d = (a, b) => (a ?? 0) - (b ?? 0);
    return ok({ sesionActualId: act.id, haySesionAnterior: true, sesionAnteriorId: ant.id, fechaSesionAnterior: ant.inicio,
      porcentajeAciertosActual: act.porcentajeAciertos, porcentajeAciertosAnterior: ant.porcentajeAciertos, deltaPorcentajeAciertos: d(act.porcentajeAciertos, ant.porcentajeAciertos),
      tiempoRespuestaPromedioMsActual: act.tiempoRespuestaPromedioMs, tiempoRespuestaPromedioMsAnterior: ant.tiempoRespuestaPromedioMs, deltaTiempoRespuestaPromedioMs: d(act.tiempoRespuestaPromedioMs, ant.tiempoRespuestaPromedioMs),
      puntajeActual: act.puntaje, puntajeAnterior: ant.puntaje, deltaPuntaje: d(act.puntaje, ant.puntaje),
      duracionSegundosActual: act.duracionSesionSegundos, duracionSegundosAnterior: ant.duracionSesionSegundos, deltaDuracionSegundos: d(act.duracionSesionSegundos, ant.duracionSesionSegundos) });
  }, { parametros: { perfilId: 1, sesionId: 60 } });
  const exportar = (tipo) => (req) => {
    const filas = sesionesDe(req.params.perfilId).map((s) => [s.inicio, s.juego.nombre, s.nivel.nivel, s.puntaje, s.porcentajeAciertos + "%"].join(";"));
    const texto = "Fecha;Juego;Nivel;Puntaje;Precisión\n" + filas.join("\n");
    return { status: 200, cuerpo: null, blob: new Blob(["﻿" + texto], { type: tipo === "pdf" ? "text/csv" : "text/csv" }) };
  };
  ruta("GET", "/api/reportes/perfil/{perfilId}/historial/exportar-excel", "Exporta el historial a Excel (Apache POI)", exportar("excel"), { parametros: { perfilId: 1 }, archivo: true });
  ruta("GET", "/api/reportes/perfil/{perfilId}/historial/exportar-pdf", "Exporta el historial a PDF (PDFBox)", exportar("pdf"), { parametros: { perfilId: 1 }, archivo: true });
  ruta("GET", "/api/reportes/perfil/{perfilId}/tendencias", "Tendencia de precisión por juego", (req) => {
    const porJuego = {};
    sesionesDe(req.params.perfilId).forEach((s) => (porJuego[s.juego.nombre] = porJuego[s.juego.nombre] || []).push(s.porcentajeAciertos));
    return ok(Object.keys(porJuego).map((j) => { const v = porJuego[j]; const d = v[v.length - 1] - v[0]; return { juego: j, sesiones: v.length, precisionInicial: v[0], precisionActual: v[v.length - 1], tendencia: d > 3 ? "MEJORA" : d < -3 ? "REGRESION" : "ESTABLE" }; }));
  }, { parametros: { perfilId: 1 } });

  const notifsDe = (uid) => db().notificaciones.filter((n) => n.usuarioId === Number(uid)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  ruta("GET", "/api/notificaciones/usuario/{usuarioId}", "Notificaciones de un usuario", (req) => ok(notifsDe(req.params.usuarioId)), { parametros: { usuarioId: 1 } });
  ruta("GET", "/api/notificaciones/usuario/{usuarioId}/no-leidas", "Notificaciones sin leer", (req) => ok(notifsDe(req.params.usuarioId).filter((n) => !n.leida)), { parametros: { usuarioId: 1 } });
  ruta("PUT", "/api/notificaciones/{id}/leer", "Marca una notificación como leída", (req) => { const n = db().notificaciones.find((x) => x.id === Number(req.params.id)); if (!n) return noEncontrado(req); n.leida = true; guardar(); return ok(n); }, { parametros: { id: 1 } });
  ruta("PUT", "/api/notificaciones/usuario/{usuarioId}/leer-todas", "Marca todas como leídas", (req) => { notifsDe(req.params.usuarioId).forEach((n) => (n.leida = true)); guardar(); return sinContenido(); }, { parametros: { usuarioId: 1 } });

  // --- Recomendaciones de la IA de dificultad ---
  ruta("GET", "/api/ia/recomendacion/{perfilId}/{juegoId}", "Recomendación vigente de nivel (204 si no hay)", (req) => {
    const ses = sesionesDe(req.params.perfilId).filter((s) => s.juego.id === Number(req.params.juegoId)).slice(-3);
    if (ses.length < 2) return sinContenido();
    const prom = ses.reduce((a, s) => a + s.porcentajeAciertos, 0) / ses.length;
    const actual = ses[ses.length - 1].nivel.nivel;
    const sube = prom > 75 && actual !== "DIFICIL", baja = prom < 55 && actual !== "FACIL";
    const nuevo = sube ? NIVELES[NIVELES.indexOf(actual) + 1] : baja ? NIVELES[NIVELES.indexOf(actual) - 1] : actual;
    return ok({ id: Number(req.params.perfilId) * 100 + Number(req.params.juegoId), nivelRecomendado: nivelDe(nivelId(Number(req.params.juegoId), nuevo)), nivelAnterior: nivelDe(nivelId(Number(req.params.juegoId), actual)),
      tendencia: sube ? "MEJORA" : baja ? "REGRESION" : "ESTANCAMIENTO", confianza: Math.round(60 + Math.abs(prom - 65)) / 100,
      motivo: `Promedio de ${Math.round(prom)}% de aciertos en las últimas ${ses.length} sesiones.`, fechaRecomendacion: Sim.haceDias(0, 2), sesionesOrigen: JSON.stringify(ses.map((s) => s.id)) });
  }, { parametros: { perfilId: 1, juegoId: 2 } });
  ruta("PUT", "/api/ia/recomendacion/{perfilId}/{juegoId}/asignar", "El docente acepta la recomendación y asigna el nivel", (req) => ok({ mensaje: "Nivel asignado", nivel: req.query.nivel || "MEDIO" }), { parametros: { perfilId: 1, juegoId: 2 }, query: { nivel: "MEDIO" } });

  // --- Niveles bloqueados por padre/docente ---
  ruta("GET", "/api/nivel-asignado/perfil/{perfilId}", "Niveles fijados para un niño", (req) => ok(db().nivelesAsignados.filter((n) => n.perfil.id === Number(req.params.perfilId))), { parametros: { perfilId: 1 } });
  ruta("PUT", "/api/nivel-asignado/perfil/{perfilId}/juego/{juegoId}", "Fija el nivel de un juego para un niño", (req) => {
    const l = db().nivelesAsignados;
    const pid = Number(req.params.perfilId), jid = Number(req.params.juegoId);
    let n = l.find((x) => x.perfil.id === pid && x.juego.id === jid);
    const nivel = (req.cuerpo && req.cuerpo.nivel) || req.query.nivel || "MEDIO";
    if (!n) { n = { id: sig("generico"), perfil: { id: pid }, juego: { id: jid, nombre: juego(jid).nombre } }; l.push(n); }
    Object.assign(n, { nivel, asignadoPorUsuarioId: req.usuario ? req.usuario.usuarioId : 1, asignadoPorRol: req.usuario ? req.usuario.rol : "PADRE", fechaAsignacion: Sim.ahoraIso() });
    guardar(); return ok(n);
  }, { parametros: { perfilId: 1, juegoId: 5 }, ejemplo: { nivel: "MEDIO" } });
  ruta("DELETE", "/api/nivel-asignado/perfil/{perfilId}/juego/{juegoId}", "Quita el nivel fijado", (req) => { db().nivelesAsignados = db().nivelesAsignados.filter((x) => !(x.perfil.id === Number(req.params.perfilId) && x.juego.id === Number(req.params.juegoId))); guardar(); return sinContenido(); }, { parametros: { perfilId: 1, juegoId: 5 } });

  // --- Padre ---
  ruta("GET", "/api/padre/perfil", "Datos de la cuenta del padre", () => ok(db().padre), { query: { usuarioId: 1 } });
  ruta("PUT", "/api/padre/perfil", "Actualiza los datos del padre", (req) => { Object.assign(db().padre, req.cuerpo || {}); guardar(); return ok(db().padre); }, { query: { usuarioId: 1 }, ejemplo: { telefono: "8777-4321" } });
  ruta("GET", "/api/padre/configuracion", "Preferencias de notificaciones", () => ok(Object.assign({ padreId: 1 }, db().prefs)), { query: { usuarioId: 1 } });
  ruta("PATCH", "/api/padre/resumen-semanal", "Activa/desactiva el resumen semanal por correo", () => { db().prefs.preferenciaResumenSemanal = !db().prefs.preferenciaResumenSemanal; guardar(); return ok({ preferenciaResumenSemanal: db().prefs.preferenciaResumenSemanal }); }, { query: { usuarioId: 1 } });
  ruta("PATCH", "/api/padre/notificaciones-in-app", "Activa/desactiva las notificaciones dentro de la app", () => { db().prefs.notificacionesInAppActivas = !db().prefs.notificacionesInAppActivas; guardar(); return ok({ notificacionesInAppActivas: db().prefs.notificacionesInAppActivas }); }, { query: { usuarioId: 1 } });

  // --- Docente ---
  ruta("GET", "/api/docente/lista", "Docentes disponibles para asignar", () => ok([db().docente, { id: 2, usuario: { id: 6, nombre: "Lucía Herrera", email: "lucia.herrera@escuela.cr" }, institucion: "Escuela Los Ángeles", gradoGrupo: "2° A" }]));
  ruta("GET", "/api/docente/perfil", "Datos del docente", () => ok(db().docente), { query: { usuarioId: 2 } });
  ruta("PUT", "/api/docente/perfil", "Actualiza institución y grupo del docente", (req) => { const b = req.cuerpo || {}; ["institucion", "gradoGrupo"].forEach((k) => k in b && (db().docente[k] = b[k])); if (b.nombre) db().docente.usuario.nombre = b.nombre; guardar(); return ok(db().docente); }, { query: { usuarioId: 2 }, ejemplo: { gradoGrupo: "4° A" } });
  ruta("GET", "/api/docente/configuracion", "Preferencias del docente", () => ok(Object.assign({ docenteId: 1 }, db().prefs)), { query: { usuarioId: 2 } });
  ruta("PATCH", "/api/docente/resumen-semanal", "Activa/desactiva el resumen semanal", () => { db().prefs.preferenciaResumenSemanal = !db().prefs.preferenciaResumenSemanal; guardar(); return ok({ preferenciaResumenSemanal: db().prefs.preferenciaResumenSemanal }); }, { query: { usuarioId: 2 } });
  ruta("PATCH", "/api/docente/notificaciones-in-app", "Activa/desactiva notificaciones", () => { db().prefs.notificacionesInAppActivas = !db().prefs.notificacionesInAppActivas; guardar(); return ok({ notificacionesInAppActivas: db().prefs.notificacionesInAppActivas }); }, { query: { usuarioId: 2 } });
  ruta("PATCH", "/api/docente/asignar/{perfilId}/{docenteId}", "Asigna un docente a un niño", (req) => { const p = perfil(req.params.perfilId); if (!p) return noEncontrado(req); p.docenteId = Number(req.params.docenteId); guardar(); return ok(perfilJson(p)); }, { parametros: { perfilId: 3, docenteId: 1 } });
  ruta("DELETE", "/api/docente/desasignar/{perfilId}", "Quita el docente de un niño", (req) => { const p = perfil(req.params.perfilId); if (p) { p.docenteId = null; guardar(); } return ok({ mensaje: "Docente desasignado" }); }, { parametros: { perfilId: 3 } });
  ruta("GET", "/api/docente/{docenteId}/calificaciones/resumen", "Promedio de calificaciones del docente", () => { const c = db().calificaciones; return ok({ promedio: c.length ? c.reduce((a, x) => a + x.estrellas, 0) / c.length : 4.7, total: c.length || 12 }); }, { parametros: { docenteId: 1 } });
  ruta("POST", "/api/docente/{docenteId}/calificaciones", "Un padre califica al docente", (req) => { db().calificaciones.push({ estrellas: Number((req.cuerpo || {}).estrellas || 5) }); guardar(); return ok({ mensaje: "¡Gracias por tu calificación!" }); }, { parametros: { docenteId: 1 }, ejemplo: { estrellas: 5, comentario: "Muy atento con el progreso de Sofía" } });

  const asignacionJson = (a) => ({ id: a.id, titulo: a.titulo, descripcion: a.descripcion, minimoSesiones: a.minimoSesiones, fechaLimite: a.fechaLimite, juego: a.juego, tema: a.tema,
    alumnosAsignados: a.perfilIds.map((id) => (perfil(id) || {}).nombre).filter(Boolean), cantidadAlumnos: a.perfilIds.length });
  ruta("GET", "/api/asignaciones/docente/{docenteUsuarioId}", "Tareas creadas por el docente", () => ok(db().asignaciones.map(asignacionJson)), { parametros: { docenteUsuarioId: 2 } });
  ruta("POST", "/api/asignaciones/docente/{docenteUsuarioId}", "Crea una tarea para un alumno o toda la clase", (req) => {
    const b = req.cuerpo || {};
    const a = { id: sig("asignacion"), docenteId: 1, titulo: b.titulo || "Nueva tarea", descripcion: b.descripcion || "", minimoSesiones: Number(b.minimoSesiones || 1), fechaLimite: b.fechaLimite || Sim.haceDias(-7).slice(0, 10), juego: b.juego || null, tema: b.tema || null,
      perfilIds: b.perfilId ? [Number(b.perfilId)] : db().perfiles.filter((p) => p.docenteId === 1).map((p) => p.id) };
    db().asignaciones.push(a); guardar(); return ok(asignacionJson(a));
  }, { parametros: { docenteUsuarioId: 2 }, ejemplo: { titulo: "Memoria espacial", descripcion: "Completar 2 laberintos", minimoSesiones: 2, fechaLimite: "2026-12-05", juego: { id: 4 } } });
  ruta("GET", "/api/asignaciones/perfil/{perfilId}", "Tareas pendientes y completadas de un niño", (req) => {
    const pid = Number(req.params.perfilId);
    return ok(db().asignaciones.filter((a) => a.perfilIds.includes(pid)).map((a) => { const hechas = db().progresoAsignaciones[a.id + "-" + pid] || 0; return { id: a.id * 100 + pid, asignacion: asignacionJson(a), sesionesCompletadas: hechas, completada: hechas >= a.minimoSesiones, fechaCompletada: hechas >= a.minimoSesiones ? Sim.haceDias(1) : undefined }; }));
  }, { parametros: { perfilId: 1 } });
  ruta("PATCH", "/api/asignaciones/{id}/fecha", "Cambia la fecha límite de una tarea", (req) => { const a = db().asignaciones.find((x) => x.id === Number(req.params.id)); if (!a) return noEncontrado(req); a.fechaLimite = (req.cuerpo || {}).fechaLimite || a.fechaLimite; guardar(); return ok(asignacionJson(a)); }, { parametros: { id: 1 }, ejemplo: { fechaLimite: "2026-12-10" } });
  ruta("DELETE", "/api/asignaciones/{id}", "Elimina una tarea", (req) => { db().asignaciones = db().asignaciones.filter((x) => x.id !== Number(req.params.id)); guardar(); return sinContenido(); }, { parametros: { id: 3 } });

  ruta("GET", "/api/calendario/docente/{docenteUsuarioId}", "Citas, recordatorios y fechas de tareas", () => {
    const tareas = db().asignaciones.map((a) => ({ id: 1000 + a.id, origen: "ASIGNACION", tipo: "ASIGNACION", titulo: a.titulo, descripcion: a.descripcion, fecha: a.fechaLimite, hora: null, perfilId: null, perfilNombre: null }));
    return ok(db().eventos.concat(tareas));
  }, { parametros: { docenteUsuarioId: 2 } });
  ruta("POST", "/api/calendario/docente/{docenteUsuarioId}", "Agenda una cita o recordatorio (notifica al padre)", (req) => {
    const b = req.cuerpo || {};
    const p = b.perfilId ? perfil(b.perfilId) : null;
    const e = { id: sig("evento"), docenteId: 1, origen: "EVENTO", tipo: b.tipo || "RECORDATORIO", titulo: b.titulo || "Evento", descripcion: b.descripcion || null, fecha: b.fecha, hora: b.hora ? b.hora + (b.hora.length === 5 ? ":00" : "") : null, perfilId: p ? p.id : null, perfilNombre: p ? p.nombre : null };
    db().eventos.push(e); guardar(); return ok(e);
  }, { parametros: { docenteUsuarioId: 2 }, ejemplo: { perfilId: 2, tipo: "CITA", titulo: "Reunión con familia de Mateo", fecha: "2026-12-02", hora: "14:00" } });
  ruta("PUT", "/api/calendario/evento/{id}", "Edita un evento", (req) => { const e = db().eventos.find((x) => x.id === Number(req.params.id)); if (!e) return noEncontrado(req); Object.assign(e, req.cuerpo || {}); guardar(); return ok(e); }, { parametros: { id: 2 } });
  ruta("DELETE", "/api/calendario/evento/{id}", "Elimina un evento", (req) => { db().eventos = db().eventos.filter((x) => x.id !== Number(req.params.id)); guardar(); return sinContenido(); }, { parametros: { id: 2 } });

  // --- Administración ---
  const soloAdmin = (req) => (req.usuario && req.usuario.rol !== "ADMINISTRADOR" ? { status: 403, cuerpo: { status: 403, error: "Forbidden", message: "Requiere rol ADMINISTRADOR", path: req.ruta } } : null);
  ruta("GET", "/api/admin/usuarios", "Todas las cuentas del sistema", () => ok(db().usuarios), { seguridad: soloAdmin });
  ruta("GET", "/api/admin/usuarios/buscar", "Búsqueda paginada por nombre, correo, rol o estado", (req) => {
    const q = req.query;
    let l = db().usuarios.slice();
    if (q.q || q.texto) { const t = String(q.q || q.texto).toLowerCase(); l = l.filter((u) => u.nombre.toLowerCase().includes(t) || u.email.toLowerCase().includes(t)); }
    if (q.rol) l = l.filter((u) => u.rol === q.rol);
    if (q.activo) l = l.filter((u) => String(u.activo) === q.activo);
    return ok(pagina(l, q, 10));
  }, { seguridad: soloAdmin, query: { q: "a", page: 0 } });
  ruta("GET", "/api/admin/usuarios/{id}", "Una cuenta", (req) => { const u = db().usuarios.find((x) => x.id === Number(req.params.id)); return u ? ok(u) : noEncontrado(req); }, { seguridad: soloAdmin, parametros: { id: 4 } });
  ruta("PUT", "/api/admin/usuarios/{id}/toggle-activo", "Activa o desactiva una cuenta", (req) => { const u = db().usuarios.find((x) => x.id === Number(req.params.id)); if (!u) return noEncontrado(req); u.activo = !u.activo; guardar(); return ok(u); }, { seguridad: soloAdmin, parametros: { id: 5 } });
  ruta("PUT", "/api/admin/usuarios/{id}", "Edita nombre, rol o estado", (req) => { const u = db().usuarios.find((x) => x.id === Number(req.params.id)); if (!u) return noEncontrado(req); ["nombre", "rol", "activo"].forEach((k) => req.cuerpo && req.cuerpo[k] != null && (u[k] = req.cuerpo[k])); guardar(); return ok(u); }, { seguridad: soloAdmin, parametros: { id: 7 }, ejemplo: { nombre: "Diego Castro Mora" } });
  ruta("DELETE", "/api/admin/usuarios/{id}", "Elimina una cuenta", (req) => { db().usuarios = db().usuarios.filter((x) => x.id !== Number(req.params.id)); guardar(); return sinContenido(); }, { seguridad: soloAdmin, parametros: { id: 7 } });
  ruta("GET", "/api/admin/ninos", "Todos los perfiles de niños", () => ok(db().perfiles.map(perfilJson)), { seguridad: soloAdmin });
  ruta("GET", "/api/admin/logs", "Bitácora de auditoría", () => ok(db().logs), { seguridad: soloAdmin });
  ruta("GET", "/api/admin/logs/filtrados", "Bitácora paginada con filtros", (req) => {
    const q = req.query; let l = db().logs.slice();
    if (q.accion) l = l.filter((x) => x.accion === q.accion);
    if (q.usuarioId) l = l.filter((x) => x.usuario && x.usuario.id === Number(q.usuarioId));
    if (q.fechaDesde) l = l.filter((x) => x.fecha >= q.fechaDesde);
    if (q.fechaHasta) l = l.filter((x) => x.fecha <= q.fechaHasta);
    return ok(pagina(l, q, 10));
  }, { seguridad: soloAdmin, query: { accion: "LOGIN", page: 0 } });
  ruta("GET", "/api/admin/logs/usuario/{usuarioId}", "Bitácora de un usuario", (req) => ok(db().logs.filter((x) => x.usuario && x.usuario.id === Number(req.params.usuarioId))), { seguridad: soloAdmin, parametros: { usuarioId: 1 } });
  ruta("GET", "/api/admin/logs/exportar-csv", "Exporta la bitácora a CSV", () => ({ status: 200, cuerpo: null, blob: new Blob(["﻿Fecha;Usuario;Acción;Resultado\n" + db().logs.map((l) => [l.fecha, l.usuario ? l.usuario.email : "", l.accion, l.resultado].join(";")).join("\n")], { type: "text/csv" }) }), { seguridad: soloAdmin, archivo: true });

  // configuración de dificultad por nivel (módulo de Camila)
  ruta("GET", "/api/admin/config/niveles", "Parámetros de dificultad de los 36 niveles", () => ok(db().configNiveles), { seguridad: soloAdmin });
  ruta("GET", "/api/admin/config/juego/{juegoId}/niveles", "Parámetros de los niveles de un juego", (req) => ok(db().configNiveles.filter((c) => c.juegoId === Number(req.params.juegoId))), { seguridad: soloAdmin, parametros: { juegoId: 5 } });
  ruta("PUT", "/api/admin/config/nivel/{nivelId}", "Actualiza velocidad, elementos, tiempo y rondas (con auditoría)", (req, api) => {
    const c = db().configNiveles.find((x) => x.nivelId === Number(req.params.nivelId));
    if (!c) return noEncontrado(req, "Nivel no encontrado");
    const b = req.cuerpo || {};
    for (const k of ["velocidadEstimulos", "cantidadElementos", "tiempoLimite", "numRondas"]) {
      if (b[k] != null && (isNaN(b[k]) || Number(b[k]) <= 0)) return api.error(400, { mensaje: `El valor de ${k} debe ser un número positivo` });
      if (b[k] != null) c[k] = Number(b[k]);
    }
    const v = Number(String(c.configVersion || "v1").replace("v", "")) + 1;
    c.configVersion = "v" + v;
    db().logs.unshift({ id: db().logs.length + 1, accion: "EDITAR_CONFIG", entidad: "NivelDificultad", descripcion: `${c.juegoNombre} · ${c.nivel} → ${c.configVersion}`, resultado: "EXITO", fecha: Sim.ahoraIso(), ip: "127.0.0.1", usuario: { id: 3, nombre: "Admin FocusKids", email: "admin@focuskids.com" } });
    guardar(); return ok(c);
  }, { seguridad: soloAdmin, parametros: { nivelId: 14 }, ejemplo: { velocidadEstimulos: 2, cantidadElementos: 10, tiempoLimite: 50, numRondas: 6 } });
  ruta("GET", "/api/admin/config/audit", "Historial de cambios de configuración", () => ok(db().logs.filter((l) => l.accion === "EDITAR_CONFIG")), { seguridad: soloAdmin });

  /* ---------- seguridad: todo menos /api/auth/** requiere JWT ---------- */
  R.forEach((r) => {
    if (r.publico) return;
    const propia = r.seguridad;
    r.seguridad = (req) => {
      if (!req.usuario) return { status: 403, cuerpo: { status: 403, error: "Forbidden", message: "Falta el token JWT (Authorization: Bearer …)", path: req.ruta } };
      return propia ? propia(req) : null;
    };
  });

  const api = Sim.crearApi({
    nombre: "FocusKids",
    prefijo: "/api/",
    coincide: (url) => /:8080\/api\//.test(url) || /\/api\//.test(new URL(url, location.href).pathname),
    rutas: R,
    autenticar(req) {
      if (!req.token) return null;
      const d = Sim.leerJwt(req.token);
      return d ? { email: d.sub, rol: d.rol, usuarioId: d.usuarioId } : null;
    },
    // rutas que la demo no modela en detalle: respuesta genérica coherente
    noEncontrada(req) {
      if (!req.usuario) return { status: 403, cuerpo: { status: 403, error: "Forbidden", path: req.ruta } };
      if (req.verbo === "GET") return { status: 200, cuerpo: [] };
      if (req.verbo === "DELETE") return { status: 204, cuerpo: null };
      return { status: 200, cuerpo: Object.assign({ id: sig("generico") }, req.cuerpo && typeof req.cuerpo === "object" ? req.cuerpo : {}) };
    }
  });
  api.estado = estado;
  api.cuentas = [
    { rol: "PADRE", email: "padre@focuskids.com", clave: CLAVE_DEMO },
    { rol: "DOCENTE", email: "docente@focuskids.com", clave: CLAVE_DEMO },
    { rol: "ADMINISTRADOR", email: "admin@focuskids.com", clave: CLAVE_DEMO }
  ];
  window.ApiFocusKids = api;
})();
