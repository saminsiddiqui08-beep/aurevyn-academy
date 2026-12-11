import { STAGES, stageForGrade, type StageId } from "./stages";
import { STATUS_ORDER, type ApplicationStatus } from "./status";
import type { Announcement, Application, Assignment, Enquiry, SchoolEvent } from "./schemas";
import { isUpcoming } from "./dates";

const DAY = 86_400_000;

export function newEnquiriesLastDays(enquiries: Enquiry[], days: number, now = new Date()): number {
  const from = now.getTime() - days * DAY;
  return enquiries.filter((e) => {
    const t = new Date(e.createdAt).getTime();
    return t >= from && t <= now.getTime();
  }).length;
}

export function submittedApplications(applications: Application[]): Application[] {
  return applications.filter((a) => a.status !== "draft");
}

export function applicationsByStatus(
  applications: Application[],
): { status: ApplicationStatus; count: number }[] {
  const live = submittedApplications(applications);
  return STATUS_ORDER.map((status) => ({
    status,
    count: live.filter((a) => a.status === status).length,
  }));
}

export function applicationsByStage(
  applications: Application[],
): { stageId: StageId; name: string; count: number }[] {
  const live = submittedApplications(applications);
  return STAGES.map((stage) => ({
    stageId: stage.id,
    name: stage.name,
    count: live.filter((a) => stageForGrade(a.form.student.gradeId ?? "")?.id === stage.id).length,
  }));
}

export function upcomingEvents(events: SchoolEvent[], now = new Date(), limit = 5): SchoolEvent[] {
  return events
    .filter((e) => e.published && isUpcoming(e, now))
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, limit);
}

export function recentAnnouncements(items: Announcement[], limit = 5): Announcement[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}

export function awaitingAction(applications: Application[]): number {
  return applications.filter(
    (a) => a.status === "submitted" || a.status === "info-required" || a.followUp,
  ).length;
}

export function completionFor(assignment: Assignment, studentIds: string[]) {
  const done = studentIds.filter((id) => assignment.completions[id]).length;
  return {
    done,
    notDone: studentIds.length - done,
    total: studentIds.length,
    rate: studentIds.length ? done / studentIds.length : 0,
  };
}

export function classCompletionRate(assignments: Assignment[], studentIds: string[]): number {
  if (!assignments.length || !studentIds.length) return 0;
  const total = assignments.length * studentIds.length;
  const done = assignments.reduce((sum, a) => sum + completionFor(a, studentIds).done, 0);
  return done / total;
}
