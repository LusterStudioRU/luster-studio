// Таймер до 28.11.2027 00:00 по Москве
const TARGET_DATE = new Date("2027-11-28T00:00:00+03:00").getTime();

const countdownEl = document.getElementById("countdown");
const yearEl = document.getElementById("year");

function renderUnit(value, label) {
  return `
    <div class="timer-item">
      <div class="timer-num">${String(value).padStart(2, "0")}</div>
      <div class="timer-sub">${label}</div>
    </div>
  `;
}

function updateCountdown() {
  if (!countdownEl) return;

  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    countdownEl.innerHTML = `<div class="timer-done">Исследовательская фаза завершена</div>`;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.innerHTML =
    renderUnit(days, "дней") +
    renderUnit(hours, "часов") +
    renderUnit(minutes, "минут") +
    renderUnit(seconds, "секунд");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Копирование email
const copyBtn = document.getElementById("copy-email");
const emailLink = document.getElementById("email-link");

if (copyBtn && emailLink) {
  copyBtn.addEventListener("click", async () => {
    const email = emailLink.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Скопировано";
      setTimeout(() => {
        copyBtn.textContent = "Копировать";
      }, 1800);
    } catch {
      // Fallback для окружений без Clipboard API
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);

      copyBtn.textContent = "Скопировано";
      setTimeout(() => {
        copyBtn.textContent = "Копировать";
      }, 1800);
    }
  });
}

// Текущий год в футере
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
