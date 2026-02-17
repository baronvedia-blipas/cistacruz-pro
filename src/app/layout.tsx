import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Constructora Cistacruz | Construcción y Proyectos Inmobiliarios en Santa Cruz",
  description: "Constructora líder en Santa Cruz de la Sierra. +15 años construyendo proyectos residenciales y comerciales. Preventas, construcción civil y remodelación. 3er Anillo.",
  keywords: "constructora en Santa Cruz, construcción en Santa Cruz de la Sierra, proyectos inmobiliarios Bolivia, constructora 3er anillo Santa Cruz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
