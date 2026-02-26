import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daksh Deshpande — Developer Portfolio",
  description:
    "Portfolio of Daksh Deshpande – B.Tech 2nd Year Student, aspiring software engineer & full-stack developer skilled in Python, JavaScript, React, Node.js, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
