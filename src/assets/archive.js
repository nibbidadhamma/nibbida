// Search box and folder buttons for the archive shelf.
// Without this script the page shows every book and the controls stay hidden.
(function () {
  var ctl = document.querySelector(".ctl");
  var shelf = document.getElementById("shelf");
  if (!ctl || !shelf) return;
  ctl.hidden = false;
  var books = [].slice.call(shelf.querySelectorAll(".bk"));
  var input = ctl.querySelector("input");
  var chips = [].slice.call(ctl.querySelectorAll(".chip:not(.tchip)"));
  var tchips = [].slice.call(ctl.querySelectorAll(".tchip"));
  var topic = "";
  var count = ctl.querySelector(".count");
  var none = document.querySelector(".none");
  var pressed = ctl.querySelector('.chip[aria-pressed="true"]');
  var folder = pressed ? pressed.getAttribute("data-folder") : "all";
  var authorSel = ctl.querySelector(".auth select");
  // Same folding as the "plain" filter in .eleventy.js.
  function norm(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/ny/g, "n")
      .replace(/\b(ajaan|ajarn|achaan|acharn)\b/g, "ajahn")
      .replace(/\bacharya\b/g, "acariya");
  }
  function apply() {
    var words = norm(input.value).split(/\s+/).filter(Boolean);
    var who = authorSel ? authorSel.value : "";
    var shown = 0;
    books.forEach(function (b) {
      // A search or an author looks through all books, also when "Recommended" is selected.
      var inFolder =
        folder === "all" ||
        (folder === "recommended"
          ? words.length > 0 || who !== "" || topic !== "" || b.getAttribute("data-rec") === "1"
          : folder === "collections"
          ? b.getAttribute("data-coll") === "1"
          : b.getAttribute("data-folder") === folder);
      var ok =
        inFolder &&
        (topic === "" || b.getAttribute("data-topics").indexOf("|" + topic + "|") > -1) &&
        (who === "" || b.getAttribute("data-authors").indexOf("|" + who + "|") > -1) &&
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
  tchips.forEach(function (c) {
    c.addEventListener("click", function () {
      topic = c.getAttribute("data-topic");
      tchips.forEach(function (x) {
        x.setAttribute("aria-pressed", x === c ? "true" : "false");
      });
      apply();
      closeCard();
    });
  });
  if (authorSel)
    authorSel.addEventListener("change", function () {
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

  // The book card (as on the Meditation Map page): a click on a book opens its card as a drawer
  // under the row of that book, with Previous and Next through the books that are shown.
  // Without this script the links open the book pages.
  var card = document.getElementById("book-card");
  var home = card.parentNode;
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
  function bookOf(slug) {
    return shelf.querySelector('.bk[data-slug="' + slug + '"]');
  }
  function closeCard() {
    if (!current) return;
    var bk = bookOf(current);
    card.hidden = true;
    card.innerHTML = "";
    home.insertBefore(card, shelf);
    books.forEach(function (b) {
      b.classList.remove("on");
    });
    current = null;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (bk && !bk.hidden) bk.focus({ preventScroll: true });
  }
  function button(text, fn, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls || "pc-btn";
    b.textContent = text;
    b.addEventListener("click", fn);
    return b;
  }
  // Puts the card after the last shown book of the row of the given book, as a full-width row.
  function place(bk) {
    home.insertBefore(card, shelf);
    var top = bk.offsetTop;
    var row = shown().filter(function (b) {
      return b.offsetTop === top;
    });
    var last = row[row.length - 1] || bk;
    shelf.insertBefore(card, last.nextSibling);
  }
  function reveal(bk) {
    var r = card.getBoundingClientRect();
    if (r.top < 0 || r.top > window.innerHeight * 0.75) {
      bk.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    }
  }
  function openCard(slug, scroll) {
    var t = tpl(slug);
    var bk = bookOf(slug);
    if (!t || !bk) return false;
    current = slug;
    card.innerHTML = "";
    card.appendChild(t.content.cloneNode(true));
    var list = shown();
    var i = list.indexOf(bk);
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
    // Share points to the book's own page, which works without JavaScript and can have its own preview.
    var sh = window.nibShare ? window.nibShare(bk.href, bk.getAttribute("data-title") + " — Dhamma-Dāna Archive") : null;
    if (sh) {
      nav.appendChild(sh);
    } else {
      var copy = button("Copy link", function () {
        var url = location.origin + location.pathname + "#" + slug;
        var done = function () {
          copy.textContent = "Link copied";
          setTimeout(function () {
            copy.textContent = "Copy link";
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () {
            fallback(url);
            done();
          });
        } else {
          fallback(url);
          done();
        }
      }, "pc-btn pc-copy");
      nav.appendChild(copy);
    }
    nav.appendChild(button("Close", closeCard, "pc-btn pc-close"));
    card.appendChild(nav);
    card.hidden = false;
    books.forEach(function (b) {
      b.classList.toggle("on", b === bk);
    });
    place(bk);
    history.replaceState(null, "", "#" + slug);
    if (scroll) {
      reveal(bk);
      card.focus({ preventScroll: true });
    }
    return true;
  }
  var resizing;
  window.addEventListener("resize", function () {
    clearTimeout(resizing);
    resizing = setTimeout(function () {
      if (current) place(bookOf(current));
    }, 150);
  });
  function fallback(text) {
    var t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(t);
  }
  function go(step) {
    var list = shown();
    var i = list.findIndex(function (b) {
      return b.getAttribute("data-slug") === current;
    });
    var next = list[(i + step + list.length) % list.length];
    if (next) openCard(next.getAttribute("data-slug"), true);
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
    var bk = bookOf(start);
    if (bk && bk.hidden) {
      var all = ctl.querySelector('.chip[data-folder="all"]');
      if (all) all.click();
    }
    openCard(start, true);
  }
})();
