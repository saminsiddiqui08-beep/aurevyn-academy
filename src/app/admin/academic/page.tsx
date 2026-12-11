import type { Metadata } from "next";
import { AcademicAdmin } from "@/features/admin/academic";

export const metadata: Metadata = { title: "Academic" };

export default function AdminAcademicPage() {
  return <AcademicAdmin />;
}
