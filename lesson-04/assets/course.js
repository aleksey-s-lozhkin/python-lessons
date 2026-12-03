/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 4,
    title: "Списки: порядок, индексы и срезы",
    subtitle: "list, индексы, len, append/extend и срезы — по-человечески",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем списки и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект english-trainer, файлы демо и первый запуск.", file: "00-start.html", num: "0", title: "Готовим место",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "lists", desc: "Список, элементы, print: одна переменная — много значений.", file: "01-lists.html", num: "1", title: "Списки: одна переменная — много значений",
      short: "Списки", emoji: "📚", color: "blue", stop: true },
    { id: "index", desc: "Индекс элемента и отсчёт с нуля.", file: "02-index.html", num: "2", title: "Индексы: отсчёт с нуля",
      short: "Индексы", emoji: "🔢", color: "orange", stop: true },
    { id: "negative", desc: "Отрицательные индексы: −1 — последний элемент.", file: "03-negative.html", num: "3", title: "Отрицательные индексы: счёт с конца",
      short: "С конца", emoji: "🔚", color: "teal", stop: true },
    { id: "methods", desc: "len, append и extend: функция и метод.", file: "04-methods.html", num: "4", title: "len, append и extend",
      short: "len и методы", emoji: "🧰", color: "violet", stop: true },
    { id: "change", desc: "Замена элемента по индексу и индекс-переменная.", file: "05-change.html", num: "5", title: "Меняем элементы списка",
      short: "Изменения", emoji: "✏️", color: "amber", stop: true },
    { id: "slices", desc: "Срез start:stop и открытые границы.", file: "06-slices.html", num: "6", title: "Срезы: берём часть списка",
      short: "Срезы", emoji: "✂️", color: "green", stop: true },
    { id: "slicestep", desc: "Шаг среза, отрицательные индексы и комбинированные срезы.", file: "07-slicestep.html", num: "7", title: "Шаг среза: каждый второй",
      short: "Шаг среза", emoji: "⏩", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: конструктор тренировки на списках.", file: "08-homework.html", num: "8", title: "Домашка: конструктор тренировки",
      short: "Домашка", emoji: "🏁", color: "sky", stop: true },
    { id: "cheatsheet", desc: "Синтаксис, срезы и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
