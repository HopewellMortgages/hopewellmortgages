import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Have questions? Reach out to Hopewell Mortgages for expert guidance on residential, commercial, and private mortgage solutions.",
  openGraph: {
    title: "Contact Hopewell Mortgages | Expert Advice",
    description: "Reach out to us for expert mortgage guidance. We respond within 2 hours.",
    url: "https://hopewellmortgages.ca/contact",
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
