/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 30,
    title: "Невидимая сеть",
    subtitle: "как работает веб: сеть, DNS, HTTP и сервер без фреймворка",
  },
  pages: [
    { id: "home", desc: "Как работает веб: IP-адреса, домены и DNS, HTTP-запросы и коды ответов, curl, Postman и первый сервер на Python без фреймворка.", file: "index.html", num: "🏠", title: "Обложка",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Готовим рабочее место к уроку о вебе: PowerShell, Python 3.12+, PyCharm, curl.exe и Postman. Проверяем, что всё под рукой.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "network", desc: "IP-адреса и порты, домены и DNS, путь запроса от браузера до сервера. Команды ipconfig и tracert, loopback 127.0.0.1 и разбор URL.", file: "01-network.html", num: "1", title: "Как письмо находит адресата",
      short: "Сеть и DNS", emoji: "🌐", color: "sky", stop: true },
    { id: "http", desc: "HTTP-запрос и HTTP-ответ, методы GET и POST, заголовки и статус-коды 200, 301, 404, 500. Что такое HTTPS и как читать ответ сервера.", file: "02-http.html", num: "2", title: "Запрос и ответ",
      short: "HTTP", emoji: "📨", color: "teal", stop: true },
    { id: "curl", desc: "Проверка HTTP без браузера: curl.exe в PowerShell, флаги -i, -v, -X, -H, --data-raw, Postman и запросы GET и POST к httpbin.org.", file: "03-curl.html", num: "3", title: "Проверка без браузера",
      short: "curl и Postman", emoji: "🧪", color: "amber", stop: true },
    { id: "server", desc: "Первый веб-сервер на чистом Python: http.server, HTTPServer и BaseHTTPRequestHandler, обработка GET и POST, Content-Type и запуск на 127.0.0.1:8000.", file: "04-server.html", num: "4", title: "Сервер без фреймворка",
      short: "Свой сервер", emoji: "🖥", color: "violet", stop: true },
    { id: "getpost", desc: "Чем GET отличается от POST: query string и тело запроса, JSON и form-urlencoded, Content-Type и коды ответов. Как выбрать метод и не потерять данные.", file: "05-getpost.html", num: "5", title: "GET и POST",
      short: "GET и POST", emoji: "🔀", color: "blue", stop: true },
    { id: "webapp", desc: "Веб-приложение как клиент-серверная система: контроллеры, модели и отображения, API, зачем нужен фреймворк и чем поможет Django.", file: "06-webapp.html", num: "6", title: "Что такое веб-приложение",
      short: "Веб-приложение", emoji: "🧩", color: "green", stop: true },
    { id: "practice", desc: "Собираем мини-сервер на Python: отдаёт HTML-страницу на GET /, принимает POST /echo, печатает тело и возвращает JSON. Проверка через curl.exe.", file: "07-practice.html", num: "7", title: "Свой мини-сервер",
      short: "Практика", emoji: "🛠", color: "rose", stop: true },
    { id: "homework", desc: "Домашка урока 6.1: tracert 8.8.8.8, POST в Postman на httpbin.org/post, curl GET и POST, мини-сервер с GET / и POST /echo, разбор кодов ответа.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "orange", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка урока 6.1: IP и DNS, URL, методы HTTP, коды ответов, заголовки, команды curl.exe и PowerShell, мини-сервер на Python.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
