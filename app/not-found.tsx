import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ErrorPage from "@/components/sections/not-found/ErrorPage";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFoundPage() {
  return (
    <main>
      <PageHeader title="Page Not Found" crumb="404 error" />
      <ErrorPage />
    </main>
  );
}
