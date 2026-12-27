import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "INDOMO | Invierte en tierra, invierte con certeza",
    template: "%s | INDOMO",
  },
  description:
    "En Indomo Desarrollos creemos que invertir no es solo adquirir un terreno, es sembrar las raíces de tu futuro.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-white text-ink-primary font-sans">
        {children}
      </body>
    </html>
  );
}
