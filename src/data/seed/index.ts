import { buildStories } from "./stories";
import { buildEvents } from "./events";
import { seedStages } from "./stages";
import { classes, demoAccounts, guardians, leaders, staff, students } from "./people";
import {
  buildAnnouncements,
  buildApplications,
  buildAssignments,
  buildAttendance,
  buildEnquiries,
  buildProgress,
  clubs,
  resources,
  siteContent,
  timetable,
} from "./school";

export const SEED_VERSION = 3;

export function buildSeed(now: Date = new Date()) {
  return {
    applications: buildApplications(now),
    enquiries: buildEnquiries(now),
    announcements: buildAnnouncements(now),
    events: buildEvents(now),
    stories: buildStories(now),
    assignments: buildAssignments(now),
    stages: seedStages,
    leaders,
    site: [siteContent],
    students,
    guardians,
    staff,
    classes,
    timetable,
    clubs,
    resources,
    attendance: buildAttendance(),
    progress: buildProgress(now),
    accounts: demoAccounts,
  };
}

export type Seed = ReturnType<typeof buildSeed>;
export type CollectionName = keyof Seed;
