/* Mila · simulador de API para las demos del portafolio
 *
 * Las apps Angular de los proyectos necesitan su backend (Spring Boot +
 * base de datos) para funcionar. Como GitHub Pages solo sirve archivos
 * estáticos, este script intercepta las llamadas HTTP de la app
 * (XMLHttpRequest y fetch) y las responde en el navegador imitando las
 * reglas del backend real: rutas, roles, códigos de estado y JSON.
 *
 * Cada proyecto define su propia API con MilaSim.crearApi(...) en
 * api-*.js. El explorador de backends usa esa misma API sin instalar
 * la intercepción, así la demo del frontend y la del backend coinciden.
 */
(function () {
  "use strict";

  const Sim = (window.MilaSim = window.MilaSim || {});

  /* ---------- utilidades ---------- */

  function b64url(texto) {
    const bytes = new TextEncoder().encode(texto);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function desdeB64url(parte) {
    const b64 = parte.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  // JWT con la misma forma que genera jjwt (HS256); la firma es simbólica
  Sim.crearJwt = function (payload, horas) {
    const ahora = Math.floor(Date.now() / 1000);
    const cuerpo = Object.assign({ iat: ahora, exp: ahora + (horas || 24) * 3600 }, payload);
    const cabecera = b64url(JSON.stringify({ alg: "HS256" }));
    const datos = b64url(JSON.stringify(cuerpo));
    return `${cabecera}.${datos}.${b64url("firma-demo-" + cuerpo.sub)}`;
  };

  Sim.leerJwt = function (token) {
    try {
      const datos = JSON.parse(desdeB64url(token.split(".")[1]));
      if (datos.exp && datos.exp * 1000 < Date.now()) return null;
      return datos;
    } catch (e) {
      return null;
    }
  };

  // fechas en hora local sin zona, igual que LocalDateTime en Spring
  const dos = (n) => String(n).padStart(2, "0");
  Sim.isoLocal = (ms) => {
    const d = new Date(ms);
    return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}T${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`;
  };
  Sim.ahoraIso = () => Sim.isoLocal(Date.now());
  Sim.haceDias = (dias, horas) => Sim.isoLocal(Date.now() - dias * 864e5 - (horas || 0) * 36e5);
  Sim.copia = (o) => (o === undefined ? o : JSON.parse(JSON.stringify(o)));

  /* ---------- almacenamiento (sobrevive a recargas de la pestaña) ---------- */

  Sim.estado = function (clave, crearInicial) {
    let datos = null;
    try {
      datos = JSON.parse(sessionStorage.getItem(clave));
    } catch (e) {}
    if (!datos) datos = crearInicial();
    return {
      datos,
      guardar() {
        try {
          sessionStorage.setItem(clave, JSON.stringify(datos));
        } catch (e) {}
      },
      reiniciar() {
        try {
          sessionStorage.removeItem(clave);
        } catch (e) {}
        datos = crearInicial();
        this.datos = datos;
      }
    };
  };

  /* ---------- definición de la API ---------- */

  function compilar(patron) {
    const nombres = [];
    const re = patron.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\w+)\}/g, (_, n) => {
      nombres.push(n);
      return "([^/]+)";
    });
    return { re: new RegExp("^" + re + "/?$"), nombres };
  }

  /**
   * opciones:
   *  nombre       -> texto para la consola
   *  prefijo      -> parte de la URL que identifica al backend (ej. "/api/")
   *  rutas        -> [{ verbo, ruta, accion(req, api), seguridad?, resumen? }]
   *  autenticar   -> (req) => usuario | null  (lee el token)
   *  noEncontrada -> (req) => respuesta por defecto
   */
  Sim.crearApi = function (opciones) {
    const rutas = opciones.rutas.map((r) => Object.assign({}, r, compilar(r.ruta)));

    function respuesta(status, cuerpo, extra) {
      return Object.assign({ status, cuerpo }, extra || {});
    }

    function atender(verbo, url, cabeceras, cuerpoTexto) {
      const u = new URL(url, location.href);
      const indice = u.pathname.indexOf(opciones.prefijo);
      const ruta = indice >= 0 ? u.pathname.slice(indice) : u.pathname;
      let cuerpo = null;
      if (cuerpoTexto && typeof cuerpoTexto === "string") {
        try {
          cuerpo = JSON.parse(cuerpoTexto);
        } catch (e) {
          cuerpo = cuerpoTexto;
        }
      } else if (cuerpoTexto && typeof cuerpoTexto === "object") {
        cuerpo = cuerpoTexto;
      }
      const auth = (cabeceras.authorization || cabeceras.Authorization || "").replace(/^Bearer\s+/i, "");
      const req = {
        verbo: verbo.toUpperCase(),
        ruta,
        query: Object.fromEntries(u.searchParams.entries()),
        cuerpo,
        token: auth || null,
        params: {}
      };
      req.usuario = opciones.autenticar ? opciones.autenticar(req) : null;

      for (const r of rutas) {
        if (r.verbo !== req.verbo) continue;
        const m = ruta.match(r.re);
        if (!m) continue;
        r.nombres.forEach((n, i) => (req.params[n] = decodeURIComponent(m[i + 1])));
        req.definicion = r;
        if (r.seguridad) {
          const fallo = r.seguridad(req);
          if (fallo) return fallo;
        }
        try {
          return r.accion(req, api) || respuesta(200, null);
        } catch (e) {
          if (e && e.status) return e;
          console.error(e);
          return respuesta(500, { status: 500, error: "Internal Server Error", path: ruta });
        }
      }
      return opciones.noEncontrada
        ? opciones.noEncontrada(req)
        : respuesta(404, { status: 404, error: "Not Found", path: ruta });
    }

    const api = {
      nombre: opciones.nombre,
      prefijo: opciones.prefijo,
      rutas: opciones.rutas,
      respuesta,
      error: (status, cuerpo) => respuesta(status, cuerpo),
      atender,
      coincide: (url) => {
        try {
          return new URL(url, location.href).pathname.indexOf(opciones.prefijo) >= 0 &&
            (opciones.coincide ? opciones.coincide(url) : true);
        } catch (e) {
          return false;
        }
      }
    };
    return api;
  };

  /* ---------- intercepción de XMLHttpRequest y fetch ---------- */

  const TEXTO_ESTADO = { 200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error" };

  function cuerpoComo(res, tipo) {
    if (res.blob) return res.blob;
    if (res.cuerpo === null || res.cuerpo === undefined) return tipo === "json" ? null : "";
    if (tipo === "json") return Sim.copia(res.cuerpo);
    return typeof res.cuerpo === "string" ? res.cuerpo : JSON.stringify(res.cuerpo);
  }

  Sim.instalar = function (api, opciones) {
    opciones = opciones || {};
    const demora = opciones.demora ?? 180;
    const XhrReal = window.XMLHttpRequest;
    const fetchReal = window.fetch ? window.fetch.bind(window) : null;
    const reescribir = opciones.reescribir || ((u) => u);

    function registrar(verbo, url, res) {
      if (opciones.silencioso) return;
      const color = res.status < 400 ? "#00B4D8" : "#FBB02D";
      console.info(`%c[${api.nombre} · simulado] ${verbo} ${new URL(url, location.href).pathname} → ${res.status}`, `color:${color}`);
    }

    class XhrSimulado extends EventTarget {
      constructor() {
        super();
        this.readyState = 0;
        this.status = 0;
        this.statusText = "";
        this.responseType = "";
        this.response = null;
        this.responseText = "";
        this.responseURL = "";
        this.timeout = 0;
        this.withCredentials = false;
        this.upload = new EventTarget();
        this._cabeceras = {};
        this._real = null;
      }
      open(verbo, url) {
        url = reescribir(String(url));
        if (!api.coincide(url)) {
          // no es del backend: se delega a un XMLHttpRequest real
          const real = (this._real = new XhrReal());
          ["load", "error", "abort", "timeout", "loadend", "progress", "readystatechange"].forEach((ev) =>
            real.addEventListener(ev, (e) => {
              ["readyState", "status", "statusText", "response", "responseURL"].forEach((k) => {
                try { this[k] = real[k]; } catch (x) {}
              });
              try { this.responseText = real.responseText; } catch (x) {}
              this.dispatchEvent(new Event(e.type));
              if (typeof this["on" + e.type] === "function") this["on" + e.type](e);
            })
          );
          real.open.apply(real, [verbo, url].concat([].slice.call(arguments, 2)));
          return;
        }
        this._verbo = verbo;
        this._url = url;
        this.readyState = 1;
      }
      setRequestHeader(k, v) {
        if (this._real) return this._real.setRequestHeader(k, v);
        this._cabeceras[k.toLowerCase()] = v;
      }
      getAllResponseHeaders() {
        if (this._real) return this._real.getAllResponseHeaders();
        return this.readyState === 4 ? this._cabResp || "" : "";
      }
      getResponseHeader(k) {
        if (this._real) return this._real.getResponseHeader(k);
        const m = (this._cabResp || "").match(new RegExp("^" + k + ":\\s*(.*)$", "im"));
        return m ? m[1].trim() : null;
      }
      overrideMimeType() {}
      abort() {
        if (this._real) return this._real.abort();
        this._abortado = true;
      }
      send(cuerpo) {
        if (this._real) {
          this._real.responseType = this.responseType;
          this._real.timeout = this.timeout;
          this._real.withCredentials = this.withCredentials;
          return this._real.send(cuerpo);
        }
        const res = api.atender(this._verbo, this._url, this._cabeceras, cuerpo);
        registrar(this._verbo, this._url, res);
        setTimeout(() => {
          if (this._abortado) return;
          this.readyState = 4;
          this.status = res.status;
          this.statusText = TEXTO_ESTADO[res.status] || "";
          this.responseURL = new URL(this._url, location.href).href;
          this._cabResp = res.blob
            ? `content-type: ${res.blob.type}\r\n`
            : res.cuerpo === null || res.cuerpo === undefined ? "" : "content-type: application/json\r\n";
          const tipo = this.responseType || "text";
          this.response = cuerpoComo(res, tipo === "json" ? "json" : tipo === "blob" ? "blob" : "text");
          if (typeof this.response === "string") this.responseText = this.response;
          ["readystatechange", "load", "loadend"].forEach((ev) => {
            this.dispatchEvent(new Event(ev));
            if (typeof this["on" + ev] === "function") this["on" + ev]();
          });
        }, demora);
      }
    }
    XhrSimulado.UNSENT = 0; XhrSimulado.OPENED = 1; XhrSimulado.HEADERS_RECEIVED = 2; XhrSimulado.LOADING = 3; XhrSimulado.DONE = 4;
    window.XMLHttpRequest = XhrSimulado;

    if (fetchReal) {
      window.fetch = function (entrada, init) {
        init = init || {};
        let url = typeof entrada === "string" ? entrada : entrada.url;
        url = reescribir(url);
        if (!api.coincide(url)) return fetchReal(url, init);
        const verbo = (init.method || (entrada && entrada.method) || "GET").toUpperCase();
        const cab = {};
        new Headers(init.headers || (entrada && entrada.headers) || {}).forEach((v, k) => (cab[k] = v));
        const res = api.atender(verbo, url, cab, init.body);
        registrar(verbo, url, res);
        return new Promise((ok) =>
          setTimeout(() => {
            const cuerpo = res.blob || (res.cuerpo === null || res.cuerpo === undefined ? null : JSON.stringify(res.cuerpo));
            ok(new Response(cuerpo, { status: res.status, headers: { "content-type": res.blob ? res.blob.type : "application/json" } }));
          }, demora)
        );
      };
    }
  };
})();
