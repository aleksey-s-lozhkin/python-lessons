/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 23,
    title: "Пропуска и охрана",
    subtitle: "JWT-авторизация и права доступа в DRF",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем API пропуска и кто кого пускает.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новая смена: ветка feature/permissions и simplejwt.", file: "00-start.html", num: "0", title: "Новая смена",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "auth", desc: "Аутентификация и авторизация: кто ты и что тебе можно.", file: "01-auth.html", num: "1", title: "Фейс-контроль",
      short: "JWT", emoji: "🪪", color: "orange", stop: true },
    { id: "token", desc: "Simple JWT: токен доступа, обновление и Bearer.", file: "02-token.html", num: "2", title: "Получить пропуск",
      short: "Токены", emoji: "🔑", color: "teal", stop: true },
    { id: "permissions", desc: "IsAuthenticated и права по умолчанию для API.", file: "03-permissions.html", num: "3", title: "Закрыть зал",
      short: "Права", emoji: "🚪", color: "violet", stop: true },
    { id: "moderator", desc: "Свой пермишен: группа модераторов и get_permissions.", file: "04-moderator.html", num: "4", title: "Модератор",
      short: "Свой пермишен", emoji: "🛡️", color: "blue", stop: true },
    { id: "owner", desc: "Права на объект: владелец, perform_create и has_object_permission.", file: "05-object-owner.html", num: "5", title: "Это мой столик",
      short: "Владелец", emoji: "🍽️", color: "rose", stop: true },
    { id: "scope", desc: "Своё меню: get_queryset и комбинирование прав.", file: "06-scope.html", num: "6", title: "Своё меню",
      short: "Своё меню", emoji: "📜", color: "amber", stop: true },
    { id: "checks", desc: "Обход по ролям: Postman и таблица статусов.", file: "07-postman.html", num: "7", title: "Обход по ролям",
      short: "Проверка", emoji: "🧪", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: JWT, модераторы, владельцы и права по action.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "JWT, пермишены, владельцы и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
