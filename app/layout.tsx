import type { Metadata, Viewport } from "next";
import {
  Inter,
  Fraunces,
  IBM_Plex_Mono,
  Jersey_25,
  Bodoni_Moda,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import MotionSafety from "@/components/MotionSafety";
import CustomCursor from "@/components/fx/CustomCursor";
import TabWink from "@/components/fx/TabWink";
import TrainEasterEgg from "@/components/fx/TrainEasterEgg";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { SITE, SOCIALS } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Editorial serif for display headlines.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

// Pixel-serif display — the GIC "Mondwest" move. Headlines only.
const jersey = Jersey_25({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jersey",
  display: "swap",
});

// Vogue-register Didone — high-contrast fashion serif. Hero headline only.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

// Mono for "Fig." labels and small annotations.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Equator AI — The AI back-office company of Mumbai",
    template: "Equator AI — %s",
  },
  description: SITE.description,
  keywords: [
    "Equator AI",
    "AI operating system",
    "Indian SME",
    "AI agents",
    "WhatsApp business AI",
    "AI back-office",
    "small business automation India",
  ],
  openGraph: {
    title: "Equator AI — The AI back-office company of Mumbai",
    description: SITE.description,
    type: "website",
    locale: "en_IN",
    siteName: "Equator AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Equator AI — The AI back-office company of Mumbai",
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0A0D" },
  ],
  colorScheme: "light dark",
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Equator AI",
  url: SITE.url,
  description: SITE.description,
  email: SITE.contactEmail,
  sameAs: SOCIALS.map((s) => s.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} ${plexMono.variable} ${jersey.variable} ${bodoni.variable}`}
    >
      <body>
        {/*
          Runs synchronously during HTML parse — the one moment guaranteed to
          execute even in a frozen/backgrounded tab (where deferred effects,
          timers and rAF never fire). If animations can't run, mark the doc so
          CSS shows content statically instead of leaving it stuck at opacity:0.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||document.visibilityState==='hidden'||!document.hasFocus()){document.documentElement.classList.add('reveal-fallback');}}catch(e){}})();",
          }}
        />
        {/*
          Theme bootstrap — must run before first paint so a returning
          dark-mode reader never sees a white flash. Stored choice wins;
          otherwise follow the OS. The ThemeToggle keeps it in sync.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('eq-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        <MotionSafety />
        <CustomCursor />
        <TabWink />
        <TrainEasterEgg />
        <WaitlistProvider>
          <SmoothScroll>
            <Nav />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </WaitlistProvider>
      </body>
    </html>
  );
}
