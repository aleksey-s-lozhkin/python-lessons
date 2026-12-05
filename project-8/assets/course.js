/* Единственный источник правды о страницах проекта.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: "КП",
    title: "Трекер привычек",
    subtitle: "Курсовой проект: бэкенд SPA",
  },
  pages: [
    { id: "home", desc: "Курсовой проект: что сдаём, критерии и маршрут из шести шагов.", file: "index.html", num: "🏠", title: "Обложка проекта",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "plan", desc: "План: приложения, gitflow, .env.template и карта критериев.", file: "01-plan.html", num: "1", title: "План и структура",
      short: "План", emoji: "🧭", color: "blue", stop: true },
    { id: "models", desc: "Модель привычки, связи, TelegramChat и шесть валидаторов.", file: "02-models.html", num: "2", title: "Модель и правила",
      short: "Модель", emoji: "🧱", color: "teal", stop: true },
    { id: "api", desc: "Эндпоинты, JWT, пагинация по 5 и права владельца.", file: "03-api.html", num: "3", title: "API и доступ",
      short: "API", emoji: "🔌", color: "violet", stop: true },
    { id: "telegram", desc: "BotFather, chat_id, Celery worker, beat и часовой пояс.", file: "04-telegram.html", num: "4", title: "Напоминания",
      short: "Telegram", emoji: "🤖", color: "sky", stop: true },
    { id: "quality", desc: "CORS, .env, документация, тесты 80%+ и PEP 8.", file: "05-quality.html", num: "5", title: "Качество",
      short: "Качество", emoji: "✅", color: "green", stop: true },
    { id: "submit", desc: "Чек-лист из 20 пунктов, частые ошибки, PR и защита.", file: "06-submit.html", num: "6", title: "Сдача и защита",
      short: "Сдача", emoji: "🏁", color: "rose", stop: true },
  ],
};
