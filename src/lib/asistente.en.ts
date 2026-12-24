import { contenido } from "@/i18n/contenido";
import { RUTAS } from "@/i18n/idioma";
import type { Enlace, Intencion, Respuesta } from "./asistente";
import { site, WHATSAPP_VISIBLE, whatsappHref } from "./site";

// Respuestas del asistente en inglés. Mismas intenciones que asistente.ts. Las claves se buscan como
// texto dentro de la pregunta normalizada, que empieza y termina con un espacio.

const { proceso, servicios } = contenido("en");
const r = {
  servicios: RUTAS.servicios.en,
  proyectos: RUTAS.proyectos.en,
  nosotros: RUTAS.nosotros.en,
  precios: RUTAS.precios.en,
  contacto: RUTAS.contacto.en,
  privacidad: RUTAS.privacidad.en,
};

const SERVICIOS = "What services do you offer?";
const PRECIO = "How much does a project cost?";
const PROCESO = "How does your process work?";
const TECNOLOGIAS = "What technologies do you use?";
const PROYECTOS = "Show me real projects";
const COTIZAR = "I want a quote for my idea";
const TIEMPO = "How long does a project take?";
const PAGOS = "How are payments split?";
const CODIGO = "Do I own the code?";

export const saludo: Respuesta = {
  texto: `Hi! I'm the virtual assistant of **${site.name}**.\n\nI can answer questions about our services, process, pricing or technologies. How can I help you today?`,
  sugerenciasSeguimiento: [SERVICIOS, PRECIO, PROCESO, TECNOLOGIAS, PROYECTOS, COTIZAR],
  whatsappMensaje: "Hi DevMart, I was on your website and I'd like to talk to someone.",
};

function enlacesContacto(mensajeWa = "Hi, I'm coming from the DevMart Solutions website and I'd like to know more about your services."): Enlace[] {
  return [
    { label: `WhatsApp (${WHATSAPP_VISIBLE})`, href: whatsappHref(mensajeWa), externo: true },
    { label: "Detailed project form", href: r.contacto },
    ...(site.email ? [{ label: site.email, href: `mailto:${site.email}`, externo: true }] : []),
  ];
}

export const intenciones: Intencion[] = [
  {
    claves: ["quote", "estimate", "proposal", "want a quote", "leave my details", "contact me", "budget"],
    responder: () => ({
      texto:
        "Great! You can leave your details right here in the chat so we can review your idea and get back to you, or message us on WhatsApp:",
      tipoAccion: "formulario_contacto",
      enlaces: [
        { label: "Go to the full form", href: r.contacto },
        { label: "Message us on WhatsApp", href: whatsappHref("Hi DevMart, I'd like a quote for a project."), externo: true },
      ],
      sugerenciasSeguimiento: [TIEMPO, PAGOS, TECNOLOGIAS],
      whatsappMensaje: "Hi DevMart, I'd like a quote for my project.",
    }),
  },
  {
    claves: ["price", "pricing", "cost", "how much", "rate", "fee", "cheap", "expensive", "charge"],
    responder: () => ({
      texto:
        "Every project is tailored to your business, so **we don't have generic rates**.\n\n" +
        "• We prepare a proposal with a clear scope and a fixed quote, stage by stage.\n" +
        "• The Pricing page has an interactive estimator to gauge how complex your project is.",
      enlaces: [
        { label: "Open the estimator", href: `${r.precios}#cotizador` },
        { label: "Ask for a quote", href: r.contacto },
      ],
      sugerenciasSeguimiento: [PAGOS, TIEMPO, COTIZAR],
      whatsappMensaje: "Hi DevMart, I'd like a price estimate for my project.",
    }),
  },
  {
    claves: ["payments split", "payment terms", "how do i pay", "deposit", "upfront", "up front", "installment", "milestone"],
    responder: () => ({
      texto:
        "We work with **clear payments tied to deliveries and milestones**:\n\n" +
        "• Usually an initial deposit to start design and architecture (50%).\n" +
        "• The balance on final delivery and approval in production.\n" +
        "• Larger projects are split into monthly milestones you can check in the **Client Portal**.",
      enlaces: [
        { label: "See how we work", href: r.nosotros },
        { label: "Talk to us", href: r.contacto },
      ],
      sugerenciasSeguimiento: [PRECIO, CODIGO, COTIZAR],
      whatsappMensaje: "Hi DevMart, I have a question about how you split payments into stages.",
    }),
  },
  {
    claves: ["technolog", "tech stack", " stack", "language", "framework", "react", "next js", "typescript", "postgres", "node", "python", " aws", "tailwind"],
    responder: () => ({
      texto:
        "We use modern technologies chosen for speed and room to grow:\n\n" +
        "• **Frontend and web:** Next.js, React, TypeScript and Tailwind CSS.\n" +
        "• **Backend and database:** Node.js, serverless Postgres (Neon), Drizzle ORM and REST APIs.\n" +
        "• **Mobile:** React Native and progressive web apps (PWA).\n" +
        "• **Infrastructure:** Vercel, AWS and Cloudflare.",
      enlaces: [
        { label: "See what we've built", href: r.proyectos },
        { label: "Explore services", href: r.servicios },
      ],
      sugerenciasSeguimiento: [CODIGO, PROYECTOS, "Do you optimize for SEO and speed?"],
      whatsappMensaje: "Hi DevMart, I'd like to know which technologies you recommend for my idea.",
    }),
  },
  {
    claves: ["how long", "how soon", "when ", "week", "month", "deadline", "timeline", "fast", "delivery", "schedule"],
    responder: () => ({
      texto:
        "It depends on the size of the software:\n\n" +
        "• **Landing page or website:** 1 to 3 weeks.\n" +
        "• **Online store or admin dashboard:** 3 to 6 weeks.\n" +
        "• **Custom software or mobile app:** 6 to 12 weeks, in stages.\n\n" +
        "We always deliver a **clickable prototype** in the first few days so you can try the experience.",
      enlaces: [{ label: "Plan my timeline", href: r.contacto }],
      sugerenciasSeguimiento: [PROCESO, TECNOLOGIAS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I have a deadline and would like to check delivery times.",
    }),
  },
  {
    claves: ["process", "how do you work", "how does it work", "stage", "methodolog", "steps"],
    responder: () => ({
      texto: `We work in 4 stages:\n\n${proceso
        .map((p, i) => `**${i + 1}. ${p.titulo}:** ${p.texto}`)
        .join("\n\n")}\n\nYou also get access to our **Client Portal** to approve deliverables (currently in Spanish).`,
      enlaces: [
        { label: "More about us", href: r.nosotros },
        { label: "Start a project", href: r.contacto },
      ],
      sugerenciasSeguimiento: [PROYECTOS, PRECIO, TECNOLOGIAS],
      whatsappMensaje: "Hi DevMart, I'd like to know more about how you work.",
    }),
  },
  {
    claves: ["code", "own the", "ownership", "rights", "source", " nda", "confidential", "contract", "security"],
    responder: () => ({
      texto:
        "**The code and the data are 100% yours:**\n\n" +
        "• We sign a non-disclosure agreement (NDA) before starting if your idea calls for it.\n" +
        "• When the project ends we hand over the repository, server access and full documentation.\n" +
        "• No fine print and no lock-in.",
      enlaces: [
        { label: "Privacy and data policy", href: r.privacidad },
        { label: "Talk to us", href: r.contacto },
      ],
      sugerenciasSeguimiento: [PAGOS, TECNOLOGIAS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I'd like to discuss a project under a non-disclosure agreement.",
    }),
  },
  {
    claves: ["online store", "store", " shop", "ecommerce", "e-commerce", "gateway", "wompi", "credit card", "checkout", "sell "],
    responder: () => ({
      texto:
        "We build online stores tailored to your catalog:\n\n" +
        "• In Colombia we integrate **Wompi, PSE, credit cards, Nequi and Daviplata**. For other countries, tell us which gateway you need.\n" +
        "• Catalog with a quick cart and a dashboard to manage products and shipping.\n" +
        "• Automatic notifications by email and WhatsApp.",
      enlaces: [
        { label: "See the online store service", href: `${r.servicios}#online-stores` },
        { label: "Get a quote for my store", href: `${r.contacto}?tipo=Tienda%20en%20l%C3%ADnea` },
      ],
      sugerenciasSeguimiento: [TIEMPO, PRECIO, COTIZAR],
      whatsappMensaje: "Hi DevMart, I want to build an online store.",
    }),
  },
  {
    claves: [" seo", "ranking", "google", "search engine", "traffic", "speed", "core web vitals"],
    responder: () => ({
      texto:
        "Everything we build includes **technical SEO**:\n\n" +
        "• Server-side rendering so Google can index your pages.\n" +
        "• Dynamic Open Graph metadata and schema.org structured data.\n" +
        "• Fast loading, with Core Web Vitals in mind.",
      enlaces: [
        { label: "See our projects", href: r.proyectos },
        { label: "Ask for a quote", href: r.contacto },
      ],
      sugerenciasSeguimiento: [TECNOLOGIAS, PROYECTOS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I'm interested in a website optimized for Google.",
    }),
  },
  {
    claves: ["dashboard", "admin", "manage", "edit", "update content", "cms", "photos", "myself"],
    responder: () => ({
      texto:
        "We build **simple admin dashboards made for you**:\n\n" +
        "• Edit text, photos, prices or blog posts without touching a line of code.\n" +
        "• Secure access with two-factor authentication (2FA).\n" +
        "• No heavy plugins to maintain.",
      enlaces: [
        { label: "See the dashboard service", href: `${r.servicios}#admin-dashboards` },
        { label: "Talk to us", href: r.contacto },
      ],
      sugerenciasSeguimiento: [PRECIO, TECNOLOGIAS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I need a website I can manage myself.",
    }),
  },
  {
    claves: ["redesign", "migrat", "old website", "current website", "current site", "existing site", "wordpress", "revamp"],
    responder: () => ({
      texto:
        "We modernize existing sites while protecting your search ranking:\n\n" +
        "• A UX/UI and performance review of your current site.\n" +
        "• Migration from WordPress or older systems to Next.js / React.\n" +
        "• We keep the URLs and links Google has already indexed.",
      enlaces: [{ label: "Tell us about your current site", href: r.contacto }],
      sugerenciasSeguimiento: [TIEMPO, PROYECTOS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I have a website I'd like to redesign and modernize.",
    }),
  },
  {
    claves: ["real projects", "portfolio", "example", "case stud", "your clients", "your work", "have you built", "have you done"],
    responder: () => ({
      texto: "You can browse real cases with the business challenge, the solution and the result:",
      enlaces: [
        { label: "Explore our projects", href: r.proyectos },
        { label: "See services", href: r.servicios },
      ],
      sugerenciasSeguimiento: [TECNOLOGIAS, PROCESO, COTIZAR],
      whatsappMensaje: "Hi DevMart, I looked at your projects and I'm interested in something similar.",
    }),
  },
  {
    claves: ["where", "located", "location", "cartagena", "office", "in person", "remote", "colombia", "time zone", "timezone"],
    responder: () => ({
      texto:
        `We're based in **${site.city}, Colombia** (UTC−5), and we work remotely.\n\n` +
        "We meet over Google Meet or Teams and share weekly progress in the Portal.",
      enlaces: enlacesContacto("Hi DevMart, I'd like to set up a call to present my project.").slice(0, 1),
      sugerenciasSeguimiento: [PROCESO, COTIZAR, PROYECTOS],
      whatsappMensaje: "Hi DevMart, I'd like to schedule a meeting about a project.",
    }),
  },
  {
    claves: ["service", "what do you do", "offer", "web", " app", "mobile", "software", "system", "landing"],
    responder: () => ({
      texto: `We build modern custom software:\n\n${servicios.map((s) => `• **${s.titulo}:** ${s.descripcion}`).join("\n")}`,
      enlaces: [{ label: "See all services in detail", href: r.servicios }],
      sugerenciasSeguimiento: [PRECIO, TECNOLOGIAS, COTIZAR],
      whatsappMensaje: "Hi DevMart, I'd like to know more about your development services.",
    }),
  },
  {
    claves: ["support", "maintenance", "after launch", "hosting", "domain", "warranty"],
    responder: () => ({
      texto:
        "We don't leave you on your own after launch:\n\n" +
        "• We provide a technical warranty after launch.\n" +
        "• We help you set up your domain, hosting and SSL certificates.\n" +
        "• We offer ongoing plans for support, new features and backups.",
      enlaces: enlacesContacto().slice(0, 2),
      sugerenciasSeguimiento: [CODIGO, COTIZAR],
      whatsappMensaje: "Hi DevMart, I'd like to ask about maintenance and support plans.",
    }),
  },
  {
    claves: ["talk to", "human", "person", "whatsapp", "call you", "contact", "email", "phone", "reach you"],
    responder: () => ({
      texto: "Of course! Choose whichever channel suits you best:",
      enlaces: enlacesContacto(),
      sugerenciasSeguimiento: [COTIZAR, PROYECTOS, SERVICIOS],
      whatsappMensaje: "Hi DevMart, I'd like to talk to someone about a project.",
    }),
  },
  {
    claves: [" hi ", "hello", " hey ", "good morning", "good afternoon", "good evening"],
    responder: () => ({
      texto: "Hi! Nice to meet you. Do you have an idea or project you'd like a quote for, or want to know how we'd build it?",
      sugerenciasSeguimiento: [SERVICIOS, PRECIO, PROCESO],
      whatsappMensaje: "Hi DevMart, I'd like to know more about your software development.",
    }),
  },
  {
    claves: ["thank", " done", "perfect", "great", " ok ", " okay", " bye"],
    responder: () => ({
      texto: "You're welcome! We're here whenever you want to take the next step with your idea.",
      enlaces: [{ label: "Start a project", href: r.contacto }],
      sugerenciasSeguimiento: [COTIZAR, "Talk to someone"],
      whatsappMensaje: "Hi DevMart, I was chatting with the assistant and want to continue here.",
    }),
  },
];

export const sinRespuesta = (): Respuesta => ({
  texto: "I'm not sure I understood that question. We can give you a detailed answer:",
  enlaces: enlacesContacto("Hi DevMart, I had a question on your website that the assistant couldn't answer."),
  sugerenciasSeguimiento: [SERVICIOS, PRECIO, COTIZAR],
  whatsappMensaje: "Hi DevMart, I have a question I'd like to go over with you.",
});
