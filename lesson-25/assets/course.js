/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 25,
    title: "Документация под ключ",
    subtitle: "Документация и безопасность API",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем API документировать и как это делать.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новая смена: ветка feature/docs и пакеты документации и CORS.", file: "00-start.html", num: "0", title: "Новая смена",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "docs", desc: "Документация прямо в коде: docstring и help_text.", file: "01-docs.html", num: "1", title: "Документация в коде",
      short: "Документация", emoji: "📝", color: "orange", stop: true },
    { id: "swagger", desc: "OpenAPI, drf-spectacular и Swagger UI по адресам.", file: "02-swagger.html", num: "2", title: "Витрина API",
      short: "Swagger UI", emoji: "🧾", color: "teal", stop: true },
    { id: "drf-docs", desc: "Ручное описание: теги, summary, параметры через extend_schema.", file: "03-drf-docs.html", num: "3", title: "Документация в коде",
      short: "extend_schema", emoji: "🏷️", color: "violet", stop: true },
    { id: "docs-practice", desc: "Доводка схемы: предупреждения, примеры, read_only.", file: "04-docs-practice.html", num: "4", title: "Доводка схемы",
      short: "Практика", emoji: "🧹", color: "blue", stop: true },
    { id: "cors", desc: "CORS: Origin, preflight и django-cors-headers.", file: "05-cors.html", num: "5", title: "Пропуск из соседнего зала",
      short: "CORS", emoji: "🔀", color: "rose", stop: true },
    { id: "integrations", desc: "Интеграции: requests, SDK, вебхуки и таймауты.", file: "06-integrations.html", num: "6", title: "Курьеры между сервисами",
      short: "Интеграции", emoji: "🔌", color: "amber", stop: true },
    { id: "security", desc: "Секреты в .env, DEBUG, HTTPS, лимиты и чек-лист.", file: "07-security.html", num: "7", title: "Сейф и охрана",
      short: "Безопасность", emoji: "🔐", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: документация, схема и оплата Stripe в тестовом режиме.", file: "08-homework.html", num: "8", title: "Смена на сдачу",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Таблицы, команды и словарь терминов урока.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
