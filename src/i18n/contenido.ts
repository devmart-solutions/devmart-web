import {
  identidad as identidadEs,
  proceso as procesoEs,
  servicios as serviciosEs,
  type Precio,
  type Proyecto,
  type Servicio,
} from "@/lib/content";
import type { Idioma } from "./idioma";

// Versión en inglés de lib/content.ts. Los proyectos y precios se editan en /admin en español:
// aquí se traducen por slug y por tipo, y lo que no tenga traducción se muestra en español.

const serviciosEn: Servicio[] = [
  {
    slug: "web-development",
    titulo: "Web development",
    resumen: "Websites and web apps that are fast, clear and easy to manage.",
    descripcion:
      "From a single page that introduces your business to a full web application with users, payments and integrations. Original design, adapted to mobile and built to be found on Google.",
    entregables: [
      "Clickable prototype before coding",
      "Site adapted to phone, tablet and desktop",
      "Basic technical SEO and analytics",
      "Launch on your own domain",
    ],
    tecnologias: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "mobile-apps",
    titulo: "Mobile apps",
    resumen: "Android and iOS apps from a single codebase.",
    descripcion:
      "We put your idea in your customers' pockets: apps that run on Android and iOS, connected to your own server and ready to publish in the stores.",
    entregables: [
      "Clickable prototype of the key screens",
      "Android and iOS app",
      "Server and database (if the app needs them)",
      "Support through the store publishing process",
    ],
    tecnologias: ["React Native", "Expo", "Node.js", "TypeScript"],
  },
  {
    slug: "online-stores",
    titulo: "Online stores",
    resumen: "Sell online with a catalog, a cart and payments.",
    descripcion:
      "Stores tailored to your catalog and the way you sell: payments through gateways such as Wompi in Colombia, inventory, orders and a dashboard to run it all without relying on anyone.",
    entregables: [
      "Catalog, cart and checkout",
      "Payment gateway integration (e.g. Wompi)",
      "Dashboard for products, orders and inventory",
      "Confirmation emails to customers",
    ],
    tecnologias: ["React", "Node.js / Express", "MySQL", "Wompi"],
  },
  {
    slug: "custom-software",
    titulo: "Custom software",
    resumen: "Tools made for the way your business works, not the other way around.",
    descripcion:
      "For when spreadsheets and generic apps no longer cut it: internal systems, automations and integrations between the tools you already use.",
    entregables: [
      "Process and requirements mapping",
      "Clickable prototype",
      "Development in stages you can review",
      "Documentation and code handover",
    ],
    tecnologias: ["TypeScript", "Node.js", "PostgreSQL / MySQL", "REST APIs"],
  },
  {
    slug: "admin-dashboards",
    titulo: "Admin dashboards",
    resumen: "Run your operation from one place, with clear data.",
    descripcion:
      "Dashboards to manage customers, orders, inventory or bookings, with user roles, reports and data export.",
    entregables: [
      "User and permission management",
      "Tables, filters and search",
      "Reports and Excel/CSV export",
      "Data backups",
    ],
    tecnologias: ["Next.js", "React", "Node.js", "MySQL / PostgreSQL"],
  },
];

const procesoEn: typeof procesoEs = [
  { titulo: "Idea", texto: "You tell us what you need. Together we define the scope, the priorities and a clear budget." },
  {
    titulo: "Design",
    texto: "First, a clickable prototype: you see and try your product before a single line of code is written.",
  },
  { titulo: "Development", texto: "We build in stages, with deliveries you can review. No surprises at the end." },
  { titulo: "Launch", texto: "We publish it, support you through the start and hand over the code: it's yours." },
];

const identidadEn: typeof identidadEs = [
  {
    clave: "mision",
    titulo: "Mission",
    frase: "Turn ideas into software that works.",
    texto:
      "We support people and businesses from the idea to the finished product: web, mobile or whatever it takes. Prototype first, delivery in stages and explanations without jargon.",
  },
  {
    clave: "vision",
    titulo: "Vision",
    frase: "To be the studio businesses in Colombia trust to go digital.",
    texto:
      "We want any business, large or small, to have technology that fits. From Cartagena, known for keeping our promises and speaking plainly.",
  },
  {
    clave: "objetivo",
    titulo: "Goal",
    frase: "Every client leaves with a product of their own, ready to grow.",
    texto:
      "We hand over the code, the access credentials and the documentation for everything we build. Your product works, you understand it and you don't depend on us to move forward.",
  },
];

type TraduccionProyecto = Pick<Proyecto, "tipo" | "resumen" | "reto" | "solucion" | "resultado"> &
  Partial<Pick<Proyecto, "cliente" | "urlLabel" | "imagenAlt">>;

export const proyectosEn: Record<string, TraduccionProyecto> = {
  "mundo-eco-verde": {
    tipo: "Company website",
    resumen: "Website for a certified recycling center in Cartagena: services, process and social initiatives.",
    urlLabel: "Visit site",
    imagenAlt: "Mundo Eco Verde home page.",
    reto:
      "Mundo Eco Verde needed to present its waste recovery services in Cartagena online, and to explain its process and social impact clearly to companies and communities.",
    solucion: [
      "Website with sections for services, initiatives, process and company.",
      "An overview of collection, transport, sorting at the recycling center and the sale of materials.",
      "Calls to action so companies and communities can get in touch.",
      "Published on Vercel under its own domain, mundoecoverde.co.",
    ],
    resultado: "The site is live at mundoecoverde.co and introduces the company to clients and partners.",
  },
  kubi: {
    cliente: "Kubi (DevMart's own product)",
    tipo: "iOS and Android mobile app with voice AI",
    resumen:
      'A voice assistant in Colombian Spanish. You tell it what you did ("I spent 18,000 pesos on lunch with Nequi") and Kubi files it under finances, gym, meals, study, work and your day. It also answers from Siri and Google Assistant without opening the app.',
    urlLabel: "Visit oyekubi.com",
    imagenAlt: "Kubi app screens: home with the cube you talk to, finances and health.",
    reto:
      "Keeping track of finances, workouts, meals and study means filling in forms across several apps, and most people give up within days.",
    solucion: [
      'A single voice or text conversation that understands amounts, dates, accounts and Colombian terms ("luca", "palo", Nequi, Daviplata) and records everything in the right place.',
      "Replies in natural Colombian voices by region.",
      "Finances with budgets, debts and statement import from PDF, Excel and Google Sheets.",
      "Gym with a muscle map, progress and personal records; meals with calories and macros from a photo.",
      "Study with a timetable, exams and recurring tasks, with reminders.",
      "Work productivity: clocking in, lunch and clocking out, voice-guided active breaks, tasks by client and project, focus time and payments that flow into finances.",
      "Native integration with Siri on iPhone and, on Android, with Google Assistant, shortcuts, a quick settings tile and a widget.",
      "Notifications only for the areas each person chooses, and none about work outside working hours.",
      "Sign-in with Apple and Google, data export and account deletion.",
    ],
    resultado:
      "In closed testing on Google Play and in beta on TestFlight, with a landing page at oyekubi.com and a waitlist with a confirmation email.",
  },
  "4a-urban": {
    tipo: "Online store",
    resumen: "Prototype of a Colombian streetwear store with a catalog and orders over WhatsApp.",
    urlLabel: "View prototype",
    imagenAlt: "4A Urban admin login screen.",
    reto:
      "4A Urban, a streetwear brand from Cartagena, wanted to show its collections online and take orders without making buying harder for its customers.",
    solucion: [
      "Clickable store prototype with a collection cover, catalog and new arrivals.",
      "Orders and direct contact over WhatsApp.",
      "A “Work with us” section for suppliers, distributors and sellers.",
      "Links to the brand's social media.",
    ],
    resultado: "The prototype is online and is used to validate the buying journey before the store's final version.",
  },
  "oyekubi-web": {
    cliente: "OyeKubi · Landing page",
    tipo: "Landing page",
    resumen:
      "Kubi's official website at oyekubi.com: an introduction to the voice assistant, app screenshots, a waitlist with a confirmation email and the legal pages the app stores require.",
    urlLabel: "Visit oyekubi.com",
    imagenAlt: "Kubi's official website at oyekubi.com.",
    reto:
      "Introduce the Kubi app before its public launch, collect real waitlist sign-ups and meet the legal requirements of the App Store and Google Play.",
    solucion: [
      "A lightweight landing page at oyekubi.com on Cloudflare Pages that loads instantly on mobile and desktop.",
      "A waitlist form connected to the API, with an automatic confirmation email through Resend.",
      "A showcase of the app's key screens and the main benefits of using it by voice.",
      "Dedicated pages for privacy, terms, support, email verification and account deletion.",
    ],
    resultado:
      "Live at oyekubi.com, collecting waitlist users and serving as the official site for the Google Play and App Store reviews.",
  },
  "eliab-bohorquez-perfumeria": {
    tipo: "Online store",
    resumen: "Online perfume store with a catalog, a cart and payments through Wompi.",
    urlLabel: "View prototype",
    imagenAlt: "Eliab Bohorquez Perfumería online store.",
    reto:
      "The perfume shop needed to sell online with a catalog that is easy to browse by category and a payment method customers in Colombia trust.",
    solucion: [
      "Clickable store prototype to validate the buying journey before coding.",
      "Catalog by category, search, product page and shopping bag.",
      "Online payment with Wompi, with approved and declined payment screens.",
      "Admin dashboard to create and edit products.",
    ],
    resultado: "The clickable prototype is online and is the basis for the production version.",
  },
};

const preciosEn: Record<string, Pick<Precio, "tipo" | "descripcion" | "incluye">> = {
  "Landing page": {
    tipo: "Landing page",
    descripcion: "One page to present a product, a service or a campaign.",
    incluye: ["Custom design", "Form or WhatsApp button", "Adapted to mobile", "Launch"],
  },
  "Web corporativa": {
    tipo: "Company website",
    descripcion: "Your company's site with several sections and an optional blog.",
    incluye: ["Several pages", "Blog you can manage (optional)", "Basic technical SEO", "Analytics"],
  },
  "Tienda en línea": {
    tipo: "Online store",
    descripcion: "Sell online with a catalog, a cart and payments.",
    incluye: ["Catalog and cart", "Payment gateway", "Order dashboard", "Inventory"],
  },
  "App a medida": {
    tipo: "Custom app",
    descripcion: "A web or mobile app built around your process.",
    incluye: ["Requirements mapping", "Clickable prototype", "Delivery in stages", "You own the code"],
  },
};

const CONTENIDO: Record<Idioma, { servicios: Servicio[]; proceso: typeof procesoEs; identidad: typeof identidadEs }> = {
  es: { servicios: serviciosEs, proceso: procesoEs, identidad: identidadEs },
  en: { servicios: serviciosEn, proceso: procesoEn, identidad: identidadEn },
};

export const contenido = (idioma: Idioma) => CONTENIDO[idioma];

export function traducirProyecto(p: Proyecto, idioma: Idioma): Proyecto {
  return idioma === "en" ? { ...p, ...proyectosEn[p.slug] } : p;
}

export function traducirPrecio(p: Precio, idioma: Idioma): Precio {
  return idioma === "en" ? { ...p, ...preciosEn[p.tipo] } : p;
}
