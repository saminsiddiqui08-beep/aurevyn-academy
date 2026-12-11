import type {
  Announcement,
  Application,
  Assignment,
  AttendanceSummary,
  Club,
  Enquiry,
  LearningResource,
  ProgressSummary,
  SiteContent,
  TimetableEntry,
} from "@/domain/schemas";
import { addDays, dhakaDateKey, dhakaTimeAt } from "@/domain/dates";
import { students } from "./people";

const SLOTS = [
  ["08:00", "08:20"],
  ["08:20", "09:10"],
  ["09:10", "10:00"],
  ["10:30", "11:20"],
  ["11:20", "12:10"],
  ["12:50", "13:40"],
  ["13:40", "14:30"],
] as const;

const WEEK_7B: string[][] = [
  ["Advisory", "Mathematics", "English", "Science", "Science", "Bangla", "Art"],
  ["Advisory", "Humanities", "Mathematics", "English", "Computing", "PE", "PE"],
  ["Advisory", "Science", "Bangla", "Mathematics", "Humanities", "Music", "Independent study"],
  ["Advisory", "English", "Mathematics", "Science", "Humanities", "Bangla", "Clubs"],
  ["Advisory", "Mathematics", "Humanities", "English", "Wellbeing", "Studio", "Studio"],
];

const WEEK_3A: string[][] = [
  ["Morning reading", "Literacy", "Mathematics", "Inquiry", "Inquiry", "Bangla", "Music"],
  ["Morning reading", "Literacy", "Mathematics", "Science", "Art", "PE", "Class meeting"],
  ["Morning reading", "Literacy", "Mathematics", "Inquiry", "Bangla", "Garden", "Story"],
  ["Morning reading", "Literacy", "Mathematics", "Science", "Inquiry", "PE", "Class meeting"],
  ["Morning reading", "Literacy", "Mathematics", "Library", "Art", "Music", "Assembly"],
];

const TEACHERS: Record<string, string> = {
  Science: "Mr Chowdhury",
  Mathematics: "Ms Akhter",
  English: "Mr D'Costa",
  Bangla: "Ms Sultana",
  Humanities: "Mr Hasan",
  Computing: "Ms Roy",
  PE: "Coach Karim",
  Art: "Ms Nahar",
  Music: "Mr Barua",
};

function buildWeek(classId: string, week: string[][], room: string): TimetableEntry[] {
  return week.flatMap((day, dayIndex) =>
    day.map((subject, slot) => ({
      id: `tt-${classId}-${dayIndex}-${slot}`,
      classId,
      weekday: dayIndex,
      start: SLOTS[slot]![0],
      end: SLOTS[slot]![1],
      subject,
      teacher: TEACHERS[subject] ?? (classId === "7B" ? "Mr Chowdhury" : "Ms Ahmed"),
      room: subject === "PE" ? "Playing field" : subject === "Science" ? "Lab 2" : room,
    })),
  );
}

export const timetable: TimetableEntry[] = [
  ...buildWeek("7B", WEEK_7B, "M-204"),
  ...buildWeek("3A", WEEK_3A, "P-108"),
];

export const clubs: Club[] = [
  {
    id: "club-robotics",
    name: "Robotics club",
    when: "Wednesday, 14:30",
    description: "Build and program small robots. This term: obstacle avoidance.",
  },
  {
    id: "club-debate",
    name: "Debate society",
    when: "Sunday, 14:30",
    description: "League rounds, practice motions and a lot of note cards.",
  },
  {
    id: "club-ensemble",
    name: "Music ensemble",
    when: "Monday, 14:30",
    description: "Tabla, guitar, harmonium and whoever else turns up with an instrument.",
  },
  {
    id: "club-garden",
    name: "Rooftop gardeners",
    when: "Tuesday, 14:30",
    description: "Plant, water, weigh, repeat.",
  },
  {
    id: "club-cricket",
    name: "Junior cricket",
    when: "Thursday, 15:00",
    description: "Nets practice and friendly matches.",
  },
];

export const resources: LearningResource[] = [
  {
    id: "res-1",
    classId: "7B",
    title: "Field sampling checklist",
    kind: "Worksheet",
    description: "What to pack, how to label a bottle and how to stay safe on the river steps.",
  },
  {
    id: "res-2",
    classId: "7B",
    title: "Reading a pH chart",
    kind: "Reading",
    description: "Short guide with worked examples from last year's samples.",
  },
  {
    id: "res-3",
    classId: "7B",
    title: "Turbidity in two minutes",
    kind: "Video",
    description: "A Grade 11 student explains why cloudy water matters.",
  },
  {
    id: "res-4",
    classId: "7B",
    title: "Data logger spreadsheet",
    kind: "Tool",
    description: "The class template for recording readings. Make a copy before you edit.",
  },
  {
    id: "res-5",
    classId: "7B",
    title: "Persuasive writing frame",
    kind: "Worksheet",
    description: "For the English letter to the ward councillor.",
  },
];

export function buildAssignments(now: Date): Assignment[] {
  const due = (days: number) =>
    dhakaTimeAt(dhakaDateKey(addDays(now, days)), "20:00").toISOString();
  const classIds = students.filter((s) => s.classId === "7B").map((s) => s.id);
  const completions = (share: number, ayaan: boolean) =>
    Object.fromEntries(
      classIds.map((id, index) => [
        id,
        id === "student-ayaan" ? ayaan : index / classIds.length < share,
      ]),
    );
  return [
    {
      id: "asg-river-log",
      classId: "7B",
      subject: "Science",
      title: "Write up your river sample readings",
      description:
        "Enter all three readings from Thursday into the class logger, then write two sentences on anything that surprised you.",
      due: due(2),
      createdAt: addDays(now, -3).toISOString(),
      createdBy: "staff-farhan",
      completions: completions(0.4, false),
    },
    {
      id: "asg-letter",
      classId: "7B",
      subject: "English",
      title: "Draft a letter to the ward councillor",
      description:
        "Use the persuasive writing frame. One page. Include at least one piece of evidence from our river data.",
      due: due(5),
      createdAt: addDays(now, -2).toISOString(),
      createdBy: "staff-farhan",
      completions: completions(0.15, false),
    },
    {
      id: "asg-ratios",
      classId: "7B",
      subject: "Mathematics",
      title: "Ratio practice, set B",
      description: "Questions 1 to 12 in the workbook. Show your working for 9 to 12.",
      due: due(1),
      createdAt: addDays(now, -4).toISOString(),
      createdBy: "staff-farhan",
      completions: completions(0.6, true),
    },
    {
      id: "asg-map",
      classId: "7B",
      subject: "Humanities",
      title: "Label the river basin map",
      description:
        "Mark the three sampling points, the nearest bridge and one source of pollution you observed.",
      due: due(-2),
      createdAt: addDays(now, -9).toISOString(),
      createdBy: "staff-farhan",
      completions: completions(0.9, true),
    },
  ];
}

export function buildAnnouncements(now: Date): Announcement[] {
  const at = (days: number) => addDays(now, days).toISOString();
  return [
    {
      id: "ann-open-morning",
      title: "Open morning for 2027-28 families",
      body: "Admissions for the 2027-28 year are open. Join an open morning or book a weekday visit.",
      audience: "public",
      published: true,
      date: at(-2),
      author: "Admissions office",
    },
    {
      id: "ann-concert",
      title: "Winter concert seating",
      body: "Seating is first come, first served. Doors open 30 minutes before the start.",
      audience: "public",
      published: true,
      date: at(-5),
      author: "School office",
    },
    {
      id: "ann-parents-conversations",
      title: "Book Grade 7 parent conversations",
      body: "Slots open on Sunday. Please book through your child's class teacher. Fifteen minutes each.",
      audience: "parents",
      published: true,
      date: at(-1),
      author: "Middle School office",
    },
    {
      id: "ann-uniform",
      title: "Rain gear reminder",
      body: "Please send a light raincoat or umbrella in school bags this week. The forecast is wet.",
      audience: "parents",
      published: true,
      date: at(-4),
      author: "School office",
    },
    {
      id: "ann-7b-trip",
      title: "7B river visit: early start",
      body: "Meet at the main gate by 6:45 on the day of the visit. Hat, water bottle and school shoes please.",
      audience: "class",
      classId: "7B",
      published: true,
      date: at(-1),
      author: "Farhan Chowdhury",
    },
    {
      id: "ann-students-library",
      title: "Library open late on Wednesdays",
      body: "The learning commons now stays open until 16:30 on Wednesdays for quiet study.",
      audience: "students",
      published: true,
      date: at(-3),
      author: "Library team",
    },
    {
      id: "ann-staff-moderation",
      title: "Moderation samples due",
      body: "Advisors, please bring two writing samples to the training morning.",
      audience: "staff",
      published: true,
      date: at(-2),
      author: "Arif Mahmud",
    },
    {
      id: "ann-3a-garden",
      title: "3A garden day",
      body: "3A will be planting on the roof on Tuesday. Old clothes are a good idea.",
      audience: "class",
      classId: "3A",
      published: true,
      date: at(-2),
      author: "Laila Ahmed",
    },
    {
      id: "ann-draft-sports",
      title: "Sports day house lists",
      body: "House lists will be shared once teams are confirmed.",
      audience: "students",
      published: false,
      date: at(0),
      author: "Coach Karim",
    },
  ];
}

export function buildAttendance(): AttendanceSummary[] {
  return [
    {
      id: "att-ayaan",
      studentId: "student-ayaan",
      term: "This term",
      present: 61,
      possible: 64,
      late: 2,
    },
    {
      id: "att-mehrin",
      studentId: "student-mehrin",
      term: "This term",
      present: 63,
      possible: 64,
      late: 0,
    },
  ];
}

export function buildProgress(now: Date): ProgressSummary[] {
  return [
    {
      id: "prog-ayaan",
      studentId: "student-ayaan",
      updated: addDays(now, -10).toISOString(),
      strengths: [
        "Asks sharp questions during practical work and follows them up",
        "Explains his reasoning clearly in mathematics",
      ],
      nextSteps: [
        "Plan longer writing before starting so the argument holds together",
        "Check units carefully when recording data",
      ],
      areas: [
        {
          name: "Science",
          note: "Confident in the lab. Write-ups are getting more precise.",
          level: 3,
        },
        { name: "Mathematics", note: "Secure with ratio. Ready for more challenge.", level: 4 },
        { name: "English", note: "Good ideas. Structure is the next step.", level: 2 },
        { name: "Humanities", note: "Strong map work this term.", level: 3 },
      ],
    },
    {
      id: "prog-mehrin",
      studentId: "student-mehrin",
      updated: addDays(now, -12).toISOString(),
      strengths: [
        "Reads aloud with expression",
        "Kind and patient with younger children in the garden",
      ],
      nextSteps: ["Practise number bonds to 20", "Try writing a little more each day"],
      areas: [
        { name: "Reading", note: "Reading chapter books independently.", level: 4 },
        { name: "Mathematics", note: "Growing in confidence with addition.", level: 2 },
        { name: "Inquiry", note: "Keeps careful notes about the courtyard birds.", level: 3 },
      ],
    },
  ];
}

export function buildEnquiries(now: Date): Enquiry[] {
  const at = (days: number, hour = 10) => {
    const d = addDays(now, days);
    d.setUTCHours(hour - 6, 15, 0, 0);
    return d.toISOString();
  };
  const base = { academicYear: "2027-28" as const, consent: true as const, visitDate: "" };
  return [
    {
      ...base,
      id: "enq-1",
      reference: "ENQ-K7QRT",
      createdAt: at(-1),
      kind: "visit",
      guardianName: "Sabrina Hossain",
      email: "sabrina@example.com",
      phone: "01712 345678",
      studentName: "Arisha",
      gradeId: "g1",
      contactMethod: "phone",
      message: "We'd like to visit on a weekday morning if possible.",
      contactStatus: "new",
    },
    {
      ...base,
      id: "enq-2",
      reference: "ENQ-3MXPA",
      createdAt: at(-2),
      kind: "enquiry",
      guardianName: "Kamal Uddin",
      email: "kamal.u@example.com",
      phone: "01819 222333",
      studentName: "Rehan",
      gradeId: "g8",
      contactMethod: "email",
      message: "Does Middle School offer support for students moving from another curriculum?",
      contactStatus: "new",
    },
    {
      ...base,
      id: "enq-3",
      reference: "ENQ-HD9WC",
      createdAt: at(-4),
      kind: "enquiry",
      guardianName: "Farzana Ali",
      email: "farzana.ali@example.com",
      phone: "01911 456789",
      studentName: "",
      gradeId: "ey1",
      contactMethod: "whatsapp",
      message: "What is the daily routine like for EY1?",
      contactStatus: "contacted",
      contactedAt: at(-3),
    },
    {
      ...base,
      id: "enq-4",
      reference: "ENQ-VN4TE",
      createdAt: at(-6),
      kind: "visit",
      guardianName: "Rashed Karim",
      email: "rashed@example.com",
      phone: "01611 987654",
      studentName: "Nafisa",
      gradeId: "g10",
      contactMethod: "email",
      message: "Interested in how guidance works for university applications.",
      contactStatus: "invited",
      contactedAt: at(-5),
    },
    {
      ...base,
      id: "enq-5",
      reference: "ENQ-QF7YJ",
      createdAt: at(-12),
      kind: "enquiry",
      guardianName: "Monira Begum",
      email: "monira@example.com",
      phone: "01511 111222",
      studentName: "Tamim",
      gradeId: "g4",
      contactMethod: "phone",
      message: "Is there a bus service from Uttara?",
      contactStatus: "contacted",
      contactedAt: at(-11),
    },
  ];
}

type AppSeed = {
  id: string;
  reference: string;
  status: Application["status"];
  name: string;
  dob: string;
  gradeId: NonNullable<Application["form"]["student"]["gradeId"]>;
  guardian: string;
  daysAgo: number;
  path: Application["status"][];
  followUp?: boolean;
};

const appSeeds: AppSeed[] = [
  {
    id: "app-1",
    reference: "AUR-27-K4QX",
    status: "under-review",
    name: "Rumana Islam",
    dob: "2016-03-14",
    gradeId: "g7",
    guardian: "Shamima Islam",
    daysAgo: 9,
    path: ["submitted", "under-review"],
  },
  {
    id: "app-2",
    reference: "AUR-27-7HMC",
    status: "visit-requested",
    name: "Zarif Ahmed",
    dob: "2021-01-22",
    gradeId: "g2",
    guardian: "Tariq Ahmed",
    daysAgo: 14,
    path: ["submitted", "under-review", "visit-requested"],
  },
  {
    id: "app-3",
    reference: "AUR-27-RT3N",
    status: "submitted",
    name: "Ilham Chowdhury",
    dob: "2023-05-02",
    gradeId: "ey1",
    guardian: "Nadia Chowdhury",
    daysAgo: 2,
    path: ["submitted"],
  },
  {
    id: "app-4",
    reference: "AUR-27-PW9D",
    status: "offer-made",
    name: "Sneha Paul",
    dob: "2012-10-09",
    gradeId: "g11",
    guardian: "Ratan Paul",
    daysAgo: 30,
    path: ["submitted", "under-review", "decision-pending", "offer-made"],
  },
  {
    id: "app-5",
    reference: "AUR-27-FJ4E",
    status: "info-required",
    name: "Daniel Gomes",
    dob: "2018-07-30",
    gradeId: "g5",
    guardian: "Maria Gomes",
    daysAgo: 11,
    path: ["submitted", "under-review", "info-required"],
    followUp: true,
  },
  {
    id: "app-6",
    reference: "AUR-27-UY3A",
    status: "waitlisted",
    name: "Aditi Saha",
    dob: "2015-02-18",
    gradeId: "g8",
    guardian: "Prakash Saha",
    daysAgo: 26,
    path: ["submitted", "under-review", "decision-pending", "waitlisted"],
  },
  {
    id: "app-7",
    reference: "AUR-27-M9VQ",
    status: "decision-pending",
    name: "Yusuf Rahim",
    dob: "2013-11-27",
    gradeId: "g9",
    guardian: "Hasina Rahim",
    daysAgo: 19,
    path: ["submitted", "under-review", "visit-requested", "decision-pending"],
  },
];

export function buildApplications(now: Date): Application[] {
  return appSeeds.map((seed) => {
    const start = addDays(now, -seed.daysAgo);
    const history = seed.path.map((to, index) => ({
      id: `${seed.id}-h${index}`,
      at: addDays(start, index * 2).toISOString(),
      from: index === 0 ? ("draft" as const) : seed.path[index - 1]!,
      to,
      actor: index === 0 ? "Family" : "Admissions office",
    }));
    const updatedAt = history[history.length - 1]!.at;
    return {
      id: seed.id,
      reference: seed.reference,
      status: seed.status,
      createdAt: addDays(start, -1).toISOString(),
      updatedAt,
      submittedAt: start.toISOString(),
      step: 4,
      madeInThisBrowser: false,
      followUp: !!seed.followUp,
      form: {
        student: {
          fullName: seed.name,
          preferredName: "",
          dateOfBirth: seed.dob,
          gradeId: seed.gradeId,
          academicYear: "2027-28",
          currentSchool: "Sample school, Dhaka",
        },
        guardians: {
          primary: {
            name: seed.guardian,
            relationship: "Parent",
            email: "family@example.com",
            phone: "01700 000000",
            address: "Sample address, Dhaka",
          },
          hasSecondary: false,
        },
        education: { school: "Sample school, Dhaka", currentGrade: "", notes: "", transfer: "" },
        additional: {
          interests: ["Reading", "Football"],
          notes: "",
          documents: ["birth-certificate", "school-report"],
        },
        review: { confirmAccuracy: true },
      },
      history,
      notes: [],
    };
  });
}

export const siteContent: SiteContent = {
  id: "site",
  stripEnabled: true,
  stripText: "Admissions are open for 2027-28. Visits run every weekday morning.",
  stripLink: "/admissions",
  featuredStoryIds: ["story-river", "story-boishakh", "story-stilt"],
  admissionsNotice:
    "Applications for 2027-28 are open for every grade from EY1 to Grade 12. Places in Grades 6 and 7 are filling fastest.",
};
