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
  { id: "unit3", name: "Unit 3", title: "Multiply & Divide Decimals and Fractions", lessons: "Lessons 15–24", color: "#E63946" }
];

const TOOLS = [
  {
    id: "unit3-study-lab",
    unit: "unit3",
    title: "Unit 3 Study Lab",
    url: "tools/unit3-study-lab.html",
    type: "Study guide",
    for: ["Students", "Families"],
    blurb: "Explore with live models, learn the steps, then practice. Includes a quiz builder and a progress page.",
    topics: ["multiply decimals", "divide decimals", "fractions as division", "multiply fractions", "area model", "scaling", "divide unit fractions", "word problems", "review", "quiz"]
  }
];
