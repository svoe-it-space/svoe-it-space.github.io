// Надсилає заявку так само, як форма на webart.work: API передає текст у Telegram команди.
const API_URL = "https://it.webart.work/api/telegram/contact";
const CHANNEL = "webart.work"; // канал, у який приходять заявки

const form = document.querySelector("#signup-form");
const button = form.querySelector("button");
const status = document.querySelector("#signup-status");
let sending = false;

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;

  const data = new FormData(form);
  const value = (name) => String(data.get(name) ?? "").trim();
  const message = [
    "Сайт: svoeit.space (Svoe)",
    "Запис на курс «Власний сайт»",
    "",
    `Імʼя: ${value("name")}`,
    `Контакт: ${value("contact")}`,
    `Компʼютер: ${value("computer")}`,
    "",
    `Для чого сайт: ${value("goal")}`,
  ].join("\n");

  sending = true;
  button.textContent = "Надсилаємо…";
  button.setAttribute("aria-disabled", "true");
  status.textContent = "";

  let sent = false;
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: CHANNEL, message }),
      signal: AbortSignal.timeout(20000),
    });
    sent = response.ok;
  } catch (error) {
    console.error(error);
  }

  sending = false;
  button.textContent = "Надіслати заявку";
  button.removeAttribute("aria-disabled");
  if (sent) form.reset();
  status.textContent = sent
    ? "Дякуємо, заявку надіслано! Ми напишемо вам про дати та умови."
    : "Не вдалося надіслати. Спробуйте ще раз або напишіть на ceo@webart.work.";
});

// Порожні пробіли не рахуються як відповідь.
form.addEventListener("input", ({ target }) => {
  const blank = target.required && target.value && !target.value.trim();
  target.setCustomValidity(blank ? "Заповніть це поле" : "");
});
