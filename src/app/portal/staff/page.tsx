import type { Metadata } from "next";
import { RoleGuard } from "@/features/portal/role-guard";
import { StaffDashboard } from "@/features/portal/staff-dashboard";

export const metadata: Metadata = { title: "Teacher" };

export default function StaffPage() {
  return (
    <RoleGuard area="staff">
      <StaffDashboard />
    </RoleGuard>
  );
}
