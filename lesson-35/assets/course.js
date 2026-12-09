/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 35,
    title: "Шаблон и слепок",
    subtitle: "шаблоны Django: контекст, теги, фильтры и наследование",
  },
  pages: [
    { id: "home", desc: "6.6: шаблоны Django. Контекст, переменные, теги if и for, фильтры, наследование, include и url в проекте school.", file: "index.html", num: "🏠", title: "Обложка",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к уроку 6.6: проверяем папку templates, настройку APP_DIRS и первый шаблон, который открывается по адресу школы.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "context", desc: "Контекст Django: как контроллер передаёт данные в шаблон, как работают переменные и точечная нотация на примере студентов школы.", file: "01-context.html", num: "1", title: "Шаблон и контекст",
      short: "Контекст", emoji: "📦", color: "orange", stop: true },
    { id: "tags", desc: "Шаблонные теги Django if, elif, else, for и empty: условия, циклы и вложенность на примере списка студентов школы.", file: "02-tags.html", num: "2", title: "Теги if и for",
      short: "Теги", emoji: "🔀", color: "teal", stop: true },
    { id: "filters", desc: "Шаблонные фильтры Django: upper, lower, date, length, default и truncatechars, вертикальная черта и цепочки фильтров.", file: "03-filters.html", num: "3", title: "Фильтры",
      short: "Фильтры", emoji: "🎛", color: "violet", stop: true },
    { id: "base", desc: "Наследование шаблонов Django: base.html, теги extends и block, подшаблон header.html через include, структура папки templates.", file: "04-base.html", num: "4", title: "Базовый шаблон",
      short: "Наследование", emoji: "🧱", color: "blue", stop: true },
    { id: "urls", desc: "Тег url в шаблонах Django: имя маршрута, параметры, pk и reverse. Как избавиться от жёстко прописанных адресов в ссылках.", file: "05-urls.html", num: "5", title: "Ссылки и URL",
      short: "URL в шаблонах", emoji: "🔗", color: "amber", stop: true },
    { id: "pages", desc: "Страницы приложения students: список групп, студенты группы и карточка студента с оценками. Контроллеры, контекст и шаблоны Django.", file: "06-pages.html", num: "6", title: "Страницы студентов",
      short: "Страницы", emoji: "🏫", color: "sky", stop: true },
    { id: "errors", desc: "Типичные ошибки шаблонов Django: TemplateDoesNotExist, TemplateSyntaxError, пустой контекст, NoReverseMatch и забытый load. Как читать и лечить.", file: "07-errors.html", num: "7", title: "Ошибки шаблонов",
      short: "Ошибки", emoji: "🩺", color: "rose", stop: true },
    { id: "homework", desc: "Домашка урока 6.6: страницы групп и студентов, базовый шаблон, include, теги и фильтры, ссылки через url. 11 критериев и тест-кейсы.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка по шаблонам Django: синтаксис переменных, теги if for url, фильтры, наследование и структура папки templates.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
