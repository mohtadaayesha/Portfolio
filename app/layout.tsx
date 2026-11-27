import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohtada Ayesha — Creative Developer & AI Explorer",
  description: "Portfolio of Mohtada Ayesha Aalim Chowdhury, Computer Science student at East Delta University. Selected web, software, and machine-learning projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
