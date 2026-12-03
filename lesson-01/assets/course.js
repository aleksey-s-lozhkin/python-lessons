/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 1,
    title: "Первая программа",
    subtitle: "Python, PyCharm, Git и первый запуск — с нуля",
  },
  pages: [
    { id: "home", desc: "Обложка урока: что установим и как всё устроено.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "План урока, что понадобится и в каком порядке ставим программы.", file: "00-start.html", num: "0", title: "Что будем устанавливать",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "python", desc: "Скачиваем и ставим Python 3.12+, проверяем версию в терминале.", file: "01-python.html", num: "1", title: "Устанавливаем Python",
      short: "Python", emoji: "🐍", color: "teal", stop: true },
    { id: "pycharm", desc: "PyCharm Community: скачивание, установка, первый запуск.", file: "02-pycharm.html", num: "2", title: "Устанавливаем PyCharm",
      short: "PyCharm", emoji: "🧰", color: "blue", stop: true },
    { id: "project", desc: "Создаём первый проект, разбираемся с интерпретатором и venv.", file: "03-project.html", num: "3", title: "Первый проект",
      short: "Проект", emoji: "📁", color: "violet", stop: true },
    { id: "run", desc: "Пишем первую программу и запускаем её зелёной кнопкой.", file: "04-run.html", num: "4", title: "Первый запуск",
      short: "Запуск", emoji: "▶️", color: "green", stop: true },
    { id: "terminal", desc: "Терминал: cd, dir, python main.py и что такое exit code.", file: "05-terminal.html", num: "5", title: "Терминал",
      short: "Терминал", emoji: "⌨️", color: "sky", stop: true },
    { id: "git", desc: "Ставим Git, настраиваем имя и почту, заводим аккаунт GitHub.", file: "06-git.html", num: "6", title: "Git и GitHub",
      short: "Git", emoji: "🌿", color: "amber", stop: true },
    { id: "errors", desc: "Первые ошибки установки и запуска: что читать в красном тексте.", file: "07-errors.html", num: "7", title: "Первые ошибки",
      short: "Ошибки", emoji: "🧯", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: проект hello-python, три строки и запуск двумя способами.", file: "08-homework.html", num: "8", title: "Домашка: первая программа",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Все команды, ссылки и горячие клавиши урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
