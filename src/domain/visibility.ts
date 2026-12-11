import type { Announcement, Audience, SchoolEvent } from "./schemas";

export type Viewer =
  | { kind: "public" }
  | { kind: "parent"; classIds: string[] }
  | { kind: "student"; classId: string }
  | { kind: "staff"; classIds: string[] };

function audienceVisible(audience: Audience, classId: string | undefined, viewer: Viewer): boolean {
  if (audience === "public") return true;
  switch (viewer.kind) {
    case "public":
      return false;
    case "parent":
      return (
        audience === "parents" ||
        (audience === "class" && !!classId && viewer.classIds.includes(classId))
      );
    case "student":
      return audience === "students" || (audience === "class" && classId === viewer.classId);
    case "staff":
      return audience === "staff" || audience === "class";
  }
}

export function visibleAnnouncements(
  items: Announcement[],
  viewer: Viewer,
  now = new Date(),
): Announcement[] {
  return items
    .filter((item) => item.published && new Date(item.date).getTime() <= now.getTime())
    .filter((item) => audienceVisible(item.audience, item.classId, viewer))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function visibleEvents(items: SchoolEvent[], viewer: Viewer): SchoolEvent[] {
  return items
    .filter((item) => item.published)
    .filter((item) => audienceVisible(item.audience, item.classId, viewer))
    .sort((a, b) => a.start.localeCompare(b.start));
}
