export const SITE_CONFIG = {
  brandName: "BIO ORIGEN",
  author: "Silvina Caparrós",
  location: "San Rafael, Mendoza, Argentina",
  paymentLinks: {
    comunidadMercadoPago: "https://www.mercadopago.com.ar/checkout/v1/payment/redirect/ab6f33d9-d7eb-49a3-a1cd-9ea3b4e069a3/review/?source=link&router-request-id=8f8b3973-fd20-4781-9187-4a94ea0f5c9f&preference-id=479098928-7bbb467f-3d17-4edf-bd56-3039984643ac&p=942994aae3ddb4eaf52fb782f6e7f114", // Pegar link de suscripción de Mercado Pago
    comunidadPaypal: "",      // Pegar link de PayPal / Stripe USD
    grupoGratuitoWhatsapp: "", // Pegar link directo de invitación si existe
  },
  images: {
    hero: "/images/hero-silvina.jpg",           // Ej: "/images/hero-caballos.jpg"
    vincor: "",         // Ej: "/images/vincor.jpg"
    vincorCaballos: "/images/encuentro-campo.jpg", // Ej: "/images/vincor-caballos.jpg"
    sobreMi: "/images/hero-silvina.jpg",        // Ej: "/images/silvina.jpg"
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
    meta: "Por mes · Lanzamiento: 7 de diciembre de 2026",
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
    price: "Volvemos en febrero",
    meta: "Febrero de 2027 · Consultá modalidad y arancel",
    cta: "Quiero recibir información",
    variant: "lav" as const,
    actionType: "whatsapp" as const,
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
  paymentLink?: string;
}

export const BIBLIOTECA_CATEGORIES: EbookItem[] = [
  {
    id: "sanacion-mama",
    title: "Sanación de mamá",
    description: "Historia materna, vínculos y ejercicios de reflexión.",
    duration: "21 días",
    price: "Consultar arancel",
  },
  {
    id: "sanacion-papa",
    title: "Sanación de papá",
    description: "Historia paterna, seguridad y lugar en la vida.",
    duration: "21 días",
    price: "Consultar arancel",
  },
  {
    id: "manifestacion",
    title: "Manifestación consciente",
    description: "Intenciones, hábitos y nuevas posibilidades.",
    duration: "33 días",
    price: "Consultar arancel",
  },
  {
    id: "amor-propio",
    title: "Amor propio y merecimiento",
    description: "Ejercicios, cartas y prácticas de reflexión personal.",
    duration: "60 días",
    price: "Consultar arancel",
  },
  {
    id: "linaje",
    title: "Linaje y árbol familiar",
    description: "Materiales para explorar tu historia transgeneracional.",
    duration: "66 días",
    price: "Consultar arancel",
  },
  {
    id: "meditaciones",
    title: "Meditaciones y rituales",
    description: "Recursos para tus espacios de introspección.",
    duration: "90 días",
    price: "Consultar arancel",
  },
];

export const DURATIONS = ["21 días", "33 días", "60 días", "66 días", "90 días"];


