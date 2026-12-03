export const SITE_CONFIG = {
  brandName: "BIO ORIGEN",
  author: "Silvina Caparrós",
  location: "San Rafael, Mendoza, Argentina",
  paymentLinks: {
    comunidadMercadoPago: "https://mpago.la/2sBRy9t", // Pegar link de suscripción de Mercado Pago
    comunidadPaypal: "https://www.paypal.com/ncp/payment/FRVDKFN2852HL",      // Pegar link de PayPal USD 5
    membresiaMercadoPago: "https://mpago.la/2SF5zMz", // Pegar link de Mercado Pago ($30.000 ARS)
    membresiaPaypal: "https://www.paypal.com/ncp/payment/U7Y64MQR59AH2",      // Pegar link de PayPal USD 40      // Pegar link de PayPal / Stripe USD
    grupoGratuitoWhatsapp: "", // Pegar link directo de invitación si existe
  },
  images: {
    hero: "/images/hero-silvina.jpg",           // Ej: "/images/hero-caballos.jpg"
    vincor: "/images/vincor.jpg",         // Ej: "/images/vincor.jpg"
    vincorCaballos: "/images/vincor-caballos.jpg", // Ej: "/images/vincor-caballos.jpg"
    sobreMi: "/images/silvina-perfil.jpg",        // Ej: "/images/silvina.jpg"
  },
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Comunidad", href: "#comunidades" },
  { label: "Constelaciones", href: "#virtual" },
  { label: "Caballos", href: "#caballos" },
  { label: "Biblioteca", href: "#biblioteca" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

export const COMUNIDADES = [
  {
    id: "gratuita",
    num: "01",
    tag: "Grupo de WhatsApp · Gratuito",
    title: "Conectá con ORIGEN",
    description:
      "Un espacio abierto de bienvenida, mensajes inspiradores y novedades sobre talleres, encuentros y propuestas de BIO ORIGEN.",
    price: "Acceso gratuito",
    meta: null,
    cta: "Quiero sumarme",
    variant: "default" as const,
    actionType: "whatsapp" as const,
    whatsappMessage:
      "Hola Silvina, quiero sumarme al grupo gratuito Conectá con ORIGEN.",
  },
  {
    id: "comunidad-mensual",
    num: "02",
    tag: "Comunidad privada · Mensual",
    title: "Comunidad BIO ORIGEN",
    description:
      "Un lugar de pertenencia donde compartimos reflexiones, audios, herramientas y ejercicios de autoconocimiento para incorporar a la vida cotidiana.",
    price: "$5.000 ARS / USD 5",
    meta: "Suscripción mensual",
    cta: "Quiero ser parte",
    variant: "sage" as const,
    actionType: "modal-comunidad" as const,
    whatsappMessage:
      "Hola Silvina, quiero ser parte de la Comunidad BIO ORIGEN ($5.000 ARS / USD 5).",
  },
  {
    id: "membresia",
    num: "03",
    tag: "Encuentros virtuales en vivo",
    title: "Membresía BIO ORIGEN",
    description:
      "Un espacio de acompañamiento y profundización con encuentros grupales, meditaciones guiadas, trabajos vivenciales y propuestas de integración.",
    price: "$30.000 ARS / USD 40",
    meta: "Suscripción mensual",
    cta: "Suscribirme",
    variant: "lav" as const,
    actionType: "modal-membresia" as const,
    whatsappMessage:
      "Hola Silvina, me gustaría recibir información sobre la Membresía BIO ORIGEN que comienza en febrero.",
  },
];

export const VIRTUAL_SERVICES = [
  {
    id: "vincor",
    tag: "Virtual · Individual",
    title: "Constelaciones con Vincor",
    description:
      "A través de los muñecos Vincor, exploramos de forma simbólica los vínculos, las historias familiares y los patrones que deseás comprender.",
    cta: "Consultar por una sesión",
    imageKey: "vincor" as const,
    whatsappMessage:
      "Hola Silvina, quiero consultar por una sesión virtual de Constelaciones con Vincor.",
  },
  {
    id: "vincor-caballos",
    tag: "Virtual · Individual",
    title: "Constelaciones con Vincor y caballos",
    description:
      "Una experiencia que integra los muñecos Vincor con el acompañamiento de los caballos, a través de videollamada. Yo estaré en el campo y vos podrás participar desde tu propio espacio.",
    cta: "Consultar por una experiencia",
    imageKey: "vincorCaballos" as const,
    whatsappMessage:
      "Hola Silvina, quiero consultar por una experiencia virtual de Constelaciones con Vincor y caballos.",
  },
];

export const CABALLOS_EXPERIENCES = [
  {
    tag: "01 · Mirada sistémica",
    title: "Constelaciones familiares",
    description:
      "Explorá los vínculos, las dinámicas familiares y el lugar que ocupás en tu historia.",
  },
  {
    tag: "02 · Mirada emocional",
    title: "Descodificación biológica",
    description:
      "Un espacio de reflexión sobre vivencias, emociones y significados personales, sin atribuir enfermedades a conflictos emocionales.",
  },
  {
    tag: "03 · Raíces",
    title: "Análisis transgeneracional",
    description:
      "Una mirada a tu historia familiar, sus relatos, sus legados y los patrones que reconocés en tu presente.",
  },
  {
    tag: "04 · Linaje femenino",
    title: "Memorias del útero",
    description:
      "Una experiencia simbólica para explorar tu historia femenina, honrar tu linaje y dar lugar a tu energía creadora.",
  },
  {
    tag: "05 · Tu propio valor",
    title: "Amor propio",
    description:
      "Un encuentro para reconocer tu valor, tus necesidades, tus límites y tu relación con vos misma.",
  },
  {
    tag: "06 · Apertura",
    title: "Merecimiento y abundancia",
    description:
      "Explorá tus creencias acerca de recibir, elegir y permitirte nuevas posibilidades.",
  },
];

export interface EbookItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  coverImage?: string;
  paymentLink?: string;
  mercadoPagoLink?: string;
  paypalLink?: string;
}

export const BIBLIOTECA_CATEGORIES: EbookItem[] = [
  {
    id: "la-fuerza-de-mama",
    title: "Tomar la fuerza de mamá",
    description: "Cuidado, límites y seguridad interior. Autonomía y elección.",
    duration: "21 días",
    price: "Pago online disponible",
    coverImage: "/images/ebook-fuerza-mama.jpg",
    mercadoPagoLink: "https://mpago.la/11rFXzu",
    paypalLink: "https://www.paypal.com/ncp/payment/P88QHYF7SDM4N",
  },
  {
    id: "la-fuerza-de-papa",
    title: "Tomar la fuerza de papá",
    description: "Dinero, límites y seguridad interior. Dirección, protección y sostén.",
    duration: "21 días",
    price: "Pago online disponible",
    coverImage: "/images/ebook-fuerza-papa.jpg",
    mercadoPagoLink: "https://mpago.la/25ChA9D",
    paypalLink: "https://www.paypal.com/ncp/payment/9VA9JJEZSZ4KA",
  },
  {
    id: "62-dias-abundancia",
    title: "62 días de abundancia",
    description: "Intenciones, hábitos y apertura a nuevas posibilidades.",
    duration: "62 días",
    price: "Pago online disponible",
    coverImage: "/images/ebook-62-dias.jpg",
    mercadoPagoLink: "https://mpago.la/1fPSE3V",
    paypalLink: "https://www.paypal.com/ncp/payment/YV9DXXUCJJPYG",
  },
  {
    id: "90-dias",
    title: "90 días hacia la abundancia",
    description: "Transforma tu energía en 90 días. Recorrido profundo de introspección y expansión.",
    duration: "90 días",
    price: "Pago online disponible",
    coverImage: "/images/ebook-90-dias.jpg",
    mercadoPagoLink: "https://mpago.la/23AmLa7",
    paypalLink: "https://www.paypal.com/ncp/payment/JZNH4WGXEJUHE",
  },
];

export const DURATIONS = ["21 días", "62 días", "90 días"];


















