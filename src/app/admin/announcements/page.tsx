import type { Metadata } from "next";
import { AnnouncementsAdmin } from "@/features/admin/announcements";

export const metadata: Metadata = { title: "Announcements" };

export default function AdminAnnouncementsPage() {
  return <AnnouncementsAdmin />;
}
