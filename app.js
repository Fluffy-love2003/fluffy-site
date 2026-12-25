// Звук
const audioBtn = document.getElementById("audio-btn");
const audioEl = document.getElementById("bg-audio");

if (audioBtn && audioEl) {
  audioBtn.addEventListener("click", async () => {
    try {
      if (audioEl.paused) {
        await audioEl.play();
        audioBtn.textContent = "🔊";
      } else {
        audioEl.pause();
        audioBtn.textContent = "🔇";
      }
    } catch {
      audioBtn.textContent = "🔇";
    }
  });
}

// Статус VRChat из vrc-status.json
fetch("./vrc-status.json?t=" + Date.now())
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    if (!data) return;

    const dot = document.getElementById("vrc-dot");
    const state = document.getElementById("vrc-state");
    const world = document.getElementById("vrc-world");
    const updated = document.getElementById("vrc-updated");

    if (dot && data.state) dot.dataset.state = data.state;
    if (state && data.stateLabel) state.textContent = data.stateLabel;
    if (world && data.world) world.textContent = "Мир: " + data.world;
    if (updated && data.updated)
      updated.textContent = "Обновлено: " + data.updated;
  })
  .catch(() => {});
