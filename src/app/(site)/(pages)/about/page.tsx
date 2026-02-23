import About from "@/components/About";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "About Us | Metro Hub",
  description: "Learn about Metro Hub—India's trusted store for electronics, books, stationery, and garments. metro-hub.com",
  // other metadata
};

const AboutPage = () => {
  return (
    <main>
      <About />
    </main>
  );
};

export default AboutPage;
