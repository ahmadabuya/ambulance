import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://domainkamu.com"),
  // contoh:
  // metadataBase: new URL("https://ambulance24jam.vercel.app"),

  title: "Ambulance 24 Jam Bekasi | Layanan Cepat & Profesional",

  description:
    "Layanan ambulance 24 jam profesional untuk evakuasi pasien, antar rumah sakit, standby event dan ambulance darurat.",

  keywords: [
    "ambulance 24 jam",
    "ambulance bekasi",
    "ambulance murah",
    "ambulance darurat",
    "ambulance standby",
  ],

  openGraph: {
    title: "Ambulance 24 Jam",

    description:
      "Layanan ambulance profesional siap membantu 24 jam.",

    url: "/",

    siteName: "Ambulance24Jam",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],

    locale: "id_ID",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ambulance 24 Jam Bandung",
    description:
      "Layanan ambulance profesional siap membantu 24 jam.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}