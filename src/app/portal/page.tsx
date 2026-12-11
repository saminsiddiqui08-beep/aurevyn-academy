import type { Metadata } from "next";
import { RolePicker } from "@/features/portal/role-picker";

export const metadata: Metadata = { title: "Choose a demo role" };

export default function PortalPage() {
  return <RolePicker />;
}
