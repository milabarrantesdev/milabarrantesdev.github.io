// Mila · formulario de contacto, chat de WhatsApp y animación JSON (Lottie)

// =====================================================
// 1. Formulario de contacto con EmailJS
//    Datos de la cuenta de EmailJS (son públicos, están hechos para ir en la página):
// =====================================================
const EMAILJS = {
  publicKey: "k4VADqDGqSdy8mmJs",     // Account → General → Public Key
  serviceId: "service_hse5pbp",     // Email Services → Service ID
  templateId: "template_e5qe4j6"    // Email Templates → Template ID
};

const emailjsListo =
  typeof emailjs !== "undefined" && !Object.values(EMAILJS).some((v) => v.startsWith("TU_"));

if (emailjsListo) {
  emailjs.init({ publicKey: EMAILJS.publicKey });
}

const formulario = document.getElementById("formulario");
const estado = document.getElementById("form-estado");
const botonEnviar = document.getElementById("f-enviar");

function mostrarError(campo, clave) {
  const input = document.getElementById("f-" + campo);
  const error = document.getElementById("e-" + campo);
  error.dataset.clave = clave;
  error.textContent = clave ? Mila.t(clave) : "";
  input.setAttribute("aria-invalid", clave ? "true" : "false");
  return !clave;
}

function validar() {
  const nombre = formulario.nombre.value.trim();
  const correo = formulario.correo.value.trim();
  const mensaje = formulario.mensaje.value.trim();

  const ok = [
    mostrarError("nombre", nombre ? "" : "form.errNombre"),
    mostrarError("correo", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ? "" : "form.errCorreo"),
    mostrarError("mensaje", mensaje.length >= 10 ? "" : "form.errMensaje")
  ];

  if (ok.includes(false)) {
    formulario.querySelector('[aria-invalid="true"]').focus();
    return false;
  }
  return true;
}

function mostrarEstado(clave, tipo) {
  estado.dataset.clave = clave;
  estado.textContent = Mila.t(clave);
  estado.className = "form-estado " + tipo;
}

// si cambian el idioma, los mensajes del formulario también cambian
document.addEventListener("idioma-cambiado", () => {
  if (estado.textContent && estado.dataset.clave) estado.textContent = Mila.t(estado.dataset.clave);
  ["nombre", "correo", "mensaje"].forEach((campo) => {
    const error = document.getElementById("e-" + campo);
    if (error.dataset.clave) error.textContent = Mila.t(error.dataset.clave);
  });
});

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();
  estado.textContent = "";
  estado.dataset.clave = "";

  if (formulario.sitio_web.value) return; // un robot llenó el campo trampa
  if (!validar()) return;

  if (!emailjsListo) {
    mostrarEstado("form.sinConfigurar", "aviso");
    return;
  }

  const textoBoton = botonEnviar.querySelector("span");
  botonEnviar.disabled = true;
  textoBoton.textContent = Mila.t("form.enviando");

  try {
    await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, formulario);
    formulario.reset();
    mostrarEstado("form.ok", "exito");
  } catch (error) {
    console.error("EmailJS:", error);
    mostrarEstado("form.error", "error");
  } finally {
    botonEnviar.disabled = false;
    textoBoton.textContent = Mila.t("form.enviar");
  }
});

// quitar el mensaje de error mientras la persona corrige
["nombre", "correo", "mensaje"].forEach((campo) => {
  document.getElementById("f-" + campo).addEventListener("input", () => mostrarError(campo, ""));
});

// =====================================================
// 2. Chat de WhatsApp
// =====================================================
const TELEFONO = "50688636090";
const waBoton = document.getElementById("wa-boton");
const waPanel = document.getElementById("wa-panel");
const waTexto = document.getElementById("wa-texto");

function abrirChat(abrir) {
  waPanel.hidden = !abrir;
  waBoton.setAttribute("aria-expanded", abrir);
  waBoton.classList.toggle("abierto", abrir);
  if (abrir) waTexto.focus();
}

waBoton.addEventListener("click", () => abrirChat(waPanel.hidden));
document.getElementById("wa-cerrar").addEventListener("click", () => {
  abrirChat(false);
  waBoton.focus();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !waPanel.hidden) {
    abrirChat(false);
    waBoton.focus();
  }
});

document.getElementById("wa-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = waTexto.value.trim() || Mila.t("wa.predeterminado");
  window.open(`https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  waTexto.value = "";
  abrirChat(false);
});

// Enter envía, Shift + Enter hace salto de línea
waTexto.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    document.getElementById("wa-form").requestSubmit();
  }
});

// =====================================================
// 3. Animación web en JSON (Lottie)
//    Se reproduce solo cuando la sección de contacto está en pantalla.
// =====================================================
const contenedorLottie = document.getElementById("animacion-mensaje");

if (typeof lottie !== "undefined" && contenedorLottie) {
  const animacion = lottie.loadAnimation({
    container: contenedorLottie,
    renderer: "svg",
    loop: true,
    autoplay: false,
    path: "assets/animaciones/mensaje.json"
  });

  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (sinMovimiento) {
    animacion.addEventListener("DOMLoaded", () => animacion.goToAndStop(20, true));
  } else {
    new IntersectionObserver(([entrada]) => {
      entrada.isIntersecting ? animacion.play() : animacion.pause();
    }, { threshold: 0.2 }).observe(contenedorLottie);
  }
}


/* Tarjeta de correo: abre Gmail en otra pestaña y copia la dirección */
document.querySelectorAll("[data-correo]").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    const correo = enlace.dataset.correo;
    if (navigator.clipboard) navigator.clipboard.writeText(correo).catch(() => {});
    const pequeno = enlace.querySelector("small");
    if (!pequeno || enlace.dataset.copiando) return;
    enlace.dataset.copiando = "1";
    const texto = (typeof Mila !== "undefined" && Mila.t) ? Mila.t("contacto.copiado") : "Correo copiado";
    pequeno.textContent = "✓ " + texto;
    setTimeout(() => { pequeno.textContent = correo; delete enlace.dataset.copiando; }, 2000);
  });
});
