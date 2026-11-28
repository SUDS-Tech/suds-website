import Header from "../components/services/header";
import LetsWork from "../components/services/letsWork";
import type { Metadata } from "next";
import Webapp from "./web/page";
import ITConsultancy from "./it-consultancy/page";
import Devops from "./devops/page";
import SoftwareInnovation from "./software-innovation/page";
import CustomSoftware from "./custom-software/page";
import FAQSection from "../components/services/faqSection";
import { FAQSchema } from "../components/services/faqSchema";
import MobileApp from "./mobile/page";

export const metadata: Metadata = {
  title: "Software Development Services",
  alternates: {
    canonical: "/services",
  },
  description:
    "SUDS Tech Company Ltd provides custom software development services including web applications, mobile apps, cloud engineering, DevOps, and IT consultancy for businesses and enterprises.",
  keywords: [
    "software development services",
    "web application development",
    "mobile app development",
    "custom software development",
    "DevOps services",
    "cloud engineering",
    "IT consultancy services",
  ],
  openGraph: {
    title: "Software Development Services | SUDS Tech Company Ltd",
    description:
      "Custom web, mobile, cloud, and enterprise software development services for businesses and organizations.",
    url: "https://www.suds-tech.com/services",
    siteName: "SUDS Tech Company Ltd",
    type: "website",
  },
};

function ServicesPage() {
  return (
    <main>
      <FAQSchema />
      <Header />
      {/* <Services /> */}

      <Webapp />

      <MobileApp />

      <ITConsultancy />

      <Devops />

      <SoftwareInnovation />

      <CustomSoftware />

      <LetsWork />
      <FAQSection />
    </main>
  );
}

export default ServicesPage;
