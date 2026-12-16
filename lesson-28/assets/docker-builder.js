/* Конструктор Dockerfile для бонус-страницы урока 8.1.
   Генератор не зависит от DOM: его можно вызывать из Node (см. tools/builder-check.cjs). */
(function (global) {
  "use strict";

  const FRAMEWORKS = {
    django: {
      label: "Django",
      kind: "WSGI",
      server: "gunicorn",
      module: "config.wsgi:application",
    },
    fastapi: {
      label: "FastAPI",
      kind: "ASGI",
      server: "uvicorn",
      module: "app.main:app",
    },
  };

  const DEFAULTS = {
    framework: "django",
    module: FRAMEWORKS.django.module,
    port: 8000,
    python: "3.12",
    pkg: "pip",
    base: "slim",
    cache: "deps",
    stages: "single",
    user: "appuser",
    cmd: "exec",
    ignore: "standard",
  };

  const IGNORE_LISTS = {
    min: [
      ["# Git, секреты и окружение", [".git", ".env", ".venv"]],
      ["# Python-кэш", ["__pycache__", "*.pyc"]],
    ],
    standard: [
      ["# Git, секреты и окружение", [".git", ".env", ".venv"]],
      ["# Python-кэш", ["__pycache__", "*.pyc", ".pytest_cache"]],
      ["# Локальные данные и результат collectstatic", ["*.sqlite3", "staticfiles"]],
    ],
    max: [
      ["# Git, секреты и окружение", [".git", ".gitignore", ".env", ".env.local", ".venv", "venv", "env"]],
      ["# Python-кэш", ["__pycache__", "*.pyc", "*.pyo", "*.pyd", ".Python", ".pytest_cache", ".mypy_cache", ".ruff_cache"]],
      ["# Сборка и упаковка", ["build", "dist", "*.egg", "*.egg-info", "*.so"]],
      ["# Локальные данные и артефакты", ["*.sqlite3", "staticfiles", "media", "htmlcov", ".coverage", "coverage", "*.log", ".DS_Store"]],
      ["# IDE", [".idea", ".vscode"]],
    ],
  };

  const STEPS = [
    {
      id: "project",
      label: "Проект",
      stateKey: "framework",
      title: "Что запускаем?",
      desc: "Django или FastAPI — от этого зависит сервер и команда в CMD. Имя модуля и порт подставятся автоматически, но их можно поправить.",
      options: [
        {
          value: "django",
          title: "Django",
          hint: "WSGI · gunicorn",
          why:
            "Django — WSGI-приложение, поэтому в контейнере его запускает <code>gunicorn</code>. Он держит несколько воркеров и не перезагружает код на ходу. <code>runserver</code> остаётся для локальной отладки: это dev-сервер, не для нагрузки. По умолчанию берём модуль <code>config.wsgi:application</code>; если твой проект называется иначе, поправь путь.",
        },
        {
          value: "fastapi",
          title: "FastAPI",
          hint: "ASGI · uvicorn",
          why:
            "FastAPI — ASGI-приложение, поэтому его запускает <code>uvicorn</code>: он понимает <code>async</code> и умеет держать соединения. Для учебного и небольшого прода этого достаточно; на большей нагрузке можно добавить воркеры. По умолчанию модуль — <code>app.main:app</code>; если приложение лежит в другом файле, поправь.",
        },
      ],
    },
    {
      id: "pkg",
      label: "Зависимости",
      stateKey: "pkg",
      title: "Как ставить зависимости?",
      desc: "От этого зависит, какие файлы копировать и что запускать в RUN.",
      options: [
        {
          value: "pip",
          title: "pip + requirements.txt",
          hint: "привычный путь",
          why:
            "pip ставит пакеты из <code>requirements.txt</code> — те же версии, что у тебя локально. <code>--no-cache-dir</code> не оставляет кэш pip в слое. Сервер (<code>gunicorn</code> или <code>uvicorn</code>) ставим явно: в requirements его может не быть — так же, как в уроке 8.1.",
        },
        {
          value: "uv",
          title: "uv + pyproject.toml",
          hint: "по uv.lock",
          why:
            "<code>uv sync --frozen</code> ставит точные версии из <code>uv.lock</code>, а не «что-нибудь новое». Нужен <code>uv.lock</code> в репозитории: без него сборка с <code>--frozen</code> упадёт. uv создаёт <code>.venv</code>, поэтому в конце добавим его <code>bin</code> в <code>PATH</code>. Сервер проверяем отдельно: если его нет в lock, <code>uv pip install</code> доустановит его в <code>.venv</code>. Правильнее добавить сервер в <code>pyproject.toml</code> и пересобрать lock.",
        },
        {
          value: "poetry",
          title: "Poetry + pyproject.toml",
          hint: "по poetry.lock",
          why:
            "Poetry ставит зависимости по <code>poetry.lock</code> — версии повторяются от машины к машине. Нужны <code>pyproject.toml</code> и <code>poetry.lock</code> в репозитории. <code>poetry install --only main --no-root</code> ставит только основные зависимости и не устанавливает сам проект. Poetry создаёт <code>.venv</code> внутри проекта: в конце добавим его <code>bin</code> в <code>PATH</code>. Сервер проверяем отдельно: если его нет в зависимостях, <code>pip</code> внутри <code>.venv</code> доустановит его. Правильнее добавить сервер в <code>pyproject.toml</code> и пересобрать lock.",
        },
      ],
    },
    {
      id: "base",
      label: "База",
      stateKey: "base",
      title: "На каком образе собираем?",
      desc: "Версия Python берётся из селектора, а slim или полный образ — из карточек. В двухэтапной сборке полный образ достанется только builder'у, в runtime всё равно поедет slim.",
      options: [
        {
          value: "slim",
          title: "slim",
          hint: "без компиляторов и лишних утилит",
          why:
            "slim — тот же Python, но без компиляторов, git и лишних утилит. Если зависимости приезжают готовыми пакетами (wheels), этого достаточно: образ меньше, и в нём меньше лишнего. Если пакет собирается из исходников, компилятора в slim может не хватить — тогда выбери полный образ.",
        },
        {
          value: "full",
          title: "полный",
          hint: "с компиляторами и системными пакетами",
          why:
            "Полный <code>python</code> тащит с собой компиляторы и системные пакеты. Он выручит, если зависимость собирается из исходников. В одноэтапной сборке всё это останется в финальном образе; в двухэтапной — только в builder'е, а runtime получит slim. Поэтому полный образ обычно выбирают вместе с multi-stage.",
        },
      ],
      footnote:
        "Alpine не предлагаю: он меньше, но в нём musl вместо glibc, и часть готовых wheels (например, для psycopg) для него не собрана. Пришлось бы ставить компиляторы и собирать заново — выигрыш по размеру съедается.",
    },
    {
      id: "cache",
      label: "Слои",
      stateKey: "cache",
      title: "Что копируем первым?",
      desc: "Порядок COPY определяет, сколько слоёв пересоберётся после правки кода.",
      options: [
        {
          value: "deps",
          title: "Сначала зависимости",
          hint: "кэш живёт дольше",
          why:
            "Сначала копируем только манифест зависимостей и ставим их. Слой установки переживает правки кода: меняешь <code>views.py</code> — пакеты не переустанавливаются. Это главный приём кэша из урока 8.1: редкое — выше, частое — ниже.",
        },
        {
          value: "code",
          title: "Сначала весь код",
          hint: "файл короче, кэш — нет",
          why:
            "Сначала копируем весь проект. Файл короче, но любая правка <code>.py</code>, шаблона или конфига меняет контекст — и установка зависимостей выполняется заново. Для учебного проекта терпимо, для ежедневной работы дорого.",
        },
      ],
    },
    {
      id: "stages",
      label: "Этапы",
      stateKey: "stages",
      title: "Сколько этапов в Dockerfile?",
      desc: "Один FROM или два: builder и runtime.",
      options: [
        {
          value: "single",
          title: "Один этап",
          hint: "проще и короче",
          why:
            "Один <code>FROM</code>: проще и быстрее. В образе остаётся всё, что нужно для установки: компиляторы (если выбран полный образ), pip, uv или Poetry и их кэши. Для готовых пакетов (wheels) это нормально; для сборки из исходников — лишний вес.",
        },
        {
          value: "multi",
          title: "Два этапа",
          hint: "builder → runtime",
          why:
            "Первый этап, <code>builder</code>, ставит зависимости. Второй, <code>runtime</code>, получает только результат: <code>/install</code> для pip или <code>.venv</code> для uv и Poetry. Компиляторы и менеджер зависимостей в runtime не попадают, а базой runtime всегда становится slim. Цена — ещё один <code>FROM</code> и более длинный файл; зато образ чище.",
        },
      ],
    },
    {
      id: "user",
      label: "Пользователь",
      stateKey: "user",
      title: "От кого работает процесс?",
      desc: "USER appuser — привычка для прода; root — проще, но опаснее.",
      options: [
        {
          value: "appuser",
          title: "appuser",
          hint: "не root",
          why:
            "Процесс не root: если приложение взломают, у атакующего меньше прав внутри контейнера. Код и каталоги отдаём <code>appuser</code>. Для Django заранее создаём <code>staticfiles</code> и <code>media</code>, чтобы смонтированные тома не оказались во владении root. В slim есть <code>useradd</code>, так что всё работает без установки пакетов.",
        },
        {
          value: "root",
          title: "root",
          hint: "меньше строк, больше риска",
          why:
            "От root проще: не нужно менять владельца файлов. Но любой пролом в приложении сразу даёт root внутри контейнера. Для локальной песочницы это удобно, для сервера — плохая идея. В уроке 8.1 мы добавляем <code>appuser</code> именно поэтому.",
        },
      ],
    },
    {
      id: "cmd",
      label: "Запуск",
      stateKey: "cmd",
      title: "Как записать команду запуска?",
      desc: "exec-форма важна для сигналов остановки.",
      options: [
        {
          value: "exec",
          title: "exec-форма",
          hint: "CMD [\"…\"]",
          why:
            "exec-форма — массив в квадратных скобках. Docker запускает сервер напрямую, тот становится процессом №1 и получает <code>SIGTERM</code> при <code>docker stop</code>. Сервер успевает корректно завершиться. Для веб-приложения нужно именно так.",
        },
        {
          value: "shell",
          title: "shell-форма",
          hint: "CMD … без скобок",
          why:
            "Без квадратных скобок Docker запускает <code>/bin/sh -c</code>, а сервер становится её дочерним процессом. Сигнал остановки получит shell, и <code>docker stop</code> может ждать таймаут, а потом убить контейнер. Это полезно уметь узнавать в чужих Dockerfile, но для своего веб-сервера так не делай.",
        },
      ],
    },
    {
      id: "ignore",
      label: ".dockerignore",
      stateKey: "ignore",
      title: "Что не отправлять в контекст?",
      desc: "Чем меньше лишнего уедет в контекст, тем быстрее сборка и меньше шансов утащить секреты.",
      options: [
        {
          value: "min",
          title: "Минимальный",
          hint: "гит, секреты, venv, Python-кэш",
          why:
            "Минимум закрывает самое опасное: <code>.git</code>, <code>.venv</code> и <code>.env</code>, плюс <code>__pycache__</code>. Но локальная база, <code>staticfiles</code> и кэш pytest всё ещё поедут в контекст — сборка будет тяжелее, а лишние файлы попадут в слой <code>COPY . .</code>.",
        },
        {
          value: "standard",
          title: "Рабочий",
          hint: "набор из урока 8.1",
          why:
            "Рабочий набор: git, секреты, окружение, Python-кэш, локальная база, результат <code>collectstatic</code> и кэш pytest. Сами исходники статики (<code>static/</code>) не исключаем: без них <code>collectstatic</code> соберёт только статику пакетов. Если проект использует <code>media</code>, посмотри на максимальный набор.",
        },
        {
          value: "max",
          title: "Максимальный",
          hint: "плюс сборка, кэши, IDE, media",
          why:
            "Максимум добавляет кэши линтеров и типов, <code>build</code>/<code>dist</code>, <code>*.egg-info</code>, <code>.coverage</code>, логи, <code>.gitignore</code>, <code>.env.local</code>, другие имена окружений, локальную <code>media</code> и служебные файлы IDE. Удобно, когда в проекте много служебных файлов. Следи, чтобы под шаблоны не попали нужные для сборки файлы: например, <code>static/</code> исключать нельзя, а <code>*.so</code> и <code>*.egg</code> могут быть нужны для импорта готовых расширений.",
        },
      ],
    },
  ];

  function normalize(input) {
    const s = Object.assign({}, DEFAULTS, input || {});
    if (!FRAMEWORKS[s.framework]) s.framework = "django";
    s.module = String(s.module || "").trim() || FRAMEWORKS[s.framework].module;
    s.port = Number(s.port);
    if (!Number.isInteger(s.port) || s.port < 1 || s.port > 65535) s.port = 8000;
    if (s.python !== "3.13") s.python = "3.12";
    if (s.pkg !== "uv" && s.pkg !== "poetry") s.pkg = "pip";
    if (s.base !== "full") s.base = "slim";
    if (s.cache !== "code") s.cache = "deps";
    if (s.stages !== "multi") s.stages = "single";
    if (s.user !== "root") s.user = "appuser";
    if (s.cmd !== "shell") s.cmd = "exec";
    if (!IGNORE_LISTS[s.ignore]) s.ignore = "standard";
    return s;
  }

  function baseImage(s, flavor) {
    return "python:" + s.python + (flavor === "slim" ? "-slim" : "");
  }

  function cmdArgs(s) {
    if (s.framework === "django") {
      return ["gunicorn", s.module, "--bind", "0.0.0.0:" + s.port];
    }
    return ["uvicorn", s.module, "--host", "0.0.0.0", "--port", String(s.port)];
  }

  function execCmd(s) {
    return "[" + cmdArgs(s).map((a) => JSON.stringify(a)).join(", ") + "]";
  }

  function shellCmd(s) {
    return cmdArgs(s).join(" ");
  }

  function serverName(s) {
    return FRAMEWORKS[s.framework].server;
  }

  function dependencyLines(s, inBuilder) {
    const out = [];
    const server = serverName(s);
    const prefix = inBuilder ? "--prefix=/install " : "";

    if (s.pkg === "pip") {
      if (s.cache === "deps") {
        out.push("# Сначала зависимости: этот слой переживает правки кода.");
        out.push("COPY requirements.txt .");
        out.push("# Сервер ставим явно; версию лучше закрепить в requirements.txt.");
        out.push("RUN pip install --no-cache-dir " + prefix + "-r requirements.txt " + server);
      } else {
        out.push("# Код скопирован первым: любая правка .py сбрасывает установку.");
        out.push("COPY . .");
        out.push("# Сервер ставим явно; версию лучше закрепить в requirements.txt.");
        out.push("RUN pip install --no-cache-dir " + prefix + "-r requirements.txt " + server);
      }
      return out;
    }

    if (s.pkg === "uv") {
      if (s.cache === "deps") {
        out.push("# uv фиксирует версии по uv.lock: сначала ставим только зависимости.");
        out.push("COPY pyproject.toml uv.lock ./");
      } else {
        out.push("# Код скопирован первым: любая правка .py сбрасывает uv sync.");
        out.push("COPY . .");
      }
      out.push("RUN pip install --no-cache-dir uv");
      out.push("# --no-install-project: нужны зависимости, а не установка пакета проекта.");
      out.push("RUN uv sync --frozen --no-dev --no-install-project --no-cache");
      out.push("# Если сервера нет в зависимостях, доустановим его в .venv.");
      out.push("RUN .venv/bin/python -c \"import " + server + "\" || uv pip install --no-cache --python .venv " + server);
      return out;
    }

    // Poetry
    out.push("# Poetry читает pyproject.toml и poetry.lock: версии зависимостей повторяемы.");
    out.push("# .venv создаём внутри проекта, чтобы его можно было перенести в runtime.");
    out.push("ENV POETRY_VIRTUALENVS_IN_PROJECT=true");
    out.push(
      inBuilder
        ? "# Poetry ставим только в builder: в runtime он не попадёт."
        : "# Poetry ставим явно; в одноэтапной сборке он останется в образе."
    );
    out.push("RUN pip install --no-cache-dir poetry");
    if (s.cache === "deps") {
      out.push("COPY pyproject.toml poetry.lock ./");
    } else {
      out.push("# Код скопирован первым: любая правка .py сбрасывает poetry install.");
      out.push("COPY . .");
    }
    out.push("# --only main: без dev-группы; --no-root: не ставим сам проект.");
    out.push("RUN poetry install --only main --no-root --no-interaction --no-ansi");
    out.push("# Если сервера нет в зависимостях, доустановим его в .venv.");
    out.push("RUN .venv/bin/python -c \"import " + server + "\" || .venv/bin/pip install --no-cache-dir " + server);
    return out;
  }

  function runtimeHead(out, s) {
    out.push("# Логи сразу выводятся в docker logs; .pyc в контейнере не нужны.");
    out.push("ENV PYTHONDONTWRITEBYTECODE=1 \\");
    out.push("    PYTHONUNBUFFERED=1");
    out.push("");
    out.push("# Рабочая папка: все следующие COPY и RUN — относительно /app.");
    out.push("WORKDIR /app");
    out.push("");
  }

  function addPathForVenv(out) {
    out.push("# Зависимости и сервер лежат в .venv: добавляем его bin в PATH.");
    out.push("ENV PATH=\"/app/.venv/bin:$PATH\"");
    out.push("");
  }

  function addUserBlock(out, s) {
    const django = s.framework === "django";
    if (s.user === "appuser") {
      if (django) {
        out.push("# Не работаем от root; каталоги для статики и media создаём заранее.");
        out.push("RUN useradd --create-home --uid 1000 appuser \\");
        out.push("    && mkdir -p /app/staticfiles /app/media \\");
        out.push("    && chown -R appuser:appuser /app");
      } else {
        out.push("# Не работаем от root: файлы кода переходят appuser.");
        out.push("RUN useradd --create-home --uid 1000 appuser \\");
        out.push("    && chown -R appuser:appuser /app");
      }
      out.push("USER appuser");
    } else if (django) {
      out.push("# Django: каталоги для статики и media создаём заранее.");
      out.push("RUN mkdir -p /app/staticfiles /app/media");
    }
    if (s.user === "root") {
      out.push("# Пользователь: оставляем root — для учебной песочницы проще, для прода выбери appuser.");
    }
    out.push("");
  }

  function addFinal(out, s) {
    const server = serverName(s);
    out.push("# Порт документируем; наружу его открывает -p или ports: в compose.");
    out.push("EXPOSE " + s.port);
    out.push("");
    if (s.cmd === "exec") {
      out.push("# exec-форма: " + server + " — процесс №1 и получает SIGTERM при docker stop.");
      out.push("CMD " + execCmd(s));
    } else {
      out.push("# shell-форма: сигнал остановки получит /bin/sh, а не " + server + ".");
      out.push("CMD " + shellCmd(s));
    }
  }

  function numberSingleStageComments(text) {
    const main = /^# (База:|Логи сразу|Рабочая папка|Сначала зависимости|uv фиксирует|Код скопирован первым|Poetry читает|Теперь код проекта|Не работаем от root|Пользователь:|Порт документируем|exec-форма|shell-форма)/;
    let n = 0;
    return text
      .split("\n")
      .map((line) => {
        if (main.test(line)) {
          n += 1;
          return line.replace(/^# /, "# " + n + ". ");
        }
        return line;
      })
      .join("\n");
  }

  function buildDockerfile(input) {
    const s = normalize(input);
    const out = [];

    if (s.stages === "multi") {
      const builderFlavor = s.base === "full" ? "full" : "slim";
      out.push(
        s.base === "full"
          ? "# builder: полный образ — компиляторы и системные пакеты нужны только здесь."
          : "# builder: slim — для готовых пакетов (wheels) компиляторы не нужны."
      );
      out.push("FROM " + baseImage(s, builderFlavor) + " AS builder");
      out.push("");
      out.push("# builder: рабочая папка; сюда копируем манифесты и код.");
      out.push("WORKDIR /app");
      out.push("");
      dependencyLines(s, true).forEach((line) => out.push(line));
      out.push("");
      out.push("# runtime: " + baseImage(s, "slim") + " — сюда попадает только результат сборки.");
      out.push("FROM " + baseImage(s, "slim") + " AS runtime");
      out.push("");
      runtimeHead(out, s);
      if (s.pkg === "pip") {
        out.push("# Забираем установленные зависимости из builder.");
        out.push("COPY --from=builder /install /usr/local");
      } else {
        out.push("# Забираем готовое виртуальное окружение из builder.");
        out.push("COPY --from=builder /app/.venv /app/.venv");
      }
      out.push("");
      if (s.pkg === "uv" || s.pkg === "poetry") addPathForVenv(out);
      out.push("# Теперь код проекта.");
      out.push("COPY . .");
      out.push("");
      addUserBlock(out, s);
      addFinal(out, s);
    } else {
      out.push(
        s.base === "full"
          ? "# База: " + baseImage(s, "full") + " — компиляторы останутся в финальном образе."
          : "# База: " + baseImage(s, "slim") + " — Python без компиляторов и лишних утилит."
      );
      out.push("FROM " + baseImage(s, s.base));
      out.push("");
      runtimeHead(out, s);
      dependencyLines(s, false).forEach((line) => out.push(line));
      out.push("");
      if (s.cache === "deps") {
        out.push("# Теперь код проекта: меняется часто, поэтому идёт после зависимостей.");
        out.push("COPY . .");
        out.push("");
      }
      if (s.pkg === "uv" || s.pkg === "poetry") addPathForVenv(out);
      addUserBlock(out, s);
      addFinal(out, s);
    }

    const text = out.join("\n").replace(/\n{3,}/g, "\n\n").replace(/\n*$/, "\n");
    return s.stages === "single" ? numberSingleStageComments(text) : text;
  }

  function buildDockerignore(input) {
    const s = normalize(input);
    const groups = IGNORE_LISTS[s.ignore];
    const out = [];
    groups.forEach((group, i) => {
      if (i) out.push("");
      out.push(group[0]);
      group[1].forEach((line) => out.push(line));
    });
    return out.join("\n") + "\n";
  }

  const api = {
    FRAMEWORKS,
    DEFAULTS,
    STEPS,
    normalize,
    buildDockerfile,
    buildDockerignore,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.DockerBuilderModel = api;

  /* ---------- Страница ---------- */
  if (typeof document === "undefined") return;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/"/g, "&quot;");
  }

  function stripComments(text) {
    const lines = text.split("\n").filter((line) => !/^\s*#/.test(line));
    return lines.join("\n").replace(/\n{3,}/g, "\n\n").replace(/^\n+|\n+$/g, "") + "\n";
  }

  function highlightDockerArg(text) {
    const token = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|--[A-Za-z0-9-]+)/g;
    let out = "";
    let last = 0;
    let match;
    while ((match = token.exec(text))) {
      out += escapeHtml(text.slice(last, match.index));
      const value = match[0];
      const cls = value[0] === '"' || value[0] === "'" ? "tk-str" : value.startsWith("--") ? "tk-flag" : "tk-num";
      out += '<span class="' + cls + '">' + escapeHtml(value) + "</span>";
      last = match.index + value.length;
    }
    out += escapeHtml(text.slice(last));
    return out;
  }

  function codeHtml(text, kind) {
    const lines = text.replace(/\n$/, "").split("\n");
    return lines
      .map((line) => {
        if (/^\s*#/.test(line)) {
          return '<span class="tk-com">' + escapeHtml(line) + "</span>";
        }
        if (kind === "dockerfile") {
          const m = line.match(/^(\s*)([A-Z]+)(\s.*|$)/);
          if (m) {
            return escapeHtml(m[1]) + '<span class="tk-kw">' + m[2] + "</span>" + highlightDockerArg(m[3]);
          }
        }
        return escapeHtml(line);
      })
      .join("\n");
  }

  function isValidModule(value) {
    return /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*:[A-Za-z_][A-Za-z0-9_]*$/.test(value);
  }

  function init() {
    const root = $("#builder-app");
    if (!root) return;

    let state = Object.assign({}, DEFAULTS);
    let activeTab = "dockerfile";
    let comments = true;

    const blocksEl = $("#builder-blocks", root);
    const codeEl = $("#builder-code", root);
    const filenameEl = $("#builder-filename", root);
    const filetypeEl = $("#builder-filetype", root);
    const statusEl = $("#builder-status", root);
    const commentsInput = $("#builder-comments", root);
    const tabs = $$(".builder-tab", root);
    const panelEl = $("#builder-code-panel", root);
    const floatBtn = $("#builder-float", root);
    const topEl = $(".builder__top", root);
    const finalEl = $("#builder-final", root);
    const resetBtn = $("#builder-reset", root);

    const STEP_BADGES = {
      project: "ПАСПОРТ",
      base: "FROM",
      stages: "FROM",
      pkg: "RUN · COPY",
      cache: "COPY",
      user: "USER",
      cmd: "CMD",
      ignore: "КОНТЕКСТ",
    };

    const BLOCK_SEQUENCE = [
      { type: "step", id: "project" },
      { type: "step", id: "base" },
      { type: "step", id: "stages" },
      { type: "info", id: "env" },
      { type: "info", id: "workdir" },
      { type: "step", id: "pkg" },
      { type: "step", id: "cache" },
      { type: "step", id: "user" },
      { type: "info", id: "expose" },
      { type: "step", id: "cmd" },
      { type: "step", id: "ignore" },
    ];

    const INFO_BLOCKS = {
      env: {
        badge: "ENV",
        title: "Логи и .pyc",
        desc: "Две переменные, которые почти всегда одинаковы.",
        why:
          "<p><code>PYTHONUNBUFFERED=1</code>: Python не копит вывод в буфере, и строки сразу появляются в <code>docker logs</code>.</p>" +
          "<p><code>PYTHONDONTWRITEBYTECODE=1</code>: в контейнере не появляются <code>__pycache__</code> и <code>.pyc</code> — они всё равно не переживут пересборку.</p>",
      },
      workdir: {
        badge: "WORKDIR",
        title: "Рабочая папка",
        desc: "Все следующие COPY и RUN идут относительно неё.",
        why:
          "<p><code>WORKDIR /app</code> даёт предсказуемые пути: код лежит в <code>/app</code>, туда же смотрят <code>COPY</code> и команда запуска.</p>" +
          "<p>Почему не <code>/</code>? Чтобы не смешивать проект с системными папками и не засорять корень. Почему не <code>/code</code>? Можно, но <code>/app</code> — короткий и привычный вариант.</p>",
      },
      expose: {
        badge: "EXPOSE",
        title: "Порт приложения",
        desc: "Документирует порт, который слушает приложение. Значение берётся из паспорта проекта.",
        why:
          "<p><code>EXPOSE <span data-builder-port>8000</span></code> — подпись для людей и инструментов. Сам порт наружу не открывается: это делает <code>-p <span data-builder-port>8000</span>:<span data-builder-port>8000</span></code> или <code>ports:</code> в Compose.</p>" +
          "<p>Приложение должно слушать <code>0.0.0.0</code>, а не <code>127.0.0.1</code>: внутри контейнера <code>127.0.0.1</code> — это сам контейнер.</p>",
      },
    };

    function stepById(id) {
      return STEPS.find((step) => step.id === id);
    }

    function selectedValue(step) {
      return state[step.stateKey];
    }

    function stepOption(step, value) {
      return step.options.find((option) => option.value === value);
    }

    function whyHtml(step) {
      const option = stepOption(step, selectedValue(step));
      let html = '<div class="builder-why__title">Почему так</div>';
      html += '<div class="builder-why__text">' + (option ? option.why : "") + "</div>";
      if (step.footnote) html += '<p class="builder-why__note">' + step.footnote + "</p>";
      return html;
    }

    function optionsHtml(step) {
      return (
        '<div class="builder-opts" role="radiogroup" aria-label="' + escapeAttr(step.title) + '">' +
        step.options
          .map((option) => {
            const checked = selectedValue(step) === option.value;
            return (
              '<button class="builder-opt" type="button" role="radio" aria-checked="' + checked + '" tabindex="' + (checked ? "0" : "-1") + '" data-option="' + escapeAttr(option.value) + '">' +
              '<span class="builder-opt__title">' + option.title + "</span>" +
              '<span class="builder-opt__hint">' + option.hint + "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      );
    }

    function projectFieldsHtml() {
      return (
        '<div class="builder-fields">' +
        '<label class="builder-field builder-field--wide">' +
        '<span class="builder-field__label">Модуль запуска</span>' +
        '<input class="builder-input" id="builder-module" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(state.module) + '">' +
        '<span class="builder-field__hint" id="builder-module-hint">Формат: <code>путь.к.модулю:переменная</code>. Для Django обычно <code>config.wsgi:application</code>, для FastAPI — <code>app.main:app</code>.</span>' +
        '<span class="builder-field__error" id="builder-module-error" hidden></span>' +
        "</label>" +
        '<label class="builder-field">' +
        '<span class="builder-field__label">Порт</span>' +
        '<input class="builder-input" id="builder-port" type="number" min="1" max="65535" step="1" inputmode="numeric" value="' + state.port + '">' +
        '<span class="builder-field__hint">Что слушает приложение внутри контейнера.</span>' +
        '<span class="builder-field__error" id="builder-port-error" hidden></span>' +
        "</label>" +
        "</div>"
      );
    }

    function pythonFieldHtml() {
      return (
        '<label class="builder-field builder-field--single">' +
        '<span class="builder-field__label">Версия Python</span>' +
        '<select class="builder-input" id="builder-python">' +
        '<option value="3.12"' + (state.python === "3.12" ? " selected" : "") + ">3.12</option>" +
        '<option value="3.13"' + (state.python === "3.13" ? " selected" : "") + ">3.13</option>" +
        "</select>" +
        '<span class="builder-field__hint">Версия должна совпадать с проектом; тег образа фиксируем.</span>' +
        "</label>"
      );
    }

    function renderChoiceBlock(step) {
      let fieldsBefore = "";
      let fieldsAfter = "";
      if (step.id === "base") fieldsBefore = pythonFieldHtml();
      if (step.id === "project") fieldsAfter = projectFieldsHtml();
      return (
        '<section class="builder-block" data-block="' + step.id + '">' +
        '<div class="builder-block__head">' +
        '<span class="builder-block__badge">' + STEP_BADGES[step.id] + "</span>" +
        '<h3 class="builder-block__title">' + step.title + "</h3>" +
        "</div>" +
        '<p class="builder-block__desc">' + step.desc + "</p>" +
        fieldsBefore +
        optionsHtml(step) +
        fieldsAfter +
        '<div class="builder-why" id="why-' + step.id + '">' + whyHtml(step) + "</div>" +
        "</section>"
      );
    }

    function renderInfoBlock(info) {
      return (
        '<section class="builder-block builder-block--info">' +
        '<div class="builder-block__head">' +
        '<span class="builder-block__badge">' + info.badge + "</span>" +
        '<h3 class="builder-block__title">' + info.title + "</h3>" +
        '<span class="builder-block__tag">без выбора</span>' +
        "</div>" +
        '<p class="builder-block__desc">' + info.desc + "</p>" +
        '<div class="builder-why">' +
        '<div class="builder-why__title">Почему так</div>' +
        '<div class="builder-why__text">' + info.why + "</div>" +
        "</div>" +
        "</section>"
      );
    }

    function renderBlocks() {
      blocksEl.innerHTML = BLOCK_SEQUENCE.map((item) => {
        if (item.type === "step") return renderChoiceBlock(stepById(item.id));
        return renderInfoBlock(INFO_BLOCKS[item.id]);
      }).join("");
      updatePortSpans();
    }

    function syncSelectedOptions(blockEl, step) {
      $$(".builder-opt", blockEl).forEach((btn) => {
        const checked = btn.dataset.option === selectedValue(step);
        btn.setAttribute("aria-checked", String(checked));
        btn.tabIndex = checked ? 0 : -1;
      });
    }

    function updateWhy(blockEl, step) {
      const box = $("#why-" + step.id, blockEl);
      if (box) box.innerHTML = whyHtml(step);
    }

    function syncFinalFileMeta() {
      const isIgnore = activeTab === "dockerignore";
      filenameEl.textContent = isIgnore ? ".dockerignore" : "Dockerfile";
      filetypeEl.textContent = isIgnore ? "text" : "dockerfile";
      tabs.forEach((tab) => {
        const active = tab.dataset.tab === activeTab;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      if (panelEl) {
        panelEl.setAttribute(
          "aria-labelledby",
          activeTab === "dockerfile" ? "builder-tab-dockerfile" : "builder-tab-dockerignore"
        );
      }
    }

    function setStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    function buildVisibleFiles() {
      const dockerfile = buildDockerfile(state);
      const dockerignore = buildDockerignore(state);
      return {
        dockerfile: comments ? dockerfile : stripComments(dockerfile),
        dockerignore: comments ? dockerignore : stripComments(dockerignore),
      };
    }

    function renderFinal(opts) {
      const options = opts || {};
      const visible = buildVisibleFiles();
      codeEl.innerHTML = codeHtml(visible[activeTab], activeTab === "dockerfile" ? "dockerfile" : "ignore");
      syncFinalFileMeta();
      if (options.status) setStatus(options.status);
    }

    function setTab(name, status) {
      if (name !== "dockerfile" && name !== "dockerignore") return;
      activeTab = name;
      renderFinal();
      syncFinalFileMeta();
      if (status !== false) setStatus("Показан " + (activeTab === "dockerfile" ? "Dockerfile" : ".dockerignore") + ".");
    }

    function updatePortSpans() {
      $$("[data-builder-port]").forEach((el) => {
        el.textContent = String(state.port);
      });
    }

    function setModuleError(message) {
      const input = $("#builder-module", root);
      const field = input && input.closest(".builder-field");
      const error = $("#builder-module-error", root);
      if (field) field.classList.toggle("is-invalid", !!message);
      if (error) {
        error.textContent = message || "";
        error.hidden = !message;
      }
    }

    function setPortError(message) {
      const input = $("#builder-port", root);
      const field = input && input.closest(".builder-field");
      const error = $("#builder-port-error", root);
      if (field) field.classList.toggle("is-invalid", !!message);
      if (error) {
        error.textContent = message || "";
        error.hidden = !message;
      }
    }

    function validModuleOrMessage(value) {
      if (!value) return "Укажи модуль в формате путь.к.модулю:переменная.";
      if (!isValidModule(value)) return "Похоже на опечатку: нужен формат путь.к.модулю:переменная.";
      return "";
    }

    function validPortOrMessage(value) {
      const port = Number(value);
      if (!Number.isInteger(port) || port < 1 || port > 65535) return "Порт — целое число от 1 до 65535.";
      return "";
    }

    function resetAll() {
      state = Object.assign({}, DEFAULTS);
      activeTab = "dockerfile";
      comments = true;
      if (commentsInput) commentsInput.checked = true;
      renderBlocks();
      renderFinal({ status: "Настройки сброшены. Итог снова по умолчанию." });
    }

    function updateJumpVisibility() {
      if (!floatBtn || !topEl || !finalEl) return;
      const topGone = topEl.getBoundingClientRect().bottom < 0;
      const finalBelow = finalEl.getBoundingClientRect().top > window.innerHeight;
      floatBtn.classList.toggle("is-visible", topGone && finalBelow);
    }

    blocksEl.addEventListener("click", (event) => {
      const optionBtn = event.target.closest("[data-option]");
      if (!optionBtn) return;
      const blockEl = optionBtn.closest("[data-block]");
      const step = blockEl && stepById(blockEl.dataset.block);
      if (!step) return;
      state[step.stateKey] = optionBtn.dataset.option;
      if (step.id === "project") {
        state.module = FRAMEWORKS[state.framework].module;
        const moduleInput = $("#builder-module", blockEl);
        if (moduleInput) moduleInput.value = state.module;
        setModuleError("");
      }
      syncSelectedOptions(blockEl, step);
      updateWhy(blockEl, step);
      renderFinal({ status: "Итог обновлён." });
      updatePortSpans();
    });

    blocksEl.addEventListener("keydown", (event) => {
      if (!event.target.classList.contains("builder-opt")) return;
      const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const group = event.target.closest(".builder-opts");
      const buttons = $$(".builder-opt", group);
      const direction = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      const index = buttons.indexOf(event.target);
      const next = buttons[(index + direction + buttons.length) % buttons.length];
      if (next) {
        next.focus();
        next.click();
      }
    });

    blocksEl.addEventListener("input", (event) => {
      const target = event.target;
      if (target.id === "builder-module") {
        const value = target.value.trim();
        const message = validModuleOrMessage(value);
        setModuleError(message);
        if (!message) {
          state.module = value;
          renderFinal({ status: "Итог обновлён — путь к модулю изменён." });
        }
        return;
      }
      if (target.id === "builder-port") {
        const value = target.value.trim();
        const message = validPortOrMessage(value);
        setPortError(message);
        if (!message) {
          state.port = Number(value);
          renderFinal({ status: "Итог обновлён — порт изменён." });
          updatePortSpans();
        }
        return;
      }
      if (target.id === "builder-python") {
        state.python = target.value === "3.13" ? "3.13" : "3.12";
        renderFinal({ status: "Итог обновлён — версия Python изменена." });
      }
    });

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => setTab(tab.dataset.tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + direction + tabs.length) % tabs.length];
        next.focus();
        setTab(next.dataset.tab);
      });
    });

    if (commentsInput) {
      commentsInput.addEventListener("change", () => {
        comments = commentsInput.checked;
        renderFinal({
          status: comments ? "Комментарии включены." : "Комментарии скрыты — код готов к копированию.",
        });
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", resetAll);

    window.addEventListener("scroll", updateJumpVisibility, { passive: true });
    window.addEventListener("resize", updateJumpVisibility);

    renderBlocks();
    renderFinal({ status: "Итог собран. Меняй выбор — он обновится." });
    updatePortSpans();
    updateJumpVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : globalThis);
