import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://one-jab-mma-preview.vercel.app"),
  title: "One Jab MMA Club · Model Town",
  description: "One Jab MMA Club in Model Town, Lahore — Lahore's only 5-star rated MMA club.",
  openGraph: {
    title: "One Jab MMA Club · Model Town",
    description: "Model Town, Lahore's dedicated MMA club. Train striking, grappling & fight conditioning.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}