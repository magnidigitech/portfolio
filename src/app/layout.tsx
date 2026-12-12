import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Venkata Vivek Ghanta | Digital Marketing, Product Development & Business Analysis";
const siteDescription =
  "Portfolio of Venkata Vivek Ghanta — MSc Information Technology (GPA 4.0/4.0), Co-founder of Magni Digitech. Performance marketing, full-stack web product development, and business analysis. Relocating to Edinburgh, UK on 20 December 2026.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Venkata Vivek Ghanta",
    "Digital Marketing",
    "Performance Marketing",
    "Digital Product Development",
    "Business Analysis",
    "Next.js",
    "Edinburgh UK",
    "Magni Digitech",
  ],
  authors: [{ name: "Venkata Vivek Ghanta" }],
  creator: "Venkata Vivek Ghanta",
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: siteTitle,
    description: siteDescription,
    siteName: "Venkata Vivek Ghanta — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-blue-100 selection:text-blue-950">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
