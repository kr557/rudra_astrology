import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageCampaign from "@/components/sections/campaign/PageCampaign";

export const metadata: Metadata = { title: "Campaigns" };

export default function CampaignPage() {
  return (
    <main>
      <PageHeader title="Our Campaigns" crumb="campaigns" />
      <PageCampaign />
    </main>
  );
}
