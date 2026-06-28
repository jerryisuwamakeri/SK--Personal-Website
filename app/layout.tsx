import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const display = localFont({
  src: "./fonts/BebasNeue.woff2",
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: "./fonts/Inter.woff2",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stevenkefas.com"),
  title: {
    default: "Steven Kefas — Investigative Journalist",
    template: "%s — Steven Kefas",
  },
  description:
    "Independent investigative journalist reporting on security, governance, and human rights in Nigeria's Middle Belt.",
  authors: [{ name: "Steven Kefas" }],
  openGraph: {
    title: "Steven Kefas — Investigative Journalist",
    description:
      "Independent reporting on security, governance, and human rights in Nigeria's Middle Belt.",
    type: "website",
    images: ["/images/portrait.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Steven Kefas — Investigative Journalist",
    description: "Independent reporting on security, governance, and human rights.",
    images: ["/images/portrait.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
