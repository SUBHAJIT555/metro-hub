import Home from "@/components/Home";
import { getSiteNumber } from "@/lib/siteConfig";
import { selectProducts } from "@/lib/productSelector";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Metro Hub | Online Shopping for Electronics, Books, Stationery, and Garments",
  description: "Metro Hub (metro-hub.com) is India's trusted store for electronics, books, stationery, and garments. Honest prices, fast delivery, and support made for Indian shoppers.",
  icons: {
    icon: "/images/logo/icon.svg",
    apple: "/images/logo/icon.svg",
  },
};

export default function HomePage() {
  const siteNumber = getSiteNumber();
  const products = selectProducts(siteNumber);

  return (
    <>
      <Home products={products} />
    </>
  );
}
