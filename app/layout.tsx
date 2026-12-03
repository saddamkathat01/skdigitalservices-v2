import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { SITE_CONFIG } from "@/lib/site-data";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Software Development, Web Platforms & Digital Products`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  keywords: [
    "Software Development Company Ajmer",
    "best software development company in Ajmer",
    "Software Development Company in Ajmer",
    "Software Development Company in India",
    "Software Development Services",
    "Web Application Development",
    "Web Application Development Company",
    "Web Application Development Services",
    "Web Application Development India",
    "Web Application Development Company India",
    "Web Application Development Services India",
    "Web Application Development Company in India",
    "Web Application Development Services in India",
    "Web Application Development Company in Ajmer",
    "Web Application Development Services in Ajmer",
    "Next.js Web Development",
    "Next.js Web Development Company",
    "Next.js Web Development Services",
    "Next.js Web Development India",
    "Custom Enterprise Portals",
    "Payment Gateway Integration",
    "SKCAD Browser CAD",
    "SK Digital Services",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Software Development & Digital Products`,
    description: SITE_CONFIG.description,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: "/images/icon.png",
    shortcut: "/images/icon.png",
    apple: "/images/icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "SK Digital Services",
  url: "https://www.skdigitalservices.online",
  logo: "https://www.skdigitalservices.online/images/main_logo.webp",
  description:
    "Custom web application development, enterprise portals, workflow automation, and technical SEO engineering.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ajmer",
    addressRegion: "Rajasthan",
    postalCode: "305001",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-7877273718",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://github.com/techsaddam",
    "https://www.linkedin.com/in/saddam-kathat",
    "https://www.amazon.com/author/techsaddam",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}