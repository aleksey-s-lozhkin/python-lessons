/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 34,
    title: "Хранилище",
    subtitle: "ORM, модели, миграции, админка и Django shell",
  },
  pages: [
    { id: "home", desc: "6.5 «Хранилище»: PostgreSQL и Django ORM в проекте school. Модели Group, Student и Grade, миграции, админка, shell, фикстуры и команды.", file: "index.html", num: "🏠", title: "Обложка",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к уроку 6.5: проверяем PostgreSQL, psycopg2, проект school и переменные окружения, чтобы переезд на новую базу прошёл без сюрпризов.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "postgres", desc: "Подключение PostgreSQL к Django: установка psycopg2, настройки DATABASES, база school_db, пользователь и секреты в .env. Проверка соединения и разбор ошибок.", file: "01-postgres.html", num: "1", title: "PostgreSQL",
      short: "PostgreSQL", emoji: "🐘", color: "blue", stop: true },
    { id: "models", desc: "Модели Django: models.Model, поля, choices, Meta, __str__ и ForeignKey. Описываем Group, Student и Grade для проекта school и связываем их между собой.", file: "02-models.html", num: "2", title: "Модели",
      short: "Модели", emoji: "🧱", color: "teal", stop: true },
    { id: "migrations", desc: "Миграции Django: makemigrations и migrate, файлы в приложении, откат до версии и zero. Как перенести модели Group, Student и Grade в PostgreSQL и не потерять историю.", file: "03-migrations.html", num: "3", title: "Миграции",
      short: "Миграции", emoji: "📜", color: "amber", stop: true },
    { id: "admin", desc: "Админка Django: createsuperuser, регистрация моделей, list_display, list_filter и search_fields. Настраиваем удобный список групп, учеников и оценок в проекте school.", file: "04-admin.html", num: "4", title: "Админка",
      short: "Админка", emoji: "🎛", color: "violet", stop: true },
    { id: "shell", desc: "Django shell: create, get, filter, update и delete, QuerySet и обратные связи. Учимся проверять ORM-запросы в консоли на моделях Group, Student и Grade.", file: "05-shell.html", num: "5", title: "Django shell",
      short: "Shell", emoji: "💬", color: "sky", stop: true },
    { id: "fixtures", desc: "Фикстуры Django: dumpdata и loaddata, JSON, кодировка UTF-8, --indent и другие параметры. Сохраняем данные school в файл и загружаем их обратно.", file: "06-fixtures.html", num: "6", title: "Фикстуры",
      short: "Фикстуры", emoji: "🥫", color: "green", stop: true },
    { id: "commands", desc: "Кастомные команды Django: management/commands, BaseCommand, handle, get_or_create, call_command и loaddata. Автоматизируем наполнение school тестовыми учениками.", file: "07-commands.html", num: "7", title: "Кастомные команды",
      short: "Команды", emoji: "🕹", color: "rose", stop: true },
    { id: "homework", desc: "Домашка урока 6.5: PostgreSQL и .env, модели Group, Student и Grade, миграции, админка, shell-запросы, фикстуры и кастомная команда. 12 критериев и тест-кейсы без готового решения.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "orange", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка урока 6.5: настройки PostgreSQL и .env, поля моделей, ForeignKey, миграции, админка, ORM-запросы, фикстуры и кастомные команды. Таблицы и чек-лист.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
