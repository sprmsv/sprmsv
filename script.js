/* Theme toggle and rendering of the publication list. */

(function () {
  "use strict";

  /* Theme toggle, persisted in localStorage. */
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");

  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(stored || (prefersDark ? "dark" : "light"));

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.innerHTML =
        theme === "dark"
          ? '<i class="fa-solid fa-sun"></i>'
          : '<i class="fa-solid fa-moon"></i>';
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      setTheme(next);
    });
  }

  /* Bio, imported from README.md (the single source) — the text between the
     BIO:START and BIO:END markers is rendered into the hero. */
  const bioEl = document.getElementById("bio");
  if (bioEl && typeof marked !== "undefined") {
    fetch("README.md")
      .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
      .then(function (md) {
        const match = md.match(/<!--\s*BIO:START\s*-->([\s\S]*?)<!--\s*BIO:END\s*-->/);
        bioEl.innerHTML = marked.parse((match ? match[1] : md).trim());
        bioEl.querySelectorAll("a").forEach(function (a) {
          a.target = "_blank";
          a.rel = "noopener";
        });
      })
      .catch(function () {});
  }

  /* Publications. */
  const pubList = document.getElementById("pub-list");
  if (pubList && typeof PUBLICATIONS !== "undefined") {
    pubList.innerHTML = PUBLICATIONS.map(renderPub).join("");
  }

  function renderPub(p) {
    const authors = (p.authors || [])
      .map(function (a) {
        return typeof a === "object" && a.me
          ? '<span class="me">' + a.me + "</span>"
          : a;
      })
      .join(", ");

    const links = (p.links || [])
      .map(function (l) {
        return (
          '<a href="' + l.url + '" target="_blank" rel="noopener">' +
          (l.icon ? '<i class="' + l.icon + '"></i> ' : "") +
          l.text +
          "</a>"
        );
      })
      .join("");

    const thumb = p.thumb
      ? '<img class="pub__thumb" src="' + p.thumb + '" alt="" loading="lazy" />'
      : '<div class="pub__thumb pub__thumb--placeholder">&lt;/&gt;</div>';

    return (
      '<article class="pub">' +
      thumb +
      '<div class="pub__body">' +
      '<h3 class="pub__title">' + p.title + "</h3>" +
      '<p class="pub__authors">' + authors + "</p>" +
      '<p class="pub__venue">' + (p.venue || "") + "</p>" +
      '<div class="pub__links">' + links + "</div>" +
      "</div>" +
      "</article>"
    );
  }
})();
