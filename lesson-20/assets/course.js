/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 20,
    title: "Обёртки и замки",
    subtitle: "декораторы, методы классов, режимы доступа, геттеры и сеттеры",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем декораторы и защита данных.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Возвращаемся в shop-core: ветка, структура, pytest.", file: "00-start.html", num: "0", title: "Готовим ветку",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "decorators", desc: "Декоратор — обёртка вокруг функции: зачем, как работает, синтаксис @.", file: "01-decorators.html", num: "1", title: "Декораторы",
      short: "Декораторы", emoji: "🎁", color: "orange", stop: true },
    { id: "classmethod", desc: "@classmethod и cls: методы уровня класса и альтернативные конструкторы.", file: "02-classmethod.html", num: "2", title: "Класс-методы",
      short: "classmethod", emoji: "🏛️", color: "teal", stop: true },
    { id: "staticmethod", desc: "@staticmethod: функция внутри класса без self и cls.", file: "03-staticmethod.html", num: "3", title: "Статик-методы",
      short: "staticmethod", emoji: "🧷", color: "violet", stop: true },
    { id: "access", desc: "Публичные, защищённые и приватные атрибуты, name mangling.", file: "04-access.html", num: "4", title: "Режимы доступа",
      short: "Доступ", emoji: "🔒", color: "blue", stop: true },
    { id: "property", desc: "@property: геттер превращает метод в атрибут.", file: "05-property.html", num: "5", title: "Декоратор property",
      short: "property", emoji: "🪟", color: "rose", stop: true },
    { id: "setter", desc: "Сеттер и делитер: контролируем изменение и удаление значения.", file: "06-setter.html", num: "6", title: "Сеттеры и делитеры",
      short: "Сеттеры", emoji: "🎛️", color: "amber", stop: true },
    { id: "steps", desc: "Собираем финальный класс и выбираем тип метода и режим доступа.", file: "07-steps.html", num: "7", title: "Класс по шагам",
      short: "По шагам", emoji: "🚧", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: приватный products, add_product, геттер, new_product, цена под защитой.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Синтаксис декораторов, методы, доступ, ошибки и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
