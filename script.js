const deck = [
  {
    topic: "FinTech & Credit",
    question: "What does FOIR stand for in retail loan underwriting?",
    answer: "Fixed Obligation to Income Ratio — the percentage of monthly income spent on existing EMIs and fixed debt obligations.",
    options: [
      "Fixed Obligation to Income Ratio",
      "Financial Output & Interest Rate",
      "First Overdue Installment Record",
      "Federal Operational Income Reserve"
    ],
    correctIndex: 0
  },
  {
    topic: "Python",
    question: "Which Pandas method filters rows containing a specific substring?",
    answer: "df['col'].str.contains('text', case=False, na=False)",
    options: [
      "df.find_text('text')",
      "df['col'].str.contains('text')",
      "df.filter_string('text')",
      "df['col'].match_row('text')"
    ],
    correctIndex: 1
  },
  {
    topic: "Banking Ops",
    question: "What triggers a NACH Return in an Indian retail loan account?",
    answer: "An automated ECS/NACH EMI debit failing due to insufficient balance or an inactive/revoked bank mandate.",
    options: [
      "Early loan foreclosure by borrower",
      "Increase in borrower CIBIL score",
      "Failed automated EMI debit due to low balance or mandate issue",
      "KYC document renewal"
    ],
    correctIndex: 2
  },
  {
    topic: "SQL",
    question: "Which SQL clause filters aggregated groups after a GROUP BY?",
    answer: "HAVING — WHERE filters individual rows before grouping, while HAVING filters grouped results.",
    options: [
      "WHERE",
      "ORDER BY",
      "FILTER",
      "HAVING"
    ],
    correctIndex: 3
  },
  {
    topic: "AI Guardrails",
    question: "Why should deterministic Python calculate financial ratios instead of an LLM?",
    answer: "LLMs predict tokens probabilistically and can hallucinate arithmetic, whereas Python guarantees 100% auditable math accuracy.",
    options: [
      "Python runs faster than databases",
      "To prevent arithmetic hallucinations and ensure auditability",
      "LLMs cannot read CSV text",
      "Python requires no testing"
    ],
    correctIndex: 1
  },
  {
    topic: "Web Dev",
    question: "Which CSS property creates a 3D depth effect for flipping flashcards?",
    answer: "perspective (on the parent container) paired with transform-style: preserve-3d.",
    options: [
      "z-index: 999",
      "display: grid",
      "perspective & transform-style: preserve-3d",
      "overflow: hidden"
    ],
    correctIndex: 2
  }
];

// State
let currentCard = 0;
let quizIndex = 0;
let score = 0;
let streak = 0;
let timeLeft = 15;
let timerInterval = null;

// Elements
const flashcardSec = document.getElementById("flashcard-section");
const quizSec = document.getElementById("quiz-section");
const btnFlashcardMode = document.getElementById("btn-flashcard-mode");
const btnQuizMode = document.getElementById("btn-quiz-mode");

const flashcardEl = document.getElementById("flashcard");
const cardTopic = document.getElementById("card-topic");
const cardQuestion = document.getElementById("card-question");
const cardAnswer = document.getElementById("card-answer");
const cardCounter = document.getElementById("card-counter");

// Mode Switching
btnFlashcardMode.addEventListener("click", () => {
  clearInterval(timerInterval);
  btnFlashcardMode.classList.add("active");
  btnQuizMode.classList.remove("active");
  flashcardSec.classList.remove("hidden");
  quizSec.classList.add("hidden");
});

btnQuizMode.addEventListener("click", () => {
  btnQuizMode.classList.add("active");
  btnFlashcardMode.classList.remove("active");
  flashcardSec.classList.add("hidden");
  quizSec.classList.remove("hidden");
  startQuiz();
});

// Flashcard Functions
function renderCard() {
  flashcardEl.classList.remove("flipped");
  const item = deck[currentCard];
  cardTopic.textContent = item.topic;
  cardQuestion.textContent = item.question;
  cardAnswer.textContent = item.answer;
  cardCounter.textContent = `Card ${currentCard + 1} of ${deck.length}`;
}

flashcardEl.addEventListener("click", () => flashcardEl.classList.toggle("flipped"));
document.getElementById("flip-card").addEventListener("click", () => flashcardEl.classList.toggle("flipped"));

document.getElementById("prev-card").addEventListener("click", () => {
  currentCard = (currentCard - 1 + deck.length) % deck.length;
  renderCard();
});

document.getElementById("next-card").addEventListener("click", () => {
  currentCard = (currentCard + 1) % deck.length;
  renderCard();
});

// Quiz Functions
const quizCard = document.querySelector(".quiz-card");
const quizResult = document.getElementById("quiz-result");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const nextQuizBtn = document.getElementById("next-quiz-btn");
const timerEl = document.getElementById("quiz-timer");

function startQuiz() {
  quizIndex = 0;
  score = 0;
  streak = 0;
  document.getElementById("quiz-streak").textContent = "🔥 Streak: 0";
  quizCard.classList.remove("hidden");
  quizResult.classList.add("hidden");
  loadQuizQuestion();
}

function loadQuizQuestion() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timerEl.textContent = `⏱️ ${timeLeft}s`;
  nextQuizBtn.classList.add("hidden");
  quizFeedbackEl.textContent = "";

  const item = deck[quizIndex];
  document.getElementById("quiz-progress").textContent = `Question ${quizIndex + 1} of ${deck.length}`;
  quizQuestionEl.textContent = item.question;
  quizOptionsEl.innerHTML = "";

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    quizOptionsEl.appendChild(btn);
  });

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏱️ ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function handleAnswer(selectedIdx, clickedBtn) {
  clearInterval(timerInterval);
  const correctIdx = deck[quizIndex].correctIndex;
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(b => (b.disabled = true));

  if (selectedIdx === correctIdx) {
    clickedBtn.classList.add("correct");
    score++;
    streak++;
    quizFeedbackEl.textContent = "✅ Correct! Great job.";
    quizFeedbackEl.style.color = "#10b981";
  } else {
    clickedBtn.classList.add("wrong");
    allBtns[correctIdx].classList.add("correct");
    streak = 0;
    quizFeedbackEl.textContent = `❌ Incorrect. Answer: ${deck[quizIndex].options[correctIdx]}`;
    quizFeedbackEl.style.color = "#ef4444";
  }

  document.getElementById("quiz-streak").textContent = `🔥 Streak: ${streak}`;
  nextQuizBtn.classList.remove("hidden");
}

function handleTimeout() {
  const correctIdx = deck[quizIndex].correctIndex;
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(b => (b.disabled = true));
  allBtns[correctIdx].classList.add("correct");
  streak = 0;
  document.getElementById("quiz-streak").textContent = "🔥 Streak: 0";
  quizFeedbackEl.textContent = "⏰ Time's up!";
  quizFeedbackEl.style.color = "#fbbf24";
  nextQuizBtn.classList.remove("hidden");
}

nextQuizBtn.addEventListener("click", () => {
  quizIndex++;
  if (quizIndex < deck.length) {
    loadQuizQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizCard.classList.add("hidden");
  quizResult.classList.remove("hidden");
  document.getElementById("final-score").textContent = `You scored ${score} / ${deck.length}`;
  const pct = Math.round((score / deck.length) * 100);
  document.getElementById("score-message").textContent =
    pct >= 80 ? "Interview-ready! Strong command of FinTech & Python." : "Good practice—review the flashcards and try again!";
}

document.getElementById("restart-quiz-btn").addEventListener("click", startQuiz);

// Initialize
renderCard();
