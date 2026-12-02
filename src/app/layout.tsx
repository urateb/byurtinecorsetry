import type { Metadata } from "next";
import "./globals.css";

const title = "BYURTINE — Independent Corsetry Atelier";
const description = "An independent atelier exploring the corset. Selected works, a lookbook and an archive of historical and contemporary corsetry.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
