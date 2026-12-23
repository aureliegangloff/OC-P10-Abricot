import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "../components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abricot",
  description: "SaaS de Gestion de Projet Collaboratif",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex flex-col flex-1 items-center justify-center">
          <Header />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
