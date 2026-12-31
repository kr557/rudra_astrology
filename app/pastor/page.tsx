import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageTeam from "@/components/sections/pastor/PageTeam";

export const metadata: Metadata = { title: "Pastor" };

export default function PastorPage() {
  return (
    <main>
      <PageHeader title="Pastor" crumb="pastor" />
      <PageTeam />
    </main>
  );
}
