// Menús semanales: lo que comparten el planificador del panel y «Mi menú» de la persona.
//
// Dónde se guarda (sin cambios en las reglas de Firestore):
//   users/{uid}.nutritionWeeks.{lunes}            semana publicada (la escribe el profesional, la lee la persona)
//   users/{uid}/professionalNotes/menu-{lunes}    copia de cada semana publicada (solo profesionales)
//   users/{profesional}/professionalNotes/plantilla-{id}   plantillas de menús (solo profesionales)
//   users/{uid}/dailyNutrition/{día}.menuDone     { comida: "si" | "cambio" | "no" } (lo escribe la persona)
//   users/{uid}/dailyNutrition/{día}.checkin      revisión que rellena la persona
//
// Semana: { start, note, meals: { "0".."6": { franja: { title, foods: [{ id, g }], recipe, kcal, note } } } }
import { FOOD_GROUPS, foodById } from "/app/alimentos.js";
import { dayId, weekStart } from "/app/logros.js";
import { personalizedRecipe, recipeSlug } from "/recetas/personalization.js";

export const SLOTS = [
  { id: "desayuno", label: "Desayuno" },
  { id: "almuerzo", label: "Media mañana" },
  { id: "comida", label: "Comida" },
  { id: "merienda", label: "Merienda" },
  { id: "cena", label: "Cena" },
];
export const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
export const DAY_LETTERS = ["L", "M", "X", "J", "V", "S", "D"];
// Semanas que se quedan en la ficha de la persona; las más antiguas siguen en professionalNotes.
export const WEEKS_KEPT = 12;

export const clone = (value) => JSON.parse(JSON.stringify(value));
export const dateFromId = (id) => new Date(`${id}T12:00:00`);

export function addDays(id, amount) {
  const date = dateFromId(id);
  date.setDate(date.getDate() + amount);
  return dayId(date);
}

export const mondayId = (date = new Date()) => dayId(weekStart(date));
export const weekdayIndex = (id) => (dateFromId(id).getDay() + 6) % 7;

export function weekLabel(start) {
  const format = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" });
  return `${format.format(dateFromId(start))} – ${format.format(dateFromId(addDays(start, 6)))}`;
}

export const recipes = () => window.PAUTA_RECIPES || [];
export const recipeBySlug = (slug) => recipes().find((recipe) => recipeSlug(recipe.title) === slug) || null;

export function hasMeal(meal) {
  return Boolean(meal && (meal.title || meal.recipe || meal.foods?.length));
}

export function mealTitle(meal) {
  if (meal.title) return meal.title;
  if (meal.recipe) return recipeBySlug(meal.recipe)?.title || "Receta";
  return (meal.foods || []).slice(0, 3).map((item) => foodById(item.id)?.name.split(",")[0]).filter(Boolean).join(", ") || "Comida";
}

// known: false si la comida no tiene ni alimentos ni calorías puestas a mano (por ejemplo, una receta).
export function mealTotals(meal) {
  const totals = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, known: false };
  if (!meal) return totals;
  (meal.foods || []).forEach((item) => {
    const food = foodById(item.id);
    const grams = Number(item.g);
    if (!food || !(grams > 0)) return;
    totals.known = true;
    ["kcal", "protein", "carbs", "fat", "fiber"].forEach((key) => { totals[key] += (food[key] * grams) / 100; });
  });
  if (!totals.known && Number(meal.kcal) > 0) {
    totals.kcal = Number(meal.kcal);
    totals.known = true;
  }
  return totals;
}

export function dayTotals(day = {}) {
  const totals = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, count: 0, unknown: 0 };
  SLOTS.forEach(({ id }) => {
    if (!hasMeal(day[id])) return;
    const meal = mealTotals(day[id]);
    totals.count += 1;
    if (!meal.known) totals.unknown += 1;
    ["kcal", "protein", "carbs", "fat", "fiber"].forEach((key) => { totals[key] += meal[key]; });
  });
  return totals;
}

export const weekMealCount = (meals = {}) => DAYS.reduce((sum, _, index) => sum + dayTotals(meals[index]).count, 0);

// Medida casera cuando ayuda («2 huevos», «1 cucharada»); si no, gramos.
export function amountText(item) {
  const grams = Math.round(Number(item.g) || 0);
  const units = {
    huevo: [60, "huevo", "huevos"],
    aove: [10, "cucharada", "cucharadas"],
    yogur: [125, "yogur", "yogures"],
    "yogur-desnatado": [125, "yogur", "yogures"],
    "yogur-griego": [125, "yogur", "yogures"],
  }[item.id];
  if (units && grams >= units[0] / 2) {
    const count = Math.round((grams / units[0]) * 2) / 2;
    const text = count === 0.5 ? "½" : String(count).replace(".5", "½");
    return `${text} ${count > 1 ? units[2] : units[1]} (${grams} g)`;
  }
  return `${grams} g`;
}

function roundGrams(id, grams) {
  if (id === "huevo") return Math.max(60, Math.round(grams / 60) * 60);
  if (grams >= 30) return Math.round(grams / 5) * 5;
  return Math.max(3, Math.round(grams));
}

// Acerca cada día a las kcal de referencia. La verdura y la fruta no se tocan; el resto de cantidades
// cambian como mucho entre un 40 % menos y un 60 % más. Los días con platos sin calcular se dejan igual.
export function fitToTarget(meals, target) {
  const result = clone(meals || {});
  let changed = 0;
  let skipped = 0;
  DAYS.forEach((_, index) => {
    const day = result[index];
    const totals = dayTotals(day);
    if (!totals.count) return;
    if (totals.unknown) { skipped += 1; return; }
    let fixed = 0;
    let variable = 0;
    const items = [];
    SLOTS.forEach(({ id }) => {
      const meal = day[id];
      if (!hasMeal(meal)) return;
      if (!meal.foods?.length) { fixed += Number(meal.kcal || 0); return; }
      meal.foods.forEach((item) => {
        const food = foodById(item.id);
        if (!food) return;
        const kcal = (food.kcal * item.g) / 100;
        if (["verdura", "fruta"].includes(food.group)) fixed += kcal;
        else { variable += kcal; items.push(item); }
      });
    });
    if (!variable) { skipped += 1; return; }
    const factor = Math.min(1.6, Math.max(0.6, (target - fixed) / variable));
    items.forEach((item) => { item.g = roundGrams(item.id, item.g * factor); });
    changed += 1;
  });
  return { meals: result, changed, skipped };
}

// Cumplimiento: comidas del menú hasta hoy. Las de hoy sin marcar todavía no cuentan.
export function adherence(week, days, today = dayId(new Date())) {
  const result = { planned: 0, done: 0, changed: 0, missed: 0, unmarked: 0, percent: null };
  if (!week?.meals) return result;
  const byDay = new Map(days.map((day) => [day.day || day.id, day]));
  DAYS.forEach((_, index) => {
    const id = addDays(week.start, index);
    // Si el menú se publicó a mitad de semana, los días anteriores no cuentan.
    if (id > today || (week.from && id < week.from)) return;
    SLOTS.forEach(({ id: slot }) => {
      if (!hasMeal(week.meals[index]?.[slot])) return;
      const mark = byDay.get(id)?.menuDone?.[slot];
      if (!mark && id === today) return;
      result.planned += 1;
      if (mark === "si") result.done += 1;
      else if (mark === "cambio") result.changed += 1;
      else if (mark === "no") result.missed += 1;
      else result.unmarked += 1;
    });
  });
  if (result.planned) result.percent = Math.round((result.done / result.planned) * 100);
  return result;
}

// Lista de la compra: suma los alimentos de la semana (el arroz, la pasta y similares, en seco) y
// añade los ingredientes de las recetas para una persona, sin sumarlos porque van en texto.
export function shoppingList(week, targetCalories) {
  const grams = new Map();
  const fromRecipes = new Map();
  DAYS.forEach((_, index) => SLOTS.forEach(({ id: slot }) => {
    const meal = week.meals?.[index]?.[slot];
    if (!hasMeal(meal)) return;
    (meal.foods || []).forEach((item) => {
      const food = foodById(item.id);
      if (food) grams.set(food.id, (grams.get(food.id) || 0) + Number(item.g || 0));
    });
    if (meal.recipe) fromRecipes.set(meal.recipe, (fromRecipes.get(meal.recipe) || 0) + 1);
  }));
  const groups = Object.entries(FOOD_GROUPS).map(([key, label]) => ({
    label,
    items: [...grams.entries()]
      .map(([id, total]) => ({ food: foodById(id), total }))
      .filter(({ food }) => food.group === key)
      .map(({ food, total }) => {
        const dry = food.dryYield > 0;
        const amount = dry ? total / food.dryYield : total;
        return {
          id: food.id,
          name: dry ? `${shoppingName(food)} (en seco)` : shoppingName(food),
          amount: food.id === "huevo" ? String(Math.ceil(total / 60)) : shoppingAmount(amount, /^(Leche|Bebida|Kéfir)/.test(food.name)),
        };
      }),
  })).filter((group) => group.items.length);
  const recipeGroups = [...fromRecipes.entries()].map(([slug, times]) => {
    const recipe = recipeBySlug(slug);
    if (!recipe) return null;
    const ingredients = targetCalories ? personalizedRecipe(recipe, targetCalories).ingredients : recipe.ingredients;
    return {
      label: `${recipe.title}${times > 1 ? ` (${times} veces)` : ""}`,
      note: targetCalories ? "Cantidades para ti, cada vez que la hagas" : `Receta para ${recipe.servings}`,
      items: ingredients.map((text, index) => ({ id: `${slug}-${index}`, name: text, amount: "" })),
    };
  }).filter(Boolean);
  return [...groups, ...recipeGroups];
}

// En la compra sobra cómo se cocina, salvo en las legumbres (se compran cocidas, de bote).
function shoppingName(food) {
  const name = food.name.split(",")[0];
  return food.group === "legumbre" ? name : name.replace(/ (cocid|cocinad|asad)[oa]s?/, "").replace(/ al (vapor|horno)$/, "");
}

function shoppingAmount(grams, liquid = false) {
  if (grams >= 1000) return `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(Math.ceil(grams / 100) / 10)} ${liquid ? "l" : "kg"}`;
  return `${grams >= 50 ? Math.ceil(grams / 10) * 10 : Math.ceil(grams)} ${liquid ? "ml" : "g"}`;
}

/* ---------- Revisión que rellena la persona ---------- */
export const CHECKIN_QUESTIONS = [
  { id: "adherencia", label: "¿Cómo has seguido el menú?", low: "Muy poco", high: "Del todo" },
  { id: "saciedad", label: "¿Te has quedado con buena saciedad?", low: "Con hambre", high: "Muy bien" },
  { id: "energia", label: "¿Qué tal de energía?", low: "Sin fuerzas", high: "Con mucha" },
  { id: "digestion", label: "¿Y la digestión?", low: "Muy molesta", high: "Perfecta" },
  { id: "sueno", label: "¿Cómo has dormido?", low: "Muy mal", high: "Muy bien" },
];
export const CHECKIN_DAYS = { weekly: 7, biweekly: 14, monthly: 28 };

export function checkinsFrom(days) {
  return days
    .filter((day) => day.checkin)
    .map((day) => ({ ...day.checkin, day: day.day || day.id }))
    .sort((a, b) => b.day.localeCompare(a.day));
}

/* ---------- Utilidades de pantalla ---------- */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false) return;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key in node && key !== "list") node[key] = value;
    else node.setAttribute(key, value === true ? "" : value);
  });
  node.append(...present(children));
  return node;
}

const present = (children) => children.flat().filter((child) => child !== null && child !== undefined && child !== false);
// Como replaceChildren, pero sin pintar los huecos (null) como texto.
export const fill = (node, ...children) => node.replaceChildren(...present(children));

// Menú en una hoja apaisada, para imprimir o guardar en PDF desde el navegador.
export function printWeek(week, name) {
  const target = window.open("", "_blank");
  if (!target) return false;
  const page = target.document;
  page.title = `Menú ${weekLabel(week.start)}`;
  const style = page.createElement("style");
  style.textContent = `@page{size:A4 landscape;margin:10mm}body{font-family:Manrope,Inter,system-ui,sans-serif;color:#24322a;margin:16px}
h1{font-size:20px;margin:0;color:#2e6f57}p{margin:4px 0 12px}table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #cfdfd2;padding:6px;font-size:10.5px;vertical-align:top;text-align:left}th{background:#ddeedf;color:#245a47}
td strong{display:block;font-size:11px}ul{margin:3px 0 0;padding-left:13px}em{display:block;margin-top:3px;color:#5c6b5e}footer{margin-top:10px;font-size:10px;color:#5c6b5e}`;
  page.head.append(style);
  const table = el("table", {},
    el("thead", {}, el("tr", {}, el("th", { text: "" }), DAYS.map((day) => el("th", { text: day })))),
    el("tbody", {}, SLOTS.filter(({ id }) => DAYS.some((_, index) => hasMeal(week.meals?.[index]?.[id]))).map(({ id, label }) => el("tr", {},
      el("th", { text: label }),
      DAYS.map((_, index) => {
        const meal = week.meals?.[index]?.[id];
        if (!hasMeal(meal)) return el("td", { text: "" });
        return el("td", {},
          el("strong", { text: mealTitle(meal) }),
          meal.foods?.length ? el("ul", {}, meal.foods.map((item) => el("li", { text: `${foodById(item.id)?.name || ""}: ${amountText(item)}` }))) : null,
          meal.note ? el("em", { text: meal.note }) : null);
      })))));
  page.body.append(
    el("h1", { text: `Menú semanal${name ? ` de ${name}` : ""}` }),
    el("p", { text: `${weekLabel(week.start)}${week.note ? ` · ${week.note}` : ""}` }),
    table,
    el("footer", { text: "Pauta Posible · pautaposible.es. Pesos del alimento tal como se indica (cocido o crudo)." }));
  target.focus();
  target.setTimeout(() => target.print(), 250);
  return true;
}

/* ---------- Plantilla de partida ---------- */
const f = (text) => text.split(" ").map((part) => { const [id, g] = part.split(":"); return { id, g: Number(g) }; });
const m = (title, foods, note = "") => ({ title, foods: f(foods), recipe: null, kcal: null, note });
export const STARTER_TEMPLATE = {
  id: "ejemplo-mediterranea",
  name: "Semana mediterránea (ejemplo)",
  builtIn: true,
  meals: {
    0: { desayuno: m("Tostada integral con tomate y aceite", "pan-integral:70 tomate:80 aove:10 leche-semi:200"), almuerzo: m("Fruta y nueces", "manzana:150 nueces:20"), comida: m("Lentejas con verduras y ensalada", "lentejas:220 zanahoria:60 pimiento:60 cebolla:40 lechuga:80 tomate:100 aove:15 pan-integral:40"), merienda: m("Yogur natural con fruta", "yogur:125 fresas:150"), cena: m("Pescado blanco con judías verdes y patata", "pescado-blanco:160 judias-verdes:200 patata:180 aove:10") },
    1: { desayuno: m("Avena con leche y plátano", "avena:45 leche-semi:250 platano:100"), almuerzo: m("Tostada con pavo", "pan-integral:50 pavo-fiambre:40"), comida: m("Pollo con arroz integral y brócoli", "pollo-pechuga:130 arroz-integral:180 brocoli:200 aove:15"), merienda: m("Fruta y almendras", "pera:150 almendras:20"), cena: m("Tortilla de calabacín con ensalada", "huevo:120 calabacin:200 tomate:120 lechuga:80 aove:10 pan-integral:50") },
    2: { desayuno: m("Yogur con avena y arándanos", "yogur:250 avena:40 arandanos:80"), almuerzo: m("Fruta", "naranja:180"), comida: m("Garbanzos con espinacas y huevo", "garbanzos:200 espinacas-cocidas:200 huevo:60 aove:15 pan-integral:40"), merienda: m("Hummus con zanahoria", "hummus:50 zanahoria:100 pan-pita:40"), cena: m("Salmón con espárragos y patata", "salmon:130 esparragos:200 patata:180 aove:5") },
    3: { desayuno: m("Tostada con aguacate", "pan-integral:70 aguacate:60 tomate:60 leche-semi:200"), almuerzo: m("Yogur y fruta", "yogur:125 kiwi:150"), comida: m("Pasta integral con atún y tomate", "pasta-integral:200 atun-natural:80 salsa-tomate:150 lechuga:80 aove:15"), merienda: m("Fruta y avellanas", "mandarina:140 avellanas:20"), cena: m("Crema de calabaza y pavo a la plancha", "calabaza:300 puerro:80 pavo-pechuga:130 aove:10 pan-integral:50") },
    4: { desayuno: m("Tostada con requesón y fruta", "pan-integral:70 requeson:80 pera:150"), almuerzo: m("Fruta y nueces", "manzana:150 nueces:20"), comida: m("Alubias blancas con verduras", "alubias-blancas:220 col:80 zanahoria:60 tomate:100 aove:15 pan-integral:40"), merienda: m("Kéfir con avena", "kefir:200 avena:25"), cena: m("Sardinas con pimientos y ensalada", "sardinas-lata:90 pimiento:150 lechuga:80 tomate:100 pan-integral:60 aove:5") },
    5: { desayuno: m("Tostada integral con tomate y aceite", "pan-integral:70 tomate:80 aove:10 leche-semi:200"), almuerzo: m("Fruta", "platano:120"), comida: m("Arroz con gambas y verduras", "arroz:220 gambas:130 guisantes:80 pimiento:80 aove:15"), merienda: m("Yogur con nueces", "yogur:125 nueces:20"), cena: m("Ensalada completa con queso y huevo", "lechuga:120 tomate:150 pepino:100 feta:40 huevo:60 aceitunas:25 aove:10 pan-integral:60") },
    6: { desayuno: m("Avena con leche y fruta", "avena:45 leche-semi:250 fresas:150"), almuerzo: m("Fruta y almendras", "naranja:180 almendras:20"), comida: m("Pollo asado con patata y ensalada", "pollo-muslo:150 patata:220 lechuga:100 tomate:120 aove:12"), merienda: m("Yogur natural", "yogur:125 kiwi:100"), cena: m("Verduras salteadas con tofu y quinoa", "tofu:140 brocoli:150 champinones:100 zanahoria:60 quinoa:150 aove:10") },
  },
};
