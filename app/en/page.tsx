import type { Metadata } from "next";
import HomePage from "@/components/sections/home/HomePage";
import { dictionaries } from "@/lib/i18n";

const { title, description } = dictionaries.en.meta;
export const metadata: Metadata = { title: { absolute: title }, description };

export default function Page() {
  return <HomePage locale="en" />;
}
