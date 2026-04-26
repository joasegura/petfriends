import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pet Friends — App de Mascotas",
  description: "Conectando Corazones",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
