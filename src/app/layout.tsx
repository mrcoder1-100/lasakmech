import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nano Mechanics | Precision Engineering & Cinematic Scrollytelling",
  description: "Experience advanced engineering showcasing high-precision industrial components, CNC aerospace parts, and robotics hardware with cinematic product visualization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full bg-[#0a0a0a] text-slate-100 flex flex-col font-sans select-none overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
