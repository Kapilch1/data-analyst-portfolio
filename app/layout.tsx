import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://your-domain.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Data Analyst Portfolio | Insights, Dashboards & Decisions",
    template: "%s | Data Analyst Portfolio",
  },
  description:
    "Data Analyst specializing in Power BI, SQL, Python and dashboard development — turning raw data into decisions.",
  keywords: [
    "Data Analyst",
    "Power BI Developer",
    "SQL",
    "Python",
    "Data Visualization",
    "Dashboard Development",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Data Analyst Portfolio | Insights, Dashboards & Decisions",
    description:
      "Data Analyst specializing in Power BI, SQL, Python and dashboard development.",
    url: siteUrl,
    siteName: "Data Analyst Portfolio",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analyst Portfolio",
    description:
      "Data Analyst specializing in Power BI, SQL, Python and dashboard development.",
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="grain antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-signal-blue focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgress />
          <main id="main-content">{children}</main>
          <BackToTop />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
