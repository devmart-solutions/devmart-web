import type { Idioma } from "./idioma";

// Textos de las páginas públicas. Solo se importa desde componentes de servidor.

const es = {
  inicio: {
    titulo: "Software a medida en Cartagena",
    descripcion:
      "DevMart crea software a medida —web, móvil o lo que necesites— para personas y negocios que tienen una idea y quieren convertirla en producto.",
    h1: ["Software a medida para ", "tu negocio."],
    intro:
      "Creamos software web, móvil o lo que necesites para que tu idea se convierta en un producto real. Desde Cartagena, para toda Colombia.",
    empezar: "Empezar un proyecto",
    verProyectos: "Ver proyectos",
    cinta: ["Prototipo primero", "El código es tuyo", "Desde Cartagena"],
    proyectosLabel: "Proyectos",
    proyectosTitulo: "Ideas que ya son producto.",
    verTodos: "Ver todos",
    procesoLabel: "Proceso",
    procesoTitulo: "De la idea al lanzamiento, paso a paso.",
  },
  identidad: {
    label: "Identidad",
    titulo: "Lo que nos mueve.",
    intro: "Tres ideas guían cada proyecto que hacemos, desde la primera conversación hasta la entrega.",
  },
  servicios: {
    titulo: "Servicios",
    descripcion:
      "Desarrollo web, apps móviles, tiendas en línea, software a medida y paneles administrativos en Cartagena de Indias.",
    h1: "Lo que construimos para tu negocio.",
    intro:
      "Web, móvil o lo que necesites. Cada proyecto empieza con un prototipo navegable y se entrega por etapas, con el código a tu nombre.",
    entregables: "Entregables",
    tecnologias: "Tecnologías",
    cta: {
      label: "Empecemos",
      title: "¿No sabes cuál necesitas? Te ayudamos a decidir.",
      intro: "Cuéntanos tu idea y te recomendamos el camino más sencillo para llevarla a producto.",
    },
  },
  proyectos: {
    titulo: "Proyectos",
    descripcion: "Casos de DevMart Solutions: tiendas en línea, apps móviles con IA y software a medida.",
    h1: ["Ideas que ya son ", "producto."],
    intro:
      "Cada caso cuenta el reto, la solución y el resultado. Proyectos en producción y prototipos navegables de DevMart y clientes.",
    enProduccion: "en producción",
    prototipos: "prototipos",
    cta: "¿Tu idea será el próximo caso? Hablemos.",
  },
  caso: {
    caso: "Caso",
    casoDeEstudio: "Caso de estudio",
    og: "Caso de proyecto de DevMart Solutions",
    verSitio: "Ver sitio",
    reto: "El reto",
    solucion: "La solución",
    resultado: "El resultado",
    anterior: "Caso anterior",
    siguiente: "Siguiente caso",
    cta: "¿Tienes un reto parecido? Hablemos.",
  },
  nosotros: {
    titulo: "Nosotros",
    descripcion:
      "DevMart Solutions es un estudio de desarrollo de software a medida en Cartagena de Indias, fundado por Martín Elías García Zurique.",
    h1: "Convertimos ideas en producto.",
    intro:
      "DevMart Solutions es un estudio de desarrollo de software a medida en Cartagena de Indias. Trabajamos con personas y negocios que tienen una idea y quieren verla funcionando: en la web, en el móvil o donde haga falta.",
    fundador: "Fundador",
    cargo: "Desarrollador web · Cartagena de Indias",
    bio: [
      "Fundé DevMart para acompañar a quienes tienen una idea pero no saben por dónde empezar a construirla. Me encargo del proyecto de principio a fin: entiendo lo que necesitas, lo diseño contigo en un prototipo y lo desarrollo hasta dejarlo funcionando.",
      "Trato directo, explicaciones sin tecnicismos y decisiones tomadas con tu negocio en mente.",
    ],
    experiencia: {
      label: "Experiencia",
      empresa: "Ingenio Ti",
      cargo: "Desarrollador full stack",
      periodo: "Enero de 2025 – hoy",
      intro: "Además de DevMart, trabajo en el equipo de desarrollo de la plataforma Ingenio.",
      puntos: [
        ["Nómina", "Desarrollo de un módulo para Colombia, con nómina electrónica, seguridad social y novedades."],
        [
          "Facturación electrónica",
          "Diagnóstico y corrección de documentos para cumplir con los requisitos de la DIAN.",
        ],
        ["Control de asistencia", "Participo en el desarrollo de una app para registrar la jornada laboral."],
      ],
      enlace: "Ver la plataforma",
      nota: "Trabajo realizado como empleado de Ingenio Ti. No son proyectos de DevMart.",
    },
    trabajoLabel: "Cómo trabajamos",
    trabajoTitulo: "Tres reglas que no negociamos.",
    principios: [
      {
        titulo: "Prototipo navegable primero",
        texto:
          "Antes de programar, recorres tu producto en un prototipo que puedes probar y compartir. Así decidimos juntos con algo real en la mano.",
      },
      {
        titulo: "Entregas por etapas",
        texto:
          "Dividimos el trabajo en etapas cortas con entregas revisables. Ves el avance desde el principio y puedes ajustar el rumbo a tiempo.",
      },
      {
        titulo: "El código es tuyo",
        texto:
          "Al final te entregamos el código, los accesos y la documentación. No dependes de nosotros para seguir creciendo.",
      },
    ],
    fotoPendiente: "Foto pendiente de Martín Elías García Zurique",
    foto: "foto del fundador",
  },
  precios: {
    titulo: "Precios",
    descripcion:
      "Rangos orientativos para landing pages, webs corporativas, tiendas en línea y apps a medida. Cotiza tu proyecto con DevMart Solutions.",
    h1: "Precios claros desde el principio.",
    intro:
      "Estos rangos son orientativos. El valor final depende del alcance y lo acordamos contigo antes de empezar, por etapas.",
    rango: "Rango orientativo",
    aCotizar: "A cotizar",
    cotizar: "Cotizar",
    cotizador: {
      label: "Cotizador",
      title: "Arma tu proyecto en un minuto.",
      intro: "Elige lo que necesitas y envíanos el resumen. Te respondemos con preguntas y una cotización cerrada.",
    },
    faqLabel: "Preguntas",
    faqTitulo: "Lo que suelen preguntarnos.",
    faqs: [
      {
        q: "¿Por qué no hay un precio fijo?",
        a: "Cada proyecto es distinto. Después de una primera conversación te enviamos una cotización cerrada con el alcance, las etapas y el valor de cada una.",
      },
      {
        q: "¿Qué pasa después del lanzamiento?",
        a: "Te entregamos el código y los accesos. Si quieres, acordamos un plan de soporte y mejoras.",
      },
    ],
    finalLabel: "Cotización",
    finalTitulo: "Recibe una cotización para tu idea.",
    finalBoton: "Cotizar mi proyecto",
    finalWa: "Hola DevMart, quiero cotizar un proyecto.",
  },
  contacto: {
    titulo: "Contacto",
    descripcion: "Cuéntanos tu idea. Te respondemos con preguntas, un plan y un presupuesto orientativo.",
    h1: "Cuéntanos tu idea.",
    intro: "Te respondemos con preguntas, un plan y un presupuesto orientativo. Sin compromiso.",
    abrir: "Abrir",
    seguir: "Seguir",
    estudio: "Estudio",
    tuProyecto: "Tu proyecto",
    formulario: "Formulario",
    despuesLabel: "Qué pasa después",
    despuesTitulo: "De tu mensaje a tu prototipo.",
    pasos: [
      { titulo: "Nos escribes", texto: "Por el formulario, WhatsApp o email. Con lo que tengas claro basta." },
      { titulo: "Te preguntamos", texto: "Aclaramos qué necesitas, para quién es y qué es lo más importante." },
      { titulo: "Propuesta", texto: "Recibes un plan por etapas con el alcance y el valor de cada una." },
      { titulo: "Prototipo", texto: "Empezamos con un prototipo navegable que puedes probar." },
    ],
    datosLabel: "Tratamiento de datos",
    datosTitulo: "Política de tratamiento de datos personales",
    datosIntro:
      "En cumplimiento de la Ley 1581 de 2012 y sus decretos reglamentarios, DevMart Solutions, con domicilio en Cartagena de Indias, es responsable del tratamiento de los datos que nos entregas en este formulario.",
    datosPuntos: [
      ["Finalidad:", "responder tu solicitud, enviarte una propuesta y mantener la comunicación sobre tu proyecto."],
      ["Tus derechos:", "conocer, actualizar, rectificar y suprimir tus datos, y revocar la autorización en cualquier momento."],
      ["Cómo ejercerlos:", "escríbenos por los canales de esta página indicando tu solicitud."],
    ],
    datosCierre: "No vendemos ni compartimos tus datos con terceros para fines comerciales.",
    datosEnlace: "Leer la política completa",
  },
  privacidad: {
    titulo: "Privacidad y cookies",
    descripcion:
      "Política de tratamiento de datos personales (Ley 1581 de 2012) y uso de cookies de DevMart Solutions.",
  },
  og: { titulo: "Software a medida para tu negocio.", pie: "Desde Cartagena de Indias para toda Colombia" },
};

export type Paginas = typeof es;

const en: Paginas = {
  inicio: {
    titulo: "Custom software from Cartagena, Colombia",
    descripcion:
      "DevMart builds custom software (web, mobile or whatever you need) for people and businesses with an idea they want to turn into a product.",
    h1: ["Custom software for ", "your business."],
    intro:
      "We build web and mobile software, or whatever you need, to turn your idea into a real product. Based in Cartagena, Colombia, working remotely.",
    empezar: "Start a project",
    verProyectos: "See projects",
    cinta: ["Prototype first", "You own the code", "Made in Cartagena"],
    proyectosLabel: "Projects",
    proyectosTitulo: "Ideas that are now products.",
    verTodos: "See all",
    procesoLabel: "Process",
    procesoTitulo: "From idea to launch, step by step.",
  },
  identidad: {
    label: "Who we are",
    titulo: "What drives us.",
    intro: "Three ideas guide every project we take on, from the first conversation to delivery.",
  },
  servicios: {
    titulo: "Services",
    descripcion:
      "Web development, mobile apps, online stores, custom software and admin dashboards, built in Cartagena, Colombia.",
    h1: "What we build for your business.",
    intro:
      "Web, mobile or whatever you need. Every project starts with a clickable prototype and is delivered in stages, with the code in your name.",
    entregables: "What you get",
    tecnologias: "Technologies",
    cta: {
      label: "Let's start",
      title: "Not sure which one you need? We'll help you decide.",
      intro: "Tell us your idea and we'll recommend the simplest way to turn it into a product.",
    },
  },
  proyectos: {
    titulo: "Projects",
    descripcion: "DevMart Solutions case studies: online stores, AI mobile apps and custom software.",
    h1: ["Ideas that are now ", "products."],
    intro:
      "Each case covers the challenge, the solution and the result. Live projects and clickable prototypes from DevMart and its clients.",
    enProduccion: "live",
    prototipos: "prototypes",
    cta: "Will your idea be the next case? Let's talk.",
  },
  caso: {
    caso: "Case",
    casoDeEstudio: "Case study",
    og: "DevMart Solutions project case study",
    verSitio: "Visit site",
    reto: "The challenge",
    solucion: "The solution",
    resultado: "The result",
    anterior: "Previous case",
    siguiente: "Next case",
    cta: "Facing something similar? Let's talk.",
  },
  nosotros: {
    titulo: "About",
    descripcion:
      "DevMart Solutions is a custom software studio in Cartagena, Colombia, founded by Martín Elías García Zurique.",
    h1: "We turn ideas into products.",
    intro:
      "DevMart Solutions is a custom software studio in Cartagena, Colombia. We work with people and businesses who have an idea and want to see it running: on the web, on a phone or wherever it's needed.",
    fundador: "Founder",
    cargo: "Web developer · Cartagena, Colombia",
    bio: [
      "I founded DevMart to help people who have an idea but don't know where to start building it. I handle the project from start to finish: I learn what you need, design it with you as a prototype and develop it until it's up and running.",
      "Direct contact, plain-language explanations and decisions made with your business in mind.",
    ],
    experiencia: {
      label: "Experience",
      empresa: "Ingenio Ti",
      cargo: "Full stack developer",
      periodo: "January 2025 – present",
      intro: "Alongside DevMart, I work on the development team behind the Ingenio platform.",
      puntos: [
        ["Payroll", "Building a payroll module for Colombia, covering electronic payroll, social security and payroll events."],
        [
          "E-invoicing",
          "Diagnosing and fixing documents to meet the requirements of DIAN, Colombia's tax authority.",
        ],
        ["Time and attendance", "Helping build an app that records employees' working hours."],
      ],
      enlace: "See the platform (in Spanish)",
      nota: "Work done as an employee of Ingenio Ti. These are not DevMart projects.",
    },
    trabajoLabel: "How we work",
    trabajoTitulo: "Three rules we don't bend.",
    principios: [
      {
        titulo: "Clickable prototype first",
        texto:
          "Before any code is written, you walk through your product in a prototype you can try and share. That way we decide together with something real in hand.",
      },
      {
        titulo: "Delivery in stages",
        texto:
          "We split the work into short stages you can review. You see progress from the start and can change course in time.",
      },
      {
        titulo: "You own the code",
        texto:
          "At the end we hand over the code, the access credentials and the documentation. You don't depend on us to keep growing.",
      },
    ],
    fotoPendiente: "Photo of Martín Elías García Zurique pending",
    foto: "photo of the founder",
  },
  precios: {
    titulo: "Pricing",
    descripcion:
      "Ballpark ranges for landing pages, company websites, online stores and custom apps. Get a quote from DevMart Solutions.",
    h1: "Clear pricing from day one.",
    intro:
      "These ranges are a guide. The final price depends on the scope, and we agree on it with you before starting, stage by stage.",
    rango: "Ballpark range",
    aCotizar: "On request",
    cotizar: "Get a quote",
    cotizador: {
      label: "Estimator",
      title: "Put your project together in a minute.",
      intro: "Choose what you need and send us the summary. We'll reply with questions and a fixed quote.",
    },
    faqLabel: "Questions",
    faqTitulo: "What people usually ask us.",
    faqs: [
      {
        q: "Why isn't there a fixed price?",
        a: "Every project is different. After a first conversation we send you a fixed quote with the scope, the stages and the price of each one.",
      },
      {
        q: "What happens after launch?",
        a: "We hand over the code and access credentials. If you'd like, we agree on a support and improvement plan.",
      },
    ],
    finalLabel: "Quote",
    finalTitulo: "Get a quote for your idea.",
    finalBoton: "Quote my project",
    finalWa: "Hi DevMart, I'd like a quote for a project.",
  },
  contacto: {
    titulo: "Contact",
    descripcion: "Tell us your idea. We'll reply with questions, a plan and a ballpark budget.",
    h1: "Tell us your idea.",
    intro: "We'll reply with questions, a plan and a ballpark budget. No strings attached.",
    abrir: "Open",
    seguir: "Follow",
    estudio: "Studio",
    tuProyecto: "Your project",
    formulario: "Form",
    despuesLabel: "What happens next",
    despuesTitulo: "From your message to your prototype.",
    pasos: [
      { titulo: "You write to us", texto: "Through the form, WhatsApp or email. Whatever you know so far is enough." },
      { titulo: "We ask questions", texto: "We clarify what you need, who it's for and what matters most." },
      { titulo: "Proposal", texto: "You get a plan in stages, with the scope and price of each one." },
      { titulo: "Prototype", texto: "We start with a clickable prototype you can try." },
    ],
    datosLabel: "Data processing",
    datosTitulo: "Personal data processing policy",
    datosIntro:
      "In compliance with Colombian Law 1581 of 2012 and its regulatory decrees, DevMart Solutions, based in Cartagena de Indias, is responsible for processing the data you give us in this form.",
    datosPuntos: [
      ["Purpose:", "to answer your request, send you a proposal and stay in touch about your project."],
      ["Your rights:", "to access, update, correct and delete your data, and to withdraw your authorization at any time."],
      ["How to exercise them:", "write to us through the channels on this page and tell us what you need."],
    ],
    datosCierre: "We don't sell your data or share it with third parties for commercial purposes.",
    datosEnlace: "Read the full policy",
  },
  privacidad: {
    titulo: "Privacy and cookies",
    descripcion: "DevMart Solutions personal data processing policy (Colombian Law 1581 of 2012) and use of cookies.",
  },
  og: { titulo: "Custom software for your business.", pie: "From Cartagena, Colombia" },
};

const TEXTOS: Record<Idioma, Paginas> = { es, en };

export const paginas = (idioma: Idioma): Paginas => TEXTOS[idioma];
