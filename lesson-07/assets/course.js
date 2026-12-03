/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 7,
    title: "Циклы: while, break и continue",
    subtitle: "повторяем, пока условия, выходим вовремя и выбираем цикл",
  },
  pages: [
    { id: "home", desc: "Обложка урока: зачем нужен while и как читать урок.", file: "index.html", num: "🏠", title: "Обложка урока",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Проект english-trainer, новые демо-файлы и первый запуск.", file: "00-start.html", num: "0", title: "Продолжаем: проект english-trainer",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "while", desc: "Цикл while: повторяем код, пока условие истинно.", file: "01-while.html", num: "1", title: "while: повторяем, пока условие верно",
      short: "while", emoji: "🔁", color: "blue", stop: true },
    { id: "input", desc: "while и input: цикл, который разговаривает с пользователем.", file: "02-input.html", num: "2", title: "while и input: цикл с диалогом",
      short: "while и input", emoji: "💬", color: "orange", stop: true },
    { id: "whiletrue", desc: "while True: бесконечный цикл, который завершается через break.", file: "03-while-true.html", num: "3", title: "while True и break: выход из бесконечности",
      short: "while True", emoji: "♾️", color: "teal", stop: true },
    { id: "break", desc: "break в while и for: досрочный выход из цикла.", file: "04-break.html", num: "4", title: "break: досрочный выход из цикла",
      short: "break", emoji: "🚪", color: "violet", stop: true },
    { id: "continue", desc: "continue: пропускаем одну итерацию и идём дальше.", file: "05-continue.html", num: "5", title: "continue: пропускаем итерацию",
      short: "continue", emoji: "⏭️", color: "amber", stop: true },
    { id: "choose", desc: "Как выбрать цикл: for или while, и как их не перепутать.", file: "06-choose.html", num: "6", title: "Как выбрать цикл: for или while",
      short: "Выбор цикла", emoji: "🧭", color: "green", stop: true },
    { id: "errors", desc: "Частые ошибки с циклами и настоящие тексты Python.", file: "07-errors.html", num: "7", title: "Ошибки цикла: ловушки и их лечение",
      short: "Ошибки", emoji: "⚠️", color: "rose", stop: true },
    { id: "homework", desc: "Домашка: тренажёр английского на цикле.", file: "08-homework.html", num: "8", title: "Домашка: тренажёр английского на цикле",
      short: "Домашка", emoji: "🏁", color: "sky", stop: true },
    { id: "cheatsheet", desc: "Все конструкции цикла, таблицы и ошибки урока на одной странице.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
