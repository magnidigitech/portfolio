import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteTitle = "Venkata Vivek Ghanta | Digital Marketing & Growth Strategist";
const siteDescription =
  "Explore Venkata Vivek Ghanta's work in performance marketing, paid media and digital products, featuring 30+ clients and 6.17M organic views.";

export const metadata: Metadata = {
  metadataBase: new URL("https://venkatavivek.com"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "https://venkatavivek.com",
  },
  keywords: [
    "Venkata Vivek Ghanta",
    "Digital Marketing & Growth Strategist",
    "Performance Marketing",
    "Paid Media",
    "Digital Product Development",
    "Edinburgh UK",
    "Magni Digitech",
  ],
  authors: [{ name: "Venkata Vivek Ghanta", url: "https://venkatavivek.com" }],
  creator: "Venkata Vivek Ghanta",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://venkatavivek.com",
    title: siteTitle,
    description: siteDescription,
    siteName: "VVG. — Venkata Vivek Ghanta",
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Venkata Vivek Ghanta",
  url: "https://venkatavivek.com",
  jobTitle: "Digital Marketing & Growth Strategist",
  worksFor: {
    "@type": "Organization",
    name: "Magni Digitech Private Limited",
    url: "https://magnidigitech.com",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "University of Cincinnati",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/in/ghantavenkatavivek/",
    "https://github.com/magnidigitech",
    "https://magnidigitech.com",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#1e3a5f]/15 selection:text-[#202020]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
