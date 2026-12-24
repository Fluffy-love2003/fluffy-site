// 1. Музыка и кнопка звука
const soundBtn = document.getElementById("sound-btn");
const music = document.getElementById("bg-music");
let isPlaying = false;

if (music) {
  music.volume = 0.35; // громкость 35% (от 0.0 до 1.0)
}

function syncSoundUi() {
  if (!soundBtn) return;
  soundBtn.textContent = isPlaying ? "🔊" : "🔇";
  soundBtn.setAttribute(
    "aria-label",
    isPlaying ? "Выключить звук" : "Включить звук",
  );
}

function playMusic() {
  if (!music) return Promise.resolve(false);
  return music
    .play()
    .then(() => {
      isPlaying = true;
      syncSoundUi();
      return true;
    })
    .catch(() => {
      if (soundBtn) soundBtn.textContent = "❌";
      return false;
    });
}

function pauseMusic() {
  if (!music) return;
  music.pause();
  isPlaying = false;
  syncSoundUi();
}

// Попытка автозапуска при загрузке (в большинстве браузеров сработает только после клика)
window.addEventListener("load", () => {
  if (!music || isPlaying) return;
  music
    .play()
    .then(() => {
      isPlaying = true;
      syncSoundUi();
    })
    .catch(() => {});
});

if (soundBtn && music) {
  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });
}

// 2. Экран входа ("click to enter") — если есть в index.html
const enterOverlay = document.getElementById("enter-overlay");
const enterBtn = document.getElementById("enter-btn");

if (enterOverlay) {
  const enterTarget = enterBtn || enterOverlay;
  enterTarget.addEventListener(
    "click",
    () => {
      enterOverlay.classList.add("is-hidden");
      playMusic();
    },
    { once: true },
  );
} else if (music) {
  // Автостарт при первом действии пользователя, если экрана входа нет
  const startOnFirstInteraction = () => {
    if (!isPlaying) {
      playMusic();
    }
  };

  document.addEventListener("pointerdown", startOnFirstInteraction, {
    once: true,
  });
  document.addEventListener("keydown", startOnFirstInteraction, { once: true });
}

// 3. Счётчик просмотров (локально в браузере)
const viewEl = document.getElementById("view-count");
if (viewEl) {
  const views = Number(localStorage.getItem("fluffy_views") || 0) + 1;
  localStorage.setItem("fluffy_views", views);
  viewEl.textContent = String(views);
}

// 4. Частицы на фоне
const canvas = document.getElementById("particles");
if (canvas) {
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const dots = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.8,
    speedY: Math.random() * 0.4 + 0.15,
    alpha: Math.random() * 0.6 + 0.2,
  }));

  function animateParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const dot of dots) {
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186, 230, 253, ${dot.alpha})`;
      ctx.fill();

      dot.y -= dot.speedY;
      if (dot.y < -5) {
        dot.y = canvas.height + 5;
        dot.x = Math.random() * canvas.width;
      }
    }

    requestAnimationFrame(animateParticles);
  }

  animateParticles();
}
