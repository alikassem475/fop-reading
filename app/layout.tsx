import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LiveTolls from "@/components/LiveTolls";
import Behaviors from "@/components/Behaviors";
import { asset } from "@/lib/basePath";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Friends of Palestine Society Reading",
    template: "%s · Friends of Palestine Society Reading",
  },
  description:
    "Friends of Palestine Society at the University of Reading: upcoming events, past events, an introduction to Palestinian history and culture, and how to join us.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0D100A" },
  ],
};

// The two header photos live in public/images. They are set here (not in globals.css)
// so their addresses also work when the site is hosted under a sub-path, e.g. on GitHub Pages.
const photos = {
  "--olive-photo": `url(${asset("/images/olive-harvest-nablus.webp")})`,
  "--aqsa-photo": `url(${asset("/images/jerusalem-view.webp")})`,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={photos}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,700..900&family=Public+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Reem+Kufi:wght@600;700&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <LiveTolls />
        <Behaviors />
      </body>
    </html>
  );
}
