import React from "react";
import MailSuccess from "@/components/MailSuccess";

import { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Order Confirmed | Metro Hub",
  description: `Thank you for your order. ${siteConfig.brand.name} will process and deliver it soon.`,
  icons: {
    icon: "/images/logo/icon.svg",
    apple: "/images/logo/icon.svg",
  },
};

const MailSuccessPage = () => {
  return (
    <main>
      <MailSuccess />
    </main>
  );
};

export default MailSuccessPage;
