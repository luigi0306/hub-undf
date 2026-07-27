import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  weight: ["400", "600", "700", "800"],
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
  themeColor: "#f8f9fa",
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
    <html lang="pt-BR" className={`${nunito.variable} h-full`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
