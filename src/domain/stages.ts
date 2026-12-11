export type StageId = "early-years" | "primary" | "middle-school" | "senior-school";

export type GradeId =
  | "ey1"
  | "ey2"
  | "g1"
  | "g2"
  | "g3"
  | "g4"
  | "g5"
  | "g6"
  | "g7"
  | "g8"
  | "g9"
  | "g10"
  | "g11"
  | "g12";

export type Grade = {
  id: GradeId;
  label: string;
  short: string;
  stageId: StageId;
  order: number;
  ageOnFirstSeptember: number;
};

export type StageSummary = {
  id: StageId;
  name: string;
  number: string;
  ages: string;
  gradeRange: string;
  gradeIds: GradeId[];
};

export const STAGES: StageSummary[] = [
  {
    id: "early-years",
    name: "Early Years",
    number: "01",
    ages: "Ages 3 to 5",
    gradeRange: "EY1 and EY2",
    gradeIds: ["ey1", "ey2"],
  },
  {
    id: "primary",
    name: "Primary",
    number: "02",
    ages: "Ages 6 to 10",
    gradeRange: "Grades 1 to 5",
    gradeIds: ["g1", "g2", "g3", "g4", "g5"],
  },
  {
    id: "middle-school",
    name: "Middle School",
    number: "03",
    ages: "Ages 11 to 13",
    gradeRange: "Grades 6 to 8",
    gradeIds: ["g6", "g7", "g8"],
  },
  {
    id: "senior-school",
    name: "Senior School",
    number: "04",
    ages: "Ages 14 to 18",
    gradeRange: "Grades 9 to 12",
    gradeIds: ["g9", "g10", "g11", "g12"],
  },
];

export const GRADES: Grade[] = [
  {
    id: "ey1",
    label: "EY1",
    short: "EY1",
    stageId: "early-years",
    order: 0,
    ageOnFirstSeptember: 3,
  },
  {
    id: "ey2",
    label: "EY2",
    short: "EY2",
    stageId: "early-years",
    order: 1,
    ageOnFirstSeptember: 4,
  },
  ...Array.from({ length: 12 }, (_, index) => {
    const n = index + 1;
    const stageId: StageId = n <= 5 ? "primary" : n <= 8 ? "middle-school" : "senior-school";
    return {
      id: `g${n}` as GradeId,
      label: `Grade ${n}`,
      short: `G${n}`,
      stageId,
      order: n + 1,
      ageOnFirstSeptember: n + 4,
    };
  }),
];

export const GRADE_IDS = GRADES.map((grade) => grade.id) as [GradeId, ...GradeId[]];
export const STAGE_IDS = STAGES.map((stage) => stage.id) as [StageId, ...StageId[]];

export function gradeById(id: string): Grade | undefined {
  return GRADES.find((grade) => grade.id === id);
}

export function stageById(id: string): StageSummary | undefined {
  return STAGES.find((stage) => stage.id === id);
}

export function stageForGrade(id: string): StageSummary | undefined {
  const grade = gradeById(id);
  return grade ? stageById(grade.stageId) : undefined;
}

export function gradesForStage(stageId: StageId): Grade[] {
  return GRADES.filter((grade) => grade.stageId === stageId);
}

export const ADMISSIONS_YEAR = { id: "2027-28", startYear: 2027, label: "2027-28" } as const;

export type GradeMatch =
  | { kind: "grade"; grade: Grade; stage: StageSummary; age: number }
  | { kind: "too-young"; age: number; eligibleYear: number }
  | { kind: "too-old"; age: number };

export function ageOnDate(dateOfBirth: string, onDate: string): number {
  const [by, bm, bd] = dateOfBirth.split("-").map(Number) as [number, number, number];
  const [y, m, d] = onDate.split("-").map(Number) as [number, number, number];
  let age = y - by;
  if (m < bm || (m === bm && d < bd)) age -= 1;
  return age;
}

export function gradeForDateOfBirth(
  dateOfBirth: string,
  startYear: number = ADMISSIONS_YEAR.startYear,
): GradeMatch | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return null;
  const age = ageOnDate(dateOfBirth, `${startYear}-09-01`);
  if (Number.isNaN(age)) return null;
  const first = GRADES[0]!;
  const last = GRADES[GRADES.length - 1]!;
  if (age < first.ageOnFirstSeptember) {
    return { kind: "too-young", age, eligibleYear: startYear + (first.ageOnFirstSeptember - age) };
  }
  if (age > last.ageOnFirstSeptember) return { kind: "too-old", age };
  const grade = GRADES.find((g) => g.ageOnFirstSeptember === age)!;
  return { kind: "grade", grade, stage: stageById(grade.stageId)!, age };
}
