import type { Metadata } from "next";
import { ContentAdmin } from "@/features/admin/content";

export const metadata: Metadata = { title: "Site content" };

export default function AdminContentPage() {
  return <ContentAdmin />;
}
