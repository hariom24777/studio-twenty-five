import type { Metadata } from "next";
import { Cabin } from "next/font/google";
import "./globals.css";
import "@/components/Navbar";
import Navbar from "@/components/Navbar";

const cabinFont = Cabin({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Studio Twenty Five",
  description: "Studio Twenty Five by Hariom",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cabinFont.className}>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
