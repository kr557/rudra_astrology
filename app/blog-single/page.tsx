import type { Metadata } from "next";
import PageHeader from "@/components/sections/blog-single/PageHeader";
import PageSinglePost from "@/components/sections/blog-single/PageSinglePost";

export const metadata: Metadata = { title: "Blog Details" };

export default function BlogSinglePage() {
  return (
    <main>
      <PageHeader />
      <PageSinglePost />
    </main>
  );
}
