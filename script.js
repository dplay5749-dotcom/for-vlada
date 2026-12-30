
const FORMSPREE_URL = "https://formspree.io/f/xqpbjqbb"

// Элементы сайта
const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");
const finalLetter = document.getElementById("finalLetter");

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openEnvelope");

const homeFields = document.getElementById("homeFields");
const cinemaFields = document.getElementById("cinemaFields");


// Анимация сердечек и надписей
function createLoveRain() {
  const container = document.getElementById("loveRain");

  for (let i = 0; i < 65; i++) {
    const item = document.createElement("div");
    item.className = "love";

    item.textContent = Math.random() > 0.4
      ? "Я тебя люблю ❤️"
      : "♥";

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (15 + Math.random() * 20) + "px";
    item.style.animationDuration = (5 + Math.random() * 8) + "s";
    item.style.animationDelay = Math.random() * 4 + "s";

    container.appendChild(item);

    setTimeout(() => item.remove(), 14000);
  }
}


// Открытие конверта
openButton.addEventListener("click", () => {
  openButton.disabled = true;
  envelope.classList.add("open");

  createLoveRain();

  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    invitation.classList.remove("hidden");
    createLoveRain();
  }, 1200);
});


// Выбор места встречи
let selectedPlace = "";

document.querySelectorAll(".choice").forEach(button => {
  button.addEventListener("click", () => {
    selectedPlace = button.dataset.place;

    document.querySelectorAll(".choice").forEach(b => {
      b.classList.remove("selected");
    });

    button.classList.add("selected");

    homeFields.classList.add("hidden");
    cinemaFields.classList.add("hidden");

    if (selectedPlace === "home") {
      homeFields.classList.remove("hidden");
    } else {
      cinemaFields.classList.remove("hidden");
    }
  });
});


// Показ финального письма
function showFinalLetter() {
  invitation.classList.add("hidden");
  finalLetter.classList.remove("hidden");

  createLoveRain();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// Отправка ответа через Formspree
async function sendAnswer(data, button) {
  const originalText = button.textContent;

  button.disabled = true;
  button.textContent = "Отправляем...";

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: "💌 Новый ответ на новогоднее приглашение!",
        place: data.place,
        arrival_time: data.arrival_time,
        movie: data.movie,
        snacks: data.snacks,
        note: data.note,
        date: data.date
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      console.error("Formspree error:", errorData);
      throw new Error("Не удалось отправить ответ");
    }

    alert("Ответ успешно отправлен ❤️");

    showFinalLetter();

  } catch (error) {
    console.error("Ошибка:", error);

    alert(
      "Не удалось отправить ответ. Проверь подключение к интернету и попробуй ещё раз ❤️"
    );

    button.disabled = false;
    button.textContent = originalText;
  }
}


// Подтверждение вечера дома
document.getElementById("submitHome").addEventListener("click", function () {
  const arrivalTime = document.getElementById("arrivalTime").value;

  if (!arrivalTime) {
    alert("Выбери время прихода ❤️");
    return;
  }

  const data = {
    place: "Дом",
    arrival_time: arrivalTime,
    movie: document.getElementById("movie").value || "Не выбрано",
    snacks: document.getElementById("snacks").value || "Не указаны",
    note: document.getElementById("note").value || "Нет",
    date: "—"
  };

  sendAnswer(data, this);
});


// Подтверждение похода в кино
document.getElementById("submitCinema").addEventListener("click", function () {
  const date = document.getElementById("cinemaDate").value;

  if (!date) {
    alert("Выбери дату похода в кино ❤️");
    return;
  }

  const data = {
    place: "Кино",
    arrival_time: "—",
    movie: "—",
    snacks: "—",
    note: "—",
    date: date
  };

  sendAnswer(data, this);
});


// Снег
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let flakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  flakes = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 3 + 1,
    speed: Math.random() * 1.5 + 0.5
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255,255,255,0.8)";

  flakes.forEach(flake => {
    ctx.beginPath();

    ctx.arc(
      flake.x,
      flake.y,
      flake.radius,
      0,
      Math.PI * 2
    );

    ctx.fill();

    flake.y += flake.speed;

    if (flake.y > canvas.height) {
      flake.y = -5;
      flake.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawSnow();
