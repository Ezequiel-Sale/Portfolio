export interface ProjectLink {
  label: string;
  href: string;
}

/** Tamaño real (ancho, alto) de cada imagen de /public/assets/work, para respetar su proporción. */
export const imageSizes: Record<string, [number, number]> = {
  "/assets/work/thumb1.gif": [562, 248],
  "/assets/work/thumb2.gif": [648, 286],
  "/assets/work/thumb3.gif": [574, 254],
  "/assets/work/thumb4.gif": [964, 412],
  "/assets/work/thumb5.gif": [432, 194],
  "/assets/work/thumb6.png": [1919, 920],
  "/assets/work/thumb7.png": [1892, 906],
  "/assets/work/vortex-dashboard.png": [1912, 902],
  "/assets/work/vortex-tienda.webp": [1901, 904],
  "/assets/work/jarvis-tele.webp": [1180, 800],
  "/assets/work/jarvis-portada.webp": [1180, 590],
  "/assets/work/jarvis-inicio.webp": [1180, 926],
  "/assets/work/jarvis-rutinas.webp": [1180, 926],
  "/assets/work/jarvis-sistema.webp": [1180, 926],
  "/assets/work/jarvis-ajustes.webp": [1180, 926],
};

export const sizeOf = (src: string): [number, number] => imageSizes[src] ?? [1600, 800];

export interface Project {
  slug: string;
  title: string;
  category: "Full Stack" | "Front-end" | "IA local";
  context: string; // empresa o formación
  period?: string;
  summary: string; // una línea de valor para las tarjetas
  description: string; // párrafo para la página de detalle
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  links: ProjectLink[];
  status?: string;
  metrics?: { value: string; label: string }[];
  featured?: boolean; // tarjeta grande en la Home
  home?: boolean; // aparece en la grilla de la Home
}

export const projects: Project[] = [
  {
    slug: "unidrop",
    title: "Unidrop",
    category: "Full Stack",
    context: "Unistore",
    period: "2025–2026",
    status: "En producción",
    summary:
      "Plataforma de dropshipping para emprendedores: venden sin gestionar inventario ni logística. Desarrollé el flujo integral de órdenes, pagos con TaloPay, sincronización automática de stock y precios, y las integraciones con Mercado Libre y Tienda Nube.",
    description:
      "Unidrop es una plataforma de dropshipping en producción que permite a emprendedores comercializar productos sin gestionar inventario ni logística propia. Como Full Stack Developer en Unistore participé en el desarrollo y mantenimiento de la plataforma, trabajando con Scrum, Pull Requests y revisión de código en un equipo remoto.",
    highlights: [
      "Flujo integral de órdenes: recepción desde marketplaces, validación de stock en depósito, órdenes de venta, pagos, facturación y envíos.",
      "Integración de TaloPay para pagos de órdenes y suscripciones, con webhooks y validación de pagos acreditados.",
      "Sincronización automática de stock y precios con Mercado Libre y Tienda Nube mediante Cron Jobs.",
      "Vinculación de aplicaciones de Mercado Libre y Tienda Nube: tokens, importación de productos y asociación por SKU.",
      "Backoffice logístico y sistema de devoluciones de Mercado Libre por webhooks.",
      "Módulos de usuarios, productos, suscripciones, autenticación JWT y panel administrativo.",
    ],
    metrics: [
      { value: "5.000+", label: "usuarios" },
      { value: "4.000+", label: "tiendas en Tienda Nube" },
      { value: "2.500+", label: "cuentas de Mercado Libre" },
    ],
    stack: ["NestJS", "Next.js", "TypeScript", "Prisma", "PostgreSQL", "WebSockets", "AWS EC2"],
    image: "/assets/work/thumb7.png",
    imageAlt: "Captura de Unidrop",
    links: [{ label: "Visitar sitio", href: "https://www.unidrop.com.ar/" }],
    featured: true,
  },
  {
    slug: "gestion-gimnasios",
    title: "Gestión de gimnasios",
    category: "Full Stack",
    context: "Henry · proyecto final grupal",
    period: "Jul 2024",
    summary:
      "Plataforma con roles de admin, profesor y alumno: planes, pagos con Mercado Pago, rutinas personalizadas y acceso por código QR.",
    description:
      "Aplicación para administrar gimnasios con tres roles. El administrador gestiona profesores, planes, usuarios y pagos, y valida el ingreso leyendo el código QR de cada alumno. Los profesores ven sus horarios y alumnos y les cargan rutinas personalizadas. Los alumnos se registran (también con Google), eligen profesor y horario, pagan en efectivo o con Mercado Pago y acceden con su QR mientras su plan esté activo.",
    highlights: [
      "Panel administrativo: usuarios, profesores, pagos, filtros y control de acceso por QR.",
      "Panel de profesores con alumnos, horarios y rutinas personalizadas.",
      "Autenticación con Google e integración de pagos con Mercado Pago.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "NestJS", "PostgreSQL", "TypeORM"],
    image: "/assets/work/thumb1.gif",
    imageAlt: "Captura de la app de gestión de gimnasios",
    links: [
      { label: "Demo", href: "https://pf-henry-front-rouge.vercel.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/PF-HENRY-FRONT" },
    ],
    home: true,
  },
  {
    slug: "ecommerce-vortex",
    title: "E-commerce Full Stack",
    category: "Full Stack",
    context: "Vortex · experiencia académica",
    period: "Dic 2024 – Feb 2025",
    status: "Demo próximamente",
    summary:
      "Panel administrativo con proveedores, descuentos y reportes de ventas; checkout con Mercado Pago, seguimiento de envíos y chat en tiempo real con WebSockets.",
    description:
      "E-commerce completo desarrollado en Vortex junto al curso avanzado de NestJS. Incluye tienda con catálogo, filtros por categoría y marca, carrito y checkout, y un panel administrativo con métricas, reportes descargables, proveedores, compras, descuentos y entregas.",
    highlights: [
      "Panel administrativo: usuarios, productos, proveedores, descuentos y reportes de ventas.",
      "Carrito, checkout e integración con Mercado Pago.",
      "Seguimiento de envíos y chat en tiempo real con WebSockets.",
      "Autenticación con Google y correo, recuperación de contraseña y perfiles.",
      "Automatizaciones con Cron Jobs, generación de PDFs y notificaciones por correo.",
    ],
    stack: ["NestJS", "Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "WebSockets"],
    image: "/assets/work/vortex-tienda.webp",
    imageAlt: "Captura de la tienda del e-commerce de Vortex",
    gallery: [
      { src: "/assets/work/vortex-tienda.webp", alt: "Tienda con catálogo y categorías" },
      { src: "/assets/work/vortex-dashboard.png", alt: "Dashboard administrativo con métricas y reportes" },
    ],
    links: [
      { label: "Frontend", href: "https://github.com/Ezequiel-Sale/Front-e-commerce-Vortex" },
      { label: "Backend", href: "https://github.com/Ezequiel-Sale/Proyecto-final-vortex" },
    ],
    home: true,
  },
  {
    slug: "jarvis",
    title: "J.A.R.V.I.S.",
    category: "IA local",
    context: "Proyecto personal",
    period: "2026",
    summary:
      "Asistente de escritorio en español que funciona 100 % en local: entiende voz y texto, controla Windows, la tele y el navegador, y ejecuta rutinas. Whisper, Ollama y Piper, sin nube.",
    description:
      "Asistente personal para Windows que se maneja por voz («Hey Jarvis», F9) o por texto. La voz se transcribe con Whisper, las respuestas las genera un modelo de Ollama y la voz sintetizada la produce Piper: todo corre en la propia PC. Además de conversar con memoria, controla el equipo, la tele y el navegador, y automatiza tareas con rutinas, siempre pidiendo aprobación para las acciones de riesgo.",
    highlights: [
      "Voz local de punta a punta: palabra de activación, transcripción con Whisper, respuestas de un modelo de Ollama y voz con Piper. Nada sale a la nube.",
      "Agente con herramientas: cada acción pasa por un registro con nivel de riesgo, confirmación, tiempo máximo, cancelación y verificación posterior.",
      "Control del equipo: volumen y salida de audio, ventanas, monitores, pestañas de Brave, juegos, energía y ajustes de Windows, con «deshacé».",
      "Rutinas y automatizaciones por horario o por evento (auriculares, juegos), recordatorios y comandos personalizados.",
      "Integraciones: Google TV con control remoto completo, app Android por Tailscale, correo y calendario, y servidores MCP.",
      "Visión de pantalla bajo demanda, gestos con la mano y reconocimiento de la voz del usuario.",
      "Observabilidad con Prometheus y Grafana, y más de 1.500 tests automatizados con CI en GitHub Actions.",
    ],
    stack: ["Python", "Ollama", "Whisper", "Piper", "Tkinter", "SQLite", "Docker", "MCP"],
    image: "/assets/work/jarvis-portada.webp",
    imageAlt: "Panel de inicio de Jarvis",
    gallery: [
      { src: "/assets/work/jarvis-inicio.webp", alt: "Inicio: clima, salud del equipo, próximos avisos y estado de los servicios locales" },
      { src: "/assets/work/jarvis-rutinas.webp", alt: "Rutinas y automatizaciones por hora, por evento o por frase, con permisos por riesgo" },
      { src: "/assets/work/jarvis-tele.webp", alt: "Control remoto de Google TV integrado, también por voz" },
      { src: "/assets/work/jarvis-sistema.webp", alt: "Ajustes de Windows al instante, red y salud de la PC" },
      { src: "/assets/work/jarvis-ajustes.webp", alt: "Ajustes de voz: seis voces, palabra de activación y escucha continua" },
    ],
    links: [{ label: "Código", href: "https://github.com/Ezequiel-Sale/Jarvis-asistente-local" }],
    home: true,
  },
  {
    slug: "switch-pokedex",
    title: "Switch 3D Pokédex",
    category: "Front-end",
    context: "Proyecto personal",
    summary:
      "Experiencia 3D interactiva: un modelo de consola que funciona como Pokédex sobre la PokeAPI.",
    description:
      "Aplicación creada con React Three Fiber y Tailwind CSS que usa modelos 3D de la consola Nintendo Switch para mostrar la Pokédex de forma interactiva, consumiendo la PokeAPI.",
    highlights: [
      "Escena 3D interactiva con React Three Fiber.",
      "Consumo de la PokeAPI para listar y mostrar Pokémon.",
    ],
    stack: ["JavaScript", "React Three Fiber", "Tailwind"],
    image: "/assets/work/thumb6.png",
    imageAlt: "Captura de Switch 3D Pokédex",
    links: [
      { label: "Demo", href: "https://whimsical-cajeta-6750b9.netlify.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/Switch-PokeAPI" },
    ],
  },
  {
    slug: "ecommerce-henry",
    title: "E-commerce",
    category: "Front-end",
    context: "Henry · módulo 4",
    period: "2024",
    summary:
      "Tienda con catálogo dinámico, detalle de producto, autenticación, carrito sin duplicados e historial de compras.",
    description:
      "Proyecto del módulo 4 del bootcamp de Henry. Muestra los productos de la base de datos con una vista de detalle dinámica, formularios de registro e inicio de sesión, carrito con total y sin productos repetidos, y un perfil con los datos y las compras del usuario.",
    highlights: [
      "Vista de detalle dinámica por producto.",
      "Registro, inicio de sesión y carrito protegido.",
      "Perfil con historial de compras.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    image: "/assets/work/thumb2.gif",
    imageAlt: "Captura del e-commerce de Henry",
    links: [
      { label: "Demo", href: "https://e-commerce-eight-omega.vercel.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/E-commerce" },
    ],
  },
  {
    slug: "movies-app",
    title: "Movies App",
    category: "Full Stack",
    context: "Henry · módulo 2",
    period: "2024",
    summary:
      "Catálogo de películas con API propia en Express y MongoDB, formulario para cargar películas y secciones de contenido.",
    description:
      "Aplicación del módulo 2 del bootcamp de Henry. Lista las películas guardadas en MongoDB, incluye secciones sobre historia del cine y webs recomendadas, y un formulario para crear películas que se guardan en la base y aparecen en el inicio.",
    highlights: [
      "API REST con Express y Mongoose.",
      "Formulario de alta de películas con validaciones.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Express", "MongoDB", "Mongoose"],
    image: "/assets/work/thumb3.gif",
    imageAlt: "Captura de Movies App",
    links: [
      { label: "Demo", href: "https://main--sage-parfait-bb3b90.netlify.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/moviesApp-Front" },
    ],
  },
  {
    slug: "tetris",
    title: "Tetris",
    category: "Front-end",
    context: "Proyecto personal",

    summary: "Juego de bloques con lógica propia en JavaScript y CSS puro.",
    description:
      "Juego de bloques que cae desarrollado con JavaScript y CSS3, con la lógica de piezas, rotación, líneas completas y puntaje programada desde cero.",
    highlights: ["Lógica de juego en JavaScript sin librerías."],
    stack: ["JavaScript", "CSS"],
    image: "/assets/work/thumb5.gif",
    imageAlt: "Captura del juego Tetris",
    links: [
      { label: "Demo", href: "https://tetris-ezequielsale.netlify.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/Tetris" },
    ],
  },
  {
    slug: "police-vs-taxi",
    title: "Police vs Taxi",
    category: "Front-end",
    context: "Proyecto personal",

    summary: "Animación hecha solo con HTML5 y CSS.",
    description: "Animación creada con HTML5 y CSS puro, sin JavaScript.",
    highlights: ["Animaciones con keyframes de CSS."],
    stack: ["HTML", "CSS"],
    image: "/assets/work/thumb4.gif",
    imageAlt: "Captura de Police vs Taxi",
    links: [
      { label: "Demo", href: "https://main--tiny-florentine-66d1a5.netlify.app/" },
      { label: "Código", href: "https://github.com/Ezequiel-Sale/police-vs-taxi" },
    ],
  },
];

export const featuredProject = projects.find((p) => p.featured)!;
export const homeProjects = projects.filter((p) => p.home);
