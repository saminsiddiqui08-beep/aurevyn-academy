import type { Metadata } from "next";
import { RoleGuard } from "@/features/portal/role-guard";
import { StudentDashboard } from "@/features/portal/student-dashboard";

export const metadata: Metadata = { title: "Student" };

export default function StudentPage() {
  return (
    <RoleGuard area="student">
      <StudentDashboard />
    </RoleGuard>
  );
}
