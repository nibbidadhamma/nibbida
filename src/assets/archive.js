// Search for the archive shelf. Without this script the page shows every book and the search stays hidden.
// The shelf is one tree: Start here, then the shelves and their groups. A search hides the books
// that don't match, the groups and shelves left empty, and Start here (its books are also on the shelves).
(function () {
  var ctl = document.querySelector(".ctl");
  var shelf = document.getElementById("shelf");
  if (!ctl || !shelf) return;
  ctl.hidden = false;
  var books = [].slice.call(shelf.querySelectorAll(".bk"));
  var groups = [].slice.call(shelf.querySelectorAll(".grp"));
  var secs = [].slice.call(shelf.querySelectorAll(".sec"));
  var start = shelf.querySelector(".sec-start");
  var input = ctl.querySelector("input");
  var count = ctl.querySelector(".count");
  var none = document.querySelector(".none");
  var unique = {};
  books.forEach(function (b) {
    unique[b.getAttribute("data-slug")] = 1;
  });
  var total = Object.keys(unique).length;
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
    var found = {};
    books.forEach(function (b) {
      var inStart = start && start.contains(b);
      var ok = words.length
        ? !inStart && words.every(function (w) {
            return b.getAttribute("data-search").indexOf(w) > -1;
          })
        : true;
      b.hidden = !ok;
      if (ok) found[b.getAttribute("data-slug")] = 1;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector(".bk:not([hidden])");
    });
    secs.forEach(function (s) {
      s.hidden = !s.querySelector(".bk:not([hidden])");
    });
    var n = Object.keys(found).length;
    count.textContent = words.length ? n + " of " + total + " books" : total + " books";
    none.hidden = n !== 0;
  }
  input.addEventListener("input", function () {
    apply();
    closeCard();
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
  // The books shown in the same group as the given book: Previous and Next move through these.
  function shown(bk) {
    var grid = bk ? bk.parentNode : shelf;
    return [].slice.call(grid.querySelectorAll(".bk")).filter(function (b) {
      return !b.hidden;
    });
  }
  // The book with this slug: the one that is open (or was clicked), else the first shown one on the shelves, not in Start here.
  var opened = null;
  function bookOf(slug) {
    if (opened && opened.getAttribute("data-slug") === slug) return opened;
    var list = [].slice.call(shelf.querySelectorAll('.bk[data-slug="' + slug + '"]'));
    return list.filter(function (b) {
      return !b.hidden && !(start && start.contains(b));
    })[0] || list[0];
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
    opened = null;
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
    var row = shown(bk).filter(function (b) {
      return b.offsetTop === top;
    });
    var last = row[row.length - 1] || bk;
    bk.parentNode.insertBefore(card, last.nextSibling);
  }
  function reveal(bk) {
    var r = card.getBoundingClientRect();
    if (r.top < 0 || r.top > window.innerHeight * 0.75) {
      bk.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    }
  }
  function openCard(slug, scroll, el) {
    var t = tpl(slug);
    var bk = el || bookOf(slug);
    if (!t || !bk) return false;
    current = slug;
    opened = bk;
    card.innerHTML = "";
    card.appendChild(t.content.cloneNode(true));
    var list = shown(bk);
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
    var list = shown(opened);
    var i = list.indexOf(opened);
    var next = list[(i + step + list.length) % list.length];
    if (next) openCard(next.getAttribute("data-slug"), true, next);
  }
  shelf.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".bk") : null;
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (openCard(a.getAttribute("data-slug"), true, a)) e.preventDefault();
  });
  card.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeCard();
  });
  // A link such as /resources/archive/#ajahn-lee-collection opens that card.
  var first = decodeURIComponent(location.hash.slice(1));
  if (first && tpl(first)) {
    openCard(first, true);
  }
})();
