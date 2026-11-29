/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 18,
    title: "Данные, которые путешествуют",
    subtitle: "JSON, API, requests, секреты, тесты и время — по-человечески",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем всё это и как читать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Создаём проект, ставим библиотеки, запускаем первую программу.", file: "00-start.html", num: "0", title: "Готовим PyCharm",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "json", desc: "Универсальный формат, в котором данные едут между программами.", file: "01-json.html", num: "1", title: "JSON: коробка для данных",
      short: "JSON", emoji: "📦", color: "orange", stop: true },
    { id: "web", desc: "Клиент и сервер, HTTP, адреса и статус-коды — на пальцах.", file: "02-web.html", num: "2", title: "Как данные едут по интернету",
      short: "Сеть", emoji: "🌐", color: "teal", stop: true },
    { id: "api", desc: "Как заказать данные у чужого сервиса и зачем нужна документация.", file: "03-api.html", num: "3", title: "API: меню для данных",
      short: "API", emoji: "🍽️", color: "blue", stop: true },
    { id: "requests", desc: "Отправляем HTTP-запросы из Python и читаем ответы.", file: "04-requests.html", num: "4", title: "requests: курьер из Python",
      short: "requests", emoji: "🚲", color: "violet", stop: true },
    { id: "secrets", desc: "Прячем токены от Git и всего мира: .env и .env.example.", file: "05-secrets.html", num: "5", title: "Секреты: файл .env",
      short: "Секреты", emoji: "🔐", color: "rose", stop: true },
    { id: "mock", desc: "Тестируем код без интернета: дублёры, Mock и patch.", file: "06-mock.html", num: "6", title: "Дублёры: Mock и patch",
      short: "Тесты", emoji: "🎭", color: "amber", stop: true },
    { id: "datetime", desc: "Даты и время в Python: создать, отформатировать, изменить.", file: "07-datetime.html", num: "7", title: "Время: библиотека datetime",
      short: "Время", emoji: "🕰️", color: "sky", stop: true },
    { id: "homework", desc: "Пошаговый разбор домашки: от ветки до pull request.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Все методы, коды и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
