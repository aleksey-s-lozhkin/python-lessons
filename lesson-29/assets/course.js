/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 29,
    title: "Наружу",
    subtitle: "Сервер, Nginx, доступ по IP и CI/CD: вывести school-api в интернет",
  },
  pages: [
    { id: "home", desc: "Обложка урока: сервер, доступ по IP и первый деплой.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка: VPS, домен, SSH-ключи и ветка feature/deploy.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "server", desc: "VPS, Ubuntu, SSH-ключи, пользователь deploy, UFW и Docker.", file: "01-server.html", num: "1", title: "Свой сервер",
      short: "Сервер", emoji: "🖥️", color: "orange", stop: true },
    { id: "nginx", desc: "Nginx как reverse proxy, доступ по IP, TLS по желанию и статика.", file: "02-nginx.html", num: "2", title: "Передний край",
      short: "Nginx", emoji: "🛡️", color: "teal", stop: true },
    { id: "env", desc: "Production .env на сервере: права, секреты, DEBUG и хосты.", file: "03-env.html", num: "3", title: "Секреты на сервере",
      short: ".env на сервере", emoji: "🔐", color: "rose", stop: true },
    { id: "static", desc: "collectstatic, общий том, alias в Nginx и 404 по шагам.", file: "04-static.html", num: "4", title: "Статика",
      short: "Статика", emoji: "🎨", color: "violet", stop: true },
    { id: "deploy", desc: "Первый деплой: clone, build, migrate, collectstatic, health.", file: "05-deploy.html", num: "5", title: "Первый деплой",
      short: "Деплой", emoji: "🚀", color: "blue", stop: true },
    { id: "cicd", desc: "GitHub Actions: тесты, сборка на сервере и деплой по SSH.", file: "06-cicd.html", num: "6", title: "Конвейер",
      short: "CI/CD", emoji: "⚙️", color: "sky", stop: true },
    { id: "ops", desc: "Логи, бэкапы, обновления, диск и разбор инцидентов.", file: "07-ops.html", num: "7", title: "Жизнь после",
      short: "Эксплуатация", emoji: "🩺", color: "amber", stop: true },
    { id: "homework", desc: "Домашка: сервер, доступ по IP, TLS по желанию и workflow для school-api.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Команды сервера, Nginx, TLS, Docker и CI/CD.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
