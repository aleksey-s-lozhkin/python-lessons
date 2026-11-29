# Иллюстрации урока 18 — credits

Сгенерировано локально в ComfyUI: `flux-2-klein-4b.safetensors`, 4 шага, CFG 1.0, sampler euler, seeds 1801–1899.

Единый префикс стиля (добавлен к каждой сцене):

> flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature

| Файл | Промпт (сцена + стиль) | Seed | Размер webp | Вес webp |
|---|---|---|---|---|
| `img/hero-travel.webp` | a cheerful paper world: colorful envelopes and parcels fly along a dotted route from an open laptop on the left to a friendly fluffy cloud server on the right, paper airplanes and postage stamps floating around, light sense of travel, wide airy composition. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1802 | 1536×864 | 113 КБ |
| `img/json-box.webp` | an open cardboard parcel with colorful blank label cards tied with a ribbon, cards floating beside it, small key and padlock shapes, tidy flat still life. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1805 | 1200×800 | 50 КБ |
| `img/json-translator.webp` | a translator bridge: a friendly green snake on the left, a gateway made of curly braces on the right, a conveyor belt carrying blank data cards between them, friendly and calm. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1808 | 1200×800 | 59 КБ |
| `img/http-post.webp` | a cozy post office: a wooden counter with pigeonhole shelves, colorful envelopes, a friendly cloud server in the distance, dotted route, paper airplanes, no signboards. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1809 | 1200×800 | 53 КБ |
| `img/api-restaurant.webp` | a warm cafe: a friendly robot waiter holding a tray, a blank menu card on the table, a kitchen window with a chef, a customer sitting at a table, cozy light. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1811 | 1200×800 | 80 КБ |
| `img/requests-courier.webp` | a robot courier riding a bicycle with an envelope, riding along a dotted road toward a friendly cloud server, floating curly braces and arrows around. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1813 | 1200×800 | 63 КБ |
| `img/env-safe.webp` | a safe with a keyhole, a bunch of keys, a folder with a blank card, a shield on a wooden desk, warm lamp light. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1815 | 1200×800 | 69 КБ |
| `img/mock-rehearsal.webp` | a theatre rehearsal: two identical friendly robot actors on a stage, one of them a puppet dummy hanging on strings, a spotlight, empty audience seats. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1817 | 1200×800 | 79 КБ |
| `img/datetime-clock.webp` | a big friendly wall clock, a calendar with an empty grid, a schedule board with blank rows, an hourglass, cozy wall. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1819 | 1200×800 | 50 КБ |
| `img/homework-desk.webp` | top view of a student desk: an open laptop showing a colorful code editor made only of abstract colored bars and indented blocks, no letters, folders, a spiral notebook, a cup of coffee, a checklist with checkmarks, a pencil, warm. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1825 | 1200×800 | 63 КБ |
| `img/errors-detective.webp` | a cat detective with a magnifying glass looking at floating plain blank cards and big question marks, friendly, warm. flat children's encyclopedia illustration, warm cream paper background, soft rounded shapes, thin brown ink outlines, limited palette of burnt orange, teal green, deep blue and golden yellow, subtle paper grain, simple friendly composition, clean background, no text, no letters, no numbers, no words, no watermark, no signature | 1828 | 1200×800 | 61 КБ |

PNG-мастера — в `img/_masters/`, все кандидаты (по 2–4 варианта на картинку, seed 1801–1899) — в `img/_candidates/`. Контактный лист серии — `img/_contact.webp`.

---

## Маскот «Медянка»

Единственная картинка в наборе, нарисованная **руками в SVG**, а не сгенерированная в ComfyUI:
никакой модели, seed и промпта тут нет. Исходник — `tools/mascot/mascot-medyanka.svg`,
сборка — `tools/mascot/gen.py` (см. `tools/mascot/README.md`).

**Персонаж.** Медная змейка. Тело — одна непрерывная проволока, свёрнутая в круглую спираль
на полтора витка, как улитка/рулет: нижний виток работает «подушкой», на нём лежит клубок.
Голова поднимается сверху-справа — это внутренний конец спирали, он уходит под голову, поэтому
шея не «палочка», а продолжение витка. Снизу-слева из-под клубка выглядывает кончик хвоста
с лёгким завитком. Характер: дружелюбная, любопытная, чуть ироничная — большие глаза, улыбка
с приподнятым уголком, брови вразнобой, иногда язычок.

Почему спираль, а не «скрепка»: у скрепки два свободных конца всегда рядом и на одном краю,
и с головой на одном из них фигура читается как «человечек на букве М». Клубок-спираль
на 96 px сразу читается как «змейка свернулась», при этом остаётся проволочной, а не
геометрической фигурой. Вариант-скрепка (вложенные U) сохранён для сравнения:
`tools/mascot/variant-d-clip.webp`, все три варианта — `tools/mascot/variants.png`.

**Палитра** (из дизайн-системы урока, медь = оранжевый акцент):

| Роль | Цвет |
|---|---|
| контур | `#4a2a1a` |
| медь (основной) | `#d97836` |
| медь светлая / блик | `#f0a462`, `#e08a45` |
| медь тёмная | `#b25a22`, `#c4692c` |
| белок глаза | `#fffaf2` |
| зрачок | `#2b1a12` |
| румянец | `#e8875f` |
| язык | `#d6423f` |
| фон GIF/аватара | `#f3ead8` — ровно цвет `.analogy__pic` |

**Анимация** (24 кадра × 100 мс = 2,4 с, loop):
покачивание головы ±3,6° с второй гармоникой (цикл бесшовный, поворот вокруг шеи — 182,166),
подъём на 1,8 px, моргание на кадрах 6–7 (глаза-дуги), один язычок на кадрах 14–16
с растяжением от основания. Всё считается кодом от одного SVG: в кадр подставляются
`transform` головы, `display` групп `eyes-open` / `eyes-closed` / `tongue` и масштаб языка.
Кадры квантуются в одну общую палитру, фон принудительно ставится ровно `#f3ead8`
(иначе квантование сдвигало его на 1–2 единицы).

**Файлы:**

| Файл | Что | Размер |
|---|---|---|
| `img/mascot-medyanka.gif` | анимация для `.analogy__pic` | 320×320, 24 кадра, 217 КБ |
| `img/mascot-medyanka.webp` | герой на обложке остановки 0 | 900×900, прозрачный фон, 30 КБ |
| `img/mascot-medyanka-avatar.webp` | запасной статичный аватар | 320×320, фон `#f3ead8`, 30 КБ |
| `tools/mascot/contact-sheet.png` | все 24 кадра + крупный кадр (для проверки) | 145 КБ |
| `tools/mascot/variants.png` | A / C / D — три посадки персонажа | 94 КБ |
| `tools/mascot/variant-d-clip.webp` | альтернатива D (скрепка) 900×900 | 26 КБ |

Пересобрать: `python3 lesson-18/tools/mascot/gen.py`.
