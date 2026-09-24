import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const oswald = localFont({
  src: "../fonts/oswald-latin-wght-normal.woff2",
  weight: "200 700",
  variable: "--font-oswald",
  display: "swap",
});
const syne = localFont({
  src: "../fonts/syne-latin-wght-normal.woff2",
  weight: "400 800",
  variable: "--font-syne",
  display: "swap",
});
const grotesk = localFont({
  src: "../fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
});
const mono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const title = "Pavan Kumar SG — Product Manager | Enterprise Workflow & Case Management";
const description =
  "Product Manager building enterprise workflow, case-management, CRM and operational products, with hands-on 0→1 product building and business ownership.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Pavan Kumar SG" }],
  keywords: [
    "Product Manager",
    "Enterprise Workflow",
    "Case Management",
    "CRM",
    "Zoho CRM",
    "0 to 1",
    "P&L",
    "Pavan Kumar SG",
  ],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Pavan Kumar SG",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${syne.variable} ${grotesk.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
