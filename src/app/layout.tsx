import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingCta } from "@/components/floating-cta";
import { ChromeGate } from "@/components/chrome-gate";
import { Tracker } from "@/components/tracker";
import { INDEXABLE, SITE } from "@/lib/data";
import { dbConfigured } from "@/lib/supabase";

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image" },
  robots: INDEXABLE ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#3c847c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={body.variable}>
      <body className="flex min-h-screen flex-col">
        <ChromeGate header={<Header />} footer={<Footer />} fab={<FloatingCta />}>
          {children}
        </ChromeGate>
        <Tracker enabled={dbConfigured()} />
      </body>
    </html>
  );
}
