import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageContactUs from "@/components/sections/contact/PageContactUs";
import GoogleMap from "@/components/sections/contact/GoogleMap";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <main>
      <PageHeader title="Contact Us" crumb="contact us" />
      <PageContactUs />
      <GoogleMap />
    </main>
  );
}
