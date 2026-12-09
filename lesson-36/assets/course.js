/* Единственный источник правды о страницах урока.
   Порядок в массиве = порядок чтения и переходы «назад / дальше». */
window.COURSE = {
  lesson: {
    num: 36,
    title: "Два способа",
    subtitle: "FBV и CBV: функции и классы, CRUD на дженериках",
  },
  pages: [
    { id: "home", desc: "6.7: FBV и CBV в Django. View и TemplateView, ListView и DetailView, CRUD на дженериках, переопределение методов и выбор подхода в проекте school.", file: "index.html", num: "🏠", title: "Обложка",
      short: "Обложка", emoji: "🏠", color: "orange", stop: false },
    { id: "start", desc: "Подготовка к уроку 6.7: проверяем проект school, приложение students, данные в базе и первый маршрут, который вернёт класс.", file: "00-start.html", num: "0", title: "Подготовка",
      short: "Подготовка", emoji: "🧰", color: "slate", stop: false },
    { id: "fbv-cbv", desc: "FBV и CBV в Django: чем функция отличается от класса, что такое CRUD и HTTP-методы, какие преимущества даёт CBV и как читать класс представления.", file: "01-fbv-cbv.html", num: "1", title: "Функция или класс",
      short: "FBV и CBV", emoji: "🧩", color: "orange", stop: true },
    { id: "view", desc: "Базовый View и TemplateView в Django: методы get и post, template_name, as_view, жизненный цикл CBV, функции reverse и reverse_lazy.", file: "02-view.html", num: "2", title: "View и TemplateView",
      short: "View", emoji: "🎛", color: "teal", stop: true },
    { id: "list-detail", desc: "ListView и DetailView в Django: model, template_name, context_object_name, автоматическое имя шаблона, объект по pk и фильтрация через get_queryset.", file: "03-list-detail.html", num: "3", title: "ListView и DetailView",
      short: "Списки", emoji: "📋", color: "violet", stop: true },
    { id: "crud", desc: "CreateView, UpdateView и DeleteView в Django: поля формы, шаблон с csrf_token и form.as_p, success_url через reverse_lazy и маршруты для полного CRUD.", file: "04-crud.html", num: "4", title: "Create, Update, Delete",
      short: "CRUD", emoji: "🛠", color: "amber", stop: true },
    { id: "practice", desc: "Практика CRUD на CBV: пять классов, маршруты, базовый шаблон с меню, шаблоны списка, карточки и формы, проверка сценария по шагам.", file: "05-practice.html", num: "5", title: "CRUD практика",
      short: "Практика", emoji: "🧪", color: "blue", stop: true },
    { id: "override", desc: "Переопределение методов CBV в Django: super(), get_context_data, get_queryset, get_object, form_valid и form_invalid на примере студентов школы.", file: "06-override.html", num: "6", title: "Переопределение методов",
      short: "Методы", emoji: "🔧", color: "rose", stop: true },
    { id: "choose", desc: "Когда выбирать FBV, а когда CBV: критерии, типичные ошибки перевода контроллеров и вопросы для самопроверки по классам представлений Django.", file: "07-choose.html", num: "7", title: "Когда что выбирать",
      short: "Выбор", emoji: "🧭", color: "sky", stop: true },
    { id: "homework", desc: "Домашка урока 6.7: перевод контроллеров school на CBV, полный CRUD студентов, маршруты, шаблоны, счётчик просмотров и фильтр. 12 критериев и тест-кейсы.", file: "08-homework.html", num: "8", title: "Домашка по шагам",
      short: "Домашка", emoji: "🏁", color: "green", stop: true },
    { id: "cheatsheet", desc: "Шпаргалка по FBV и CBV в Django: классы представлений, атрибуты, методы, маршруты через as_view, reverse_lazy и таблица CRUD.", file: "09-cheatsheet.html", num: "📌", title: "Шпаргалка",
      short: "Шпаргалка", emoji: "📌", color: "slate", stop: false },
  ],
};
