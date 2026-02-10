const mathTemplates = [
  () => {
    const a = rand(10, 99);
    const b = rand(10, 99);
    return {
      subject: "数学 · 加法",
      question: `${a} + ${b} = ?`,
      answer: String(a + b),
    };
  },
  () => {
    const a = rand(20, 99);
    const b = rand(1, a - 1);
    return {
      subject: "数学 · 减法",
      question: `${a} - ${b} = ?`,
      answer: String(a - b),
    };
  },
  () => {
    const a = rand(2, 9);
    const b = rand(2, 9);
    return {
      subject: "数学 · 乘法",
      question: `${a} × ${b} = ?`,
      answer: String(a * b),
    };
  },
];

const chineseTemplates = [
  {
    subject: "语文 · 词语反义",
    question: "“高” 的反义词是什么？",
    answer: "低",
  },
  {
    subject: "语文 · 词语反义",
    question: "“快” 的反义词是什么？",
    answer: "慢",
  },
  {
    subject: "语文 · 近义词",
    question: "“开心” 的近义词是什么？",
    answer: "高兴",
  },
  {
    subject: "语文 · 成语",
    question: "补全成语：一心一___",
    answer: "意",
  },
];

const state = {
  current: null,
  total: 0,
  correct: 0,
};

const subjectLabel = document.getElementById("subject-label");
const questionText = document.getElementById("question-text");
const answerInput = document.getElementById("answer-input");
const resultText = document.getElementById("result-text");
const totalCount = document.getElementById("total-count");
const correctCount = document.getElementById("correct-count");
const accuracyText = document.getElementById("accuracy");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const resetBtn = document.getElementById("reset-btn");

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion() {
  const chooseMath = Math.random() > 0.35;
  if (chooseMath) {
    return mathTemplates[rand(0, mathTemplates.length - 1)]();
  }
  return chineseTemplates[rand(0, chineseTemplates.length - 1)];
}

function showQuestion() {
  state.current = generateQuestion();
  subjectLabel.textContent = state.current.subject;
  questionText.textContent = state.current.question;
  resultText.textContent = "";
  answerInput.value = "";
  answerInput.focus();
}

function updateStats() {
  totalCount.textContent = String(state.total);
  correctCount.textContent = String(state.correct);
  const accuracy = state.total === 0 ? 0 : Math.round((state.correct / state.total) * 100);
  accuracyText.textContent = `${accuracy}%`;
}

function normalize(text) {
  return text.trim().replace(/\s+/g, "");
}

function submitAnswer() {
  if (!state.current) {
    return;
  }

  const userAnswer = normalize(answerInput.value);
  if (!userAnswer) {
    resultText.textContent = "请先输入答案再提交哦。";
    resultText.style.color = "#b45309";
    return;
  }

  state.total += 1;
  const isCorrect = userAnswer === normalize(state.current.answer);
  if (isCorrect) {
    state.correct += 1;
    resultText.textContent = "答对啦！真棒！🎉";
    resultText.style.color = "#166534";
  } else {
    resultText.textContent = `再试试～正确答案是：${state.current.answer}`;
    resultText.style.color = "#991b1b";
  }

  updateStats();
}

function resetStats() {
  state.total = 0;
  state.correct = 0;
  updateStats();
  resultText.textContent = "学习记录已清空。";
  resultText.style.color = "#1d4ed8";
}

submitBtn.addEventListener("click", submitAnswer);
nextBtn.addEventListener("click", showQuestion);
resetBtn.addEventListener("click", resetStats);
answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    submitAnswer();
  }
});

showQuestion();
updateStats();
