import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trypucie Hotel dla zwierząt | Koło Białegostoku",
  description: "Komfortowy hotel dla psów, kotów i innych zwierząt domowych. Profesjonalna opieka od 2012 roku. Trypucie koło Białegostoku. Tel: 606 263 233",
  openGraph: {
    title: "Trypucie Hotel dla zwierząt",
    description: "Komfortowy pobyt dla psów, kotów i innych zwierząt. Od 2012 roku.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
