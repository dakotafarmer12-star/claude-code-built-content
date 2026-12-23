# 5th Grade Math Hub

Student- and family-facing math tools, organized by unit.

## Turn the site on (one time)
1. Settings → Pages.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two, the site's link appears at the top of that page.

GitHub Pages on a **private** repository needs a paid GitHub plan. On a free account, make the repository public first (Settings → General → Danger Zone → Change visibility). Nothing in this repository contains student information.

## Update the site
Everything you change lives in **`data.js`**:
- **This week:** edit `THIS_WEEK` (dates, focus, lessons, days, coming up).
- **New unit:** add a line to `UNITS`.
- **New tool:** put the `.html` file in `tools/`, then copy an entry in `TOOLS` and change it.

## Files
- `index.html`: the Tools page (this week, search, filter by unit)
- `families.html`: the Families page
- `tools/`: each interactive tool (`ohio-math-road-trip.html` is the Ohio Math Road Trip game, `unit3-coach.html` is the Unit 3 Coach)
- `docs/`: teacher notes, including the Ohio standards alignment for the road trip game (`docs/ohio-math-road-trip.md`)
- `assets/`: styles and icon
- `tests/`: automatic checks for the Unit 3 Coach (`node tests/unit3-coach.test.js`)
