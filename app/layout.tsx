import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Festive Tech Discounts Explained",
  description:
    "Understand why electronics get steep discounts during Diwali and similar festive sales."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
