import blurs from "./image-blurs.json";

export type ImageEntry = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  focal: string;
  blur: string;
  usedIn: string;
};

type Raw = Omit<ImageEntry, "src" | "blur" | "width" | "height"> & {
  file: string;
  portrait?: boolean;
};

const raw: Raw[] = [
  {
    id: "AU-01",
    file: "hero-morning",
    focal: "58% 42%",
    usedIn: "Home hero, desktop, morning",
    alt: "A brick school courtyard in morning light, with a wide rain tree shading a raised planter and students walking along the shaded veranda.",
  },
  {
    id: "AU-02",
    file: "hero-evening",
    focal: "58% 46%",
    usedIn: "Home hero, desktop, evening",
    alt: "The same brick courtyard at dusk, lamps glowing along the verandas and the rain tree lit softly from below.",
  },
  {
    id: "AU-03",
    file: "hero-morning-tall",
    portrait: true,
    focal: "50% 40%",
    usedIn: "Home hero, phone, morning",
    alt: "A tall view of the courtyard rain tree in morning sun, its branches spreading over brick verandas.",
  },
  {
    id: "AU-04",
    file: "hero-evening-tall",
    portrait: true,
    focal: "50% 44%",
    usedIn: "Home hero, phone, evening",
    alt: "A tall view of the courtyard at dusk, warm windows glowing behind the rain tree.",
  },
  { id: "AU-05", file: "layer-jali", focal: "50% 50%", usedIn: "Hero depth layer", alt: "" },
  { id: "AU-06", file: "layer-leaves", focal: "100% 0%", usedIn: "Hero depth layer", alt: "" },
  {
    id: "AU-07",
    file: "monsoon-courtyard",
    focal: "50% 55%",
    usedIn: "Home closing, Admissions band",
    alt: "Rain falling on the courtyard while students shelter under a veranda, the brick floor shining.",
  },
  {
    id: "AU-08",
    file: "field-notebook",
    focal: "45% 50%",
    usedIn: "Home philosophy, Learning",
    alt: "An open field notebook with leaf sketches beside a compass, a magnifying glass, red petals and coloured pencils.",
  },
  {
    id: "AU-09",
    file: "learning-commons",
    focal: "50% 55%",
    usedIn: "Campus, About",
    alt: "A double-height learning commons with tall bookshelves, brick jali windows and students reading at long tables.",
  },
  {
    id: "AU-10",
    file: "science-lab",
    focal: "40% 55%",
    usedIn: "Campus, Learning",
    alt: "Students in lab coats taking notes at a bright science bench with microscopes and glassware.",
  },
  {
    id: "AU-11",
    file: "art-studio",
    portrait: true,
    focal: "55% 45%",
    usedIn: "Campus, Student life",
    alt: "A student painting a large blue and ochre canvas in a sunlit studio while others work at pottery behind her.",
  },
  {
    id: "AU-12",
    file: "black-box-studio",
    focal: "45% 50%",
    usedIn: "Campus, Student life",
    alt: "Students rehearsing a dance piece on a dark studio stage under warm spotlights.",
  },
  {
    id: "AU-13",
    file: "playing-field",
    focal: "50% 60%",
    usedIn: "Campus, Student life",
    alt: "Children playing football on a wide green field edged by flame trees in bloom.",
  },
  {
    id: "AU-14",
    file: "rooftop-garden",
    focal: "45% 55%",
    usedIn: "Campus, Primary",
    alt: "Students tending vegetable beds and marigolds in a rooftop garden under a timber pergola.",
  },
  {
    id: "AU-15",
    file: "early-years-room",
    portrait: true,
    focal: "50% 60%",
    usedIn: "Campus, Early Years",
    alt: "A teacher and two young children building with wooden blocks beside baskets of stones and leaves.",
  },
  {
    id: "AU-16",
    file: "stage-early-years",
    portrait: true,
    focal: "50% 50%",
    usedIn: "Pathway, Early Years",
    alt: "Two young children arranging pebbles and marigold petals into patterns on a wooden table.",
  },
  {
    id: "AU-17",
    file: "stage-primary",
    portrait: true,
    focal: "50% 45%",
    usedIn: "Pathway, Primary",
    alt: "Primary students examining ferns and flowers with a magnifying glass and a clipboard.",
  },
  {
    id: "AU-18",
    file: "stage-middle",
    portrait: true,
    focal: "50% 50%",
    usedIn: "Pathway, Middle School",
    alt: "Middle school students pouring water around a model stilt house to test how it stands in a flood.",
  },
  {
    id: "AU-19",
    file: "stage-senior",
    portrait: true,
    focal: "50% 50%",
    usedIn: "Pathway, Senior School",
    alt: "A senior student and a teacher working through notes together at a desk lit by a brass lamp.",
  },
  {
    id: "AU-20",
    file: "river-question",
    focal: "50% 55%",
    usedIn: "River story 1",
    alt: "Students and a teacher leaning over a hand-drawn river map, with a jar of river water at the centre of the table.",
  },
  {
    id: "AU-21",
    file: "river-field-notes",
    focal: "40% 50%",
    usedIn: "River story 2",
    alt: "Students crouched on river steps at dawn, writing notes while one lowers a sample bottle into the water.",
  },
  {
    id: "AU-22",
    file: "river-testing",
    focal: "50% 45%",
    usedIn: "River story 3",
    alt: "Two students in safety glasses using a dropper to test water samples in a row of test tubes.",
  },
  {
    id: "AU-23",
    file: "river-exhibition",
    focal: "50% 50%",
    usedIn: "River story 4",
    alt: "A student explaining a river map and findings to parents and teachers at an exhibition.",
  },
  {
    id: "AU-24",
    file: "music-ensemble",
    focal: "50% 50%",
    usedIn: "Student life",
    alt: "Students playing tabla, guitar and harmonium together in a warm practice room.",
  },
  {
    id: "AU-25",
    file: "cricket-nets",
    focal: "50% 55%",
    usedIn: "Student life",
    alt: "A student batting in the cricket nets in late afternoon light as a teammate bowls.",
  },
  {
    id: "AU-26",
    file: "debate-society",
    focal: "50% 50%",
    usedIn: "Student life",
    alt: "A debate round in progress, one student standing to speak while others listen at a round table.",
  },
  {
    id: "AU-27",
    file: "pohela-boishakh",
    focal: "50% 60%",
    usedIn: "Student life, Events",
    alt: "Students in red and white drawing a large alpona pattern on the courtyard floor for Pohela Boishakh.",
  },
  {
    id: "AU-28",
    file: "robotics-club",
    focal: "50% 55%",
    usedIn: "Student life, Learning",
    alt: "Students on the floor testing a small wheeled robot while a teacher looks on.",
  },
  {
    id: "AU-29",
    file: "tree-planting",
    focal: "45% 55%",
    usedIn: "Student life, About",
    alt: "Students and a teacher planting a sapling in a brick bed along a shaded path.",
  },
  {
    id: "AU-30",
    file: "head-of-school",
    portrait: true,
    focal: "50% 35%",
    usedIn: "About",
    alt: "Portrait of a woman in a dark blue sari standing on a veranda beside a brick jali screen.",
  },
  {
    id: "AU-31",
    file: "head-of-learning",
    portrait: true,
    focal: "50% 32%",
    usedIn: "About, Learning",
    alt: "Portrait of a man with glasses holding a notebook in front of library shelves.",
  },
  {
    id: "AU-32",
    file: "head-of-admissions",
    portrait: true,
    focal: "50% 32%",
    usedIn: "Admissions, About",
    alt: "Portrait of a woman in a navy hijab holding a folder, smiling, with plants and books behind her.",
  },
  {
    id: "AU-33",
    file: "family-visit",
    focal: "60% 50%",
    usedIn: "Admissions hero",
    alt: "A family walking through the school veranda with a student guide pointing the way.",
  },
  {
    id: "AU-34",
    file: "admissions-conversation",
    focal: "50% 50%",
    usedIn: "Admissions, Contact",
    alt: "An admissions conversation at a round table, parents listening while their son writes in a notebook.",
  },
  {
    id: "AU-35",
    file: "guidance-veranda",
    focal: "50% 50%",
    usedIn: "Senior School, Learning",
    alt: "A student and a counsellor talking over tea on a veranda shaded by a brick screen.",
  },
];

const blurMap = blurs as Record<string, string>;

export const IMAGES: Record<string, ImageEntry> = Object.fromEntries(
  raw.map((entry) => {
    const isLayer = entry.file.startsWith("layer-");
    const [width, height] = entry.portrait ? [1024, 1536] : [1536, 1024];
    return [
      entry.file,
      {
        id: entry.id,
        src: `/images/${entry.file}.${isLayer ? "webp" : "jpg"}`,
        width,
        height,
        alt: entry.alt,
        focal: entry.focal,
        usedIn: entry.usedIn,
        blur: blurMap[entry.file] ?? "",
      },
    ];
  }),
);

export function image(name: string): ImageEntry {
  const entry = IMAGES[name];
  if (!entry) throw new Error(`Unknown image ${name}`);
  return entry;
}
