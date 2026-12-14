(function () {
  var root = document.documentElement;

  function applyLang(lang) {
    var safeLang = lang === "zh" ? "zh" : "en";
    root.setAttribute("data-lang", safeLang);
    root.lang = safeLang === "zh" ? "zh-CN" : "en";

    var nodes = document.querySelectorAll("[data-en][data-zh]");
    for (var i = 0; i < nodes.length; i++) {
      var val = nodes[i].getAttribute(safeLang === "zh" ? "data-zh" : "data-en");
      if (val !== null) {
        nodes[i].innerHTML = val;
      }
    }

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = safeLang === "zh" ? "EN" : "中";
      langBtn.setAttribute("aria-label", safeLang === "zh" ? "Switch to English" : "切换中文");
    }

    try {
      window.localStorage.setItem("ws_lang", safeLang);
    } catch (e) {}
  }

  function applyTheme(theme) {
    var safeTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", safeTheme);
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", safeTheme === "dark" ? "true" : "false");
    }
    try {
      window.localStorage.setItem("ws_theme", safeTheme);
    } catch (e) {}
  }

  function setCvMode(mode) {
    var frame = document.getElementById("cv-frame");
    var dl = document.getElementById("cv-download-primary");
    var openTab = document.getElementById("cv-open-tab");
    var tabEn = document.getElementById("cv-tab-en");
    var tabZh = document.getElementById("cv-tab-zh");
    if (!frame) return;

    var base = frame.getAttribute("data-base") || "";
    var pdfUrl = mode === "zh" ? base + "/cv_zh.pdf" : base + "/cv.pdf";
    frame.src = pdfUrl + "#view=FitH";
    if (dl) dl.href = pdfUrl;
    if (openTab) openTab.href = pdfUrl;
    if (tabEn) tabEn.classList.toggle("is-active", mode !== "zh");
    if (tabZh) tabZh.classList.toggle("is-active", mode === "zh");
  }

  function init() {
    var currentLang = root.getAttribute("data-lang") || "en";
    var currentTheme = root.getAttribute("data-theme") || "light";
    applyLang(currentLang);
    applyTheme(currentTheme);

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
        applyLang(next);
        setCvMode(next);
      });
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    var tabEn = document.getElementById("cv-tab-en");
    var tabZh = document.getElementById("cv-tab-zh");
    if (tabEn && tabZh) {
      tabEn.addEventListener("click", function () { setCvMode("en"); });
      tabZh.addEventListener("click", function () { setCvMode("zh"); });
      setCvMode(currentLang);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
