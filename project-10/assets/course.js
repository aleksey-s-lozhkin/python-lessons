/* Единственный источник правды о страницах проекта.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: "9.Д",
    title: "Диплом",
    subtitle: "От выбора темы до защиты",
  },
  pages: [
    { id: "home", desc: "Дипломный проект этапа 9: выбрать тему из 23 проектов, собрать паспорт, спланировать три недели и защитить результат.", file: "index.html", num: "🏠", title: "Обложка",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "pick", desc: "9.1 Компас диплома: четыре направления, каталог 23 проектов, чтение тегов и пошаговый выбор темы под характер и сроки.", file: "01-pick.html", num: "1", title: "9.1 Компас диплома",
      short: "Компас", emoji: "🧭", color: "blue", stop: true },
    { id: "passport", desc: "9.2 Паспорт проекта: пользователь и боль, ценность, MVP, стек, критерии приёмки, риски и план на три недели.", file: "02-passport.html", num: "2", title: "9.2 Паспорт проекта",
      short: "Паспорт", emoji: "🪪", color: "teal", stop: true },
    { id: "plan", desc: "План на три недели: что сделать в первую, вторую и третью неделю, какие артефакты нужны и где проходит консультация.", file: "03-plan.html", num: "3", title: "План на 3 недели",
      short: "План", emoji: "🗓", color: "violet", stop: true },
    { id: "build", desc: "Сборка и контроль: MVP, Definition of Done, тесты, Docker, README, OpenAPI, демо-данные и управление объемом.", file: "04-build.html", num: "4", title: "Сборка и контроль",
      short: "Сборка", emoji: "🛠", color: "amber", stop: true },
    { id: "defense", desc: "9.3 Защита: тайминг 10–12 минут, слайды, живое демо, вопросы, STAR, бизнес-ценность и репетиция.", file: "05-defense.html", num: "5", title: "9.3 Защита",
      short: "Защита", emoji: "🎤", color: "rose", stop: true },
    { id: "submit", desc: "Чек-лист и сдача: критерии по направлениям, проверка репозитория, демо, тестов, Docker, README и финальная самопроверка.", file: "06-submit.html", num: "6", title: "Чек-лист и сдача",
      short: "Сдача", emoji: "🏁", color: "green", stop: true },
  ],
};
