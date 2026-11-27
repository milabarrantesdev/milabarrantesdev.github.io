// Mila · idioma (español / inglés) y tema (oscuro / claro)
// Se usa en index.html y en proyecto.html.
//
// Cómo funciona:
//  - data-i18n="clave"        -> cambia el texto del elemento
//  - data-i18n-html="clave"   -> cambia el HTML (para textos con <span> o <br>)
//  - data-i18n-attr="aria-label:clave|content:otra" -> cambia atributos
// La preferencia se guarda en el navegador (localStorage).

const textos = {
  es: {
    "meta.titulo": "Mila · Mi portafolio profesional",
    "meta.desc": "Mi portafolio profesional, estudiante de Ingeniería de Software en la Universidad CENFOTEC. Ideas convertidas en código.",

    // menú y controles
    "nav.logo": "Mila, ir al inicio",
    "nav.menu": "Menú",
    "nav.principal": "Menú principal",
    "nav.inicio": "Inicio",
    "nav.perfil": "Perfil",
    "nav.valores": "Valores",
    "nav.habilidades": "Habilidades",
    "nav.experiencia": "Experiencia",
    "nav.proyectos": "Proyectos",
    "nav.contacto": "Contacto",
    "idioma.boton": "EN",
    "idioma.label": "Switch to English",
    "tema.aClaro": "Activar modo claro",
    "tema.aOscuro": "Activar modo oscuro",
    "arriba": "Volver al inicio de la página",

    // portada
    "portada.slogan": "Ideas convertidas en <span>código</span>",
    "portada.titulo": "Hola, soy <span>Camila Barrantes</span>",
    "portada.carrera": "Ingeniera de Software. <br>Desarrollo aplicaciones web funcionales y fáciles de usar.",
    "terminal.label": "Mensaje de bienvenida",
    "terminal.frases": ["ideas convertidas en código", "escribiendo código...", "aprendiendo cada día", "lista para nuevos retos"],
    "franja.label": "Herramientas tecnológicas",

    // perfil
    "perfil.titulo": "Desarrolladora en <span>constante aprendizaje</span>",
    "perfil.p1": "Desarrolladora de software junior con experiencia en desarrollo, pruebas de software y validación de seguridad de aplicaciones. Me caracterizo por mi capacidad para adaptarme a nuevas herramientas, resolver problemas y participar en la creación de nuevas funcionalidades.",
    "perfil.p2": "Me considero una persona responsable, comprometida y con muchas ganas de seguir aprendiendo. Me gusta trabajar en equipo, tener buena comunicación y preguntar cuando no conozco algo.",
    "logro.1": "Inicio en Ingeniería de Software",
    "logro.2": "Primer trabajo en desarrollo de software",
    "logro.3": "Proyectos en la galería",

    // misión, visión y valores
    "valores.etiqueta": "Misión, visión y valores",
    "valores.titulo": "Lo que me guía como profesional",
    "mision.titulo": "Misión",
    "mision.texto": "Desarrollar aplicaciones web funcionales, seguras y fáciles de usar, aplicando buenas prácticas de programación y adaptándome a las tecnologías que requiera cada proyecto, para ayudar a la empresa a mejorar sus procesos y fortalecer su presencia digital.",
    "vision.titulo": "Visión",
    "vision.texto": "Ser una ingeniera de software reconocida por crear soluciones digitales confiables e innovadoras, que impulsen la transformación digital de la empresa y generen valor a mediano y largo plazo.",
    "valor.1.t": "Responsabilidad",
    "valor.1.p": "Cumplo con las tareas y fechas acordadas, y entrego un trabajo revisado y bien hecho.",
    "valor.2.t": "Honestidad",
    "valor.2.p": "Comunico con claridad el avance real de mi trabajo, los errores y lo que todavía no sé.",
    "valor.3.t": "Humildad",
    "valor.3.p": "Acepto las recomendaciones de mi equipo y pido ayuda cuando la necesito para aprender más rápido.",
    "valor.4.t": "Paciencia",
    "valor.4.p": "Enfrento los errores y problemas del código con calma, buscando la causa antes de hacer cambios.",
    "valor.5.t": "Respeto",
    "valor.5.p": "Valoro las ideas y el tiempo de mis compañeros, y escribo código que otras personas puedan entender y mantener.",

    // habilidades
    "hab.titulo": "Tecnologías con las que trabajo",
    "hab.sub": "Cada una la he aplicado en proyectos de la carrera o del trabajo.",
    "hab.lenguajes": "Lenguajes",
    "hab.web": "Desarrollo web",
    "hab.herramientas": "Herramientas",
    "hab.blandas": "Habilidades blandas",
    "blanda.1": "Adaptabilidad",
    "blanda.2": "Resolución de problemas",
    "blanda.3": "Trabajo en equipo",
    "blanda.4": "Comunicación",

    // experiencia
    "exp.titulo": "Mi camino en la tecnología",
    "exp.sub": "Lo que he ido aprendiendo en el trabajo y en la universidad.",
    "exp.1.fecha": "Nov 2024 · actualidad",
    "exp.1.t": "Ingeniera de Desarrollo de Software",
    "exp.1.lugar": "Infinite Computer Solutions",
    "exp.1.p": "Apoyo en el desarrollo y las pruebas de software de proyectos de parsers, análisis de seguridad de aplicaciones con Fortify y control de versiones con Git, dentro de flujos de trabajo con Jenkins y Sonatype.",
    "exp.2.fecha": "May 2023 · actualidad",
    "exp.2.t": "Ingeniería de Software",
    "exp.2.p": "Cursos de pruebas de software, SQL, fundamentos de programación y de bases de datos, aplicados en proyectos universitarios de desarrollo web y aplicaciones.",

    // proyectos
    "proy.titulo": "Trabajos que he desarrollado",
    "proy.sub": "Haz clic en un proyecto para ver sus detalles: propósito, tecnologías y mi participación.",
    "proy.anterior": "Proyecto anterior",
    "proy.siguiente": "Proyecto siguiente",
    "proy.carrusel": "Carrusel de proyectos",
    "proy.verDetalles": "Ver detalles de",
    "proy.nuevaPestana": "(se abre en una pestaña nueva)",
    "estado.construccion": "En construcción",
    "estado.terminado": "Terminado",

    // contacto
    "contacto.titulo": "¿Buscas sumar a alguien a tu equipo?",
    "contacto.sub": "Escríbeme por el formulario o por cualquiera de estos medios. Te respondo lo antes posible.",
    "contacto.correo": "Correo",
    "contacto.copiado": "Correo copiado",


    // CV, formulario y chat de WhatsApp
    "cv.descargar": "Descargar CV",
    "cv.archivo": "assets/cv/CV-Camila-Barrantes-ES.pdf",
    "cv.label": "Descargar mi currículum en PDF",
    "cv.ver": "Ver CV",
    "cv.verLabel": "Ver mi currículum",
    "cv.titulo": "Currículum · Camila Barrantes",
    "cv.abrir": "Abrir el PDF en una pestaña nueva",
    "cv.cerrar": "Cerrar",
    "cv.idioma": "Idioma del currículum",
    "cv.cargando": "Cargando el currículum…",
    "cv.pagina": "página",
    "form.titulo": "Envíame un mensaje",
    "form.nombre": "Nombre",
    "form.correo": "Correo electrónico",
    "form.asunto": "Asunto",
    "form.mensaje": "Mensaje",
    "form.phNombre": "Tu nombre",
    "form.phCorreo": "tu@correo.com",
    "form.phAsunto": "Oportunidad laboral, entrevista...",
    "form.phMensaje": "Cuéntame en qué te puedo ayudar",
    "form.enviar": "Enviar mensaje",
    "form.enviando": "Enviando...",
    "form.ok": "¡Gracias! Tu mensaje se envió. Te responderé pronto.",
    "form.error": "No se pudo enviar el mensaje. Intenta de nuevo o escríbeme a mila.barrantes.dev@gmail.com.",
    "form.sinConfigurar": "El formulario todavía no está conectado. Mientras tanto, escríbeme a mila.barrantes.dev@gmail.com.",
    "form.errNombre": "Escribe tu nombre.",
    "form.errCorreo": "Escribe un correo válido.",
    "form.errMensaje": "El mensaje debe tener al menos 10 caracteres.",
    "wa.abrir": "Abrir chat de WhatsApp",
    "wa.cerrar": "Cerrar chat",
    "wa.estado": "Normalmente responde en unas horas",
    "wa.saludo": "¡Hola! 👋 Soy Camila. ¿En qué te puedo ayudar?",
    "wa.ph": "Escribe tu mensaje...",
    "wa.enviar": "Abrir en WhatsApp",
    "wa.predeterminado": "¡Hola Camila! Vi tu portafolio y me gustaría conversar contigo.",
    "proy.tecnologias": "Tecnologías",

    "pie.slogan": "Ideas convertidas en código",

    // página de detalle del proyecto
    "det.volver": "Volver al portafolio",
    "det.vista": "Vista previa próximamente",
    "det.capturas": "Capturas del proyecto",
    "det.captura": "Captura",
    "det.ficha": "Especificaciones del proyecto",
    "det.proposito": "Propósito",
    "det.rol": "Mi rol",
    "det.tecnologias": "Tecnologías",
    "det.tipo": "Tipo",
    "det.fecha": "Fecha",
    "det.estado": "Estado",
    "det.codigo": "Ver código",
    "det.demo": "Ver demo",
    "det.pronto": "Próximamente",
    "det.anterior": "Anterior",
    "det.siguiente": "Siguiente",
    "det.noEncontrado": "No encontré ese proyecto.",
    "det.noEncontradoSub": "Puede que el enlace esté incompleto. Vuelve al portafolio para ver todos los proyectos.",
    "perfil.fotoAlt": "Retrato de Camila Barrantes Ugalde",
    "det.enVivo": "Demo en vivo",
    "det.cargando": "Cargando la demo…",
    "det.recargar": "Recargar la demo",
    "det.reiniciar": "Reiniciar datos",
    "det.pantallaCompleta": "Abrir en pantalla completa",
    "det.capturasVer": "Capturas",
    "det.notaApp": "Es la app real compilada y funcionando. El backend se simula en tu navegador con datos de ejemplo, así que puedes navegar, crear y editar sin afectar nada.",
    "det.notaApi": "Prueba los endpoints como en Swagger: inicia sesión para obtener un JWT y envía peticiones. Las reglas de seguridad y las respuestas siguen el código Spring Boot; los datos son de ejemplo.",
    "det.cuentas": "Cuentas de prueba",
    "det.notaLocal": "Es la app funcionando de verdad. Guarda los datos en tu navegador, así que puedes agendar citas, registrar mascotas y consultas; el botón de la escoba vuelve a los datos de ejemplo.",
    "acceso.inicio": "Página de inicio",
    "acceso.padre": "Entrar como padre",
    "acceso.docente": "Entrar como docente",
    "acceso.admin": "Entrar como admin",
    "acceso.crudAdmin": "Entrar como admin",
    "acceso.crudUsuario": "Entrar como usuario",
    "acceso.login": "Pantalla de login",
    "acceso.veterinaria": "Entrar como veterinaria",
    "acceso.cliente": "Entrar como cliente"
  },

  en: {
    "meta.titulo": "Mila · My professional portfolio",
    "meta.desc": "My professional portfolio. Software Engineering student at Universidad CENFOTEC. Ideas turned into code.",

    "nav.logo": "Mila, go to top",
    "nav.menu": "Menu",
    "nav.principal": "Main menu",
    "nav.inicio": "Home",
    "nav.perfil": "Profile",
    "nav.valores": "Values",
    "nav.habilidades": "Skills",
    "nav.experiencia": "Experience",
    "nav.proyectos": "Projects",
    "nav.contacto": "Contact",
    "idioma.boton": "ES",
    "idioma.label": "Cambiar a español",
    "tema.aClaro": "Switch to light mode",
    "tema.aOscuro": "Switch to dark mode",
    "arriba": "Back to top of the page",

    "portada.slogan": "Ideas turned into <span>code</span>",
    "portada.titulo": "Hi, I'm <span>Camila Barrantes</span>",
    "portada.carrera": "Software Engineer. <br>I build functional, easy-to-use web applications.",
    "terminal.label": "Welcome message",
    "terminal.frases": ["ideas turned into code", "writing code...", "learning every day", "ready for new challenges"],
    "franja.label": "Tech tools",

    "perfil.titulo": "A developer who is <span>always learning</span>",
    "perfil.p1": "Junior software developer with experience in software development, software testing and application security validation. I adapt quickly to new tools, enjoy solving problems and take part in creating new features.",
    "perfil.p2": "I'm responsible, committed and eager to keep learning. I enjoy teamwork, clear communication and asking questions when there's something I don't know.",
    "logro.1": "Started Software Engineering",
    "logro.2": "First job in software development",
    "logro.3": "Projects in the gallery",

    "valores.etiqueta": "Mission, vision and values",
    "valores.titulo": "What guides me as a professional",
    "mision.titulo": "Mission",
    "mision.texto": "To build functional, secure and easy-to-use web applications, applying good programming practices and adapting to the technologies each project requires, helping the company improve its processes and strengthen its digital presence.",
    "vision.titulo": "Vision",
    "vision.texto": "To be a software engineer recognized for creating reliable and innovative digital solutions that drive the company's digital transformation and create value in the medium and long term.",
    "valor.1.t": "Responsibility",
    "valor.1.p": "I meet agreed tasks and deadlines, and deliver work that is reviewed and well done.",
    "valor.2.t": "Honesty",
    "valor.2.p": "I clearly communicate the real progress of my work, my mistakes and what I don't know yet.",
    "valor.3.t": "Humility",
    "valor.3.p": "I welcome my team's feedback and ask for help when I need it, so I learn faster.",
    "valor.4.t": "Patience",
    "valor.4.p": "I face bugs and code problems calmly, looking for the root cause before making changes.",
    "valor.5.t": "Respect",
    "valor.5.p": "I value my teammates' ideas and time, and I write code that other people can understand and maintain.",

    "hab.titulo": "Technologies I work with",
    "hab.sub": "I've used each of them in university or work projects.",
    "hab.lenguajes": "Languages",
    "hab.web": "Web development",
    "hab.herramientas": "Tools",
    "hab.blandas": "Soft skills",
    "blanda.1": "Adaptability",
    "blanda.2": "Problem solving",
    "blanda.3": "Teamwork",
    "blanda.4": "Communication",

    "exp.titulo": "My path in tech",
    "exp.sub": "What I've been learning at work and at university.",
    "exp.1.fecha": "Nov 2024 · present",
    "exp.1.t": "Software Development Engineer",
    "exp.1.lugar": "Infinite Computer Solutions",
    "exp.1.p": "Supporting software development and testing on parser projects, running application security analysis with Fortify and using Git for version control, within workflows that use Jenkins and Sonatype.",
    "exp.2.fecha": "May 2023 · present",
    "exp.2.t": "Software Engineering",
    "exp.2.p": "Courses in software testing, SQL, programming and database fundamentals, applied in university web and application projects.",

    "proy.titulo": "Work I have built",
    "proy.sub": "Click a project to see its details: purpose, technologies and my role.",
    "proy.anterior": "Previous project",
    "proy.siguiente": "Next project",
    "proy.carrusel": "Projects carousel",
    "proy.verDetalles": "See details of",
    "proy.nuevaPestana": "(opens in a new tab)",
    "estado.construccion": "In progress",
    "estado.terminado": "Finished",

    "contacto.titulo": "Looking to add someone to your team?",
    "contacto.sub": "Write to me through the form or any of these channels. I'll get back to you as soon as I can.",
    "contacto.correo": "Email",
    "contacto.copiado": "Email copied",


    "cv.descargar": "Download CV",
    "cv.archivo": "assets/cv/CV-Camila-Barrantes-EN.pdf",
    "cv.label": "Download my resume as PDF",
    "cv.ver": "View CV",
    "cv.verLabel": "View my resume",
    "cv.titulo": "Resume · Camila Barrantes",
    "cv.abrir": "Open the PDF in a new tab",
    "cv.cerrar": "Close",
    "cv.idioma": "Resume language",
    "cv.cargando": "Loading the resume…",
    "cv.pagina": "page",
    "form.titulo": "Send me a message",
    "form.nombre": "Name",
    "form.correo": "Email",
    "form.asunto": "Subject",
    "form.mensaje": "Message",
    "form.phNombre": "Your name",
    "form.phCorreo": "you@email.com",
    "form.phAsunto": "Job opportunity, interview...",
    "form.phMensaje": "Tell me how I can help",
    "form.enviar": "Send message",
    "form.enviando": "Sending...",
    "form.ok": "Thank you! Your message was sent. I'll reply soon.",
    "form.error": "The message couldn't be sent. Try again or email me at mila.barrantes.dev@gmail.com.",
    "form.sinConfigurar": "The form isn't connected yet. Meanwhile, email me at mila.barrantes.dev@gmail.com.",
    "form.errNombre": "Please enter your name.",
    "form.errCorreo": "Please enter a valid email.",
    "form.errMensaje": "The message must be at least 10 characters long.",
    "wa.abrir": "Open WhatsApp chat",
    "wa.cerrar": "Close chat",
    "wa.estado": "Usually replies within a few hours",
    "wa.saludo": "Hi! 👋 I'm Camila. How can I help you?",
    "wa.ph": "Type your message...",
    "wa.enviar": "Open in WhatsApp",
    "wa.predeterminado": "Hi Camila! I saw your portfolio and I'd like to talk with you.",
    "proy.tecnologias": "Technologies",

    "pie.slogan": "Ideas turned into code",

    "det.volver": "Back to portfolio",
    "det.vista": "Preview coming soon",
    "det.capturas": "Project screenshots",
    "det.captura": "Screenshot",
    "det.ficha": "Project specifications",
    "det.proposito": "Purpose",
    "det.rol": "My role",
    "det.tecnologias": "Technologies",
    "det.tipo": "Type",
    "det.fecha": "Date",
    "det.estado": "Status",
    "det.codigo": "View code",
    "det.demo": "View demo",
    "det.pronto": "Coming soon",
    "det.anterior": "Previous",
    "det.siguiente": "Next",
    "det.noEncontrado": "I couldn't find that project.",
    "det.noEncontradoSub": "The link may be incomplete. Go back to the portfolio to see all projects.",
    "perfil.fotoAlt": "Portrait of Camila Barrantes Ugalde",
    "det.enVivo": "Live demo",
    "det.cargando": "Loading the demo…",
    "det.recargar": "Reload the demo",
    "det.reiniciar": "Reset data",
    "det.pantallaCompleta": "Open full screen",
    "det.capturasVer": "Screenshots",
    "det.notaApp": "This is the real app, compiled and running. The backend is simulated in your browser with sample data, so you can browse, create and edit without breaking anything.",
    "det.notaApi": "Try the endpoints like in Swagger: sign in to get a JWT and send requests. Security rules and responses follow the Spring Boot code; the data is sample data.",
    "det.cuentas": "Test accounts",
    "det.notaLocal": "This is the real, working app. It stores data in your browser, so you can book appointments and add pets and visits; the broom button restores the sample data.",
    "acceso.inicio": "Home page",
    "acceso.padre": "Sign in as parent",
    "acceso.docente": "Sign in as teacher",
    "acceso.admin": "Sign in as admin",
    "acceso.crudAdmin": "Sign in as admin",
    "acceso.crudUsuario": "Sign in as user",
    "acceso.login": "Login screen",
    "acceso.veterinaria": "Sign in as vet",
    "acceso.cliente": "Sign in as client"
  }
};

function leerPreferencia(clave, porDefecto) {
  try {
    return localStorage.getItem(clave) || porDefecto;
  } catch (e) {
    return porDefecto;
  }
}

function guardarPreferencia(clave, valor) {
  try {
    localStorage.setItem(clave, valor);
  } catch (e) { /* sin almacenamiento: solo dura mientras la página esté abierta */ }
}

const Mila = {
  idioma: leerPreferencia("mila-idioma", "es"),
  tema: leerPreferencia("mila-tema", "oscuro"),

  // devuelve el texto en el idioma actual (si falta, usa el español)
  t(clave) {
    const valor = textos[this.idioma][clave];
    return valor !== undefined ? valor : textos.es[clave];
  },

  aplicarIdioma() {
    document.documentElement.lang = this.idioma;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split("|").forEach((par) => {
        const [atributo, clave] = par.split(":");
        el.setAttribute(atributo, this.t(clave));
      });
    });

    const boton = document.getElementById("boton-idioma");
    if (boton) {
      boton.querySelector("span").textContent = this.t("idioma.boton");
      boton.setAttribute("aria-label", this.t("idioma.label"));
      boton.title = this.t("idioma.label");
    }
    this.actualizarBotonTema();

    document.dispatchEvent(new CustomEvent("idioma-cambiado"));
  },

  cambiarIdioma() {
    this.idioma = this.idioma === "es" ? "en" : "es";
    guardarPreferencia("mila-idioma", this.idioma);
    this.aplicarIdioma();
  },

  aplicarTema() {
    document.documentElement.dataset.tema = this.tema;
    this.actualizarBotonTema();
  },

  actualizarBotonTema() {
    const boton = document.getElementById("boton-tema");
    if (!boton) return;
    const oscuro = this.tema === "oscuro";
    // el icono muestra el modo al que se va a cambiar
    boton.querySelector("i").className = oscuro ? "fa-solid fa-sun" : "fa-solid fa-moon";
    const texto = this.t(oscuro ? "tema.aClaro" : "tema.aOscuro");
    boton.setAttribute("aria-label", texto);
    boton.title = texto;
  },

  cambiarTema() {
    this.tema = this.tema === "oscuro" ? "claro" : "oscuro";
    guardarPreferencia("mila-tema", this.tema);
    this.aplicarTema();
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Mila.aplicarTema();
  Mila.aplicarIdioma();

  const botonIdioma = document.getElementById("boton-idioma");
  const botonTema = document.getElementById("boton-tema");
  if (botonIdioma) botonIdioma.addEventListener("click", () => Mila.cambiarIdioma());
  if (botonTema) botonTema.addEventListener("click", () => Mila.cambiarTema());
});
