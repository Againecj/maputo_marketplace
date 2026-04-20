import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MobileNav from "@/components/MobileNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kaya Serviços | Maputo",
  description: "Marketplace de serviços locais em Maputo. Pague com M-Pesa ou e-Mola.",
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-MZ" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-gray-50 max-w-md mx-auto shadow-2xl relative`}>
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
