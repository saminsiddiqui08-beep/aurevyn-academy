import type { LearningStage } from "@/domain/schemas";

export const seedStages: LearningStage[] = [
  {
    id: "early-years",
    slug: "early-years",
    name: "Early Years",
    ages: "Ages 3 to 5",
    gradeRange: "EY1 and EY2",
    headline: "Small hands, serious questions",
    summary: "Play with purpose. Children sort, build, sing and ask why about everything.",
    intro:
      "Our youngest learners spend their days in rooms full of daylight, loose parts and patient adults. Teachers watch closely, follow what catches a child's attention and turn it into the next thing to try. By the end of EY2 most children can hold a pencil with confidence, retell a story in their own words and wait for a friend to finish speaking. Some of them can even do all three at once.",
    goals: [
      "Speak and listen with growing confidence in English, with Bangla songs and rhymes woven through the week",
      "Count, compare and sort with real objects before moving to symbols",
      "Look after themselves: shoes, lunch boxes, washing hands, asking for help",
      "Make friends, share space and name a feeling out loud",
      "Use their whole body every day, indoors and out",
    ],
    howWeTeach:
      "Most of the day is play that a teacher has set up on purpose. A tray of pebbles becomes a lesson in counting, then in patterns, then in a story about a river. Teachers keep short notes and photos for each child and share them with families every fortnight, so you can see what your child is noticing and how they're growing.",
    experiences: [
      {
        title: "The marigold market",
        text: "In EY2, children run a pretend flower stall for a week. They weigh petals, write price tags as best they can and learn that change has to add up.",
      },
      {
        title: "Puddle science",
        text: "When the monsoon arrives, we go out in boots. Which puddle is deepest? Where does the water go? The answers end up as drawings on the classroom wall.",
      },
      {
        title: "Story chairs",
        text: "Each Thursday one child sits in the story chair and tells the class something that happened to them. Everyone else practises listening without interrupting, which is harder than it sounds.",
      },
    ],
    spaces: [
      "Early Years rooms with garden doors",
      "Sand and water courtyard",
      "Rooftop garden beds",
      "The small library corner",
    ],
    day: [
      { time: "08:00", text: "Arrival, greetings and free choice of activities" },
      { time: "08:45", text: "Circle time with a song in Bangla and English" },
      { time: "09:15", text: "Focused play: building, counting, mark making" },
      { time: "10:15", text: "Snack and outdoor play in the courtyard" },
      { time: "11:15", text: "Story, music or movement" },
      { time: "12:15", text: "Lunch together, then a quiet rest" },
      { time: "13:30", text: "Garden or art, and home time" },
    ],
    image: "stage-early-years",
  },
  {
    id: "primary",
    slug: "primary",
    name: "Primary",
    ages: "Ages 6 to 10",
    gradeRange: "Grades 1 to 5",
    headline: "Where curiosity learns to take notes",
    summary: "Strong basics in reading, writing and number, and a habit of looking closely.",
    intro:
      "Primary is where children build the foundations everything else rests on. Reading, writing and mathematics get daily, focused time, taught in small steps and practised until they stick. Around that core, inquiry units send classes out to look at real things: a tree in the courtyard, the bazaar on the corner, the rain gauge on the roof.",
    goals: [
      "Read fluently and for pleasure by the end of Grade 3",
      "Write clearly for different readers, from a letter to a lab report",
      "Understand why number methods work before practising them at speed",
      "Plan a small investigation and explain what they found",
      "Take on responsibility in the class and around the school",
    ],
    howWeTeach:
      "Each morning starts with literacy and mathematics in small groups, so teachers can see who needs a stretch and who needs another go. Afternoons are for inquiry units, science, art, music and PE. Every term each class takes on one big question and presents what they've learned to families at the end.",
    experiences: [
      {
        title: "Who lives in our rain tree?",
        text: "Grade 2 spends a term counting birds, insects and squirrels in the courtyard tree, then builds a field guide for younger children.",
      },
      {
        title: "The corner shop project",
        text: "Grade 4 interviews shopkeepers near the school, tracks prices for a month and graphs what changed and why.",
      },
      {
        title: "Rooftop harvest",
        text: "Grade 5 plans, plants and harvests a vegetable bed, then calculates whether it would have been cheaper to buy the same food.",
      },
      {
        title: "Morning assembly, run by students",
        text: "Every class leads assembly twice a year. They choose the topic, write the script and handle the microphone.",
      },
    ],
    spaces: [
      "Primary classrooms around the courtyard",
      "Rooftop garden",
      "Science discovery room",
      "Learning commons",
    ],
    day: [
      { time: "08:00", text: "Arrival and morning reading" },
      { time: "08:20", text: "Literacy in small groups" },
      { time: "09:30", text: "Mathematics" },
      { time: "10:30", text: "Break in the courtyard" },
      { time: "11:00", text: "Inquiry unit or science" },
      { time: "12:15", text: "Lunch and play" },
      { time: "13:00", text: "Art, music, Bangla or PE" },
      { time: "14:15", text: "Class meeting and home time" },
    ],
    image: "stage-primary",
  },
  {
    id: "middle-school",
    slug: "middle-school",
    name: "Middle School",
    ages: "Ages 11 to 13",
    gradeRange: "Grades 6 to 8",
    headline: "Bigger questions, real responsibility",
    summary: "Specialist teachers, longer projects and more room to lead.",
    intro:
      "Middle School is a turning point, and we plan for it. Students move between specialist teachers for the first time, organise their own week and take on projects that last a whole term. They also change a lot as people. Every student has an advisor who meets them weekly and knows how things are really going.",
    goals: [
      "Manage a timetable, deadlines and their own materials",
      "Write and speak with evidence, and change their mind when the evidence says so",
      "Work confidently with algebra, data and the scientific method",
      "Lead a team and be a good team member",
      "Understand themselves as learners: what helps, what gets in the way",
    ],
    howWeTeach:
      "Core subjects are taught by specialists in mixed-ability classes, with extra support and extension built in. Twice a year the timetable pauses for studio weeks, when students work on one long project across subjects. Advisory groups of twelve meet every week to plan, reflect and talk honestly about school life.",
    experiences: [
      {
        title: "The River Question",
        text: "Grade 7 asks whether the river near school is getting cleaner or dirtier, collects samples over a term and presents to local residents.",
      },
      {
        title: "Stilt houses",
        text: "Grade 8 designs a house that could survive a flood, builds a model and tests it in a water tank. Most designs fail the first time. That's the point.",
      },
      {
        title: "Debate league",
        text: "Teams from Grades 6 to 8 argue both sides of a motion. You don't get to choose your side, so you learn to listen.",
      },
    ],
    spaces: [
      "Science laboratories",
      "Makerspace and robotics bench",
      "Black box studio",
      "Debate room",
    ],
    day: [
      { time: "08:00", text: "Advisory check-in" },
      { time: "08:20", text: "Two core lessons with specialist teachers" },
      { time: "10:10", text: "Break" },
      { time: "10:30", text: "Science or humanities block" },
      { time: "12:00", text: "Lunch and clubs" },
      { time: "12:50", text: "Languages, arts or PE" },
      { time: "14:00", text: "Independent study and home time" },
    ],
    image: "stage-middle",
  },
  {
    id: "senior-school",
    slug: "senior-school",
    name: "Senior School",
    ages: "Ages 14 to 18",
    gradeRange: "Grades 9 to 12",
    headline: "Depth, direction and a plan that fits",
    summary: "Serious academic preparation with close guidance for whatever comes next.",
    intro:
      "Senior School students prepare for recognised external examinations, and the specific pathways would be confirmed by the school. Alongside that preparation, students take on an extended research project, lead parts of school life and get one-to-one guidance about universities, careers and the subjects that suit them.",
    goals: [
      "Reach a high standard in their chosen subjects",
      "Research independently, cite sources honestly and defend a conclusion",
      "Make informed choices about university and careers",
      "Lead service projects that matter to the people they serve",
      "Leave school able to manage their time, money and wellbeing",
    ],
    howWeTeach:
      "Classes are smaller and discussion-heavy. Teachers set fewer, deeper assignments and give detailed written feedback. Each student has a guidance counsellor from Grade 9, and the timetable keeps time free for independent study, research and service.",
    experiences: [
      {
        title: "Extended research project",
        text: "Each Grade 11 student spends a year on a question of their choice, guided by a teacher, and presents it to a panel.",
      },
      {
        title: "Guidance on the veranda",
        text: "Counsellors meet students in small, informal sessions to talk through subjects, applications and the worries that come with them.",
      },
      {
        title: "Service in the city",
        text: "Senior students run tutoring sessions for younger children in a partner community centre, planning lessons and tracking progress.",
      },
    ],
    spaces: ["Senior study rooms", "Learning commons", "Science laboratories", "Guidance veranda"],
    day: [
      { time: "08:00", text: "Tutor time" },
      { time: "08:15", text: "Subject lessons in longer blocks" },
      { time: "10:15", text: "Break" },
      { time: "10:35", text: "Seminar or laboratory" },
      { time: "12:15", text: "Lunch, clubs and society meetings" },
      { time: "13:00", text: "Independent study or service" },
      { time: "14:30", text: "Home time, or rehearsals and training" },
    ],
    image: "stage-senior",
  },
];
