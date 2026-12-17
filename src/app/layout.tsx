import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pentites Annonces",
  description: "Annonces de ventes d'objets (Next.js, PostgreSQL, Drizzle)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
