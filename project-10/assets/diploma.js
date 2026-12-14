/* Помогатор диплома: выбор темы по каталогу и паспорт проекта. */
(function () {
  "use strict";

  var DIRECTION_NAMES = {
    backend: "Backend",
    async: "Async",
    algorithm: "Algorithm",
    fullstack: "Fullstack",
  };
  var RISK_NAMES = { low: "низкий", mid: "средний", high: "высокий" };
  var LEVEL_NAMES = { "1": "спокойный", "2": "средний", "3": "плотный" };
  var SKILL_TO_DIRECTION = {
    django: "backend",
    fastapi: "async",
    algorithms: "algorithm",
    fullstack: "fullstack",
  };
  var STORAGE_KEY = "diploma-passport-v1";
  var PASSPORT_FIELDS = [
    "title",
    "direction",
    "team",
    "deadline",
    "user",
    "pain",
    "value",
    "metric",
    "mvp",
    "out",
    "stack",
    "tags",
    "risks",
    "first",
    "demo",
  ];

  function initPicker() {
    var table = document.getElementById("catalog-body");
    var form = document.getElementById("compass-form");
    if (!table || !form) return;

    var rows = Array.prototype.slice.call(table.querySelectorAll("tr"));
    var filters = Array.prototype.slice.call(document.querySelectorAll("[data-dir-filter]"));
    var result = document.getElementById("pick-result");
    var currentDirection = "all";

    function applyFilter() {
      rows.forEach(function (row) {
        row.hidden = currentDirection !== "all" && row.dataset.direction !== currentDirection;
      });
    }

    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        currentDirection = button.dataset.dirFilter || "all";
        filters.forEach(function (item) {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        applyFilter();
      });
    });

    function explanation(row, targetDirection, goal, skill) {
      var reasons = [];
      if (targetDirection !== "any" && row.dataset.direction === targetDirection) {
        reasons.push("совпадает с выбранным направлением");
      }
      if (skill && SKILL_TO_DIRECTION[skill] === row.dataset.direction) {
        reasons.push("опирается на твой опыт");
      }
      if (goal === "fast" && row.dataset.risk === "low") {
        reasons.push("низкий риск по срокам");
      }
      if (goal === "newstack" && (row.dataset.direction === "async" || row.dataset.direction === "algorithm")) {
        reasons.push("даёт новый стек или алгоритмическую практику");
      }
      if (goal === "portfolio" && (row.dataset.tags || "").split(",").length >= 7) {
        reasons.push("в ТЗ много критериев для портфолио");
      }
      if (!reasons.length) reasons.push("подходит по настроению и набору тегов");
      return "Почему: " + reasons.join("; ") + ".";
    }

    function makeCard(item, targetDirection, goal, skill) {
      var row = item.row;
      var card = document.createElement("div");
      card.className = "compass__card";

      var title = document.createElement("h4");
      title.textContent = row.dataset.title;
      card.appendChild(title);

      var meta = document.createElement("p");
      meta.textContent =
        DIRECTION_NAMES[row.dataset.direction] +
        " · " +
        (LEVEL_NAMES[row.dataset.level] || "средний") +
        " · риск: " +
        (RISK_NAMES[row.dataset.risk] || "средний");
      card.appendChild(meta);

      var why = document.createElement("p");
      why.textContent = explanation(row, targetDirection, goal, skill);
      card.appendChild(why);

      var tags = document.createElement("div");
      tags.className = "compass__tags";
      (row.dataset.tags || "").split(",").forEach(function (tag) {
        if (!tag.trim()) return;
        var span = document.createElement("span");
        span.className = "compass__tag";
        span.textContent = tag.trim();
        tags.appendChild(span);
      });
      card.appendChild(tags);

      return card;
    }

    function runPicker() {
      if (!result) return;
      var goal = document.getElementById("goal-select").value;
      var chosenDirection = document.getElementById("dir-select").value;
      var skill = document.getElementById("skill-select").value;
      var targetDirection =
        chosenDirection !== "any" ? chosenDirection : SKILL_TO_DIRECTION[skill] || "any";

      var scored = rows
        .filter(function (row) {
          return targetDirection === "any" || row.dataset.direction === targetDirection;
        })
        .map(function (row) {
          var score = 0;
          var tags = (row.dataset.tags || "").split(",");
          var level = Number(row.dataset.level || 2);
          var risk = row.dataset.risk || "mid";

          if (skill && SKILL_TO_DIRECTION[skill] === row.dataset.direction) score += 3;
          if (goal === "fast") {
            score += risk === "low" ? 3 : risk === "mid" ? 1 : 0;
            if (level >= 3) score -= 1;
          }
          if (goal === "portfolio") score += tags.length >= 7 ? 2 : 0;
          if (goal === "newstack" && (row.dataset.direction === "async" || row.dataset.direction === "algorithm")) score += 2;
          if (goal === "interesting" && (row.dataset.direction === "algorithm" || row.dataset.direction === "async")) score += 1;
          if (risk === "low") score += 1;
          return { row: row, score: score };
        })
        .sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return (a.row.dataset.level || "2").localeCompare(b.row.dataset.level || "2");
        });

      result.textContent = "";
      var heading = document.createElement("h3");
      heading.textContent = "Куда смотреть";
      result.appendChild(heading);

      if (!scored.length) {
        var empty = document.createElement("p");
        empty.className = "compass__empty";
        empty.textContent = "В этом направлении пока нет проектов из каталога. Выбери «Любое направление» или открой свои идеи ниже.";
        result.appendChild(empty);
        return;
      }

      var intro = document.createElement("p");
      intro.textContent =
        "Первые " +
        Math.min(3, scored.length) +
        " варианта по твоим ответам. Это не приговор, а старт для разговора с наставником.";
      result.appendChild(intro);

      scored.slice(0, 3).forEach(function (item) {
        result.appendChild(makeCard(item, targetDirection, goal, skill));
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      runPicker();
    });

    runPicker();
  }

  function initPassport() {
    var form = document.getElementById("passport-form");
    if (!form) return;

    var status = document.getElementById("passport-status");
    var markdown = document.getElementById("passport-markdown");
    var fields = {};
    PASSPORT_FIELDS.forEach(function (name) {
      fields[name] = document.getElementById("passport-" + name);
    });

    function collect() {
      var data = {};
      PASSPORT_FIELDS.forEach(function (name) {
        data[name] = fields[name] ? fields[name].value.trim() : "";
      });
      return data;
    }

    function fill(data) {
      PASSPORT_FIELDS.forEach(function (name) {
        if (fields[name]) fields[name].value = data[name] || "";
      });
    }

    function load() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) fill(JSON.parse(raw));
      } catch (error) {
        // localStorage может быть недоступен в приватном режиме — форма всё равно работает.
      }
    }

    function save(showMessage) {
      var data = collect();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        if (showMessage && status) status.textContent = "Сохранено в этом браузере.";
      } catch (error) {
        if (showMessage && status) status.textContent = "Браузер не разрешил сохранение. Скопируй Markdown вручную.";
      }
    }

    function buildMarkdown() {
      var data = collect();
      var blocks = [
        "# Паспорт проекта",
        "",
        "## Тема",
        data.title || "—",
        "",
        "## Задача и пользователь",
        "Пользователь: " + (data.user || "—"),
        "Боль: " + (data.pain || "—"),
        "Ценность: " + (data.value || "—"),
        "Метрика: " + (data.metric || "—"),
        "",
        "## MVP",
        data.mvp || "—",
        "",
        "## Вне рамок",
        data.out || "—",
        "",
        "## Стек и критерии",
        "Стек: " + (data.stack || "—"),
        "Теги: " + (data.tags || "—"),
        "",
        "## Риски и первые шаги",
        "Риски: " + (data.risks || "—"),
        "Первые шаги: " + (data.first || "—"),
        "",
        "## Демо",
        data.demo || "—",
      ];
      return blocks.join("\n");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      save(true);
    });

    form.addEventListener("input", function () {
      save(false);
    });

    var exportButton = document.getElementById("passport-export");
    if (exportButton && markdown) {
      exportButton.addEventListener("click", function () {
        markdown.hidden = false;
        markdown.textContent = buildMarkdown();
        if (status) status.textContent = "Markdown собран. Его можно скопировать в README или отправить наставнику.";
      });
    }

    var printButton = document.getElementById("passport-print");
    if (printButton) {
      printButton.addEventListener("click", function () {
        if (markdown) {
          markdown.hidden = false;
          markdown.textContent = buildMarkdown();
        }
        window.print();
      });
    }

    var resetButton = document.getElementById("passport-reset");
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        if (!window.confirm("Очистить паспорт в этом браузере?")) return;
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
          // ignore
        }
        form.reset();
        if (markdown) {
          markdown.hidden = true;
          markdown.textContent = "";
        }
        if (status) status.textContent = "Форма очищена.";
      });
    }

    load();
    if (status) status.textContent = "";
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPicker();
    initPassport();
  });
})();
