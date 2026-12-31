import type { Metadata } from "next";
import Hero from "@/components/sections/index-video/Hero";
import OurScrollingTicker from "@/components/sections/shared/OurScrollingTicker";
import AboutUs from "@/components/sections/shared/AboutUs";
import JoinWorship from "@/components/sections/shared/JoinWorship";
import OurCounter from "@/components/sections/shared/OurCounter";
import OurMission from "@/components/sections/shared/OurMission";
import OurServices from "@/components/sections/shared/OurServices";
import ServiceTicker from "@/components/sections/shared/ServiceTicker";
import OurMinistries from "@/components/sections/shared/OurMinistries";
import OurSermons from "@/components/sections/shared/OurSermons";
import VerseChurch from "@/components/sections/shared/VerseChurch";
import CtaBox from "@/components/sections/shared/CtaBox";
import OurEvent from "@/components/sections/shared/OurEvent";
import DonateNow from "@/components/sections/shared/DonateNow";
import OurBlog from "@/components/sections/shared/OurBlog";
import SubscribeNewsletter from "@/components/sections/shared/SubscribeNewsletter";

export const metadata: Metadata = { title: "Home - Video" };

export default function IndexVideoPage() {
  return (
    <main>
      <Hero />
      <OurScrollingTicker />
      <AboutUs />
      <JoinWorship />
      <OurCounter />
      <OurMission />
      <OurServices />
      <ServiceTicker />
      <OurMinistries />
      <OurSermons />
      <VerseChurch />
      <CtaBox />
      <OurEvent />
      <DonateNow />
      <OurBlog />
      <SubscribeNewsletter />
    </main>
  );
}
