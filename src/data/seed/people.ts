import type {
  ClassGroup,
  DemoAccount,
  Guardian,
  Leader,
  StaffProfile,
  Student,
} from "@/domain/schemas";

export const demoAccounts: DemoAccount[] = [
  {
    id: "acc-parent",
    role: "parent",
    name: "Nusrat Rahman",
    personId: "guardian-nusrat",
    description:
      "Guardian of Ayaan (Grade 7) and Mehrin (Grade 3). See both children's week, notices and progress.",
  },
  {
    id: "acc-student",
    role: "student",
    name: "Ayaan Rahman",
    personId: "student-ayaan",
    description: "Grade 7, class 7B. Today's timetable, assignments, clubs and resources.",
  },
  {
    id: "acc-staff",
    role: "staff",
    name: "Farhan Chowdhury",
    personId: "staff-farhan",
    description: "Grade 7 Science and class teacher of 7B. Post announcements and set assignments.",
  },
  {
    id: "acc-admin",
    role: "admin",
    name: "Admissions and school office",
    personId: "office",
    description: "Manage enquiries, applications, announcements, events and site content.",
  },
];

export const guardians: Guardian[] = [
  {
    id: "guardian-nusrat",
    name: "Nusrat Rahman",
    email: "nusrat.rahman@example.com",
    studentIds: ["student-ayaan", "student-mehrin"],
  },
];

export const staff: StaffProfile[] = [
  {
    id: "staff-farhan",
    name: "Farhan Chowdhury",
    title: "Class teacher, 7B",
    subject: "Science",
    classIds: ["7B"],
  },
  {
    id: "staff-laila",
    name: "Laila Ahmed",
    title: "Class teacher, 3A",
    subject: "Primary",
    classIds: ["3A"],
  },
];

export const classes: ClassGroup[] = [
  { id: "7B", name: "7B", gradeId: "g7", teacherId: "staff-farhan", room: "M-204" },
  { id: "3A", name: "3A", gradeId: "g3", teacherId: "staff-laila", room: "P-108" },
];

const classmates = [
  "Mehreen Akter",
  "Rafi Hasan",
  "Tasnim Islam",
  "Arnob Saha",
  "Ishraq Kabir",
  "Nabila Sultana",
  "Zayan Karim",
  "Ritu Das",
  "Sami Haque",
  "Anika Ferdous",
  "Tahsin Alam",
  "Priya Roy",
  "Imran Hossain",
  "Faria Begum",
  "Rayan Mahmud",
  "Sadia Nur",
  "Omar Siddique",
  "Lamia Rahim",
  "Nayeem Uddin",
  "Ruhi Chowdhury",
  "Adib Morshed",
  "Samira Khan",
  "Tanvir Bhuiyan",
];

export const students: Student[] = [
  {
    id: "student-ayaan",
    firstName: "Ayaan",
    lastName: "Rahman",
    gradeId: "g7",
    classId: "7B",
    guardianIds: ["guardian-nusrat"],
    clubIds: ["club-robotics"],
  },
  {
    id: "student-mehrin",
    firstName: "Mehrin",
    lastName: "Rahman",
    gradeId: "g3",
    classId: "3A",
    guardianIds: ["guardian-nusrat"],
    clubIds: [],
  },
  ...classmates.map((name, index) => {
    const [firstName, lastName] = name.split(" ") as [string, string];
    return {
      id: `student-7b-${index + 1}`,
      firstName,
      lastName,
      gradeId: "g7" as const,
      classId: "7B",
      guardianIds: [],
      clubIds: [],
    };
  }),
];

export const leaders: Leader[] = [
  {
    id: "leader-shirin",
    name: "Dr. Shirin Haque",
    role: "Head of School",
    bio: "Shirin taught chemistry for twelve years before leading schools in Dhaka and Chattogram. She still teaches one Grade 11 class, because she says it keeps her honest about what a timetable feels like from the student side.",
    image: "head-of-school",
  },
  {
    id: "leader-arif",
    name: "Arif Mahmud",
    role: "Head of Learning",
    bio: "Arif designs how the AUREVYN Framework works in practice, from inquiry units to studio weeks. Before this he trained teachers and wrote mathematics materials for primary schools.",
    image: "head-of-learning",
  },
  {
    id: "leader-tahmina",
    name: "Tahmina Karim",
    role: "Head of Admissions",
    bio: "Tahmina meets most families before their child starts. Her rule is simple: every question gets a straight answer, and if she doesn't know, she'll find out by the end of the day.",
    image: "head-of-admissions",
  },
];
