import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "simple — Business made clear",
  description:
    "ERP visual e conectado para transformar processos complexos em uma operação mais clara, simples e pronta para crescer.",
  icons: {
    icon: "/brand/simple-favicon.png",
    shortcut: "/brand/simple-favicon.png",
    apple: "/brand/simple-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-simple-soft text-simple-charcoal">
        {children}
      </body>
    </html>
  );
}
