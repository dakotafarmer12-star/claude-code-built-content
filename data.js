/* =========================================================
   MATH HUB CONTENT — edit this file to update the website.
   You never need to touch index.html or families.html.

   To change "This Week": edit THIS_WEEK below.
   To add a tool: put its .html file in the tools folder,
   then copy one entry in TOOLS and change the details.
   ========================================================= */

const THIS_WEEK = {
  dates: "Nov 30 – Dec 4",
  unit: "unit3",
  focus: "Multiply decimals by whole numbers",
  lessons: "Lessons 15–16",
  days: [
    { day: "Mon", text: "Unit 3 pre-check" },
    { day: "Tue", text: "Unit 3 project launch" },
    { day: "Fri", text: "Quiz: Lessons 15–16" }
  ],
  practice: "unit3-study-lab", /* id of the tool to practice with this week */
  coming: [
    { date: "Thu, Dec 17", text: "Mid-unit assessment (Lessons 15–17)" },
    { date: "Sat, Dec 19", text: "Winter break begins" }
  ]
};

const UNITS = [
  { id: "unit3", name: "Unit 3", title: "Multiply & Divide Decimals and Fractions", lessons: "Lessons 15–24", color: "#E63946" },
  { id: "allyear", name: "All year", title: "Practice across every Grade 5 standard", lessons: "Ohio's Learning Standards", color: "#E8702F" }
];

const TOOLS = [
  {
    id: "unit3-study-lab",
    unit: "unit3",
    title: "Unit 3 Study Lab",
    url: "tools/unit3-study-lab.html",
    type: "Study guide",
    for: ["Students", "Families"],
    blurb: "Explore with live models, build answers with hands-on models, find the mistake, then practice. Includes a quiz builder and a progress page.",
    topics: ["multiply decimals", "divide decimals", "fractions as division", "multiply fractions", "area model", "scaling", "divide unit fractions", "word problems", "review", "quiz", "hands-on", "find the mistake", "fair share", "number line"]
  },
  {
    id: "unit3-coach",
    unit: "unit3",
    title: "Unit 3 Coach",
    url: "tools/unit3-coach.html",
    type: "Guided practice",
    for: ["Students"],
    blurb: "Work through each idea one step at a time: predict, build, connect, solve, and prove it. The coach asks questions when you are stuck, and you do the thinking.",
    topics: ["coach", "step by step", "hints", "multiply decimals", "divide decimals", "fractions as division", "multiply fractions", "area model", "scaling", "divide unit fractions", "word problems", "hands-on"]
  },
  {
    id: "ohio-math-road-trip",
    unit: "allyear",
    title: "Ohio Math Road Trip",
    url: "tools/ohio-math-road-trip.html",
    type: "Game",
    for: ["Students"],
    blurb: "Drive across Ohio, collect passport stamps, and play Quest Mode: make a character, battle cartoon rivals with math, and find animal companions. Covers every Grade 5 standard.",
    topics: ["game", "quest", "battle", "practice", "warm-up", "all units", "order of operations", "patterns", "place value", "decimals", "rounding", "multiply", "divide", "fractions", "volume", "conversions", "line plots", "coordinate plane", "shapes", "review"]
  }
];
