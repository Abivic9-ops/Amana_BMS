import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "@/context/role-context";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Amana BMS — Multi-Tenant School Book Management Platform",
  description: "Kenya's trusted digital accountability platform for school book inventory, circulation, fines, and Ministry textbook allocations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-slate-50 text-slate-900 selection:bg-amber-500/20 selection:text-amber-600">
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}
