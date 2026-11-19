# Summit Math

A 5th-grade math practice game aligned to **Ohio's Learning Standards for Mathematics (2017)** and **Ohio's Model Curriculum with Instructional Supports, Grade 5 (2018)**. Students climb a mountain trail. Each question is one step, and 10 questions reach the summit.

**To play:** open `index.html` in any web browser (Chromebook, laptop, tablet, phone). No installs and no logins.

## Design prototype: 2D vs 3D summit map

`map-compare.html` shows the summit map two ways, side by side: an illustrated 2D panorama and a low-poly 3D mountain range (built with [Three.js](https://threejs.org) r128, MIT license, stored in `vendor/` so school web filters can't block it). It reads the student's saved progress on that Chromebook, or shows sample progress. Each map has a frames-per-second meter for testing on student Chromebooks.

## Standards coverage

Every Ohio Grade 5 standard is covered by exactly one skill. Teachers can pick single skills or use **Select unit** to choose a whole domain.

| Skill in the game | Ohio standard(s) | Base camp / Ridge / Peak |
|---|---|---|
| Parentheses & expressions | 5.OA.1, 5.OA.2 | Evaluate one-step parenthesized expressions, words → expression · interpret 3 × (18,932 + 921) without calculating, distributive form (6 × 30) + (6 × 7) · decimals in expressions, expression → words |
| Two-rule patterns | 5.OA.3 | Next term · relationship between matching terms · ordered pair from matching terms |
| Place value & forms | 5.NBT.1, 5.NBT.3a | Value of a digit · 10× and 1/10 relationships, word form → standard · expanded form and "create a number" → standard |
| Powers of ten | 5.NBT.2 | Zeros pattern with whole numbers · decimal point shifts · exponents (10²–10⁴) |
| Compare decimals | 5.NBT.3b | Hundredths · thousandths · expanded form vs. standard form |
| Rounding | 5.NBT.4 | Whole number, tenth · hundredth, tens to thousands · ten thousands to millions |
| Multi-digit multiplication | 5.NBT.5 | 2-digit × 2-digit · 3-digit × 2-digit · 4-digit × 2-digit and word problems |
| Division (2-digit divisors) | 5.NBT.6 | 3-digit ÷ 2-digit · 4-digit ÷ 2-digit · remainder problems (round up, drop, or report the remainder) |
| Decimal operations | 5.NBT.7 | Add/subtract (incl. whole numbers, money) · whole number × decimal, metric conversions · decimal < 1 ÷ whole, whole ÷ decimal < 1 |
| Add & subtract fractions | 5.NF.1, 5.NF.2 | One denominator changes · both change, fractions > 1, benchmark estimates, "is this reasonable?" · mixed numbers and word problems |
| Fractions as division | 5.NF.3 | a ÷ b as a fraction, equal sharing · sharing with mixed-number answers · "between which two whole numbers?", who gets more |
| Multiply fractions | 5.NF.4, 5.NF.6 | (a/b) × q · fraction × fraction, area with fractional sides · mixed numbers in context |
| Multiplication as scaling | 5.NF.5 | Product vs. factor without multiplying · compare two products · fraction × fraction vs. each factor |
| Divide with unit fractions | 5.NF.7 | Unit fraction ÷ whole · whole ÷ unit fraction · real-world problems of both kinds |
| Customary conversions | 5.MD.1 | Larger → smaller unit · smaller → larger, mixed units · multi-step real-world problems |
| Line plots | 5.MD.2 | Read a line plot in quarters · difference between greatest and least in eighths · totals from a line plot |
| Volume | 5.MD.3, 5.MD.4, 5.MD.5 | Count unit cubes · V = l × w × h and V = B × h · missing dimension, two non-overlapping prisms |
| Coordinate plane | 5.G.1, 5.G.2 | Read a point · paths and distances on a map · fourth corner of a rectangle |
| Triangles & quadrilaterals | 5.G.3, 5.G.4 | Classify triangles by angles or sides · count parallel sides and right angles · commonalities and differences |

## Kept out on purpose (per Ohio's Model Curriculum)

- **No formal order of operations.** 5.OA.1 says it "is not necessary," and the model curriculum explains that the goal is to discourage teaching a mnemonic. Every expression has at most one operation outside its parentheses, so the parentheses alone show what to do first.
- **No nested grouping symbols.** The model curriculum says students "should not be using nested expressions" and limits problems to the complexity of (8 + 27) + 2 or (6 × 30) + (6 × 7).
- **No decimal × decimal.** Ohio's 5.NBT.7b covers only whole numbers × decimals.
- **Decimal division is limited** to Ohio's 5.NBT.7c bounds: whole numbers through the tens place, decimals less than one through the hundredths place, and numbers that are easy to model (like 0.75 ÷ 5, 18 ÷ 0.6, 0.9 ÷ 3).
- **No fraction ÷ fraction** (5.NF.7: "not a requirement at this grade").
- **No simplifying required.** The 5.NF clusters say "fractions need not be simplified," so any equivalent fraction or mixed number is marked correct.
- **Denominators stay in the families** the model curriculum emphasizes: 2, 4, 6, 8, 10, 12; 3, 6, 12; and 5, 10, 100.
- **5.MD.1 uses U.S. customary units only**, with the model curriculum's conversion list. Metric conversions appear under 5.NBT.7, where the model curriculum places them.
- **Volume uses whole-number edge lengths** and cubic cm, in., and ft (5.MD.4–5). Fractional edge lengths are Grade 6.
- **Coordinate plane is first quadrant only**, with whole-number coordinates.
- **Trapezoids:** Ohio's glossary lets each district choose the inclusive or exclusive definition. No question depends on that choice. The only trapezoid questions ask students to count sides or angles on a drawn shape.
- **Isosceles** follows the model curriculum's "at least two sides the same length." "Isosceles" is never offered as a wrong answer for an equilateral triangle.
- **No classification hierarchies** (such as "every square is a rectangle"). Ohio places hierarchies in high school. Grade 5 questions ask about commonalities and differences.
- **Remainders are included** in 5.NBT.6 because the model curriculum asks students to decide whether a remainder is left alone, discarded, or forces the quotient to increase.

## Progress, goals, and fixing misses

- **Summit map:** each of the 19 skills is a mountain with three flags (Base camp, Ridge, Peak). A student earns a flag by getting **4 of their last 5** questions at that level right on the first try. Earning a higher flag also fills in the ones below it, and flags are never taken away. The map also shows a growth chart of first-try correct answers across recent climbs, with each goal marked.
- **Auto difficulty picks up where the student left off:** each skill starts at the level just above the student's highest flag.
- **Goal before every round:** students choose how many they'll get right on the first try (or correct, in Sprint). The suggestion is one more than last time. A goal meter shows progress during the climb, and the end screen compares the result to the goal and to the last climb.
- **Fix my misses:** any question that needed a hint or was missed goes on the student's fix list (up to 30). A fix-it round serves a new version of each one at the same skill and level. A first-try correct answer marks it "Fixed it!" and removes it from the list.
- **One map per Chromebook:** progress is saved in the browser on the student's own Chromebook (students are one-to-one). The name is only a label for the map and the teacher report, so changing it never hides progress. Nothing is sent anywhere.
- **Backup code:** under *Back up or restore my progress*, students can copy a code (paste it into a Google Doc) and restore their map on a new or repaired Chromebook, or after browser data is cleared.
- **Keep one link:** browser storage belongs to the page's web address. Give students the same link all year; opening the game from a different address starts a fresh map (the backup code can bring it over).
- The teacher report now includes the goal, new flags, misses fixed, and the student's flag total.

## How it works

- **Modes:** *Climb* (10 questions, untimed) or *Sprint* (2 minutes). Note: the model curriculum says "fluency does not imply timed tests," so Climb is the default. Sprint is optional.
- **Difficulty:** Base camp / Ridge / Peak, or **Auto**, which moves each skill up a level after 2 first-try correct answers and back down after a miss.
- **Second chances:** a wrong answer gets a hint and one more try. A second miss shows the answer with worked steps.
- **Answers:** whole numbers, decimals (`3.75`), fractions (`3/4`), mixed numbers (`2 1/3`), dollar amounts (`$12.55`), points (`4,7`), or tapping a choice.
- **Sound:** off by default. Students can turn it on with the Sound button, and the choice is remembered on that device. Only correct answers and finishing a round make a quiet chime; wrong answers are silent.
- **Teacher report:** the end screen lists results by skill (with the Ohio code) and every question the student needed help on. *Copy report for teacher* gives plain text to paste into an email or LMS.

Questions are generated randomly, so every round is different. Best scores are saved only in that browser.
