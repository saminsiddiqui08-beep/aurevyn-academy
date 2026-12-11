import type { Role } from "./schemas";

export type PortalArea = "parent" | "student" | "staff" | "admin";

const ACCESS: Record<Role, PortalArea[]> = {
  parent: ["parent"],
  student: ["student"],
  staff: ["staff"],
  admin: ["admin"],
};

export function canOpen(role: Role | null | undefined, area: PortalArea): boolean {
  if (!role) return false;
  return ACCESS[role].includes(area);
}

export function homeFor(role: Role): string {
  return role === "admin" ? "/admin" : `/portal/${role}`;
}

export function areaForPath(pathname: string): PortalArea | null {
  if (pathname.startsWith("/admin")) return "admin";
  const match = pathname.match(/^\/portal\/(parent|student|staff)/);
  return match ? (match[1] as PortalArea) : null;
}
