(() => {
"use strict";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const money = (p) => (p < 0 ? "−" : "") + "£" + (Math.abs(p) / 100).toFixed(2);
const newKey = () => Math.random().toString(36).slice(2, 9);
const clone = (x) => JSON.parse(JSON.stringify(x));

const ALLERGENS = ["Molluscs", "Eggs", "Lupin", "Soya", "Peanuts", "Gluten", "Mustard", "Nuts", "Fish", "Milk", "Crustaceans", "Sesame", "Sulphites", "Celery", "Shellfish", "Wheat"];
const RELATED = { Shellfish: ["Crustaceans", "Molluscs"], Crustaceans: ["Shellfish"], Molluscs: ["Shellfish"], Wheat: ["Gluten"], Gluten: ["Wheat"] };
const CATS = ["Hot Drinks", "Cold Drinks", "Pastries", "Old Breakfast", "New Breakfast", "Dessert", "Café Mains", "Grills", "Pre-Event Food", "Kids Food", "Salads", "Other", "Grab & Go", "Deli", "Pizza", "Fruit", "Extras"];
const AREAS = ["Inside", "Garden"];
const DRINK_OPTS = [["Whole Milk", 0], ["Skinny Milk", 0], ["Soy Milk", 50], ["Oat Milk", 50], ["Coconut Milk", 50], ["Extra Shot Coffee", 60], ["Decaf", 0], ["Chocolate", 40], ["Own Cup", 0]];
const BREADS = [["Brown", 0], ["Brown Baguette", 60], ["White", 0], ["White Baguette", 60], ["Wrap", 30]];
const SW_EXTRAS = [["Butter", 0], ["Cheese", 60], ["Chilli Jam", 40], ["Cucumber", 30], ["Lettuce", 20], ["Mango Chutney", 40], ["No Butter", 0], ["No Sauce", 0], ["Rocket", 30], ["Tomato", 30]];

const MENU = [];
const put = (cat, kind, list) => list.forEach(([name, price, more]) => MENU.push({ name, cat, kind, price: Math.round(price * 100), allergens: null, groups: [], ...(more || {}) }));
put("Hot Drinks", "drink", [["Babyccino", 1.2], ["Spiced Chai", 3.4], ["Matcha", 3.5], ["Americano", 2.6], ["Cappuccino", 3.1], ["Flat White", 3.2], ["Latte", 3.1], ["Single Espresso", 2.2], ["Double Espresso", 2.8], ["Cortado", 2.9], ["Single Macchiato", 2.6], ["Double Macchiato", 3], ["Hot Chocolate", 3.3], ["Cafe Mocha", 3.4], ["Cup of Tea", 2.2], ["Cup of Herbal Tea", 2.4], ["Festive Hot", 3.6], ["Herbal Tea Pot", 4.2], ["2x Breakfast Tea", 4], ["3x Special", 5.5]]);
put("Cold Drinks", "drink", [["Peach Iced Tea", 3.3], ["Iced Latte", 3.4], ["Iced Americano", 3], ["Heart Farm", 2.8], ["Dash Water", 2.2], ["Cawston Can", 2], ["Orange Juice", 2.5], ["Press Juice", 3.2], ["Firefly", 2.6], ["Camp Cordial", 1.5], ["Get More Vits", 2.6], ["Deeply Drink", 2.8], ["Mission Drink", 2.6], ["Jug of Milk", 1.5], ["Bottle of Milk", 1.2], ["Bottle of Sparkling Water", 1.8], ["Bottle of Still Water", 1.8], ["Diet Coke", 2], ["Coke Can", 2], ["Coke Zero", 2], ["Glass of Milk", 1], ["Pip Organic", 2.4], ["No Caffeine", 2]]);
const eggs = (opts, def, onlyIf) => ({ id: "eggs", name: "Egg style", label: "Eggs", min: 1, included: 1, options: opts || ["Fried", "Poached", "Scrambled"], ...(def ? { default: def } : {}), ...(onlyIf ? { only_if: onlyIf } : {}) });
const oneOf = (id, name, options) => ({ id, name, min: 1, included: 1, options });
const ON = oneOf("base", "Served on", ["Toast", "English muffin"]);
put("New Breakfast", "item", [
  ["Full Club Breakfast", 10.95, { allergens: ["Gluten", "Eggs"], desc: "Cumberland sausage, streaky bacon, black pudding, grilled tomato, mushroom, baked beans, hash brown and two eggs of your choice.", groups: [eggs()] }],
  ["Full Vegan Breakfast", 10, { allergens: ["Sesame", "Nuts", "Soya"], desc: "Smoked almond tofu, grilled tomato, mushroom, baked beans, hash brown, spinach and avocado." }],
  ["Eggs Florentine", 8, { allergens: ["Milk", "Eggs", "Gluten"], desc: "Two poached eggs on toast or an English muffin with Hollandaise sauce and spinach.", groups: [ON, eggs(null, "Poached")] }],
  ["Eggs Benedict", 8, { allergens: ["Milk", "Eggs", "Gluten"], desc: "Two poached eggs on toast or an English muffin with Hollandaise sauce and ham.", groups: [ON, eggs(null, "Poached")] }],
  ["Eggs Royale", 9.4, { allergens: ["Milk", "Gluten", "Fish", "Eggs"], desc: "Two poached eggs on toast or an English muffin with Hollandaise sauce and smoked salmon.", groups: [ON, eggs(null, "Poached")] }],
  ["Three-Egg Free-Range Omelette", 8.5, { allergens: ["Eggs", "Milk", "Fish"], desc: "Free-range three-egg omelette with a choice of three fillings.", extra: 100, groups: [{ id: "fillings", name: "Fillings", min: 0, included: 3, paid_extras: true, options: ["Gruyère cheese", "Tomato", "Sautéed mushroom", "Shaved ham", "Sautéed spinach", "Onion", "Smoked salmon"] }] }],
  ["Breakfast Bap", 6.5, { allergens: ["Gluten", "Eggs", "Milk"], desc: "Cumberland sausage, streaky bacon and fried egg.", groups: [eggs(null, "Fried")] }],
  ["Cumberland Sausage or Bacon Sandwich", 4.5, { allergens: ["Gluten", "Eggs", "Milk"], desc: "On white bread, brown bread, a flour bap or gluten-free bread.", groups: [oneOf("filling", "Sausage or bacon", ["Cumberland sausage", "Bacon"]), oneOf("bread", "Bread", ["White bread", "Brown bread", "Flour bap", "Gluten-free bread"])] }],
  ["Porridge Oats", 4.95, { desc: "Cooked with oat milk, seasonal berries and organic maple syrup.", diet: "Gluten-free, Vegan" }],
  ["Toasted Sourdough", 7.95, { allergens: ["Gluten", "Eggs", "Milk", "Fish", "Mustard", "Sesame"], desc: "Served with poached or scrambled eggs and a choice of topping.", groups: [eggs(["Poached", "Scrambled"]), oneOf("topping", "Topping", ["Smashed avocado", "Smoked salmon", "Shaved ham"])] }],
  ["Eggs on Toasted Sourdough", 5, { allergens: ["Gluten", "Eggs", "Mustard", "Sesame"], desc: "Served with poached, scrambled or fried eggs.", groups: [eggs(["Poached", "Scrambled", "Fried"])] }],
  ["Create Your Own Breakfast", 5, { desc: "Choose three items. Additional items are charged as extras.", extra: 100, groups: [{ id: "items", name: "Items", min: 3, included: 3, paid_extras: true, options: ["Sausage", "Bacon", "Grilled tomato", "Hash brown", "Mushrooms", "Eggs", "Two slices of toast", "Black pudding"] }, eggs(null, null, { group: "items", option: "Eggs" })] }],
  ["Croissant", 1.8, { allergens: ["Milk", "Eggs", "Gluten", "Soya"], section: "Morning Treats" }],
]);
put("Café Mains", "item", [["Korean Rice", 11.5], ["Pad Thai", 12], ["Smash Burger", 13.5], ["Chicken Burger", 12.5], ["Club Sandwich", 9.5], ["Quiche of the Day", 8.5], ["Soup of the Day", 6.5], ["Fish & Chips", 14.5], ["Pasta of the Day", 11], ["Club Curry", 12.5], ["GF Soup", 6.5], ["Plant Burger", 12.5], ["GF Pasta", 11.5], ["Bar Roast", 15.5], ["Quesadillas", 9.5], ["Carvery Sandwich", 10.5], ["Market Fish", 15], ["Hummus & Flatbread", 7.5], ["Vietnamese Pho", 12], ["Camembert", 9], ["Spring Roll", 6]]);
put("Deli", "sandwich", [["Beef Pastrami", 4.6], ["Brie and Bacon", 4.3], ["Cheese and Pickle", 3.5], ["Coronation Chicken", 4.1], ["Egg", 3.2], ["Grilled Chicken", 4.2], ["Ham and Cheese", 3.9], ["Prawn Marie", 4.8], ["Smoked Salmon", 4.9], ["Tuna", 3.8]]);
put("Extras", "extra", [["egg", 1], ["sausage", 1], ["hash brown", 1], ["bacon", 1], ["mushroom", 1], ["black pudding", 1], ["½ avocado", 1], ["sourdough", 1], ["toast", 1], ["spinach", 1], ["baked beans", 1], ["smoked salmon", 1], ["tomato", .5], ["pickles", .5]].map(([n, p]) => ["Extra " + n, p]));
put("Extras", "extra", ["tofu", "bacon", "sausage", "mushroom", "black pudding", "tomato", "hash brown", "egg", "baked beans", "avocado", "toast", "spinach", "pickles"].map((n) => ["No " + n, 0]));
const ITEM = (name) => MENU.find((i) => i.name === name);
const leavesOut = (i) => /^no /i.test(i.name);
const hasOptions = (i) => i.kind !== "item" && i.kind !== "extra" || i.groups.length > 0;

const store = (() => { try { return JSON.parse(localStorage.getItem("touchone-training-v2")) || {}; } catch { return {}; } })();
store.people ||= {};
const save = () => { try { localStorage.setItem("touchone-training-v2", JSON.stringify(store)); } catch {} };
const S = { lang: store.lang || "en", me: store.me && store.people[store.me] ? store.me : null, tab: "checklist", sim: null };

const tr = (key, p = {}) => {
  let s = (TEXT[S.lang] && TEXT[S.lang][key]) ?? TEXT.en[key] ?? key;
  if (typeof s !== "string") return s;
  s = s.replace(/\{(\w+)\}/g, (_, k) => p[k] ?? "");
  return s;
};
const rich = (key, p = {}) => {
  const safe = {};
  Object.keys(p).forEach((k) => { safe[k] = esc(p[k]); });
  let s = (TEXT[S.lang] && TEXT[S.lang][key]) ?? TEXT.en[key] ?? key;
  s = esc(s).replace(/\{(\w+)\}/g, (_, k) => safe[k] ?? "");
  return s.replace(/\[\[(.+?)\]\]/g, (_, k) => `<span class="key">${k}</span>`);
};
const keyChip = (s) => `<span class="key">${esc(s)}</span>`;

let toastTimer;
function toast(text, bad) {
  $("toast").textContent = text;
  $("toast").className = "toast on" + (bad ? " bad" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").className = "toast" + (bad ? " bad" : ""); }, 3200);
}

const TABS = ["checklist", "basics", "breakfast", "lunch", "drinks", "extras", "allergies", "payments", "returns", "orders", "hold"];

const SCN = {};

function L(name, extra) { return { name, qty: 1, sel: {}, mods: [], options: [], bread: null, ...(extra || {}) }; }

const ST = {
  table: (loc, n) => ({ t: () => ["c_table", { loc, n }], hl: [`d:table:${n}`, `d:loc:${loc}`, "fn:Tables"], done: (s) => tk(s).loc === loc && tk(s).table === n && !s.dlg }),
  noAllergy: () => ({ t: (s) => s.dlg?.view === "allergies" ? ["c_allergyNone"] : ["c_allergyAsk"], hl: ["d:none", "fn:Allergies"], done: (s) => tk(s).asked && !s.dlg }),
  allergy: (list) => ({ t: (s) => s.dlg?.view === "allergies" ? ["c_allergyPick", { list: list.join(", ") }] : ["c_allergyAsk"], hl: (s) => s.dlg?.view === "allergies" ? [...list.filter((a) => !s.dlg.picked.includes(a)).map((a) => "d:allergen:" + a), "d:save"] : ["fn:Allergies"], done: (s) => tk(s).asked && list.every((a) => tk(s).allergens.includes(a)) && !s.dlg }),
  cat: (x) => ({ t: () => ["c_cat", { x }], hl: ["cat:" + x], done: (s) => s.cat === x && !s.search }),
  item: (x) => ({ t: () => ["c_item", { x }], hl: ["item:" + x], done: (s) => (s.dlg?.view === "item" && s.dlg.line.name === x) || has(s, x) }),
  qty: (n) => ({ t: () => ["c_qty", { n }], hl: (s) => [`key:${String(n)[s.entry.length] || String(n).slice(-1)}`], done: (s) => s.entry === String(n) }),
  pick: (g, o) => ({ t: () => ["c_pick", { x: o }], hl: [`d:pick:${g}|${o}`], done: (s) => (s.dlg?.line?.sel[g] || []).includes(o) }),
  opt: (o) => ({ t: () => ["c_pick", { x: o }], hl: ["d:opt:" + o], done: (s) => (s.dlg?.line?.options || []).includes(o) }),
  bread: (o) => ({ t: () => ["c_pick", { x: o }], hl: ["d:bread:" + o], done: (s) => s.dlg?.line?.bread === o }),
  showMods: () => ({ t: () => ["c_showMods"], hl: ["d:showmods"], done: (s) => s.dlg?.showMods }),
  mod: (o) => ({ t: () => ["c_pick", { x: o }], hl: ["d:mod:" + o], done: (s) => (s.dlg?.line?.mods || []).includes(o) }),
  add: (x) => ({ t: () => ["c_add"], hl: ["d:add"], done: (s) => has(s, x) && !s.dlg }),
  remove: (x) => ({ t: () => ["c_remove", { x }], hl: ["rm:" + x], done: (s) => !has(s, x) }),
  extra: (x, on) => ({ t: (s) => sel(s)?.name === on ? ["c_extraFor", { x, on }] : ["c_select", { x: on }], hl: (s) => sel(s)?.name === on ? ["item:" + x, "cat:Extras"] : ["line:" + on], done: (s) => (tk(s).lines.find((l) => l.name === on)?.mods || []).includes(x) }),
  pay: (m, n = 0) => ({ t: () => ["c_pay", { x: m }], hl: ["fn:" + m], done: (s) => s.dlg?.view === "take" || s.paid > n }),
  card: () => ({ t: () => ["c_card"], hl: ["d:card"], done: (s) => s.dlg?.view === "done" }),
  note: (p) => ({ t: () => ["c_note", { x: money(p) }], hl: ["d:note:" + p], done: (s) => s.dlg?.view === "done" || (s.dlg?.view === "take" && s.dlg.cash === String(p)) }),
  takeCash: () => ({ t: (s) => ["c_takeCash", { x: money(Number(s.dlg?.cash || 0) - total(s)) }], hl: ["d:take"], done: (s) => s.dlg?.view === "done" }),
  next: (n) => ({ t: () => ["c_next"], hl: ["d:next"], done: (s) => s.paid >= n && !s.dlg }),
  discount: (n) => ({ t: () => ["c_discount", { n }], hl: (s) => s.entry === String(n) ? ["key:%"] : [`key:${String(n)[s.entry.length]}`], done: (s) => tk(s).discount?.value === n }),
  closeWarn: () => ({ t: () => ["c_closeWarn"], hl: ["d:close"], done: (s) => s.flags.warned && !s.dlg }),
  hold: () => ({ t: () => ["c_hold"], hl: ["fn:Hold Order"], done: (s) => s.tickets.length > 1 && !tk(s).lines.length }),
  otab: (n) => ({ t: () => ["c_otab", { n }], hl: ["otab:" + n], done: (s) => tk(s).no === n }),
  myOrders: () => ({ t: () => ["c_myOrders"], hl: ["nav:orders"], done: (s) => s.screen === "orders" }),
  ret: (o, x) => ({ t: () => ["c_return", { x, o }], hl: [`o:ret:${o}|${x}`], done: (s) => s.dlg?.view === "ret" || s.flags.returned }),
  retGo: () => ({ t: () => ["c_retGo"], hl: ["d:retgo"], done: (s) => s.dlg?.done || s.flags.returned }),
  retDone: () => ({ t: (s) => ["c_retDone"], hl: ["d:retdone"], done: (s) => s.flags.returned && !s.dlg }),
  status: (o, x) => ({ t: () => ["c_status", { x, o }], hl: [`o:status:${o}|${x}`], done: (s) => s.orders.find((r) => r.no === o).status === x }),
  receipt: (o) => ({ t: () => ["c_receipt", { o }], hl: ["o:rcpt:" + o], done: (s) => s.flags.receipt }),
};

const tk = (s) => s.tickets.find((t) => t.key === s.active);
const has = (s, x) => tk(s).lines.some((l) => l.name === x);
const sel = (s) => tk(s).lines.find((l) => l.key === s.selected);

SCN.basics = {
  guided: { say: [["sp_basics_g"], ["sp_basics_g2", (s) => s.flags.added.Americano]], allowed: ["Americano", "Latte"],
    expect: [{ loc: "Inside", table: 2, allergens: [], lines: [L("Latte")], method: "Card" }],
    steps: [ST.table("Inside", 2), ST.noAllergy(), ST.cat("Hot Drinks"), ST.item("Americano"), ST.add("Americano"), ST.remove("Americano"), ST.item("Latte"), ST.add("Latte"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_basics_s"]], expect: [{ loc: "Garden", table: 5, allergens: [], lines: [L("Flat White")], method: "Card" }] },
};
SCN.breakfast = {
  guided: { say: [["sp_breakfast_g"], ["sp_breakfast_g2", (s) => s.flags.added["Eggs Benedict"]]], allowed: ["Full Club Breakfast", "Eggs Benedict"],
    expect: [{ loc: "Inside", table: 6, allergens: [], lines: [L("Full Club Breakfast", { sel: { eggs: ["Scrambled"] } })], method: "Card" }],
    steps: [ST.table("Inside", 6), ST.noAllergy(), ST.cat("New Breakfast"), ST.item("Full Club Breakfast"), ST.pick("eggs", "Scrambled"), ST.add("Full Club Breakfast"), ST.item("Eggs Benedict"), ST.pick("base", "English muffin"), ST.add("Eggs Benedict"), ST.remove("Eggs Benedict"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_breakfast_s"]], expect: [{ loc: "Garden", table: 3, allergens: [], method: "Card", lines: [L("Breakfast Bap", { sel: { eggs: ["Fried"] } }), L("Croissant", { qty: 2 }), L("Toasted Sourdough", { sel: { eggs: ["Scrambled"], topping: ["Smashed avocado"] } })] }] },
};
SCN.lunch = {
  guided: { say: [["sp_lunch_g"], ["sp_lunch_g2", (s) => s.flags.added["Soup of the Day"]]], allowed: ["Pad Thai", "Club Sandwich", "Soup of the Day"],
    expect: [{ loc: "Inside", table: 8, allergens: [], lines: [L("Pad Thai"), L("Club Sandwich")], method: "Card" }],
    steps: [ST.table("Inside", 8), ST.noAllergy(), ST.cat("Café Mains"), ST.item("Pad Thai"), ST.item("Club Sandwich"), ST.item("Soup of the Day"), ST.remove("Soup of the Day"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_lunch_s"]], expect: [{ loc: "Garden", table: 10, allergens: [], method: "Card", lines: [L("Smash Burger", { qty: 2 }), L("Fish & Chips")] }] },
};
SCN.drinks = {
  guided: { say: [["sp_drinks_g"]],
    expect: [{ loc: "Inside", table: 4, allergens: [], method: "Card", lines: [L("Latte", { qty: 2, options: ["Oat Milk"] }), L("Coke Zero")] }],
    steps: [ST.table("Inside", 4), ST.noAllergy(), ST.cat("Hot Drinks"), ST.qty(2), ST.item("Latte"), ST.opt("Oat Milk"), ST.add("Latte"), ST.cat("Cold Drinks"), ST.item("Coke Zero"), ST.add("Coke Zero"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_drinks_s"]], expect: [{ loc: "Garden", table: 1, allergens: [], method: "Card", lines: [L("Cappuccino", { options: ["Extra Shot Coffee"] }), L("Hot Chocolate", { qty: 2 }), L("Orange Juice")] }] },
};
SCN.extras = {
  guided: { say: [["sp_extras_g"]],
    expect: [{ loc: "Inside", table: 5, allergens: [], method: "Card", lines: [L("Ham and Cheese", { bread: "White", mods: ["No tomato", "Extra pickles"] }), L("Full Club Breakfast", { sel: { eggs: ["Fried"] }, mods: ["Extra bacon"] })] }],
    steps: [ST.table("Inside", 5), ST.noAllergy(), ST.cat("Deli"), ST.item("Ham and Cheese"), ST.bread("White"), ST.showMods(), ST.mod("No tomato"), ST.mod("Extra pickles"), ST.add("Ham and Cheese"), ST.cat("New Breakfast"), ST.item("Full Club Breakfast"), ST.pick("eggs", "Fried"), ST.add("Full Club Breakfast"), ST.extra("Extra bacon", "Full Club Breakfast"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_extras_s"]], expect: [{ loc: "Garden", table: 7, allergens: [], method: "Card", lines: [L("Full Club Breakfast", { sel: { eggs: ["Poached"] }, mods: ["No black pudding", "Extra hash brown"] }), L("Tuna", { bread: "Brown", mods: ["No pickles"] })] }] },
};
SCN.allergies = {
  guided: { say: [["sp_allergies_g"], ["sp_allergies_g2", (s) => s.flags.warned]], allowed: ["Eggs Florentine"],
    expect: [{ loc: "Inside", table: 9, allergens: ["Fish"], method: "Card", lines: [L("Eggs Florentine", { sel: { base: ["Toast"], eggs: ["Poached"] } })] }],
    steps: [ST.table("Inside", 9), ST.allergy(["Fish"]), ST.cat("New Breakfast"), ST.item("Eggs Royale"), ST.closeWarn(), ST.item("Eggs Florentine"), ST.pick("base", "Toast"), ST.add("Eggs Florentine"), ST.pay("Card"), ST.card(), ST.next(1)] },
  solo: { say: [["sp_allergies_s"]], allowed: ["Full Vegan Breakfast"], expect: [{ loc: "Garden", table: 2, allergens: ["Milk"], method: "Card", lines: [L("Full Vegan Breakfast")] }] },
};
SCN.payments = {
  guided: { say: [["sp_payments_g"]], quiz: [604, 704, 396],
    expect: [{ loc: "Inside", table: 3, allergens: [], method: "Cash", cash: 1000, discount: { type: "percent", value: 10 }, lines: [L("Americano"), L("Croissant")] }],
    steps: [ST.table("Inside", 3), ST.noAllergy(), ST.cat("Hot Drinks"), ST.item("Americano"), ST.add("Americano"), ST.cat("New Breakfast"), ST.item("Croissant"), ST.discount(10), ST.pay("Cash"), ST.note(1000), ST.takeCash(), ST.next(1)] },
  solo: { say: [["sp_payments_s"]], quiz: [905, 1005, 805], expect: [{ loc: "Garden", table: 4, allergens: [], method: "Cash", cash: 2000, lines: [L("Full Club Breakfast", { sel: { eggs: ["Poached"] } })] }] },
};
const PAID_ORDERS = () => [
  { no: "#1012", loc: "Inside", table: 4, status: "Confirmed", method: "Card", lines: [{ name: "Full Club Breakfast", note: "Eggs: Scrambled", qty: 1, price: 1095, returned: 0 }, { name: "Croissant", qty: 2, price: 180, returned: 0 }] },
  { no: "#1013", loc: "Garden", table: 2, status: "Delivered", method: "Cash", lines: [{ name: "Latte", qty: 1, price: 310, returned: 0 }, { name: "Eggs Benedict", note: "English muffin, Eggs: Poached", qty: 1, price: 800, returned: 0 }] },
];
const KITCHEN_ORDERS = () => [
  { no: "#1020", loc: "Inside", table: 1, status: "Pending", method: "Card", lines: [{ name: "Americano", qty: 1, price: 260, returned: 0 }, { name: "Croissant", qty: 1, price: 180, returned: 0 }] },
  { no: "#1021", loc: "Garden", table: 6, status: "Pending", method: "Cash", lines: [{ name: "Pad Thai", qty: 1, price: 1200, returned: 0 }] },
];
SCN.returns = {
  guided: { say: [["sp_returns_g"]], orders: PAID_ORDERS, goal: (s) => s.flags.returned && !s.dlg, expectReturn: ["#1012", "Croissant", 1],
    steps: [ST.myOrders(), ST.ret("#1012", "Croissant"), ST.retGo(), ST.retDone()] },
  solo: { say: [["sp_returns_s"]], orders: PAID_ORDERS, goal: (s) => s.flags.returned && !s.dlg, expectReturn: ["#1013", "Latte", 1] },
};
SCN.orders = {
  guided: { say: [["sp_orders_g"], ["sp_orders_g2", (s) => s.orders[0].status === "Preparing"], ["sp_orders_g3", (s) => s.orders[0].status === "Delivered"]], orders: KITCHEN_ORDERS, speaker: "kitchen",
    goal: (s) => s.orders[0].status === "Delivered" && s.flags.receipt,
    steps: [ST.myOrders(), ST.status("#1020", "Preparing"), ST.status("#1020", "Delivered"), ST.receipt("#1020")] },
  solo: { say: [["sp_orders_s"], ["sp_orders_s2", (s) => s.orders[1].status === "Confirmed"]], orders: KITCHEN_ORDERS, speaker: "kitchen",
    goal: (s) => s.orders[1].status === "Delivered" && s.flags.history.includes("#1021:Confirmed") && s.flags.receipt === "#1021" },
};
SCN.hold = {
  guided: { say: [["sp_hold_g"], ["sp_hold_g2", (s) => s.tickets.length > 1], ["sp_hold_g3", (s) => s.paid >= 1]],
    expect: [{ loc: "Garden", table: 7, allergens: [], method: "Card", lines: [L("Americano")] }, { loc: "Inside", table: 3, allergens: [], method: "Card", lines: [L("Latte"), L("Croissant")] }],
    steps: [ST.table("Inside", 3), ST.noAllergy(), ST.cat("Hot Drinks"), ST.item("Latte"), ST.add("Latte"), ST.hold(), ST.table("Garden", 7), ST.noAllergy(), ST.item("Americano"), ST.add("Americano"), ST.pay("Card"), ST.card(), ST.next(1), ST.otab(1), ST.cat("New Breakfast"), ST.item("Croissant"), ST.pay("Card", 1), ST.card(), ST.next(2)] },
  solo: { say: [["sp_hold_s"], ["sp_hold_s2", (s) => s.tickets.length > 1], ["sp_hold_s3", (s) => s.paid >= 1]],
    expect: [{ loc: "Inside", table: 4, allergens: [], method: "Card", lines: [L("Hot Chocolate")] }, { loc: "Garden", table: 1, allergens: [], method: "Card", lines: [L("Cappuccino"), L("Croissant")] }] },
};

function newTicket(no) { return { key: newKey(), no, opened: Date.now(), loc: null, table: null, asked: false, allergens: [], lines: [], discount: null }; }

function startPractice(tab, mode) {
  const sc = SCN[tab][mode];
  const t = newTicket(1);
  S.sim = {
    tab, mode, sc, step: 0, mistakes: 0, tip: null, tickets: [t], active: t.key, cat: "Hot Drinks", search: "", entry: "",
    selected: null, dlg: null, screen: "till", paid: 0, done: [], orders: sc.orders ? clone(sc.orders()) : [], ordTab: "ongoing",
    flags: { added: {}, warned: false, returned: false, receipt: null, history: [] }, finished: false,
  };
  $("practice").hidden = false;
  document.body.style.overflow = "hidden";
  after();
}

function exitPractice() {
  if ($("dlg").open) $("dlg").close();
  $("dlg").innerHTML = "";
  S.sim = null;
  $("practice").hidden = true;
  document.body.style.overflow = "";
  renderApp();
}

function describe(line) {
  const item = ITEM(line.name), opts = [];
  let unit = item.price, missing = "";
  const sources = [item.allergens];
  const add = (label, price) => { opts.push(label + (price ? ` (+${money(price)})` : "")); unit += price; };
  if (item.kind === "drink") line.options.forEach((o) => add(o, DRINK_OPTS.find((x) => x[0] === o)[1]));
  if (item.kind === "sandwich") {
    if (!line.bread) missing = "Choose the bread";
    else add(line.bread, BREADS.find((b) => b[0] === line.bread)[1]);
    line.extras.forEach((e) => add(e, SW_EXTRAS.find((x) => x[0] === e)[1]));
  }
  item.groups.filter((g) => !g.only_if || (line.sel[g.only_if.group] || []).includes(g.only_if.option)).forEach((g) => {
    const picked = line.sel[g.id] || [];
    if (picked.length < g.min && !missing) missing = g.min > 1 ? `Choose ${g.min - picked.length} more` : `Choose ${g.name.toLowerCase()}`;
    picked.forEach((p, n) => n < g.included ? add(g.label ? `${g.label}: ${p}` : p, 0) : add("Extra: " + p, item.extra));
  });
  line.mods.forEach((m) => add(m, ITEM(m).price));
  return { item, name: item.kind === "sandwich" ? item.name + " Sandwich" : item.name, opts, missing, total: unit * line.qty, allergens: [...new Set(sources.flatMap((x) => x || []))], unknown: sources.some((x) => !x) };
}
const subtotal = (s) => tk(s).lines.reduce((n, l) => n + describe(l).total, 0);
const discountOff = (s) => { const d = tk(s).discount, sum = subtotal(s); return !d ? 0 : d.type === "percent" ? Math.round(sum * d.value / 100) : Math.min(d.value, sum); };
const total = (s) => subtotal(s) - discountOff(s);
const clashes = (s, contains) => contains.filter((c) => tk(s).allergens.some((a) => a === c || (RELATED[a] || []).includes(c)));

const b = (a, label, { v = "", cls = "", on = null, off = false, hl = "" } = {}) =>
  `<button type="button" data-a="${a}" data-v="${esc(v)}" class="${cls}"${hl ? ` data-hl="${esc(hl)}"` : ""}${on === null ? "" : ` aria-pressed="${!!on}"`}${off ? " disabled" : ""}>${label}</button>`;

function renderSim() {
  const s = S.sim;
  const sc = s.sc;
  const step = s.mode === "guided" && sc.steps ? sc.steps[s.step] : null;
  const phase = [...sc.say].reverse().find((p) => !p[1] || p[1](s));
  const face = sc.speaker === "kitchen" ? "👩‍🍳" : "🙂";
  const who = sc.speaker === "kitchen" ? tr("kitchen") : tr("customer");
  let coach = `<div class="face" aria-hidden="true">${face}</div><div><div class="say"><b class="cust">${esc(who)}:</b> ${S.lang === "ar" ? "«" : S.lang === "fr" ? "« " : "“"}${esc(tr(phase[0]))}${S.lang === "ar" ? "»" : S.lang === "fr" ? " »" : "”"}</div>`;
  if (step) {
    const [k, p] = step.t(s);
    coach += `<span class="tip">${tr("stepOf", { i: s.step + 1, n: sc.steps.length })}: ${rich(k, p)}</span>`;
  } else if (s.mode === "solo") coach += `<span class="tip" style="background:#edf2f7;color:var(--ink)">${esc(tr("soloHint"))}</span>`;
  if (s.tip) coach += `<span class="tip bad" role="alert">${esc(s.tip)}</span>`;
  coach += "</div>";
  const top = `<div class="ptop"><div class="coach" id="coach">${coach}</div><div class="pside"><div class="count">${esc(tr(s.mode === "guided" ? "guided" : "solo"))} · ${esc(tr("mistakesN", { n: s.mistakes }))}</div>${b("exit", esc(tr("exit")))}</div></div>`;
  const bar = `<div class="simbar"><span class="sb-brand">TouchOne</span><span>${esc(tr("staffYou"))}</span><nav>${s.screen === "till" ? b("screen", "My Orders", { v: "orders", hl: "nav:orders" }) : b("screen", "Back to till", { v: "till", hl: "nav:till" })}</nav></div>`;
  $("practice").innerHTML = top + `<div class="sim" lang="en">${bar}${s.screen === "till" ? tillHTML(s) : ordersHTML(s)}</div>`;
  highlight();
}

function tillHTML(s) {
  const t = tk(s), sum = total(s), n = t.lines.reduce((a, l) => a + l.qty, 0);
  const lines = t.lines.map((l) => {
    const d = describe(l), on = l.key === s.selected, hit = clashes(s, d.allergens);
    const tag = t.allergens.length ? (hit.length ? `<span class="tag bad">Contains ${esc(hit.join(", "))}</span>` : d.unknown ? `<span class="tag warn">Allergens not recorded</span>` : "") : "";
    return `<div class="line ${on ? "sel" : ""}">` + b("line", `<span>${l.qty}</span><span><span class="name">${esc(d.name)}</span>${d.opts.length ? `<small>${esc(d.opts.join(", "))}</small>` : ""}${tag}</span><span>${money(d.total)}</span>`, { v: l.key, cls: "ln", hl: "line:" + l.name })
      + b("remove", "✕", { v: l.key, cls: "remove", hl: "rm:" + l.name })
      + (on ? `<div class="tools">${b("less", "−")}${b("more", "+")}</div>` : "") + "</div>";
  }).join("") || `<p class="empty">Tap an item to start the order.</p>`;
  const order = `<section class="order"><div class="otabs">${s.tickets.map((x) => b("otab", `<b>${x.no}</b>`, { v: x.key, on: x.key === s.active, hl: "otab:" + x.no })).join("")}${b("hold", "+ New")}</div>
    <div class="info">${b("fn", t.table ? `${esc(t.loc)}, <b>table ${t.table}</b>` : "Choose table", { v: "Tables", cls: t.table ? "" : "todo" })}${b("fn", "No customer", { v: "Identify Customer", cls: "todo" })}${b("fn", t.allergens.length ? "Allergies: " + esc(t.allergens.join(", ")) : t.asked ? "No allergies" : "Allergies: not asked yet", { v: "Allergies", cls: "wide " + (t.allergens.length ? "alert" : t.asked ? "" : "todo") })}</div>
    <div class="lines">${lines}</div>
    <div class="totals"><div><span>${s.entry ? "Number typed: " + s.entry : n + (n === 1 ? " item" : " items")}</span>${t.discount && n ? `<span class="off"> ${t.discount.value}% off −${money(discountOff(s))}</span>` : ""}<strong>${money(sum)}</strong></div>${b("fn", "Pay", { v: "Pay", cls: "paybtn", off: !n, hl: "pay" })}</div>
    <div class="keypad">${["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "00", "C", "%"].map((k) => b("key", k, { v: k, cls: k === "C" || k === "%" ? "clear" : "", hl: "key:" + k })).join("")}</div></section>`;
  const fns = [["Void Item"], ["Quantity"], ["Allergies", "list"], ["Identify Customer", "cust"], ["Hold Order"], ["Receipt"], ["Item List"], ["Tables"], ["Credit Balance"], ["Messages", "list"], ["Credit Account", "cust"], ["Cancel Order"], ["Discount %"], ["Discount Amount"], ["Cash", "cust"], ["Card", "cust"], ["Member Points", "cust"], ["Credit Payment", "cust"]];
  const target = sel(s);
  const title = s.search ? "Search results" : s.cat === "Extras" ? (target && ITEM(target.name).kind !== "drink" && ITEM(target.name).kind !== "extra" ? `Extras for ${describe(target).name}` : "Extras: tap the food in the order first") : s.cat;
  const menu = `<section class="menu"><div class="locations">${AREAS.map((a) => b("loc", esc(a), { v: a, on: t.loc === a, hl: "loc:" + a })).join("")}</div>
    <div class="categories">${CATS.map((c) => b("cat", esc(c), { v: c, on: !s.search && s.cat === c, hl: "cat:" + c })).join("")}</div>
    <div class="items-head"><h3>${esc(title)}</h3></div><div class="items">${itemsHTML(s)}</div>
    <div class="functions">${fns.map(([f, c]) => b("fn", esc(f), { v: f, cls: c || "", hl: "fn:" + f })).join("")}</div></section>`;
  return `<div class="till">${order}${menu}</div>`;
}

function tile(s, i) {
  const target = sel(s);
  if (i.kind === "extra") {
    const on = target && target.mods.includes(i.name);
    return b("item", `<span class="top"><span>${esc(i.name)}</span>${leavesOut(i) ? "" : `<span class="price">${money(i.price)}</span>`}</span>`, { v: i.name, cls: "item compact", on: !!on, hl: "item:" + i.name });
  }
  const hit = clashes(s, i.allergens || []);
  return b("item", `<span class="top"><span>${esc(i.name)}</span><span class="price">${money(i.price)}</span></span>`
    + (i.desc ? `<small>${esc(i.desc)}</small>` : "") + (i.diet ? `<small>${esc(i.diet)}</small>` : "")
    + (i.allergens ? `<small><b>Allergens:</b> ${esc(i.allergens.join(", "))}</small>` : "")
    + (tk(s).allergens.length ? (hit.length ? `<span class="tag bad">Contains ${esc(hit.join(", "))}</span>` : !i.allergens ? `<span class="tag warn">Allergens not recorded</span>` : "") : ""),
  { v: i.name, cls: "item" + (hit.length ? " clash" : ""), hl: "item:" + i.name });
}
function itemsHTML(s) {
  const list = MENU.filter((i) => i.cat === s.cat);
  if (!list.length) return `<p class="empty">No items in ${esc(s.cat)} yet. A manager can add them under Manager, Menu.</p>`;
  const groups = [];
  list.forEach((i) => {
    const name = i.kind === "sandwich" ? "Sandwiches: pick a filling" : i.kind === "extra" ? (leavesOut(i) ? "Leave out" : "Add") : i.section || "";
    if (!groups.length || groups.at(-1).name !== name) groups.push({ name, items: [] });
    groups.at(-1).items.push(i);
  });
  return groups.map((g) => (g.name ? `<h4>${esc(g.name)}</h4>` : "") + `<div class="grid ${g.items.some((i) => i.desc) ? "detailed" : ""}">${g.items.map((i) => tile(s, i)).join("")}</div>`).join("");
}

function ordersHTML(s) {
  const ongoing = s.orders.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled");
  const shown = s.ordTab === "ongoing" ? ongoing : s.orders.filter((o) => o.status === "Delivered");
  const tabs = `<div class="ordtabs">${b("ordtab", `Ongoing (${ongoing.length})`, { v: "ongoing", on: s.ordTab === "ongoing", hl: "otabs:ongoing" })}${b("ordtab", "Delivered", { v: "delivered", on: s.ordTab === "delivered", hl: "otabs:delivered" })}${b("ordtab", "Cancelled", { v: "cancelled", on: s.ordTab === "cancelled" })}</div>`;
  const cards = shown.map((o) => {
    const tot = o.lines.reduce((n, l) => n + l.price * (l.qty - l.returned), 0);
    return `<article class="ocard"><header><h3>${esc(o.loc)}, table ${o.table}</h3><span class="status ${o.status.toLowerCase()}">${o.status}</span><p>${o.no}</p></header>
      <ul>${o.lines.map((l) => `<li><b>${l.qty}</b><span>${esc(l.name)}${l.note ? `<small style="color:var(--soft);font-weight:500">${esc(l.note)}</small>` : ""}${l.returned ? `<small>${l.returned} returned</small>` : ""}</span>${l.returned < l.qty ? b("ret", "Return", { v: o.no + "|" + l.name, cls: "ret", hl: `o:ret:${o.no}|${l.name}` }) : ""}</li>`).join("")}</ul>
      <p class="sum"><span>${o.method}</span><strong>${money(tot)}</strong></p>
      <div class="acts">${["Preparing", "Confirmed", "Delivered"].map((x) => b("status", x, { v: o.no + "|" + x, on: o.status === x, off: o.status === x, hl: `o:status:${o.no}|${x}` })).join("")}${b("rcpt", "Print receipt", { v: o.no, cls: "rcpt", hl: "o:rcpt:" + o.no })}</div></article>`;
  }).join("") || `<p class="empty">No ${s.ordTab} orders.</p>`;
  return `<div style="display:flex;flex-direction:column;flex:1;min-height:0">${tabs}<div class="cards">${cards}</div></div>`;
}

function highlight() {
  document.querySelectorAll(".coach-hl").forEach((e) => e.classList.remove("coach-hl"));
  const s = S.sim;
  if (!s || s.mode !== "guided" || !s.sc.steps) return;
  const step = s.sc.steps[s.step];
  if (!step) return;
  const codes = typeof step.hl === "function" ? step.hl(s) : step.hl;
  const scope = $("dlg").open ? $("dlg") : $("practice");
  for (const code of codes) {
    const el = [...scope.querySelectorAll("[data-hl]")].find((e) => e.dataset.hl === code);
    if (el) { el.classList.add("coach-hl"); el.scrollIntoView({ block: "nearest", inline: "nearest" }); break; }
  }
}

function drawDlg() {
  const s = S.sim, d = s.dlg, dlg = $("dlg");
  if (!d) { if (dlg.open) dlg.close(); return; }
  const { title, body, foot = "" } = SIMVIEWS[d.view](s, d);
  const scroll = dlg.querySelector(".db")?.scrollTop || 0;
  dlg.className = "simdlg";
  dlg.setAttribute("lang", "en");
  dlg.dir = "ltr";
  dlg.onclick = null;
  dlg.innerHTML = `<div class="dh"><h2>${title}</h2>${d.view === "done" ? "" : b("close", "Close", { cls: "btn", hl: "d:close" })}</div><div class="db">${body}</div>${foot ? `<div class="df">${foot}</div>` : ""}`;
  if (!dlg.open) dlg.showModal();
  dlg.querySelector(".db").scrollTop = scroll;
}

const SIMVIEWS = {
  item(s, d) {
    const l = d.line, x = describe(l), i = x.item, hit = clashes(s, x.allergens);
    let html = i.desc ? `<p>${esc(i.desc)}</p>` : "";
    if (tk(s).allergens.length) html += hit.length ? `<p class="note bad">Customer allergy: this contains ${esc(hit.join(", "))}.</p>` : x.unknown ? `<p class="note warn">Allergens are not recorded for everything in this item. Check with the kitchen.</p>` : "";
    const choice = (a, label, v, on, hl, off) => b(a, label, { v, on, hl, off });
    if (i.kind === "drink") html += `<div class="gh">Options</div><div class="choices">${DRINK_OPTS.map(([o, p]) => choice("opt", esc(o) + (p ? `<small>+${money(p)}</small>` : ""), o, l.options.includes(o), "d:opt:" + o)).join("")}</div>`;
    if (i.kind === "sandwich") {
      html += `<div class="gh">Bread</div><div class="choices">${BREADS.map(([o, p]) => choice("bread", esc(o) + (p ? `<small>+${money(p)}</small>` : ""), o, l.bread === o, "d:bread:" + o)).join("")}</div>`;
      html += `<div class="gh">Extras</div><div class="choices">${SW_EXTRAS.map(([o, p]) => choice("swx", esc(o) + (p ? `<small>+${money(p)}</small>` : ""), o, l.extras.includes(o), "d:swx:" + o)).join("")}</div>`;
    }
    i.groups.filter((g) => !g.only_if || (l.sel[g.only_if.group] || []).includes(g.only_if.option)).forEach((g) => {
      const picked = l.sel[g.id] || [];
      html += `<div class="gh">${esc(g.name)}${g.paid_extras ? `<span>${Math.min(picked.length, g.included)} of ${g.included} included, extras ${money(i.extra)} each</span>` : ""}</div><div class="choices">`
        + g.options.map((o) => { const n = picked.indexOf(o); return choice("pick", esc(o) + (n >= g.included ? `<small>+${money(i.extra)}</small>` : ""), g.id + "|" + o, n >= 0, `d:pick:${g.id}|${o}`); }).join("") + "</div>";
    });
    if (i.kind !== "drink") {
      const fx = MENU.filter((m) => m.kind === "extra");
      html += d.showMods || l.mods.length
        ? `<div class="gh">Leave out</div><div class="choices">${fx.filter(leavesOut).map((m) => choice("mod", esc(m.name), m.name, l.mods.includes(m.name), "d:mod:" + m.name)).join("")}</div><div class="gh">Add extra</div><div class="choices">${fx.filter((m) => !leavesOut(m)).map((m) => choice("mod", esc(m.name) + `<small>+${money(m.price)}</small>`, m.name, l.mods.includes(m.name), "d:mod:" + m.name)).join("")}</div>`
        : b("showmods", "Add an extra or leave something out", { cls: "btn", hl: "d:showmods" });
    }
    return {
      title: esc(x.name), body: html,
      foot: b("qtyless", "−", { cls: "btn", off: l.qty < 2 }) + `<b class="qty">${l.qty}</b>` + b("qtymore", "+", { cls: "btn" })
        + b("add", x.missing || `${d.editing ? "Save" : hit.length ? "Add anyway" : "Add"} ${money(x.total)}`, { cls: "btn main " + (hit.length ? "stop" : "go"), off: !!x.missing, hl: "d:add" }),
    };
  },
  tables(s) {
    const t = tk(s);
    return { title: "Tables", body: `<div class="choices">${AREAS.map((a) => b("dloc", esc(a), { v: a, on: t.loc === a, hl: "d:loc:" + a })).join("")}</div>`
      + (t.loc ? `<div class="choices tables">${Array.from({ length: 50 }, (_, n) => b("table", n + 1, { v: n + 1, on: t.table === n + 1, hl: "d:table:" + (n + 1) })).join("")}</div>` : "<p>Choose the location first.</p>") };
  },
  allergies(s, d) {
    return { title: "Any allergies?", body: b("none", "No allergies", { cls: "btn", hl: "d:none" }) + `<div class="choices allergy">${ALLERGENS.map((a) => b("allergen", esc(a), { v: a, on: d.picked.includes(a), hl: "d:allergen:" + a })).join("")}</div>`,
      foot: b("saveall", d.picked.length ? `Save ${d.picked.length} selected` : "Select the allergies", { cls: "btn go", off: !d.picked.length, hl: "d:save" }) };
  },
  pay(s) {
    return { title: "Payment", body: `<div class="big"><span>To pay</span><strong>${money(total(s))}</strong></div><div class="two">${["Cash", "Card"].map((m) => b("paywith", m, { v: m, cls: "btn", hl: "d:pay:" + m })).join("")}${b("paywith", "Member Points", { v: "Member Points", cls: "btn" })}${b("paywith", "Credit Payment", { v: "Credit Payment", cls: "btn" })}</div>` };
  },
  take(s, d) {
    const sum = total(s);
    let body = `<div class="big"><span>To pay</span><strong>${money(sum)}</strong></div>`;
    if (d.method === "Cash") {
      const got = Number(d.cash || 0), ok = got >= sum;
      body += `<div class="big"><span>Received</span><strong>${money(got)}</strong></div><div class="big"><span>${ok ? "Change" : "Still to pay"}</span><strong>${money(Math.abs(got - sum))}</strong></div>
        <div class="choices">${b("cashset", "Exact", { v: sum, on: got === sum, hl: "d:note:exact" })}${[500, 1000, 2000, 5000].filter((n) => n > sum).map((n) => b("cashset", "£" + n / 100, { v: n, on: got === n, hl: "d:note:" + n })).join("")}</div>
        <div class="dlgkeypad">${["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "00", "C"].map((k) => b("cashkey", k, { v: k, cls: k === "C" ? "clear" : "" })).join("")}</div>`;
      return { title: "Cash", body, foot: b("paymenu", "Other payment", { cls: "btn" }) + b("place", "Take cash", { cls: "btn go", off: !ok, hl: "d:take" }) };
    }
    body += `<p class="note">TouchOne is not connected to a card machine. Take ${money(sum)} on your card machine first, then confirm here.</p>`;
    return { title: "Card", body, foot: b("paymenu", "Other payment", { cls: "btn" }) + b("place", "Card payment taken", { cls: "btn go", hl: "d:card" }) };
  },
  done(s, d) {
    return { title: `Order ${d.no} placed`, body: d.method === "Cash" ? `<div class="big"><span>Change</span><strong>${money(d.change)}</strong></div>` : `<div class="big"><span>Paid</span><strong>${money(d.total)}</strong></div>`,
      foot: b("rcptfake", "Print receipt", { cls: "btn" }) + b("next", "Next order", { cls: "btn go", hl: "d:next" }) };
  },
  ret(s, d) {
    if (d.done) return { title: `Return ${esc(d.name)}?`, body: `<p class="note ok">${esc(d.message)}</p>`, foot: b("retdone", "Done", { cls: "btn stop", hl: "d:retdone" }) };
    const how = { Cash: "The money goes back in cash.", Card: "You then refund it on the card machine." }[d.order.method];
    return { title: `Return ${esc(d.name)}?`, body: (d.left > 1 ? `<div class="choices">${Array.from({ length: d.left }, (_, n) => b("retqty", n + 1, { v: n + 1, on: d.qty === n + 1, hl: "d:retqty:" + (n + 1) })).join("")}</div>` : "") + `<p class="note">${how}</p>`,
      foot: b("close", "Keep it", { cls: "btn" }) + b("retgo", "Return", { cls: "btn stop", hl: "d:retgo" }) };
  },
};

function mistake(msg) {
  const s = S.sim;
  s.mistakes++;
  s.tip = msg;
  toast(msg, true);
  const box = document.querySelector("#dlg[open]") || $("coach");
  box?.classList.remove("shake"); void box?.offsetWidth; box?.classList.add("shake");
}

function lineMatches(line, spec) {
  if (line.name !== spec.name || line.qty !== spec.qty) return false;
  const same = (a, b2) => a.length === b2.length && a.every((x) => b2.includes(x));
  if (!same(line.options, spec.options) || !same(line.mods, spec.mods) || (spec.bread || null) !== (line.bread || null)) return false;
  const item = ITEM(line.name);
  return item.groups.every((g) => same(line.sel[g.id] || [], spec.sel[g.id] || (g.default ? [g.default] : [])));
}
function merged(lines) {
  const out = [];
  lines.forEach((l) => {
    const twin = out.find((o) => lineMatches({ ...o, qty: 1 }, { ...l, qty: 1 }));
    if (twin) twin.qty += l.qty; else out.push(clone(l));
  });
  return out;
}
function checkOrder(s, method) {
  const t = tk(s), spec = s.sc.expect[s.paid];
  if (!spec) return tr("r_notNeeded");
  if (t.loc !== spec.loc || t.table !== spec.table) return tr("r_table", { loc: spec.loc, n: spec.table });
  if (!t.asked) return tr("r_allergyFirst");
  if (spec.allergens.length !== t.allergens.length || !spec.allergens.every((a) => t.allergens.includes(a))) return spec.allergens.length ? tr("r_allergies", { x: spec.allergens.join(", ") }) : tr("r_noAllergies");
  const lines = merged(t.lines), want = spec.lines.map((x) => ({ options: [], mods: [], sel: {}, bread: null, ...x }));
  const wrong = lines.filter((l) => !want.some((w) => lineMatches(l, w)));
  const missing = want.filter((w) => !lines.some((l) => lineMatches(l, w)));
  if (wrong.length || missing.length) {
    const bad = wrong.find((l) => !missing.some((m) => m.name === l.name));
    if (bad) return tr("r_notOrdered", { x: describe(bad).name });
    const m = missing[0], close = lines.find((l) => l.name === m.name);
    if (close && close.qty !== m.qty) return tr("r_qty", { x: m.name, n: m.qty });
    if (close) return tr("r_options", { x: m.name, o: [...Object.values(m.sel).flat(), ...m.options, ...(m.bread ? [m.bread] : []), ...m.mods].join(", ") });
    return tr("r_missing", { x: m.name + (m.qty > 1 ? " ×" + m.qty : "") });
  }
  const d = t.discount, sd = spec.discount;
  if (!!d !== !!sd || (d && (d.type !== sd.type || d.value !== sd.value))) return sd ? tr("r_discount", { n: sd.value }) : tr("r_noDiscount");
  if (method && method !== spec.method) return tr("r_method", { x: tr("pay_" + spec.method) });
  return null;
}

const ACT = {
  exit: exitPractice,
  screen(v) { S.sim.screen = v; S.sim.dlg = null; },
  ordtab(v) { S.sim.ordTab = v; },
  key(v) {
    const s = S.sim;
    if (v === "%") return ACT.fn("Discount %");
    s.entry = v === "C" ? "" : (s.entry + v).replace(/^0+/, "").slice(0, 4);
  },
  otab(v) { S.sim.active = v; S.sim.selected = null; },
  hold() {
    const s = S.sim;
    if (!tk(s).lines.length) return toast(tr("t_empty"));
    const nums = s.tickets.map((t) => t.no);
    let no = 1; while (nums.includes(no)) no++;
    const t = newTicket(no); s.tickets.push(t); s.active = t.key; s.selected = null;
    toast(tr("t_held"));
  },
  loc(v) { const t = tk(S.sim); if (t.loc !== v) t.table = null; t.loc = v; S.sim.dlg = { view: "tables" }; },
  dloc(v) { const t = tk(S.sim); if (t.loc !== v) t.table = null; t.loc = v; },
  table(v) { tk(S.sim).table = Number(v); S.sim.dlg = null; },
  cat(v) { S.sim.cat = v; S.sim.search = ""; },
  fn(v) {
    const s = S.sim, t = tk(s);
    if (v === "Tables") s.dlg = { view: "tables" };
    else if (v === "Allergies") s.dlg = { view: "allergies", picked: [...t.allergens] };
    else if (v === "Hold Order") ACT.hold();
    else if (v === "Item List") s.cat = "Hot Drinks";
    else if (v === "Void Item") { if (sel(s)) ACT.remove(s.selected); else toast("Tap the item in the order first"); }
    else if (v === "Discount %") {
      if (!t.lines.length) return toast("Add an item first");
      if (!s.entry && t.discount) { t.discount = null; return toast(tr("t_discountOff")); }
      if (!s.entry) return toast(tr("t_typeFirst"));
      t.discount = { type: "percent", value: Number(s.entry) }; s.entry = "";
    }
    else if (v === "Pay" || v === "Cash" || v === "Card") {
      if (!t.lines.length) return toast("Add an item first");
      const problem = checkOrder(s, v === "Pay" ? null : v);
      if (problem) return mistake(problem);
      if (v === "Pay") s.dlg = { view: "pay" };
      else { s.dlg = { view: "take", method: v, cash: v === "Cash" ? s.entry : "" }; s.entry = ""; }
    }
    else if (v === "Cancel Order") { if (t.lines.length) { t.lines = []; t.discount = null; toast(tr("t_cancelled")); } }
    else toast(tr("t_notHere"));
  },
  paywith(v) {
    const s = S.sim;
    if (v !== "Cash" && v !== "Card") return toast(tr("t_notHere"));
    const problem = checkOrder(s, v);
    if (problem) return mistake(problem);
    s.dlg = { view: "take", method: v, cash: "" };
  },
  paymenu() { S.sim.dlg = { view: "pay" }; },
  cashkey(v) { const d = S.sim.dlg; d.cash = v === "C" ? "" : (d.cash + v).replace(/^0+/, "").slice(0, 6); },
  cashset(v) { S.sim.dlg.cash = String(v); },
  place() {
    const s = S.sim, d = s.dlg, spec = s.sc.expect[s.paid], sum = total(s);
    if (d.method === "Cash" && spec.cash && Number(d.cash) !== spec.cash) return mistake(tr("r_cash", { x: money(spec.cash) }));
    const t = tk(s);
    s.done.push({ ticket: clone(t), method: d.method });
    s.paid++;
    s.tickets = s.tickets.filter((x) => x !== t);
    if (!s.tickets.length) s.tickets.push(newTicket(1));
    s.active = s.tickets[0].key; s.selected = null;
    s.dlg = { view: "done", no: "#10" + (40 + s.paid), method: d.method, total: sum, change: Number(d.cash || 0) - sum };
  },
  next() { S.sim.dlg = null; },
  rcptfake() { toast(tr("t_receipt")); },
  close() { const s = S.sim; if (s.dlg?.view === "item" && clashes(s, describe(s.dlg.line).allergens).length) s.flags.warned = true; s.dlg = null; },
  none() { Object.assign(tk(S.sim), { asked: true, allergens: [] }); S.sim.dlg = null; },
  allergen(v) { const p = S.sim.dlg.picked; const n = p.indexOf(v); if (n < 0) p.push(v); else p.splice(n, 1); },
  saveall() { Object.assign(tk(S.sim), { asked: true, allergens: [...S.sim.dlg.picked] }); S.sim.dlg = null; },
  item(v) {
    const s = S.sim, item = ITEM(v), t = tk(s);
    if (item.kind === "extra") {
      const l = sel(s);
      if (!l || ITEM(l.name).kind === "drink" || ITEM(l.name).kind === "extra") return toast(tr("t_selectFood"));
      const base = (n) => n.toLowerCase().replace(/^(extra|no) /, "").replace("½ ", "");
      if (l.mods.includes(v)) l.mods = l.mods.filter((m) => m !== v);
      else { l.mods = l.mods.filter((m) => base(m) !== base(v)); l.mods.push(v); }
      return;
    }
    if (!t.asked) { s.entry = ""; return mistake(tr("r_allergyFirst")); }
    const qty = Number(s.entry || 1); s.entry = "";
    const line = { key: newKey(), name: v, kind: item.kind, qty, options: [], bread: null, extras: [], sel: {}, mods: [] };
    item.groups.forEach((g) => { if (g.default) line.sel[g.id] = [g.default]; });
    const hit = clashes(s, item.allergens || []);
    if (hasOptions(item) || hit.length) { s.dlg = { view: "item", line }; return; }
    commitLine(line);
  },
  opt(v) { toggle(S.sim.dlg.line.options, v); },
  bread(v) { S.sim.dlg.line.bread = v; },
  swx(v) { toggle(S.sim.dlg.line.extras, v); },
  pick(v) {
    const [gid, o] = v.split("|"), line = S.sim.dlg.line, g = ITEM(line.name).groups.find((x) => x.id === gid);
    if (g.paid_extras) toggle((line.sel[gid] ||= []), o); else line.sel[gid] = [o];
  },
  showmods() { S.sim.dlg.showMods = true; },
  mod(v) {
    const line = S.sim.dlg.line, base = (n) => n.toLowerCase().replace(/^(extra|no) /, "").replace("½ ", "");
    if (line.mods.includes(v)) line.mods = line.mods.filter((m) => m !== v);
    else { line.mods = line.mods.filter((m) => base(m) !== base(v)); line.mods.push(v); }
  },
  qtyless() { S.sim.dlg.line.qty--; },
  qtymore() { S.sim.dlg.line.qty++; },
  add() {
    const s = S.sim, line = s.dlg.line;
    if (describe(line).missing) return;
    const hit = clashes(s, describe(line).allergens);
    if (hit.length) { s.flags.warned = true; s.dlg = null; return mistake(tr("r_clash", { x: hit.join(", ") })); }
    s.dlg = null;
    commitLine(line);
  },
  line(v) { S.sim.selected = S.sim.selected === v ? null : v; },
  less() { const l = sel(S.sim); if (l.qty < 2) return ACT.remove(l.key); l.qty--; },
  more() { const l = sel(S.sim); l.qty++; },
  remove(v) {
    const t = tk(S.sim);
    t.lines = t.lines.filter((l) => l.key !== v);
    if (S.sim.selected === v) S.sim.selected = null;
  },
  ret(v) {
    const s = S.sim, [no, name] = v.split("|"), o = s.orders.find((x) => x.no === no), l = o.lines.find((x) => x.name === name);
    s.dlg = { view: "ret", order: o, name, qty: 1, left: l.qty - l.returned };
  },
  retqty(v) { S.sim.dlg.qty = Number(v); },
  retgo() {
    const s = S.sim, d = s.dlg, [no, name, qty] = s.sc.expectReturn;
    if (d.order.no !== no || d.name !== name) { s.dlg = null; return mistake(tr("r_wrongReturn", { x: name, o: no })); }
    if (d.qty !== qty) return mistake(tr("r_retQty", { n: qty }));
    const l = d.order.lines.find((x) => x.name === name);
    l.returned += d.qty;
    const amount = l.price * d.qty;
    d.message = d.order.method === "Card" ? `Refund ${money(amount)} on the card machine.` : `Give the customer ${money(amount)} in cash.`;
    d.done = true;
    s.flags.returned = true;
  },
  retdone() { S.sim.dlg = null; },
  status(v) {
    const s = S.sim, [no, st] = v.split("|"), o = s.orders.find((x) => x.no === no);
    const steps = s.sc.steps;
    if (s.mode === "guided" && steps) {
      const step = steps[s.step];
      const codes = step ? (typeof step.hl === "function" ? step.hl(s) : step.hl) : [];
      if (!codes.includes(`o:status:${no}|${st}`)) return mistake(tr("r_wrongStatus"));
    } else if (s.tab !== "orders" || no !== "#1021") return mistake(tr("r_wrongStatus"));
    o.status = st;
    s.flags.history.push(no + ":" + st);
    if (st === "Delivered") s.ordTab = "delivered";
  },
  rcpt(v) {
    const s = S.sim;
    const want = s.tab === "orders" ? (s.mode === "guided" ? "#1020" : "#1021") : null;
    if (want && v !== want) return mistake(tr("r_wrongStatus"));
    s.flags.receipt = v;
    toast(tr("t_receipt"));
  },
};
function toggle(list, v) { const n = list.indexOf(v); if (n < 0) list.push(v); else list.splice(n, 1); }
function commitLine(line) {
  const s = S.sim, t = tk(s), allowed = s.sc.allowed || [];
  const want = [...(s.sc.expect || []).flatMap((e) => e.lines.map((l) => l.name)), ...allowed];
  if (!want.includes(line.name)) mistake(tr("r_notOrdered", { x: describe(line).name }));
  const twin = !line.mods.length && line.kind === "item" && !ITEM(line.name).groups.length && t.lines.find((l) => l.name === line.name && !l.mods.length);
  if (twin) { twin.qty += line.qty; s.selected = twin.key; }
  else { t.lines.push(line); s.selected = line.key; }
  s.flags.added[line.name] = true;
}

function after() {
  const s = S.sim;
  if (!s) return;
  if (s.mode === "guided" && s.sc.steps) {
    while (s.sc.steps[s.step] && s.sc.steps[s.step].done(s)) s.step++;
  }
  const finished = s.sc.goal ? s.sc.goal(s) : s.paid >= s.sc.expect.length && !s.dlg;
  renderSim();
  drawDlg();
  highlight();
  if (finished && !s.finished) { s.finished = true; setTimeout(finish, 350); }
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (!el || el.disabled || !S.sim) return;
  if (!$("practice").contains(el) && !$("dlg").contains(el)) return;
  S.sim.tip = null;
  ACT[el.dataset.a](el.dataset.v);
  if (S.sim) after();
});
$("dlg").addEventListener("cancel", (e) => {
  if (S.sim && S.sim.dlg) { e.preventDefault(); if (S.sim.dlg.view !== "done") { ACT.close(); after(); } }
});

function finish() {
  const s = S.sim;
  const stars = s.mistakes === 0 ? 3 : s.mistakes <= 2 ? 2 : 1;
  const me = store.people[S.me];
  const rec = (me.done[s.tab] ||= {});
  const today = new Date().toISOString().slice(0, 10);
  if (s.mode === "guided") rec.guided = today;
  else { rec.solo = today; rec.mistakes = Math.min(rec.mistakes ?? 99, s.mistakes); }
  save();
  const quiz = s.sc.quiz;
  if (quiz) return showQuiz(quiz, () => showResult(stars));
  showResult(stars);
}
function showQuiz(opts, then) {
  const dlg = $("dlg");
  const right = opts[0];
  const order = [...opts].sort(() => Math.random() - .5);
  dlg.className = "";
  dlg.setAttribute("lang", S.lang);
  dlg.dir = S.lang === "ar" ? "rtl" : "ltr";
  dlg.innerHTML = `<div class="result"><h2>${esc(tr("quizChange"))}</h2><div class="quiz">${order.map((p) => `<button type="button" data-q="${p}">${money(p)}</button>`).join("")}</div><p class="note" id="qmsg" hidden></p></div>`;
  if (!dlg.open) dlg.showModal();
  dlg.onclick = (e) => {
    const q = e.target.closest("[data-q]");
    if (!q) return;
    const ok = Number(q.dataset.q) === right;
    $("qmsg").hidden = false;
    $("qmsg").className = "note " + (ok ? "ok" : "bad");
    $("qmsg").textContent = ok ? tr("quizRight") : tr("quizWrong", { x: money(right) });
    dlg.querySelectorAll("[data-q]").forEach((x) => { x.disabled = true; });
    dlg.onclick = null;
    setTimeout(then, ok ? 1100 : 2600);
  };
}
function showResult(stars) {
  const s = S.sim, dlg = $("dlg");
  const idx = TABS.indexOf(s.tab);
  const nextTab = TABS[idx + 1];
  dlg.className = "";
  dlg.setAttribute("lang", S.lang);
  dlg.dir = S.lang === "ar" ? "rtl" : "ltr";
  dlg.onclick = null;
  dlg.innerHTML = `<div class="result"><div class="stars" aria-label="${stars}/3">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
    <h2>${esc(tr(s.mistakes ? "wellDone" : "perfect"))}</h2>
    <p>${esc(tr("mistakesN", { n: s.mistakes }))}</p>
    <p class="note">${esc(tr(s.mode === "guided" ? "afterGuided" : "afterSolo"))}</p>
    <div class="two">${s.mode === "guided" ? `<button type="button" class="btn go" data-r="solo">${esc(tr("startSolo"))}</button>` : `<button type="button" class="btn" data-r="again">${esc(tr("tryAgain"))}</button>`}
    ${s.mode === "solo" && nextTab ? `<button type="button" class="btn go" data-r="next">${esc(tr("nextLesson"))}</button>` : `<button type="button" class="btn" data-r="back">${esc(tr("backToLesson"))}</button>`}</div></div>`;
  if (!dlg.open) dlg.showModal();
  dlg.querySelector("[data-r]").focus();
  dlg.onclick = (e) => {
    const r = e.target.closest("[data-r]")?.dataset.r;
    if (!r) return;
    dlg.onclick = null;
    const tab = s.tab;
    dlg.close();
    exitPractice();
    if (r === "solo" || r === "again") startPractice(tab, r === "solo" ? "solo" : s.mode);
    if (r === "next") { S.tab = nextTab; renderApp(); }
  };
}
$("dlg").addEventListener("close", () => { if (S.sim && S.sim.dlg && S.sim.dlg.view !== "done") { S.sim.dlg = null; after(); } });

function renderTop() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  document.title = tr("appTitle");
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = tr(e.dataset.t); });
  $("langs").innerHTML = [["en", "English"], ["es", "Español"], ["ar", "العربية"], ["fr", "Français"]].map(([c, n]) => `<button type="button" data-lang="${c}" aria-pressed="${S.lang === c}" lang="${c}">${n}</button>`).join("");
  $("who").textContent = S.me ? tr("trainee") + ": " + S.me : "";
  $("switchUser").hidden = !S.me;
  $("switchUser").textContent = tr("switchUser");
}

function renderApp() {
  renderTop();
  if (!S.me) return renderStart();
  const me = store.people[S.me];
  const tabs = `<nav class="tabs noprint" aria-label="${esc(tr("lessons"))}">${TABS.map((t) => {
    const done = me.done[t]?.solo;
    return `<button type="button" data-tab="${t}" class="${t === "checklist" ? "check" : ""}" aria-pressed="${S.tab === t}">${esc(tr("tab_" + t))}${done ? '<span class="tick" aria-label="done">✓</span>' : ""}</button>`;
  }).join("")}</nav>`;
  $("app").innerHTML = `<div class="wrap">${tabs}${S.tab === "checklist" ? checklistHTML(me) : lessonHTML(S.tab, me)}</div>`;
}

function renderStart() {
  const names = Object.keys(store.people);
  $("app").innerHTML = `<div class="wrap"><form class="card start" id="startForm"><h1>${esc(tr("startTitle"))}</h1><p>${esc(tr("startText"))}</p>
    ${names.length ? `<div><p style="margin-bottom:6px;font-weight:600;color:var(--ink)">${esc(tr("pickName"))}</p><div class="people">${names.map((n) => `<button type="button" data-person="${esc(n)}">${esc(n)}</button>`).join("")}</div></div>` : ""}
    <label>${esc(tr("yourName"))}<input type="text" id="nameIn" maxlength="40" autocomplete="off"></label>
    <p class="err" id="startErr"></p><button type="submit" class="btn go">${esc(tr("startBtn"))}</button>
    <p style="font-size:13px">${esc(tr("savedHere"))}</p></form></div>`;
}

function lessonHTML(tab, me) {
  const rec = me.done[tab] || {};
  const pts = tr("pts_" + tab);
  const points = Array.isArray(pts) ? pts : [];
  return `<div class="lesson"><article class="card"><h1>${esc(tr("tab_" + tab))}</h1><p class="intro">${rich("intro_" + tab)}</p>
    <ol class="points">${points.map((p) => `<li><span>${richLine(p)}</span></li>`).join("")}</ol></article>
    <aside class="card practice-card"><h2>${esc(tr("practice"))}</h2>
      <p>${esc(tr("guidedText"))}</p>
      <button type="button" class="btn ${rec.guided ? "" : "go"}" data-start="guided">${esc(tr("startGuided"))}</button>
      <p>${esc(tr("soloText"))}</p>
      <button type="button" class="btn ${rec.guided && !rec.solo ? "go" : "blue"}" data-start="solo">${esc(tr("startSolo"))}</button>
      <p class="status-line ${rec.solo ? "ok" : ""}">${rec.solo ? esc(tr("doneOn", { d: rec.solo, n: rec.mistakes })) : rec.guided ? esc(tr("guidedDone")) : esc(tr("notYet"))}</p>
    </aside></div>`;
}
function richLine(p) { return esc(p).replace(/\[\[(.+?)\]\]/g, (_, k) => `<span class="key">${k}</span>`); }

function checklistHTML(me) {
  const lessons = TABS.slice(1);
  const done = lessons.filter((t) => me.done[t]?.solo).length;
  const rows = lessons.map((t) => {
    const r = me.done[t] || {};
    return `<tr><td><b>${esc(tr("tab_" + t))}</b></td><td class="${r.guided ? "yes" : "no"}">${r.guided ? "✓ " + r.guided : "—"}</td><td class="${r.solo ? "yes" : "no"}">${r.solo ? "✓ " + r.solo : "—"}</td><td>${r.solo ? r.mistakes : ""}</td><td class="noprint"><button type="button" class="btn" style="min-height:38px" data-tab="${t}">${esc(tr(r.solo ? "redo" : "open"))}</button></td></tr>`;
  }).join("");
  return `<div class="card"><div class="print-only"><h2>${esc(tr("appTitle"))}</h2></div>
    <div class="check-head"><div><h1>${esc(tr("chkTitle"))}</h1><p style="color:var(--soft)">${esc(tr("chkIntro"))}</p></div>
    <button type="button" class="btn blue noprint" id="printBtn">${esc(tr("print"))}</button></div>
    <p><b>${esc(tr("trainee"))}:</b> ${esc(S.me)} · ${esc(tr("chkComplete", { n: done, m: lessons.length }))}</p>
    <div class="progress"><span style="width:${100 * done / lessons.length}%"></span></div>
    ${done === lessons.length ? `<p class="status-line ok" style="margin-bottom:12px">${esc(tr("allDone"))}</p>` : ""}
    <table class="checklist"><thead><tr><th>${esc(tr("chkSkill"))}</th><th>${esc(tr("guided"))}</th><th>${esc(tr("solo"))}</th><th>${esc(tr("mistakesCol"))}</th><th class="noprint"></th></tr></thead><tbody>${rows}</tbody></table>
    <div class="signoff"><div>${esc(tr("traineeSig"))}</div><div>${esc(tr("managerSig"))}</div></div></div>`;
}

document.addEventListener("click", (e) => {
  const l = e.target.closest("[data-lang]");
  if (l) { S.lang = store.lang = l.dataset.lang; save(); if (S.sim) { renderTop(); after(); } else renderApp(); return; }
  if (S.sim) return;
  const tab = e.target.closest("[data-tab]");
  if (tab) { S.tab = tab.dataset.tab; renderApp(); window.scrollTo(0, 0); return; }
  const st = e.target.closest("[data-start]");
  if (st) return startPractice(S.tab, st.dataset.start);
  const person = e.target.closest("[data-person]");
  if (person) { S.me = store.me = person.dataset.person; save(); S.tab = "checklist"; renderApp(); return; }
  if (e.target.id === "printBtn") window.print();
  if (e.target.id === "switchUser") { S.me = store.me = null; save(); renderApp(); }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "startForm") return;
  e.preventDefault();
  const name = $("nameIn").value.trim().replace(/\s+/g, " ");
  if (!name) { $("startErr").textContent = tr("errName"); return; }
  store.people[name] ||= { done: {} };
  S.me = store.me = name; save(); S.tab = "checklist"; renderApp();
});

renderApp();
})();
