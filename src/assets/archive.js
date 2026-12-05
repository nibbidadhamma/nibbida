// Search box and folder buttons for the archive shelf.
// Without this script the page shows every book and the controls stay hidden.
(function () {
  var ctl = document.querySelector(".ctl");
  var shelf = document.getElementById("shelf");
  if (!ctl || !shelf) return;
  ctl.hidden = false;
  var books = [].slice.call(shelf.querySelectorAll(".bk"));
  var input = ctl.querySelector("input");
  var chips = [].slice.call(ctl.querySelectorAll(".chip"));
  var count = ctl.querySelector(".count");
  var none = document.querySelector(".none");
  var pressed = ctl.querySelector('.chip[aria-pressed="true"]');
  var folder = pressed ? pressed.getAttribute("data-folder") : "all";
  function norm(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function apply() {
    var words = norm(input.value).split(/\s+/).filter(Boolean);
    var shown = 0;
    books.forEach(function (b) {
      // A search looks through all books, also when "Recommended" is selected.
      var inFolder =
        folder === "all" ||
        (folder === "recommended" ? words.length > 0 || b.getAttribute("data-rec") === "1" : b.getAttribute("data-folder") === folder);
      var ok =
        inFolder &&
        words.every(function (w) {
          return b.getAttribute("data-search").indexOf(w) > -1;
        });
      b.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown === books.length ? books.length + " books" : shown + " of " + books.length + " books";
    none.hidden = shown !== 0;
  }
  input.addEventListener("input", function () {
    apply();
    closeCard();
  });
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      folder = c.getAttribute("data-folder");
      chips.forEach(function (x) {
        x.setAttribute("aria-pressed", x === c ? "true" : "false");
      });
      apply();
      closeCard();
    });
  });
  apply();

  // The book card (as on the Meditation Map page): a click on a book opens its card above the shelf,
  // with Previous and Next through the books that are shown. Without this script the links open the book pages.
  var card = document.getElementById("book-card");
  var current = null;
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tpl(slug) {
    return document.querySelector('.book-cards template[data-slug="' + slug + '"]');
  }
  function shown() {
    return books.filter(function (b) {
      return !b.hidden;
    });
  }
  function closeCard() {
    if (!current) return;
    card.hidden = true;
    card.innerHTML = "";
    current = null;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  function button(text, fn, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls || "pc-btn";
    b.textContent = text;
    b.addEventListener("click", fn);
    return b;
  }
  function openCard(slug, scroll) {
    var t = tpl(slug);
    if (!t) return false;
    current = slug;
    card.innerHTML = "";
    card.appendChild(t.content.cloneNode(true));
    var list = shown();
    var i = list.findIndex(function (b) {
      return b.getAttribute("data-slug") === slug;
    });
    var nav = document.createElement("div");
    nav.className = "card-nav";
    if (list.length > 1 && i > -1) {
      nav.appendChild(button("← Previous", function () {
        go(-1);
      }));
      var c = document.createElement("span");
      c.className = "pc-count";
      c.textContent = i + 1 + " of " + list.length;
      nav.appendChild(c);
      nav.appendChild(button("Next →", function () {
        go(1);
      }));
    }
    nav.appendChild(button("Close", closeCard, "pc-btn pc-close"));
    card.appendChild(nav);
    card.hidden = false;
    books.forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-slug") === slug);
    });
    history.replaceState(null, "", "#" + slug);
    if (scroll) {
      card.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      card.focus({ preventScroll: true });
    }
    return true;
  }
  function go(step) {
    var list = shown();
    var i = list.findIndex(function (b) {
      return b.getAttribute("data-slug") === current;
    });
    var next = list[(i + step + list.length) % list.length];
    if (next) openCard(next.getAttribute("data-slug"), card.getBoundingClientRect().top < 0);
  }
  shelf.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".bk") : null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (openCard(a.getAttribute("data-slug"), true)) e.preventDefault();
  });
  card.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeCard();
  });
  // A link such as /resources/archive/#ajahn-lee-collection opens that card.
  var start = decodeURIComponent(location.hash.slice(1));
  if (start && tpl(start)) {
    var bk = shelf.querySelector('.bk[data-slug="' + start + '"]');
    if (bk && bk.hidden) {
      var all = ctl.querySelector('.chip[data-folder="all"]');
      if (all) all.click();
    }
    openCard(start, true);
  }
})();
