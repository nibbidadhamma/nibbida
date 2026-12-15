// Search box and shelf buttons for the archive. Without this script the page shows every book, by title,
// and the controls stay hidden.
// "All" shows every book by title. One shelf shows its books by group (for example Teachers: Thai Forest
// Tradition, Burmese Traditions …), with the group names as headings.
(function () {
  var ctl = document.querySelector(".ctl");
  var shelf = document.getElementById("shelf");
  if (!ctl || !shelf) return;
  ctl.hidden = false;
  var books = [].slice.call(shelf.querySelectorAll(".bk"));
  var heads = [].slice.call(shelf.querySelectorAll(".sh-head"));
  var byTitle = books.slice();
  var input = ctl.querySelector("input");
  var chips = [].slice.call(ctl.querySelectorAll(".chip"));
  var count = ctl.querySelector(".count");
  var none = document.querySelector(".none");
  var pick = "all";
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
  // Puts the books (and, for one shelf, the group headings) in order.
  function arrange() {
    var list = byTitle.slice();
    if (pick !== "all" && pick !== "rec") {
      list.sort(function (x, y) {
        return x.getAttribute("data-order") - y.getAttribute("data-order") || byTitle.indexOf(x) - byTitle.indexOf(y);
      });
    }
    var last = null;
    list.forEach(function (b) {
      var o = b.getAttribute("data-order");
      if (pick !== "all" && pick !== "rec" && o !== last) {
        var h = heads.filter(function (x) {
          return x.getAttribute("data-order") === o;
        })[0];
        if (h) shelf.appendChild(h);
        last = o;
      }
      shelf.appendChild(b);
    });
  }
  function apply() {
    var words = norm(input.value).split(/\s+/).filter(Boolean);
    var shown = 0;
    books.forEach(function (b) {
      // A search looks through all books, whatever button is chosen.
      var inPick =
        words.length > 0 ||
        pick === "all" ||
        (pick === "rec" ? b.getAttribute("data-rec") === "1" : b.getAttribute("data-shelf") === pick);
      var ok =
        inPick &&
        words.every(function (w) {
          return b.getAttribute("data-search").indexOf(w) > -1;
        });
      b.hidden = !ok;
      if (ok) shown++;
    });
    heads.forEach(function (h) {
      var o = h.getAttribute("data-order");
      h.hidden =
        pick === "all" ||
        pick === "rec" ||
        !books.some(function (b) {
          return !b.hidden && b.getAttribute("data-order") === o;
        });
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
      pick = c.getAttribute("data-shelf");
      chips.forEach(function (x) {
        x.setAttribute("aria-pressed", x === c ? "true" : "false");
      });
      closeCard();
      arrange();
      apply();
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
  // The books shown, in their order on the page: Previous and Next move through these.
  function shown() {
    return [].slice.call(shelf.querySelectorAll(".bk")).filter(function (b) {
      return !b.hidden;
    });
  }
  var opened = null;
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
  function openCard(slug, scroll, el) {
    var t = tpl(slug);
    var bk = el || bookOf(slug);
    if (!t || !bk) return false;
    current = slug;
    opened = bk;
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
    var bk0 = bookOf(first);
    if (bk0 && bk0.hidden) {
      var all = ctl.querySelector('.chip[data-shelf="all"]');
      if (all) all.click();
    }
    openCard(first, true);
  }
})();
