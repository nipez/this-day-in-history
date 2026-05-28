/**
 * This Day in History — visual prototype
 * Loads content from /content/events.yaml when served over HTTP.
 */

const STORAGE_KEY = "tdih_streak_v1";
const ENTITLEMENT_KEY = "tdih_entitlement_v1";

const THEME_LABELS = {
  science: "Science & Discovery",
  courage: "Courage & Rights",
  invention: "Inventions",
  world: "World Events",
  arts: "Arts & Culture",
};

const THEME_ICONS = {
  science: "🔭",
  courage: "✊",
  invention: "💡",
  world: "🌍",
  arts: "🎨",
};

let events = {};
let currentEvent = null;
let storyStep = 0;
let quizScore = 0;
let quizAnswered = 0;
let quizTotal = 0;
let orderItems = [];

const screens = {
  home: document.getElementById("screen-home"),
  story: document.getElementById("screen-story"),
  quiz: document.getElementById("screen-quiz"),
  reward: document.getElementById("screen-reward"),
  paywall: document.getElementById("screen-paywall"),
};



function getEntitlement() {
  try {
    return localStorage.getItem(ENTITLEMENT_KEY) || "free";
  } catch {
    return "free";
  }
}

function setEntitlement(plan) {
  localStorage.setItem(ENTITLEMENT_KEY, plan);
  updatePlusUI();
}

function updatePlusUI() {
  const isPlus = getEntitlement() === "plus";
  const btn = document.getElementById("btn-explore-calendar");
  if (btn) {
    btn.textContent = isPlus
      ? "📅 Open full calendar"
      : "📅 Explore history calendar";
  }
}

function renderCalendarTeaser() {
  const el = document.getElementById("calendar-teaser");
  if (!el) return;
  el.innerHTML = "";
  const today = new Date().getDate();
  const isPlus = getEntitlement() === "plus";
  for (let d = 1; d <= 14; d++) {
    const cell = document.createElement("div");
    cell.className = "cal-day";
    cell.textContent = String(d);
    if (d === today) cell.classList.add("today");
    if (!isPlus && d !== today) cell.classList.add("locked");
    el.appendChild(cell);
  }
}

function showPaywall() {
  renderCalendarTeaser();
  showScreen("paywall");
}

function simulateTrialStart() {
  setEntitlement("plus");
  alert(
    "Prototype: Family Plus unlocked!\n\nIn the real app, this opens Apple/Google checkout — not a web card form."
  );
  showScreen("home");
}

function simulateRestore() {
  const had = getEntitlement() === "plus";
  setEntitlement("plus");
  alert(
    had
      ? "Prototype: Purchases restored (already Plus)."
      : "Prototype: Restore found Family Plus subscription."
  );
}

function showScreen(name) {
  Object.values(screens).forEach((el) => el?.classList.remove("active"));
  screens[name]?.classList.add("active");
}

function formatDate(d) {
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function dateKey(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${m}-${day}`;
}

function getStreak() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveStreak(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateStreakUI() {
  const { count = 0 } = getStreak();
  const el = document.getElementById("streak-count");
  if (el) el.textContent = String(count);
}

function completeDay() {
  const today = dateKey(new Date());
  const data = getStreak();
  if (data.lastDate === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = dateKey(yesterday);
  data.count = data.lastDate === yKey ? (data.count || 0) + 1 : 1;
  data.lastDate = today;
  saveStreak(data);
  updateStreakUI();
}

async function loadEvents() {
  try {
    const yamlUrl = new URL("../content/events.yaml", window.location.href).href;
    const res = await fetch(yamlUrl);
    if (!res.ok) throw new Error("fetch failed");
    const text = await res.text();
    const parsed = jsyaml.load(text);
    events = parsed.events || {};
    return true;
  } catch (e) {
    console.warn("YAML load failed, using embedded fallback:", e);
    events = FALLBACK_EVENTS;
    return false;
  }
}

function pickTodayEvent() {
  const key = dateKey(new Date());
  return events[key] || events.default;
}

function renderHome() {
  const ev = currentEvent;
  const today = new Date();

  document.getElementById("hero-date").textContent = formatDate(today);
  document.getElementById("hero-year").textContent = String(ev.year);
  document.getElementById("hero-title").textContent = ev.title_kid;
  document.getElementById("hero-tagline").textContent = ev.summary_30s.slice(0, 90) + "…";

  const visual = document.getElementById("hero-visual");
  visual.className = "hero-visual theme-" + (ev.theme || "world");

  const badge = document.getElementById("theme-badge");
  badge.textContent = THEME_LABELS[ev.theme] || ev.theme;
}

function renderStory() {
  storyStep = 0;
  const ev = currentEvent;
  document.getElementById("story-summary").textContent = ev.summary_30s;
  document.getElementById("map-label").textContent = ev.map?.label || "Somewhere in history";

  const factsEl = document.getElementById("fact-list");
  factsEl.innerHTML = "";
  (ev.wow_facts || []).forEach((fact, i) => {
    const li = document.createElement("li");
    li.className = "fact-item";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fact-btn";
    btn.textContent = `✨ Tap for Wow Fact #${i + 1}`;
    btn.addEventListener("click", () => {
      btn.textContent = fact;
      btn.classList.add("revealed");
      updateStoryProgress();
    });
    li.appendChild(btn);
    factsEl.appendChild(li);
  });

  document.getElementById("facts-panel").classList.add("hidden");
  document.getElementById("story-next-label").textContent = "Next: Wow Facts!";
  updateStoryProgress();
}

function updateStoryProgress() {
  const fill = document.getElementById("story-progress-fill");
  const pct = storyStep === 0 ? 33 : storyStep === 1 ? 66 : 100;
  fill.style.width = pct + "%";
}

function onStoryNext() {
  if (storyStep === 0) {
    storyStep = 1;
    document.getElementById("facts-panel").classList.remove("hidden");
    document.getElementById("story-next-label").textContent = "Ready to Play!";
    updateStoryProgress();
    return;
  }
  showScreen("quiz");
  renderQuiz();
}

function renderQuiz() {
  const ev = currentEvent;
  const quiz = ev.quiz;
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  quizScore = 0;
  quizAnswered = 0;
  quizTotal = 0;

  document.getElementById("quiz-submit").classList.add("hidden");

  if (quiz.type === "true_false") {
    quizTotal = quiz.statements.length;
    document.getElementById("quiz-prompt").textContent = "True or tricky? Tap each statement.";
    const opts = document.createElement("div");
    opts.className = "quiz-options";
    quiz.statements.forEach((st, idx) => {
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.gap = "0.5rem";
      row.style.marginBottom = "0.5rem";

      ["True", "False"].forEach((label) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.style.flex = "1";
        btn.textContent = label;
        const userSaysTrue = label === "True";
        btn.addEventListener("click", () => {
          if (btn.disabled) return;
          row.querySelectorAll("button").forEach((b) => (b.disabled = true));
          const correct =
            (st.correct && userSaysTrue) || (!st.correct && !userSaysTrue);
          btn.classList.add(correct ? "correct" : "wrong");
          if (correct) quizScore++;
          quizAnswered++;
          checkQuizDone();
        });
        row.appendChild(btn);
      });

      const q = document.createElement("p");
      q.style.margin = "0 0 0.35rem";
      q.style.fontWeight = "700";
      q.textContent = st.text;
      const wrap = document.createElement("div");
      wrap.style.marginBottom = "1rem";
      wrap.appendChild(q);
      wrap.appendChild(row);
      opts.appendChild(wrap);
    });
    container.appendChild(opts);
  } else if (quiz.type === "order") {
    document.getElementById("quiz-prompt").textContent = "Put these in order (drag or tap arrows)";
    orderItems = [...quiz.items].sort(() => Math.random() - 0.5);
    renderOrderList(container);
    document.getElementById("quiz-submit").classList.remove("hidden");
  } else if (quiz.type === "timeline") {
    document.getElementById("quiz-prompt").textContent = "Which happened first?";
    const opts = document.createElement("div");
    opts.className = "quiz-options";
    const correctYear = Math.min(...quiz.years);
    quiz.labels.forEach((label, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = `${quiz.years[i]} — ${label}`;
      btn.addEventListener("click", () => {
        opts.querySelectorAll("button").forEach((b) => (b.disabled = true));
        const ok = quiz.years[i] === correctYear;
        btn.classList.add(ok ? "correct" : "wrong");
        if (ok) quizScore = 1;
        setTimeout(finishQuiz, 600);
      });
      opts.appendChild(btn);
    });
    container.appendChild(opts);
  } else if (quiz.type === "match") {
    document.getElementById("quiz-prompt").textContent = "Match the person to their role!";
    const opts = document.createElement("div");
    opts.className = "quiz-options";
    quiz.pairs.forEach((pair) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = `${pair.left} → ${pair.right}`;
      btn.addEventListener("click", () => {
        btn.classList.add("correct");
        quizScore++;
        if (quizScore >= quiz.pairs.length) setTimeout(finishQuiz, 400);
      });
      opts.appendChild(btn);
    });
    container.appendChild(opts);
  }
}

function renderOrderList(container) {
  container.innerHTML = "";
  const list = document.createElement("div");
  list.className = "order-list";
  list.id = "order-list";

  orderItems.forEach((text, i) => {
    const item = document.createElement("div");
    item.className = "order-item";
    item.draggable = true;
    item.dataset.text = text;
    item.innerHTML = `<span class="num">${i + 1}</span><span>${text}</span>`;

    item.addEventListener("dragstart", () => item.classList.add("dragging"));
    item.addEventListener("dragend", () => item.classList.remove("dragging"));
    item.addEventListener("dragover", (e) => e.preventDefault());
    item.addEventListener("drop", (e) => {
      e.preventDefault();
      const dragging = list.querySelector(".dragging");
      if (dragging && dragging !== item) {
        const items = [...list.children];
        const from = items.indexOf(dragging);
        const to = items.indexOf(item);
        if (from < to) item.after(dragging);
        else item.before(dragging);
        renumberOrder(list);
      }
    });

    list.appendChild(item);
  });

  container.appendChild(list);
  renumberOrder(list);
}

function renumberOrder(list) {
  [...list.children].forEach((el, i) => {
    el.querySelector(".num").textContent = String(i + 1);
  });
  orderItems = [...list.children].map((el) => el.dataset.text);
}

function checkQuizDone() {
  if (quizAnswered >= quizTotal && quizTotal > 0) setTimeout(finishQuiz, 500);
}

function submitOrderQuiz() {
  const correct = currentEvent.quiz.items;
  const ok = orderItems.every((t, i) => t === correct[i]);
  quizScore = ok ? 1 : 0;
  finishQuiz();
}

function finishQuiz() {
  completeDay();
  const ev = currentEvent;
  document.getElementById("reward-title").textContent =
    quizScore > 0 ? "History High-Five! 🙌" : "Great effort, explorers!";
  document.getElementById("stamp-icon").textContent = THEME_ICONS[ev.theme] || "📜";
  document.getElementById("stamp-label").textContent = THEME_LABELS[ev.theme] || "History";
  document.getElementById("team-score").textContent = String(quizScore);
  showScreen("reward");
}

const FALLBACK_EVENTS = {
  "05-28": {
    title_kid: "The day a famous orange bridge opened!",
    year: 1937,
    theme: "invention",
    summary_30s:
      "The Golden Gate Bridge opened to pedestrians on May 27, 1937, in San Francisco. The next day, May 28, cars rolled across for the first time.",
    wow_facts: [
      "It's painted 'International Orange' so ships can see it in fog.",
      "The bridge spans about 1.7 miles over the Golden Gate strait.",
      "Construction took about four years during the Great Depression.",
    ],
    map: { label: "San Francisco, California" },
    quiz: {
      type: "order",
      items: [
        "Towers rise from the water",
        "Cables are spun across the strait",
        "The deck opens to traffic",
      ],
    },
  },
  default: {
    title_kid: "The day explorers reached the South Pole!",
    year: 1911,
    theme: "science",
    summary_30s:
      "Norwegian explorer Roald Amundsen's team reached the South Pole in 1911.",
    wow_facts: ["Antarctica is the coldest continent on Earth."],
    map: { label: "South Pole, Antarctica" },
    quiz: {
      type: "true_false",
      statements: [
        { text: "Amundsen reached the South Pole in 1911.", correct: true },
        { text: "The South Pole is hot year-round.", correct: false },
      ],
    },
  },
};

function init() {
  document.getElementById("btn-start-story")?.addEventListener("click", () => {
    showScreen("story");
    renderStory();
  });

  document.getElementById("btn-story-back")?.addEventListener("click", () => {
    showScreen("home");
  });

  document.getElementById("btn-story-next")?.addEventListener("click", onStoryNext);
  document.getElementById("btn-skip-quiz")?.addEventListener("click", () => {
    quizScore = 0;
    finishQuiz();
  });
  document.getElementById("quiz-submit")?.addEventListener("click", submitOrderQuiz);
  document.getElementById("btn-home-again")?.addEventListener("click", () => {
    showScreen("home");
    renderHome();
  });

  loadEvents().then(() => {
    currentEvent = pickTodayEvent();
    renderHome();
    updateStreakUI();
    showScreen("home");
  });
}

init();
