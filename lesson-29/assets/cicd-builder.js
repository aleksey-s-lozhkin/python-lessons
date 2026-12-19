/* Конструктор CI/CD для GitHub Actions (бонус урока 8.2).
   Модель генерации отделена от DOM: её можно проверять в Node. */
(function () {
  "use strict";

  const FRAMEWORKS = {
    django: {
      label: "Django",
      test: "python manage.py test",
      migrate: "python manage.py migrate",
      collectstatic: "python manage.py collectstatic --noinput",
    },
    fastapi: {
      label: "FastAPI",
      test: "pytest",
    },
  };

  const DEFAULTS = {
    framework: "django",
    test: "python manage.py test",
    python: "3.12",
    pkg: "pip",
    linters: "flake8",
    db: "postgres",
    redis: "no",
    nginx: "yes",
    registry: "server",
    imageName: "school-api",
    branch: "main",
    deployPath: "/srv/school-api",
    composeFile: "docker-compose.prod.yml",
    webService: "web",
    nginxService: "nginx",
  };

  const STEPS = [
    {
      id: "project",
      stateKey: "framework",
      title: "Что запускаем?",
      desc: "Django или FastAPI — от этого зависят команды тестов, миграций и статики. Команду тестов можно поправить в поле ниже.",
      options: [
        {
          value: "django",
          title: "Django",
          hint: "manage.py test · migrate",
          why:
            "<p><code>python manage.py test</code> — штатный запуск тестов Django. В CI добавим отдельный шаг <code>migrate</code>; при деплое — <code>migrate</code> и <code>collectstatic</code>.</p>" +
            "<p>Если у тебя тесты запускаются через <code>pytest</code>, поправь поле «Команда тестов»: конструктор подставит префикс <code>uv run</code> или <code>poetry run</code> сам.</p>",
        },
        {
          value: "fastapi",
          title: "FastAPI",
          hint: "pytest · без manage.py",
          why:
            "<p>У FastAPI тесты обычно запускаются через <code>pytest</code>. Миграции и статику конструктор не добавляет: для этого нужен Alembic или другой инструмент, и его команды зависят от проекта.</p>" +
            "<p>Если у тебя есть <code>manage.py</code> (например, Django за FastAPI-роутером), выбери Django или допиши шаги вручную.</p>",
        },
      ],
    },
    {
      id: "python",
      stateKey: "python",
      title: "Какой Python?",
      desc: "Версия должна совпадать с проектом; на раннере GitHub поставим её через setup-python.",
      options: [
        {
          value: "3.12",
          title: "3.12",
          hint: "как в уроке",
          why:
            "<p>В уроке и в Dockerfile используем Python 3.12; на GitHub runner версия ставится через <code>actions/setup-python</code>.</p>" +
            "<p>Лучше держать одну версию в Dockerfile, CI и локальном окружении: иначе тесты могут проходить там, где прод ведёт себя иначе.</p>",
        },
        {
          value: "3.13",
          title: "3.13",
          hint: "новая версия",
          why:
            "<p>3.13 поддерживается серией, но проверь зависимости: некоторые пакеты могут ещё не иметь колёс под неё.</p>" +
            "<p>Версия в CI должна совпадать с Dockerfile: если локально 3.12, а в CI 3.13 — тесты проверяют не то окружение.</p>",
        },
      ],
    },
    {
      id: "pkg",
      stateKey: "pkg",
      title: "Как ставить зависимости?",
      desc: "От этого зависят команды CI и то, как запускать тесты.",
      options: [
        {
          value: "pip",
          title: "pip + requirements.txt",
          hint: "привычный путь",
          why:
            "<p>CI ставит зависимости командой <code>pip install -r requirements.txt</code>, а тесты запускает без префикса. <code>actions/setup-python</code> кэширует pip по <code>requirements.txt</code>.</p>" +
            "<p>Если тестам нужны отдельные пакеты, добавь <code>requirements-dev.txt</code> в шаг «Зависимости» — конструктор его не угадает.</p>",
        },
        {
          value: "uv",
          title: "uv + pyproject.toml",
          hint: "по uv.lock",
          why:
            "<p>Нужен <code>uv.lock</code>. CI ставит uv через pip, выполняет <code>uv sync --frozen --no-install-project</code> и запускает тесты через <code>uv run</code>.</p>" +
            "<p><code>--frozen</code> запрещает менять lock-файл: CI не должен молча подтягивать новые версии. <code>--no-install-project</code> не ставит сам проект, но ставит зависимости; отдельный action для uv не добавляем.</p>",
        },
        {
          value: "poetry",
          title: "Poetry + pyproject.toml",
          hint: "по poetry.lock",
          why:
            "<p>Нужны <code>pyproject.toml</code> и <code>poetry.lock</code>. CI ставит Poetry через pip, выполняет <code>poetry install --no-root</code> и запускает тесты через <code>poetry run</code>.</p>" +
            "<p>В CI ставим все группы, включая dev, — тестам нужны pytest и инструменты. В Dockerfile для прода — <code>--only main</code>.</p>",
        },
      ],
    },
    {
      id: "linters",
      stateKey: "linters",
      title: "Проверять стиль?",
      desc: "Линтеры ловят стиль и порядок импортов до тестов. В серии уже есть flake8 и isort; можно выключить, если проект ещё не готов.",
      options: [
        {
          value: "flake8",
          title: "flake8 + isort",
          hint: "как в уроке 18",
          why:
            "<p>В CI добавим шаг: <code>pip install flake8 isort</code>, затем <code>flake8 --max-line-length=100 --exclude=.venv,migrations .</code> и <code>isort --check-only --line-length=100 .</code>.</p>" +
            "<p>Это инструменты проверки, а не зависимости приложения: ставим их отдельно от проекта. Если CI красный, локально запусти <code>isort --line-length=100 .</code> и повтори проверку.</p>",
        },
        {
          value: "no",
          title: "Не проверять",
          hint: "без линтеров",
          why:
            "<p>Шаг не добавляем: CI проверит только миграции и тесты. Это удобно, если стиль ещё не настроен, но перепутанные импорты и опечатки останутся незамеченными.</p>" +
            "<p>В уроке 18 flake8 и isort уже используются; для нового проекта лучше включить проверку.</p>",
        },
      ],
    },
    {
      id: "db",
      stateKey: "db",
      title: "Нужна база в CI?",
      desc: "Если тесты ходят в PostgreSQL, поднимаем сервис рядом с job. Если проект использует SQLite или моки — сервис не нужен.",
      options: [
        {
          value: "postgres",
          title: "PostgreSQL",
          hint: "сервис + env как в уроке",
          why:
            "<p>GitHub поднимает <code>postgres:16</code> рядом с job и открывает его на <code>localhost:5432</code>. Healthcheck ждёт готовности, чтобы тесты не начались раньше базы.</p>" +
            "<p>env <code>POSTGRES_*</code> — для контейнера базы, <code>DB_*</code> — для приложения. Имена как в school-api; если в твоём <code>settings.py</code> другие, поправь YAML.</p>",
        },
        {
          value: "none",
          title: "Без внешней базы",
          hint: "SQLite или моки",
          why:
            "<p>Сервис и <code>DB_*</code> не добавляем: тесты могут работать на SQLite или моках. Django всё равно выполнит <code>migrate</code> — уже по той базе, которая настроена в тестовом окружении.</p>" +
            "<p>Если тесты на самом деле ходят в PostgreSQL, выбор «Без внешней базы» их не спасёт: подними сервис.</p>",
        },
      ],
    },
    {
      id: "redis",
      stateKey: "redis",
      title: "Поднимать Redis в CI?",
      desc: "Если тесты используют Celery, кэш или очереди, поднимаем Redis. Если нет — не тратим время.",
      options: [
        {
          value: "no",
          title: "Не поднимать",
          hint: "без сервиса",
          why:
            "<p>Сервис не поднимаем, если тесты не используют Celery, кэш и очереди. Это экономит время старта job.</p>" +
            "<p>Для Django <code>CELERY_*</code> и <code>REDIS_URL</code> всё равно оставим в env, как в уроке: settings может обращаться к ним. Сервис при этом не поднимаем — тесты, которые реально ходят в Redis, нужно включить.</p>",
        },
        {
          value: "yes",
          title: "Поднять",
          hint: "redis:7 + Celery env",
          why:
            "<p>GitHub поднимает <code>redis:7</code> рядом с job. В env добавим <code>CELERY_BROKER_URL</code>, <code>CELERY_RESULT_BACKEND</code> и <code>REDIS_URL</code> на <code>localhost:6379</code>.</p>" +
            "<p>Healthcheck <code>redis-cli ping</code> ждёт готовности. Если тесты используют Redis напрямую, а не через Celery, поправь имена переменных под свой код.</p>",
        },
      ],
    },
    {
      id: "nginx",
      stateKey: "nginx",
      title: "Nginx в compose?",
      desc: "На сервере после обновления можно проверить конфиг и перезагрузить Nginx.",
      options: [
        {
          value: "yes",
          title: "Есть",
          hint: "nginx -t и reload",
          why:
            "<p>После <code>up -d</code> проверим конфиг <code>nginx -t</code> и перезагрузим Nginx. Это ловит опечатки в конфиге и подхватывает изменения без перезапуска всего стека.</p>" +
            "<p>Сервис Nginx должен быть в том же compose-файле; имя — в поле ниже.</p>",
        },
        {
          value: "no",
          title: "Без Nginx",
          hint: "пропустить шаги",
          why:
            "<p>Шаги с Nginx пропускаем: в проекте нет Nginx в compose или он обновляется отдельно. Команды <code>build</code>, <code>migrate</code> (для Django), <code>up -d</code> и <code>ps</code> остаются.</p>" +
            "<p>Если Nginx всё-таки есть, лучше включить проверку конфига.</p>",
        },
      ],
    },
    {
      id: "registry",
      stateKey: "registry",
      title: "Как доставить образ?",
      desc: "Образ можно собрать на сервере, как в уроке, или в Actions и положить в реестр. От этого зависит deploy.yml.",
      options: [
        {
          value: "server",
          title: "Собрать на сервере",
          hint: "как в уроке",
          why:
            "<p>Образ собирается на сервере: <code>deploy.yml</code> заходит по SSH и выполняет <code>docker compose build</code>. Реестр не нужен, логин и теги не появляются.</p>" +
            "<p>Минус: серверу нужно тянуть зависимости и собирать образ — для большого проекта это дольше. Если нужен реестр, выбери GHCR или Docker Hub.</p>",
        },
        {
          value: "ghcr",
          title: "GHCR",
          hint: "GitHub Container Registry",
          why:
            "<p>В <code>deploy.yml</code> появится job <code>build</code>: checkout → buildx → login в <code>ghcr.io</code> → <code>docker/build-push-action</code>. Образ получит теги <code>latest</code> и SHA.</p>" +
            "<p>Нужны права <code>packages: write</code>; <code>GITHUB_TOKEN</code> выдаётся Actions автоматически. Сервер скачивает образ через <code>docker compose pull</code>; в compose сервис <code>web</code> должен ссылаться на этот же образ. Для приватного пакета на сервере нужен <code>docker login</code> с PAT.</p>",
        },
        {
          value: "dockerhub",
          title: "Docker Hub",
          hint: "docker.io",
          why:
            "<p>В <code>deploy.yml</code> появится job <code>build</code>: checkout → buildx → login в Docker Hub → build-push. Нужны секреты <code>DOCKERHUB_USERNAME</code> и <code>DOCKERHUB_TOKEN</code>.</p>" +
            "<p>Образ получит теги <code>latest</code> и SHA; сервер скачивает его через <code>docker compose pull</code>. В compose сервис <code>web</code> должен ссылаться на этот образ. Для приватного репозитория на сервере тоже нужен <code>docker login</code>.</p>",
        },
      ],
    },
  ];

  const SERVER_BLOCK = {
    badge: "SSH",
    title: "Куда и как деплоим",
    desc: "Сборка идёт на сервере, как в уроке: Actions заходит по SSH, забирает код, пересобирает образ и перезапускает compose. Проверь путь, файл и имена сервисов.",
    why:
      "<p>В workflow нет сборки образа в GitHub и публикации в registry: сервер собирает сам. Поэтому нужны <code>SSH_HOST</code>, <code>SSH_USER</code>, <code>SSH_KEY</code> и <code>SSH_FINGERPRINT</code>.</p>" +
      "<p>Сервер должен быть на той же ветке, что в триггере, а путь и compose-файл — существовать. Конструктор не проверяет сервер: ошибки увидишь в логе Actions.</p>",
  };

  const INFO_BLOCKS = {
    secrets: {
      badge: "SECRETS",
      title: "GitHub Secrets и .env на сервере",
      desc: "YAML ссылается на секреты, но не хранит их. Значения для workflow добавляются в Settings → Secrets and variables → Actions; секреты приложения живут в .env на сервере.",
      why:
        "<p><code>SSH_HOST</code> — IP или домен сервера, <code>SSH_USER</code> — пользователь для входа, <code>SSH_KEY</code> — приватный ключ, <code>SSH_FINGERPRINT</code> — отпечаток ключа сервера.</p>" +
        "<p>Docker Hub: <code>DOCKERHUB_USERNAME</code> и <code>DOCKERHUB_TOKEN</code> — для сборки. GHCR: <code>GITHUB_TOKEN</code> выдаётся Actions автоматически; для приватного пакета на сервере нужен PAT с <code>read:packages</code>.</p>" +
        "<p><code>SECRET_KEY</code>, пароли базы, <code>TELEGRAM_BOT_TOKEN</code> и ключи внешних API — это <code>.env</code> на сервере, а не GitHub Secrets. Workflow не передаёт их в контейнер автоматически; для тестов используй тестовые значения.</p>" +
        "<p>Никогда не вставляй значения в YAML и не печатай их в логах. Публичный ключ добавляется на сервер в <code>~/.ssh/authorized_keys</code>; отпечаток можно получить через <code>ssh-keyscan</code>.</p>",
    },
  };

  function normalize(input) {
    const source = input || {};
    const framework = FRAMEWORKS[source.framework] ? source.framework : DEFAULTS.framework;
    const test = String(source.test == null ? "" : source.test).trim() || FRAMEWORKS[framework].test;
    const python = source.python === "3.13" ? "3.13" : "3.12";
    const pkg = ["pip", "uv", "poetry"].includes(source.pkg) ? source.pkg : DEFAULTS.pkg;
    const linters = source.linters === "no" ? "no" : "flake8";
    const db = source.db === "none" ? "none" : "postgres";
    const redis = source.redis === "yes" ? "yes" : "no";
    const nginx = source.nginx === "no" ? "no" : "yes";
    const registry = ["server", "ghcr", "dockerhub"].includes(source.registry) ? source.registry : DEFAULTS.registry;
    const imageName = String(source.imageName || "").trim() || DEFAULTS.imageName;
    const branch = String(source.branch || "").trim() || DEFAULTS.branch;
    const deployPath = String(source.deployPath || "").trim() || DEFAULTS.deployPath;
    const composeFile = String(source.composeFile || "").trim() || DEFAULTS.composeFile;
    const webService = String(source.webService || "").trim() || DEFAULTS.webService;
    const nginxService = String(source.nginxService || "").trim() || DEFAULTS.nginxService;
    return {
      framework,
      test,
      python,
      pkg,
      linters,
      db,
      redis,
      nginx,
      registry,
      imageName,
      branch,
      deployPath,
      composeFile,
      webService,
      nginxService,
    };
  }

  function runPrefix(state) {
    if (state.pkg === "uv") return "uv run ";
    if (state.pkg === "poetry") return "poetry run ";
    return "";
  }

  function ciTestCommand(state) {
    return runPrefix(state) + state.test;
  }

  function ciMigrateCommand(state) {
    const command = FRAMEWORKS[state.framework].migrate;
    return command ? runPrefix(state) + command : "";
  }

  function ciEnvLines(state) {
    const env = [];
    if (state.framework === "django") {
      env.push("SECRET_KEY: test-secret-key-for-ci-only-32-chars-minimum");
      env.push('DEBUG: "0"');
      env.push("ALLOWED_HOSTS: localhost,127.0.0.1");
    }
    if (state.db === "postgres") {
      env.push("POSTGRES_DB: school");
      env.push("POSTGRES_USER: school");
      env.push("POSTGRES_PASSWORD: school");
      env.push("DB_NAME: school");
      env.push("DB_USER: school");
      env.push("DB_PASSWORD: school");
      env.push("DB_HOST: localhost");
      env.push('DB_PORT: "5432"');
    }
    if (state.redis === "yes" || state.framework === "django") {
      env.push("CELERY_BROKER_URL: redis://localhost:6379/0");
      env.push("CELERY_RESULT_BACKEND: redis://localhost:6379/0");
      env.push("REDIS_URL: redis://localhost:6379/0");
    }
    return env;
  }

  function ciServicesComment(state) {
    if (state.db === "postgres" && state.redis === "yes") return "PostgreSQL и Redis рядом с job: на раннере их нет.";
    if (state.db === "postgres") return "PostgreSQL рядом с job: на раннере его нет.";
    return "Redis рядом с job: на раннере его нет.";
  }

  function buildCI(input) {
    const state = normalize(input);
    const out = [];
    let n = 0;
    const note = (indent, text) => out.push(" ".repeat(indent) + "# " + (++n) + ". " + text);

    note(0, "CI запускается на pull request; deploy.yml вызывает его как переиспользуемый.");
    out.push("name: CI", "", "on:", "  pull_request:", "  workflow_call:", "", "jobs:", "  test:", "    runs-on: ubuntu-latest");

    if (state.db === "postgres" || state.redis === "yes") {
      out.push("");
      note(4, ciServicesComment(state));
      out.push("    services:");
      if (state.db === "postgres") {
        out.push(
          "      postgres:",
          "        image: postgres:16",
          "        env:",
          "          POSTGRES_DB: school",
          "          POSTGRES_USER: school",
          "          POSTGRES_PASSWORD: school",
          "        ports:",
          "          - 5432:5432",
          "        options: >-",
          '          --health-cmd "pg_isready -U school"',
          "          --health-interval 5s",
          "          --health-timeout 3s",
          "          --health-retries 10"
        );
      }
      if (state.redis === "yes") {
        out.push(
          "      redis:",
          "        image: redis:7",
          "        ports:",
          "          - 6379:6379",
          "        options: >-",
          '          --health-cmd "redis-cli ping"',
          "          --health-interval 5s",
          "          --health-timeout 3s",
          "          --health-retries 10"
        );
      }
    }

    const env = ciEnvLines(state);
    if (env.length) {
      out.push("");
      note(4, "Тестовые значения, не боевые.");
      out.push("    env:");
      env.forEach((line) => out.push("      " + line));
    }

    out.push("", "    steps:");

    note(6, "Клонируем репозиторий.");
    out.push("      - uses: actions/checkout@v4");

    note(6, "Python нужной версии.");
    out.push("      - uses: actions/setup-python@v5", "        with:", '          python-version: "' + state.python + '"');
    if (state.pkg === "pip") out.push("          cache: pip");
    if (state.pkg === "poetry") out.push("          cache: poetry");

    note(6, "Зависимости проекта.");
    if (state.pkg === "pip") {
      out.push("      - name: Зависимости", "        run: pip install -r requirements.txt");
    } else if (state.pkg === "uv") {
      out.push(
        "      - name: Зависимости",
        "        run: |",
        "          pip install uv",
        "          uv sync --frozen --no-install-project"
      );
    } else {
      out.push(
        "      - name: Зависимости",
        "        run: |",
        "          pip install poetry",
        "          poetry install --no-interaction --no-ansi --no-root"
      );
    }

    if (state.linters === "flake8") {
      note(6, "Линтеры: стиль и порядок импортов. Инструменты ставим отдельно от проекта.");
      out.push(
        "      - name: Линтеры",
        "        run: |",
        "          pip install flake8 isort",
        "          flake8 --max-line-length=100 --exclude=.venv,migrations .",
        "          isort --check-only --line-length=100 ."
      );
    }

    if (state.framework === "django") {
      note(6, "Миграции на чистой базе.");
      out.push("      - name: Миграции", "        run: " + ciMigrateCommand(state));
    }

    note(6, "Тесты — главный гейт перед деплоем.");
    out.push("      - name: Тесты", "        run: " + ciTestCommand(state));

    return out.join("\n") + "\n";
  }

  function registryImageRef(state) {
    if (state.registry === "ghcr") {
      return "ghcr.io/${{ github.repository_owner }}/" + state.imageName;
    }
    if (state.registry === "dockerhub") {
      return "docker.io/${{ secrets.DOCKERHUB_USERNAME }}/" + state.imageName;
    }
    return "";
  }

  function buildDeploy(input) {
    const state = normalize(input);
    const out = [];
    let n = 0;
    const note = (indent, text) => out.push(" ".repeat(indent) + "# " + (++n) + ". " + text);

    note(0, "Деплой запускается только при push в " + state.branch + ".");
    out.push("name: Deploy", "", "on:", "  push:", "    branches: [" + state.branch + "]", "", "jobs:", "  test:");
    note(4, "Переиспользуем ci.yml: сначала тесты.");
    out.push("    uses: ./.github/workflows/ci.yml");

    if (state.registry !== "server") {
      const ghcr = state.registry === "ghcr";
      out.push("", "  build:");
      note(4, "Собираем образ в Actions и пушим в реестр.");
      out.push("    needs: test", "    runs-on: ubuntu-latest");
      if (ghcr) {
        note(4, "GITHUB_TOKEN сможет писать пакеты.");
        out.push("    permissions:", "      contents: read", "      packages: write");
      }
      note(4, "Имя образа; в compose сервис " + state.webService + " должен ссылаться на него.");
      out.push("    env:", "      IMAGE: " + registryImageRef(state), "    steps:");
      note(6, "Клонируем репозиторий.");
      out.push("      - uses: actions/checkout@v4");
      note(6, "Buildx — сборщик, с ним работает кэш GHA.");
      out.push("      - uses: docker/setup-buildx-action@v3");
      note(6, ghcr ? "Логинимся в GHCR встроенным GITHUB_TOKEN." : "Логинимся в Docker Hub.");
      out.push("      - uses: docker/login-action@v3", "        with:");
      if (ghcr) {
        out.push(
          "          registry: ghcr.io",
          "          username: ${{ github.actor }}",
          "          password: ${{ secrets.GITHUB_TOKEN }}"
        );
      } else {
        out.push(
          "          registry: docker.io",
          "          username: ${{ secrets.DOCKERHUB_USERNAME }}",
          "          password: ${{ secrets.DOCKERHUB_TOKEN }}"
        );
      }
      note(6, "Собираем и пушим latest и SHA.");
      out.push(
        "      - uses: docker/build-push-action@v6",
        "        with:",
        "          context: .",
        "          push: true",
        "          tags: |",
        "            ${{ env.IMAGE }}:latest",
        "            ${{ env.IMAGE }}:${{ github.sha }}",
        "          cache-from: type=gha",
        "          cache-to: type=gha,mode=max"
      );
    }

    out.push("", "  deploy:");
    note(4, state.registry === "server" ? "Без зелёного test деплой не начнётся." : "Деплой после успешной сборки.");
    out.push(
      "    needs: " + (state.registry === "server" ? "test" : "build"),
      "    runs-on: ubuntu-latest",
      "    steps:",
      "      - name: Deploy over SSH",
      "        uses: appleboy/ssh-action@v1.2.0",
      "        with:",
      "          host: ${{ secrets.SSH_HOST }}",
      "          username: ${{ secrets.SSH_USER }}",
      "          key: ${{ secrets.SSH_KEY }}",
      "          fingerprint: ${{ secrets.SSH_FINGERPRINT }}",
      "          script: |"
    );

    note(12, "Останавливаемся при первой ошибке.");
    out.push("            set -e");
    note(12, "Переходим в проект на сервере.");
    out.push("            cd " + state.deployPath);
    note(12, "Забираем новый код.");
    out.push("            git pull");
    if (state.registry === "server") {
      note(12, "Пересобираем образ " + state.webService + ".");
      out.push("            docker compose -f " + state.composeFile + " build " + state.webService);
    } else {
      note(12, "Забираем готовый образ из реестра.");
      out.push("            docker compose -f " + state.composeFile + " pull " + state.webService);
    }

    if (state.framework === "django") {
      note(12, "Миграции и статика — до перезапуска.");
      out.push(
        "            docker compose -f " + state.composeFile + " run --rm " + state.webService + " " + FRAMEWORKS.django.migrate,
        "            docker compose -f " + state.composeFile + " run --rm " + state.webService + " " + FRAMEWORKS.django.collectstatic
      );
    } else {
      note(12, "FastAPI: миграции и статику добавь сам, если используешь Alembic.");
    }

    note(12, "Поднимаем изменённые сервисы.");
    out.push("            docker compose -f " + state.composeFile + " up -d");

    if (state.nginx === "yes") {
      note(12, "Проверяем и перезагружаем Nginx.");
      out.push(
        "            docker compose -f " + state.composeFile + " exec " + state.nginxService + " nginx -t",
        "            docker compose -f " + state.composeFile + " exec " + state.nginxService + " nginx -s reload"
      );
    }

    note(12, "Статус в логе Actions.");
    out.push("            docker compose -f " + state.composeFile + " ps");

    return out.join("\n") + "\n";
  }

  const api = {
    FRAMEWORKS,
    DEFAULTS,
    STEPS,
    normalize,
    buildCI,
    buildDeploy,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.CicdBuilderModel = api;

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

  function highlightYamlValue(value) {
    const token = /(\$\{\{[^}]*\}\}|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g;
    let out = "";
    let last = 0;
    let match;
    while ((match = token.exec(value))) {
      out += escapeHtml(value.slice(last, match.index));
      const part = match[0];
      const cls = part.startsWith("${{") ? "tk-var" : "tk-str";
      out += '<span class="' + cls + '">' + escapeHtml(part) + "</span>";
      last = match.index + part.length;
    }
    out += escapeHtml(value.slice(last));
    return out;
  }

  function codeHtmlYaml(text) {
    return text
      .replace(/\n$/, "")
      .split("\n")
      .map((line) => {
        if (/^\s*#/.test(line)) return '<span class="tk-com">' + escapeHtml(line) + "</span>";
        const m = line.match(/^(\s*(?:-\s+)?)([A-Za-z0-9_.-]+):(.*)$/);
        if (m) {
          return (
            escapeHtml(m[1]) +
            '<span class="tk-key">' +
            escapeHtml(m[2]) +
            '</span><span class="tk-punc">:</span>' +
            highlightYamlValue(m[3])
          );
        }
        return highlightYamlValue(line);
      })
      .join("\n");
  }

  function validTestOrMessage(value) {
    if (!value) return "Укажи команду тестов.";
    if (/^(uv|poetry)\s+run\b/.test(value)) return "Пиши команду без префикса — конструктор добавит его сам.";
    return "";
  }

  function validBranchOrMessage(value) {
    if (!value) return "Укажи ветку деплоя.";
    if (!/^[A-Za-z0-9._\/-]+$/.test(value)) return "Только буквы, цифры, . _ / - и без пробелов.";
    return "";
  }

  function validPathOrMessage(value) {
    if (!value) return "Укажи абсолютный путь на сервере.";
    if (!/^\/[^\s]+$/.test(value)) return "Нужен абсолютный путь без пробелов, например /srv/school-api.";
    return "";
  }

  function validComposeOrMessage(value) {
    if (!value) return "Укажи файл compose.";
    if (!/^[^\s]+$/.test(value)) return "Имя файла без пробелов, например docker-compose.prod.yml.";
    return "";
  }

  function validImageOrMessage(value) {
    if (!value) return "Укажи имя образа.";
    if (!/^[a-z0-9][a-z0-9._-]*$/.test(value)) return "Только lowercase буквы, цифры, . _ -; без пробелов и слэшей.";
    return "";
  }

  function validServiceOrMessage(value, label) {
    if (!value) return "Укажи сервис " + label + ".";
    if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(value)) return "Имя сервиса без пробелов: буквы, цифры, . _ -.";
    return "";
  }

  function serverFieldsHtml() {
    return (
      '<div class="builder-fields builder-fields--server">' +
      '<label class="builder-field builder-field--full">' +
      '<span class="builder-field__label">Ветка деплоя</span>' +
      '<input class="builder-input" id="builder-branch" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(DEFAULTS.branch) + '">' +
      '<span class="builder-field__hint">Push в эту ветку запускает deploy. PR в любую ветку запускает CI, но не deploy. Сервер должен быть на ней же.</span>' +
      '<span class="builder-field__error" id="builder-branch-error" hidden></span>' +
      '</label>' +
      '<label class="builder-field builder-field--full">' +
      '<span class="builder-field__label">Папка на сервере</span>' +
      '<input class="builder-input" id="builder-path" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(DEFAULTS.deployPath) + '">' +
      '<span class="builder-field__hint">Абсолютный путь к проекту на сервере, без пробелов.</span>' +
      '<span class="builder-field__error" id="builder-path-error" hidden></span>' +
      '</label>' +
      '<label class="builder-field builder-field--full">' +
      '<span class="builder-field__label">Compose-файл</span>' +
      '<input class="builder-input" id="builder-compose" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(DEFAULTS.composeFile) + '">' +
      '<span class="builder-field__hint">Имя compose-файла на сервере, без пробелов.</span>' +
      '<span class="builder-field__error" id="builder-compose-error" hidden></span>' +
      '</label>' +
      '<label class="builder-field">' +
      '<span class="builder-field__label">Сервис приложения</span>' +
      '<input class="builder-input" id="builder-web" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(DEFAULTS.webService) + '">' +
      '<span class="builder-field__hint">Сервис приложения в compose-файле.</span>' +
      '<span class="builder-field__error" id="builder-web-error" hidden></span>' +
      '</label>' +
      '<label class="builder-field">' +
      '<span class="builder-field__label">Сервис Nginx</span>' +
      '<input class="builder-input" id="builder-nginx" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(DEFAULTS.nginxService) + '">' +
      '<span class="builder-field__hint">Используется, только если Nginx включён.</span>' +
      '<span class="builder-field__error" id="builder-nginx-error" hidden></span>' +
      '</label>' +
      '</div>'
    );
  }

  function init() {
    const root = $("#builder-app");
    if (!root) return;

    let state = Object.assign({}, DEFAULTS);
    let activeTab = "ci";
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
      python: "PYTHON",
      pkg: "ЗАВИСИМОСТИ",
      linters: "СТИЛЬ",
      db: "CI · БАЗА",
      redis: "CI · REDIS",
      nginx: "ДЕПЛОЙ · NGINX",
      registry: "ОБРАЗ",
    };

    const BLOCK_SEQUENCE = [
      { type: "step", id: "project" },
      { type: "step", id: "python" },
      { type: "step", id: "pkg" },
      { type: "step", id: "linters" },
      { type: "step", id: "db" },
      { type: "step", id: "redis" },
      { type: "step", id: "nginx" },
      { type: "step", id: "registry" },
      { type: "fields", id: "server" },
      { type: "info", id: "secrets" },
    ];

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
        '<div class="builder-fields builder-fields--one">' +
        '<label class="builder-field builder-field--wide">' +
        '<span class="builder-field__label">Команда тестов</span>' +
        '<input class="builder-input" id="builder-test" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(state.test) + '">' +
        '<span class="builder-field__hint">Без <code>uv run</code> и <code>poetry run</code> — конструктор добавит префикс сам.</span>' +
        '<span class="builder-field__error" id="builder-test-error" hidden></span>' +
        "</label>" +
        "</div>"
      );
    }

    function registryFieldsHtml() {
      const disabled = state.registry === "server";
      return (
        '<div class="builder-fields builder-fields--one">' +
        '<label class="builder-field builder-field--wide' + (disabled ? " is-disabled" : "") + '">' +
        '<span class="builder-field__label">Имя образа</span>' +
        '<input class="builder-input" id="builder-image" type="text" spellcheck="false" autocomplete="off" value="' + escapeAttr(state.imageName) + '"' + (disabled ? " disabled" : "") + '>' +
        '<span class="builder-field__hint">Только для GHCR/Docker Hub. В compose сервис web должен ссылаться на этот образ; имя — в нижнем регистре.</span>' +
        '<span class="builder-field__error" id="builder-image-error" hidden></span>' +
        '</label>' +
        '</div>'
      );
    }

    function renderChoiceBlock(step) {
      const fieldsAfter = step.id === "project" ? projectFieldsHtml() : step.id === "registry" ? registryFieldsHtml() : "";
      return (
        '<section class="builder-block" data-block="' + step.id + '">' +
        '<div class="builder-block__head">' +
        '<span class="builder-block__badge">' + STEP_BADGES[step.id] + "</span>" +
        '<h3 class="builder-block__title">' + step.title + "</h3>" +
        "</div>" +
        '<p class="builder-block__desc">' + step.desc + "</p>" +
        optionsHtml(step) +
        fieldsAfter +
        '<div class="builder-why" id="why-' + step.id + '">' + whyHtml(step) + "</div>" +
        "</section>"
      );
    }

    function renderFieldsBlock(block) {
      return (
        '<section class="builder-block" data-block="server">' +
        '<div class="builder-block__head">' +
        '<span class="builder-block__badge">' + block.badge + "</span>" +
        '<h3 class="builder-block__title">' + block.title + "</h3>" +
        '<span class="builder-block__tag">поля</span>' +
        "</div>" +
        '<p class="builder-block__desc">' + block.desc + "</p>" +
        serverFieldsHtml() +
        '<div class="builder-why">' +
        '<div class="builder-why__title">Почему так</div>' +
        '<div class="builder-why__text">' + block.why + "</div>" +
        "</div>" +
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
        if (item.type === "fields") return renderFieldsBlock(SERVER_BLOCK);
        return renderInfoBlock(INFO_BLOCKS[item.id]);
      }).join("");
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

    function syncServerFields() {
      const nginxInput = $("#builder-nginx", root);
      if (!nginxInput) return;
      const disabled = state.nginx !== "yes";
      nginxInput.disabled = disabled;
      const field = nginxInput.closest(".builder-field");
      if (field) field.classList.toggle("is-disabled", disabled);
    }

    function syncRegistryFields() {
      const imageInput = $("#builder-image", root);
      if (!imageInput) return;
      const disabled = state.registry === "server";
      imageInput.disabled = disabled;
      const field = imageInput.closest(".builder-field");
      if (field) field.classList.toggle("is-disabled", disabled);
      if (disabled) setFieldError("builder-image", "builder-image-error", "");
    }

    function setFieldError(inputId, errorId, message) {
      const input = $("#" + inputId, root);
      const field = input && input.closest(".builder-field");
      const error = $("#" + errorId, root);
      if (field) field.classList.toggle("is-invalid", !!message);
      if (error) {
        error.textContent = message || "";
        error.hidden = !message;
      }
    }

    function syncFinalFileMeta() {
      const isDeploy = activeTab === "deploy";
      filenameEl.textContent = isDeploy ? ".github/workflows/deploy.yml" : ".github/workflows/ci.yml";
      filetypeEl.textContent = "yaml";
      tabs.forEach((tab) => {
        const active = tab.dataset.tab === activeTab;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      if (panelEl) {
        panelEl.setAttribute("aria-labelledby", isDeploy ? "builder-tab-deploy" : "builder-tab-ci");
      }
    }

    function setStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    function buildVisibleFiles() {
      const ci = buildCI(state);
      const deploy = buildDeploy(state);
      return {
        ci: comments ? ci : stripComments(ci),
        deploy: comments ? deploy : stripComments(deploy),
      };
    }

    function renderFinal(opts) {
      const options = opts || {};
      const visible = buildVisibleFiles();
      codeEl.innerHTML = codeHtmlYaml(visible[activeTab]);
      syncFinalFileMeta();
      if (options.status) setStatus(options.status);
    }

    function setTab(name, status) {
      if (name !== "ci" && name !== "deploy") return;
      activeTab = name;
      renderFinal();
      if (status !== false) setStatus("Показан " + (activeTab === "deploy" ? "deploy.yml" : "ci.yml") + ".");
    }

    function resetAll() {
      state = Object.assign({}, DEFAULTS);
      activeTab = "ci";
      comments = true;
      if (commentsInput) commentsInput.checked = true;
      renderBlocks();
      syncServerFields();
      syncRegistryFields();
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
      const previousFramework = state.framework;
      state[step.stateKey] = optionBtn.dataset.option;
      if (step.id === "project" && previousFramework !== state.framework) {
        const oldDefault = FRAMEWORKS[previousFramework].test;
        if (!state.test || state.test === oldDefault) {
          state.test = FRAMEWORKS[state.framework].test;
          const testInput = $("#builder-test", blockEl);
          if (testInput) testInput.value = state.test;
          setFieldError("builder-test", "builder-test-error", "");
        }
      }
      if (step.id === "nginx") syncServerFields();
      if (step.id === "registry") syncRegistryFields();
      syncSelectedOptions(blockEl, step);
      updateWhy(blockEl, step);
      if (step.id === "registry") {
        activeTab = "deploy";
        renderFinal({ status: "Итог обновлён — открыт deploy.yml." });
        return;
      }
      renderFinal({ status: "Итог обновлён." });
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
      if (target.id === "builder-test") {
        const value = target.value.trim();
        const message = validTestOrMessage(value);
        setFieldError("builder-test", "builder-test-error", message);
        if (!message) {
          state.test = value;
          renderFinal({ status: "Итог обновлён — команда тестов изменена." });
        }
        return;
      }
      if (target.id === "builder-branch") {
        const value = target.value.trim();
        const message = validBranchOrMessage(value);
        setFieldError("builder-branch", "builder-branch-error", message);
        if (!message) {
          state.branch = value;
          renderFinal({ status: "Итог обновлён — ветка деплоя изменена." });
        }
        return;
      }
      if (target.id === "builder-path") {
        const value = target.value.trim();
        const message = validPathOrMessage(value);
        setFieldError("builder-path", "builder-path-error", message);
        if (!message) {
          state.deployPath = value;
          renderFinal({ status: "Итог обновлён — путь на сервере изменён." });
        }
        return;
      }
      if (target.id === "builder-compose") {
        const value = target.value.trim();
        const message = validComposeOrMessage(value);
        setFieldError("builder-compose", "builder-compose-error", message);
        if (!message) {
          state.composeFile = value;
          renderFinal({ status: "Итог обновлён — compose-файл изменён." });
        }
        return;
      }
      if (target.id === "builder-image") {
        const value = target.value.trim();
        const message = validImageOrMessage(value);
        setFieldError("builder-image", "builder-image-error", message);
        if (!message) {
          state.imageName = value;
          renderFinal({ status: "Итог обновлён — имя образа изменено." });
        }
        return;
      }
      if (target.id === "builder-web") {
        const value = target.value.trim();
        const message = validServiceOrMessage(value, "приложения");
        setFieldError("builder-web", "builder-web-error", message);
        if (!message) {
          state.webService = value;
          renderFinal({ status: "Итог обновлён — сервис приложения изменён." });
        }
        return;
      }
      if (target.id === "builder-nginx") {
        const value = target.value.trim();
        const message = validServiceOrMessage(value, "Nginx");
        setFieldError("builder-nginx", "builder-nginx-error", message);
        if (!message) {
          state.nginxService = value;
          renderFinal({ status: "Итог обновлён — сервис Nginx изменён." });
        }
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
    syncServerFields();
    syncRegistryFields();
    renderFinal({ status: "Итог собран. Меняй выбор — он обновится." });
    updateJumpVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : globalThis);
