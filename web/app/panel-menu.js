// Panel profesional: resumen «A quién mirar hoy», planificador de menús y revisiones recibidas.
import { FOODS, FOOD_GROUPS, foodById, searchFoods } from "/app/alimentos.js";
import {
  CHECKIN_QUESTIONS, DAYS, DAY_LETTERS, SLOTS, STARTER_TEMPLATE, WEEKS_KEPT,
  addDays, adherence, checkinsFrom, clone, dayTotals, el, fill, fitToTarget, hasMeal, mealTitle, mealTotals,
  mondayId, printWeek, recipes, weekLabel, weekMealCount, weekdayIndex,
} from "/app/menu.js";
import { nutritionTargetFromUserData, recipeSlug } from "/recetas/personalization.js";

const number = (value) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 }).format(value);
const shortDate = (id) => new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(new Date(`${id}T12:00:00`));
const nameOf = (client) => client.profile?.name || client.email || "Sin nombre";
const firstName = (client) => nameOf(client).trim().split(/\s+/)[0];

// ctx: { uid(), clients(), today(), hasCare(client), unread(client), open(client), loadDays(uid), store }
// store: { publishWeek(uid, week, oldStarts), saveUser(uid, fields), loadTemplates(), saveTemplate(id, data) }
export function initMenuPanel(ctx) {
  const overview = document.querySelector("#pro-overview");
  const planner = document.querySelector("#menu-planner");
  const follow = document.querySelector("#menu-follow");
  const dialog = document.querySelector("#meal-dialog");
  const daysCache = new Map(); // uid → { stamp, days }
  const drafts = new Map(); // `${uid}|${lunes}` → { meals, note, undo: [], dirty }
  let templates = null;
  let client = null;
  let start = mondayId();
  let status = null; // { text, type }
  let savingTemplate = false;
  let overviewRun = 0;

  /* ---------- Datos ---------- */
  const stampOf = (item) => item.lastActiveAt?.toMillis?.() || 0;

  async function daysOf(item, force = false) {
    const cached = daysCache.get(item.id);
    if (!force && cached && cached.stamp === stampOf(item)) return cached.days;
    const stamp = stampOf(item);
    const days = await ctx.loadDays(item.id);
    daysCache.set(item.id, { stamp, days });
    return days;
  }

  // Resume cómo va una persona y qué necesita de ti.
  function review(item, days) {
    const today = ctx.today();
    const monday = mondayId();
    const week = item.nutritionWeeks?.[monday];
    const next = item.nutritionWeeks?.[addDays(monday, 7)];
    const stats = adherence(week, days, today);
    const checkins = checkinsFrom(days);
    const pendingCheckin = checkins[0] && checkins[0].day > (item.lastCheckinReviewed || "") ? checkins[0] : null;
    const logged = days.filter((day) => day.meals?.length || day.activities?.length || day.checkin || Object.values(day.menuDone || {}).some(Boolean))
      .map((day) => day.day || day.id).sort().pop() || null;
    const silent = logged ? Math.round((new Date(`${today}T12:00:00`) - new Date(`${logged}T12:00:00`)) / 86400000) : null;
    const tasks = [];
    if (item.careStatus !== "active") tasks.push({ weight: 5, tone: "gold", text: "Pide seguimiento" });
    if (pendingCheckin) tasks.push({ weight: 5, tone: "gold", text: "Revisión por leer" });
    if (ctx.unread(item)) tasks.push({ weight: 5, tone: "gold", text: "Mensaje nuevo" });
    if (item.careStatus === "active") {
      if (!week) tasks.push({ weight: 4, tone: "red", text: "Sin menú esta semana" });
      else if (!next && weekdayIndex(today) >= 3) tasks.push({ weight: 3, tone: "gold", text: "Falta el menú de la próxima" });
      if (item.nextReviewDate && item.nextReviewDate <= today) tasks.push({ weight: 4, tone: "red", text: item.nextReviewDate === today ? "Le toca revisión hoy" : `Revisión pasada (${shortDate(item.nextReviewDate)})` });
      if (silent === null) tasks.push({ weight: 2, tone: "gray", text: "Aún no ha apuntado nada" });
      else if (silent >= 4) tasks.push({ weight: 3, tone: "red", text: `${silent} días sin apuntar` });
      if (stats.planned >= 5 && stats.percent < 60) tasks.push({ weight: 3, tone: "red", text: "Le está costando el menú" });
    }
    return { item, stats, checkins, pendingCheckin, logged, silent, week, next, tasks, score: tasks.reduce((sum, task) => sum + task.weight, 0) };
  }

  /* ---------- Resumen «A quién mirar hoy» ---------- */
  async function renderOverview() {
    if (overview.classList.contains("hidden")) return;
    const run = ++overviewRun;
    const people = ctx.clients().filter((item) => item.id !== ctx.uid() && ctx.hasCare(item));
    if (!people.length) {
      fill(overview, el("div", { class: "professional-empty" }, el("h2", { text: "Todavía no hay personas con seguimiento" }),
        el("p", { text: "Cuando alguien lo pida o se lo actives, aquí verás quién necesita que le mires." })));
      return;
    }
    if (!overview.childElementCount) fill(overview, el("p", { class: "empty-state", text: "Mirando cómo va cada persona…" }));
    const rows = await Promise.all(people.map(async (item) => {
      try { return review(item, await daysOf(item)); } catch { return { ...review(item, []), failed: true }; }
    }));
    if (run !== overviewRun) return;
    rows.sort((a, b) => b.score - a.score || nameOf(a.item).localeCompare(nameOf(b.item), "es"));
    const active = rows.filter((row) => row.item.careStatus === "active");
    const measured = active.filter((row) => row.stats.percent !== null);
    const average = measured.length ? Math.round(measured.reduce((sum, row) => sum + row.stats.percent, 0) / measured.length) : null;
    const tile = (value, label) => el("div", { class: "fact" }, el("small", { text: label }), el("strong", { text: String(value) }));
    const attention = rows.filter((row) => row.tasks.length);
    const calm = rows.filter((row) => !row.tasks.length);
    const date = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    fill(overview,
      el("div", { class: "overview-head" }, el("p", { class: "eyebrow", text: date }), el("h1", { text: "A quién mirar hoy" })),
      el("div", { class: "profile-facts" },
        tile(active.length, "Con seguimiento activo"),
        tile(rows.filter((row) => row.pendingCheckin).length, "Revisiones por leer"),
        tile(active.filter((row) => !row.week).length, "Sin menú esta semana"),
        tile(average === null ? "—" : `${average} %`, "Comidas del menú hechas")),
      attention.length ? el("div", { class: "overview-list" }, attention.map(overviewRow)) : el("p", { class: "form-message", text: "Todo al día. Nadie necesita nada ahora mismo." }),
      calm.length ? el("div", {}, el("h2", { class: "overview-sub", text: "Van bien" }), el("div", { class: "overview-list" }, calm.map(overviewRow))) : null);
  }

  function overviewRow(row) {
    const { item, stats } = row;
    return el("article", { class: "overview-row" },
      el("div", { class: "overview-who" }, el("strong", { text: nameOf(item) }),
        el("small", { text: row.failed ? "No se han podido leer sus registros" : row.logged ? `Último registro: ${row.silent === 0 ? "hoy" : row.silent === 1 ? "ayer" : shortDate(row.logged)}` : "Sin registros en las últimas semanas" })),
      el("div", { class: "overview-tasks" }, row.tasks.sort((a, b) => b.weight - a.weight).map((task) => el("span", { class: `task-chip ${task.tone}`, text: task.text }))),
      el("div", { class: "overview-adherence" },
        stats.percent === null ? el("small", { text: row.week ? "Menú recién empezado" : "Sin menú" }) : [
          el("small", { text: `${stats.done} de ${stats.planned} comidas` }),
          el("div", { class: "bar", "aria-hidden": "true" }, el("span", { style: `width:${stats.percent}%` }))]),
      el("div", { class: "overview-actions" }, whatsappLink(item, row),
        el("button", { type: "button", class: "button secondary", text: "Abrir", ariaLabel: `Abrir la ficha de ${nameOf(item)}`, onclick: () => ctx.open(item) })));
  }

  // WhatsApp con un mensaje ya escrito. Lo envía el profesional a mano y no lleva datos de salud.
  function whatsappLink(item, row) {
    const phone = typeof item.whatsappPhone === "string" && /^[1-9]\d{8,14}$/.test(item.whatsappPhone) ? item.whatsappPhone : null;
    if (!phone) return null;
    const text = !row.week || row.silent === null || row.silent < 4
      ? `Hola ${firstName(item)}, ¿cómo vas? Cuando puedas, échale un ojo a tu espacio de Pauta Posible: https://pautaposible.es/app/`
      : `Hola ${firstName(item)}, hace unos días que no te veo por tu espacio de Pauta Posible. ¿Todo bien? Si necesitas que cambiemos algo, dímelo: https://pautaposible.es/app/`;
    return el("a", { class: "button ghost", href: `https://wa.me/${phone}?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener noreferrer", text: "WhatsApp", ariaLabel: `Escribir por WhatsApp a ${nameOf(item)}` });
  }

  /* ---------- Cómo va: cumplimiento y revisiones ---------- */
  async function renderFollow() {
    const current = client;
    follow.classList.toggle("hidden", !current);
    if (!current) return;
    fill(follow, el("p", { class: "empty-state", text: "Cargando cómo va…" }));
    let days;
    try { days = await daysOf(current, true); } catch {
      if (client === current) fill(follow, el("p", { class: "form-message error", text: "No se han podido cargar sus registros." }));
      return;
    }
    if (client?.id !== current.id) return;
    const row = review(client, days);
    const monday = mondayId();
    const weeksBack = [21, 14, 7, 0].map((back) => addDays(monday, -back)).filter((id) => client.nutritionWeeks?.[id]);
    const byDay = new Map(days.map((day) => [day.day || day.id, day]));
    fill(follow,
      el("div", { class: "section-title" }, el("div", {}, el("p", { class: "eyebrow", text: "Seguimiento" }), el("h2", { text: `Cómo va ${firstName(client)}` })),
        row.stats.percent === null ? null : el("span", { class: "recipe-target-badge", text: `${row.stats.percent} % del menú hecho esta semana` })),
      weeksBack.length ? el("div", { class: "follow-weeks" }, weeksBack.map((id) => {
        const week = client.nutritionWeeks[id];
        const stats = adherence(week, days, ctx.today());
        return el("div", { class: "follow-week" }, el("small", { text: weekLabel(id) }),
          el("div", { class: "follow-dots" }, DAYS.map((name, index) => {
            const day = byDay.get(addDays(id, index));
            const planned = SLOTS.filter(({ id: slot }) => hasMeal(week.meals?.[index]?.[slot]));
            const done = planned.filter(({ id: slot }) => day?.menuDone?.[slot] === "si").length;
            const level = !planned.length || addDays(id, index) > ctx.today() ? "none" : done === planned.length ? "full" : done ? "part" : "zero";
            return el("span", { class: `follow-dot ${level}`, title: `${name}: ${done} de ${planned.length} comidas hechas`, text: DAY_LETTERS[index] });
          })),
          el("strong", { text: stats.percent === null ? "—" : `${stats.percent} %` }));
      })) : el("p", { class: "section-copy", text: "Cuando le publiques un menú, aquí verás qué comidas va haciendo." }),
      weeksBack.length ? el("p", { class: "follow-legend" }, el("i", { class: "full" }), "Todo hecho", el("i", { class: "part" }), "Una parte", el("i", { class: "zero" }), "Nada marcado") : null,
      el("h3", { text: "Revisiones que te ha enviado" }),
      row.checkins.length ? el("div", { class: "checkin-list" }, row.checkins.slice(0, 6).map((checkin, index) => checkinCard(checkin, row.checkins[index + 1], row.pendingCheckin === checkin)))
        : el("p", { class: "section-copy", text: "Todavía ninguna. Le aparece en su pantalla de «Hoy» con la periodicidad que tenga puesta." }));
  }

  function checkinCard(checkin, previous, pending) {
    return el("article", { class: `checkin-item${pending ? " pending" : ""}` },
      el("header", {}, el("strong", { text: shortDate(checkin.day) }), checkin.peso ? el("span", { text: `${String(checkin.peso).replace(".", ",")} kg` }) : null,
        pending ? el("button", { type: "button", class: "button primary", text: "Marcar como leída", onclick: async (event) => {
          event.target.disabled = true;
          const target = client;
          try {
            await ctx.store.saveUser(target.id, { lastCheckinReviewed: checkin.day });
            target.lastCheckinReviewed = checkin.day;
            if (client?.id === target.id) renderFollow();
          } catch { event.target.disabled = false; event.target.textContent = "No se ha guardado. Reintentar"; }
        } }) : null),
      el("div", { class: "checkin-scores" }, CHECKIN_QUESTIONS.map((question) => {
        const change = previous ? checkin[question.id] - previous[question.id] : 0;
        const label = { adherencia: "Menú", saciedad: "Saciedad", energia: "Energía", digestion: "Digestión", sueno: "Sueño" }[question.id];
        return el("div", { class: checkin[question.id] <= 2 ? "low" : "" }, el("small", { text: label }),
          el("strong", { text: `${checkin[question.id]}/5` }),
          el("em", { text: change ? `${change > 0 ? "▲" : "▼"} antes ${previous[question.id]}` : previous ? "igual" : "" }));
      })),
      checkin.bien ? el("p", {}, el("b", { text: "Ha ido bien: " }), checkin.bien) : null,
      checkin.dificil ? el("p", {}, el("b", { text: "Le ha costado: " }), checkin.dificil) : null);
  }

  /* ---------- Planificador ---------- */
  const target = () => nutritionTargetFromUserData(client || {});
  const keyFor = () => `${client.id}|${start}`;

  function draft() {
    if (!drafts.has(keyFor())) {
      const saved = client.nutritionWeeks?.[start];
      drafts.set(keyFor(), { meals: clone(saved?.meals || {}), note: saved?.note || "", undo: [], dirty: false });
    }
    return drafts.get(keyFor());
  }

  function change(mutate) {
    const current = draft();
    current.undo.push(JSON.stringify(current.meals));
    if (current.undo.length > 30) current.undo.shift();
    mutate(current);
    current.dirty = true;
    status = null;
    renderPlanner();
  }

  const savedTemplates = () => [STARTER_TEMPLATE, ...(templates || [])];

  async function ensureTemplates() {
    if (templates) return;
    try { templates = await ctx.store.loadTemplates(); } catch { templates = []; }
    if (client) renderPlanner();
  }

  async function publish() {
    const owner = client;
    const key = keyFor();
    const current = draft();
    if (!weekMealCount(current.meals)) { status = { type: "error", text: "El menú está vacío: añade al menos una comida." }; renderPlanner(); return; }
    const today = ctx.today();
    const previous = owner.nutritionWeeks?.[start];
    const week = { start, note: current.note.trim(), meals: cleanMeals(current.meals), from: previous?.from || (today > start ? today : start), publishedAt: Date.now() };
    const old = Object.keys(owner.nutritionWeeks || {}).filter((id) => id !== start).sort().reverse().slice(WEEKS_KEPT - 1);
    current.saving = true;
    renderPlanner();
    try {
      const sent = JSON.stringify([current.meals, current.note]);
      await ctx.store.publishWeek(owner.id, week, old);
      owner.nutritionWeeks = { ...(owner.nutritionWeeks || {}), [week.start]: week };
      old.forEach((id) => delete owner.nutritionWeeks[id]);
      // Si se ha seguido editando mientras se guardaba, esos cambios siguen sin publicar.
      current.dirty = JSON.stringify([current.meals, current.note]) !== sent;
      if (client?.id === owner.id && key === keyFor()) status = { text: `Publicado. ${firstName(owner)} ya lo ve en su espacio.` };
    } catch {
      if (client?.id === owner.id) status = { type: "error", text: "No se ha podido publicar. Revisa tu conexión e inténtalo de nuevo." };
    }
    current.saving = false;
    if (client?.id === owner.id) { renderPlanner(); renderFollow(); }
  }

  function renderPlanner() {
    const allowed = client && (client.id === ctx.uid() || ctx.hasCare(client));
    planner.classList.toggle("hidden", !allowed);
    if (!allowed) return;
    const scroll = planner.querySelector(".planner-scroll")?.scrollLeft || 0;
    const current = draft();
    const reference = target();
    const move = (amount) => () => { start = addDays(start, amount); status = null; renderPlanner(); };
    const previousWeek = client.nutritionWeeks?.[addDays(start, -7)];
    const isPublished = Boolean(client.nutritionWeeks?.[start]);
    const templateSelect = el("select", { ariaLabel: "Usar una plantilla", onchange: (event) => {
      const template = savedTemplates().find((item) => item.id === event.target.value);
      if (template) change((value) => { value.meals = clone(template.meals); });
    } }, el("option", { value: "", text: "Usar una plantilla…" }), savedTemplates().map((item) => el("option", { value: item.id, text: item.name })));
    const templateName = el("input", { type: "text", maxLength: 60, placeholder: "Nombre de la plantilla", ariaLabel: "Nombre de la plantilla" });

    fill(planner,
      el("div", { class: "section-title planner-head" },
        el("div", {}, el("p", { class: "eyebrow", text: "Menú semanal" }), el("h2", { text: `Menú de ${firstName(client)}` })),
        el("div", { class: "menu-week-nav" },
          el("button", { type: "button", class: "round-button", ariaLabel: "Semana anterior", text: "‹", onclick: move(-7) }),
          el("strong", { text: `${weekLabel(start)}${start === mondayId() ? " · esta semana" : ""}` }),
          el("button", { type: "button", class: "round-button", ariaLabel: "Semana siguiente", text: "›", onclick: move(7) }))),
      el("div", { class: "planner-tools" },
        templateSelect,
        el("button", { type: "button", class: "button secondary", text: "Copiar la semana anterior", disabled: !previousWeek, title: previousWeek ? "" : "La semana anterior no tiene menú publicado", onclick: () => change((value) => { value.meals = clone(previousWeek.meals); }) }),
        el("button", { type: "button", class: "button secondary", text: reference ? `Ajustar a ${number(reference)} kcal` : "Ajustar a sus kcal", disabled: !reference, title: reference ? "" : "Falta su referencia energética", onclick: () => {
          const fitted = fitToTarget(current.meals, reference);
          if (!fitted.changed) { status = { type: "error", text: "No hay ningún día completo con alimentos y gramos para ajustar." }; renderPlanner(); return; }
          change((value) => { value.meals = fitted.meals; });
          status = { text: `Cantidades ajustadas en ${fitted.changed} ${fitted.changed === 1 ? "día" : "días"}.${fitted.skipped ? ` ${fitted.skipped} sin tocar, porque llevan platos sin calcular.` : ""} Revísalas antes de publicar.` };
          renderPlanner();
        } }),
        el("button", { type: "button", class: "button ghost", text: "Deshacer", disabled: !current.undo.length, onclick: () => { current.meals = JSON.parse(current.undo.pop()); current.dirty = true; status = null; renderPlanner(); } })),
      el("div", { class: "planner-scroll" }, el("div", { class: "planner-grid", role: "group", ariaLabel: "Menú de la semana" },
        el("span", {}),
        DAYS.map((name, index) => el("div", { class: `planner-day${addDays(start, index) === ctx.today() ? " today" : ""}` }, el("strong", { text: name }), el("small", { text: shortDate(addDays(start, index)) }))),
        SLOTS.flatMap((slot) => [
          el("div", { class: "planner-slot", text: slot.label }),
          ...DAYS.map((name, index) => {
            const meal = current.meals[index]?.[slot.id];
            const totals = mealTotals(meal);
            return el("button", { type: "button", class: `planner-cell${hasMeal(meal) ? "" : " empty"}`, ariaLabel: `${name}, ${slot.label.toLowerCase()}: ${hasMeal(meal) ? mealTitle(meal) : "añadir"}`, onclick: () => editMeal(index, slot) },
              hasMeal(meal) ? [el("span", { text: mealTitle(meal) }), el("small", { text: totals.known ? `${number(totals.kcal)} kcal` : meal.recipe ? "Receta" : "Sin calcular" })] : el("span", { text: "+" }));
          })]),
        el("div", { class: "planner-slot", text: "Total del día" }),
        DAYS.map((_, index) => {
          const totals = dayTotals(current.meals[index]);
          if (!totals.count) return el("div", { class: "planner-total" });
          const off = reference && !totals.unknown ? (totals.kcal - reference) / reference : 0;
          return el("div", { class: `planner-total${Math.abs(off) > 0.12 ? " off" : ""}` },
            el("strong", { text: `${number(totals.kcal)} kcal` }),
            el("small", { text: `P ${number(totals.protein)} · H ${number(totals.carbs)} · G ${number(totals.fat)}` }),
            el("small", { text: totals.unknown ? `${totals.unknown} sin calcular` : `Fibra ${number(totals.fiber)} g` }));
        }))),
      el("p", { class: "field-help", text: `${reference ? `Referencia: ${number(reference)} kcal al día. En ocre, los días que se separan más de un 12 %. ` : ""}P, H y G: gramos de proteína, hidratos y grasa. Valores medios (USDA).` }),
      el("label", { class: "field" }, el("span", { text: "Nota para la semana" }),
        el("textarea", { rows: 2, maxLength: 500, value: current.note, placeholder: "Ej. Esta semana, cena al menos dos horas antes de acostarte.", oninput: (event) => { current.note = event.target.value; if (!current.dirty) { current.dirty = true; const chip = planner.querySelector(".planner-state"); if (chip) chip.textContent = "Cambios sin publicar"; } } })),
      status ? el("p", { class: `form-message${status.type === "error" ? " error" : ""}`, role: "status", text: status.text }) : null,
      el("div", { class: "planner-actions" },
        el("button", { type: "button", class: "button primary", text: current.saving ? "Publicando…" : `Publicar para ${firstName(client)}`, disabled: Boolean(current.saving), onclick: publish }),
        el("span", { class: "planner-state", text: current.dirty ? "Cambios sin publicar" : isPublished ? "Publicado" : "Sin menú todavía" }),
        el("button", { type: "button", class: "button ghost", text: "Imprimir o PDF", onclick: () => printWeek({ start, note: current.note, meals: current.meals }, nameOf(client)) }),
        savingTemplate ? el("form", { class: "template-form", onsubmit: async (event) => {
          event.preventDefault();
          const name = templateName.value.trim();
          if (!name) { templateName.focus(); return; }
          const template = { id: `${Date.now()}`, name, meals: cleanMeals(current.meals) };
          try {
            await ctx.store.saveTemplate(template.id, { kind: "menu_template", name, meals: template.meals });
            templates = [...(templates || []), template].sort((a, b) => a.name.localeCompare(b.name, "es"));
            savingTemplate = false;
            status = { text: `Plantilla «${name}» guardada. Puedes usarla con cualquier persona.` };
          } catch { status = { type: "error", text: "No se ha podido guardar la plantilla." }; }
          renderPlanner();
        } }, templateName, el("button", { type: "submit", class: "button secondary", text: "Guardar" }))
          : el("button", { type: "button", class: "button ghost", text: "Guardar como plantilla", disabled: !weekMealCount(current.meals), onclick: () => { savingTemplate = true; renderPlanner(); planner.querySelector(".template-form input").focus(); } })));
    planner.querySelector(".planner-scroll").scrollLeft = scroll;
  }

  /* ---------- Editor de una comida ---------- */
  function editMeal(dayIndex, slot) {
    const source = draft().meals[dayIndex]?.[slot.id];
    const meal = { title: "", foods: [], recipe: null, kcal: null, note: "", ...clone(source || {}) };
    const copyTo = new Set();
    const owner = keyFor();
    const list = el("div", { class: "food-rows" });
    const results = el("div", { class: "food-results" });
    const totals = el("p", { class: "food-totals", role: "status" });
    const kcalField = el("label", { class: "field" }, el("span", { text: "Calorías aproximadas (si no pones alimentos)" }),
      el("input", { type: "number", min: "0", max: "3000", value: meal.kcal ?? "", placeholder: "Opcional", oninput: (event) => { meal.kcal = Number(event.target.value) || null; paintTotals(); } }));
    const title = el("input", { type: "text", maxLength: 90, value: meal.title, placeholder: "Ej. Lentejas con verduras", oninput: () => { meal.title = title.value; } });
    const recipeSelect = el("select", { onchange: () => {
      const previous = recipes().find((recipe) => recipeSlug(recipe.title) === meal.recipe);
      const chosen = recipes().find((recipe) => recipeSlug(recipe.title) === recipeSelect.value);
      if (!title.value || title.value === previous?.title) { title.value = chosen?.title || ""; meal.title = title.value; }
      meal.recipe = recipeSelect.value || null;
    } }, el("option", { value: "", text: "Ninguna" }), recipes().map((recipe) => el("option", { value: recipeSlug(recipe.title), text: recipe.title })));
    recipeSelect.value = meal.recipe || "";

    function paintTotals() {
      const sum = mealTotals(meal);
      totals.textContent = sum.known
        ? meal.foods.length ? `${number(sum.kcal)} kcal · proteína ${number(sum.protein)} g · hidratos ${number(sum.carbs)} g · grasa ${number(sum.fat)} g · fibra ${number(sum.fiber)} g` : `${number(sum.kcal)} kcal`
        : "Añade alimentos con sus gramos para calcular la comida.";
      kcalField.classList.toggle("hidden", meal.foods.length > 0);
    }
    function paintFoods() {
      fill(list, ...meal.foods.map((item, index) => {
        const food = foodById(item.id);
        const kcal = el("small", {});
        const paint = () => { kcal.textContent = `${number(((food?.kcal || 0) * item.g) / 100)} kcal`; };
        paint();
        return el("div", { class: "food-row" }, el("span", { text: food?.name || item.id }),
          el("label", {}, el("input", { type: "number", min: "1", max: "1500", value: item.g, ariaLabel: `Gramos de ${food?.name}`, oninput: (event) => { item.g = Math.min(1500, Math.max(0, Number(event.target.value) || 0)); paint(); paintTotals(); } }), "g"),
          kcal, el("button", { type: "button", class: "round-button", ariaLabel: `Quitar ${food?.name}`, text: "×", onclick: () => { meal.foods.splice(index, 1); paintFoods(); } }));
      }));
      paintTotals();
    }
    const add = (food) => { meal.foods.push({ id: food.id, g: food.portion }); search.value = ""; results.replaceChildren(); paintFoods(); search.focus(); };
    const search = el("input", { type: "search", placeholder: "Busca: lentejas, salmón, tomate…", autocomplete: "off", oninput: () => {
      const found = searchFoods(search.value);
      fill(results, ...(found.length ? found.map((food) => el("button", { type: "button", onclick: () => add(food) }, el("span", { text: food.name }), el("small", { text: `${food.portion} g · ${number((food.kcal * food.portion) / 100)} kcal` })))
        : search.value.trim() ? [el("p", { class: "field-help", text: "No está en la tabla. Escríbelo en el nombre del plato o en la nota." })] : []));
    }, onkeydown: (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      const first = searchFoods(search.value)[0];
      if (first) add(first);
    } });
    const browse = el("select", { ariaLabel: "O elige de la lista", onchange: () => { const food = foodById(browse.value); browse.value = ""; if (food) add(food); } },
      el("option", { value: "", text: "O elige de la lista…" }),
      Object.entries(FOOD_GROUPS).map(([key, label]) => el("optgroup", { label }, FOODS.filter((food) => food.group === key).map((food) => el("option", { value: food.id, text: food.name })))));

    const form = el("form", { onsubmit: (event) => {
      event.preventDefault();
      dialog.close();
      if (!client || owner !== keyFor()) return;
      meal.title = title.value.trim();
      meal.foods = meal.foods.filter((item) => item.g > 0);
      change((value) => {
        [dayIndex, ...copyTo].forEach((index) => {
          value.meals[index] = { ...(value.meals[index] || {}) };
          if (hasMeal(meal)) value.meals[index][slot.id] = clone(meal);
          else delete value.meals[index][slot.id];
        });
      });
    } },
      el("header", { class: "dialog-head" }, el("div", {}, el("p", { class: "eyebrow", text: DAYS[dayIndex] }), el("h2", { id: "meal-dialog-title", text: slot.label })),
        el("button", { type: "button", class: "round-button", ariaLabel: "Cerrar sin guardar", text: "×", onclick: () => dialog.close() })),
      el("label", { class: "field" }, el("span", { text: "Plato" }), title),
      el("div", { class: "field" }, el("span", { text: "Alimentos" }), list, el("div", { class: "food-add" }, search, browse), results, totals),
      kcalField,
      el("label", { class: "field" }, el("span", { text: "Enlazar una receta de la web" }), recipeSelect),
      el("label", { class: "field" }, el("span", { text: "Nota para la persona" }), el("textarea", { rows: 2, maxLength: 300, value: meal.note, placeholder: "Ej. Si no hay salmón, vale caballa.", oninput: (event) => { meal.note = event.target.value; } })),
      el("fieldset", { class: "copy-days" }, el("legend", { text: "Poner también en" }), DAYS.map((name, index) => index === dayIndex ? null : el("label", {},
        el("input", { type: "checkbox", ariaLabel: name, onchange: (event) => { if (event.target.checked) copyTo.add(index); else copyTo.delete(index); } }), el("span", { text: DAY_LETTERS[index] })))),
      el("div", { class: "form-actions" }, el("button", { type: "submit", class: "button primary", text: "Listo" }),
        hasMeal(source) ? el("button", { type: "button", class: "button ghost", text: "Vaciar esta comida", onclick: () => { dialog.close(); change((value) => { delete value.meals[dayIndex][slot.id]; }); } }) : null));
    fill(dialog, form);
    paintFoods();
    dialog.showModal();
    title.focus();
  }

  window.addEventListener("beforeunload", (event) => {
    if ([...drafts.values()].some((item) => item.dirty)) event.preventDefault();
  });

  return {
    renderOverview,
    // Ficha de una persona. Los borradores sin publicar se conservan por persona y semana.
    open(item) {
      const switching = client?.id !== item.id;
      client = item;
      if (switching) { start = mondayId(); status = null; savingTemplate = false; }
      renderPlanner();
      renderFollow();
      ensureTemplates();
    },
    // Han llegado datos nuevos de la lista de personas.
    refresh() {
      if (client) client = ctx.clients().find((item) => item.id === client.id) || client;
      renderOverview();
    },
    close() { client = null; if (dialog.open) dialog.close(); },
    forget() { client = null; drafts.clear(); daysCache.clear(); templates = null; overview.replaceChildren(); planner.replaceChildren(); follow.replaceChildren(); if (dialog.open) dialog.close(); },
  };
}

// Solo lo que hace falta guardar, sin valores vacíos que Firestore rechaza.
function cleanMeals(meals) {
  const result = {};
  DAYS.forEach((_, index) => {
    SLOTS.forEach(({ id }) => {
      const meal = meals[index]?.[id];
      if (!hasMeal(meal)) return;
      result[index] = result[index] || {};
      result[index][id] = {
        title: meal.title || "",
        foods: (meal.foods || []).map((item) => ({ id: item.id, g: Number(item.g) || 0 })),
        recipe: meal.recipe || null,
        kcal: Number(meal.kcal) || null,
        note: (meal.note || "").trim(),
      };
    });
  });
  return result;
}
