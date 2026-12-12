// Share button (src/_includes/share.njk). Opens the device's own share sheet where there is one,
// otherwise a small menu. Without this script the menu still works as plain links.
// No outside scripts; nothing is counted or sent anywhere until the visitor picks a link.
(function () {
  var E = encodeURIComponent;
  var phone = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  var SITES = [
    ["Email", function (u, t) { return "mailto:?subject=" + E(t) + "&body=" + E(u); }],
    ["WhatsApp", function (u, t) { return "https://wa.me/?text=" + E(t + " " + u); }],
    ["Telegram", function (u, t) { return "https://t.me/share/url?url=" + E(u) + "&text=" + E(t); }],
    ["Facebook", function (u) { return "https://www.facebook.com/sharer/sharer.php?u=" + E(u); }],
    ["X", function (u, t) { return "https://x.com/intent/tweet?url=" + E(u) + "&text=" + E(t); }],
    // Messenger has no web share address without an app id; this opens the phone app.
    phone && ["Messenger", function (u) { return "fb-messenger://share/?link=" + E(u); }],
    ["Line", function (u) { return "https://social-plugins.line.me/lineit/share?url=" + E(u); }],
    ["Bluesky", function (u, t) { return "https://bsky.app/intent/compose?text=" + E(t + " " + u); }]
  ];
  function copy(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { old(text); done(); });
    } else { old(text); done(); }
  }
  function old(text) {
    var t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }
  function item(menu, label, href, fn) {
    var li = document.createElement("li");
    var el = document.createElement(href ? "a" : "button");
    el.textContent = label;
    if (href) {
      el.href = href;
      if (/^https:/.test(href)) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
    } else {
      el.type = "button";
      el.addEventListener("click", fn);
    }
    li.appendChild(el);
    menu.appendChild(li);
    return el;
  }
  function setUp(d) {
    var given = d.getAttribute("data-url");
    var url = d.hasAttribute("data-own") ? new URL(given, location.href).href : location.origin + location.pathname;
    var title = d.getAttribute("data-title") || document.title;
    var sum = d.querySelector("summary");
    var menu = d.querySelector(".share-menu");
    menu.innerHTML = "";
    var c = item(menu, "Copy link", null, function () {
      copy(url, function () {
        c.textContent = "Link copied";
        setTimeout(function () { c.textContent = "Copy link"; }, 2000);
      });
    });
    SITES.forEach(function (s) { if (s) item(menu, s[0], s[1](url, title)); });
    if (!d.hasAttribute("data-noprint")) item(menu, "Print", null, function () { d.open = false; window.print(); });
    sum.addEventListener("click", function (e) {
      if (!navigator.share) return;
      e.preventDefault();
      navigator.share({ title: title, url: url }).catch(function () {});
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && d.open) { e.stopPropagation(); d.open = false; sum.focus(); }
    });
    d.addEventListener("toggle", function () {
      if (d.open) menu.querySelector("a,button").focus({ preventScroll: true });
    });
  }
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.share[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
  });
  document.querySelectorAll("details.share").forEach(setUp);
  // For the archive: a share button for another address (a book's own page).
  window.nibShare = function (url, title) {
    var first = document.querySelector("details.share");
    if (!first) return null;
    var d = first.cloneNode(true);
    d.classList.remove("share-top");
    d.open = false;
    d.setAttribute("data-url", url);
    d.setAttribute("data-title", title);
    d.setAttribute("data-own", "");
    d.setAttribute("data-noprint", "");
    d.querySelector("summary").setAttribute("aria-label", "Share this book");
    setUp(d);
    return d;
  };
})();
