/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 31,
    title: "Страница из бумаги",
    subtitle: "HTML: каркас страницы, текст, таблицы и формы",
  },
  pages: [
    { id: "home", desc: "6.2: HTML-каркас страницы, текст, ссылки, таблицы, формы и семантика. Практика и домашка без CSS.", file: "index.html", num: "🏠", title: "Страница из бумаги",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к уроку 6.2: папка web-practice, первый HTML-файл, PyCharm, браузер и DevTools.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "structure", desc: "HTML-каркас страницы: doctype, html, head, body, заголовки, абзацы, вложенность тегов и проверка в браузере.", file: "01-structure.html", num: "1", title: "Каркас страницы",
      short: "Каркас", emoji: "🧱", color: "teal", stop: true },
    { id: "text", desc: "Текст на странице: заголовки, абзацы, выделение, списки и логическая структура документа.", file: "02-text.html", num: "2", title: "Текст и списки",
      short: "Текст", emoji: "🔤", color: "blue", stop: true },
    { id: "links", desc: "Ссылки и изображения в HTML: href, относительные пути, alt, размеры и поведение при ошибке загрузки.", file: "03-links.html", num: "3", title: "Ссылки и картинки",
      short: "Ссылки", emoji: "🔗", color: "sky", stop: true },
    { id: "tables", desc: "HTML-таблицы для данных: table, caption, thead, tbody, th, td, scope и типичные ошибки.", file: "04-tables.html", num: "4", title: "Таблицы",
      short: "Таблицы", emoji: "📊", color: "teal", stop: true },
    { id: "forms", desc: "HTML-формы: form, input, label, name, method, action, GET и POST, обязательные поля и доступность.", file: "05-forms.html", num: "5", title: "Формы",
      short: "Формы", emoji: "📝", color: "amber", stop: true },
    { id: "semantics", desc: "Семантические теги HTML: header, nav, main, section, article, aside, footer, div и span, зачем это бэкендеру.", file: "06-semantics.html", num: "6", title: "Семантика и структура",
      short: "Семантика", emoji: "🧩", color: "green", stop: true },
    { id: "practice", desc: "Практика HTML: собрать страницу магазина без CSS — шапка, каталог, таблица, форма и подвал.", file: "07-practice.html", num: "7", title: "Собираем страницу",
      short: "Практика", emoji: "🏪", color: "violet", stop: true },
    { id: "homework", desc: "Домашка урока 6.2: сверстать страницу каталога на HTML без CSS, проверить структуру, доступность и сдать PR.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "orange", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка по HTML: структура документа, теги, ссылки, картинки, таблицы и формы.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
