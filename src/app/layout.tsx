import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noor-technologies-v2.vercel.app"),
  title: {
    default: "NOOR Technologies — Digital, made different.",
    template: "%s — NOOR Technologies",
  },
  description:
    "NOOR Technologies is an independent digital studio in Rewa, India. We design and build thoughtful websites, web applications and e-commerce experiences.",
  applicationName: "NOOR Technologies",
  openGraph: {
    title: "NOOR Technologies — Digital, made different.",
    description:
      "We design, build and launch digital experiences that move ambitious businesses forward.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
