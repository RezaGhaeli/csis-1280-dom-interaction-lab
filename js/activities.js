/*
   Trailhead DOM Interaction Lab: CSIS 1280 Module 10, the ideas of "The Trailhead Menu Board" tutorial.
   Every activity is a small Trailhead Coffee Roasters page. The HTML and CSS are given; students write script.js.

   Each activity:
     id, module, topic, edit ('js'), title, story, steps[], practise[], art
     starter / solution  { html, css, js }: solution html/css null = the given files
     checks[]  { text, pts, test(c), explain, fix }
     quiz[]    two multiple-choice questions on the ideas behind the activity
   Interaction checks (c.click, c.type, c.call) change the page and run in order on the same page, so each one
   puts the page in the state it needs first. Checks that use c.rerun() reload the page, so they come last.
   Full guide: references/authoring-activities.md in the code-lab-builder skill.
*/

/* ---- the given page: Trailhead header, a <main>, and script.js linked at the end of <body> ---- */
const PAGE = (title, main, headerRight = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Trailhead Coffee Roasters</h1>${headerRight ? '\n    ' + headerRight : ''}
  </header>
  <main>
${main}
  </main>
  <script src="script.js"></script>
</body>
</html>
`;

const BASE_CSS = `/* Trailhead Coffee Roasters: this file is given. You do not need to change it. */
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #fbf7f1;
  color: #2b2b2b;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background-color: #3b261a;
  color: #f4f1ec;
}

header h1 {
  margin: 0;
  font-size: 20px;
}

main {
  max-width: 560px;
  margin: 0 auto;
  padding: 16px 20px 28px;
}

h2 {
  color: #3b261a;
  text-align: center;
}

button {
  padding: 8px 16px;
  font-size: 15px;
  color: #ffffff;
  background-color: #96603a;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #7a4a2a;
}

button:disabled {
  background-color: #c9b8a6;
  cursor: not-allowed;
}

input {
  padding: 8px;
  font-size: 16px;
  border: 2px solid #c9b8a6;
  border-radius: 6px;
}

.row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin: 12px 0;
}

.note {
  text-align: center;
  color: #6b5a4e;
}
`;

/* the card look shared by several pages */
const CARD_CSS = `
.card {
  position: relative;
  margin-bottom: 10px;
  padding: 12px 16px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 10px;
}

.card h3 {
  margin: 0 0 4px;
  color: #3b261a;
}

.card p {
  margin: 0;
  color: #6b5a4e;
}
`;

/* ---- small helpers for the checks ---- */
const tidy = s => String(s == null ? '' : s).toLowerCase().replace(/[\s.!,:;'’"“”()|-]+/g, ' ').trim();   // loose text match
const same = (a, b) => tidy(a) === tidy(b);
const q2 = s => '“' + s + '”';
const noErr = c => c.errors.length ? 'error: ' + c.errors[0] : 'no errors';
const has = (el, cls) => !!el && el.classList.contains(cls);
const withClass = (c, sel, cls) => c.qa(sel).filter(e => e.classList.contains(cls));
const nameOf = (el, sel) => { const n = el && el.querySelector(sel); return n ? n.firstChild ? n.firstChild.textContent.trim() : n.textContent.trim() : ''; };
const namesIn = (c, sel, nameSel) => c.qa(sel).map(e => nameOf(e, nameSel));
const list = a => a.length ? a.join(', ') : 'none';
const arr = (c, name) => { const v = c.val(name); return v && v.ok && Array.isArray(v.value) ? v.value : []; };   // a global array from the student's page

const ACTIVITIES = [

/* ================================================================ 1. navigation properties */
{
  id: 1, module: 'Stage 1', topic: 'Walking the DOM tree', edit: 'js', art: 'img/espresso.png',
  title: 'Walk the Menu Tree',
  story: 'The café’s menu board is one `<section>` with five `<article>` cards inside. Only the section and today’s special have an `id`. The manager wants the board to point out its first and last items, the items on each side of today’s special, and the number of items. You will reach every one of them by **walking the tree** from the two elements you already have.',
  steps: [
    'Two elements are found for you: `menu` (the section) and `today` (the third card).',
    'Write the number of cards into `#itemCount`. Count them with `menu.children.length`: do not type the number.',
    'Add the class `first` to the menu’s **first** child and the class `last` to its **last** child (`firstElementChild`, `lastElementChild`).',
    'Add the class `before` to the card right **before** `today`, and write the name of the card right **after** `today` into `#afterToday`.',
    { text: 'Each card’s name is its first child (the `<h3>`), so the name after today is:', code: 'today.nextElementSibling.firstElementChild.textContent' },
    'Add the class `highlight` to the **parent** of `today` (`parentElement`).'
  ],
  practise: ['children', 'firstElementChild', 'lastElementChild', 'nextElementSibling', 'previousElementSibling', 'parentElement'],
  starter: {
    html: PAGE('Menu Board', `    <h2>Today’s Menu Board</h2>
    <p class="note">Items on the board: <strong id="itemCount">?</strong> · After today’s special: <strong id="afterToday">?</strong></p>
    <section id="menu">
      <article class="card"><h3>Trailhead Drip</h3><p>$3.25</p></article>
      <article class="card"><h3>Summit Latte</h3><p>$5.10</p></article>
      <article class="card" id="today"><h3>Cedar Cold Brew</h3><p>$4.50 · today’s special</p></article>
      <article class="card"><h3>Campfire Mocha</h3><p>$5.40</p></article>
      <article class="card"><h3>Espresso Ridge</h3><p>$3.00</p></article>
    </section>`),
    css: BASE_CSS + CARD_CSS + `
#menu {
  padding: 10px;
  border-radius: 12px;
}

/* JavaScript adds these classes */
#menu.highlight { background-color: #f4ece2; outline: 2px dashed #c9935f; }
.card.first { border-left: 8px solid #00796b; }
.card.last { border-left: 8px solid #2f6db5; }
.card.before { border-color: #96603a; background-color: #fff6ea; }
#today { border-color: #c0392b; }
`,
    js: `// Activity 1: Walk the Menu Tree

// ---- given: the two elements that have an id ----
const menu = document.getElementById("menu");
const today = document.getElementById("today");

// 1. how many cards are in the menu? (children.length, not a typed number)


// 2. class "first" on the first card, class "last" on the last card


// 3. class "before" on the card before today; the name of the card after today into #afterToday


// 4. class "highlight" on today's parent

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 1: Walk the Menu Tree

// ---- given: the two elements that have an id ----
const menu = document.getElementById("menu");
const today = document.getElementById("today");

// 1. how many cards are in the menu? (children.length, not a typed number)
document.getElementById("itemCount").textContent = menu.children.length;

// 2. class "first" on the first card, class "last" on the last card
menu.firstElementChild.classList.add("first");
menu.lastElementChild.classList.add("last");

// 3. class "before" on the card before today; the name of the card after today into #afterToday
today.previousElementSibling.classList.add("before");
document.getElementById("afterToday").textContent = today.nextElementSibling.firstElementChild.textContent;

// 4. class "highlight" on today's parent
today.parentElement.classList.add("highlight");
`
  },
  checks: [
    { text: 'The script runs with no errors and changes the page', pts: 1,
      test: c => c.ok(!c.errors.length && c.text('#itemCount') !== '?', c.errors.length ? noErr(c) : '#itemCount shows ' + q2(c.text('#itemCount'))),
      explain: 'Most navigation errors are `Cannot read properties of null`: a property such as `nextElementSibling` gave `null` because there was nothing there.',
      fix: 'document.getElementById("itemCount").textContent = menu.children.length;' },
    { text: '`#itemCount` shows **5**', pts: 1,
      test: c => c.ok(c.text('#itemCount') === '5', '#itemCount shows ' + q2(c.text('#itemCount'))),
      explain: '`children` is the list of an element’s child **elements**; `.length` counts them.',
      fix: 'document.getElementById("itemCount").textContent = menu.children.length;' },
    { text: 'Only the first card has the class `first`, and only the last card has `last`', pts: 2,
      test: c => { const k = c.qa('#menu > .card'); const f = withClass(c, '.card', 'first'), l = withClass(c, '.card', 'last');
        return c.ok(f.length === 1 && f[0] === k[0] && l.length === 1 && l[0] === k[k.length - 1], 'first on: ' + list(f.map(e => nameOf(e, 'h3'))) + '; last on: ' + list(l.map(e => nameOf(e, 'h3')))); },
      explain: '`firstElementChild` and `lastElementChild` step **down** from a parent to its first or last child element.',
      fix: 'menu.firstElementChild.classList.add("first");\nmenu.lastElementChild.classList.add("last");' },
    { text: 'The card right before today (**Summit Latte**) has the class `before`', pts: 2,
      test: c => { const b = withClass(c, '.card', 'before'); return c.ok(b.length === 1 && nameOf(b[0], 'h3') === 'Summit Latte', 'before on: ' + list(b.map(e => nameOf(e, 'h3')))); },
      explain: '`previousElementSibling` steps **sideways** to the element just before, under the same parent.',
      fix: 'today.previousElementSibling.classList.add("before");' },
    { text: '`#afterToday` shows **Campfire Mocha**', pts: 2,
      test: c => c.ok(same(c.text('#afterToday'), 'Campfire Mocha'), '#afterToday shows ' + q2(c.text('#afterToday'))),
      explain: '`nextElementSibling` gives the next card; its `firstElementChild` is that card’s `<h3>`.',
      fix: 'document.getElementById("afterToday").textContent = today.nextElementSibling.firstElementChild.textContent;' },
    { text: 'The section (today’s parent) has the class `highlight`', pts: 1,
      test: c => c.ok(has(c.q('#menu'), 'highlight'), has(c.q('#menu'), 'highlight') ? '#menu has highlight' : '#menu classes: ' + list([...(c.q('#menu') || { classList: [] }).classList])),
      explain: '`parentElement` steps **up** one level, to the element that holds this one.',
      fix: 'today.parentElement.classList.add("highlight");' },
    { text: 'It still works when the board changes: with a sixth card, the count is **6** and `last` moves to the new card', pts: 2,
      test: async c => { const extra = 'const extraCard = document.createElement("article");\nextraCard.className = "card";\nextraCard.innerHTML = "<h3>Banana Bread</h3><p>$3.60</p>";\ndocument.getElementById("menu").appendChild(extraCard);\n';
        const r = await c.rerun({ js: extra + c.src.js }); const l = withClass(r, '.card', 'last');
        return r.ok(r.text('#itemCount') === '6' && l.length === 1 && nameOf(l[0], 'h3') === 'Banana Bread', 'with 6 cards: #itemCount ' + q2(r.text('#itemCount')) + ', last on: ' + list(l.map(e => nameOf(e, 'h3')))); },
      explain: 'Navigation finds elements by **where they are**, not by what you typed. If the board changes, the same code still finds the right cards. A typed `5` or `"Espresso Ridge"` breaks.',
      fix: 'menu.children.length\nmenu.lastElementChild' }
  ],
  quiz: [
    { q: 'In `<ul><li>A</li><li>B</li></ul>`, what is `ul.firstChild`?',
      options: ['The first `<li>`', 'Usually a text node with the spaces or line break before the first `<li>`', '`null`', 'The text `"A"`'],
      answer: 1, explain: '`firstChild` counts **every** node, including whitespace text. `firstElementChild` skips to the first element.' },
    { q: 'What does `today.nextElementSibling` give for the **last** card in a section?',
      options: ['The first card again', 'The section', 'An error', '`null`'],
      answer: 3, explain: 'There is no element after the last one, so it gives `null`. Using `null.textContent` then throws “Cannot read properties of null”.' }
  ]
},

/* ================================================================ 2. closest + scoped querySelector */
{
  id: 2, module: 'Stage 1', topic: 'closest() and searching inside an element', edit: 'js', art: 'img/cappuccino.png',
  title: 'Which Card Was It?',
  story: 'Every drink card has the same **Order** button, and none of them has an `id`. When a button is clicked, your code only knows the **button**. To print a receipt, it must climb up to that button’s card and read the name and price **inside that card**.',
  steps: [
    'The given loop at the end connects every Order button to `orderClicked`. Read it, but do not change it.',
    'Write `function cardOf(button)` that **returns** the card that holds the button: `button.closest(".card")`. (The button sits inside a `<div class="actions">`, so `parentElement` is not the card.)',
    { text: 'Write `function describe(card)` that **returns** the text `Name costs $price` for that card. Search **inside the card**, not the whole page:', code: 'const name = card.querySelector(".name").textContent;\nconst price = card.querySelector(".price").textContent;\nreturn `${name} costs ${price}`;' },
    'Write `function orderClicked(event)`: find the card with `cardOf(event.target)`, and write `You ordered: ` plus `describe(card)` into `#receipt`.',
    { text: 'In `orderClicked`, mark the card: first take the class `picked` off the card that had it (if any), then add `picked` to this card.', code: 'const old = document.querySelector(".card.picked");\nif (old) {\n  old.classList.remove("picked");\n}' }
  ],
  practise: ['closest()', 'element.querySelector()', 'event.target', 'return'],
  starter: {
    html: PAGE('Order a Drink', `    <h2>Order a Drink</h2>
    <article class="card">
      <h3 class="name">Trailhead Drip</h3>
      <p class="price">$3.25</p>
      <div class="actions"><button class="order-btn">Order</button></div>
    </article>
    <article class="card">
      <h3 class="name">Summit Latte</h3>
      <p class="price">$5.10</p>
      <div class="actions"><button class="order-btn">Order</button></div>
    </article>
    <article class="card">
      <h3 class="name">Earl Grey Fog</h3>
      <p class="price">$4.75</p>
      <div class="actions"><button class="order-btn">Order</button></div>
    </article>
    <article class="card">
      <h3 class="name">Maple Scone</h3>
      <p class="price">$3.95</p>
      <div class="actions"><button class="order-btn">Order</button></div>
    </article>
    <p id="receipt" class="note">Click Order on any drink.</p>`),
    css: BASE_CSS + CARD_CSS + `
.actions {
  position: absolute;
  top: 16px;
  right: 16px;
}

/* JavaScript adds this class to the ordered card */
.card.picked {
  border-color: #00796b;
  background-color: #eaf3f0;
}

#receipt {
  font-weight: bold;
}
`,
    js: `// Activity 2: Which Card Was It?

// 1. cardOf(button): return the card that holds the button


// 2. describe(card): return "Name costs $price", searching inside that card


// 3-4. orderClicked(event): write the receipt, and move the class "picked" to this card


// ---- given: connect every Order button (do not change) ----
const orderButtons = document.querySelectorAll(".order-btn");
for (const button of orderButtons) {
  button.addEventListener("click", orderClicked);
}
`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 2: Which Card Was It?

// 1. cardOf(button): return the card that holds the button
function cardOf(button) {
  return button.closest(".card");
}

// 2. describe(card): return "Name costs $price", searching inside that card
function describe(card) {
  const name = card.querySelector(".name").textContent;
  const price = card.querySelector(".price").textContent;
  return \`\${name} costs \${price}\`;
}

// 3-4. orderClicked(event): write the receipt, and move the class "picked" to this card
function orderClicked(event) {
  const card = cardOf(event.target);
  document.getElementById("receipt").textContent = "You ordered: " + describe(card);
  const old = document.querySelector(".card.picked");
  if (old) {
    old.classList.remove("picked");
  }
  card.classList.add("picked");
}

// ---- given: connect every Order button (do not change) ----
const orderButtons = document.querySelectorAll(".order-btn");
for (const button of orderButtons) {
  button.addEventListener("click", orderClicked);
}
`
  },
  checks: [
    { text: 'The script runs with no errors and has `cardOf`, `describe`, and `orderClicked`', pts: 1,
      test: c => c.ok(!c.errors.length && c.fn('cardOf') && c.fn('describe') && c.fn('orderClicked'), c.errors.length ? noErr(c) : ['cardOf', 'describe', 'orderClicked'].map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')),
      explain: 'The given loop passes `orderClicked` to `addEventListener`, so that function must exist when the script runs.',
      fix: 'function cardOf(button) {\n  …\n}' },
    { text: '`cardOf(the third Order button)` returns the **third card**', pts: 2,
      test: c => { if (!c.fn('cardOf')) return c.ok(false, 'no function named cardOf');
        const r = c.call('cardOf', c.qa('.order-btn')[2]);
        return c.ok(r === c.qa('.card')[2], r && r.tagName ? 'returned <' + r.tagName.toLowerCase() + (r.className ? ' class="' + r.className + '"' : '') + '>' : 'returned ' + String(r)); },
      explain: '`closest(".card")` climbs up as many levels as needed. `parentElement` stops one level up, at the `<div class="actions">`.',
      fix: 'function cardOf(button) {\n  return button.closest(".card");\n}' },
    { text: '`describe(the second card)` returns **Summit Latte costs $5.10**', pts: 2,
      test: c => { if (!c.fn('describe')) return c.ok(false, 'no function named describe');
        const r = c.call('describe', c.qa('.card')[1]); return c.ok(same(r, 'Summit Latte costs $5.10'), 'returned ' + q2(r)); },
      explain: '`card.querySelector(".name")` searches **inside that card** only. `document.querySelector(".name")` searches the whole page and always finds the first card’s name.',
      fix: 'const name = card.querySelector(".name").textContent;\nconst price = card.querySelector(".price").textContent;\nreturn `${name} costs ${price}`;' },
    { text: 'Clicking **Order** on Earl Grey Fog writes **You ordered: Earl Grey Fog costs $4.75**', pts: 2,
      test: c => { c.click(c.qa('.order-btn')[2] ? '.card:nth-of-type(3) .order-btn' : '.order-btn'); return c.ok(same(c.text('#receipt'), 'You ordered: Earl Grey Fog costs $4.75'), '#receipt shows ' + q2(c.text('#receipt'))); },
      explain: 'The browser passes the event to `orderClicked`; `event.target` is the clicked button, and `cardOf` finds its card.',
      fix: 'const card = cardOf(event.target);\ndocument.getElementById("receipt").textContent = "You ordered: " + describe(card);' },
    { text: 'Only the clicked card has the class `picked`, even after clicking another card', pts: 2,
      test: c => { c.click('.card:nth-of-type(3) .order-btn'); c.click('.card:nth-of-type(1) .order-btn'); const p = withClass(c, '.card', 'picked');
        return c.ok(p.length === 1 && nameOf(p[0], '.name') === 'Trailhead Drip', 'after clicking Earl Grey Fog, then Trailhead Drip: picked on ' + list(p.map(e => nameOf(e, '.name')))); },
      explain: 'Remove the class from the old card before adding it to the new one, so only one card is picked at a time.',
      fix: 'const old = document.querySelector(".card.picked");\nif (old) {\n  old.classList.remove("picked");\n}\ncard.classList.add("picked");' }
  ],
  quiz: [
    { q: 'A button is inside `<div class="actions">`, which is inside `<article class="card">`. What does `button.closest(".card")` give?',
      options: ['The `<div class="actions">`', 'The `<article class="card">`', '`null`, because the card is not the parent', 'Every card on the page'],
      answer: 1, explain: '`closest()` checks the element itself, then its parent, then its grandparent, and so on, until a match.' },
    { q: 'Inside `describe(card)`, why write `card.querySelector(".price")` and not `document.querySelector(".price")`?',
      options: ['`document.querySelector` would always find the **first** price on the page', '`document` cannot use `querySelector`', 'It is faster to type', 'There is no difference'],
      answer: 0, explain: 'Calling `querySelector` on an element limits the search to inside that element.' }
  ]
},

/* ================================================================ 3. querySelectorAll + for...of + dataset */
{
  id: 3, module: 'Stage 2', topic: 'Many elements, data attributes', edit: 'js', art: 'img/bags.png',
  title: 'Sale Day',
  story: 'It is sale day at the roastery. Each bag of beans on the shelf is an `<li>` with **data attributes**: `data-sale="yes"` or `"no"`. Your script must visit every bag, mark the ones on sale, and count them, without you touching the HTML.',
  steps: [
    'Find every bag with `document.querySelectorAll(".bean")` and keep the list in `const beans`.',
    { text: 'Start a counter, then loop over the bags with `for…of`:', code: 'let saleCount = 0;\nfor (const bean of beans) {\n  // step 3 goes here\n}' },
    'Inside the loop, if `bean.dataset.sale === "yes"`: add the class `sale` to the bag, write `Sale!` into the `.tag` **inside that bag** (`bean.querySelector(".tag")`), and add 1 to `saleCount`.',
    'After the loop, write `3 of 6 bags are on sale` into `#saleCount`, built from `saleCount` and `beans.length` (a template literal).',
    'Check the preview: three bags are marked, and the sentence is right.'
  ],
  practise: ['querySelectorAll', 'for…of', 'dataset', 'counting in a loop'],
  starter: {
    html: PAGE('Sale Day', `    <h2>Sale Day on the Bean Shelf</h2>
    <ul id="shelf">
      <li class="bean" data-sale="no"><span class="bean-name">Trailhead House Blend</span> <span class="tag"></span></li>
      <li class="bean" data-sale="yes"><span class="bean-name">Ethiopia Yirgacheffe</span> <span class="tag"></span></li>
      <li class="bean" data-sale="no"><span class="bean-name">Colombia Huila</span> <span class="tag"></span></li>
      <li class="bean" data-sale="yes"><span class="bean-name">Sumatra Mandheling</span> <span class="tag"></span></li>
      <li class="bean" data-sale="no"><span class="bean-name">Guatemala Antigua</span> <span class="tag"></span></li>
      <li class="bean" data-sale="yes"><span class="bean-name">Kenya AA</span> <span class="tag"></span></li>
    </ul>
    <p id="saleCount" class="note">Counting the sale bags...</p>`),
    css: BASE_CSS + `
#shelf {
  list-style: none;
  padding: 0;
}

.bean {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  padding: 10px 14px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 8px;
}

/* JavaScript adds the class "sale" and writes the tag */
.bean.sale {
  border-color: #c0392b;
  background-color: #fdeeec;
}

.tag {
  font-weight: bold;
  color: #c0392b;
}

#saleCount {
  font-weight: bold;
}
`,
    js: `// Activity 3: Sale Day

// 1. every bag on the shelf


// 2-3. a counter, and a for...of loop: mark the bags whose data-sale is "yes"


// 4. "3 of 6 bags are on sale" into #saleCount

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 3: Sale Day

// 1. every bag on the shelf
const beans = document.querySelectorAll(".bean");

// 2-3. a counter, and a for...of loop: mark the bags whose data-sale is "yes"
let saleCount = 0;
for (const bean of beans) {
  if (bean.dataset.sale === "yes") {
    bean.classList.add("sale");
    bean.querySelector(".tag").textContent = "Sale!";
    saleCount = saleCount + 1;
  }
}

// 4. "3 of 6 bags are on sale" into #saleCount
document.getElementById("saleCount").textContent = \`\${saleCount} of \${beans.length} bags are on sale\`;
`
  },
  checks: [
    { text: 'The script runs with no errors and marks at least one bag', pts: 1,
      test: c => c.ok(!c.errors.length && withClass(c, '.bean', 'sale').length > 0, c.errors.length ? noErr(c) : withClass(c, '.bean', 'sale').length + ' bag(s) marked'),
      explain: '`querySelector` (without All) gives only one element, and it cannot be looped with `for…of`; `querySelectorAll` gives a list.',
      fix: 'const beans = document.querySelectorAll(".bean");' },
    { text: 'Exactly the three bags with `data-sale="yes"` have the class `sale`', pts: 3,
      test: c => { const s = withClass(c, '.bean', 'sale'); const want = c.qa('.bean').filter(b => b.dataset.sale === 'yes');
        return c.ok(s.length === want.length && s.every(b => b.dataset.sale === 'yes'), 'sale on: ' + list(s.map(b => nameOf(b, '.bean-name')))); },
      explain: '`data-sale="yes"` in the HTML is read in JavaScript as `bean.dataset.sale`. Its value is always a **string**, so compare with `"yes"`.',
      fix: 'if (bean.dataset.sale === "yes") {\n  bean.classList.add("sale");\n}' },
    { text: 'Each sale bag’s own `.tag` says **Sale!**, and the other tags stay empty', pts: 2,
      test: c => { const t = c.qa('.bean').map(b => [b.dataset.sale, (b.querySelector('.tag') || {}).textContent || '']);
        return c.ok(t.every(([s, x]) => s === 'yes' ? same(x, 'Sale!') : x.trim() === ''), 'tags: ' + t.map(([, x]) => x.trim() ? q2(x.trim()) : '(empty)').join(', ')); },
      explain: '`bean.querySelector(".tag")` finds the tag **inside this bag**. `document.querySelector(".tag")` would find the first tag on the page every time.',
      fix: 'bean.querySelector(".tag").textContent = "Sale!";' },
    { text: '`#saleCount` shows **3 of 6 bags are on sale**', pts: 2,
      test: c => c.ok(same(c.text('#saleCount'), '3 of 6 bags are on sale'), '#saleCount shows ' + q2(c.text('#saleCount'))),
      explain: 'Count inside the loop with `saleCount = saleCount + 1`, and use `beans.length` for the total.',
      fix: 'document.getElementById("saleCount").textContent = `${saleCount} of ${beans.length} bags are on sale`;' },
    { text: 'The data decides: when one more bag is put on sale, **4 of 6** are marked', pts: 2,
      test: async c => { const r = await c.rerun({ js: 'document.querySelector(".bean").dataset.sale = "yes";\n' + c.src.js });
        const s = withClass(r, '.bean', 'sale'); return r.ok(s.length === 4 && same(r.text('#saleCount'), '4 of 6 bags are on sale'), 'with House Blend on sale too: ' + s.length + ' marked, #saleCount ' + q2(r.text('#saleCount'))); },
      explain: 'The loop reads each bag’s data attribute, so changing the HTML changes the page with no new code. Typed numbers or names do not follow the data.',
      fix: 'saleCount = saleCount + 1;' }
  ],
  quiz: [
    { q: 'What is `li.dataset.price` for `<li data-price="18">`?',
      options: ['The number `18`', '`undefined`, because data attributes are not readable', 'The string `"18"`', '`true`'],
      answer: 2, explain: '`dataset` values are always strings. Use `Number()` before doing maths with one.' },
    { q: 'What does `for (const bean of beans)` do?',
      options: ['Runs the body once for each element of `beans`, with `bean` set to that element', 'Creates a new list called `bean`', 'Runs forever until `beans` is empty', 'Only works on arrays, not on `querySelectorAll` lists'],
      answer: 0, explain: '`for…of` visits each item of a list in order. It works with arrays and with the NodeList that `querySelectorAll` gives.' }
  ]
},

/* ================================================================ 4. toggles */
{
  id: 4, module: 'Stage 3', topic: 'Toggles and event.target', edit: 'js', art: 'img/barista.png',
  title: 'Ask the Barista',
  story: 'The café’s help page has four questions. Each answer stays hidden until its question is clicked, and a second click hides it again. Customers also asked for a **Dark mode** button. Both are **toggles**: one class, switched on and off.',
  steps: [
    'The CSS is ready: an answer shows only when its `.faq` box has the class `open`, and the page turns dark when `<body>` has the class `dark`. The buttons are connected for you at the end.',
    'Write `function toggleAnswer(event)`: the clicked button is `event.target`; find its `.faq` box with `closest(".faq")` and **toggle** the class `open` on it.',
    { text: 'At the end of `toggleAnswer`, write how many boxes are open into `#openCount`, for example `2 open`:', code: 'const openBoxes = document.querySelectorAll(".faq.open");\ndocument.getElementById("openCount").textContent = `${openBoxes.length} open`;' },
    'Write `function toggleTheme()`: toggle the class `dark` on `document.body`. Then, if the body **contains** `dark`, set the button text to `Light mode`; otherwise `Dark mode`.',
    'Click questions and the theme button in the preview, twice each.'
  ],
  practise: ['classList.toggle', 'classList.contains', 'event.target', 'closest()'],
  starter: {
    html: PAGE('Ask the Barista', `    <h2>Ask the Barista</h2>
    <p id="openCount" class="note">0 open</p>
    <div class="faq">
      <button class="question">How strong is cold brew?</button>
      <p class="answer">About twice the caffeine of drip coffee per cup, but smoother and less bitter.</p>
    </div>
    <div class="faq">
      <button class="question">Do you have dairy-free milk?</button>
      <p class="answer">Yes: oat, almond, and soy, at no extra charge.</p>
    </div>
    <div class="faq">
      <button class="question">When are the beans roasted?</button>
      <p class="answer">Every Tuesday and Friday morning, right here in the shop.</p>
    </div>
    <div class="faq">
      <button class="question">Can I bring my own cup?</button>
      <p class="answer">Please do! You save 25 cents on every drink.</p>
    </div>`, '<button id="themeButton">Dark mode</button>'),
    css: BASE_CSS + `
.faq {
  margin-bottom: 10px;
  padding: 10px 14px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 8px;
}

.question {
  width: 100%;
  text-align: left;
}

/* the answer is hidden ... */
.answer {
  display: none;
  margin: 10px 0 0;
}

/* ... until JavaScript adds the class "open" to its .faq box */
.faq.open {
  border-color: #96603a;
}

.faq.open .answer {
  display: block;
}

#themeButton {
  color: #3b261a;
  background-color: #f4f1ec;
}

/* JavaScript adds the class "dark" to the body */
body.dark { background-color: #1f1712; color: #f4f1ec; }
body.dark h2, body.dark .note { color: #f4f1ec; }
body.dark .faq { background-color: #2e221b; border-color: #4a3a2f; }
body.dark .faq.open { border-color: #c9935f; }
`,
    js: `// Activity 4: Ask the Barista

// 1-2. toggleAnswer(event): toggle "open" on the clicked question's .faq box; update #openCount


// 3. toggleTheme(): toggle "dark" on the body; the button says "Light mode" or "Dark mode"


// ---- given: connect the buttons (do not change) ----
const questions = document.querySelectorAll(".question");
for (const question of questions) {
  question.addEventListener("click", toggleAnswer);
}
const themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", toggleTheme);
`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 4: Ask the Barista

// 1-2. toggleAnswer(event): toggle "open" on the clicked question's .faq box; update #openCount
function toggleAnswer(event) {
  const button = event.target;
  const box = button.closest(".faq");
  box.classList.toggle("open");
  const openBoxes = document.querySelectorAll(".faq.open");
  document.getElementById("openCount").textContent = \`\${openBoxes.length} open\`;
}

// 3. toggleTheme(): toggle "dark" on the body; the button says "Light mode" or "Dark mode"
function toggleTheme() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

// ---- given: connect the buttons (do not change) ----
const questions = document.querySelectorAll(".question");
for (const question of questions) {
  question.addEventListener("click", toggleAnswer);
}
const themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", toggleTheme);
`
  },
  checks: [
    { text: 'The script runs with no errors and has `toggleAnswer` and `toggleTheme`', pts: 1,
      test: c => c.ok(!c.errors.length && c.fn('toggleAnswer') && c.fn('toggleTheme'), c.errors.length ? noErr(c) : ['toggleAnswer', 'toggleTheme'].map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')),
      explain: 'The given code passes both functions to `addEventListener`, so both must exist.',
      fix: 'function toggleAnswer(event) {\n  …\n}\n\nfunction toggleTheme() {\n  …\n}' },
    { text: 'Clicking the second question opens **only** its box', pts: 2,
      test: c => { c.qa('.faq').forEach(f => f.classList.remove('open')); c.click('.faq:nth-of-type(2) .question'); const o = c.qa('.faq').map(f => has(f, 'open'));
        return c.ok(o.join() === 'false,true,false,false', 'open boxes after one click: ' + list(o.map((x, i) => x ? 'box ' + (i + 1) : null).filter(Boolean))); },
      explain: '`event.target` is the button that was clicked, and `closest(".faq")` finds **its** box, so the other boxes are not touched.',
      fix: 'const button = event.target;\nconst box = button.closest(".faq");\nbox.classList.toggle("open");' },
    { text: 'A second click on the same question closes it again', pts: 2,
      test: c => { c.qa('.faq').forEach(f => f.classList.remove('open')); c.click('.faq:nth-of-type(3) .question'); const a = has(c.qa('.faq')[2], 'open'); c.click('.faq:nth-of-type(3) .question'); const b = has(c.qa('.faq')[2], 'open');
        return c.ok(a && !b, 'after one click: ' + (a ? 'open' : 'closed') + ', after two: ' + (b ? 'open' : 'closed')); },
      explain: '`classList.toggle` adds the class when it is missing and removes it when it is there. `add` would only ever open.',
      fix: 'box.classList.toggle("open");' },
    { text: '`#openCount` shows how many boxes are open (**2 open** after opening two)', pts: 2,
      test: c => { c.qa('.faq').forEach(f => f.classList.remove('open')); c.click('.faq:nth-of-type(1) .question'); c.click('.faq:nth-of-type(4) .question');
        return c.ok(same(c.text('#openCount'), '2 open'), 'after opening boxes 1 and 4: #openCount shows ' + q2(c.text('#openCount'))); },
      explain: '`querySelectorAll(".faq.open")` finds every box that has **both** classes; `.length` counts them.',
      fix: 'const openBoxes = document.querySelectorAll(".faq.open");\ndocument.getElementById("openCount").textContent = `${openBoxes.length} open`;' },
    { text: '**Dark mode** turns the page dark and the button says **Light mode**', pts: 2,
      test: c => { c.doc.body.classList.remove('dark'); const b = c.q('#themeButton'); if (b) b.textContent = 'Dark mode'; c.click('#themeButton');
        return c.ok(has(c.doc.body, 'dark') && same(c.text('#themeButton'), 'Light mode'), 'body ' + (has(c.doc.body, 'dark') ? 'has' : 'does not have') + ' dark; button says ' + q2(c.text('#themeButton'))); },
      explain: 'One class on `<body>` lets the CSS change the whole page. `document.body` is the body element; no id is needed.',
      fix: 'document.body.classList.toggle("dark");\nif (document.body.classList.contains("dark")) {\n  themeButton.textContent = "Light mode";\n}' },
    { text: 'A second click goes back to light, and the button says **Dark mode**', pts: 1,
      test: c => { c.doc.body.classList.remove('dark'); c.click('#themeButton'); const d = has(c.doc.body, 'dark'); c.click('#themeButton');
        return c.ok(d && !has(c.doc.body, 'dark') && same(c.text('#themeButton'), 'Dark mode'), 'after two clicks: body ' + (has(c.doc.body, 'dark') ? 'still dark' : 'light') + ', button says ' + q2(c.text('#themeButton'))); },
      explain: '`classList.contains("dark")` tells you which state the page is in **after** the toggle, so the button text always matches.',
      fix: '} else {\n  themeButton.textContent = "Dark mode";\n}' }
  ],
  quiz: [
    { q: 'An element has `class="faq"`. What is its class after `classList.toggle("open")` runs **twice**?',
      options: ['`faq open open`', '`faq open`', '`faq`', '`open`'],
      answer: 2, explain: 'The first toggle adds `open`, the second removes it.' },
    { q: 'Four question buttons all call `toggleAnswer`. How does the function know which one was clicked?',
      options: ['It reads `event.target`', 'Each button needs its own function', 'It reads `document.activeQuestion`', 'It cannot know'],
      answer: 0, explain: 'The browser passes an event object to the listener; its `target` is the element that was clicked.' }
  ]
},

/* ================================================================ 5. only one active (tabs) */
{
  id: 5, module: 'Stage 3', topic: 'Only one active', edit: 'js', art: 'img/roaster.png',
  title: 'Roast Tabs',
  story: 'The roast guide has three tabs: Light, Medium, and Dark. Only **one** tab may be active at a time, and only its panel is shown. Each tab button says which panel it belongs to in a data attribute, `data-panel="dark"`, and that is the `id` of the panel.',
  steps: [
    'The tabs and panels are found for you, and every tab is connected to `showTab`.',
    'Write `function showTab(event)`. Keep the clicked tab in `const clicked = event.target;`.',
    'Remove the class `active` from **every** tab and **every** panel (two `for…of` loops).',
    { text: 'Then add `active` to the clicked tab, and to the panel whose `id` is the tab’s `data-panel`:', code: 'clicked.classList.add("active");\nconst panel = document.getElementById(clicked.dataset.panel);\npanel.classList.add("active");' },
    'Finally write `Showing: ` and the tab’s text into `#current`, for example `Showing: Dark`.'
  ],
  practise: ['remove from all, add to one', 'dataset', 'getElementById with a variable'],
  starter: {
    html: PAGE('Roast Guide', `    <h2>The Roast Guide</h2>
    <nav class="tabs">
      <button class="tab active" data-panel="light">Light</button>
      <button class="tab" data-panel="medium">Medium</button>
      <button class="tab" data-panel="dark">Dark</button>
    </nav>
    <section class="panel active" id="light">
      <h3>Light roast</h3>
      <p>Bright and fruity, with the most of the bean’s own flavour. Try it as a pour-over.</p>
    </section>
    <section class="panel" id="medium">
      <h3>Medium roast</h3>
      <p>Balanced and sweet, with notes of caramel and nuts. Our house blend is a medium roast.</p>
    </section>
    <section class="panel" id="dark">
      <h3>Dark roast</h3>
      <p>Bold and smoky, with a heavy body. Great for espresso and for milk drinks.</p>
    </section>
    <p id="current" class="note">Showing: Light</p>`),
    css: BASE_CSS + `
.tabs {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.tab {
  color: #3b261a;
  background-color: #f4f1ec;
  border: 2px solid #c9b8a6;
}

/* JavaScript moves the class "active" */
.tab.active {
  color: #ffffff;
  background-color: #3b261a;
  border-color: #3b261a;
}

.panel {
  display: none;
  margin-top: 14px;
  padding: 14px 18px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 10px;
}

.panel.active {
  display: block;
}

.panel h3 {
  margin-top: 0;
  color: #96603a;
}
`,
    js: `// Activity 5: Roast Tabs

// ---- given: the tabs and the panels ----
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

// 1-4. showTab(event): remove "active" from every tab and panel, add it to the clicked tab and its panel,
//      and write "Showing: ..." into #current


// ---- given: connect every tab (do not change) ----
for (const tab of tabs) {
  tab.addEventListener("click", showTab);
}
`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 5: Roast Tabs

// ---- given: the tabs and the panels ----
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

// 1-4. showTab(event): remove "active" from every tab and panel, add it to the clicked tab and its panel,
//      and write "Showing: ..." into #current
function showTab(event) {
  const clicked = event.target;
  for (const tab of tabs) {
    tab.classList.remove("active");
  }
  for (const panel of panels) {
    panel.classList.remove("active");
  }
  clicked.classList.add("active");
  const panel = document.getElementById(clicked.dataset.panel);
  panel.classList.add("active");
  document.getElementById("current").textContent = "Showing: " + clicked.textContent;
}

// ---- given: connect every tab (do not change) ----
for (const tab of tabs) {
  tab.addEventListener("click", showTab);
}
`
  },
  checks: [
    { text: 'The script runs with no errors and has `showTab`', pts: 1,
      test: c => c.ok(!c.errors.length && c.fn('showTab'), c.errors.length ? noErr(c) : 'showTab ' + (c.fn('showTab') ? 'found' : 'missing')),
      explain: 'The given loop passes `showTab` to every tab, so the function must exist.',
      fix: 'function showTab(event) {\n  const clicked = event.target;\n  …\n}' },
    { text: 'Clicking **Dark** makes it the **only** active tab', pts: 2,
      test: c => { c.click('.tab[data-panel="dark"]'); const a = withClass(c, '.tab', 'active').map(t => t.textContent.trim());
        return c.ok(a.join() === 'Dark', 'active tabs after clicking Dark: ' + list(a)); },
      explain: 'Removing `active` from every tab first, then adding it to one, guarantees exactly one active tab.',
      fix: 'for (const tab of tabs) {\n  tab.classList.remove("active");\n}\nclicked.classList.add("active");' },
    { text: 'Clicking **Dark** shows **only** the `#dark` panel', pts: 3,
      test: c => { c.click('.tab[data-panel="dark"]'); const a = withClass(c, '.panel', 'active').map(p => p.id);
        return c.ok(a.join() === 'dark', 'active panels after clicking Dark: ' + list(a)); },
      explain: '`clicked.dataset.panel` is `"dark"`, the id of the panel, so `getElementById(clicked.dataset.panel)` finds the right panel without an `if` for each tab.',
      fix: 'for (const panel of panels) {\n  panel.classList.remove("active");\n}\nconst panel = document.getElementById(clicked.dataset.panel);\npanel.classList.add("active");' },
    { text: 'Then clicking **Medium** moves both to Medium (and Dark is no longer active)', pts: 2,
      test: c => { c.click('.tab[data-panel="dark"]'); c.click('.tab[data-panel="medium"]');
        const t = withClass(c, '.tab', 'active').map(x => x.textContent.trim()), p = withClass(c, '.panel', 'active').map(x => x.id);
        return c.ok(t.join() === 'Medium' && p.join() === 'medium', 'after Dark, then Medium: active tabs ' + list(t) + '; active panels ' + list(p)); },
      explain: 'Without the remove loops, every tab you ever clicked stays active, and several panels show at once.',
      fix: 'for (const panel of panels) {\n  panel.classList.remove("active");\n}' },
    { text: '`#current` shows **Showing: Medium** after clicking Medium', pts: 1,
      test: c => { c.click('.tab[data-panel="medium"]'); return c.ok(same(c.text('#current'), 'Showing: Medium'), '#current shows ' + q2(c.text('#current'))); },
      explain: 'The clicked button’s own `textContent` is the tab’s name.',
      fix: 'document.getElementById("current").textContent = "Showing: " + clicked.textContent;' }
  ],
  quiz: [
    { q: 'Why remove `active` from **all** tabs before adding it to the clicked one?',
      options: ['`classList.add` only works on elements with no classes', 'So that exactly one tab is active, whichever was active before', 'To make the page load faster', 'Because `toggle` cannot be used on buttons'],
      answer: 1, explain: 'You do not need to know which tab was active: clearing them all and then adding one always leaves exactly one.' },
    { q: 'A tab is `<button data-panel="medium">`. What does `document.getElementById(tab.dataset.panel)` find?',
      options: ['The button itself', 'Nothing: `getElementById` needs a typed string', 'Every element with a `data-panel`', 'The element with `id="medium"`'],
      answer: 3, explain: '`tab.dataset.panel` is the string `"medium"`, and any string, typed or from a variable, can be passed to `getElementById`.' }
  ]
},

/* ================================================================ 6. build from data */
{
  id: 6, module: 'Stage 4', topic: 'Building elements from data', edit: 'js', art: 'img/maple.png',
  title: 'The Pastry Case',
  story: 'The pastry case changes every morning. Instead of editing the HTML, the bakers keep the pastries in an **array of objects** at the top of `script.js`. Your code builds one card per pastry, so tomorrow they only change the data.',
  steps: [
    'The `pastries` array is given. Each object has a `name`, a `price`, and `isNew` (true or false).',
    { text: 'Write `function makeCard(pastry)` that creates an `<article>`, gives it the class `card` and a `data-index`, fills it, and **returns** it:', code: 'const card = document.createElement("article");\ncard.classList.add("card");\ncard.dataset.index = pastries.indexOf(pastry);\ncard.innerHTML = `\n  <h3 class="name">${pastry.name}</h3>\n  <p class="price">$${pastry.price.toFixed(2)}</p>`;' },
    'In `makeCard`, if `pastry.isNew` is true, also add the class `new` to the card. End with `return card;`.',
    'Write `function showCase()`: empty `#case` (`innerHTML = ""`), then loop over `pastries` and `appendChild(makeCard(pastry))` for each. Last, write `5 pastries today` into `#count`, using `pastries.length`.',
    'At the end of the file, call `showCase();`.'
  ],
  practise: ['array of objects', 'createElement', 'innerHTML template', 'toFixed', 'data-index'],
  starter: {
    html: PAGE('Pastry Case', `    <h2>Today’s Pastry Case</h2>
    <p id="count" class="note">The case is empty.</p>
    <section id="case"></section>`),
    css: BASE_CSS + CARD_CSS + `
#case {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

#case .card {
  margin: 0;
}

/* JavaScript adds the class "new" to new pastries */
.card.new {
  border-color: #00796b;
}

.card.new h3::after {
  content: " New";
  margin-left: 6px;
  padding: 1px 7px;
  font-size: 12px;
  color: #ffffff;
  background-color: #00796b;
  border-radius: 9px;
}
`,
    js: `// Activity 6: The Pastry Case

// ---- given: today's pastries (the bakers change this list every morning) ----
const pastries = [
  { name: "Maple Scone", price: 3.95, isNew: false },
  { name: "Blueberry Muffin", price: 3.75, isNew: false },
  { name: "Cinnamon Bun", price: 4.5, isNew: true },
  { name: "Banana Bread", price: 3.6, isNew: false },
  { name: "Chai Croissant", price: 4.25, isNew: true }
];

const caseSection = document.getElementById("case");

// 1-2. makeCard(pastry): create, fill, and return one card (class "new" when pastry.isNew)


// 3. showCase(): empty the case, add a card for every pastry, write "5 pastries today" into #count


// 4. build the case when the page loads

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 6: The Pastry Case

// ---- given: today's pastries (the bakers change this list every morning) ----
const pastries = [
  { name: "Maple Scone", price: 3.95, isNew: false },
  { name: "Blueberry Muffin", price: 3.75, isNew: false },
  { name: "Cinnamon Bun", price: 4.5, isNew: true },
  { name: "Banana Bread", price: 3.6, isNew: false },
  { name: "Chai Croissant", price: 4.25, isNew: true }
];

const caseSection = document.getElementById("case");

// 1-2. makeCard(pastry): create, fill, and return one card (class "new" when pastry.isNew)
function makeCard(pastry) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.index = pastries.indexOf(pastry);
  card.innerHTML = \`
    <h3 class="name">\${pastry.name}</h3>
    <p class="price">$\${pastry.price.toFixed(2)}</p>\`;
  if (pastry.isNew) {
    card.classList.add("new");
  }
  return card;
}

// 3. showCase(): empty the case, add a card for every pastry, write "5 pastries today" into #count
function showCase() {
  caseSection.innerHTML = "";
  for (const pastry of pastries) {
    caseSection.appendChild(makeCard(pastry));
  }
  document.getElementById("count").textContent = \`\${pastries.length} pastries today\`;
}

// 4. build the case when the page loads
showCase();
`
  },
  checks: [
    { text: 'The script runs with no errors and has `makeCard` and `showCase`', pts: 1,
      test: c => c.ok(!c.errors.length && c.fn('makeCard') && c.fn('showCase'), c.errors.length ? noErr(c) : ['makeCard', 'showCase'].map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')),
      explain: 'Write them as `function` declarations, then call `showCase()` at the end of the file.',
      fix: 'function makeCard(pastry) {\n  …\n  return card;\n}' },
    { text: '`makeCard(…)` returns an `<article class="card">` with the pastry’s name and price', pts: 2,
      test: c => { if (!c.fn('makeCard')) return c.ok(false, 'no function named makeCard');
        const r = c.call('makeCard', { name: 'Test Tart', price: 2, isNew: false });
        const ok = r && r.tagName === 'ARTICLE' && has(r, 'card') && /Test Tart/.test(r.textContent) && /\$2\.00/.test(r.textContent);
        return c.ok(ok, r && r.tagName ? 'returned <' + r.tagName.toLowerCase() + ' class="' + r.className + '"> with text ' + q2(r.textContent.trim().replace(/\s+/g, ' ')) : 'returned ' + String(r)); },
      explain: '`createElement` makes the element in memory; the function hands it back with `return`, and the caller decides where to attach it.',
      fix: 'const card = document.createElement("article");\ncard.classList.add("card");\n…\nreturn card;' },
    { text: 'The case shows **5** cards, in the order of the array', pts: 2,
      test: c => { const n = namesIn(c, '#case .card', 'h3'); return c.ok(n.join() === 'Maple Scone,Blueberry Muffin,Cinnamon Bun,Banana Bread,Chai Croissant', c.qa('#case .card').length + ' card(s): ' + list(n)); },
      explain: '`showCase()` loops over the array and attaches each card with `appendChild`, so the cards follow the data.',
      fix: 'for (const pastry of pastries) {\n  caseSection.appendChild(makeCard(pastry));\n}' },
    { text: 'Prices show two decimals: Cinnamon Bun is **$4.50**', pts: 1,
      test: c => { const k = c.qa('#case .card').find(e => nameOf(e, 'h3') === 'Cinnamon Bun'); const t = k ? k.textContent : '';
        return c.ok(/\$4\.50/.test(t), k ? 'Cinnamon Bun card says ' + q2(t.trim().replace(/\s+/g, ' ')) : 'no Cinnamon Bun card'); },
      explain: '`4.5.toFixed(2)` gives the string `"4.50"`. Without it, the price shows as `$4.5`.',
      fix: '<p class="price">$${pastry.price.toFixed(2)}</p>' },
    { text: 'Only the new pastries (Cinnamon Bun, Chai Croissant) have the class `new`, and each card has its `data-index`', pts: 2,
      test: c => { const k = c.qa('#case .card'); const n = k.filter(e => has(e, 'new')).map(e => nameOf(e, 'h3')); const idx = k.map(e => e.dataset.index);
        return c.ok(n.join() === 'Cinnamon Bun,Chai Croissant' && idx.join() === '0,1,2,3,4', 'new on: ' + list(n) + '; data-index: ' + list(idx.map(String))); },
      explain: 'An `if` reads a property of the object. `card.dataset.index = …` writes a `data-index` attribute that later code can use to find the pastry again.',
      fix: 'card.dataset.index = pastries.indexOf(pastry);\nif (pastry.isNew) {\n  card.classList.add("new");\n}' },
    { text: '`#count` shows **5 pastries today**, and calling `showCase()` again does not add duplicates', pts: 1,
      test: c => { if (!c.fn('showCase')) return c.ok(false, 'no function named showCase'); c.call('showCase');
        return c.ok(same(c.text('#count'), '5 pastries today') && c.qa('#case .card').length === 5, '#count shows ' + q2(c.text('#count')) + '; after one more showCase(): ' + c.qa('#case .card').length + ' cards'); },
      explain: 'Emptying the case first (`innerHTML = ""`) means the case can be redrawn any number of times.',
      fix: 'caseSection.innerHTML = "";' },
    { text: 'The data decides: with a sixth pastry in the array, the case shows **6** cards and **6 pastries today**', pts: 2,
      test: async c => { const js = c.src.js.replace('const pastries = [', 'const pastries = [\n  { name: "Extra Bun", price: 1, isNew: false },');
        const r = await c.rerun({ js }); return r.ok(r.qa('#case .card').length === 6 && same(r.text('#count'), '6 pastries today'), 'with 6 pastries: ' + r.qa('#case .card').length + ' cards, #count ' + q2(r.text('#count'))); },
      explain: 'Build the page from the data, and use `pastries.length` instead of a typed 5: tomorrow’s list may be longer.',
      fix: 'document.getElementById("count").textContent = `${pastries.length} pastries today`;' }
  ],
  quiz: [
    { q: 'For `const p = { name: "Maple Scone", price: 3.95 };`, what is `p.price.toFixed(2)`?',
      options: ['The number `3.95`', 'The string `"3.95"`', 'The string `"$3.95"`', '`"3.9"`'],
      answer: 1, explain: '`toFixed(2)` turns a number into **text** with exactly two decimals. The `$` comes from your template.' },
    { q: 'What is on the page right after `const card = document.createElement("article");`?',
      options: ['A new empty article at the end of the body', 'A new article at the top of the page', 'Nothing yet: the element exists only in memory until it is attached', 'An error, because it has no class'],
      answer: 2, explain: 'Create, fill, **attach**: nothing appears until `appendChild` puts the element into the tree.' }
  ]
},

/* ================================================================ 7. event delegation */
{
  id: 7, module: 'Stage 5', topic: 'Event delegation', edit: 'js', art: 'img/coldbrew.png',
  title: 'The Order List',
  story: 'Baristas add drinks to the order list as customers arrive. Every line has a **+1** and a **Remove** button, including lines added a minute ago. Listeners on each button would miss the new lines, so you will put **one** listener on the list and let the clicks **bubble up** to it.',
  steps: [
    '`addDrink()` (given) creates a new line with its own buttons, and `updateTotal()` (given) recounts the drinks. Read both.',
    'Write `function handleListClick(event)`. Find the clicked line with `event.target.closest(".order")`.',
    'If the clicked element has the class `plus` (`event.target.classList.contains("plus")`), add 1 to the number in that line’s `.qty` (`Number(…)` it first).',
    'If it has the class `remove`, remove the whole line with `line.remove()`.',
    'At the end of `handleListClick`, call `updateTotal()`.',
    { text: 'Connect **one** listener, on the list itself:', code: 'orderList.addEventListener("click", handleListClick);' }
  ],
  practise: ['event delegation', 'bubbling', 'event.target', 'element.remove()'],
  starter: {
    html: PAGE('Order List', `    <h2>The Order List</h2>
    <div class="row">
      <input id="drinkInput" placeholder="Drink name">
      <button id="addButton">Add drink</button>
    </div>
    <ul id="orderList">
      <li class="order"><span class="drink">Summit Latte</span> × <span class="qty">1</span> <button class="plus">+1</button> <button class="remove">Remove</button></li>
      <li class="order"><span class="drink">Trailhead Drip</span> × <span class="qty">2</span> <button class="plus">+1</button> <button class="remove">Remove</button></li>
    </ul>
    <p class="note">Drinks to make: <strong id="total">3</strong></p>`),
    css: BASE_CSS + `
#orderList {
  list-style: none;
  padding: 0;
}

.order {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding: 8px 12px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 8px;
}

.drink {
  flex: 1;
  font-weight: bold;
}

.order button {
  padding: 4px 10px;
  font-size: 14px;
}

.order .remove {
  background-color: #5f5f5f;
}
`,
    js: `// Activity 7: The Order List

// ---- given ----
const orderList = document.getElementById("orderList");
const drinkInput = document.getElementById("drinkInput");

// Makes a new line, with its own +1 and Remove buttons, at the end of the list
function addDrink() {
  if (drinkInput.value.trim() === "") {
    return;
  }
  const line = document.createElement("li");
  line.classList.add("order");
  line.innerHTML = \`<span class="drink"></span> × <span class="qty">1</span> <button class="plus">+1</button> <button class="remove">Remove</button>\`;
  line.querySelector(".drink").textContent = drinkInput.value.trim();
  orderList.appendChild(line);
  drinkInput.value = "";
  updateTotal();
}

// Adds up every .qty on the list
function updateTotal() {
  let total = 0;
  for (const qty of document.querySelectorAll(".qty")) {
    total = total + Number(qty.textContent);
  }
  document.getElementById("total").textContent = total;
}

document.getElementById("addButton").addEventListener("click", addDrink);

// 1-4. handleListClick(event): +1 adds one to that line's .qty; Remove removes that line; then updateTotal()


// 5. ONE listener, on the list

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 7: The Order List

// ---- given ----
const orderList = document.getElementById("orderList");
const drinkInput = document.getElementById("drinkInput");

// Makes a new line, with its own +1 and Remove buttons, at the end of the list
function addDrink() {
  if (drinkInput.value.trim() === "") {
    return;
  }
  const line = document.createElement("li");
  line.classList.add("order");
  line.innerHTML = \`<span class="drink"></span> × <span class="qty">1</span> <button class="plus">+1</button> <button class="remove">Remove</button>\`;
  line.querySelector(".drink").textContent = drinkInput.value.trim();
  orderList.appendChild(line);
  drinkInput.value = "";
  updateTotal();
}

// Adds up every .qty on the list
function updateTotal() {
  let total = 0;
  for (const qty of document.querySelectorAll(".qty")) {
    total = total + Number(qty.textContent);
  }
  document.getElementById("total").textContent = total;
}

document.getElementById("addButton").addEventListener("click", addDrink);

// 1-4. handleListClick(event): +1 adds one to that line's .qty; Remove removes that line; then updateTotal()
function handleListClick(event) {
  const line = event.target.closest(".order");
  if (event.target.classList.contains("plus")) {
    const qty = line.querySelector(".qty");
    qty.textContent = Number(qty.textContent) + 1;
  }
  if (event.target.classList.contains("remove")) {
    line.remove();
  }
  updateTotal();
}

// 5. ONE listener, on the list
orderList.addEventListener("click", handleListClick);
`
  },
  checks: [
    { text: 'The script runs with no errors and has `handleListClick`', pts: 1,
      test: c => c.ok(!c.errors.length && c.fn('handleListClick'), c.errors.length ? noErr(c) : 'handleListClick ' + (c.fn('handleListClick') ? 'found' : 'missing')),
      explain: 'One function handles every click inside the list.',
      fix: 'function handleListClick(event) {\n  const line = event.target.closest(".order");\n  …\n}' },
    { text: '**+1** on Summit Latte makes its quantity **2**, and the total goes up', pts: 2,
      test: c => { const line = () => c.qa('.order').find(l => nameOf(l, '.drink') === 'Summit Latte'); const l = line(); if (!l) return c.ok(false, 'no Summit Latte line');
        const q0 = Number(l.querySelector('.qty').textContent), t0 = Number(c.text('#total')); l.querySelector('.plus').click();
        const q1 = Number(l.querySelector('.qty').textContent);
        return c.ok(q1 === q0 + 1 && Number(c.text('#total')) === t0 + 1, 'quantity ' + q0 + ' → ' + q1 + ', total ' + t0 + ' → ' + c.text('#total')); },
      explain: 'The click on the button **bubbles up** to the list. `event.target` is still the button, and `closest(".order")` finds its line. `Number()` stops `"1" + 1` from becoming `"11"`.',
      fix: 'if (event.target.classList.contains("plus")) {\n  const qty = line.querySelector(".qty");\n  qty.textContent = Number(qty.textContent) + 1;\n}' },
    { text: '**Remove** on Trailhead Drip removes **only** that line', pts: 2,
      test: c => { const l = c.qa('.order').find(x => nameOf(x, '.drink') === 'Trailhead Drip'); if (!l) return c.ok(false, 'no Trailhead Drip line');
        const n0 = c.qa('.order').length; l.querySelector('.remove').click(); const left = namesIn(c, '.order', '.drink');
        return c.ok(left.length === n0 - 1 && !left.includes('Trailhead Drip'), 'lines left: ' + list(left)); },
      explain: '`element.remove()` takes an element out of the tree. Remove the **line** (`closest(".order")`), not just the button.',
      fix: 'if (event.target.classList.contains("remove")) {\n  line.remove();\n}' },
    { text: 'A drink added **after** the page loaded also works: its +1 and Remove buttons respond', pts: 3,
      test: c => { c.type('#drinkInput', 'Campfire Mocha'); c.click('#addButton'); const l = c.qa('.order').find(x => nameOf(x, '.drink') === 'Campfire Mocha');
        if (!l) return c.ok(false, 'the given Add drink button did not add a line');
        l.querySelector('.plus').click(); const q = l.querySelector('.qty').textContent; l.querySelector('.remove').click(); const gone = !c.qa('.order').includes(l);
        return c.ok(q === '2' && gone, 'new line: after +1 the quantity is ' + q2(q) + (gone ? ', and Remove took it away' : ', and Remove did nothing')); },
      explain: 'This is why we delegate: a listener added to each button when the page loaded never reaches buttons made later. The list’s listener hears clicks from **every** line, old or new.',
      fix: 'orderList.addEventListener("click", handleListClick);' },
    { text: 'Clicking a drink’s **name** changes nothing and causes no error', pts: 1,
      test: c => { if (!c.fn('handleListClick')) return c.ok(false, 'no function named handleListClick'); const n0 = c.qa('.order').length, t0 = c.text('#total'), e0 = c.errors.length;
        const d = c.q('.order .drink'); if (d) d.click(); return c.ok(d && c.qa('.order').length === n0 && c.text('#total') === t0 && c.errors.length === e0, 'after clicking a name: ' + c.qa('.order').length + ' lines, total ' + c.text('#total') + (c.errors.length > e0 ? ', error: ' + c.errors[c.errors.length - 1] : '')); },
      explain: 'Every click inside the list reaches `handleListClick`, so check `event.target`’s class before acting. A click on the name matches neither `if`.',
      fix: 'if (event.target.classList.contains("plus")) { … }\nif (event.target.classList.contains("remove")) { … }' }
  ],
  quiz: [
    { q: 'What does it mean that a click **bubbles up**?',
      options: ['The page scrolls to the top', 'The event fires on the clicked element, then on its parent, grandparent, and so on up to `document`', 'The click is repeated until a listener is found', 'Only the outermost element receives the click'],
      answer: 1, explain: 'That is why a listener on the list hears clicks on the buttons inside it.' },
    { q: 'Buttons each got a listener in a loop when the page loaded. Why do new buttons added later do nothing?',
      options: ['New buttons are disabled by default', 'The loop runs again automatically, but too late', 'A listener belongs to the element it was added to; the new buttons never got one', 'Buttons made with `createElement` cannot have listeners'],
      answer: 2, explain: 'The loop ran once, on the elements that existed then. Delegation puts the listener on a parent that is never replaced.' }
  ]
},

/* ================================================================ 8. filter + favourites in data */
{
  id: 8, module: 'Stage 5–6', topic: 'Filtering and favourites', edit: 'js', art: 'img/beans.png',
  title: 'Filter the Beans',
  story: 'The bean shelf lists seven coffees. Customers want to see only one roast at a time, and to heart the ones they like. Because the list is **rebuilt** every time the filter changes, a heart must be remembered in the **data** (`bean.favourite`), not only as a class on the page.',
  steps: [
    'Given: the `beans` array, `let currentRoast = "all";`, `makeItem(bean)` (one `<li>` with a `data-index` and a heart button), and `updateFavCount()`.',
    { text: 'Write `function visibleBeans()` that returns a new array with the beans of the current roast (or all of them):', code: 'const visible = [];\nfor (const bean of beans) {\n  if (currentRoast === "all" || bean.roast === currentRoast) {\n    visible.push(bean);\n  }\n}\nreturn visible;' },
    'Write `function showBeans()`: empty `#beanList`, append `makeItem(bean)` for each **visible** bean, and write `Showing 7 beans` (the visible count) into `#showing`.',
    'Write `function chooseRoast(event)`: remove `active` from every `.roast-btn`, add it to the clicked one, set `currentRoast` to the button’s `data-roast`, and call `showBeans()`.',
    'Write `function toggleFavourite(event)`: if the click was on a `.heart`, find its `<li>` with `closest(".bean")`, flip `favourite` on `beans[li.dataset.index]`, toggle the class `fav` on the `<li>`, and call `updateFavCount()`.',
    'Connect: each `.roast-btn` to `chooseRoast`, **one** listener on `#beanList` for `toggleFavourite`, then call `showBeans();`.'
  ],
  practise: ['filter with push', 'state variable', 'only one active', 'delegation', 'data as the source of truth'],
  starter: {
    html: PAGE('Bean Shelf', `    <h2>The Bean Shelf</h2>
    <nav class="filters">
      <button class="roast-btn active" data-roast="all">All</button>
      <button class="roast-btn" data-roast="light">Light</button>
      <button class="roast-btn" data-roast="medium">Medium</button>
      <button class="roast-btn" data-roast="dark">Dark</button>
    </nav>
    <p class="note"><span id="showing">Showing 0 beans</span> · Favourites: <strong id="favCount">0</strong></p>
    <ul id="beanList"></ul>`),
    css: BASE_CSS + `
.filters {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.roast-btn {
  color: #3b261a;
  background-color: #f4f1ec;
  border: 2px solid #c9b8a6;
}

.roast-btn.active {
  color: #ffffff;
  background-color: #3b261a;
  border-color: #3b261a;
}

#beanList {
  list-style: none;
  padding: 0;
}

.bean {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  padding: 8px 12px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 8px;
}

.bean .name {
  flex: 1;
  font-weight: bold;
}

.bean .roast {
  font-size: 13px;
  color: #6b5a4e;
}

.heart {
  padding: 2px 10px;
  color: #c9b8a6;
  background-color: transparent;
  border: 2px solid #e3d8cb;
}

/* JavaScript adds the class "fav" */
.bean.fav .heart {
  color: #ffffff;
  background-color: #c0392b;
  border-color: #c0392b;
}
`,
    js: `// Activity 8: Filter the Beans

// ---- given: the data ----
const beans = [
  { name: "Kenya AA", roast: "light", favourite: false },
  { name: "Ethiopia Yirgacheffe", roast: "light", favourite: false },
  { name: "Colombia Huila", roast: "medium", favourite: false },
  { name: "Guatemala Antigua", roast: "medium", favourite: false },
  { name: "Brazil Santos", roast: "medium", favourite: false },
  { name: "Sumatra Mandheling", roast: "dark", favourite: false },
  { name: "French Roast Blend", roast: "dark", favourite: false }
];

// ---- given: what the page is showing right now ----
let currentRoast = "all";

const beanList = document.getElementById("beanList");
const roastButtons = document.querySelectorAll(".roast-btn");

// ---- given: one <li> for one bean ----
function makeItem(bean) {
  const item = document.createElement("li");
  item.classList.add("bean");
  item.dataset.index = beans.indexOf(bean);
  item.innerHTML = \`<span class="name">\${bean.name}</span> <span class="roast">\${bean.roast}</span> <button class="heart" aria-label="Favourite">♥</button>\`;
  if (bean.favourite) {
    item.classList.add("fav");
  }
  return item;
}

// ---- given: count the favourites in the DATA ----
function updateFavCount() {
  let count = 0;
  for (const bean of beans) {
    if (bean.favourite) {
      count = count + 1;
    }
  }
  document.getElementById("favCount").textContent = count;
}

// 1. visibleBeans(): the beans of currentRoast (or all of them)


// 2. showBeans(): rebuild the list from visibleBeans(), write "Showing N beans"


// 3. chooseRoast(event): only one active button, set currentRoast, showBeans()


// 4. toggleFavourite(event): a click on a .heart flips bean.favourite and the class "fav"


// 5. connect the events, then show the beans

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 8: Filter the Beans

// ---- given: the data ----
const beans = [
  { name: "Kenya AA", roast: "light", favourite: false },
  { name: "Ethiopia Yirgacheffe", roast: "light", favourite: false },
  { name: "Colombia Huila", roast: "medium", favourite: false },
  { name: "Guatemala Antigua", roast: "medium", favourite: false },
  { name: "Brazil Santos", roast: "medium", favourite: false },
  { name: "Sumatra Mandheling", roast: "dark", favourite: false },
  { name: "French Roast Blend", roast: "dark", favourite: false }
];

// ---- given: what the page is showing right now ----
let currentRoast = "all";

const beanList = document.getElementById("beanList");
const roastButtons = document.querySelectorAll(".roast-btn");

// ---- given: one <li> for one bean ----
function makeItem(bean) {
  const item = document.createElement("li");
  item.classList.add("bean");
  item.dataset.index = beans.indexOf(bean);
  item.innerHTML = \`<span class="name">\${bean.name}</span> <span class="roast">\${bean.roast}</span> <button class="heart" aria-label="Favourite">♥</button>\`;
  if (bean.favourite) {
    item.classList.add("fav");
  }
  return item;
}

// ---- given: count the favourites in the DATA ----
function updateFavCount() {
  let count = 0;
  for (const bean of beans) {
    if (bean.favourite) {
      count = count + 1;
    }
  }
  document.getElementById("favCount").textContent = count;
}

// 1. visibleBeans(): the beans of currentRoast (or all of them)
function visibleBeans() {
  const visible = [];
  for (const bean of beans) {
    if (currentRoast === "all" || bean.roast === currentRoast) {
      visible.push(bean);
    }
  }
  return visible;
}

// 2. showBeans(): rebuild the list from visibleBeans(), write "Showing N beans"
function showBeans() {
  const visible = visibleBeans();
  beanList.innerHTML = "";
  for (const bean of visible) {
    beanList.appendChild(makeItem(bean));
  }
  document.getElementById("showing").textContent = \`Showing \${visible.length} beans\`;
}

// 3. chooseRoast(event): only one active button, set currentRoast, showBeans()
function chooseRoast(event) {
  const clicked = event.target;
  for (const button of roastButtons) {
    button.classList.remove("active");
  }
  clicked.classList.add("active");
  currentRoast = clicked.dataset.roast;
  showBeans();
}

// 4. toggleFavourite(event): a click on a .heart flips bean.favourite and the class "fav"
function toggleFavourite(event) {
  if (event.target.classList.contains("heart")) {
    const item = event.target.closest(".bean");
    const bean = beans[item.dataset.index];
    bean.favourite = !bean.favourite;
    item.classList.toggle("fav");
    updateFavCount();
  }
}

// 5. connect the events, then show the beans
for (const button of roastButtons) {
  button.addEventListener("click", chooseRoast);
}
beanList.addEventListener("click", toggleFavourite);
showBeans();
`
  },
  checks: [
    { text: 'The script runs with no errors and has `visibleBeans`, `showBeans`, `chooseRoast`, and `toggleFavourite`', pts: 1,
      test: c => { const f = ['visibleBeans', 'showBeans', 'chooseRoast', 'toggleFavourite']; return c.ok(!c.errors.length && f.every(n => c.fn(n)), c.errors.length ? noErr(c) : f.map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')); },
      explain: 'Four small functions, each with one job.',
      fix: 'function visibleBeans() { … }\nfunction showBeans() { … }\nfunction chooseRoast(event) { … }\nfunction toggleFavourite(event) { … }' },
    { text: 'When the page loads, the list shows all **7** beans and **Showing 7 beans**', pts: 1,
      test: c => c.ok(c.qa('#beanList .bean').length === 7 && same(c.text('#showing'), 'Showing 7 beans'), c.qa('#beanList .bean').length + ' bean(s); #showing says ' + q2(c.text('#showing'))),
      explain: 'Call `showBeans()` at the end of the file so the list is built from the data when the page loads.',
      fix: 'showBeans();' },
    { text: 'Clicking **Dark** shows only the 2 dark beans and **Showing 2 beans**', pts: 2,
      test: c => { c.click('.roast-btn[data-roast="dark"]'); const n = namesIn(c, '#beanList .bean', '.name');
        return c.ok(n.join() === 'Sumatra Mandheling,French Roast Blend' && same(c.text('#showing'), 'Showing 2 beans'), 'after Dark: ' + list(n) + '; #showing says ' + q2(c.text('#showing'))); },
      explain: '`visibleBeans()` pushes only the beans whose `roast` matches `currentRoast`, and `showBeans()` builds the list from that smaller array.',
      fix: 'if (currentRoast === "all" || bean.roast === currentRoast) {\n  visible.push(bean);\n}' },
    { text: 'Only the clicked filter button is active, and **All** brings back all 7', pts: 2,
      test: c => { c.click('.roast-btn[data-roast="dark"]'); c.click('.roast-btn[data-roast="medium"]'); const a1 = withClass(c, '.roast-btn', 'active').map(b => b.dataset.roast), n1 = c.qa('#beanList .bean').length;
        c.click('.roast-btn[data-roast="all"]'); const a2 = withClass(c, '.roast-btn', 'active').map(b => b.dataset.roast), n2 = c.qa('#beanList .bean').length;
        return c.ok(a1.join() === 'medium' && n1 === 3 && a2.join() === 'all' && n2 === 7, 'Medium: active ' + list(a1) + ', ' + n1 + ' beans; All: active ' + list(a2) + ', ' + n2 + ' beans'); },
      explain: '“Only one active”: remove the class from every button, then add it to the clicked one. The `|| currentRoast === "all"` part lets every bean through.',
      fix: 'for (const button of roastButtons) {\n  button.classList.remove("active");\n}\nclicked.classList.add("active");\ncurrentRoast = clicked.dataset.roast;\nshowBeans();' },
    { text: 'A heart click marks the bean `fav`, sets `favourite` in the data, and counts **1**', pts: 2,
      test: c => { c.click('.roast-btn[data-roast="all"]'); for (const b of arr(c, 'beans')) b.favourite = false; c.call('updateFavCount'); c.call('showBeans');
        const li = c.qa('#beanList .bean').find(x => nameOf(x, '.name') === 'Colombia Huila'); if (!li) return c.ok(false, 'no Colombia Huila item');
        li.querySelector('.heart').click(); const d = arr(c, 'beans')[2] || {};
        return c.ok(has(li, 'fav') && d.favourite === true && c.text('#favCount') === '1', 'fav class: ' + has(li, 'fav') + '; beans[2].favourite: ' + d.favourite + '; #favCount: ' + q2(c.text('#favCount'))); },
      explain: 'The `<li>`’s `data-index` says which object in `beans` it was made from. Flip `favourite` there, then show the change with the class.',
      fix: 'const item = event.target.closest(".bean");\nconst bean = beans[item.dataset.index];\nbean.favourite = !bean.favourite;\nitem.classList.toggle("fav");\nupdateFavCount();' },
    { text: 'A favourite is still hearted after switching to **Light** and back to **All**', pts: 2,
      test: c => { c.click('.roast-btn[data-roast="all"]'); for (const b of arr(c, 'beans')) b.favourite = false; c.call('showBeans');
        const li = c.qa('#beanList .bean').find(x => nameOf(x, '.name') === 'Sumatra Mandheling'); if (!li) return c.ok(false, 'no Sumatra Mandheling item'); li.querySelector('.heart').click();
        c.click('.roast-btn[data-roast="light"]'); c.click('.roast-btn[data-roast="all"]'); const f = withClass(c, '#beanList .bean', 'fav').map(x => nameOf(x, '.name'));
        return c.ok(f.join() === 'Sumatra Mandheling', 'hearted after Light, then All: ' + list(f)); },
      explain: 'The list is rebuilt on every filter change, so a class alone is lost. `makeItem` adds `fav` again when `bean.favourite` is true: the **data** remembers.',
      fix: 'bean.favourite = !bean.favourite;' },
    { text: 'Hearts work after the list was rebuilt (one listener on `#beanList`), and clicking a name does nothing', pts: 1,
      test: c => { c.click('.roast-btn[data-roast="light"]'); for (const b of arr(c, 'beans')) b.favourite = false; c.call('updateFavCount'); c.call('showBeans');
        const li = c.q('#beanList .bean'); if (!li) return c.ok(false, 'the list is empty'); li.querySelector('.name').click(); const e0 = c.errors.length, before = has(li, 'fav');
        li.querySelector('.heart').click(); return c.ok(!before && has(li, 'fav') && c.errors.length === e0, 'name click → fav ' + before + '; heart click → fav ' + has(li, 'fav') + (c.errors.length > e0 ? '; error: ' + c.errors[c.errors.length - 1] : '')); },
      explain: 'Hearts made by a rebuild never get listeners of their own. The list itself is never replaced, so its one listener hears every heart. Check `event.target`’s class first.',
      fix: 'beanList.addEventListener("click", toggleFavourite);' },
    { text: 'The data decides: with an eighth (dark) bean, **Dark** shows 3 beans', pts: 1,
      test: async c => { const js = c.src.js.replace('const beans = [', 'const beans = [\n  { name: "Night Owl", roast: "dark", favourite: false },');
        const r = await c.rerun({ js }); const n0 = r.qa('#beanList .bean').length; r.click('.roast-btn[data-roast="dark"]');
        return r.ok(n0 === 8 && r.qa('#beanList .bean').length === 3 && same(r.text('#showing'), 'Showing 3 beans'), 'with 8 beans: ' + n0 + ' on load, ' + r.qa('#beanList .bean').length + ' after Dark, #showing ' + q2(r.text('#showing'))); },
      explain: 'Count with `visible.length` and filter the array: nothing about the number of beans is typed into the code.',
      fix: 'document.getElementById("showing").textContent = `Showing ${visible.length} beans`;' }
  ],
  quiz: [
    { q: 'Why store a favourite in `bean.favourite` and not only as the class `fav`?',
      options: ['The list is rebuilt from the data on every filter, so a class alone would be lost', 'Classes cannot be added to `<li>` elements', '`classList.toggle` only works once', 'The data is faster to style with CSS'],
      answer: 0, explain: 'Rebuilding throws the old `<li>` elements away. `makeItem` reads `bean.favourite` and puts the class back.' },
    { q: 'With `currentRoast = "all"`, why does `currentRoast === "all" || bean.roast === currentRoast` let every bean through?',
      options: ['`||` checks only the second part', 'Every bean’s roast is "all"', '`push` ignores the condition', 'The first part is `true`, and `||` is true when either part is true'],
      answer: 3, explain: 'With “All”, the first part is true for every bean, so the roast does not matter.' }
  ]
},

/* ================================================================ 9. pagination */
{
  id: 9, module: 'Stage 7', topic: 'Pagination', edit: 'js', art: 'img/cupping.png',
  title: 'Page Through Reviews',
  story: 'Customers have left ten reviews: too many for one screen. Show **three per page** with **Prev** and **Next** buttons and a “Page 1 of 4” label. The buttons are disabled when there is no page to go to.',
  steps: [
    'Given: the `reviews` array, `makeReview(review)`, `const perPage = 3;` and `let page = 1;`.',
    { text: 'In `function showPage()`, work out the number of pages and the reviews for this page:', code: 'const totalPages = Math.ceil(reviews.length / perPage);\nconst start = (page - 1) * perPage;\nconst pageReviews = reviews.slice(start, start + perPage);' },
    'Still in `showPage()`: empty `#reviews`, append `makeReview(review)` for each review of the page, and write `Page 1 of 4` into `#pageInfo`.',
    'Last in `showPage()`: `prevButton.disabled = page === 1;` and `nextButton.disabled = page === totalPages;`.',
    'Write `nextPage()` (add 1 to `page`, then `showPage()`) and `prevPage()` (subtract 1, then `showPage()`).',
    'Connect `#prevButton` and `#nextButton`, then call `showPage();`.'
  ],
  practise: ['slice', 'Math.ceil', 'disabled', 'state variable'],
  starter: {
    html: PAGE('Reviews', `    <h2>What Customers Say</h2>
    <section id="reviews"></section>
    <div class="pager">
      <button id="prevButton">‹ Prev</button>
      <span id="pageInfo">Page ? of ?</span>
      <button id="nextButton">Next ›</button>
    </div>`),
    css: BASE_CSS + `
.review {
  margin-bottom: 10px;
  padding: 10px 16px;
  background-color: #ffffff;
  border: 2px solid #e3d8cb;
  border-radius: 10px;
}

.review h3 {
  margin: 0 0 4px;
  font-size: 16px;
  color: #3b261a;
}

.review .stars {
  color: #c9935f;
}

.review p {
  margin: 0;
  color: #6b5a4e;
}

.pager {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.pager button:disabled {
  opacity: 0.4;
  cursor: default;
}
`,
    js: `// Activity 9: Page Through Reviews

// ---- given: the data ----
const reviews = [
  { name: "Amira", stars: 5, text: "Best latte on the North Shore." },
  { name: "Ben", stars: 4, text: "Great drip coffee and friendly staff." },
  { name: "Chloe", stars: 5, text: "The maple scone is worth the hike." },
  { name: "Dev", stars: 3, text: "Busy at noon, but the cold brew is good." },
  { name: "Elena", stars: 5, text: "I buy my beans here every week." },
  { name: "Farid", stars: 4, text: "Lovely patio with a view of the trail." },
  { name: "Grace", stars: 5, text: "The chai is just the right spice." },
  { name: "Hiro", stars: 4, text: "Quick service before work." },
  { name: "Isla", stars: 5, text: "Kind baristas who remember my order." },
  { name: "Jonah", stars: 4, text: "Good espresso, small but cosy room." }
];

// ---- given: which page, and how many per page ----
const perPage = 3;
let page = 1;

const reviewsSection = document.getElementById("reviews");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

// ---- given: one review card ----
function makeReview(review) {
  const card = document.createElement("article");
  card.classList.add("review");
  card.innerHTML = \`<h3>\${review.name} <span class="stars">\${"★".repeat(review.stars)}</span></h3><p>\${review.text}</p>\`;
  return card;
}

// 1-3. showPage(): this page's reviews, "Page N of M", and the disabled buttons


// 4. nextPage() and prevPage()


// 5. connect the buttons, then show the first page

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 9: Page Through Reviews

// ---- given: the data ----
const reviews = [
  { name: "Amira", stars: 5, text: "Best latte on the North Shore." },
  { name: "Ben", stars: 4, text: "Great drip coffee and friendly staff." },
  { name: "Chloe", stars: 5, text: "The maple scone is worth the hike." },
  { name: "Dev", stars: 3, text: "Busy at noon, but the cold brew is good." },
  { name: "Elena", stars: 5, text: "I buy my beans here every week." },
  { name: "Farid", stars: 4, text: "Lovely patio with a view of the trail." },
  { name: "Grace", stars: 5, text: "The chai is just the right spice." },
  { name: "Hiro", stars: 4, text: "Quick service before work." },
  { name: "Isla", stars: 5, text: "Kind baristas who remember my order." },
  { name: "Jonah", stars: 4, text: "Good espresso, small but cosy room." }
];

// ---- given: which page, and how many per page ----
const perPage = 3;
let page = 1;

const reviewsSection = document.getElementById("reviews");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

// ---- given: one review card ----
function makeReview(review) {
  const card = document.createElement("article");
  card.classList.add("review");
  card.innerHTML = \`<h3>\${review.name} <span class="stars">\${"★".repeat(review.stars)}</span></h3><p>\${review.text}</p>\`;
  return card;
}

// 1-3. showPage(): this page's reviews, "Page N of M", and the disabled buttons
function showPage() {
  const totalPages = Math.ceil(reviews.length / perPage);
  const start = (page - 1) * perPage;
  const pageReviews = reviews.slice(start, start + perPage);

  reviewsSection.innerHTML = "";
  for (const review of pageReviews) {
    reviewsSection.appendChild(makeReview(review));
  }

  document.getElementById("pageInfo").textContent = \`Page \${page} of \${totalPages}\`;
  prevButton.disabled = page === 1;
  nextButton.disabled = page === totalPages;
}

// 4. nextPage() and prevPage()
function nextPage() {
  page = page + 1;
  showPage();
}

function prevPage() {
  page = page - 1;
  showPage();
}

// 5. connect the buttons, then show the first page
prevButton.addEventListener("click", prevPage);
nextButton.addEventListener("click", nextPage);
showPage();
`
  },
  checks: [
    { text: 'The script runs with no errors and has `showPage`, `nextPage`, and `prevPage`', pts: 1,
      test: c => { const f = ['showPage', 'nextPage', 'prevPage']; return c.ok(!c.errors.length && f.every(n => c.fn(n)), c.errors.length ? noErr(c) : f.map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')); },
      explain: 'One function draws the page; two small ones change `page` and redraw.',
      fix: 'function showPage() { … }\nfunction nextPage() { … }\nfunction prevPage() { … }' },
    { text: 'Page 1 shows Amira, Ben, Chloe and **Page 1 of 4**; Prev is disabled, Next is not', pts: 2,
      test: c => { const n = namesIn(c, '#reviews .review', 'h3'); const p = c.q('#prevButton'), x = c.q('#nextButton');
        return c.ok(n.join() === 'Amira,Ben,Chloe' && same(c.text('#pageInfo'), 'Page 1 of 4') && p.disabled && !x.disabled, 'shows ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; Prev disabled: ' + p.disabled + ', Next disabled: ' + x.disabled); },
      explain: '`Math.ceil(10 / 3)` is 4: three full pages and one more for the last review. `slice(0, 3)` gives items 0, 1, 2.',
      fix: 'const totalPages = Math.ceil(reviews.length / perPage);\nconst start = (page - 1) * perPage;\nconst pageReviews = reviews.slice(start, start + perPage);' },
    { text: '**Next** shows Dev, Elena, Farid and **Page 2 of 4**, with both buttons enabled', pts: 2,
      test: c => { for (let i = 0; i < 6; i++) c.click('#prevButton'); c.click('#nextButton'); const n = namesIn(c, '#reviews .review', 'h3');
        return c.ok(n.join() === 'Dev,Elena,Farid' && same(c.text('#pageInfo'), 'Page 2 of 4') && !c.q('#prevButton').disabled && !c.q('#nextButton').disabled, 'after Next: ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; Prev disabled: ' + c.q('#prevButton').disabled); },
      explain: 'On page 2, `start` is `(2 - 1) * 3 = 3`, and `slice(3, 6)` gives items 3, 4, 5. The **end** of `slice` is `start + perPage`, not `perPage`.',
      fix: 'const pageReviews = reviews.slice(start, start + perPage);' },
    { text: 'The last page shows only **Jonah**, says **Page 4 of 4**, and Next is disabled', pts: 2,
      test: c => { for (let i = 0; i < 6; i++) c.click('#prevButton'); for (let i = 0; i < 3; i++) c.click('#nextButton'); const n = namesIn(c, '#reviews .review', 'h3');
        return c.ok(n.join() === 'Jonah' && same(c.text('#pageInfo'), 'Page 4 of 4') && c.q('#nextButton').disabled, 'after Next ×3: ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; Next disabled: ' + c.q('#nextButton').disabled); },
      explain: '`slice` stops at the end of the array, so the last page can be short. `Math.floor(10 / 3)` would give 3 pages and hide Jonah.',
      fix: 'nextButton.disabled = page === totalPages;' },
    { text: '**Prev** from page 2 goes back to page 1', pts: 1,
      test: c => { for (let i = 0; i < 6; i++) c.click('#prevButton'); c.click('#nextButton'); c.click('#prevButton'); const n = namesIn(c, '#reviews .review', 'h3');
        return c.ok(n.join() === 'Amira,Ben,Chloe' && same(c.text('#pageInfo'), 'Page 1 of 4') && c.q('#prevButton').disabled, 'after Next, Prev: ' + list(n) + '; ' + q2(c.text('#pageInfo'))); },
      explain: '`prevPage()` subtracts 1 from `page` and calls `showPage()` again.',
      fix: 'function prevPage() {\n  page = page - 1;\n  showPage();\n}' },
    { text: 'Nothing is hard-coded: with `perPage = 4`, the page says **Page 1 of 3** and shows 4 reviews', pts: 2,
      test: async c => { const js = c.src.js.replace(/const\s+perPage\s*=\s*3\s*;/, 'const perPage = 4;'); const r = await c.rerun({ js });
        const n1 = r.qa('#reviews .review').length, t1 = r.text('#pageInfo'); r.click('#nextButton'); r.click('#nextButton'); const n3 = r.qa('#reviews .review').length;
        return r.ok(n1 === 4 && same(t1, 'Page 1 of 3') && n3 === 2 && r.q('#nextButton').disabled, 'with 4 per page: ' + n1 + ' reviews, ' + q2(t1) + '; page 3 has ' + n3); },
      explain: 'Use `perPage` and `reviews.length` everywhere, and the pager still works when either changes.',
      fix: 'const totalPages = Math.ceil(reviews.length / perPage);' }
  ],
  quiz: [
    { q: 'For `const list = ["a", "b", "c", "d", "e"];`, what is `list.slice(3, 6)`?',
      options: ['`["d", "e", undefined]`', '`["c", "d", "e"]`', '`["d", "e"]`', 'An error, because 6 is past the end'],
      answer: 2, explain: '`slice` starts at index 3 and stops before 6 or at the end of the array, whichever comes first.' },
    { q: 'What does `nextButton.disabled = page === totalPages;` do on the last page?',
      options: ['Disables Next, because the comparison is `true`', 'Sets `page` to `totalPages`', 'Hides the Next button', 'Nothing until the button is clicked'],
      answer: 0, explain: '`page === totalPages` is a boolean. On the last page it is `true`, so the button is disabled; on other pages it is `false`.' }
  ]
},

/* ================================================================ 10. capstone */
{
  id: 10, module: 'Stages 3–7', topic: 'Putting it together', edit: 'js', art: 'img/bags.png',
  title: 'Trailhead Gift Shop',
  story: 'The online gift shop puts it all together: a **filter** (All, Mugs, Bags, Shirts), **three products per page** with Prev and Next, and **hearts** remembered in the data. Choosing a filter always goes back to page 1.',
  steps: [
    'Given: `products`, `let currentType = "all";`, `let page = 1;`, `const perPage = 3;`, and `makeProduct(product)`.',
    'Write `visibleProducts()` (the products of `currentType`, or all of them) and `updateFavCount()` (count `favourite` in the data, write it into `#favCount`).',
    'Write `showShop()`: from the visible products, work out `totalPages`, `start`, and this page’s products (`slice`); rebuild `#shop`; write `Page 1 of 3` into `#pageInfo`; set `disabled` on Prev and Next.',
    'Write `chooseType(event)`: only one active `.type-btn`, set `currentType` from `data-type`, set `page` back to **1**, then `showShop()`.',
    'Write `nextPage()` and `prevPage()`, and `handleShopClick(event)` for the hearts (flip `favourite` on `products[card.dataset.index]`, toggle `fav`, `updateFavCount()`).',
    'Connect the type buttons, Prev, Next, and **one** listener on `#shop`; then call `showShop();`.'
  ],
  practise: ['filter', 'pagination', 'delegation', 'only one active', 'data as the source of truth'],
  starter: {
    html: PAGE('Gift Shop', `    <h2>Trailhead Gift Shop</h2>
    <nav class="filters">
      <button class="type-btn active" data-type="all">All</button>
      <button class="type-btn" data-type="mug">Mugs</button>
      <button class="type-btn" data-type="bag">Bags</button>
      <button class="type-btn" data-type="shirt">Shirts</button>
    </nav>
    <p class="note">Favourites: <strong id="favCount">0</strong></p>
    <section id="shop"></section>
    <div class="pager">
      <button id="prevButton">‹ Prev</button>
      <span id="pageInfo">Page ? of ?</span>
      <button id="nextButton">Next ›</button>
    </div>`),
    css: BASE_CSS + CARD_CSS + `
.filters {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.type-btn {
  color: #3b261a;
  background-color: #f4f1ec;
  border: 2px solid #c9b8a6;
}

.type-btn.active {
  color: #ffffff;
  background-color: #3b261a;
  border-color: #3b261a;
}

#shop {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}

#shop .card {
  margin: 0;
}

.heart {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  color: #c9b8a6;
  background-color: transparent;
  border: 2px solid #e3d8cb;
}

.card.fav .heart {
  color: #ffffff;
  background-color: #c0392b;
  border-color: #c0392b;
}

.pager {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.pager button:disabled {
  opacity: 0.4;
  cursor: default;
}
`,
    js: `// Activity 10: Trailhead Gift Shop

// ---- given: the data ----
const products = [
  { name: "Trail Mug", type: "mug", price: 18, favourite: false },
  { name: "House Blend 1 lb", type: "bag", price: 21, favourite: false },
  { name: "Logo Tee", type: "shirt", price: 28, favourite: false },
  { name: "Summit Mug", type: "mug", price: 22, favourite: false },
  { name: "Dark Ridge 1 lb", type: "bag", price: 23, favourite: false },
  { name: "Enamel Camp Mug", type: "mug", price: 16, favourite: false },
  { name: "Trail Hoodie", type: "shirt", price: 55, favourite: false },
  { name: "Decaf 1 lb", type: "bag", price: 20, favourite: false }
];

// ---- given: what the page is showing right now ----
let currentType = "all";
let page = 1;
const perPage = 3;

const shop = document.getElementById("shop");
const typeButtons = document.querySelectorAll(".type-btn");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

// ---- given: one product card ----
function makeProduct(product) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.index = products.indexOf(product);
  card.innerHTML = \`<h3>\${product.name}</h3><p>\${product.type} · $\${product.price}</p><button class="heart" aria-label="Favourite">♥</button>\`;
  if (product.favourite) {
    card.classList.add("fav");
  }
  return card;
}

// 1. visibleProducts() and updateFavCount()


// 2. showShop(): one page of the visible products, "Page N of M", disabled buttons


// 3. chooseType(event): only one active, set currentType, back to page 1, showShop()


// 4. nextPage(), prevPage(), and handleShopClick(event) for the hearts


// 5. connect everything, then show the shop

`
  },
  solution: {
    html: null, css: null,
    js: `// Activity 10: Trailhead Gift Shop

// ---- given: the data ----
const products = [
  { name: "Trail Mug", type: "mug", price: 18, favourite: false },
  { name: "House Blend 1 lb", type: "bag", price: 21, favourite: false },
  { name: "Logo Tee", type: "shirt", price: 28, favourite: false },
  { name: "Summit Mug", type: "mug", price: 22, favourite: false },
  { name: "Dark Ridge 1 lb", type: "bag", price: 23, favourite: false },
  { name: "Enamel Camp Mug", type: "mug", price: 16, favourite: false },
  { name: "Trail Hoodie", type: "shirt", price: 55, favourite: false },
  { name: "Decaf 1 lb", type: "bag", price: 20, favourite: false }
];

// ---- given: what the page is showing right now ----
let currentType = "all";
let page = 1;
const perPage = 3;

const shop = document.getElementById("shop");
const typeButtons = document.querySelectorAll(".type-btn");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

// ---- given: one product card ----
function makeProduct(product) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.index = products.indexOf(product);
  card.innerHTML = \`<h3>\${product.name}</h3><p>\${product.type} · $\${product.price}</p><button class="heart" aria-label="Favourite">♥</button>\`;
  if (product.favourite) {
    card.classList.add("fav");
  }
  return card;
}

// 1. visibleProducts() and updateFavCount()
function visibleProducts() {
  const visible = [];
  for (const product of products) {
    if (currentType === "all" || product.type === currentType) {
      visible.push(product);
    }
  }
  return visible;
}

function updateFavCount() {
  let count = 0;
  for (const product of products) {
    if (product.favourite) {
      count = count + 1;
    }
  }
  document.getElementById("favCount").textContent = count;
}

// 2. showShop(): one page of the visible products, "Page N of M", disabled buttons
function showShop() {
  const visible = visibleProducts();
  const totalPages = Math.ceil(visible.length / perPage);
  const start = (page - 1) * perPage;
  const pageProducts = visible.slice(start, start + perPage);

  shop.innerHTML = "";
  for (const product of pageProducts) {
    shop.appendChild(makeProduct(product));
  }

  document.getElementById("pageInfo").textContent = \`Page \${page} of \${totalPages}\`;
  prevButton.disabled = page === 1;
  nextButton.disabled = page === totalPages;
}

// 3. chooseType(event): only one active, set currentType, back to page 1, showShop()
function chooseType(event) {
  const clicked = event.target;
  for (const button of typeButtons) {
    button.classList.remove("active");
  }
  clicked.classList.add("active");
  currentType = clicked.dataset.type;
  page = 1;
  showShop();
}

// 4. nextPage(), prevPage(), and handleShopClick(event) for the hearts
function nextPage() {
  page = page + 1;
  showShop();
}

function prevPage() {
  page = page - 1;
  showShop();
}

function handleShopClick(event) {
  if (event.target.classList.contains("heart")) {
    const card = event.target.closest(".card");
    const product = products[card.dataset.index];
    product.favourite = !product.favourite;
    card.classList.toggle("fav");
    updateFavCount();
  }
}

// 5. connect everything, then show the shop
for (const button of typeButtons) {
  button.addEventListener("click", chooseType);
}
prevButton.addEventListener("click", prevPage);
nextButton.addEventListener("click", nextPage);
shop.addEventListener("click", handleShopClick);
showShop();
`
  },
  checks: [
    { text: 'The script runs with no errors and has `visibleProducts`, `showShop`, `chooseType`, and `handleShopClick`', pts: 1,
      test: c => { const f = ['visibleProducts', 'showShop', 'chooseType', 'handleShopClick']; return c.ok(!c.errors.length && f.every(n => c.fn(n)), c.errors.length ? noErr(c) : f.map(n => n + (c.fn(n) ? ' found' : ' missing')).join(', ')); },
      explain: 'Use the names in the steps: they are how the functions are tested.',
      fix: 'function visibleProducts() { … }\nfunction showShop() { … }\nfunction chooseType(event) { … }\nfunction handleShopClick(event) { … }' },
    { text: 'The shop opens on **Page 1 of 3** with the first 3 products; Prev is disabled', pts: 1,
      test: c => { const n = namesIn(c, '#shop .card', 'h3');
        return c.ok(n.join() === 'Trail Mug,House Blend 1 lb,Logo Tee' && same(c.text('#pageInfo'), 'Page 1 of 3') && c.q('#prevButton').disabled && !c.q('#nextButton').disabled, 'shows ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; Prev disabled: ' + c.q('#prevButton').disabled + ', Next disabled: ' + c.q('#nextButton').disabled); },
      explain: '8 products at 3 per page is `Math.ceil(8 / 3)` = 3 pages.',
      fix: 'const totalPages = Math.ceil(visible.length / perPage);' },
    { text: 'Page 3 shows the last 2 products and Next is disabled', pts: 2,
      test: c => { c.click('.type-btn[data-type="all"]'); c.click('#nextButton'); c.click('#nextButton'); const n = namesIn(c, '#shop .card', 'h3');
        return c.ok(n.join() === 'Trail Hoodie,Decaf 1 lb' && same(c.text('#pageInfo'), 'Page 3 of 3') && c.q('#nextButton').disabled, 'after Next ×2: ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; Next disabled: ' + c.q('#nextButton').disabled); },
      explain: '`slice(6, 9)` stops at the end of the 8 products.',
      fix: 'const start = (page - 1) * perPage;\nconst pageProducts = visible.slice(start, start + perPage);' },
    { text: 'From page 3, **Bags** shows the 3 bags on **Page 1 of 1**, and only Bags is active', pts: 2,
      test: c => { c.click('.type-btn[data-type="all"]'); c.click('#nextButton'); c.click('#nextButton'); c.click('.type-btn[data-type="bag"]');
        const n = namesIn(c, '#shop .card', 'h3'), a = withClass(c, '.type-btn', 'active').map(b => b.dataset.type);
        return c.ok(n.join() === 'House Blend 1 lb,Dark Ridge 1 lb,Decaf 1 lb' && same(c.text('#pageInfo'), 'Page 1 of 1') && a.join() === 'bag' && c.q('#prevButton').disabled && c.q('#nextButton').disabled, 'after page 3, then Bags: ' + list(n) + '; ' + q2(c.text('#pageInfo')) + '; active ' + list(a)); },
      explain: 'Bags has only one page. Without `page = 1` in `chooseType`, the shop would try to show page 3 of 1 and be empty.',
      fix: 'currentType = clicked.dataset.type;\npage = 1;\nshowShop();' },
    { text: 'A heart click sets `favourite` in the data, marks the card `fav`, and counts it', pts: 2,
      test: c => { for (const p of arr(c, 'products')) p.favourite = false; c.click('.type-btn[data-type="bag"]');
        const card = c.qa('#shop .card').find(k => nameOf(k, 'h3') === 'Dark Ridge 1 lb'); if (!card) return c.ok(false, 'no Dark Ridge 1 lb card after Bags'); card.querySelector('.heart').click();
        const d = arr(c, 'products')[4] || {}; return c.ok(has(card, 'fav') && d.favourite === true && c.text('#favCount') === '1', 'fav class: ' + has(card, 'fav') + '; products[4].favourite: ' + d.favourite + '; #favCount ' + q2(c.text('#favCount'))); },
      explain: 'The card’s `data-index` points at its object in `products`. Count favourites from the data, so the count is right even for products not on screen.',
      fix: 'const card = event.target.closest(".card");\nconst product = products[card.dataset.index];\nproduct.favourite = !product.favourite;\ncard.classList.toggle("fav");\nupdateFavCount();' },
    { text: 'Hearts work on page 2 (after a rebuild), and stay after changing the filter', pts: 2,
      test: c => { for (const p of arr(c, 'products')) p.favourite = false; c.click('.type-btn[data-type="all"]'); c.click('#nextButton');
        const card = c.qa('#shop .card').find(k => nameOf(k, 'h3') === 'Summit Mug'); if (!card) return c.ok(false, 'no Summit Mug on page 2'); card.querySelector('.heart').click();
        const now = has(card, 'fav'); c.click('.type-btn[data-type="mug"]'); const f = withClass(c, '#shop .card', 'fav').map(k => nameOf(k, 'h3'));
        return c.ok(now && f.join() === 'Summit Mug', 'heart on page 2: fav ' + now + '; hearted under Mugs: ' + list(f)); },
      explain: 'Page 2’s cards were made after the page loaded, so only a listener on `#shop` reaches them. `makeProduct` puts `fav` back from the data on every rebuild.',
      fix: 'shop.addEventListener("click", handleShopClick);' },
    { text: 'The data decides: with two more shirts, **All** says **Page 1 of 4** and **Shirts** has 4', pts: 2,
      test: async c => { const js = c.src.js.replace('const products = [', 'const products = [\n  { name: "Cap", type: "shirt", price: 15, favourite: false },\n  { name: "Fleece", type: "shirt", price: 60, favourite: false },');
        const r = await c.rerun({ js }); const t = r.text('#pageInfo'); r.click('.type-btn[data-type="shirt"]'); const n = r.qa('#shop .card').length, t2 = r.text('#pageInfo');
        return r.ok(same(t, 'Page 1 of 4') && n === 3 && same(t2, 'Page 1 of 2'), 'with 10 products: ' + q2(t) + '; Shirts: ' + n + ' on page 1, ' + q2(t2)); },
      explain: 'Everything comes from `products`, `perPage`, and the visible list, so new products need no code changes.',
      fix: 'const totalPages = Math.ceil(visible.length / perPage);' }
  ],
  quiz: [
    { q: 'Why does `chooseType` set `page = 1` before `showShop()`?',
      options: ['`showShop` cannot run unless `page` is 1', 'Because `page` is a `const`', 'The new filter may have fewer pages than the page you were on', 'To clear the favourites'],
      answer: 2, explain: 'On page 3 of All, choosing Bags (1 page) would ask for page 3 of 1: an empty shop with a wrong label.' },
    { q: 'In `showShop`, why is `totalPages` worked out from `visible.length` and not `products.length`?',
      options: ['`products.length` is always 0', 'Only the products of the current filter are paged', '`visible` is sorted', 'It makes no difference'],
      answer: 1, explain: 'Bags has 3 products, so 1 page, even though the shop has 8 products in all.' }
  ]
}

];

/* Files the student does not edit are the same in starter and solution. */
ACTIVITIES.forEach(a => {
  for (const f of ['html', 'css', 'js']) if (a.solution[f] == null && a.starter[f] != null) a.solution[f] = a.starter[f];
});
