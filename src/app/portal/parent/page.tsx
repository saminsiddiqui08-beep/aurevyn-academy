import type { Metadata } from "next";
import { RoleGuard } from "@/features/portal/role-guard";
import { ParentDashboard } from "@/features/portal/parent-dashboard";

export const metadata: Metadata = { title: "Parent" };

export default function ParentPage() {
  return (
    <RoleGuard area="parent">
      <ParentDashboard />
    </RoleGuard>
  );
}
