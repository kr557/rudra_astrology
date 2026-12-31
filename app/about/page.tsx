import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import AboutUs from "@/components/sections/about/AboutUs";
import VisionMission from "@/components/sections/about/VisionMission";
import OurCounter from "@/components/sections/shared/OurCounter";
import WhatWeDo from "@/components/sections/about/WhatWeDo";
import OurTeam from "@/components/sections/about/OurTeam";
import PastorsMessage from "@/components/sections/about/PastorsMessage";
import CoreValue from "@/components/sections/shared/CoreValue";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main>
      <PageHeader title={<><span>About</span> Us</>} crumb="about us" />
      <AboutUs />
      <VisionMission />
      <OurCounter />
      <WhatWeDo />
      <OurTeam />
      <PastorsMessage />
      <CoreValue />
    </main>
  );
}
