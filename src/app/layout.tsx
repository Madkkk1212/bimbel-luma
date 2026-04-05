import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import BackgroundBlobs from "@/components/BackgroundBlobs";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bimbel Luma | Premium Tutoring Platform",
  description: "Bimbel Luma membantu siswa SD, SMP, dan SMA mencapai target akademik dengan pengajaran terbaik dan kurikulum modern.",
  keywords: ["bimbel", "les privat", "SD", "SMP", "SMA", "belajar online", "kursus", "indonesia"],
  authors: [{ name: "Bimbel Luma Team" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <BackgroundBlobs />
        <Navbar />
        <main className="main-content">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
