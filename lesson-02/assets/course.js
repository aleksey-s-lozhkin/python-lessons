/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 2,
    title: "У каждого значения есть паспорт",
    subtitle: "Типы данных: str, int, float, None — и что с ними делать",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем нужны типы и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект, первый файл и запуск кода урока в PyCharm.", file: "00-start.html", num: "0", title: "Готовим место",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "values", desc: "Переменные, значения и паспорт — тип данных.", file: "01-values.html", num: "1", title: "Значения с паспортом",
      short: "Типы", emoji: "🏷️", color: "orange", stop: true },
    { id: "numbers", desc: "Целые и дробные числа, арифметика и нестандартные операции.", file: "02-numbers.html", num: "2", title: "Числа: int и float",
      short: "Числа", emoji: "🧮", color: "teal", stop: true },
    { id: "strings", desc: "Текст в кавычках: сложение, повторение и многострочные строки.", file: "03-strings.html", num: "3", title: "Строки: str",
      short: "Строки", emoji: "✍️", color: "blue", stop: true },
    { id: "print", desc: "Аргументы, sep, end, переводы строк и кавычки внутри кавычек.", file: "04-print.html", num: "4", title: "print: показать результат",
      short: "print", emoji: "🖨️", color: "violet", stop: true },
    { id: "input", desc: "Как спросить пользователя и почему ответ всегда строка.", file: "05-input.html", num: "5", title: "input: разговор с пользователем",
      short: "input", emoji: "⌨️", color: "rose", stop: true },
    { id: "convert", desc: "str(), int(), float() — перевод значений из типа в тип.", file: "06-convert.html", num: "6", title: "Преобразование типов",
      short: "Конвертация", emoji: "🔄", color: "amber", stop: true },
    { id: "fstrings", desc: "Шаблоны со значениями и округление чисел.", file: "07-fstrings.html", num: "7", title: "f-строки и round()",
      short: "f-строки", emoji: "🧵", color: "sky", stop: true },
    { id: "homework", desc: "Касса кофейни: критерии, шаги, тест-кейсы и подсказки.", file: "08-homework.html", num: "8", title: "Домашка: касса кофейни",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Все типы, операции и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
