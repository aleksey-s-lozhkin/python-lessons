/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 19,
    title: "Объекты и их чертежи",
    subtitle: "ООП: классы, объекты, атрибуты, методы и тесты",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем ООП и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект shop-core на Poetry, GitFlow, линтеры и pytest.", file: "00-start.html", num: "0", title: "Готовим проект",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "oop", desc: "Что такое ООП, класс и объект, атрибуты и экземпляры.", file: "01-oop.html", num: "1", title: "Классы и объекты",
      short: "Классы", emoji: "🧱", color: "orange", stop: true },
    { id: "init", desc: "Конструктор __init__, self и docstring: объект собирается сам.", file: "02-init.html", num: "2", title: "Конструктор __init__",
      short: "__init__", emoji: "🛠️", color: "teal", stop: true },
    { id: "methods", desc: "Методы класса: действия, которые умеет объект.", file: "03-methods.html", num: "3", title: "Методы класса",
      short: "Методы", emoji: "🎬", color: "violet", stop: true },
    { id: "classdata", desc: "Атрибуты уровня класса: общее для всех объектов.", file: "04-classdata.html", num: "4", title: "Атрибуты класса",
      short: "Общие данные", emoji: "🗂️", color: "blue", stop: true },
    { id: "principles", desc: "Инкапсуляция, наследование и полиморфизм — три кита ООП.", file: "05-principles.html", num: "5", title: "Три кита ООП",
      short: "Принципы", emoji: "🐋", color: "rose", stop: true },
    { id: "tests", desc: "TDD, pytest, фикстуры и тесты для классов.", file: "06-tests.html", num: "6", title: "Тесты и TDD",
      short: "Тесты", emoji: "🧪", color: "amber", stop: true },
    { id: "steps", desc: "Собираем класс по шагам и разбираем типичные ошибки.", file: "07-steps.html", num: "7", title: "Класс по шагам",
      short: "По шагам", emoji: "🚧", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: классы Product и Category, счётчики, тесты, PR.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Синтаксис, методы, ошибки и словарь терминов на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
