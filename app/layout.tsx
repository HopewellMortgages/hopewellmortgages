import type { Metadata } from "next";
import { Merriweather, Roboto } from "next/font/google";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";
import InactivityPopup from "./components/InactivityPopup";

const merriweather = Merriweather({ 
  subsets: ["latin"], 
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather"
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hopewellmortgages.ca"),
  title: {
    default: "Hopewell Mortgages | Expert Mortgage Brokers in Toronto & Ontario",
    template: "%s | Hopewell Mortgages"
  },
  description: "Licensed mortgage broker in Toronto offering expert guidance for residential, commercial, and private financing across Ontario. Secure the best rates today.",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://hopewellmortgages.ca",
    siteName: "Hopewell Mortgages",
    title: "Hopewell Mortgages | Expert Mortgage Brokers in Toronto & Ontario",
    description: "Licensed mortgage broker in Toronto offering expert guidance for residential, commercial, and private financing across Ontario.",
    images: [
      {
        url: "/assets/images/family_image.png",
        width: 1200,
        height: 630,
        alt: "Hopewell Mortgages - Helping Families Secure Their Future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hopewell Mortgages | Expert Mortgage Brokers in Toronto & Ontario",
    description: "Licensed mortgage broker in Toronto offering expert guidance for residential, commercial, and private financing across Ontario.",
    images: ["/assets/images/family_image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "name": "Hopewell Mortgages",
  "image": "https://hopewellmortgages.ca/assets/images/hopewellmortgages_logo_white.png",
  "@id": "https://hopewellmortgages.ca",
  "url": "https://hopewellmortgages.ca",
  "telephone": "+16474056468",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.facebook.com/parasmortgages",
    "https://www.instagram.com/parasmortgages",
    "https://www.linkedin.com/company/parasmortgages"
  ],
  "areaServed": [
    {
      "@type": "City",
      "name": "Toronto"
    },
    {
      "@type": "City",
      "name": "Brampton"
    },
    {
      "@type": "City",
      "name": "Mississauga"
    },
    {
      "@type": "State",
      "name": "Ontario"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${merriweather.variable} ${roboto.variable} font-sans`}>
        {children}
        <CookieConsent />
        <InactivityPopup />
      </body>
    </html>
  );
}
