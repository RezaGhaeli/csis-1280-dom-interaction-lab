# Trailhead DOM Interaction Lab

Ten auto-graded practice activities for **CSIS 1280 Module 10 (DOM Interaction)**, following the
"Trailhead Menu Board" tutorial. Each activity is a small Trailhead Coffee Roasters page:
the HTML and CSS are given, and students write `script.js`.

| # | Activity | Practises |
|---|---|---|
| 1 | Walk the Menu Tree | children, first/lastElementChild, next/previousElementSibling, parentElement |
| 2 | Which Card Was It? | event.target, closest(), element.querySelector, functions that return elements |
| 3 | Sale Day | querySelectorAll + for…of, data-* and dataset, counting |
| 4 | Ask the Barista | classList.toggle / contains, closest(), dark mode |
| 5 | Roast Tabs | "only one active", dataset → getElementById |
| 6 | The Pastry Case | array of objects, createElement, innerHTML template, toFixed, data-index |
| 7 | The Order List | event delegation, bubbling, element.remove() |
| 8 | Filter the Beans | filter with push, state variable, favourites stored in the data |
| 9 | Page Through Reviews | slice, Math.ceil, disabled Prev / Next |
| 10 | Trailhead Gift Shop | filter + pagination + delegated favourites together |

Each activity also has two multiple-choice questions on the ideas behind it.

**Attempts:** 3 per activity. Each attempt takes 10% off the marks (attempt 1 up to 90%, attempt 2 up to 80%, attempt 3 up to 70%), and the best attempt counts. Set in `js/config.js` (`attempts`).
Progress is saved in the student's browser (localStorage). No server, no accounts.

**To change an activity:** edit `js/activities.js`, run `verify_lab.js` (code-lab-builder skill), then redeploy.

Created by [Reza Ghaeli](https://github.com/RezaGhaeli).
