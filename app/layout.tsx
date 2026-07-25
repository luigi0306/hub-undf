import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hub UnDF",
    template: "%s | Hub UnDF",
  },
  description:
    "Plataforma de gestão acadêmica participativa e transparência institucional da Universidade do Distrito Federal.",
  manifest: "/manifest.json",
  keywords: ["UnDF", "gestão acadêmica", "transparência", "estudantes", "universidade"],
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
