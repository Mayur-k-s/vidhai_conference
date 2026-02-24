import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google"; // Using Inter and Nunito
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vidhai Conference",
  description: "Seeding Intelligence, Nurturing Growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${nunito.variable} antialiased bg-[#0a1a0f] text-white font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
