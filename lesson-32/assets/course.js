/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 32,
    title: "Цвет и форма",
    subtitle: "CSS, Flex, адаптивность и Bootstrap",
  },
  pages: [
    { id: "home", desc: "6.3: CSS, Flex, адаптивность и Bootstrap. Оформляем страницу каталога и проверяем на телефоне.", file: "index.html", num: "🏠", title: "Цвет и форма",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к уроку 6.3: catalog.html из 6.2, styles.css, Bootstrap 5.3, браузер и DevTools.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "connect", desc: "CSS: зачем отделять стиль от структуры, как подключить styles.css, селекторы по тегу, классу и id.", file: "01-connect.html", num: "1", title: "Подключаем CSS",
      short: "CSS-подключение", emoji: "🎨", color: "violet", stop: true },
    { id: "textstyle", desc: "CSS для текста: color и background-color, font-family и font-size, line-height, классы для цен и заголовков, оформление таблицы.", file: "02-textstyle.html", num: "2", title: "Цвет и шрифт",
      short: "Цвет и шрифт", emoji: "🖌", color: "pink", stop: true },
    { id: "box", desc: "Блочная модель CSS: margin, padding, border, width, height, display и переполнение.", file: "03-box.html", num: "3", title: "Блоки и отступы",
      short: "Блоки", emoji: "📦", color: "amber", stop: true },
    { id: "flex", desc: "CSS Flexbox: display flex, justify-content, align-items, gap, flex-wrap, flex:1 и медиазапросы.", file: "04-flex.html", num: "4", title: "Flex и адаптивность",
      short: "Flex", emoji: "📐", color: "sky", stop: true },
    { id: "grid", desc: "Сетка Bootstrap: 12 колонок, row и col, breakpoints, вложенные строки и адаптивный каталог.", file: "05-grid.html", num: "5", title: "Сетка Bootstrap",
      short: "Сетка", emoji: "🧮", color: "blue", stop: true },
    { id: "bootstrap", desc: "Bootstrap 5.3: локальные файлы, container, сетка, карточки, кнопки, формы и проверка подключения.", file: "06-bootstrap.html", num: "6", title: "Bootstrap",
      short: "Bootstrap", emoji: "🅱️", color: "rose", stop: true },
    { id: "practice", desc: "Сборка макета магазина на Bootstrap: header, main, footer, каталог, боковая колонка и адаптивность.", file: "07-practice.html", num: "7", title: "Собираем макет",
      short: "Макет", emoji: "🏪", color: "green", stop: true },
    { id: "homework", desc: "Домашка урока 6.3: оформить страницу каталога на CSS и Bootstrap, проверить адаптивность и сдать PR.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "orange", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка по CSS: подключение, селекторы, свойства, блочная модель, Flex, сетка и Bootstrap.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
