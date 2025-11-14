const startScreen = document.getElementById("startScreen");
const scene = document.getElementById("scene");
const startBtn = document.getElementById("startBtn");
const startAgainBtn = document.getElementById("startAgainBtn");
const flash = document.getElementById("flash");
const birthdayText = document.getElementById("birthdayText");
const donutsContainer = document.getElementById("donuts");
const confettiContainer = document.getElementById("confetti");
const dohSound = document.getElementById("sound-doh");
const music = document.getElementById("sound-music");

const messages = [
  "Ммм... торт...",
  "У-ху! Сегодня чей-то день рождения!",
  "Пончики? Это мой праздник?",
  "С днём рождения, гений человечества!",
  "Черт! То есть... Поздравляю!",
  "Woo-hoo! Ещё один год — ещё больше пончиков!",
  "Где мой торт? А, это не мой день рождения...",
  "Пончики падают с неба — это к празднику!",
  "Черт! Я забыл, чей день рождения...",
];

startBtn.addEventListener("click", startCelebration);
startAgainBtn.addEventListener("click", () => location.reload());

function startCelebration() {
  startScreen.classList.add("hidden");
  scene.classList.remove("hidden");

  flash.style.opacity = 1;
  setTimeout(() => (flash.style.opacity = 0), 300);

  dohSound.currentTime = 0;
  dohSound.play().catch(() => {});

  setTimeout(() => {
    music.play().catch(() => {});
  }, 800);

  setTimeout(() => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    birthdayText.textContent = msg;
    birthdayText.classList.add("show");
  }, 1200);

  setTimeout(createDonutRain, 1500);

  setTimeout(createConfetti, 1800);

  setTimeout(() => {
    startAgainBtn.classList.remove("hidden");
  }, 4000);
}

function createDonutRain() {
  const interval = setInterval(() => {
    if (scene.classList.contains("hidden")) {
      clearInterval(interval);
      return;
    }

    const donut = document.createElement("div");
    donut.classList.add("donut");
    donut.style.left = Math.random() * 100 + "vw";
    donut.style.animationDuration = Math.random() * 3 + 2 + "s";
    donut.style.opacity = Math.random() * 0.8 + 0.4;
    donutsContainer.appendChild(donut);

    setTimeout(() => donut.remove(), 5000);
  }, 300);
}

function createConfetti() {
  const colors = ["#FF69B4", "#FFCC00", "#87CEEB", "#98FB98", "#FFA07A"];
  let count = 0;
  const max = 80;

  const interval = setInterval(() => {
    if (count >= max) {
      clearInterval(interval);
      return;
    }
    count++;

    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.style.pointerEvents = "none";
    confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;

    confettiContainer.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }, 50);
}

document.body.addEventListener(
  "click",
  () => {
    music.play().catch(() => {});
    dohSound.play().catch(() => {});
  },
  { once: true }
);
