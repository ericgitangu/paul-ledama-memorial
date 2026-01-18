import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://paul-ledama-memorial.fly.dev"
  ),
  title: "Celebrating the Life of Paul Ledama | 1983-2026",
  description:
    "A loving tribute to Paul Ledama Sekento - beloved son, father, brother, and friend. June 29, 1983 - January 10, 2026. Rest in eternal peace.",
  keywords:
    "Paul Ledama, memorial, tribute, Kerarapon, celebration of life, eulogy",
  authors: [{ name: "Ledama Family" }],
  openGraph: {
    title: "Celebrating the Life of Paul Ledama | 1983-2026",
    description:
      "A loving tribute to Paul Ledama Sekento - beloved son, father, brother, and friend.",
    type: "website",
    locale: "en_US",
    siteName: "Paul Ledama Memorial",
    // Images auto-detected from app/opengraph-image.png
  },
  twitter: {
    card: "summary_large_image",
    title: "Celebrating the Life of Paul Ledama | 1983-2026",
    description:
      "A loving tribute to Paul Ledama Sekento - beloved son, father, brother, and friend.",
    // Images auto-detected from app/twitter-image.png
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFCFA" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
