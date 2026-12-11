export const APPLICATION_STATUSES = [
  "draft",
  "submitted",
  "under-review",
  "visit-requested",
  "info-required",
  "decision-pending",
  "offer-made",
  "waitlisted",
  "not-proceeding",
  "enrolled",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  "under-review": "Under Review",
  "visit-requested": "Visit/Assessment Requested",
  "info-required": "Additional Information Required",
  "decision-pending": "Decision Pending",
  "offer-made": "Offer Made",
  waitlisted: "Waitlisted",
  "not-proceeding": "Not Proceeding",
  enrolled: "Enrolled",
};

export const STATUS_NEXT_STEP: Record<ApplicationStatus, string> = {
  draft: "Finish the remaining steps and submit when you're ready.",
  submitted: "The admissions team will read the application within five school days.",
  "under-review":
    "Someone from admissions is reading it now. They may ask to meet you or your child.",
  "visit-requested":
    "We'd like to meet. Expect a call or email to agree a time for a visit and a short, relaxed assessment.",
  "info-required":
    "We need one or two more details. Look out for an email explaining exactly what's missing.",
  "decision-pending": "The admissions panel is discussing the application this week.",
  "offer-made": "A place has been offered. The offer letter explains how to accept it.",
  waitlisted:
    "The grade is full for now. You're on the waiting list and we'll be in touch if a place opens.",
  "not-proceeding":
    "This application is closed. You're welcome to contact admissions with questions.",
  enrolled: "Welcome to AUREVYN. Orientation details will follow by email.",
};

const TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  draft: ["submitted"],
  submitted: ["under-review", "not-proceeding"],
  "under-review": ["visit-requested", "info-required", "decision-pending", "not-proceeding"],
  "visit-requested": ["under-review", "decision-pending", "not-proceeding"],
  "info-required": ["under-review", "not-proceeding"],
  "decision-pending": ["offer-made", "waitlisted", "not-proceeding"],
  waitlisted: ["offer-made", "not-proceeding"],
  "offer-made": ["enrolled", "not-proceeding"],
  "not-proceeding": [],
  enrolled: [],
};

export function allowedTransitions(from: ApplicationStatus): ApplicationStatus[] {
  return TRANSITIONS[from];
}

export function canTransition(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export type StatusHistoryEntry = {
  id: string;
  at: string;
  from: ApplicationStatus | null;
  to: ApplicationStatus;
  actor: string;
  note?: string;
};

export type HasStatusHistory = {
  status: ApplicationStatus;
  updatedAt: string;
  history: StatusHistoryEntry[];
};

export class TransitionError extends Error {
  constructor(from: ApplicationStatus, to: ApplicationStatus) {
    super(`${STATUS_LABELS[from]} can't move to ${STATUS_LABELS[to]}`);
  }
}

export function changeStatus<T extends HasStatusHistory>(
  record: T,
  to: ApplicationStatus,
  options: { actor: string; note?: string; at?: Date; id?: string },
): T {
  if (!canTransition(record.status, to)) throw new TransitionError(record.status, to);
  const at = (options.at ?? new Date()).toISOString();
  const entry: StatusHistoryEntry = {
    id: options.id ?? `h-${at}-${to}`,
    at,
    from: record.status,
    to,
    actor: options.actor,
    ...(options.note ? { note: options.note } : {}),
  };
  return { ...record, status: to, updatedAt: at, history: [...record.history, entry] };
}

export const STATUS_ORDER: ApplicationStatus[] = [
  "submitted",
  "under-review",
  "visit-requested",
  "info-required",
  "decision-pending",
  "offer-made",
  "waitlisted",
  "enrolled",
  "not-proceeding",
];
