const fs = require("fs");
const yaml = require("js-yaml");
const MarkdownIt = require("markdown-it");

// Turns "Some Title: A.K. Warder" into "some-title-a-k-warder" for page anchors.
const slug = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

module.exports = function (eleventyConfig) {
  // Data files in YAML (menu, footer) are easier to edit than JSON.
  eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));

  eleventyConfig.addPassthroughCopy("src/assets");
  // Browsers ask for /favicon.ico by default.
  eleventyConfig.addPassthroughCopy({ "src/assets/icons/favicon.ico": "favicon.ico" });
  // Books hosted on this site are kept in src/archive/files and published at /archive/files/.
  eleventyConfig.addPassthroughCopy("src/archive/files");

  // "/assets/site.css" -> "/assets/site.css?v=1a2b3c4d": the number changes when the file changes,
  // so browsers fetch a style or script again after an update instead of using an old copy.
  const crypto = require("crypto");
  eleventyConfig.addFilter("v", (p) => {
    const f = "src" + p;
    if (!fs.existsSync(f)) return p;
    return p + "?v=" + crypto.createHash("md5").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
  });

  // Inline Markdown (for example *italic*) inside data files.
  const inlineMd = new MarkdownIt({ html: false });
  eleventyConfig.addFilter("mdInline", (s) => inlineMd.renderInline(String(s)));

  // "https://www.dhammawiki.com/path" -> "dhammawiki.com"
  eleventyConfig.addFilter("host", (u) => String(u).replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0]);


  // An ornament from src/assets/ornaments as inline SVG, drawn in the current text color.
  // Inline SVG works in every browser, unlike CSS masks. Usage: {{ "C4-B" | ornament("orn-c4b") | safe }}
  eleventyConfig.addFilter("ornament", (name, cls) => {
    const svg = fs.readFileSync(`src/assets/ornaments/${name}.svg`, "utf8");
    const viewBox = (svg.match(/viewBox="([^"]+)"/) || [])[1];
    const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>[\s\S]*$/, "").replace(/<title>[\s\S]*?<\/title>/, "");
    return `<svg class="orn ${cls || ""}" viewBox="${viewBox}" fill="currentColor" aria-hidden="true" focusable="false">${inner}</svg>`;
  });

  // --- Dhamma-Dāna Archive -------------------------------------------------
  const folders = yaml.load(fs.readFileSync("src/_data/archive.yaml", "utf8")).folders;

  // Folder name and cover color from a card's "folder" word.
  eleventyConfig.addFilter("folderInfo", (key, list) =>
    (list || folders).find((f) => f.slug === key) || { title: key, tone: "#b7a685" }
  );

  // Cover title size in em, smaller for longer titles.
  eleventyConfig.addFilter("coverSize", (t) => {
    const n = String(t).length;
    return n <= 22 ? 2.4 : n <= 40 ? 2.1 : n <= 64 ? 1.8 : 1.5;
  });

  // Lower case without accents, for the search box ("dhammadana" finds "Dhammadāna").
  // Also folds common spellings of Pali names, so "nyanavira" finds "Ñāṇavīra" and "ajaan" finds "Ajahn".
  // The same folding is in src/assets/archive.js (norm); keep the two alike.
  const plain = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/ny/g, "n")
      .replace(/\b(ajaan|ajarn|achaan|acharn)\b/g, "ajahn")
      .replace(/\bacharya\b/g, "acariya");
  eleventyConfig.addFilter("plain", plain);

  // Everyone named as author of a book or of a book inside a collection, for the author filter.
  eleventyConfig.addFilter("authorList", (books) => {
    const seen = new Map();
    const add = (a) => {
      if (!a) return;
      const k = plain(a);
      if (!seen.has(k)) seen.set(k, { name: a, key: k });
    };
    (books || []).forEach((b) => {
      add(b.data.author);
      (b.data.items || []).forEach((i) => add(i.author));
    });
    return [...seen.values()].sort((x, y) => x.key.localeCompare(y.key));
  });
  // The topics that at least one book has, in the order of src/_data/archive.yaml.
  eleventyConfig.addFilter("usedTopics", (books, topics) => {
    const has = new Set();
    (books || []).forEach((b) => (b.data.topics || []).forEach((t) => has.add(t)));
    return (topics || []).filter((t) => has.has(t.slug));
  });
  eleventyConfig.addFilter("authorKeys", (d) =>
    "|" + [d.author].concat((d.items || []).map((i) => i.author)).filter(Boolean).map(plain).join("|") + "|"
  );

  // The titles and authors of the books inside a collection, so the search box finds them.
  eleventyConfig.addFilter("itemText", (items) => (items || []).map((i) => [i.title, i.author, i.about].filter(Boolean).join(" ")).join(" "));

  // All book cards, sorted by title. Prints a warning for cards with missing or unknown fields.
  eleventyConfig.addCollection("books", (api) => {
    const books = api.getFilteredByTag("book");
    const known = folders.map((f) => f.slug);
    let samples = 0;
    books.forEach((b) => {
      const d = b.data;
      const hasFormats = (x) => (x.formats || []).length || (x.files || []).length;
      const missing = (d.collection ? ["title", "author", "folder", "items"] : ["title", "author", "folder"]).filter((k) => !d[k] || (k === "items" && !d.items.length));
      if (!d.collection && !hasFormats(d) && !d.pending && !d.unavailable) missing.push("formats or files");
      if (missing.length) console.warn(`[archive] WARNING ${b.inputPath}: missing ${missing.join(", ")}`);
      if (d.folder && !known.includes(d.folder)) console.warn(`[archive] WARNING ${b.inputPath}: unknown folder "${d.folder}" (use one of: ${known.join(", ")})`);
      (d.formats || []).forEach((f) => {
        if (!f.name || !f.url) console.warn(`[archive] WARNING ${b.inputPath}: a format needs both name and url`);
        if (/drive\.google\.com/.test(f.url || "")) console.warn(`[archive] WARNING ${b.inputPath}: a Google Drive link (the archive no longer uses Drive)`);
      });
      (d.items || []).forEach((it) => {
        if (!it.title || (!hasFormats(it) && !it.unavailable) || (it.formats || []).some((f) => !f.name || !f.url)) console.warn(`[archive] WARNING ${b.inputPath}: every book in a collection needs a title and formats (name and url) or files (name and file)`);
        if ((it.formats || []).some((f) => /drive\.google\.com/.test(f.url || ""))) console.warn(`[archive] WARNING ${b.inputPath}: a Google Drive link (the archive no longer uses Drive)`);
      });
      if (d.hosted && !d.permission) console.warn(`[archive] WARNING ${b.inputPath}: hosted book without a permission note`);
      if (d.sample) samples++;
    });
    if (samples) console.warn(`[archive] NOTE: ${samples} sample entries are still present. Delete the files marked "sample: true" before publishing.`);
    return books.sort((a, b) => String(a.data.title).localeCompare(String(b.data.title), "en", { sensitivity: "base" }));
  });

  // The buttons of a book or of a book inside a collection: its links ("formats"), and its files
  // hosted on this site ("files"), but only the files that are already in src/archive/files.
  const hostedFile = (f) => f && f.file && fs.existsSync("src/archive/files/" + f.file);
  // The format buttons of a book: its own hosted files first, then links. Each button knows its
  // format (for the icon), whether it is a file or a page, and the site it goes to.
  const host = (u) => {
    try {
      return new URL(u).hostname.replace(/^(www|download)\./, "");
    } catch (e) {
      return "";
    }
  };
  const isFile = (u) => /\.(epub|pdf|mobi|azw3|zip)(\?|#|$)/i.test(u || "");
  eleventyConfig.addFilter("bookButtons", (d) => {
    const links = (d.formats || []).map((f) => {
      const file = isFile(f.url);
      const name = String(f.name);
      const online = /^online$/i.test(name);
      const offers = (f.offers || []).filter((o) => !/^online$/i.test(o));
      const reads = (f.offers || []).some((o) => /^online$/i.test(o));
      return {
        name,
        kind: file ? name.toLowerCase() : online ? "online" : "page",
        title: online ? "Read online" : file ? name : "All formats",
        sub: offers.length ? (reads ? "Read online, " : "") + offers.join(", ") + " on " + host(f.url) : (file ? "Download from " : online ? "at " : "on ") + host(f.url),
        label: f.label || (file ? "Download " + name : "Open " + name),
        url: f.url,
        local: false,
      };
    });
    const files = (d.files || []).filter(hostedFile).map((f) => ({
      name: f.name,
      kind: String(f.name).toLowerCase(),
      title: f.name,
      sub: "Download",
      label: f.label || "Download " + f.name,
      url: "/archive/files/" + f.file,
      local: true,
    }));
    // A file hosted here replaces an outside download of the same format; pages and other formats stay.
    const have = new Set(files.map((f) => String(f.name).toUpperCase()));
    return files.concat(links.filter((l) => !(isFile(l.url) && have.has(String(l.name).toUpperCase()))));
  });
  // Format names for the shelf line under a cover ("EPUB · PDF"); files that are not here yet still count.
  // A link to a publisher's page lists, under offers, the formats that page has; those are named instead of the link.
  const FORMAT_ORDER = ["Online", "EPUB", "PDF", "AZW3", "KEPUB", "MOBI", "HTML", "Print ZIP", "Audiobook"];
  // Paragraphs of a longer text, split on blank lines.
  // One paragraph of a summary: escaped, with *title* set in italics.
  eleventyConfig.addFilter("para", (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*([^*]+)\*/g, "<em>$1</em>"));
  eleventyConfig.addFilter("split", (s, sep) => String(s || "").split(sep).map((x) => x.trim()).filter(Boolean));
  eleventyConfig.addFilter("formatNames", (d) => {
    const names = (d.files || []).map((f) => f.name).concat((d.formats || []).flatMap((f) => f.offers || [f.name]));
    const rank = (n) => (FORMAT_ORDER.indexOf(n) + 1 || 99);
    return [...new Set(names)].sort((a, b) => rank(a) - rank(b)).join(" · ");
  });
  // True when a book (or a book in a collection) has a file listed that is not in src/archive/files yet.
  eleventyConfig.addFilter("fileSoon", (d) => (d.files || []).some((f) => !hostedFile(f)) && !(d.files || []).some(hostedFile));

  // The book (from collections.books) whose page this is.
  eleventyConfig.addFilter("byUrl", (list, url) => (list || []).find((b) => b.url === url));

  // A cover picture is used only if its file exists; otherwise the generated cover is shown.
  eleventyConfig.addFilter("coverFile", (p) => (p && fs.existsSync("src" + p) ? p : ""));

  // --- Share previews (Open Graph) ------------------------------------------
  // Each page's preview picture is src/assets/previews/<name>.jpg, made by tools/make-previews.js.
  const previewName = (url) => (String(url).replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home");
  eleventyConfig.addFilter("previewImage", (url) => {
    const p = `/assets/previews/${previewName(url)}.jpg`;
    return fs.existsSync("src" + p) ? p : "/assets/previews/home.jpg";
  });
  // The preview text of a book: the first sentence of its summary (at most about 200 characters),
  // otherwise its own words (about).
  eleventyConfig.addFilter("previewText", (d) => {
    const clean = (t) => String(t || "").replace(/\*([^*]+)\*/g, "$1").replace(/\s+/g, " ").trim();
    let t = clean(d.summary);
    if (t) {
      const m = t.match(/^.{40,}?[.!?](?=\s|$)/);
      t = m ? m[0] : t;
    } else t = clean(d.about);
    if (t.length > 200) t = t.slice(0, 200).replace(/\s+\S*$/, "") + "…";
    return t;
  });

  // Only the folders that hold at least one book (the archive shows no empty folder buttons).
  eleventyConfig.addFilter("usedFolders", (list, books) => list.filter((f) => books.some((b) => b.data.folder === f.slug)));

  // Places of the Meditation Map: one file per place in src/map/places/. Highlights first, then by name.
  eleventyConfig.addCollection("places", (api) =>
    api.getFilteredByTag("place").sort((a, b) =>
      (b.data.highlight ? 1 : 0) - (a.data.highlight ? 1 : 0) ||
      String(a.data.name).localeCompare(String(b.data.name), "en", { sensitivity: "base" })
    )
  );
  // The continents that have a place, in a fixed order.
  eleventyConfig.addFilter("placeContinents", (places) => {
    const order = ["Asia", "Europe", "North America", "South America", "Africa", "Oceania"];
    const have = new Set(places.map((p) => p.data.continent).filter(Boolean));
    return order.filter((c) => have.has(c)).concat([...have].filter((c) => !order.includes(c)));
  });
  // The text of a place (the part under the front matter).
  eleventyConfig.addFilter("placeText", (p) => String(p.rawInput || "").replace(/^---[\s\S]*?---/, "").trim());
  // The data the map page script needs, as JSON.
  eleventyConfig.addFilter("placesData", (places) =>
    JSON.stringify(places.map((p) => ({
      slug: p.fileSlug, name: p.data.name, continent: p.data.continent, line: p.data.line || "", traditions: p.data.traditions || [],
      lat: p.data.lat ?? null, lng: p.data.lng ?? null, google: p.data.google || "", website: p.data.website || "",
      highlight: !!p.data.highlight, text: String(p.rawInput || "").replace(/^---[\s\S]*?---/, "").trim()
    })))
  );

  eleventyConfig.amendLibrary("md", (md) => {
    md.core.ruler.push("nibbida_rules", (state) => {
      const t = state.tokens;
      for (let i = 0; i < t.length; i++) {
        // Give each "##" heading an id so the "On this page" list can link to it.
        if (t[i].type === "heading_open" && t[i].tag === "h2") {
          t[i].attrSet("id", slug(t[i + 1].content));
        }
        // A paragraph that follows a "###" (or, on the Resources page, "##") heading and starts with a link is a row of buttons.
        if (
          t[i].type === "paragraph_open" &&
          i >= 3 &&
          t[i - 1].type === "heading_close" &&
          t[i - 3].type === "heading_open" &&
          (t[i - 3].tag === "h3" || t[i - 3].tag === "h2") &&
          t[i + 1].children &&
          t[i + 1].children[0] &&
          t[i + 1].children[0].type === "link_open"
        ) {
          t[i].attrJoin("class", "buttons");
          t[i + 1].children.forEach((c) => {
            if (c.type === "link_open") c.attrJoin("class", "btn");
          });
        }
      }
    });
  });

  // Inserts an "On this page" list before the first "##" heading of a page.
  eleventyConfig.addFilter("withToc", (html, label) => {
    const items = [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)];
    if (items.length < 2) return html;
    const list = items.map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join("");
    const box = `<nav class="toc" aria-label="${label}"><h2 class="toc-title">${label}</h2><ul>${list}</ul></nav>`;
    return html.replace(/<h2 id=/, box + "<h2 id=");
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    // For a test address such as /nibbida/, build with PATH_PREFIX=/nibbida/
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
