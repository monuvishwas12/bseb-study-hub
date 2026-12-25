
const questions = [
  {
    question: "भारत का संविधान कब लागू हुआ?",
    options: [
      "15 अगस्त 1947",
      "26 जनवरी 1950",
      "2 अक्टूबर 1950",
      "26 नवंबर 1949"
    ],
    answer: 1
  },
  {
    question: "भारत की राजधानी क्या है?",
    options: [
      "मुंबई",
      "पटना",
      "नई दिल्ली",
      "कोलकाता"
    ],
    answer: 2
  },
  {
    question: "बिहार की राजधानी क्या है?",
    options: [
      "गया",
      "पटना",
      "भागलपुर",
      "मुजफ्फरपुर"
    ],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  document.getElementById("options").innerHTML =
    q.options.map((option, index) =>
      `<button onclick="checkAnswer(${index})">${option}</button>`
    ).join("");
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").innerText =
      "आपका स्कोर: " + score + "/" + questions.length;
    document.getElementById("options").innerHTML =
      '<button onclick="restartQuiz()">दोबारा शुरू करें</button>';
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

showQuestion();
