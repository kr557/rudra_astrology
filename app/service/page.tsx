import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageServices from "@/components/sections/service/PageServices";
import CoreValue from "@/components/sections/shared/CoreValue";

export const metadata: Metadata = { title: "Services" };

export default function ServicePage() {
  return (
    <main>
      <PageHeader title="Services" crumb="services" />
      <PageServices />
      <CoreValue />
    </main>
  );
}
