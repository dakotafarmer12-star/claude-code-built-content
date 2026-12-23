# Unit 3 Coach: design

**Why:** The Study Lab shows worked steps. Students who can follow an example still get stuck starting or choosing a step on their own. The Coach has students make every math decision and takes over the tedious parts.

**Approaches:** (1) a new tool beside the Study Lab, chosen: the lab stays as it is for review and families; (2) replacing the lab's Explore and Learn parts, not chosen: it changes something the class already uses.

## What it does
- Ten short paths covering Lessons 15-24. Each path: Predict, Build, Connect, Solve (3 problems, less help each time), Prove it (no hints, then finish a sentence that explains why).
- Students estimate, choose how to split/cut/group, find every product and quotient, place the decimal, and explain. The tool draws, cuts equal parts, lines up, subtracts, carries numbers forward, and repeats a step once a student has shown it.
- Help ladder: (1) a question about that specific mistake, (2) a look at the model, (3) a smaller problem, then back. After that, the student can save the problem for the teacher and get new numbers. **It never gives the answer to the current problem.**
- Prove it: two misses leads to one more supported problem, then a new Prove it problem.
- Summary screen for the teacher: stages finished, first-try rate, saved problems. No names or logins; saved on the device only.
- Touch, mouse and keyboard. Read-aloud. Light and dark.

## Limits
- Ohio 5.NBT.7: whole number x decimal, decimal less than 1 / whole, whole / decimal less than 1. No decimal x decimal.
- Fractions never have to be simplified. Mixed numbers and improper fractions are both accepted.

## Build
- `tools/unit3-coach.html`: one self-contained file, like the other tools. Problems come from a saved seed, so a reload returns to the same problem and step.
- `data.js`: new hub entry. `README.md`: file list.
- `tests/unit3-coach.test.js` (Playwright): plays all ten paths to the end over many seeds, checks that wrong answers climb the ladder, that help never contains the answer, that reload resumes, and that nothing overflows on Chromebook and phone sizes.
