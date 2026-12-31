import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageSermons from "@/components/sections/sermons/PageSermons";

export const metadata: Metadata = { title: "Sermons" };

export default function SermonsPage() {
  return (
    <main>
      <PageHeader title="sermons" crumb="sermons" />
      <PageSermons />
    </main>
  );
}
