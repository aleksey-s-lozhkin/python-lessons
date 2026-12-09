/* Поведение страниц урока. Зависит от assets/course.js и assets/highlight.js. */
(function () {
  "use strict";

  const C = window.COURSE;
  const body = document.body;
  const pageId = body.dataset.page || "";
  const pages = (C && C.pages) || [];
  const current = pages.find((p) => p.id === pageId);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
    },
  };

  /* ---------- Точки-остановки в верхней панели ---------- */
  function buildDots() {
    const box = $("#dots");
    if (!box || !pages.length) return;
    box.innerHTML = pages
      .filter((p) => p.stop)
      .map((p) => {
        const cls = "dot" + (p.id === pageId ? " is-current" : "");
        const label = `${p.num}. ${p.title}`;
        return `<a class="${cls}" data-color="${p.color}" href="${p.file}" title="${label}" aria-label="${label}">${p.num}</a>`;
      })
      .join("");
    const cur = box.querySelector(".is-current");
    if (cur) requestAnimationFrame(() => cur.scrollIntoView({ block: "nearest", inline: "center" }));
  }

  /* ---------- Прогресс чтения ---------- */
  function readingProgress() {
    const bar = $("#reading");
    if (!bar) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const value = max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0;
    bar.style.width = value.toFixed(1) + "%";
  }

  /* ---------- Кнопка «Запомнить страницу» ---------- */
  if (current && pageId !== "homework" && pageId !== "home") {
    store.set("kpКП:last", { id: current.id, file: current.file, title: current.title, emoji: current.emoji, num: current.num });
  }

  /* ---------- Обложка: карточки остановок и «продолжить» ---------- */
  function buildStops() {
    const grid = $("#stops");
    if (!grid) return;
    grid.innerHTML = pages
      .filter((p) => p.stop)
      .map(
        (p) => `<a class="stop-card" data-color="${p.color}" href="${p.file}">
          <span class="stop-card__num">Остановка ${p.num}</span>
          <span class="stop-card__emoji" aria-hidden="true">${p.emoji}</span>
          <span class="stop-card__title">${p.title}</span>
          <span class="stop-card__desc">${p.desc || ""}</span>
        </a>`
      )
      .join("");
  }

  function buildContinue() {
    const box = $("#continue");
    if (!box) return;
    const last = store.get("kpКП:last", null);
    if (!last) { box.hidden = true; return; }
    box.hidden = false;
    box.href = last.file;
    box.innerHTML = `<span class="continue-card__emoji" aria-hidden="true">${last.emoji || "📖"}</span>
      <span class="continue-card__text">Продолжить чтение<b>${last.title || "6.КП"}</b></span>
      <span class="continue-card__go" aria-hidden="true">→</span>`;
  }

  /* ---------- Переходы «назад / дальше» ---------- */
  function buildPager() {
    const nav = $("#pager");
    if (!nav || !current) return;
    if (document.body.dataset.nopager) { nav.remove(); return; }
    const i = pages.findIndex((p) => p.id === current.id);
    const prev = pages[i - 1];
    const next = pages[i + 1];
    nav.innerHTML =
      (prev
        ? `<a class="pager__link" href="${prev.file}"><div class="pager__dir">← Назад</div><div class="pager__title">${prev.emoji} ${prev.title}</div></a>`
        : `<span class="pager__link pager__link--empty" aria-hidden="true"></span>`) +
      (next
        ? `<a class="pager__link pager__link--next" href="${next.file}"><div class="pager__dir">Дальше →</div><div class="pager__title">${next.emoji} ${next.title}</div></a>`
        : `<span class="pager__link pager__link--empty" aria-hidden="true"></span>`);
    nav.hidden = false;
  }

  /* ---------- Копирование кода ---------- */
  function setupCopy() {
    $$(".copy:not([data-print])").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const card = btn.closest(".codecard");
        const code = card && card.querySelector("pre code");
        if (!code) return;
        const text = code.dataset.raw || code.textContent;
        try {
          await navigator.clipboard.writeText(text);
        } catch (e) {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        const old = btn.textContent;
        btn.textContent = "Скопировано ✓";
        btn.classList.add("is-done");
        setTimeout(() => { btn.textContent = old; btn.classList.remove("is-done"); }, 1800);
      });
    });
  }

  /* ---------- Квиз ---------- */
  function setupQuiz() {
    $$(".quiz").forEach((quiz) => {
      const answer = (quiz.dataset.answer || "").toLowerCase();
      const why = quiz.querySelector(".quiz__why");
      quiz.querySelectorAll(".quiz__opt").forEach((opt) => {
        opt.addEventListener("click", () => {
          const chosen = (opt.dataset.opt || "").toLowerCase();
          const correct = quiz.querySelector(`.quiz__opt[data-opt="${answer}"]`);
          quiz.querySelectorAll(".quiz__opt").forEach((o) => {
            o.disabled = true;
            if (o === correct) o.classList.add("is-correct");
            if (o === opt && chosen !== answer) o.classList.add("is-wrong");
          });
          if (why) {
            why.hidden = false;
            if (!why.dataset.base) why.dataset.base = why.innerHTML;
            const prefix = chosen === answer ? "✅ Верно. " : "❌ Не совсем. ";
            why.innerHTML = `<b>${prefix}</b>${why.dataset.base}`;
          }
        });
      });
    });
  }

  /* ---------- Чек-листы ---------- */
  function setupChecks() {
    const key = "kpКП:checks:" + (pageId || "page");
    const saved = store.get(key, {});
    $$("input[data-check]").forEach((input) => {
      const id = input.dataset.check;
      if (saved[id]) input.checked = true;
      input.addEventListener("change", () => {
        const state = store.get(key, {});
        state[id] = input.checked;
        store.set(key, state);
      });
    });
  }

  /* ---------- Схемы на телефоне: прокрутка вместо сжатия ---------- */
  function setupMaps() {
    $$("figure.art img[src*='assets/maps/']").forEach((img) => {
      const fig = img.closest("figure.art");
      if (fig) fig.classList.add("art--map");
    });
  }

  /* ---------- Просмотр скриншотов крупно ---------- */
  function setupLightbox() {
    const links = Array.from(document.querySelectorAll('.shot a[href$=".webp"]'));
    if (!links.length) return;

    const box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.innerHTML =
      '<div class="lightbox__bar">' +
        '<span class="lightbox__title"></span>' +
        '<button type="button" class="lightbox__zoom">1:1</button>' +
        '<a class="btn" target="_blank" rel="noopener">Открыть файл</a>' +
        '<button type="button" class="lightbox__close" aria-label="Закрыть">Закрыть ✕</button>' +
      '</div>' +
      '<div class="lightbox__stage"><img alt=""></div>';
    document.body.appendChild(box);

    const img = box.querySelector("img");
    const title = box.querySelector(".lightbox__title");
    const openLink = box.querySelector("a.btn");
    const stage = box.querySelector(".lightbox__stage");

    function close() {
      box.hidden = true;
      document.body.classList.remove("lightbox-open");
      img.removeAttribute("src");
    }

    function open(href, alt) {
      img.src = href;
      img.alt = alt || "";
      title.textContent = alt || href.split("/").pop();
      openLink.href = href;
      box.hidden = false;
      box.classList.remove("is-native");
      document.body.classList.add("lightbox-open");
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }

    box.querySelector(".lightbox__close").addEventListener("click", close);
    box.querySelector(".lightbox__zoom").addEventListener("click", (e) => {
      const native = box.classList.toggle("is-native");
      e.currentTarget.textContent = native ? "По ширине" : "1:1";
    });
    box.addEventListener("click", (e) => { if (e.target === box || e.target === stage) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        const image = link.querySelector("img");
        open(link.getAttribute("href"), image ? image.alt : "");
      });
    });
  }

  /* ---------- Печать ---------- */
  function setupPrint() {
    $$("[data-print]").forEach((btn) => btn.addEventListener("click", () => window.print()));
  }

  /* ---------- Запуск ---------- */
  function start() {
    buildDots();
    buildStops();
    buildContinue();
    buildPager();
    if (window.hl) {
      // сохраняем исходный текст до подсветки, чтобы копирование было чистым
      $$("pre code[class*='lang-']").forEach((el) => { el.dataset.raw = el.textContent; });
      window.hl.apply(document);
    }
    setupCopy();
    setupQuiz();
    setupChecks();
    setupMaps();
    setupLightbox();
    setupPrint();
    readingProgress();
    window.addEventListener("scroll", readingProgress, { passive: true });
    window.addEventListener("resize", readingProgress);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
