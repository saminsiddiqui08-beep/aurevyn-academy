import type { Metadata } from "next";
import { ApplicationsList } from "@/features/admin/applications-list";

export const metadata: Metadata = { title: "Admissions" };

export default function AdminAdmissionsPage() {
  return <ApplicationsList />;
}
