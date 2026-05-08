import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { FloatingActions } from "@/components/FloatingActions";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://genchukuk.com"),
  title: {
    default: "GENÇ HUKUK & DANIŞMANLIK | Trafik Kazası ve Sigorta Avukatı",
    template: "%s | GENÇ HUKUK & DANIŞMANLIK",
  },
  description:
    "Esenyurt ve Beylikdüzü çevresinde trafik kazası, araç değer kaybı, sigorta tazminatı ve icra hukuku alanlarında profesyonel hukuki destek.",
  keywords: [
    "sigorta avukatı",
    "trafik kazası avukatı",
    "kaza avukatı",
    "araç değer kaybı",
    "değer kaybı avukatı",
    "sigorta tazminatı",
    "trafik kazası tazminatı",
    "Beylikdüzü sigorta avukatı",
    "Esenyurt trafik kazası avukatı",
    "Esenyurt kaza avukatı",
    "değer kaybı başvurusu",
  ],
  openGraph: {
    title: "GENÇ HUKUK & DANIŞMANLIK",
    description:
      "Trafik kazası, sigorta uyuşmazlıkları ve araç değer kaybı süreçlerinde güven veren hukuki destek.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
