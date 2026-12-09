/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 33,
    title: "Знакомство с Django",
    subtitle: "Проект, приложение, маршруты и первый ответ",
  },
  pages: [
    { id: "home", desc: "6.4: Django — установка, проект, приложение, маршруты, view и статика.", file: "index.html", num: "🏠", title: "Первый проект",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к 6.4: Python 3.12+, Poetry, Django 5.2, PyCharm и PowerShell.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "framework", desc: "Django: зачем нужен фреймворк, что такое MTV, из чего состоит проект и как не утонуть в деталях.", file: "01-framework.html", num: "1", title: "Зачем Django",
      short: "Фреймворк", emoji: "🧭", color: "sky", stop: true },
    { id: "install", desc: "Проверка установки Django 5.2 через Poetry: окружение проекта, pyproject.toml, версия и типичные ошибки.", file: "02-install.html", num: "2", title: "Установка",
      short: "Установка", emoji: "🧰", color: "amber", stop: true },
    { id: "project", desc: "Создание Django-проекта: django-admin startproject, структура папок, manage.py и запуск runserver.", file: "03-project.html", num: "3", title: "Проект",
      short: "Проект", emoji: "📦", color: "teal", stop: true },
    { id: "app", desc: "Django-приложение: startapp, регистрация в INSTALLED_APPS и зачем делить проект на приложения.", file: "04-app.html", num: "4", title: "Приложение",
      short: "Приложение", emoji: "🧩", color: "violet", stop: true },
    { id: "views", desc: "Django views: функция-контроллер, HttpRequest, HttpResponse и первый ответ браузеру.", file: "05-views.html", num: "5", title: "Контроллеры",
      short: "View", emoji: "🎛", color: "blue", stop: true },
    { id: "urls", desc: "URLconf Django: path, include, name, параметры адреса и связь маршрута с view.", file: "06-urls.html", num: "6", title: "Маршруты",
      short: "URLs", emoji: "🗺", color: "green", stop: true },
    { id: "static", desc: "Статика Django-приложения: STATIC_URL, папка students/static/students, подключение CSS и картинок прямыми путями.", file: "07-static.html", num: "7", title: "Статика",
      short: "Статика", emoji: "🖼", color: "rose", stop: true },
    { id: "homework", desc: "Домашка 6.4: продолжить проект school в ветке homework, добавить маршруты, две view и статику, сдать PR.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "orange", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка по Django: установка, структура проекта, команды, маршруты, view и статика.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
