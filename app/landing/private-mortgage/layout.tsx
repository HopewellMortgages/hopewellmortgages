import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Mortgage Lenders Ontario | Fast Approval | Hopewell Mortgages",
  description: "Connect with the top private mortgage lenders in Ontario. Access up to 80% home equity with flexible terms and fast 24H approvals. Trusted private lending solutions.",
  keywords: [
    "private mortgage lenders",
    "private lenders ontario",
    "private mortgage lenders ontario",
    "private mortgage ontario"
  ],
  openGraph: {
    title: "Private Mortgage Ontario | Fast 24H Approval | Hopewell Mortgages",
    description: "Access up to 80% of your home's equity with a private mortgage in Ontario. No GDS/TDS requirements, flexible credit accepted.",
    type: "website",
    url: "https://hopewellmortgages.ca/landing/private-mortgage",
    images: [
      {
        url: "/assets/images/whyus_1.png",
        width: 1200,
        height: 630,
        alt: "Private Mortgage Solutions Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Mortgage Ontario | Fast 24H Approval",
    description: "Access up to 80% of your home's equity with a private mortgage in Ontario.",
    images: ["/assets/images/whyus_1.png"],
  },
};

export default function PrivateMortgageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
