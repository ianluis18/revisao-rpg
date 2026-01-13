let playerData = JSON.parse(localStorage.getItem("player")) || {
  nickname: "",
  points: 0,
  potions: 0,
  medals: []
};

const phases = [
  {
    monster: "Slime",
    question: "Quanto é 5 + 5?",
    answers: ["8", "10", "12"],
    correct: 1
  },
  {
    monster: "Goblin",
    question: "Capital do Brasil?",
    answers: ["Brasília", "Rio", "Salvador"],
    correct: 0
  },
  {
    monster: "Boss Final",
    question: "Quantas poções você juntou?",
    answers: [],
    correct: null,
    boss: true
  }
];

let currentPhase = 0;

function startGame() {
  const nick = document.getElementById("nicknameInput").value;
  if (!nick) return alert("Digite um nickname!");

  playerData.nickname = nick;
  savePlayer();

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");

  updateHUD();
  loadPhase();
}

function updateHUD() {
  document.getElementById("nick").textContent = "👤 " + playerData.nickname;
  document.getElementById("points").textContent = "⭐ " + playerData.points;
  document.getElementById("potions").textContent = "🧪 " + playerData.potions;
}

function loadPhase() {
  const phase = phases[currentPhase];
  document.getElementById("monster").textContent = phase.monster || "";

  if (phase.boss) {
    bossFight();
    return;
  }

  document.getElementById("question").textContent = phase.question;
  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  phase.answers.forEach((ans, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = ans;
    btn.onclick = () => answer(index);
    answersDiv.appendChild(btn);
  });
}

function answer(index) {
  const phase = phases[currentPhase];

  if (index === phase.correct) {
    playerData.points += 10;
    playerData.potions += 1;
  }

  savePlayer();
  updateHUD();
  currentPhase++;
  loadPhase();
}

function bossFight() {
  document.getElementById("question").textContent =
    playerData.potions >= phases.length - 1
      ? "Você derrotou o BOSS FINAL 👑"
      : "Você não tem poções suficientes 😈";

  document.getElementById("answers").innerHTML = "";

  if (playerData.potions >= phases.length - 1) {
    playerData.medals.push("Derrotou o Boss");
    playerData.points += 50;
    savePlayer();
    updateHUD();
  }
}

function savePlayer() {
  localStorage.setItem("player", JSON.stringify(playerData));
}
