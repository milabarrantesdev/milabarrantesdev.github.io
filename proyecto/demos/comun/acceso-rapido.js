/* Mila · acceso rápido a la demo de FocusKids
 * index.html?entrar=padre|docente|admin#/auth/login
 * Llena el formulario de inicio de sesión de la app con la cuenta de
 * ejemplo y lo envía, igual que lo haría una persona.
 */
(function () {
  "use strict";
  const rol = new URLSearchParams(location.search).get("entrar");
  if (!rol || !window.ApiFocusKids) return;
  const cuenta = window.ApiFocusKids.cuentas.find((c) => c.rol.toLowerCase().startsWith(rol.toLowerCase()));
  if (!cuenta) return;

  function escribir(input, valor) {
    input.focus();
    input.value = valor;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("blur", { bubbles: true }));
  }

  let intentos = 0;
  const espera = setInterval(() => {
    const correo = document.querySelector('input[formcontrolname="email"]');
    const clave = document.querySelector('input[formcontrolname="password"]');
    const enviar = document.querySelector('form button[type="submit"]');
    if (correo && clave && enviar) {
      clearInterval(espera);
      escribir(correo, cuenta.email);
      escribir(clave, cuenta.clave);
      setTimeout(() => enviar.click(), 350);
    } else if (++intentos > 80) {
      clearInterval(espera);
    }
  }, 120);
})();
