/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 6,
    title: "Циклы: повторяем для каждого",
    subtitle: "for, итерации, отступы, счётчик и range — учимся повторять",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем повторять один и тот же код и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект english-trainer, новые демо-файлы и первый запуск.", file: "00-start.html", num: "0", title: "Продолжаем: проект english-trainer",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "for", desc: "Цикл for: как пройти по всем элементам списка.", file: "01-for.html", num: "1", title: "for: повторяем для каждого",
      short: "for", emoji: "🌀", color: "blue", stop: true },
    { id: "strings", desc: "Цикл for по списку слов и по строке-символу.", file: "02-strings.html", num: "2", title: "for по строкам: слово и буква",
      short: "Строки", emoji: "🔤", color: "teal", stop: true },
    { id: "if", desc: "Условие внутри цикла: for + if.", file: "03-if.html", num: "3", title: "for + if: берём только нужное",
      short: "for + if", emoji: "🔀", color: "orange", stop: true },
    { id: "indent", desc: "Отступы: что относится к циклу, а что — за его пределами.", file: "04-indent.html", num: "4", title: "Отступы: что внутри цикла",
      short: "Отступы", emoji: "📐", color: "violet", stop: true },
    { id: "counter", desc: "Переменная-счётчик: сумма и количество.", file: "05-counter.html", num: "5", title: "Переменная-счётчик: суммируем и считаем",
      short: "Счётчик", emoji: "🧮", color: "green", stop: true },
    { id: "range", desc: "Функция range: последовательность чисел для цикла.", file: "06-range.html", num: "6", title: "range: числа по порядку",
      short: "range", emoji: "🔢", color: "amber", stop: true },
    { id: "indices", desc: "range(len()): перебор элементов по индексам.", file: "07-indices.html", num: "7", title: "range(len()): проходим по индексам",
      short: "Индексы", emoji: "📍", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: собираем отчёт по тренировке.", file: "08-homework.html", num: "8", title: "Домашка: отчёт по тренировке",
      short: "Домашка", emoji: "🏁", color: "sky", stop: true },
    { id: "cheatsheet", desc: "Все конструкции и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
