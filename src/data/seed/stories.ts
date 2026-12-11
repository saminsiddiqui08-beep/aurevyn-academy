import type { Story } from "@/domain/schemas";
import { addDays } from "@/domain/dates";

type StoryDraft = Omit<Story, "date"> & { daysAgo: number };

const drafts: StoryDraft[] = [
  {
    id: "story-river",
    slug: "the-river-question",
    title: "Is our river getting cleaner? Grade 7 went to find out",
    category: "Student projects",
    excerpt:
      "A jar of brown water on a classroom table turned into a term of fieldwork, lab tests and a public exhibition.",
    image: "river-question",
    author: "Farhan Chowdhury, Grade 7 Science",
    readMinutes: 5,
    daysAgo: 6,
    body: [
      "It started with a jar. Mehreen brought a sample of river water to class after a weekend at her grandmother's house, set it on the table and asked a simple thing: is this getting better or worse?",
      "Nobody knew. So 7B turned it into the term's inquiry unit. They drew the river from memory, then from maps, then from what they saw on three early-morning visits to the ghat steps. They learned to label a sample bottle properly, which turned out to be harder than anyone expected.",
      "Back at school the samples went into the lab. Students tested for turbidity, pH and dissolved oxygen, logged every reading and argued about the outliers. One group's numbers looked wrong for a week until they realised a bottle had been left in the sun.",
      'In the last week of term they set up an exhibition in the learning commons. Parents, teachers and two residents from the riverside neighbourhood came to listen. The honest answer to the question was "it depends where you stand," and the students were proud they could explain why.',
      "Next year's Grade 7 will pick up the same sampling points, so the data keeps growing. Mehreen has already asked if she can come back and help.",
    ],
  },
  {
    id: "story-boishakh",
    slug: "pohela-boishakh-alpona",
    title: "Painting the courtyard for Pohela Boishakh",
    category: "Community",
    excerpt:
      "Two days, forty litres of paint and one enormous alpona. How the whole school welcomed the new year.",
    image: "pohela-boishakh",
    author: "Student council",
    readMinutes: 3,
    daysAgo: 18,
    body: [
      "Every year the courtyard floor disappears under an alpona for Pohela Boishakh. This time the design came from Grade 5, who studied traditional motifs in art class and voted on the final pattern.",
      "Senior students chalked the outline the evening before. By eight the next morning there were families on their knees with brushes, and by noon the pattern stretched from the rain tree to the library doors.",
      "The day ended with songs in the courtyard and a lot of red and white. A few parents told us it was the first time they'd painted anything since their own school days.",
    ],
  },
  {
    id: "story-stilt",
    slug: "stilt-houses-flood-test",
    title: "Grade 8 builds houses that have to survive a flood",
    category: "Student projects",
    excerpt:
      "Balsa wood, string and a tank of water. The design brief was simple. Passing the test was not.",
    image: "stage-middle",
    author: "Middle School studio team",
    readMinutes: 4,
    daysAgo: 30,
    body: [
      "The brief for Grade 8's studio week fitted on one card: design a home for a family in a flood-prone area, then prove it stays standing.",
      "Teams researched stilt houses in Sylhet and Sunamganj, sketched, argued and built. Then came the tank. Water went in slowly at first, then faster, and most models leaned, slid or floated away on the first attempt.",
      "The second round was better. By the third, six of eight models stayed dry. The winning team's secret was wider footings and a roof light enough to stop the house tipping.",
    ],
  },
  {
    id: "story-ensemble",
    slug: "an-ensemble-that-mixes-tabla-and-guitar",
    title: "An ensemble that mixes tabla, guitar and harmonium",
    category: "Stories",
    excerpt:
      "The music room's newest group writes its own arrangements. Rehearsals are loud and very good.",
    image: "music-ensemble",
    author: "Music department",
    readMinutes: 3,
    daysAgo: 41,
    body: [
      "It began as a lunchtime jam between two students who couldn't agree whether to play Rabindra Sangeet or something from the radio. Now there are nine of them.",
      "The group arranges every piece itself. Their music teacher helps with structure and tuning, but the ideas come from the students, and so do the arguments.",
      "They'll play at the winter concert. If you hear a harmonium solo that sounds a little like a rock song, that's on purpose.",
    ],
  },
  {
    id: "story-debate",
    slug: "debate-league-first-round",
    title: "Debate league opens with a motion about homework",
    category: "News",
    excerpt: "Twelve teams, one motion, and a lot of careful listening.",
    image: "debate-society",
    author: "Debate society",
    readMinutes: 2,
    daysAgo: 12,
    body: [
      "This term's league opened with the motion \"This house would abolish homework in Middle School.\" Teams didn't choose their side, which made it interesting.",
      "The judges, all Grade 11 students, scored teams on evidence and on how well they answered the other side. The winning team argued for homework, though several of them admitted afterwards they'd rather have lost.",
    ],
  },
  {
    id: "story-garden",
    slug: "rooftop-garden-first-harvest",
    title: "The rooftop garden's first harvest",
    category: "News",
    excerpt: "Grade 5 weighed every tomato. The results are now a bar chart in the corridor.",
    image: "rooftop-garden",
    author: "Primary team",
    readMinutes: 2,
    daysAgo: 55,
    body: [
      "After a term of watering rotas, Grade 5's beds produced tomatoes, okra, coriander and one remarkably large gourd.",
      "Students weighed everything and compared it with market prices. Their conclusion was that the garden saved about the cost of three lunches, but taught a lot more than that.",
    ],
  },
  {
    id: "story-robotics",
    slug: "robotics-club-line-follower",
    title: "Robotics club teaches a robot to follow a line",
    category: "Student projects",
    excerpt: "It took four weeks, a lot of tape and one very patient sensor.",
    image: "robotics-club",
    author: "Robotics club",
    readMinutes: 3,
    daysAgo: 24,
    body: [
      "The robotics club set itself a modest goal this term: build a small robot that can follow a black line around the floor of the makerspace.",
      "The first version drove straight into a wall. The second wobbled. By week four, after recalibrating the light sensor and rewriting the turning logic, it completed the full loop in under a minute.",
      "Next term they want it to avoid obstacles too. The wall is relieved.",
    ],
  },
  {
    id: "story-trees",
    slug: "planting-along-the-lane",
    title: "Forty saplings along the school lane",
    category: "Community",
    excerpt: "A service project that will take years to finish growing.",
    image: "tree-planting",
    author: "Service learning team",
    readMinutes: 2,
    daysAgo: 70,
    body: [
      "Senior students worked with neighbours and the local ward office to plant forty native saplings along the lane outside school.",
      "Each tree has a small tag with the name of the student who planted it and a watering rota for the dry months. The Grade 6 science classes will measure their growth twice a year.",
    ],
  },
  {
    id: "story-ekushey",
    slug: "ekushey-february-morning",
    title: "A quiet morning for Ekushey February",
    category: "Community",
    excerpt:
      "Flowers at the small shaheed minar in the courtyard, and a reading in Bangla from every grade.",
    image: "monsoon-courtyard",
    author: "Bangla department",
    readMinutes: 2,
    daysAgo: 95,
    body: [
      "On International Mother Language Day the school gathered early and barefoot in the courtyard, as families have done across Bangladesh for decades.",
      "Each grade read a short piece in Bangla. Some of the youngest children read a single line, carefully, and it was one of the best moments of the year.",
    ],
  },
  {
    id: "story-open-mornings",
    slug: "admissions-open-for-2027-28",
    title: "Admissions open for the 2027-28 year",
    category: "News",
    excerpt: "Visits, enquiries and applications are open for every stage from EY1 to Grade 12.",
    image: "family-visit",
    author: "Admissions office",
    readMinutes: 2,
    daysAgo: 3,
    body: [
      "We're now accepting enquiries and applications for the 2027-28 year, starting in August.",
      "The best first step is a visit. You'll walk the campus with a student guide, sit in on part of a lesson and meet someone from admissions who can answer the practical questions.",
      "This is a concept school, so everything here is a demonstration. The process is real enough to try, and the admissions pages explain each step.",
    ],
  },
];

export function buildStories(now: Date): Story[] {
  return drafts.map(({ daysAgo, ...story }) => ({
    ...story,
    date: addDays(now, -daysAgo).toISOString(),
  }));
}
