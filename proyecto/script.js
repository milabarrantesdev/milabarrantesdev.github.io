
// Mila · mi portafolio

const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ----- menu en celular ----
const navBoton = document.getElementById("nav-boton");
const navLista = document.getElementById("nav-lista");

navBoton.addEventListener("click", () => {
  const abierta = navLista.classList.toggle("abierta");
  navBoton.setAttribute("aria-expanded", abierta);
});

navLista.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    navLista.classList.remove("abierta");
    navBoton.setAttribute("aria-expanded", "false");
  });
});

// ----enlace activo según la sección visible -----
const enlaces = document.querySelectorAll(".nav-enlace");
const secciones = document.querySelectorAll("main section[id]");

const observadorSecciones = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      enlaces.forEach((enlace) => {
        enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + entrada.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });

secciones.forEach((seccion) => observadorSecciones.observe(seccion));

// --- efecto de escritura en la terminal ----
// las frases vienen de i18n.js, así cambian con el idioma
const escritura = document.getElementById("escritura");
let frase = 0;
let letra = Mila.t("terminal.frases")[0].length;
let borrando = true;

function escribir() {
  const frases = Mila.t("terminal.frases");
  const texto = frases[frase];

  if (borrando) {
    letra--;
    if (letra <= 0) {
      letra = 0;
      borrando = false;
      frase = (frase + 1) % frases.length;
    }
  } else {
    letra++;
    if (letra >= texto.length) {
      borrando = true;
      escritura.textContent = texto;
      setTimeout(escribir, 1800); // pausa con la frase completa
      return;
    }
  }

  escritura.textContent = frases[frase].slice(0, letra);
  setTimeout(escribir, borrando ? 40 : 85);
}

if (!reducirMovimiento) {
  setTimeout(escribir, 2500); // empieza mostrando la primera frase
}

// al cambiar de idioma, la terminal vuelve a la primera frase
document.addEventListener("idioma-cambiado", () => {
  const primera = Mila.t("terminal.frases")[0];
  frase = 0;
  letra = primera.length;
  borrando = true;
  escritura.textContent = primera;
});

// ---- tarjetas de proyectos (desde proyectos.js) -----
const carrusel = document.getElementById("carrusel");
const puntos = document.getElementById("puntos");

function crearTarjetas() {
  const idioma = Mila.idioma;
  carrusel.innerHTML = proyectos.map((p) => {
    const info = p[idioma];
    const estado = Mila.t(p.estado === "terminado" ? "estado.terminado" : "estado.construccion");
    const imagen = p.capturas.length
      ? `<img src="${p.capturas[0]}" alt="" loading="lazy">`
      : `<i class="${p.icono}" aria-hidden="true"></i>`;

    // cada tarjeta abre la página de detalle en una pestaña nueva
    return `
      <a class="proyecto" href="proyecto.html?id=${p.id}" target="_blank" rel="noopener"
         aria-label="${Mila.t("proy.verDetalles")} ${info.titulo} ${Mila.t("proy.nuevaPestana")}">
        <div class="proyecto-imagen">${imagen}</div>
        <div class="proyecto-cuerpo">
          <span class="estado">${estado}</span>
          <h3>${info.titulo}</h3>
          <p>${info.resumen}</p>
          <ul class="proyecto-tecnologias" aria-label="${Mila.t("proy.tecnologias")}">
            ${p.tecnologias.map((t) => `<li>${t}</li>`).join("")}
          </ul>
          <span class="proyecto-flecha" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
        </div>
      </a>`;
  }).join("");

  puntos.innerHTML = proyectos.map(() => "<span></span>").join("");
  actualizarPuntos();
}

// ---- carrusel de proyectos -----
function anchoPaso() {
  const tarjeta = carrusel.querySelector(".proyecto");
  const gap = parseFloat(getComputedStyle(carrusel).columnGap) || 0;
  return tarjeta ? tarjeta.offsetWidth + gap : 1;
}

function actualizarPuntos() {
  const indice = Math.round(carrusel.scrollLeft / anchoPaso());
  puntos.querySelectorAll("span").forEach((punto, i) => {
    punto.classList.toggle("activo", i === indice);
  });
}

function mover(direccion) {
  const final = carrusel.scrollWidth - carrusel.clientWidth;
  if (direccion > 0 && carrusel.scrollLeft >= final - 5) {
    carrusel.scrollTo({ left: 0 });          // vuelve al inicio
  } else if (direccion < 0 && carrusel.scrollLeft <= 5) {
    carrusel.scrollTo({ left: final });      // va al final
  } else {
    carrusel.scrollBy({ left: direccion * anchoPaso() });
  }
}

crearTarjetas();
document.addEventListener("idioma-cambiado", crearTarjetas);

document.getElementById("anterior").addEventListener("click", () => mover(-1));
document.getElementById("siguiente").addEventListener("click", () => mover(1));
carrusel.addEventListener("scroll", actualizarPuntos, { passive: true });
carrusel.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") mover(1);
  if (e.key === "ArrowLeft") mover(-1);
});

// ---- animación de entrada de las secciones ----
const elementos = document.querySelectorAll(".seccion .contenedor");

if (!reducirMovimiento && "IntersectionObserver" in window) {
  elementos.forEach((el) => el.classList.add("revelar"));

  const observadorRevelar = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observadorRevelar.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach((el) => observadorRevelar.observe(el));
}

// ---- botón para volver arriba ----
// aparece cuando ya se bajó más de media pantalla
const botonArriba = document.getElementById("arriba");

function revisarBotonArriba() {
  botonArriba.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6);
}

window.addEventListener("scroll", revisarBotonArriba, { passive: true });
revisarBotonArriba();

// ---- año actual en el pie de pagina ----
document.getElementById("anio").textContent = new Date().getFullYear();
