import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abiy — Full-Stack Software Developer",
  description:
    "Portfolio of Abiy, a full-stack software developer building modern web applications and digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}