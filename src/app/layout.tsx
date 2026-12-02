import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  title: "New Edge Improvement | Windows & Siding in Illinois",
  description:
      "High-quality windows and siding installation in Illinois since 2006. Get your free inspection.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{ children: React.ReactNode }>) {
  return (
      <html lang="en" className={lexend.variable}>
      <body className="bg-white font-sans text-brand-ink antialiased">
      {children}
      </body>
      </html>
  );
}
