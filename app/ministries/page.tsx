import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageMinistries from "@/components/sections/ministries/PageMinistries";

export const metadata: Metadata = { title: "Ministries" };

export default function MinistriesPage() {
  return (
    <main>
      <PageHeader title="Ministries" crumb="ministries" />
      <PageMinistries />
    </main>
  );
}
