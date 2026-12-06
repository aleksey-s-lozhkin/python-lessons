/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 28,
    title: "Контейнер",
    subtitle: "Docker и Docker Compose: упаковать проект и запустить одной командой",
  },
  pages: [
    { id: "home", desc: "Обложка урока: проект, образ и контейнер.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка: ветка feature/docker, Docker Desktop и структура проекта.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "why", desc: "Зачем контейнер: виртуалка, образ, реестр и кто чем управляет.", file: "01-why.html", num: "1", title: "Зачем контейнер",
      short: "Зачем Docker", emoji: "📦", color: "orange", stop: true },
    { id: "run", desc: "Установка на Windows, первый контейнер и основные команды.", file: "02-run.html", num: "2", title: "Первый запуск",
      short: "Команды", emoji: "▶️", color: "teal", stop: true },
    { id: "dockerfile", desc: "Dockerfile: FROM, COPY, RUN, CMD и сборка образа.", file: "03-dockerfile.html", num: "3", title: "Рецепт образа",
      short: "Dockerfile", emoji: "📝", color: "violet", stop: true },
    { id: "layers", desc: "Слои, кэш сборки, размер образа и пользователь.", file: "04-layers.html", num: "4", title: "Слои и кэш",
      short: "Слои", emoji: "🧱", color: "blue", stop: true },
    { id: "ports", desc: "Порты, проброс, тома и сохранение данных.", file: "05-ports-volumes.html", num: "5", title: "Порты и данные",
      short: "Порты и тома", emoji: "🔌", color: "amber", stop: true },
    { id: "env", desc: "Переменные окружения, .env и секреты вне образа.", file: "06-env.html", num: "6", title: "Переменные",
      short: "Переменные", emoji: "🔑", color: "rose", stop: true },
    { id: "compose", desc: "Docker Compose: web, db, redis, healthcheck и сеть.", file: "07-compose.html", num: "7", title: "Оркестр",
      short: "Compose", emoji: "🎼", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: Dockerfile и compose для school-api.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Команды, инструкции Dockerfile, ключи compose и словарь.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
