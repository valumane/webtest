"use strict";

const main = document.querySelector("#main");
const groups = [
  ["all", "Tous"],
  ["cibles", "Quiz ciblés"],
  ["mixtes", "Série mixte"],
  ["supplementaires", "Série 300 questions"],
  ["recents", "Nouvelle série"],
];
const themeIcons = { blanc: "✓", "theme-01": "</>", "theme-02": "↔", "theme-03": "{ }",
  "theme-04": "●", "theme-05": "▦" };
const letters = ["A", "B", "C"];
const pageSize = 9;
const catalog = { group: "all", query: "", limit: pageSize };
const attempts = new Map();
const numberFormat = new Intl.NumberFormat("fr-FR");
let quizzes;
let quizzesById;

const get = (id) => document.getElementById(id);

function show(templateId) {
  main.replaceChildren(get(templateId).content.cloneNode(true));
}

function create(tag, className, value) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = value;
  return element;
}

function storageKey(quiz) {
  return `quiz-web:v2:${quiz.id}`;
}

function attemptFor(quiz) {
  if (attempts.has(quiz.id)) return attempts.get(quiz.id);
  const total = quiz.questions.length;
  let saved;
  try {
    const stored = localStorage.getItem(storageKey(quiz));
    saved = JSON.parse(stored ?? localStorage.getItem(`quiz-web:v1:${quiz.id}`));
    if (stored === null && Array.isArray(saved?.answers)) {
      const { legacyQuestionIndexes } = quiz;
      const { answers, index } = saved;
      saved.answers = legacyQuestionIndexes
        ? legacyQuestionIndexes.filter((position) => position < answers.length).map((position) => answers[position])
        : answers.slice(0, total);
      if (legacyQuestionIndexes && Number.isInteger(index) && index >= 0) {
        saved.index = legacyQuestionIndexes.filter((position) => position < index).length;
      }
    }
  } catch {
    // Keep the site playable when browser storage is unavailable.
  }
  const answers = Array.isArray(saved?.answers) ? saved.answers : [];
  const valid = answers.length <= total && answers.every((answer) => letters[answer] && Number.isInteger(answer));
  const attempt = valid ? {
    answers,
    index: Number.isInteger(saved?.index) && saved.index >= 0
      ? Math.min(saved.index, answers.length, total - 1)
      : Math.min(answers.length, total - 1),
    complete: saved?.complete === true && answers.length === total,
  } : { answers: [], index: 0, complete: false };
  attempts.set(quiz.id, attempt);
  return attempt;
}

function saveAttempt(quiz, attempt) {
  attempts.set(quiz.id, attempt);
  try {
    localStorage.setItem(storageKey(quiz), JSON.stringify(attempt));
  } catch {
    // Progress is still available in memory for the current visit.
  }
}

function quizHash(quiz) {
  return `#quiz/${quiz.id}`;
}

function countText(count, singular, plural) {
  return `${numberFormat.format(count)} ${count === 1 ? singular : plural}`;
}

function normalize(value) {
  return value.toLocaleLowerCase("fr").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function filteredQuizzes() {
  const query = normalize(catalog.query.trim()).replace(/\s+/g, " ");
  const numeric = query.match(/^(?:quiz )?(\d{1,3})$/);
  const padded = numeric?.[1].padStart(3, "0");
  return quizzes.filter((quiz) => {
    if (catalog.group !== "all" && catalog.group !== quiz.group) return false;
    return quiz.id === padded || normalize(`${quiz.title} ${quiz.subtitle}`).includes(query);
  });
}

function renderCards() {
  const matches = filteredQuizzes();
  const visible = matches.slice(0, catalog.limit);
  const list = get("quiz-list");
  const cards = visible.map((quiz) => {
    const card = get("card-template").content.firstElementChild.cloneNode(true);
    const attempt = attemptFor(quiz);
    const meta = attempt.complete ? "Terminé" : attempt.answers.length
      ? `${attempt.answers.length}/${quiz.questions.length} répondues`
      : `${quiz.questions.length} questions`;
    card.href = quizHash(quiz);
    card.dataset.group = quiz.group;
    card.querySelector(".card-icon").textContent = themeIcons[quiz.id] ?? quiz.id;
    card.querySelector(".card-category").textContent = quiz.subtitle;
    card.querySelector(".card-title").textContent = quiz.title;
    card.querySelector(".card-meta").textContent = meta;
    return card;
  });
  list.replaceChildren(...cards);
  get("match-count").textContent = matches.length
    ? countText(matches.length, "quiz disponible", "quiz disponibles")
    : "Aucun quiz trouvé. Essaie un autre thème ou numéro.";
  get("show-more").hidden = visible.length >= matches.length;
}

function renderCatalog(jump) {
  show("catalog-template");
  document.title = "Quiz Web · Révision interactive";
  get("total-quizzes").textContent = numberFormat.format(quizzes.length);
  get("total-questions").textContent = numberFormat.format(
    quizzes.reduce((total, quiz) => total + quiz.questions.length, 0)
  );
  get("total-completed").textContent = numberFormat.format(
    quizzes.filter((quiz) => attemptFor(quiz).complete).length
  );
  const featured = attemptFor(quizzesById.get("blanc"));
  get("featured-quiz").textContent = featured.complete ? "Voir le résultat du quiz blanc"
    : featured.answers.length ? "Reprendre le quiz blanc" : "Commencer le quiz blanc";
  get("random-quiz").addEventListener("click", () => {
    const quiz = quizzes[Math.floor(Math.random() * quizzes.length)];
    location.hash = quizHash(quiz);
  });

  const filters = groups.map(([value, name]) => {
    const button = create("button", "filter", name);
    button.type = "button";
    button.setAttribute("aria-pressed", String(value === catalog.group));
    button.addEventListener("click", () => {
      catalog.group = value;
      catalog.limit = pageSize;
      filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
      renderCards();
    });
    return button;
  });
  get("filters").replaceChildren(...filters);

  const search = get("quiz-search");
  search.value = catalog.query;
  search.addEventListener("input", () => {
    catalog.query = search.value;
    catalog.limit = pageSize;
    renderCards();
  });
  get("show-more").addEventListener("click", () => {
    const previousLimit = catalog.limit;
    catalog.limit += pageSize;
    renderCards();
    get("quiz-list").children[previousLimit]?.focus();
  });
  renderCards();

  if (jump) {
    get("catalog-title").focus({ preventScroll: true });
    get("catalogue").scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

function updateProgress(quiz, attempt) {
  const total = quiz.questions.length;
  const answered = attempt.answers.length;
  get("progress-label").textContent = `${answered} / ${total} répondues`;
  const bar = get("quiz-progress");
  bar.max = total;
  bar.value = answered;
  const steps = quiz.questions.map((_, index) => {
    const status = index === attempt.index ? "current" : index < answered ? "answered" : "";
    return create("span", status, index + 1);
  });
  get("progress-grid").replaceChildren(...steps);
}

function renderQuestion(quiz, attempt, focusFeedback = false) {
  show("quiz-template");
  document.title = `${quiz.title} · Quiz Web`;
  const question = quiz.questions[attempt.index];
  const choice = attempt.answers[attempt.index];
  const answered = choice !== undefined;
  const last = attempt.index === quiz.questions.length - 1;
  get("quiz-category").textContent = quiz.subtitle;
  get("quiz-title").textContent = quiz.title;
  get("question-number").textContent = `Question ${attempt.index + 1} sur ${quiz.questions.length}`;
  get("question-title").textContent = question.prompt;
  updateProgress(quiz, attempt);

  const options = question.options.map((text, index) => {
    const option = get("option-template").content.firstElementChild.cloneNode(true);
    const radio = option.querySelector("input");
    const status = option.querySelector(".option-status");
    radio.value = index;
    radio.disabled = answered;
    radio.checked = choice === index;
    option.querySelector(".option-letter").textContent = letters[index];
    option.querySelector(".option-text").textContent = text;
    if (answered && index === question.answer) {
      option.classList.add("correct");
      status.textContent = "Bonne réponse";
    } else if (answered && index === choice) {
      option.classList.add("incorrect");
      status.textContent = "Ta réponse";
    }
    return option;
  });
  get("options").replaceChildren(...options);

  if (answered) {
    const correct = choice === question.answer;
    const feedback = get("feedback");
    feedback.hidden = false;
    feedback.classList.toggle("incorrect", !correct);
    get("feedback-title").textContent = correct ? "Bonne réponse !" : `Bonne réponse : ${letters[question.answer]}`;
    get("feedback-text").textContent = question.explanation;
    get("validate").hidden = true;
    const next = get("next-question");
    next.hidden = false;
    next.textContent = last ? "Voir mon score" : "Question suivante";
    next.addEventListener("click", () => {
      if (last) {
        attempt.complete = true;
        saveAttempt(quiz, attempt);
        renderResult(quiz, attempt);
      } else {
        attempt.index += 1;
        saveAttempt(quiz, attempt);
        renderQuestion(quiz, attempt);
      }
    });
  } else {
    const form = get("answer-form");
    const validate = get("validate");
    form.addEventListener("change", () => { validate.disabled = false; });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const answer = new FormData(form).get("answer");
      if (answer === null || !letters[answer]) return;
      attempt.answers[attempt.index] = Number(answer);
      saveAttempt(quiz, attempt);
      renderQuestion(quiz, attempt, true);
    });
  }

  if (focusFeedback) {
    get("feedback").focus();
  } else {
    window.scrollTo(0, 0);
    get("question-title").focus({ preventScroll: true });
  }
}

function renderReview(quiz, attempt) {
  const entries = quiz.questions.map((question, index) => {
    const answer = attempt.answers[index];
    const correct = answer === question.answer;
    const details = create("details", "", "");
    const summary = create("summary", "", `${index + 1}. ${question.prompt}`);
    const mark = create("span", correct ? "review-mark" : "review-mark incorrect", correct ? "✓" : "✕");
    mark.setAttribute("aria-label", correct ? "Correct" : "Incorrect");
    summary.append(" ", mark);
    const copy = create("div", "review-copy", "");
    if (!correct) copy.append(create("p", "", `Ta réponse : ${question.options[answer]}`));
    copy.append(
      create("p", "", `Bonne réponse : ${question.options[question.answer]}`),
      create("p", "", question.explanation)
    );
    details.append(summary, copy);
    return details;
  });
  get("review-list").replaceChildren(...entries);
}

function renderResult(quiz, attempt) {
  show("result-template");
  document.title = `Résultat · ${quiz.title} · Quiz Web`;
  const total = quiz.questions.length;
  const correct = quiz.questions.filter((question, index) => question.answer === attempt.answers[index]).length;
  get("result-quiz").textContent = quiz.title;
  get("score").textContent = `${correct} / ${total}`;
  get("score-text").textContent = countText(correct, "bonne réponse", "bonnes réponses");
  get("retry-quiz").addEventListener("click", () => {
    const restart = { answers: [], index: 0, complete: false };
    saveAttempt(quiz, restart);
    renderQuestion(quiz, restart);
  });
  renderReview(quiz, attempt);
  window.scrollTo(0, 0);
  get("result-title").focus({ preventScroll: true });
}

function route() {
  const hash = location.hash;
  if (!hash || hash === "#catalogue") {
    renderCatalog(hash === "#catalogue");
    return;
  }
  const quiz = quizzesById.get(hash.match(/^#quiz\/(.+)$/)?.[1]);
  if (!quiz) {
    history.replaceState(null, "", "#catalogue");
    renderCatalog(true);
    return;
  }
  const attempt = attemptFor(quiz);
  if (attempt.complete) {
    renderResult(quiz, attempt);
  } else {
    renderQuestion(quiz, attempt);
  }
}

async function start() {
  try {
    const response = await fetch("./quizzes.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    quizzes = await response.json();
    quizzesById = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
  } catch {
    get("notice").replaceChildren(create("p", "", "Le catalogue n’a pas pu être chargé."));
    const retry = create("button", "button button-secondary", "Réessayer");
    retry.type = "button";
    retry.addEventListener("click", () => location.reload());
    get("notice").append(retry);
    return;
  }
  window.addEventListener("hashchange", route);
  route();
}

start();
