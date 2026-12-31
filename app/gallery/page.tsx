import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageGallery from "@/components/sections/gallery/PageGallery";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <main>
      <PageHeader title="Gallery" crumb="gallery" />
      <PageGallery />
    </main>
  );
}
