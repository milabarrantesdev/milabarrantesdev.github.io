// Mila · página de detalle de un proyecto
// Lee el ?id= del enlace y busca ese proyecto en proyectos.js.
// Si el proyecto tiene demo (carpeta demos/), la ventana del navegador
// la carga en vivo; si no, muestra las capturas.

const detalle = document.getElementById("detalle");
const idProyecto = new URLSearchParams(location.search).get("id");
const posicion = proyectos.findIndex((p) => p.id === idProyecto);
let capturaActual = 0;
let verCapturas = false;     // en proyectos con demo: alterna demo / capturas
let destinoDemo = null;      // acceso rápido elegido

// ancho al que se dibuja la app dentro del marco antes de escalarla
const ANCHO_ESCRITORIO = 1280;
const ALTO_ESCRITORIO = 800;

const tieneDemo = (p) => p.demo && typeof p.demo === "object";
const urlDemo = (p, destino) => {
  if (!destino) return p.demo.url;
  // los accesos pueden traer "?entrar=..." y la url ya puede tener "?api=..."
  if (destino.startsWith("?") && p.demo.url.includes("?")) return p.demo.url + "&" + destino.slice(1);
  return p.demo.url + destino;
};

function boton(enlace, icono, clave, clase) {
  // si todavía no hay enlace, el botón queda desactivado con "Próximamente"
  if (!enlace) {
    return `<span class="boton ${clase} desactivado" aria-disabled="true">
              <i class="${icono}" aria-hidden="true"></i> ${Mila.t(clave)} · ${Mila.t("det.pronto")}
            </span>`;
  }
  return `<a class="boton ${clase}" href="${enlace}" target="_blank" rel="noopener">
            <i class="${icono}" aria-hidden="true"></i> ${Mila.t(clave)}
          </a>`;
}

function pantalla(p) {
  if (tieneDemo(p) && !verCapturas) {
    return `<div class="demo-escala" id="demo-escala">
              <iframe id="demo-marco" src="${urlDemo(p, destinoDemo)}" title="${Mila.t("det.enVivo")} · ${p[Mila.idioma].titulo}"
                      allow="autoplay; fullscreen"></iframe>
            </div>
            <div class="demo-cargando" id="demo-cargando">
              <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> ${Mila.t("det.cargando")}
            </div>`;
  }
  if (p.capturas.length) {
    return `<img src="${p.capturas[capturaActual]}" alt="${Mila.t("det.captura")} ${capturaActual + 1} · ${p[Mila.idioma].titulo}">`;
  }
  return `<div class="pantalla-vacia">
            <i class="${p.icono}" aria-hidden="true"></i>
            <span>${Mila.t("det.vista")}</span>
          </div>`;
}

function miniaturas(p) {
  // sin capturas reales se muestran 3 espacios de ejemplo
  const lista = p.capturas.length ? p.capturas : [null, null, null];
  return lista.map((src, i) => `
    <button class="miniatura${i === capturaActual ? " activa" : ""}" type="button" data-indice="${i}"
            aria-label="${Mila.t("det.captura")} ${i + 1}" ${src ? "" : "disabled"}>
      ${src ? `<img src="${src}" alt="">` : `<i class="fa-regular fa-image" aria-hidden="true"></i>`}
    </button>`).join("");
}

// botones debajo de la ventana: accesos rápidos, capturas y nota de la demo
function controlesDemo(p) {
  const accesos = (p.demo.accesos || []).map((a) => `
    <button class="demo-acceso${destinoDemo === a.destino ? " activo" : ""}" type="button" data-destino="${a.destino}">
      <i class="${a.icono}" aria-hidden="true"></i> ${Mila.t("acceso." + a.clave)}
    </button>`).join("");
  const capturas = p.capturas.length ? `
    <button class="demo-acceso" type="button" data-capturas>
      <i class="fa-regular fa-images" aria-hidden="true"></i> ${Mila.t("det.capturasVer")}
    </button>` : "";

  if (verCapturas) {
    return `
      <div class="demo-accesos">
        <button class="demo-acceso" type="button" data-volver-demo>
          <i class="fa-solid fa-play" aria-hidden="true"></i> ${Mila.t("det.enVivo")}
        </button>
      </div>
      <div class="miniaturas" id="miniaturas">${miniaturas(p)}</div>`;
  }
  return `
    <div class="demo-accesos">${accesos}${capturas}</div>
    <p class="demo-nota">
      <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
      <span>${Mila.t(p.demo.nota || (p.demo.tipo === "api" ? "det.notaApi" : "det.notaApp"))}
      ${p.demo.cuentas ? `<br><strong>${Mila.t("det.cuentas")}:</strong> <code>${p.demo.cuentas}</code>` : ""}</span>
    </p>`;
}

function mostrarProyecto() {
  if (posicion === -1) {
    document.title = "Mila · " + Mila.t("det.noEncontrado");
    detalle.innerHTML = `
      <div class="detalle-vacio">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <h1>${Mila.t("det.noEncontrado")}</h1>
        <p>${Mila.t("det.noEncontradoSub")}</p>
        <a class="boton boton-cta" href="index.html#proyectos">${Mila.t("det.volver")}</a>
      </div>`;
    return;
  }

  const p = proyectos[posicion];
  const info = p[Mila.idioma];
  const anterior = proyectos[(posicion - 1 + proyectos.length) % proyectos.length];
  const siguiente = proyectos[(posicion + 1) % proyectos.length];
  const estado = Mila.t(p.estado === "terminado" ? "estado.terminado" : "estado.construccion");
  const demo = tieneDemo(p);
  const enVivo = demo && !verCapturas;
  const enlaceDemo = demo ? urlDemo(p, destinoDemo) : p.demo;

  document.title = `Mila · ${info.titulo}`;

  detalle.innerHTML = `
    <div class="detalle-cabecera">
      <span class="estado">${estado}</span>
      <h1 class="seccion-titulo">${info.titulo}</h1>
      <p>${info.resumen}</p>
    </div>

    <div class="detalle-grid${demo ? " con-demo" : ""}">
      <!-- vista de la app: marco de navegador con la demo en vivo o las capturas -->
      <section class="detalle-vista" aria-label="${Mila.t(demo ? "det.enVivo" : "det.capturas")}">
        <div class="navegador">
          <div class="navegador-barra">
            <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
            <div class="navegador-url">${demo ? "milabarrantesdev.github.io/proyecto/" + p.demo.url : p.demo || "milabarrantesdev.github.io/" + p.id}</div>
            ${enVivo ? `
              <span class="navegador-vivo"><i class="fa-solid fa-circle" aria-hidden="true"></i> ${Mila.t("det.enVivo")}</span>
              <button class="navegador-boton" type="button" id="demo-recargar" title="${Mila.t("det.recargar")}" aria-label="${Mila.t("det.recargar")}">
                <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
              </button>
              <button class="navegador-boton" type="button" id="demo-reiniciar" title="${Mila.t("det.reiniciar")}" aria-label="${Mila.t("det.reiniciar")}">
                <i class="fa-solid fa-broom" aria-hidden="true"></i>
              </button>
              <a class="navegador-boton" href="${enlaceDemo}" target="_blank" rel="noopener" title="${Mila.t("det.pantallaCompleta")}" aria-label="${Mila.t("det.pantallaCompleta")}">
                <i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i>
              </a>` : ""}
          </div>
          <div class="navegador-pantalla${enVivo ? " con-demo" : ""}" id="pantalla">${pantalla(p)}</div>
        </div>
        ${demo ? controlesDemo(p) : `<div class="miniaturas" id="miniaturas">${miniaturas(p)}</div>`}
      </section>

      <!-- cuadro de especificaciones -->
      <aside class="ficha" aria-labelledby="ficha-titulo">
        <h2 id="ficha-titulo"><i class="fa-solid fa-clipboard-list" aria-hidden="true"></i> ${Mila.t("det.ficha")}</h2>
        <dl>
          <div class="ficha-ancha"><dt>${Mila.t("det.proposito")}</dt><dd>${info.proposito}</dd></div>
          <div class="ficha-ancha"><dt>${Mila.t("det.rol")}</dt><dd>${info.rol}</dd></div>
          <div>
            <dt>${Mila.t("det.tecnologias")}</dt>
            <dd><ul class="chips">${p.tecnologias.map((t) => `<li>${t}</li>`).join("")}</ul></dd>
          </div>
          <div class="ficha-fila">
            <div><dt>${Mila.t("det.tipo")}</dt><dd>${info.tipo}</dd></div>
            <div><dt>${Mila.t("det.fecha")}</dt><dd>${info.fecha}</dd></div>
          </div>
          <div><dt>${Mila.t("det.estado")}</dt><dd>${estado}</dd></div>
        </dl>
        <div class="ficha-botones">
          ${boton(p.repo, "fa-brands fa-github", "det.codigo", "boton-borde")}
          ${boton(enlaceDemo, "fa-solid fa-arrow-up-right-from-square", "det.demo", "boton-cta")}
        </div>
      </aside>
    </div>

    <!-- navegar entre proyectos sin volver a la galería -->
    <nav class="detalle-navegacion">
      <a href="proyecto.html?id=${anterior.id}">
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
        <span><small>${Mila.t("det.anterior")}</small>${anterior[Mila.idioma].titulo}</span>
      </a>
      <a href="proyecto.html?id=${siguiente.id}" class="derecha">
        <span><small>${Mila.t("det.siguiente")}</small>${siguiente[Mila.idioma].titulo}</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </nav>`;

  if (enVivo) prepararDemo(p);
}

/* ---------- demo en vivo ---------- */

// la app se dibuja a 1280 px de ancho y se escala para caber en el marco,
// así se ve como en una computadora; en pantallas angostas usa su vista móvil
function ajustarEscala() {
  const pantallaEl = document.getElementById("pantalla");
  const marco = document.getElementById("demo-marco");
  if (!pantallaEl || !marco) return;
  const ancho = pantallaEl.clientWidth;
  if (ancho >= 640) {
    const escala = ancho / ANCHO_ESCRITORIO;
    marco.style.width = ANCHO_ESCRITORIO + "px";
    marco.style.height = ALTO_ESCRITORIO + "px";
    marco.style.transform = `scale(${escala})`;
    pantallaEl.style.height = Math.round(ALTO_ESCRITORIO * escala) + "px";
  } else {
    marco.style.width = "100%";
    marco.style.height = "100%";
    marco.style.transform = "none";
    pantallaEl.style.height = "";
  }
}

// avisa a la demo del tema e idioma actuales (el explorador de API los usa)
function enviarPreferencias() {
  const marco = document.getElementById("demo-marco");
  if (!marco || !marco.contentWindow) return;
  try {
    marco.contentWindow.postMessage({ tipo: "mila-preferencias", tema: Mila.tema, idioma: Mila.idioma }, location.origin);
  } catch (e) {}
}

function prepararDemo(p) {
  const marco = document.getElementById("demo-marco");
  const cargando = document.getElementById("demo-cargando");
  ajustarEscala();
  marco.addEventListener("load", () => {
    cargando.classList.add("oculto");
    enviarPreferencias();
  });

  document.getElementById("demo-recargar").addEventListener("click", () => {
    cargando.classList.remove("oculto");
    marco.src = urlDemo(p, destinoDemo);
  });

  // borra los datos que la demo guardó en esta pestaña y la vuelve a abrir
  document.getElementById("demo-reiniciar").addEventListener("click", () => {
    try {
      sessionStorage.removeItem(p.demo.datos);
      localStorage.removeItem(p.demo.datos);
      Object.keys(sessionStorage).filter((k) => k.startsWith("mila-explorador")).forEach((k) => sessionStorage.removeItem(k));
    } catch (e) {}
    cargando.classList.remove("oculto");
    marco.src = "about:blank";
    setTimeout(() => (marco.src = urlDemo(p, destinoDemo)), 50);
  });
}

window.addEventListener("resize", ajustarEscala);
new MutationObserver(enviarPreferencias).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

detalle.addEventListener("click", (e) => {
  const p = proyectos[posicion];

  // acceso rápido: abre la demo en una pantalla o con una cuenta de prueba
  const acceso = e.target.closest("[data-destino]");
  if (acceso) {
    destinoDemo = acceso.dataset.destino;
    mostrarProyecto();
    return;
  }
  if (e.target.closest("[data-capturas]")) {
    verCapturas = true;
    capturaActual = 0;
    mostrarProyecto();
    return;
  }
  if (e.target.closest("[data-volver-demo]")) {
    verCapturas = false;
    mostrarProyecto();
    return;
  }

  // cambiar la captura grande al hacer clic en una miniatura
  const mini = e.target.closest(".miniatura");
  if (!mini || mini.disabled) return;
  capturaActual = Number(mini.dataset.indice);
  document.getElementById("pantalla").innerHTML = pantalla(p);
  document.getElementById("miniaturas").innerHTML = miniaturas(p);
});

// al cambiar de idioma se redibujan los textos, pero la demo que ya está
// abierta se conserva para no perder lo que la persona estaba haciendo
document.addEventListener("idioma-cambiado", () => {
  const escalaVieja = document.getElementById("demo-escala");
  mostrarProyecto();
  const escalaNueva = document.getElementById("demo-escala");
  if (escalaVieja && escalaNueva) {
    escalaNueva.replaceWith(escalaVieja);
    document.getElementById("demo-cargando").classList.add("oculto");
    const p = proyectos[posicion];
    prepararDemo(p);
    document.getElementById("demo-cargando").classList.add("oculto");
    enviarPreferencias();
  }
});
document.getElementById("anio").textContent = new Date().getFullYear();
