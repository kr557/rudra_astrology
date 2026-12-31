import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageSermonsSingle from "@/components/sections/sermons-single/PageSermonsSingle";

export const metadata: Metadata = { title: "Sermon Details" };

export default function SermonsSinglePage() {
  return (
    <main>
      <PageHeader title="Start a New Way of Living" crumb="start a new way of living" parent={{ label: "sermons", href: "/sermons" }} />
      <PageSermonsSingle />
    </main>
  );
}
