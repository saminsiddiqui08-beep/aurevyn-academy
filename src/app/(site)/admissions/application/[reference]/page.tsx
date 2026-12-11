import type { Metadata } from "next";
import { ApplicationStatusView } from "@/features/admissions/application-status";

export const metadata: Metadata = { title: "Application status", robots: { index: false } };

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  return <ApplicationStatusView reference={decodeURIComponent(reference)} />;
}
