import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BIO ORIGEN · Silvina Caparrós | Volver a tu origen",
  description:
    "Espacio de autoconocimiento, constelaciones familiares virtuales y experiencias presenciales con caballos en San Rafael, Mendoza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
