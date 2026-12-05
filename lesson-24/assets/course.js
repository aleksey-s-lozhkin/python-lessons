/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 24,
    title: "Контроль качества",
    subtitle: "Валидаторы, пагинация и тесты в DRF",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем проверять данные, делить списки и тестировать API.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Новая смена: ветка feature/validators и coverage.", file: "00-start.html", num: "0", title: "Новая смена",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "validators", desc: "Проверка данных: is_valid, ValidationError и ответ 400.", file: "01-validators.html", num: "1", title: "Проверка заказа",
      short: "Валидаторы", emoji: "✅", color: "orange", stop: true },
    { id: "validator-class", desc: "Валидатор-функция и класс с __call__, Meta.validators.", file: "02-validator-class.html", num: "2", title: "Служба контроля",
      short: "Класс-валидатор", emoji: "🛡️", color: "teal", stop: true },
    { id: "pagination", desc: "Списки по страницам: PageNumberPagination и JSON с count.", file: "03-pagination.html", num: "3", title: "Меню по страницам",
      short: "Пагинация", emoji: "📄", color: "violet", stop: true },
    { id: "pagination-custom", desc: "Свой пагинатор, pagination_class и PAGE_SIZE.", file: "04-pagination-custom.html", num: "4", title: "Порции на выбор",
      short: "Своя пагинация", emoji: "🍽️", color: "blue", stop: true },
    { id: "tests", desc: "Первые тесты: unittest, APITestCase, APIClient, reverse.", file: "05-tests.html", num: "5", title: "Дегустация",
      short: "Тесты", emoji: "🧪", color: "rose", stop: true },
    { id: "tests-setup", desc: "setUp, force_authenticate и покрытие тестами.", file: "06-tests-setup.html", num: "6", title: "Тест-кейсы",
      short: "setUp", emoji: "🔬", color: "amber", stop: true },
    { id: "run", desc: "Полный прогон тестов и чек-лист качества API.", file: "07-run.html", num: "7", title: "Перед сдачей",
      short: "Прогон", emoji: "🚦", color: "sky", stop: true },
    { id: "homework", desc: "Домашка: валидатор ссылки, подписка, пагинация и тесты.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Валидаторы, пагинаторы, тесты и словарь терминов.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
