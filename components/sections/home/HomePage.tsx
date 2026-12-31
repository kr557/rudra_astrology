import { dictionaries, type Locale } from "@/lib/i18n";
import AboutUs from "./AboutUs";
import AllServices from "./AllServices";
import Cta from "./Cta";
import Family from "./Family";
import Hero from "./Hero";
import Kundli from "./Kundli";
import MoreServices from "./MoreServices";
import Motto from "./Motto";
import Services from "./Services";
import ServiceTicker from "./ServiceTicker";
import Ticker from "./Ticker";
import Visit from "./Visit";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <main lang={locale}>
      <Hero t={t} />
      <Ticker t={t} />
      <AboutUs t={t} />
      <Services t={t} />
      <Kundli t={t} />
      <ServiceTicker t={t} />
      <Family t={t} />
      <MoreServices t={t} />
      <AllServices t={t} />
      <Motto t={t} />
      <Cta t={t} />
      <Visit t={t} />
    </main>
  );
}
