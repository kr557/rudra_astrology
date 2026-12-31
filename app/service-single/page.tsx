import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageServiceSingle from "@/components/sections/service-single/PageServiceSingle";

export const metadata: Metadata = { title: "Service Details" };

export default function ServiceSinglePage() {
  return (
    <main>
      <PageHeader title="support groups" crumb="support groups" parent={{ label: "Services", href: "/service" }} />
      <PageServiceSingle />
    </main>
  );
}
