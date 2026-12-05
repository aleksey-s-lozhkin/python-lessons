/* PWA серии «Python с нуля»: регистрация service worker и статус офлайн-копии.
   Файл лежит в корне сайта; путь к sw.js считается от собственного src,
   поэтому подходит и для страниц уроков, и для корневого оглавления. */
(function () {
  "use strict";

  var script = document.currentScript;
  var root = document.documentElement;
  var status = document.getElementById("pwa-status");

  function setStatus(text, state) {
    root.setAttribute("data-pwa", state || "");
    if (!status) return;
    status.textContent = text;
    status.setAttribute("data-state", state || "");
  }

  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) {
    setStatus("офлайн-копия недоступна: страница открыта файлом", "off");
    return;
  }
  if (!script || !script.src) {
    setStatus("офлайн-копия не включилась", "error");
    return;
  }

  var swUrl = new URL("sw.js", script.src);
  var scope = new URL("./", script.src).pathname;
  setStatus("проверяю офлайн-копию…", "pending");

  function offlineReady() {
    if (!navigator.onLine) {
      setStatus("вы офлайн — открываются сохранённые страницы", "offline");
      return;
    }
    if (!navigator.serviceWorker.controller) {
      setStatus("офлайн-копия готовится…", "pending");
      return;
    }
    saveProgress();
    setStatus("офлайн-копия готова", "ready");
  }

  function saveProgress() {
    if (!window.caches) return;
    caches
      .keys()
      .then(function (keys) {
        var name = keys.filter(function (k) {
          return k.indexOf("python-series-") === 0;
        })[0];
        if (!name) return null;
        return caches.open(name).then(function (cache) {
          return cache.keys();
        });
      })
      .then(function (requests) {
        if (!requests) return;
        var pages = requests.filter(function (r) {
          return /\.html$/.test(new URL(r.url).pathname);
        }).length;
        if (pages) setStatus("офлайн-копия готова: " + pages + " страниц", "ready");
      })
      .catch(function () {});
  }

  function warmImages() {
    if (!navigator.onLine) return;
    var seen = {};
    Array.prototype.forEach.call(document.images, function (img) {
      var src = img.currentSrc || img.src;
      if (!src || seen[src]) return;
      seen[src] = true;
      fetch(src, { cache: "force-cache" }).catch(function () {});
    });
  }

  navigator.serviceWorker
    .register(swUrl, { scope: scope, updateViaCache: "none" })
    .then(function () {
      if (navigator.serviceWorker.controller) {
        offlineReady();
      } else {
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          function () {
            offlineReady();
            // первая установка: дотягиваем картинки текущей страницы в media-кэш
            warmImages();
          },
          { once: true }
        );
      }
    })
    .catch(function () {
      setStatus("офлайн-копия не включилась", "error");
    });

  window.addEventListener("online", offlineReady);
  window.addEventListener("offline", offlineReady);
  offlineReady();
})();
