/* Единственный источник правды о страницах проекта.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: "КП",
    title: "Трекер в контейнере",
    subtitle: "Курсовой проект: Docker и деплой",
  },
  pages: [
    { id: "home", desc: "Курсовой проект: упаковать трекер привычек и вывести его в интернет.", file: "index.html", num: "🏠", title: "Обложка проекта",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "plan", desc: "Архитектура сервисов, тома, переменные и порядок работы.", file: "01-plan.html", num: "1", title: "Архитектура",
      short: "План", emoji: "🧭", color: "blue", stop: true },
    { id: "docker", desc: "Dockerfile, compose, worker и beat, healthcheck и локальная проверка.", file: "02-docker.html", num: "2", title: "Контейнеры",
      short: "Docker", emoji: "🐳", color: "teal", stop: true },
    { id: "prod", desc: "Production compose, Nginx, TLS, статика и секреты.", file: "03-prod.html", num: "3", title: "Продакшен",
      short: "Прод", emoji: "🛡️", color: "violet", stop: true },
    { id: "deploy", desc: "Сервер, первый деплой, миграции, проверка, обновления и откат.", file: "04-deploy.html", num: "4", title: "Деплой",
      short: "Деплой", emoji: "🚀", color: "sky", stop: true },
    { id: "ci", desc: "Тесты с PostgreSQL и Redis, деплой по SSH, секреты и гейт.", file: "05-ci.html", num: "5", title: "Конвейер",
      short: "CI/CD", emoji: "⚙️", color: "amber", stop: true },
    { id: "submit", desc: "20 критериев, демо-сценарий, вопросы на защите и частые ошибки.", file: "06-submit.html", num: "6", title: "Сдача",
      short: "Сдача", emoji: "🏁", color: "green", stop: true },
  ],
};
