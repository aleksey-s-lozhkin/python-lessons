/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 5,
    title: "Списки: удаляем, ищем, сортируем",
    subtitle: "remove, del, pop, in, insert, index, count и sort — наводим порядок",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем наводить порядок в списке и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект english-trainer, новые демо-файлы и первый запуск.", file: "00-start.html", num: "0", title: "Продолжаем: проект english-trainer",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "remove", desc: "Метод remove: удаление элемента по значению.", file: "01-remove.html", num: "1", title: "remove: удаляем по значению",
      short: "remove", emoji: "🗑️", color: "blue", stop: true },
    { id: "delpop", desc: "del и pop: удаление по индексу и возврат элемента.", file: "02-delpop.html", num: "2", title: "del и pop: удаляем по индексу",
      short: "del и pop", emoji: "✂️", color: "orange", stop: true },
    { id: "in", desc: "Оператор in: проверка вхождения элемента в список.", file: "03-in.html", num: "3", title: "in: есть ли элемент в списке",
      short: "in", emoji: "🔍", color: "teal", stop: true },
    { id: "math", desc: "Сложение и умножение списков: + и *.", file: "04-math.html", num: "4", title: "Математика списков: + и *",
      short: "Математика", emoji: "➕", color: "violet", stop: true },
    { id: "insert", desc: "insert: вставка элемента на нужную позицию.", file: "05-insert.html", num: "5", title: "insert: вставляем на позицию",
      short: "insert", emoji: "📥", color: "amber", stop: true },
    { id: "find", desc: "index и count: где находится элемент и сколько раз он встречается.", file: "06-find.html", num: "6", title: "index и count: где и сколько",
      short: "Поиск", emoji: "📍", color: "green", stop: true },
    { id: "sort", desc: "sort и sorted: сортировка по возрастанию и убыванию.", file: "07-sort.html", num: "7", title: "sort и sorted: наводим порядок",
      short: "Сортировка", emoji: "🔤", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: наводим порядок в тренировке.", file: "08-homework.html", num: "8", title: "Домашка: наводим порядок в тренировке",
      short: "Домашка", emoji: "🏁", color: "sky", stop: true },
    { id: "cheatsheet", desc: "Все методы, операторы и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
