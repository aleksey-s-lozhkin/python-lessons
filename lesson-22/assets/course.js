/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 22,
    title: "Блюда с начинкой",
    subtitle: "Сериализаторы: вычисляемые поля, вложенность и фильтрация",
  },
  pages: [
    { id: "home", desc: "Обложка урока: что нового узнаем про сериализаторы.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новая смена: ветка feature/serializers и django-filter.", file: "00-start.html", num: "0", title: "Новая смена",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "serializer", desc: "Ручной Serializer: поля, read_only, create и update.", file: "01-serializer.html", num: "1", title: "Бланк заказа",
      short: "Serializer", emoji: "📋", color: "orange", stop: true },
    { id: "modelserializer", desc: "ModelSerializer: форма из модели, fields и read_only_fields.", file: "02-modelserializer.html", num: "2", title: "Бланк из карточки",
      short: "ModelSerializer", emoji: "🧾", color: "teal", stop: true },
    { id: "methodfield", desc: "SerializerMethodField: вычисляемые поля в ответе.", file: "03-methodfield.html", num: "3", title: "Блюдо по расчёту",
      short: "Метод-поле", emoji: "➗", color: "violet", stop: true },
    { id: "nested", desc: "Вложенный вывод: уроки внутри курса, many=True.", file: "04-nested.html", num: "4", title: "Блюдо с начинкой",
      short: "Вложенность", emoji: "🥘", color: "blue", stop: true },
    { id: "nested-create", desc: "Вложенное создание: create с pop и циклом.", file: "05-nested-create.html", num: "5", title: "Заказ с гарниром",
      short: "Вложенное создание", emoji: "🍱", color: "rose", stop: true },
    { id: "filtering", desc: "Фильтрация: SearchFilter и OrderingFilter.", file: "06-filtering.html", num: "6", title: "Поиск и порядок",
      short: "Фильтры", emoji: "🔎", color: "amber", stop: true },
    { id: "filter-package", desc: "django-filter: точная фильтрация по полям.", file: "07-filter-package.html", num: "7", title: "Точный фильтр",
      short: "django-filter", emoji: "🎯", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: платежи, количество уроков, вложенность и фильтры.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Сериализаторы, вложенность, фильтрация и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
