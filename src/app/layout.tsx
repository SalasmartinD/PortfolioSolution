import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import WebBackground from "@/components/WebBackground";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-solution-85fm.vercel.app"),
  title: "Salas Martín - Portafolio",
  description:
    "Software Engineer Full-Stack enfocado en React, TypeScript y Supabase, con experiencia integrando IA en productos reales.",
  icons: {
    icon: "/favicon.png",
    apple: "/icon-192.png",
  },
  openGraph: {
    title: "Salas Martín - Portafolio",
    description:
      "Software Engineer Full-Stack enfocado en React, TypeScript y Supabase, con experiencia integrando IA en productos reales.",
    type: "website",
    url: "/",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased flex flex-col">
        <WebBackground />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
