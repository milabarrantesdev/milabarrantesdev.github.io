// Mila · vista previa del currículum
// Los botones con [data-cv-visor] abren el CV en una ventana dentro de la
// página. El PDF se dibuja con PDF.js (lib/pdfjs), que se carga solo la
// primera vez que se abre el visor y funciona también en celulares.
// Si algo falla, el enlace sigue abriendo el PDF normal.

(function () {
  "use strict";

  const ARCHIVOS = {
    es: "assets/cv/CV-Camila-Barrantes-ES.pdf",
    en: "assets/cv/CV-Camila-Barrantes-EN.pdf"
  };

  let dialogo = null;
  let idiomaCv = null;
  let pdfjs = null;
  let documentoActual = null;
  let tareaRender = 0;

  const t = (clave) => Mila.t(clave);

  function crearDialogo() {
    dialogo = document.createElement("dialog");
    dialogo.className = "cv-visor";
    dialogo.setAttribute("aria-labelledby", "cv-visor-titulo");
    dialogo.innerHTML = `
      <div class="cv-visor-barra">
        <h2 id="cv-visor-titulo"><i class="fa-solid fa-file-lines" aria-hidden="true"></i> <span data-cv="titulo"></span></h2>
        <div class="cv-visor-idiomas" role="group">
          <button type="button" data-cv-idioma="es">ES</button>
          <button type="button" data-cv-idioma="en">EN</button>
        </div>
        <div class="cv-visor-acciones">
          <a class="cv-visor-boton cv-visor-descargar" data-cv="descargar" download>
            <i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i> <span></span>
          </a>
          <a class="cv-visor-boton cv-visor-icono" data-cv="abrir" target="_blank" rel="noopener">
            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
          </a>
          <button class="cv-visor-boton cv-visor-icono" type="button" data-cv="cerrar">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <div class="cv-visor-hoja" id="cv-visor-hoja" tabindex="0">
        <p class="cv-visor-estado"><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> <span></span></p>
      </div>`;
    document.body.appendChild(dialogo);

    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) dialogo.close();               // clic en el fondo oscuro
      if (e.target.closest('[data-cv="cerrar"]')) dialogo.close();
      const boton = e.target.closest("[data-cv-idioma]");
      if (boton && boton.dataset.cvIdioma !== idiomaCv) cargar(boton.dataset.cvIdioma);
    });
    dialogo.addEventListener("close", () => document.documentElement.classList.remove("cv-abierto"));

    let espera;
    window.addEventListener("resize", () => {
      if (!dialogo.open || !documentoActual) return;
      clearTimeout(espera);
      espera = setTimeout(() => dibujar(documentoActual), 150);
    });
  }

  function textos() {
    dialogo.querySelector('[data-cv="titulo"]').textContent = t("cv.titulo");
    dialogo.querySelector('[data-cv="descargar"] span').textContent = t("cv.descargar");
    const abrir = dialogo.querySelector('[data-cv="abrir"]');
    abrir.title = t("cv.abrir");
    abrir.setAttribute("aria-label", t("cv.abrir"));
    const cerrar = dialogo.querySelector('[data-cv="cerrar"]');
    cerrar.title = t("cv.cerrar");
    cerrar.setAttribute("aria-label", t("cv.cerrar"));
    dialogo.querySelector(".cv-visor-idiomas").setAttribute("aria-label", t("cv.idioma"));
  }

  function estado(clave, icono) {
    const hoja = dialogo.querySelector("#cv-visor-hoja");
    hoja.innerHTML = `<p class="cv-visor-estado"><i class="${icono || "fa-solid fa-circle-notch fa-spin"}" aria-hidden="true"></i> <span>${t(clave)}</span></p>`;
  }

  async function cargarPdfjs() {
    if (pdfjs) return pdfjs;
    const base = document.baseURI;
    pdfjs = await import(new URL("lib/pdfjs/pdf.min.mjs", base).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("lib/pdfjs/pdf.worker.min.mjs", base).href;
    return pdfjs;
  }

  async function cargar(idioma) {
    idiomaCv = idioma;
    const archivo = ARCHIVOS[idioma];
    dialogo.querySelectorAll("[data-cv-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cvIdioma === idioma));
    dialogo.querySelector('[data-cv="descargar"]').href = archivo;
    dialogo.querySelector('[data-cv="abrir"]').href = archivo;
    estado("cv.cargando");
    try {
      const lib = await cargarPdfjs();
      const doc = await lib.getDocument(new URL(archivo, document.baseURI).href).promise;
      if (idiomaCv !== idioma) return;                      // cambiaron de idioma mientras cargaba
      documentoActual = doc;
      await dibujar(doc);
    } catch (e) {
      console.warn("Visor del CV:", e);
      // plan B: el visor de PDF del navegador
      const hoja = dialogo.querySelector("#cv-visor-hoja");
      hoja.innerHTML = `<iframe class="cv-visor-respaldo" src="${archivo}" title="${t("cv.titulo")}"></iframe>`;
    }
  }

  // dibuja cada página en un <canvas> al ancho disponible y nítido en pantallas retina
  async function dibujar(doc) {
    const turno = ++tareaRender;
    const hoja = dialogo.querySelector("#cv-visor-hoja");
    const ancho = Math.min(hoja.clientWidth - 32, 900);
    const paginas = document.createDocumentFragment();
    for (let n = 1; n <= doc.numPages; n++) {
      const pagina = await doc.getPage(n);
      const base = pagina.getViewport({ scale: 1 });
      const escala = ancho / base.width;
      const nitidez = Math.min(window.devicePixelRatio || 1, 2.5);
      const vista = pagina.getViewport({ scale: escala * nitidez });
      const lienzo = document.createElement("canvas");
      lienzo.width = Math.floor(vista.width);
      lienzo.height = Math.floor(vista.height);
      lienzo.style.width = Math.floor(vista.width / nitidez) + "px";
      lienzo.setAttribute("role", "img");
      lienzo.setAttribute("aria-label", `${t("cv.titulo")} · ${t("cv.pagina")} ${n}`);
      await pagina.render({ canvasContext: lienzo.getContext("2d"), viewport: vista }).promise;
      if (turno !== tareaRender) return;                    // hubo otro redibujo después
      paginas.appendChild(lienzo);
    }
    hoja.replaceChildren(paginas);
  }

  function abrir(e) {
    // Ctrl/Cmd + clic o clic del medio: dejar que abra el PDF como siempre
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
    if (typeof HTMLDialogElement !== "function") return;   // navegador muy viejo: abre el PDF
    e.preventDefault();
    if (!dialogo) crearDialogo();
    textos();
    dialogo.showModal();
    document.documentElement.classList.add("cv-abierto");
    const idioma = Mila.idioma === "en" ? "en" : "es";
    if (idioma !== idiomaCv || !documentoActual) cargar(idioma);
    else dibujar(documentoActual);
  }

  document.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-cv-visor]");
    if (boton) abrir(e);
  });

  document.addEventListener("idioma-cambiado", () => {
    if (dialogo) textos();
  });
})();
