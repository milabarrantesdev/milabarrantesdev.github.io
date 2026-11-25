/* Mila · bloque "o prueba la demo" en el login de las apps
 * Se agrega debajo del formulario de inicio de sesión (sin tocar el código
 * de la app) y llena el formulario con la cuenta elegida, como lo haría
 * una persona. Se configura antes de cargar este archivo:
 *
 *   window.CuentasDemo = {
 *     ruta: /#\/login/,                    // en qué pantalla aparece
 *     usuario: 'input[formcontrolname="username"]',
 *     clave: 'input[formcontrolname="password"]',
 *     acento: "#4F46E5",                   // color de la app
 *     cuentas: [{ titulo, usuario, clave, icono: "admin" | "usuario" | ... }]
 *   };
 */
(function () {
  "use strict";
  const c = window.CuentasDemo;
  if (!c) return;

  const ICONOS = {
    admin: '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8L15 10"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    padre: '<circle cx="9" cy="7" r="3.2"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><path d="M15 15.2c.6-.2 1.3-.3 2-.3 2.6 0 4 1.7 4 4.6"/>',
    docente: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="M7 9h6M7 12h4"/>',
    veterinario: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>'
  };

  const estilo = document.createElement("style");
  estilo.textContent = `
    .mila-demo { --acento: ${c.acento || "#0F766E"}; width: 100%; margin: 1.1rem 0 0.6rem; font-family: inherit; text-align: left; }
    .mila-demo-separador { display: flex; align-items: center; gap: .7rem; margin-bottom: .8rem; color: #6B7280; font-size: .82rem; }
    .mila-demo-separador::before, .mila-demo-separador::after { content: ""; flex: 1; height: 1px; background: #E5E7EB; }
    .mila-demo-lista { display: grid; gap: .55rem; }
    .mila-demo-cuenta { display: flex; align-items: center; justify-content: flex-start; gap: .8rem; width: 100%; padding: .7rem .9rem; border: 1px solid #E5E7EB; border-radius: 12px;
      background: #FFF; color: #1F2937; font: inherit; text-align: left; cursor: pointer; transition: border-color .15s, background-color .15s; }
    .mila-demo-cuenta:hover, .mila-demo-cuenta:focus-visible { border-color: var(--acento); background: color-mix(in srgb, var(--acento) 7%, #FFF); outline: none; }
    .mila-demo-icono { flex: none; display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%;
      background: color-mix(in srgb, var(--acento) 15%, #FFF); color: var(--acento); }
    .mila-demo-icono svg { width: 1.15rem; height: 1.15rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .mila-demo-texto { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
    .mila-demo-texto strong { font-size: .95rem; font-weight: 700; }
    .mila-demo-texto small { font-size: .78rem; color: #6B7280; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`;
  document.head.appendChild(estilo);

  function panel() {
    const caja = document.createElement("div");
    caja.className = "mila-demo";
    caja.innerHTML = `
      <p class="mila-demo-separador">o prueba la demo</p>
      <div class="mila-demo-lista">${c.cuentas.map((cu, i) => `
        <button type="button" class="mila-demo-cuenta" data-cuenta="${i}">
          <span class="mila-demo-icono"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[cu.icono] || ICONOS.usuario}</svg></span>
          <span class="mila-demo-texto"><strong>${cu.titulo}</strong><small>${cu.usuario} · ${cu.clave}</small></span>
        </button>`).join("")}
      </div>`;
    caja.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cuenta]");
      if (b) entrar(c.cuentas[Number(b.dataset.cuenta)]);
    });
    return caja;
  }

  // escribe en el input como si fuera el teclado (Angular escucha "input")
  function escribir(input, valor) {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    input.focus();
    setter.call(input, valor);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("blur", { bubbles: true }));
  }

  function entrar(cuenta) {
    const usuario = document.querySelector(c.usuario);
    const clave = document.querySelector(c.clave);
    if (!usuario || !clave) return;
    escribir(usuario, cuenta.usuario);
    escribir(clave, cuenta.clave);
    const form = clave.closest("form");
    setTimeout(() => (form.requestSubmit ? form.requestSubmit() : form.querySelector('[type="submit"]').click()), 120);
  }

  // la app dibuja el login cuando quiere: se revisa cada vez que cambia la página
  function revisar() {
    if (!c.ruta.test(location.hash)) return;
    const clave = document.querySelector(c.clave);
    const form = clave && clave.closest("form");
    if (!form || (c.excluir && form.querySelector(c.excluir))) return;
    if (form.nextElementSibling && form.nextElementSibling.classList.contains("mila-demo")) return;
    form.insertAdjacentElement("afterend", panel());
  }

  new MutationObserver(revisar).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("hashchange", revisar);
})();
