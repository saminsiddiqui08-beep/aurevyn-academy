import type { Metadata } from "next";
import { ApplicationDetail } from "@/features/admin/application-detail";

export const metadata: Metadata = { title: "Application" };

export default async function AdminApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ApplicationDetail id={id} />;
}
