import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Dashboard",
  description:
    "A futuristic learning dashboard for students to track their progress and stay motivated.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#0a0a0a] text-white antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
