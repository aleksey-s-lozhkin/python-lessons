/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 21,
    title: "Официанты и меню",
    subtitle: "REST, DRF, сериализаторы, ViewSet и Generic",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем API и Django REST Framework.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Готовим кухню: проект school-api, Django и DRF.", file: "00-start.html", num: "0", title: "Готовим кухню",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "rest", desc: "REST: правила обмена данными между клиентом и сервером.", file: "01-rest.html", num: "1", title: "Правила ресторана",
      short: "REST", emoji: "📜", color: "orange", stop: true },
    { id: "drf", desc: "DRF: готовая кухня и первый APIView.", file: "02-drf.html", num: "2", title: "Готовая кухня",
      short: "DRF", emoji: "🍳", color: "teal", stop: true },
    { id: "serializer", desc: "Сериализатор: переводчик между моделями и JSON.", file: "03-serializer.html", num: "3", title: "Переводчик заказов",
      short: "Сериализатор", emoji: "📝", color: "violet", stop: true },
    { id: "viewset", desc: "ViewSet и роутер: официант-универсал и карта маршрутов.", file: "04-viewset.html", num: "4", title: "Официант-универсал",
      short: "ViewSet", emoji: "🤵", color: "blue", stop: true },
    { id: "generic", desc: "Generic-классы: готовые блюда и миксины.", file: "05-generic.html", num: "5", title: "Готовые блюда",
      short: "Generic", emoji: "🍽️", color: "rose", stop: true },
    { id: "postman", desc: "Postman: проверяем API руками и читаем статусы.", file: "06-postman.html", num: "6", title: "Проверка заказа",
      short: "Postman", emoji: "📮", color: "amber", stop: true },
    { id: "steps", desc: "Собираем весь CRUD по шагам и проверяем в Postman.", file: "07-steps.html", num: "7", title: "CRUD по шагам",
      short: "По шагам", emoji: "🚧", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: модели, ViewSet для курса, Generic для уроков.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "REST, DRF, сериализаторы, ViewSet, Generic и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
