import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Permanent_Marker, Nunito_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { UtmTracker } from "@/components/UtmTracker";
import {
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  SOCIAL_LINKS,
  RESPONSIBLE_LINE,
} from "@/lib/site";
import "./globals.css";

// latin-ext covers Croatian letters (č, ž, š) in names and "Živjeli".
const alfaSlab = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-alfa-slab",
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-permanent-marker",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // Canonicals are set per route (never here: a layout-level canonical would
  // be inherited and point every page at the homepage).
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF4E8",
};

function Wordmark() {
  return (
    <Link
      href="/"
      className="display flex items-baseline gap-1.5 text-xl no-underline sm:text-2xl"
    >
      <span>WHISKEY</span>
      <span className="text-mess">MESS</span>
    </Link>
  );
}

function Nav() {
  return (
    <header className="border-b-[3px] border-ink bg-cream">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
        <Link href="/" className="flex items-center no-underline">
          <Image
            src="/img/brand/logo-nav.png"
            alt="Whiskey Mess home"
            width={118}
            height={72}
            priority
            className="h-12 w-auto sm:h-16"
          />
        </Link>
        <div className="flex items-center gap-4 sm:gap-7">
          <Link
            href="/messesments"
            className="hidden font-bold no-underline hover:underline hover:decoration-amber hover:decoration-4 hover:underline-offset-4 sm:block"
          >
            Messesments
          </Link>
          <Link
            href="/archive"
            className="hidden font-bold no-underline hover:underline hover:decoration-amber hover:decoration-4 hover:underline-offset-4 sm:block"
          >
            Archive
          </Link>
          <Link
            href="/about"
            className="hidden font-bold no-underline hover:underline hover:decoration-amber hover:decoration-4 hover:underline-offset-4 sm:block"
          >
            About
          </Link>
          <Link
            href="/#signup"
            className="btn btn-mess wobble-sm px-4 py-2 text-sm no-underline sm:px-5"
          >
            Get Issue #0 →
          </Link>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Wordmark />
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-bold">
            <Link href="/messesments" className="no-underline hover:underline">
              Messesments
            </Link>
            <Link href="/archive" className="no-underline hover:underline">
              Archive
            </Link>
            <Link href="/about" className="no-underline hover:underline">
              About
            </Link>
            <Link href="/privacy" className="no-underline hover:underline">
              Privacy
            </Link>
          </div>
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="marker text-sm no-underline hover:underline"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-sm font-semibold opacity-70">
          {RESPONSIBLE_LINE}
        </p>
        <p className="marker mt-3 text-sm opacity-60">
          © {new Date().getFullYear()} Whiskey Mess. Gloriously unsponsored.
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Google Tag Manager preferred; direct GA4 as fallback. Never both.
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="en"
      className={`${alfaSlab.variable} ${permanentMarker.variable} ${nunitoSans.variable}`}
    >
      <body>
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <UtmTracker />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {gtmId ? (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        ) : gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
