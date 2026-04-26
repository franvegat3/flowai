import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlowAI — Automatiza tu Agencia con IA",
  description: "Plug & play de automatización para agencias de marketing premium. Construye tu infraestructura de agentes IA con Claude, Obsidian y n8n en un fin de semana.",
  keywords: "automatización agencias, agentes IA, n8n agencias, Claude AI, Obsidian agencias, automatización marketing",
  openGraph: {
    title: "FlowAI — Automatiza tu Agencia con IA",
    description: "Plug & play de automatización para agencias de marketing premium.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
        {children}
      </body>
    </html>
  );
}
