import Hero from "@/components/sections/home/Hero";
import OurScrollingTicker from "@/components/sections/home/OurScrollingTicker";
import AboutUs from "@/components/sections/home/AboutUs";
import JoinWorship from "@/components/sections/home/JoinWorship";
import OurMission from "@/components/sections/home/OurMission";
import ServiceTicker from "@/components/sections/home/ServiceTicker";
import OurMinistries from "@/components/sections/home/OurMinistries";
import OurSermons from "@/components/sections/home/OurSermons";
import VerseChurch from "@/components/sections/shared/VerseChurch";
import CtaBox from "@/components/sections/shared/CtaBox";
import OurEvent from "@/components/sections/shared/OurEvent";
import DonateNow from "@/components/sections/shared/DonateNow";
import OurBlog from "@/components/sections/shared/OurBlog";
import SubscribeNewsletter from "@/components/sections/shared/SubscribeNewsletter";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <OurScrollingTicker />
      <AboutUs />
      <JoinWorship />
      <OurMission />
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
