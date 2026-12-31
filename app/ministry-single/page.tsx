import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageMinistrySingle from "@/components/sections/ministry-single/PageMinistrySingle";

export const metadata: Metadata = { title: "Ministry Details" };

export default function MinistrySinglePage() {
  return (
    <main>
      <PageHeader title="Prayer Ministry" crumb="prayer ministry" parent={{ label: "ministry", href: "/ministries" }} />
      <PageMinistrySingle />
    </main>
  );
}
