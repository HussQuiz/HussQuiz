const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const coinDisplay = document.getElementById("coinCount");
const enterBtn = document.getElementById("enterTournamentBtn");
const msg = document.getElementById("tournamentMessage");

let coins = 0;
let current = 0;

const questions = [
  {
    q: "Capital city of Uganda?",
    o: ["Kampala", "Nairobi", "Juba", "Dodoma"],
    a: "Kampala"
  },
  {
    q: "5 × 5 = ?",
    o: ["10", "20", "25", "30"],
    a: "25"
  },
  {
    q: "Planet closest to the Sun?",
    o: ["Venus", "Earth", "Mercury", "Mars"],
    a: "Mercury"
  }
];

function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = q.q;

  options.forEach((btn, i) => {
    btn.textContent = q.o[i];
    btn.style.background = "#2c5364";
    btn.disabled = false;
  });
}

options.forEach(btn => {
  btn.addEventListener("click", () => {
    options.forEach(b => b.disabled = true);

    if (btn.textContent === questions[current].a) {
      btn.style.background = "limegreen";
      coins += 10;
      coinDisplay.textContent = coins;
    } else {
      btn.style.background = "red";
    }
  });
});

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    alert("Quiz finished!");
  }
});

enterBtn.addEventListener("click", () => {
  if (coins >= 100) {
    coins -= 100;
    coinDisplay.textContent = coins;
    msg.textContent = "✅ Tournament entered!";
    msg.style.color = "limegreen";
  } else {
    msg.textContent = "❌ Not enough coins";
    msg.style.color = "red";
  }
});

loadQuestion();

