import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TomNerb Digital Solutions",
  description:
    "We Turn Your Challenges Into Digital Solutions — Cambodia's startup tech team helping SMEs go digital affordably.",
  keywords: [
    "digital solutions",
    "Cambodia",
    "SME",
    "software development",
    "automation",
    "Phnom Penh",
  ],
  authors: [{ name: "TomNerb Digital Solutions" }],
  openGraph: {
    title: "TomNerb Digital Solutions",
    description:
      "We Turn Your Challenges Into Digital Solutions — Cambodia's startup tech team helping SMEs go digital affordably.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TomNerb Digital Solutions",
    description:
      "We Turn Your Challenges Into Digital Solutions — Cambodia's startup tech team helping SMEs go digital affordably.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1C1C1A]">{children}</body>
    </html>
  );
}
