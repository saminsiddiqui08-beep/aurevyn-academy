import type { Metadata } from "next";
import { Enquiries } from "@/features/admin/enquiries";

export const metadata: Metadata = { title: "Enquiries" };

export default function AdminEnquiriesPage() {
  return <Enquiries />;
}
