const correctPassword = "0417";

const loginScreen = document.getElementById("loginScreen");
const openScreen = document.getElementById("openScreen");
const kissScreen = document.getElementById("kissScreen");
const popupOverlay = document.getElementById("popupOverlay");
const mainPage = document.getElementById("mainPage");

const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");
const sadBox = document.getElementById("sadBox");

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

/* Allow numbers only sa PIN */
passwordInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});

/* Press Enter to unlock */
passwordInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    checkPassword();
  }
});

function checkPassword() {
  const input = passwordInput.value.trim();

  if (input === correctPassword) {
    loginScreen.classList.add("hidden");
    openScreen.classList.remove("hidden");
  } else {
    errorMessage.style.display = "block";
    passwordInput.value = "";
    passwordInput.classList.add("shake");

    setTimeout(() => {
      passwordInput.classList.remove("shake");
    }, 400);
  }
}

function sayNo() {
  sadBox.classList.remove("hidden");

  sadBox.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function sayYes() {
  openScreen.classList.add("hidden");
  kissScreen.classList.remove("hidden");

  createKissHearts();

  setTimeout(() => {
    kissScreen.classList.add("hidden");
    popupOverlay.classList.remove("hidden");
  }, 1800);
}

function openMain() {
  popupOverlay.classList.add("hidden");
  mainPage.classList.remove("hidden");

  bgMusic.volume = 0.55;

  bgMusic.play().catch(() => {
    console.log("Music needs user interaction to play.");
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function continueReading() {
  const secondMessage = document.getElementById("secondMessage");
  secondMessage.classList.remove("hidden");

  setTimeout(() => {
    secondMessage.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 150);
}

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
    musicButton.textContent = "pause music";
  } else {
    bgMusic.pause();
    musicButton.textContent = "play music";
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const hearts = ["♡", "♥", "❤", "💋"];
  heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 14 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7500);
}

function createKissHearts() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.innerHTML = i % 2 === 0 ? "💗" : "💋";

      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 22 + 18 + "px";
      heart.style.animationDuration = Math.random() * 2 + 3 + "s";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 5500);
    }, i * 80);
  }
}

setInterval(createHeart, 650);