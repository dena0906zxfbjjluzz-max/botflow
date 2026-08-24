import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BotFlow — Automatiza tu negocio con bots inteligentes",
  description:
    "Bots para WhatsApp, Mercado Libre, restaurantes y tiendas online. Responde clientes, gestiona pedidos y vende 24/7 sin contratar más personal.",
  keywords: [
    "bots whatsapp",
    "automatización negocio",
    "mercado libre",
    "Perú",
    "tienda online",
  ],
  openGraph: {
    title: "BotFlow — Automatiza tu negocio",
    description: "Bots profesionales para puestos, tiendas y vendedores online.",
    type: "website",
    images: ["/logo-full.svg"],
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="font-sans">{children}</body>
    </html>
  );
}
