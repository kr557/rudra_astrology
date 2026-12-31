import type { Metadata } from "next";
import { Fira_Sans_Condensed, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";

// Order matters: custom.css overrides everything above it.
import "@/styles/bootstrap.min.css";
import "@/styles/slicknav.min.css";
import "swiper/css/bundle";
import "@/styles/all.css";
import "@/styles/animate.css";
import "@/styles/magnific-popup.css";
import "@/styles/mousecursor.css";
import "plyr/dist/plyr.css";
import "@/styles/custom.css";
import "@/styles/next.css";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Preloader from "@/components/layout/Preloader";
import Cursor from "@/components/ui/Cursor";
import Lightbox from "@/components/ui/Lightbox";
import PageEffects from "@/components/ui/PageEffects";
import { site } from "@/lib/site";

const fira = Fira_Sans_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fira",
  display: "swap",
});

const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-gujarati",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/images/logo/logo-color-2.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="gu"
      className={`${fira.variable} ${gujarati.variable} ${devanagari.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <Preloader />
        <Header />
        {children}
        <Footer />
        <Cursor />
        <Lightbox />
        <PageEffects />
      </body>
    </html>
  );
}
