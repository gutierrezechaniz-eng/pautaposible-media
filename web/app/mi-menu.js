// «Mi menú» en el espacio de la persona: lo que toca hoy, la semana, la lista de la compra y la revisión.
import { foodById } from "/app/alimentos.js";
import {
  CHECKIN_DAYS, CHECKIN_QUESTIONS, DAYS, DAY_LETTERS, SLOTS,
  addDays, adherence, amountText, checkinsFrom, el, fill, hasMeal, mealTitle, mealTotals, mondayId,
  printWeek, recipeBySlug, shoppingList, weekLabel, weekdayIndex,
} from "/app/menu.js";
import { recipeSlug } from "/recetas/personalization.js";

const MARKS = [
  { id: "si", label: "Hecha", icon: "✓" },
  { id: "cambio", label: "La cambié", icon: "↔" },
  { id: "no", label: "No la hice", icon: "–" },
];

// ctx: { today(), uid(), userData(), days(), target(), hasCare(), saveDay(dayId, updater), saveUser(fields), saveWeight(day, kg), toast(text) }
export function initMyMenu(ctx) {
  const todayBox = document.querySelector("#menu-today");
  const weekBox = document.querySelector("#menu-week");
  const checkinBox = document.querySelector("#checkin-card");
  let selectedDay = null;
  let selectedWeek = null;
  let shopping = false;
  let checkinOpen = false;
  let busy = false;

  const weeks = () => ctx.userData()?.nutritionWeeks || {};
  const dayDoc = (id) => ctx.days().find((day) => (day.day || day.id) === id) || {};

  async function mark(day, slot, meal, value) {
    if (busy) return;
    busy = true;
    const next = dayDoc(day).menuDone?.[slot] === value ? null : value;
    const totals = mealTotals(meal);
    try {
      // «Hecha» la apunta también en el registro del día, para que cuente en el anillo y en la racha.
      await ctx.saveDay(day, (current) => {
        const meals = (Array.isArray(current.meals) ? current.meals : []).filter((item) => item.id !== `menu-${slot}`);
        if (next === "si") {
          meals.push({
            id: `menu-${slot}`, title: mealTitle(meal), source: "menu",
            calories: Math.round(totals.kcal), protein: round1(totals.protein), carbs: round1(totals.carbs), fat: round1(totals.fat), fiber: round1(totals.fiber),
            vitaminC: 0, calcium: 0, iron: 0, vegetableServings: 0,
            consumedAt: day === ctx.today() ? new Date().toISOString() : new Date(`${day}T12:00:00`).toISOString(),
          });
        }
        return { meals, menuDone: { ...(current.menuDone || {}), [slot]: next } };
      });
    } catch {
      ctx.toast("No se ha podido guardar. Revisa tu conexión.", "!");
    } finally {
      busy = false;
      render();
    }
  }

  function mealCard(week, day, slot, { detail = true } = {}) {
    const meal = week.meals?.[weekdayIndex(day)]?.[slot.id];
    if (!hasMeal(meal)) return null;
    const current = dayDoc(day).menuDone?.[slot.id];
    const recipe = meal.recipe ? recipeBySlug(meal.recipe) : null;
    return el("article", { class: `menu-meal${current ? ` marked mark-${current}` : ""}` },
      el("div", { class: "menu-meal-text" },
        el("small", { text: slot.label }),
        el("strong", { text: mealTitle(meal) }),
        detail && meal.foods?.length ? el("ul", {}, meal.foods.map((item) => el("li", {}, foodById(item.id)?.name || "", el("span", { text: amountText(item) })))) : null,
        meal.note ? el("p", { class: "menu-note", text: meal.note }) : null,
        recipe ? el("a", { href: `/app/?recipe=${recipeSlug(recipe.title)}`, class: "menu-recipe", text: "Ver la receta con mis cantidades", onclick: (event) => { event.preventDefault(); ctx.openRecipe(meal.recipe); } }) : null),
      day <= ctx.today() ? el("div", { class: "menu-marks", role: "group", ariaLabel: `${slot.label}: ¿la has hecho?` },
        MARKS.map((item) => el("button", {
          type: "button", class: current === item.id ? "active" : "", "aria-pressed": String(current === item.id),
          onclick: () => mark(day, slot.id, meal, item.id),
        }, el("span", { "aria-hidden": "true", text: item.icon }), item.label))) : null);
  }

  function renderToday() {
    const week = weeks()[mondayId()];
    const cards = week ? SLOTS.map((slot) => mealCard(week, ctx.today(), slot, { detail: false })).filter(Boolean) : [];
    todayBox.classList.toggle("hidden", !cards.length);
    if (!cards.length) return;
    const done = SLOTS.filter((slot) => dayDoc(ctx.today()).menuDone?.[slot.id] === "si" && hasMeal(week.meals?.[weekdayIndex(ctx.today())]?.[slot.id])).length;
    fill(todayBox,
      el("div", { class: "section-title" },
        el("div", {}, el("p", { class: "eyebrow", text: "Tu menú" }), el("h2", { text: "Hoy te toca" })),
        el("span", { class: "recipe-target-badge", text: `${done} de ${cards.length} hechas` })),
      el("div", { class: "menu-meals" }, cards),
      el("button", { type: "button", class: "button secondary", text: "Ver la semana y la compra", onclick: () => { selectedWeek = null; selectedDay = null; render(); ctx.goToWeek(); } }));
  }

  function renderWeek() {
    const available = Object.keys(weeks()).filter((start) => start >= addDays(mondayId(), -28)).sort();
    const current = mondayId();
    if (!selectedWeek || !available.includes(selectedWeek)) selectedWeek = available.includes(current) ? current : available.find((start) => start > current) || null;
    weekBox.classList.toggle("hidden", !selectedWeek);
    if (!selectedWeek) return;
    const week = weeks()[selectedWeek];
    if (!selectedDay || mondayId(new Date(`${selectedDay}T12:00:00`)) !== selectedWeek) selectedDay = selectedWeek === current ? ctx.today() : selectedWeek;
    const index = available.indexOf(selectedWeek);
    const move = (start) => () => { selectedWeek = start; selectedDay = null; render(); };
    const stats = adherence(week, ctx.days(), ctx.today());
    const meals = SLOTS.map((slot) => mealCard(week, selectedDay, slot)).filter(Boolean);
    fill(weekBox,
      el("div", { class: "section-title menu-week-head" },
        el("div", {}, el("p", { class: "eyebrow", text: "Mi menú" }), el("h2", { text: weekLabel(selectedWeek) })),
        el("div", { class: "menu-week-nav" },
          el("button", { type: "button", class: "round-button", ariaLabel: "Semana anterior", text: "‹", disabled: index <= 0, onclick: move(available[index - 1]) }),
          el("button", { type: "button", class: "round-button", ariaLabel: "Semana siguiente", text: "›", disabled: index >= available.length - 1, onclick: move(available[index + 1]) }))),
      week.note ? el("p", { class: "menu-week-note", text: week.note }) : null,
      el("div", { class: "plan-levels menu-view", role: "group", ariaLabel: "Qué ver" },
        el("button", { type: "button", class: shopping ? "" : "active", text: "Menú", onclick: () => { shopping = false; render(); } }),
        el("button", { type: "button", class: shopping ? "active" : "", text: "Lista de la compra", onclick: () => { shopping = true; render(); } })),
      ...(shopping ? [renderShopping(week)] : [
        el("div", { class: "menu-days", role: "group", ariaLabel: "Día de la semana" }, DAYS.map((name, dayIndex) => {
          const id = addDays(selectedWeek, dayIndex);
          return el("button", { type: "button", class: `${id === selectedDay ? "active" : ""}${id === ctx.today() ? " today" : ""}`, ariaLabel: name, "aria-pressed": String(id === selectedDay), onclick: () => { selectedDay = id; render(); } },
            el("small", { text: DAY_LETTERS[dayIndex] }), el("strong", { text: String(Number(id.slice(8))) }));
        })),
        meals.length ? el("div", { class: "menu-meals" }, meals) : el("p", { class: "empty-state", text: "Este día no tiene menú." }),
      ]),
      el("div", { class: "menu-foot" },
        stats.planned ? el("p", { text: `Esta semana: ${stats.done} de ${stats.planned} comidas hechas.` }) : el("p", { text: "Marca cada comida cuando la hagas." }),
        el("button", { type: "button", class: "button ghost", text: "Imprimir o guardar en PDF", onclick: () => printWeek(week, ctx.userData()?.profile?.name) })));
  }

  function renderShopping(week) {
    const key = `pp-compra-${ctx.uid()}-${week.start}`;
    let bought = [];
    try { bought = JSON.parse(localStorage.getItem(key)) || []; } catch { /* sin almacenamiento, la lista empieza vacía */ }
    const groups = shoppingList(week, ctx.target());
    if (!groups.length) return el("p", { class: "empty-state", text: "Este menú no tiene cantidades para hacer la lista." });
    return el("div", { class: "shopping" },
      el("p", { class: "section-copy", text: "Lo que suma tu menú de la semana, para una persona. Donde el menú pesa el alimento ya cocinado, compra un poco más." }),
      el("div", { class: "shopping-groups" }, groups.map((group) => el("section", {},
        el("h3", { text: group.label }),
        group.note ? el("small", { text: group.note }) : null,
        group.items.map((item) => el("label", {},
          el("input", {
            type: "checkbox", checked: bought.includes(item.id),
            onchange: (event) => {
              bought = event.target.checked ? [...bought, item.id] : bought.filter((id) => id !== item.id);
              try { localStorage.setItem(key, JSON.stringify(bought)); } catch { /* no pasa nada */ }
            },
          }),
          el("span", { text: item.name }), el("strong", { text: item.amount })))))));
  }

  /* ---------- Revisión ---------- */
  function renderCheckin() {
    if (!ctx.hasCare()) { checkinBox.classList.add("hidden"); return; }
    const last = checkinsFrom(ctx.days())[0];
    const every = CHECKIN_DAYS[ctx.userData()?.reviewFrequency] || 7;
    const dueDay = last ? addDays(last.day, every) : ctx.today();
    const due = ctx.today() >= dueDay;
    // Si se está rellenando, no se repinta: se perdería lo escrito.
    if (checkinOpen && checkinBox.querySelector("form")) return;
    checkinBox.classList.remove("hidden");
    checkinBox.classList.toggle("checkin-due", due);
    if (!due) {
      const format = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });
      fill(checkinBox,
        el("p", { class: "eyebrow", text: "Tu revisión" }),
        el("p", { class: "checkin-sent" }, el("strong", { text: "Enviada. " }), `La siguiente, el ${format.format(new Date(`${dueDay}T12:00:00`))}.`));
      return;
    }
    fill(checkinBox,
      el("div", {}, el("p", { class: "eyebrow", text: "Tu revisión" }), el("h2", { text: "¿Cómo ha ido?" }),
        el("p", { class: "section-copy", text: "Cinco preguntas, un minuto. Con esto ajustamos tu próximo menú." })),
      el("button", { type: "button", class: "button primary", text: "Rellenar mi revisión", onclick: openCheckin }));
  }

  function openCheckin() {
    checkinOpen = true;
    const needsConsent = !ctx.userData()?.checkinConsent?.accepted;
    const message = el("p", { class: "form-message hidden", role: "status" });
    const submit = el("button", { type: "submit", class: "button primary", text: "Enviar revisión" });
    const form = el("form", { class: "checkin-form", novalidate: true },
      CHECKIN_QUESTIONS.map((question) => el("fieldset", {},
        el("legend", { text: question.label }),
        el("div", { class: "checkin-scale" }, [1, 2, 3, 4, 5].map((value) => el("label", {},
          el("input", { type: "radio", name: question.id, value: String(value) }), el("span", { text: String(value) })))),
        el("div", { class: "checkin-ends" }, el("small", { text: question.low }), el("small", { text: question.high })))),
      el("label", { class: "field" }, el("span", { text: "Peso (kg), si te has pesado" }), el("input", { type: "number", name: "peso", inputMode: "decimal", min: "30", max: "350", step: "0.1", placeholder: "Opcional" })),
      el("label", { class: "field" }, el("span", { text: "¿Qué ha ido bien?" }), el("textarea", { name: "bien", rows: 2, maxLength: 600 })),
      el("label", { class: "field" }, el("span", { text: "¿Qué te ha costado más?" }), el("textarea", { name: "dificil", rows: 2, maxLength: 600 })),
      needsConsent ? el("label", { class: "consent-row" }, el("input", { type: "checkbox", name: "consent" }),
        el("span", { text: "Doy mi consentimiento expreso para guardar estas respuestas (datos de salud) y que las vea mi profesional." })) : null,
      message,
      el("div", { class: "form-actions" }, submit, el("button", { type: "button", class: "button ghost", text: "Ahora no", onclick: () => { checkinOpen = false; checkinBox.replaceChildren(); render(); } })));
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const fail = (text) => { message.textContent = text; message.className = "form-message error"; };
      if (CHECKIN_QUESTIONS.some((question) => !data.get(question.id))) { fail("Contesta las cinco preguntas, del 1 al 5."); return; }
      if (needsConsent && !data.get("consent")) { fail("Marca la casilla del consentimiento para poder guardar tus respuestas."); return; }
      const weight = Number(data.get("peso"));
      if (data.get("peso") && !(weight >= 30 && weight <= 350)) { fail("Revisa el peso: tiene que estar entre 30 y 350 kg."); return; }
      submit.disabled = true;
      submit.textContent = "Enviando…";
      try {
        if (needsConsent) await ctx.saveUser({ checkinConsent: { accepted: true, acceptedAt: new Date().toISOString() } });
        const checkin = { sentAt: Date.now(), bien: String(data.get("bien")).trim(), dificil: String(data.get("dificil")).trim() };
        CHECKIN_QUESTIONS.forEach((question) => { checkin[question.id] = Number(data.get(question.id)); });
        if (data.get("peso")) {
          checkin.peso = weight;
          await ctx.saveWeight(ctx.today(), weight);
        }
        await ctx.saveDay(ctx.today(), () => ({ checkin }));
        checkinOpen = false;
        checkinBox.replaceChildren();
        renderCheckin();
        ctx.toast("Revisión enviada. ¡Gracias!");
      } catch {
        fail("No se ha podido enviar. Revisa tu conexión e inténtalo de nuevo.");
        submit.disabled = false;
        submit.textContent = "Enviar revisión";
      }
    });
    fill(checkinBox, el("div", {}, el("p", { class: "eyebrow", text: "Tu revisión" }), el("h2", { text: "¿Cómo ha ido?" })), form);
    checkinBox.classList.add("open");
  }

  function render() {
    if (!ctx.userData()) return;
    renderToday();
    renderWeek();
    if (!checkinOpen) checkinBox.classList.remove("open");
    renderCheckin();
  }

  return { render, reset() { selectedDay = null; selectedWeek = null; shopping = false; checkinOpen = false; checkinBox.replaceChildren(); } };
}

const round1 = (value) => Math.round(value * 10) / 10;
