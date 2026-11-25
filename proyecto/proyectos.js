// Mila · datos de los proyectos
// Cada proyecto se edita solo aquí; la galería y la página de detalle
// (proyecto.html) se actualizan solas.
//
// Campos:
//  id          -> se usa en el enlace: proyecto.html?id=...
//  icono       -> icono de Font Awesome mientras no haya capturas
//  capturas    -> imágenes; la primera es la portada de la tarjeta
//  repo        -> enlace al repositorio en GitHub
//  demo        -> demo en vivo dentro del portafolio (carpeta demos/):
//                 tipo "app" = la app Angular compilada corriendo de verdad
//                 tipo "api" = explorador para probar los endpoints del backend
//                 accesos = botones de atajo debajo de la ventana
//                 datos = clave del almacenamiento para reiniciar la demo
//                 nota = clave de i18n para el texto debajo de la ventana (opcional)
//  estado      -> "construccion" o "terminado"

const proyectos = [
  {
    id: "focuskids-frontend",
    icono: "fa-solid fa-child-reaching",
    estado: "terminado",
    tecnologias: ["Angular 21", "TypeScript", "Angular Material", "SCSS", "Chart.js", "Leaflet", "Three.js"],
    repo: "https://github.com/mila-proyectos/focuskids-frontend",
    demo: {
      tipo: "app",
      url: "demos/focuskids-frontend/index.html",
      datos: "mila-demo-focuskids",
      accesos: [
        { clave: "inicio", icono: "fa-solid fa-house", destino: "#/" },
        { clave: "padre", icono: "fa-solid fa-people-roof", destino: "?entrar=padre#/auth/login" },
        { clave: "docente", icono: "fa-solid fa-chalkboard-user", destino: "?entrar=docente#/auth/login" },
        { clave: "admin", icono: "fa-solid fa-user-shield", destino: "?entrar=admin#/auth/login" }
      ],
      cuentas: "padre@focuskids.com · docente@focuskids.com · admin@focuskids.com — demo1234"
    },
    capturas: ["assets/proyectos/focuskids-frontend-1.jpg", "assets/proyectos/focuskids-frontend-2.jpg", "assets/proyectos/focuskids-frontend-3.jpg"],
    es: {
      titulo: "FocusKids · Frontend",
      resumen: "Plataforma web de juegos cognitivos para niños con TDAH, con paneles para padres, docentes y administración.",
      proposito: "FocusKids ayuda a niños con TDAH y dificultades de aprendizaje a entrenar la atención, la memoria y el cálculo con 12 juegos que ajustan su dificultad según el desempeño. Padres y docentes siguen el avance con gráficas, alertas, tareas y reportes.",
      rol: "Formé parte de un equipo de 6 personas. Desarrollé la gestión de perfiles de los niños, los juegos Palabras Ocultas y Piezas en Tiempo, el dashboard de progreso para padres y docentes, la configuración de dificultad por nivel del panel de administración y el diseño unificado de las pantallas finales de los juegos.",
      tipo: "Proyecto académico en equipo",
      fecha: "2026"
    },
    en: {
      titulo: "FocusKids · Frontend",
      resumen: "Web platform of cognitive games for children with ADHD, with dashboards for parents, teachers and admins.",
      proposito: "FocusKids helps children with ADHD and learning difficulties train attention, memory and arithmetic through 12 games that adapt their difficulty to each child's performance. Parents and teachers follow progress with charts, alerts, assignments and reports.",
      rol: "I was part of a 6-person team. I built the child profile management, the Hidden Words and Pieces in Time games, the progress dashboard for parents and teachers, the per-level difficulty settings in the admin panel and the unified design of the games' end screens.",
      tipo: "Academic team project",
      fecha: "2026"
    }
  },
  {
    id: "focuskids-backend",
    icono: "fa-solid fa-server",
    estado: "terminado",
    tecnologias: ["Java 21", "Spring Boot", "Spring Security", "JWT", "JPA / Hibernate", "MySQL", "Docker"],
    repo: "https://github.com/mila-proyectos/focuskids-backend",
    demo: {
      tipo: "api",
      url: "demos/explorador/index.html?api=focuskids",
      datos: "mila-demo-focuskids"
    },
    capturas: ["assets/proyectos/focuskids-backend-1.jpg", "assets/proyectos/focuskids-backend-2.jpg"],
    es: {
      titulo: "FocusKids · Backend",
      resumen: "API REST con 121 endpoints que da soporte a los juegos, el progreso y la administración de FocusKids.",
      proposito: "Maneja cuentas con 4 roles y autenticación JWT, perfiles de niños, sesiones de juego con métricas detalladas, un motor que recomienda el nivel de dificultad según el desempeño, alertas de regresión, notificaciones, el calendario del docente y reportes en PDF y Excel.",
      rol: "Programé los endpoints, servicios y entidades de la gestión multi-perfil de la cuenta padre, los juegos Palabras Ocultas y Piezas en Tiempo, el dashboard de progreso y la configuración de dificultad por nivel con registro de auditoría.",
      tipo: "Proyecto académico en equipo",
      fecha: "2026"
    },
    en: {
      titulo: "FocusKids · Backend",
      resumen: "REST API with 121 endpoints that powers FocusKids' games, progress tracking and administration.",
      proposito: "Handles accounts with 4 roles and JWT authentication, child profiles, game sessions with detailed metrics, an engine that recommends the difficulty level based on performance, regression alerts, notifications, the teacher's calendar and PDF and Excel reports.",
      rol: "I programmed the endpoints, services and entities for the parent account's multi-profile management, the Hidden Words and Pieces in Time games, the progress dashboard and the per-level difficulty settings with an audit log.",
      tipo: "Academic team project",
      fecha: "2026"
    }
  },
  {
    id: "crud-frontend",
    icono: "fa-solid fa-table-list",
    estado: "terminado",
    tecnologias: ["Angular 17", "TypeScript", "RxJS", "Reactive Forms", "JWT"],
    repo: "https://github.com/mila-proyectos/lab3_crud_frontend",
    demo: {
      tipo: "app",
      url: "demos/crud-frontend/index.html",
      datos: "mila-demo-crud",
      accesos: [
        { clave: "crudAdmin", icono: "fa-solid fa-user-shield", destino: "?entrar=admin#/productos" },
        { clave: "crudUsuario", icono: "fa-solid fa-user", destino: "?entrar=user#/productos" },
        { clave: "login", icono: "fa-solid fa-right-to-bracket", destino: "?entrar=salir#/login" }
      ],
      cuentas: "admin / admin1234 · user / user1234"
    },
    capturas: ["assets/proyectos/crud-frontend-1.jpg"],
    es: {
      titulo: "CRUD · Frontend",
      resumen: "Aplicación para administrar productos, categorías y usuarios, con inicio de sesión y permisos por rol.",
      proposito: "Interfaz web de un sistema de inventario: listados, formularios para crear y editar, registro de usuarios y pantallas que cambian según el rol. El administrador puede crear, editar y eliminar; un usuario normal solo consulta.",
      rol: "Desarrollo completo e individual: rutas protegidas con guards, un interceptor que agrega el JWT a cada petición, servicios HTTP, formularios reactivos con validaciones y el diseño de todas las pantallas.",
      tipo: "Laboratorio académico individual",
      fecha: "2026"
    },
    en: {
      titulo: "CRUD · Frontend",
      resumen: "App to manage products, categories and users, with login and role-based permissions.",
      proposito: "Web interface for an inventory system: lists, create and edit forms, user sign-up and screens that change with the user's role. Admins can create, edit and delete; regular users can only browse.",
      rol: "Built entirely by me: route guards, an interceptor that adds the JWT to every request, HTTP services, reactive forms with validation and the design of every screen.",
      tipo: "Individual academic lab",
      fecha: "2026"
    }
  },
  {
    id: "crud-backend",
    icono: "fa-solid fa-database",
    estado: "terminado",
    tecnologias: ["Java 21", "Spring Boot 3.5", "Spring Security", "JWT", "JPA / Hibernate", "PostgreSQL", "Gradle", "Docker"],
    repo: "https://github.com/mila-proyectos/tarea1_crud_backend",
    demo: {
      tipo: "api",
      url: "demos/explorador/index.html?api=crud",
      datos: "mila-demo-crud"
    },
    capturas: ["assets/proyectos/crud-backend-1.jpg"],
    es: {
      titulo: "CRUD · Backend",
      resumen: "API REST con Spring Boot para el CRUD de productos y categorías, protegida con JWT y roles.",
      proposito: "Expone 13 endpoints de autenticación, productos, categorías y usuarios. Las contraseñas se guardan cifradas con BCrypt y Spring Security controla qué puede hacer cada rol: cualquier usuario con sesión consulta y solo el administrador modifica.",
      rol: "Desarrollo completo e individual: entidades JPA y repositorios, servicios, controladores REST, generación y validación del JWT, configuración de seguridad y CORS, datos iniciales y la base de datos PostgreSQL con Docker Compose.",
      tipo: "Tarea académica individual",
      fecha: "2026"
    },
    en: {
      titulo: "CRUD · Backend",
      resumen: "Spring Boot REST API for a products and categories CRUD, secured with JWT and roles.",
      proposito: "Exposes 13 endpoints for authentication, products, categories and users. Passwords are stored hashed with BCrypt and Spring Security controls what each role can do: any signed-in user can read and only the admin can make changes.",
      rol: "Built entirely by me: JPA entities and repositories, services, REST controllers, JWT generation and validation, security and CORS configuration, seed data and the PostgreSQL database with Docker Compose.",
      tipo: "Individual academic assignment",
      fecha: "2026"
    }
  },
  {
    id: "huellitas-veterinaria",
    icono: "fa-solid fa-paw",
    estado: "terminado",
    tecnologias: ["HTML", "CSS", "JavaScript", "Módulos ES", "localStorage", "Diseño responsive"],
    repo: "https://github.com/mila-proyectos/VetHuellitas",
    demo: {
      tipo: "app",
      url: "demos/huellitas/index.html",
      datos: "huellitas-datos",
      nota: "det.notaLocal",
      accesos: [
        { clave: "veterinaria", icono: "fa-solid fa-user-doctor", destino: "?entrar=veterinario#/agenda" },
        { clave: "cliente", icono: "fa-solid fa-user", destino: "?entrar=cliente#/inicio" },
        { clave: "login", icono: "fa-solid fa-right-to-bracket", destino: "?entrar=salir#/login" }
      ],
      cuentas: "andrea@huellitas.cr / vet1234 · laura@correo.com / cliente1234"
    },
    capturas: ["assets/proyectos/huellitas-1.jpg", "assets/proyectos/huellitas-2.jpg", "assets/proyectos/huellitas-3.jpg"],
    es: {
      titulo: "Huellitas · Clínica veterinaria",
      resumen: "App web para una veterinaria: citas en línea, mascotas y expediente clínico, con vistas para clientes y veterinarios.",
      proposito: "Los dueños registran a sus mascotas y agendan citas según los horarios libres de cada veterinario. El equipo veterinario lleva la agenda del día, confirma citas, registra consultas y vacunas, y consulta el expediente de cada paciente.",
      rol: "Desarrollo completo e individual: diseño de la interfaz, enrutador por hash, manejo de sesión por rol, formularios con validaciones, reglas de negocio (horarios, citas sin choques, vacunas por vencer) y persistencia de datos en el navegador.",
      tipo: "Proyecto personal",
      fecha: "2026"
    },
    en: {
      titulo: "Huellitas · Veterinary clinic",
      resumen: "Web app for a veterinary clinic: online appointments, pets and medical records, with views for clients and vets.",
      proposito: "Pet owners register their pets and book appointments based on each vet's free time slots. The vet team manages the daily schedule, confirms appointments, records visits and vaccines, and checks each patient's medical record.",
      rol: "Built entirely by me: interface design, hash router, role-based session handling, validated forms, business rules (schedules, no double booking, vaccines due) and in-browser data persistence.",
      tipo: "Personal project",
      fecha: "2026"
    }
  }
];
