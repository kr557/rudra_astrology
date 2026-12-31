import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageCampaignSingle from "@/components/sections/campaign-single/PageCampaignSingle";

export const metadata: Metadata = { title: "Campaign Details" };

export default function CampaignSinglePage() {
  return (
    <main>
      <PageHeader title="Kids Sports Activity" crumb="kids sports activity" parent={{ label: "campaign", href: "/campaign" }} />
      <PageCampaignSingle />
    </main>
  );
}
