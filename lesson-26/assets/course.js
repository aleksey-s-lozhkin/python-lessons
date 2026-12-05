/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 26,
    title: "Фоновая кухня",
    subtitle: "Celery: отложенные и периодические задачи",
  },
  pages: [
    { id: "home", desc: "Обложка урока: запрос отвечает сразу, работа идёт на кухне.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новая смена: ветка feature/celery, celery и redis.", file: "00-start.html", num: "0", title: "Новая смена",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "why", desc: "Синхронно и асинхронно: брокер, worker и зачем очередь.", file: "01-why.html", num: "1", title: "Официант и кухня",
      short: "Зачем Celery", emoji: "🍽️", color: "orange", stop: true },
    { id: "setup", desc: "Установка, celery.py и настройки CELERY_* в Django.", file: "02-setup.html", num: "2", title: "Пневмопочта",
      short: "Настройка", emoji: "⚙️", color: "teal", stop: true },
    { id: "tasks", desc: "@shared_task, delay, apply_async и AsyncResult.", file: "03-tasks.html", num: "3", title: "Рецепты на кухне",
      short: "Задачи", emoji: "📋", color: "violet", stop: true },
    { id: "deferred", desc: "Отложенные задачи, retry и идемпотентность.", file: "04-deferred.html", num: "4", title: "Заказ на потом",
      short: "Отложенные", emoji: "⏳", color: "blue", stop: true },
    { id: "periodic", desc: "Celery beat, CELERY_BEAT_SCHEDULE и расписание.", file: "05-periodic.html", num: "5", title: "Будильник кухни",
      short: "Периодические", emoji: "⏰", color: "amber", stop: true },
    { id: "monitoring", desc: "Логи worker, статусы задач и ошибки брокера.", file: "06-monitoring.html", num: "6", title: "Кухня под контролем",
      short: "Мониторинг", emoji: "🔍", color: "rose", stop: true },
    { id: "when", desc: "Когда Celery не нужна и что проверить перед внедрением.", file: "07-when.html", num: "7", title: "Когда кухня не нужна",
      short: "Когда не нужна", emoji: "🧭", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: Celery, рассылка писем и периодическая задача.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Настройки, задачи, beat и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
