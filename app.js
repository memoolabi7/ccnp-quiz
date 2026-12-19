const questions = (window.QUIZ_DATA || []).concat(window.PDF_QUIZ_DATA || []);
let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

const views = {
  home: document.getElementById("homeView"),
  quiz: document.getElementById("quizView"),
  bank: document.getElementById("bankView")
};

function showView(name) {
  Object.entries(views).forEach(([key, el]) => el.classList.toggle("active", key === name));
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});
document.getElementById("homeBtn").addEventListener("click", () => showView("home"));

document.getElementById("questionCount").textContent = questions.length;

document.querySelectorAll("#lengthOptions button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#lengthOptions button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  const part = document.getElementById("partSelect").value;
  const length = document.querySelector("#lengthOptions button.active").dataset.length;
  let pool = part === "all" ? [...questions] : questions.filter(q => q.part === part);
  pool = shuffle(pool);
  quizQuestions = length === "all" ? pool : pool.slice(0, Math.min(Number(length), pool.length));
  currentIndex = 0;
  score = 0;
  document.getElementById("quizSetup").hidden = true;
  document.getElementById("quizResult").hidden = true;
  document.getElementById("quizGame").hidden = false;
  renderQuestion();
}

document.getElementById("startQuiz").addEventListener("click", startQuiz);

function renderQuestion() {
  answered = false;
  const q = quizQuestions[currentIndex];
  document.getElementById("feedback").hidden = true;
  document.getElementById("questionPart").textContent =
    q.part === "part1" ? "الجزء الأول" : q.part === "part2" ? "الجزء الثاني" : "ملف PDF";
  document.getElementById("questionText").textContent = q.question;
  document.getElementById("counter").textContent = `${currentIndex + 1} / ${quizQuestions.length}`;
  document.getElementById("progressBar").style.width = `${((currentIndex) / quizQuestions.length) * 100}%`;

  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  q.options.forEach((option, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = `${"أبجد"[i]}. ${option}`;
    button.addEventListener("click", () => answerQuestion(option, i, button));
    answers.appendChild(button);
  });
}

function answerQuestion(option, optionIndex, button) {
  if (answered) return;
  answered = true;
  const q = quizQuestions[currentIndex];
  const correct = option === q.correct;
  if (correct) score++;

  document.querySelectorAll(".answer").forEach((el, i) => {
    el.disabled = true;
    if (q.options[i] === q.correct) el.classList.add("correct");
  });
  if (!correct) button.classList.add("wrong");

  const feedback = document.getElementById("feedback");
  const title = document.getElementById("feedbackTitle");
  title.textContent = correct ? "إجابة صحيحة ✓" : "إجابة خاطئة";
  title.className = `feedback-title ${correct ? "ok" : "no"}`;
  document.getElementById("feedbackText").textContent = q.correctExplanation;
  document.getElementById("conceptText").textContent = q.conceptExplanation;
  feedback.hidden = false;
  document.getElementById("nextQuestion").textContent = currentIndex === quizQuestions.length - 1 ? "عرض النتيجة" : "السؤال التالي ←";
  document.getElementById("progressBar").style.width = `${((currentIndex + 1) / quizQuestions.length) * 100}%`;
}

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quizGame").hidden = true;
  const result = document.getElementById("quizResult");
  result.hidden = false;
  document.getElementById("resultScore").textContent = `${score} / ${quizQuestions.length}`;
  const percent = quizQuestions.length ? score / quizQuestions.length : 0;
  document.getElementById("resultMessage").textContent = percent >= .8 ? "ممتاز! أداء قوي جداً." : percent >= .5 ? "جيد، راجع الأخطاء وحاول مرة أخرى." : "تحتاج لمراجعة المادة قبل المحاولة التالية.";
}

function resetToSetup() {
  document.getElementById("quizResult").hidden = true;
  document.getElementById("quizGame").hidden = true;
  document.getElementById("quizSetup").hidden = false;
}
document.getElementById("quitQuiz").addEventListener("click", resetToSetup);
document.getElementById("retryQuiz").addEventListener("click", startQuiz);

function renderBank() {
  const search = document.getElementById("searchQuestions").value.trim();
  const part = document.getElementById("bankPart").value;
  const needle = search.toLocaleLowerCase();
  const list = document.getElementById("bankList");
  list.innerHTML = "";
  questions.filter(q => (part === "all" || q.part === part) &&
    (!needle || [q.question, q.correct, ...q.options].join(" ").toLocaleLowerCase().includes(needle)))
    .forEach(q => {
      const details = document.createElement("details");
      details.className = "bank-item";
      const options = q.options.map(opt => `<div class="bank-option ${opt === q.correct ? "correct" : ""}">${opt === q.correct ? "✓ " : "• "}${opt}</div>`).join("");
      details.innerHTML = `<summary>${q.question}</summary><div class="bank-body"><div class="bank-options">${options}</div><div class="bank-answer"><b>الإجابة الصحيحة:</b> ${q.correct}<br>${q.correctExplanation}</div></div>`;
      list.appendChild(details);
    });
  if (!list.children.length) list.innerHTML = '<p style="color:var(--muted)">لا توجد نتائج مطابقة.</p>';
}
document.getElementById("searchQuestions").addEventListener("input", renderBank);
document.getElementById("bankPart").addEventListener("change", renderBank);
renderBank();
