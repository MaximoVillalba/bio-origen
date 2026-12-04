# BIO ORIGEN — Plataforma Web & Biblioteca Digital

Sitio web oficial de **BIO ORIGEN** (Silvina Caparrós — San Rafael, Mendoza, Argentina), orientado a constelaciones familiares sistémicas (presenciales con caballos y a distancia), membresías de acompañamiento y comercialización de e-books.

## Características principales

- **Arquitectura estática de alto rendimiento:** Renderizado estático con Next.js (App Router) y optimización de activos para carga instantánea en dispositivos móviles.
- **Comunidades y Membresías:** Presentación estructurada de los niveles de acompañamiento (Comunidad Gratuita, Comunidad Pago Único y Membresía Origen) con pasarelas de pago integradas.
- **Biblioteca Digital (E-books):** Catálogo de recorridos de 21, 62 y 90 días con enlaces directos de compra tanto en pesos argentinos (**Mercado Pago**) como en dólares (**PayPal**).
- **Contacto directo:** Integración fluida con WhatsApp para consultas y coordinación de encuentros presenciales o virtuales.
- **Testimonios reales:** Sección responsiva de experiencias verificadas de participantes presenciales, a distancia y de la Membresía Origen.

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Pagos y Conversión:** Mercado Pago, PayPal & WhatsApp API
- **Despliegue:** Vercel (CI/CD conectado a `main`)

## Estructura del Proyecto

```text
bio-origen/
├── public/
│   └── images/          # Portadas de e-books y fotografías de encuentros
├── src/
│   ├── app/
│   │   ├── globals.css  # Estilos globales y tokens de diseño
│   │   ├── layout.tsx   # Metadata, fuentes y estructura base
│   │   └── page.tsx     # Landing principal y secciones del sitio
│   └── data/
│       └── siteData.ts  # Configuración centralizada, catálogo y links de pago
└── package.json

Ejecución Local
Bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Generar build de producción
npm run build

Desarrollado por Maximo Villalba — Ingeniero en Sistemas Informáticos.
