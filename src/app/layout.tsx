import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arnergy Solar Dashboard",
  description: "Project dashboard for Arnergy Solar Ltd",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} bg-[#F9FAFB] text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
