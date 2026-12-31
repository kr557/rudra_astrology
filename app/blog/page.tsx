import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PageBlog from "@/components/sections/blog/PageBlog";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <main>
      <PageHeader title="Latest Articles" crumb="blog" />
      <PageBlog />
    </main>
  );
}
