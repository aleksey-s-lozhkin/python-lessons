/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 8,
    title: "Строки: кавычки, индексы и методы",
    subtitle: "достаём символы по индексу, режем срезы и ищем подстроки",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем нужны строки и как читать урок.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект english-trainer, новые демо-файлы и первый запуск.", file: "00-start.html", num: "0", title: "Продолжаем: проект english-trainer",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "quotes", desc: "Строки и кавычки: одинарные, двойные, тройные и экранирование.", file: "01-quotes.html", num: "1", title: "Строки и кавычки: три способа взять текст",
      short: "Кавычки", emoji: "💬", color: "blue", stop: true },
    { id: "index", desc: "Индекс символа: достаём букву из строки по номеру.", file: "02-index.html", num: "2", title: "Индекс символа: достаём букву из строки",
      short: "Индекс", emoji: "🔢", color: "orange", stop: true },
    { id: "slices", desc: "Срезы: подстрока из середины строки, шаг и переворот.", file: "03-slices.html", num: "3", title: "Срезы: подстрока из середины строки",
      short: "Срезы", emoji: "✂️", color: "teal", stop: true },
    { id: "len", desc: "len(): длина строки, пустая строка и проверки в условиях.", file: "04-len.html", num: "4", title: "len(): длина строки и пустая строка",
      short: "len", emoji: "📏", color: "violet", stop: true },
    { id: "iterate", desc: "Перебор строки: for по символам и по индексам.", file: "05-for.html", num: "5", title: "Перебор строки: for по буквам и по индексам",
      short: "Перебор", emoji: "🔁", color: "amber", stop: true },
    { id: "search", desc: "in и not in: есть ли подстрока в строке.", file: "06-in.html", num: "6", title: "in и not in: есть ли подстрока в строке",
      short: "in / not in", emoji: "🔎", color: "green", stop: true },
    { id: "methods", desc: "Методы строк: index, find, isdigit, isalpha и другие проверки.", file: "07-methods.html", num: "7", title: "Методы строк: index, find, isdigit и isalpha",
      short: "Методы", emoji: "🛠️", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: проверка пароля для тренажёра английского.", file: "08-homework.html", num: "8", title: "Домашка: проверка пароля для тренажёра",
      short: "Домашка", emoji: "🏁", color: "sky", stop: true },
    { id: "cheatsheet", desc: "Все операции со строками, таблицы и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
