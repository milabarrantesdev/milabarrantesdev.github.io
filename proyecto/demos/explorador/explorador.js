/* Mila · explorador de API de los backends (FocusKids y CRUD)
 * Lista los endpoints sacados del código de los controladores, permite
 * iniciar sesión (JWT), enviar peticiones y ver la respuesta del backend
 * simulado en el navegador. También muestra las entidades JPA y la
 * arquitectura por capas.
 */
(function () {
  "use strict";

  const clave = new URLSearchParams(location.search).get("api") === "focuskids" ? "focuskids" : "crud";
  const api = clave === "focuskids" ? window.ApiFocusKids : window.ApiCrud;
  const datos = window.DatosBackend[clave];
  const BASE = "http://localhost:8080";

  /* ---------- textos ES / EN ---------- */
  const TXT = {
    es: {
      api: "API", datos: "Modelo de datos", arquitectura: "Arquitectura", buscar: "Buscar endpoint…", buscarEntidad: "Buscar entidad o campo…",
      sinToken: "Sin sesión: las rutas protegidas responden 403", conToken: "Sesión iniciada como", entrarComo: "Entrar como", salir: "Cerrar sesión",
      enviar: "Enviar petición", enviando: "Enviando…", parametros: "Parámetros de ruta", query: "Parámetros de consulta", cuerpo: "Cuerpo (JSON)",
      respuesta: "Respuesta", elige: "Elige un endpoint de la lista para probarlo.", camila: "Mi aporte", publico: "Público", jwt: "Requiere JWT",
      rol: "Rol", generico: "Ruta sin datos de ejemplo detallados: la demo devuelve una respuesta genérica.", jsonInvalido: "El cuerpo no es un JSON válido.",
      archivo: "Archivo generado", descargar: "Descargar", simulado: "Backend simulado en tu navegador con las mismas reglas del código Spring Boot. Los cambios se guardan solo en esta pestaña.",
      reiniciar: "Reiniciar datos", entidades: "entidades JPA", campos: "campos", archivos: "archivos Java", endpoints: "endpoints", controladores: "controladores",
      flujo: "Flujo de una petición", stack: "Tecnologías", paquetes: "Archivos por paquete", aportes: "Mis aportes en este backend", seguridad: "Seguridad",
      cliente: "Cliente (Angular)", clienteP: "Envía el JWT en el encabezado Authorization", filtro: "JwtFilter + SecurityConfig", filtroP: "Valida el token y el rol antes de llegar al controlador",
      controller: "Controllers (REST)", controllerP: "Reciben la petición y devuelven JSON", service: "Services", serviceP: "Lógica de negocio y validaciones",
      repository: "Repositories (Spring Data JPA)", repositoryP: "Consultas a la base de datos sin SQL manual", bd: "Base de datos", bdP: "Tablas generadas desde las entidades (ddl-auto=update)"
    },
    en: {
      api: "API", datos: "Data model", arquitectura: "Architecture", buscar: "Search endpoint…", buscarEntidad: "Search entity or field…",
      sinToken: "Not signed in: protected routes return 403", conToken: "Signed in as", entrarComo: "Sign in as", salir: "Sign out",
      enviar: "Send request", enviando: "Sending…", parametros: "Path parameters", query: "Query parameters", cuerpo: "Body (JSON)",
      respuesta: "Response", elige: "Pick an endpoint from the list to try it.", camila: "My contribution", publico: "Public", jwt: "Requires JWT",
      rol: "Role", generico: "Route without detailed sample data: the demo returns a generic response.", jsonInvalido: "The body is not valid JSON.",
      archivo: "Generated file", descargar: "Download", simulado: "Backend simulated in your browser with the same rules as the Spring Boot code. Changes are kept only in this tab.",
      reiniciar: "Reset data", entidades: "JPA entities", campos: "fields", archivos: "Java files", endpoints: "endpoints", controladores: "controllers",
      flujo: "Request flow", stack: "Technologies", paquetes: "Files per package", aportes: "My contributions to this backend", seguridad: "Security",
      cliente: "Client (Angular)", clienteP: "Sends the JWT in the Authorization header", filtro: "JwtFilter + SecurityConfig", filtroP: "Validates the token and role before the controller",
      controller: "Controllers (REST)", controllerP: "Receive the request and return JSON", service: "Services", serviceP: "Business logic and validation",
      repository: "Repositories (Spring Data JPA)", repositoryP: "Database queries without hand-written SQL", bd: "Database", bdP: "Tables generated from the entities (ddl-auto=update)"
    }
  };
  const idioma = () => (document.documentElement.lang === "en" ? "en" : "es");
  const t = (k) => TXT[idioma()][k] || k;

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- catálogo: endpoints del código + datos del simulador ---------- */
  const definiciones = {};
  api.rutas.forEach((r) => (definiciones[r.verbo + " " + r.ruta] = r));
  const camila = new Set(datos.controladoresCamila || []);

  const catalogo = datos.endpoints.map((e, i) => {
    const def = definiciones[e.verb + " " + e.path] || null;
    const grupo = e.ctrl.replace(/Controller$/, "");
    return { i, verbo: e.verb, ruta: e.path, metodo: e.metodo, ctrl: e.ctrl, grupo, def, camila: camila.has(e.ctrl) };
  });

  function seguridadDe(ep) {
    if (ep.def && ep.def.seguro) return ep.def.seguro;
    if (ep.ruta.startsWith("/api/auth")) return "Público";
    if (ep.ruta.startsWith("/api/admin")) return "ADMINISTRADOR";
    return "JWT";
  }

  /* ---------- sesión (token JWT) ---------- */
  const CLAVE_TOKEN = "mila-explorador-token-" + clave;
  let token = null;
  try { token = sessionStorage.getItem(CLAVE_TOKEN); } catch (e) {}
  const guardarToken = (v) => { token = v; try { v ? sessionStorage.setItem(CLAVE_TOKEN, v) : sessionStorage.removeItem(CLAVE_TOKEN); } catch (e) {} };

  function entrar(cuenta) {
    const cuerpo = clave === "focuskids" ? { email: cuenta.email, password: cuenta.clave } : { username: cuenta.usuario, password: cuenta.clave };
    const res = api.atender("POST", BASE + "/api/auth/login", {}, JSON.stringify(cuerpo));
    if (res.status === 200 && res.cuerpo && res.cuerpo.token) guardarToken(res.cuerpo.token);
    pintarSesion();
    if (actual) {
      // muestra la respuesta del login para que se vea el JWT
      const ep = catalogo.find((e) => e.ruta === "/api/auth/login");
      if (ep && actual === ep) pintarRespuesta({ res, ms: 140, url: BASE + "/api/auth/login" });
    }
  }

  function pintarSesion() {
    const caja = document.getElementById("sesion");
    const info = token ? MilaSim.leerJwt(token) : null;
    const cuentas = api.cuentas.map((c) => {
      const nombre = c.rol === "SUPER-ADMIN-ROLE" ? "admin" : c.usuario || c.rol.toLowerCase();
      const activo = info && (info.rol === c.rol);
      return `<button class="chip-boton${activo ? " activo" : ""}" data-cuenta="${esc(c.email || c.usuario)}"><i class="fa-solid fa-key"></i> ${esc(nombre)}</button>`;
    }).join("");
    caja.innerHTML = `
      <span class="estado-token"><span class="punto${info ? " ok" : ""}"></span>
        ${info ? `${t("conToken")} <b>${esc(info.sub)}</b> · ${esc(info.rol)}` : t("sinToken")}</span>
      ${info ? `<code title="JWT">Bearer ${esc(token.slice(0, 26))}…</code>` : ""}
      <span class="separador"></span>
      <span style="color:var(--tenue)">${t("entrarComo")}</span> ${cuentas}
      ${info ? `<button class="chip-boton" data-salir><i class="fa-solid fa-right-from-bracket"></i> ${t("salir")}</button>` : ""}
      <button class="chip-boton" data-reiniciar title="${t("reiniciar")}"><i class="fa-solid fa-rotate-left"></i></button>`;
  }

  document.getElementById("sesion").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-salir")) { guardarToken(null); pintarSesion(); return; }
    if (b.hasAttribute("data-reiniciar")) { api.estado.reiniciar(); guardarToken(null); pintarSesion(); if (actual) pintarConsola(actual); return; }
    const c = api.cuentas.find((x) => (x.email || x.usuario) === b.dataset.cuenta);
    if (c) entrar(c);
  });

  /* ---------- lista de endpoints ---------- */
  let actual = null;
  const cerrados = new Set();

  function pintarLista() {
    const filtro = document.getElementById("buscar").value.trim().toLowerCase();
    const grupos = {};
    catalogo.forEach((ep) => {
      const texto = (ep.verbo + " " + ep.ruta + " " + ep.grupo + " " + (ep.def ? ep.def.resumen : "")).toLowerCase();
      if (filtro && !texto.includes(filtro)) return;
      (grupos[ep.grupo] = grupos[ep.grupo] || []).push(ep);
    });
    const nombres = Object.keys(grupos);
    if (clave === "focuskids") nombres.sort((a, b) => a.localeCompare(b));
    document.getElementById("grupos").innerHTML = nombres.map((g) => `
      <div class="grupo${cerrados.has(g) && !filtro ? " cerrado" : ""}" data-grupo="${esc(g)}">
        <button type="button"><span>${esc(g)}${grupos[g][0].camila ? ' <i class="fa-solid fa-star" title="' + t("camila") + '"></i>' : ""}</span><small>${grupos[g].length}</small></button>
        <ul>${grupos[g].map((ep) => `
          <li><button type="button" class="endpoint${actual === ep ? " activo" : ""}" data-i="${ep.i}" title="${esc(ep.def ? ep.def.resumen : ep.metodo)}">
            <span class="verbo ${ep.verbo}">${ep.verbo}</span><span class="ruta">${esc(ep.ruta.replace(/^\/api/, ""))}</span>
          </button></li>`).join("")}
        </ul>
      </div>`).join("");
  }

  document.getElementById("grupos").addEventListener("click", (e) => {
    const ep = e.target.closest(".endpoint");
    if (ep) { actual = catalogo[Number(ep.dataset.i)]; pintarLista(); pintarConsola(actual); return; }
    const cab = e.target.closest(".grupo > button");
    if (cab) {
      const g = cab.parentElement.dataset.grupo;
      cerrados.has(g) ? cerrados.delete(g) : cerrados.add(g);
      cab.parentElement.classList.toggle("cerrado");
    }
  });
  document.getElementById("buscar").addEventListener("input", pintarLista);

  /* ---------- consola ---------- */
  function pintarConsola(ep) {
    const c = document.getElementById("consola");
    if (!ep) {
      c.innerHTML = `<div class="vacio"><i class="fa-solid fa-hand-pointer"></i><p>${t("elige")}</p><p class="nota"><i class="fa-solid fa-circle-info"></i> ${t("simulado")}</p></div>`;
      return;
    }
    const def = ep.def || {};
    const nombresParams = (ep.ruta.match(/\{(\w+)\}/g) || []).map((x) => x.slice(1, -1));
    const valores = def.parametros || {};
    const query = def.query || {};
    const lleva = ["POST", "PUT", "PATCH"].includes(ep.verbo);
    const seg = seguridadDe(ep);
    const segTexto = seg === "Público" ? t("publico") : seg === "JWT" || seg === "Autenticado" ? t("jwt") : `${t("rol")} ${seg}`;
    c.innerHTML = `
      <div class="consola-cabeza"><span class="verbo ${ep.verbo}">${ep.verbo}</span><code>${esc(ep.ruta)}</code></div>
      <p class="resumen">${esc(def.resumen || ep.metodo.replace(/([A-Z])/g, " $1").toLowerCase())}</p>
      <div class="etiquetas">
        <span class="etiqueta candado"><i class="fa-solid ${seg === "Público" ? "fa-lock-open" : "fa-lock"}"></i> ${esc(segTexto)}</span>
        <span class="etiqueta"><i class="fa-solid fa-code"></i> ${esc(ep.ctrl)}.${esc(ep.metodo)}()</span>
        ${ep.camila ? `<span class="etiqueta camila"><i class="fa-solid fa-star"></i> ${t("camila")}</span>` : ""}
      </div>
      ${nombresParams.length ? `<p class="subtitulo">${t("parametros")}</p><div class="campos">${nombresParams.map((n) => `
        <label class="campo">{${esc(n)}}<input data-param="${esc(n)}" value="${esc(valores[n] ?? 1)}"></label>`).join("")}</div>` : ""}
      ${Object.keys(query).length ? `<p class="subtitulo">${t("query")}</p><div class="campos">${Object.keys(query).map((n) => `
        <label class="campo">${esc(n)}<input data-query="${esc(n)}" value="${esc(query[n])}"></label>`).join("")}</div>` : ""}
      ${lleva ? `<p class="subtitulo">${t("cuerpo")}</p><div class="cuerpo"><textarea id="cuerpo" spellcheck="false">${esc(JSON.stringify(def.ejemplo || {}, null, 2))}</textarea></div>` : ""}
      <div class="acciones">
        <button class="enviar" id="enviar"><i class="fa-solid fa-paper-plane"></i> ${t("enviar")}</button>
        <span class="curl" id="curl"></span>
      </div>
      <div id="salida"></div>
      ${ep.def ? "" : `<p class="nota"><i class="fa-solid fa-circle-info"></i> ${t("generico")}</p>`}`;
    actualizarCurl(ep);
    c.querySelectorAll("input").forEach((i) => i.addEventListener("input", () => actualizarCurl(ep)));
    document.getElementById("enviar").addEventListener("click", () => enviar(ep));
  }

  function construirUrl(ep) {
    let ruta = ep.ruta;
    document.querySelectorAll("#consola [data-param]").forEach((i) => (ruta = ruta.replace("{" + i.dataset.param + "}", encodeURIComponent(i.value))));
    const q = new URLSearchParams();
    document.querySelectorAll("#consola [data-query]").forEach((i) => i.value !== "" && q.set(i.dataset.query, i.value));
    return BASE + ruta + (q.toString() ? "?" + q : "");
  }

  function actualizarCurl(ep) {
    const el = document.getElementById("curl");
    if (el) el.textContent = `curl -X ${ep.verbo} ${construirUrl(ep)}${token && seguridadDe(ep) !== "Público" ? ' -H "Authorization: Bearer …"' : ""}`;
  }

  function enviar(ep) {
    const boton = document.getElementById("enviar");
    let cuerpo = null;
    const area = document.getElementById("cuerpo");
    if (area) {
      try { cuerpo = JSON.stringify(JSON.parse(area.value || "{}")); }
      catch (e) { pintarRespuesta({ res: { status: 400, cuerpo: { error: t("jsonInvalido") } }, ms: 0, url: construirUrl(ep) }); return; }
    }
    const url = construirUrl(ep);
    boton.disabled = true;
    boton.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${t("enviando")}`;
    const inicio = performance.now();
    const res = api.atender(ep.verbo, url, token ? { authorization: "Bearer " + token } : {}, cuerpo);
    // el login desde la consola también inicia la sesión del explorador
    if (ep.ruta === "/api/auth/login" && res.status === 200 && res.cuerpo && res.cuerpo.token) { guardarToken(res.cuerpo.token); pintarSesion(); }
    const ms = Math.round(performance.now() - inicio) + 80 + Math.floor(Math.random() * 140);
    setTimeout(() => {
      boton.disabled = false;
      boton.innerHTML = `<i class="fa-solid fa-paper-plane"></i> ${t("enviar")}`;
      pintarRespuesta({ res, ms, url });
    }, ms);
  }

  function resaltar(json) {
    return esc(JSON.stringify(json, null, 2)).replace(
      /(&quot;(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\&])*?&quot;)(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
      (m, cadena, dosPuntos, bool) => {
        if (cadena) return dosPuntos ? `<span class="j-clave">${cadena}</span>${dosPuntos}` : `<span class="j-texto">${cadena}</span>`;
        if (bool) return `<span class="j-bool">${m}</span>`;
        if (m === "null") return `<span class="j-null">${m}</span>`;
        return `<span class="j-numero">${m}</span>`;
      });
  }

  function pintarRespuesta({ res, ms }) {
    const salida = document.getElementById("salida");
    if (!salida) return;
    const tipo = res.status < 300 ? "ok" : res.status < 500 ? "cliente" : "servidor";
    const textos = { 200: "OK", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 500: "Internal Server Error" };
    let cuerpo;
    if (res.blob) {
      const enlace = URL.createObjectURL(res.blob);
      cuerpo = `<pre>${t("archivo")}: ${esc(res.blob.type)} · ${res.blob.size} bytes\n\n<a href="${enlace}" download="reporte.csv" style="color:#FBB02D">${t("descargar")}</a></pre>`;
    } else if (res.cuerpo === null || res.cuerpo === undefined) {
      cuerpo = `<pre><span class="j-null">(sin cuerpo)</span></pre>`;
    } else {
      cuerpo = `<pre>${resaltar(res.cuerpo)}</pre>`;
    }
    const n = Array.isArray(res.cuerpo) ? ` · ${res.cuerpo.length} elementos` : "";
    salida.innerHTML = `
      <p class="subtitulo">${t("respuesta")}</p>
      <div class="respuesta">
        <div class="respuesta-barra"><span class="status ${tipo}">${res.status} ${textos[res.status] || ""}</span><span>${ms} ms${n}</span><span style="margin-left:auto;font-family:var(--mono);font-size:.72rem;color:var(--tenue)">application/json</span></div>
        ${cuerpo}
      </div>`;
  }

  /* ---------- modelo de datos ---------- */
  function pintarDatos() {
    const filtro = document.getElementById("buscar-entidad").value.trim().toLowerCase();
    const totalCampos = datos.entidades.reduce((a, e) => a + e.campos.length, 0);
    document.getElementById("datos-resumen").innerHTML = `<b>${datos.entidades.length}</b> ${t("entidades")} · <b>${totalCampos}</b> ${t("campos")} · ${esc(datos.baseDatos)}`;
    document.getElementById("entidades").innerHTML = datos.entidades
      .filter((e) => !filtro || e.entidad.toLowerCase().includes(filtro) || e.campos.some((c) => c.nombre.toLowerCase().includes(filtro)))
      .map((e) => `
        <article class="entidad${filtro && e.entidad.toLowerCase().includes(filtro) ? " resaltada" : ""}">
          <h3>${esc(e.entidad)} <small>${esc(e.tabla)}</small></h3>
          <ul>${e.campos.map((c) => `
            <li><i class="fa-solid ${c.id ? "fa-key" : c.relacion ? "fa-link" : "fa-minus"}"></i>${esc(c.nombre)}
              <span class="tipo">${c.relacion ? `<span class="rel">${esc(c.relacion)}</span> ` : ""}${esc(c.tipo)}</span></li>`).join("")}
          </ul>
        </article>`).join("");
  }
  document.getElementById("buscar-entidad").addEventListener("input", pintarDatos);

  /* ---------- arquitectura ---------- */
  function pintarArquitectura() {
    const p = datos.paquetes;
    const max = Math.max.apply(null, Object.values(p));
    const ctrl = new Set(datos.endpoints.map((e) => e.ctrl)).size;
    const capa = (icono, titulo, texto, cuenta, externa) => `
      <div class="capa${externa ? " externa" : ""}"><i class="fa-solid ${icono}"></i><div><strong>${titulo}</strong><p>${texto}</p></div>${cuenta ? `<span class="cuenta">${cuenta}</span>` : ""}</div>`;
    const flecha = '<div class="flecha"><i class="fa-solid fa-arrow-down"></i></div>';
    const aportes = clave === "focuskids" ? `
      <div class="tarjeta"><h3><i class="fa-solid fa-star"></i> ${t("aportes")}</h3>
        <ul class="puntos">
          <li>Gestión multi-perfil de la cuenta padre (<code>ChildProfileController</code>)</li>
          <li>Juegos <b>Palabras Ocultas</b> y <b>Piezas en Tiempo</b>: entidades, DTOs, servicios y endpoints</li>
          <li>Dashboard de progreso del niño para padre y docente (<code>ProgresoController</code>)</li>
          <li>Configuración de dificultad por nivel desde el panel de administración, con auditoría (<code>AdminConfigController</code>)</li>
        </ul></div>` : `
      <div class="tarjeta"><h3><i class="fa-solid fa-shield-halved"></i> ${t("seguridad")}</h3>
        <ul class="puntos">
          <li><code>/api/auth/**</code>: ${t("publico").toLowerCase()}</li>
          <li><code>GET</code> productos y categorías: cualquier usuario con JWT</li>
          <li><code>POST / PUT / DELETE</code> y <code>/api/usuarios</code>: solo <b>SUPER-ADMIN-ROLE</b></li>
          <li>Contraseñas cifradas con BCrypt; sesión sin estado (STATELESS)</li>
        </ul></div>`;
    document.getElementById("arquitectura").innerHTML = `
      <div class="arq">
        <div>
          <div class="tarjeta"><h3><i class="fa-solid fa-route"></i> ${t("flujo")}</h3>
            <div class="flujo">
              ${capa("fa-display", t("cliente"), t("clienteP"), "", true)}${flecha}
              ${capa("fa-shield-halved", t("filtro"), t("filtroP"), (p.security || 0) + " " + t("archivos"))}${flecha}
              ${capa("fa-plug", t("controller"), t("controllerP"), ctrl + " · " + datos.endpoints.length + " " + t("endpoints"))}${flecha}
              ${capa("fa-gears", t("service"), t("serviceP"), (p.service || 0) + " " + t("archivos"))}${flecha}
              ${capa("fa-box-archive", t("repository"), t("repositoryP"), (p.repository || 0) + " " + t("archivos"))}${flecha}
              ${capa("fa-database", t("bd") + " · " + esc(datos.baseDatos), t("bdP"), datos.entidades.length + " " + t("entidades"))}
            </div>
          </div>
        </div>
        <div>
          <div class="tarjeta"><h3><i class="fa-solid fa-microchip"></i> ${t("stack")}</h3>
            <div class="chips">${datos.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>
          ${aportes}
          <div class="tarjeta"><h3><i class="fa-solid fa-folder-tree"></i> ${t("paquetes")} <small style="color:var(--tenue);font-weight:400">${esc(datos.paquete)}</small></h3>
            ${Object.keys(p).map((k) => `<div class="barra-paq"><code>${esc(k)}</code><div><span style="width:${(p[k] / max) * 100}%"></span></div><b>${p[k]}</b></div>`).join("")}
            <p class="nota">${datos.archivosJava} ${t("archivos")}</p>
          </div>
        </div>
      </div>`;
  }

  /* ---------- pestañas e idioma ---------- */
  document.querySelector(".pestanas").addEventListener("click", (e) => {
    const b = e.target.closest(".pestana");
    if (!b) return;
    document.querySelectorAll(".pestana").forEach((x) => { x.classList.toggle("activa", x === b); x.setAttribute("aria-selected", x === b); });
    document.querySelectorAll(".vista").forEach((v) => v.classList.toggle("activa", v.id === "vista-" + b.dataset.vista));
  });

  function pintarTodo() {
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll("[data-t-ph]").forEach((el) => (el.placeholder = t(el.dataset.tPh)));
    document.getElementById("titulo").textContent = datos.titulo + " · API";
    document.getElementById("subtitulo").textContent = `${datos.endpoints.length} ${t("endpoints")} · ${new Set(datos.endpoints.map((e) => e.ctrl)).size} ${t("controladores")} · ${datos.stack.slice(0, 3).join(" · ")}`;
    pintarSesion();
    pintarLista();
    pintarConsola(actual);
    pintarDatos();
    pintarArquitectura();
  }

  // el portafolio cambia tema/idioma en localStorage: se aplica aquí también
  window.addEventListener("storage", (e) => {
    if (e.key === "mila-tema") document.documentElement.dataset.tema = e.newValue || "oscuro";
    if (e.key === "mila-idioma") { document.documentElement.lang = e.newValue || "es"; pintarTodo(); }
  });
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || e.data.tipo !== "mila-preferencias") return;
    document.documentElement.dataset.tema = e.data.tema;
    if (document.documentElement.lang !== e.data.idioma) { document.documentElement.lang = e.data.idioma; pintarTodo(); }
  });

  // abre con el login seleccionado para guiar la primera prueba
  actual = catalogo.find((e) => e.ruta === "/api/auth/login") || null;
  pintarTodo();
})();
