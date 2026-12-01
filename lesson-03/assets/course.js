/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 3,
    title: "Развилки: программа учится выбирать",
    subtitle: "bool, if/else, сравнения, логика и PEP 8 — по-человечески",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем программе выбирать и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новый проект english-trainer, файлы демо и первый запуск.", file: "00-start.html", num: "0", title: "Готовим место",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "bool", desc: "True и False, оператор not, bool() и приведение к числу.", file: "01-bool.html", num: "1", title: "Да или нет: bool",
      short: "bool", emoji: "🚦", color: "orange", stop: true },
    { id: "if", desc: "Как запустить код только при выполнении условия.", file: "02-if.html", num: "2", title: "if: код, который решает",
      short: "if", emoji: "🧭", color: "teal", stop: true },
    { id: "compare", desc: "Шесть операторов сравнения, in и множественные сравнения.", file: "03-compare.html", num: "3", title: "Сравнения: >, <, ==",
      short: "Сравнения", emoji: "⚖️", color: "blue", stop: true },
    { id: "branches", desc: "if-else и elif: как выбрать ровно одну ветку.", file: "04-branches.html", num: "4", title: "Развилки: if-else и elif",
      short: "Развилки", emoji: "🔀", color: "violet", stop: true },
    { id: "numbers", desc: "Остаток, приоритет, проценты, min/max и среднее.", file: "05-numbers.html", num: "5", title: "Числа в деле: %, проценты",
      short: "Числа", emoji: "🧮", color: "amber", stop: true },
    { id: "logic", desc: "and и or: как объединять условия и не путать логику.", file: "06-logic.html", num: "6", title: "and и or: несколько условий",
      short: "Логика", emoji: "🧩", color: "sky", stop: true },
    { id: "pep8", desc: "PEP 8: имена, пробелы, отступы и пустые строки.", file: "07-pep8.html", num: "7", title: "PEP 8: код, который приятно читать",
      short: "PEP 8", emoji: "📐", color: "rose", stop: true },
    { id: "homework", desc: "Тренажёр английского: критерии, шаги, тест-кейсы и подсказки.", file: "08-homework.html", num: "8", title: "Домашка: тренажёр английского",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Все операторы, шаблоны и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
