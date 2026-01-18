import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Mortgage Lenders Ontario | Bad Credit & Fast Equity Loans",
  description: "Access home equity with the top private mortgage lenders in Ontario. Fast approvals within 24-48 hours, even with poor credit. Trusted private lending network.",
  keywords: [
    "private mortgage lenders",
    "private lenders ontario",
    "private mortgage lenders ontario",
    "equity loan ontario",
    "bad credit mortgage canada"
  ],
  openGraph: {
    title: "Private Mortgage Lenders Ontario | Bad Credit & Fast Equity Loans",
    description: "Access home equity with the top private mortgage lenders in Ontario. Fast approvals within 24-48 hours.",
    type: "website",
    url: "https://hopewellmortgages.ca/services/private-mortgage",
    images: [
      {
        url: "/assets/images/whyus_2.png",
        width: 1200,
        height: 630,
        alt: "Private Mortgage Lenders Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Mortgage Lenders Ontario | Fast Equity Loans",
    description: "Fast approvals even with poor credit. Trusted private lending network in Ontario.",
    images: ["/assets/images/whyus_2.png"],
  },
};

export default function PrivateMortgageServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
