# Editing the site

The website is built from plain text files in the `src` folder. Everything can be edited in GitHub's web or mobile editor (open the file, tap the pencil, change the text, commit).

## Where things are

| To change | Edit this file |
|---|---|
| The Pali Resource Guide | `src/resources/pali.md` |
| The home page text | `src/index.njk` (the text between the tags) |
| The menu and footer links | `src/_data/site.yaml` |
| Colors of the dark and light themes | `src/assets/theme.css` (the light values appear twice; change both) |
| Layout | `src/assets/*.css` (needs care) |

## The Pali Resource Guide

Each resource is written the same way:

```
### Title of the resource

[Download](https://example.org/file.pdf) [Online version](https://example.org/)

A description of the resource.
```

- `##` starts a section. Sections appear in the "On this page" box automatically.
- `###` starts a resource.
- The line of links directly under a `###` heading becomes buttons. The words in square brackets are the button text.
- To add a resource, copy an existing one, including the blank lines, and change the words.
- Keep the blank lines between parts. A missing blank line can merge two parts.

## Light and dark

The site follows the visitor's device setting. A Light / Dark button in the header (inside the Menu on phones) lets a visitor choose; the choice is remembered in that browser. Without JavaScript the device setting still applies and the button is hidden.

## The menu

In `src/_data/site.yaml`, each page has `ready: false` until it exists. Greyed items show "coming soon". Change it to `ready: true` when the page is built.

## The Dhamma-Dāna Archive

Each book is one small file in `src/archive/books/`. The file name becomes the book's web address, so use lowercase words with dashes, for example `ajahn-chah-a-still-forest-pool.md`. To add a book, copy an existing file, change the words, and save it under a new name.

```
---
title: A Sample Book Title
author: Sample Author
shelf: teachers/thai-forest
language: English
formats:
  - name: PDF
    url: https://publisher.example/book.pdf
  - name: EPUB
    url: https://publisher.example/book.epub
source: Sample Publisher
source_url: https://publisher.example/
terms: Free distribution, not for sale
---
```

- `shelf` is the book's one place on the archive page, written as shelf/group, for example `teachers/thai-forest` or `canon/verses`. The shelves, their groups and their colors are in `src/_data/archive.yaml`; the build warns about an unknown or missing shelf.
- Keep the two lines of three dashes (`---`) and the spaces at the start of the `formats` lines exactly as they are.
- The cover is drawn automatically from the title, author and shelf color.
- A book hosted on this site also has `hosted: true` and a `permission:` line (the publisher's name, the date, and a short reference; no email addresses). Its `url` lines then start with `/archive/files/` and the file itself goes in `src/archive/files/`.
- Cards with `sample: true` are fake examples. Delete them before publishing. The build prints a warning while any remain, and a warning for any card with missing fields or an unknown shelf.
- The search box, the shelf buttons and the book card need JavaScript. Without it, the page shows every book by title, and each book links to its own page.
- The page text above and below the shelf is in `src/resources/archive.md`.

### Changes made when the archive text was converted from the old page

- Left out: the sentence "Download or read directly by clicking in the window below!", the Google Drive links, and the sharing images and short link.
- The folder walkthrough ("A quick walkthrough of the archive") keeps the old wording, with these changes: the Drive links, the sentences about how each folder was sorted, and the Upload folder sentence were removed; ", sorted by its original author" was removed from the Swedish sentence; and a closing paragraph says the shelf is sorted by title. The folder buttons use the names from the old text (Dictionaries, Guides etc.; Swedish Dhamma Writings; German Dhamma Writings).
- Added back at Jayadhamma's request: the format and e-book notes. The paragraph about the PDF and EPUB formats came from the old "quick walkthrough" section; it now opens the new "New to e-books?" section, in front of the two paragraphs that were already under that heading.
- The upload-folder sentence was shortened to "You can send your favorites with an e-mail", and the e-mail address is now nibbidadhamma@gmail.com.

## Audio, Links and Donate

- **Audio:** `src/_data/audio.yaml`. One block per recording: title, kind, length, a short line (`tagline`), the description (`text`), the archive.org page (`page`) and the MP3 address (`file`). Copy a block to add a recording.
- **Links:** `src/_data/links.yaml`. Groups with one line per link: `{name, url, text}`.
- **Donate:** `src/_data/donate.yaml`. The "Ways to give" section appears when `methods` has entries. An example is in the file as a comment. Add bank or phone details only with the account owner's agreement; the site and its history are public.

### The merged links list (October 2026)

The Links page now combines Jayadhamma's older list with *Online Dhamma Resources* by Kusalacāra Bhikkhu (from the Early Buddhist Obsidian Vault), who is credited at the top of the page. Where both lists had the same site, the newer list's entry was kept:

- Removed from the older list: Dhamma Wiki, Dhamma Talks, Buddha Dharma Education Association (BuddhaNet), Sutta Central, Ancient Buddhist Texts, Buddhist Publication Society, Reading Faithfully and Pali Audio.
- Removed from the newer list: "Ancient-Buddhist-Texts.net" (same as "Ancient Buddhist Texts") and "NORBU (AI)" (same address as "NORBU Early Buddhist Texts").
- Kept although they share a site, because they are different pages: Pariyatti and Pariyatti podcasts; ReadingFaithfully and its Sutta Tools Lab; Buddha-Vacana and its French page; two NORBU pages; two Old Buddhist Objects pages.
- Changes to the newer list: addresses that contained template markers such as `{{suttacode}}` now point to the site's main address; "Open.tipitaka.lk" and the Simsapa entry became links; two typos were fixed ("Excelent", "scipts"); the entry for Bhikkhu Anālayo's meditation instructions got a name and the opening words "This is a page from" became "A page from"; the group and sub-group headings were rewritten as a name plus what you find there, in the style of "Translations (Pāli Nikāyas & related)" (for example "Early Buddhist texts (the canon, where to read it)"). Each group also has a short label (`short:` in `links.yaml`) for the jump list at the top.
- The old Swedish group (Buddhist groups in Sweden) is not on this page.

### Changes made when these three pages were converted from the old site

- Audio: the typo `("n tune")` became `("in tune")`. The old "Stream here or download here" links became a player, a Download button and an "On archive.org" button. The Solitude MP3 address was changed from a numbered archive.org server to the stable form.
- Links: "Meditation Map of the Dharma" became "...of the Dhamma", "Pali Resoure Guide" became "Pali Resource Guide", and the heading lines were rewritten for the new design ("Good places to read and listen", "Dhamma sites, publishers and podcasts."). The Swedish group of links was left out. "BuddhaDharma:" lost its colon.
- Donate: the headline is the proverb. The bank, Swish and Revolut details were left off the page at first (they were added on 20 November 2026; see "Donate page, 20 November 2026" below).

## Pictures

Pictures from the old site get the two-tone treatment and the frame automatically when they are placed with the `frame` helper (see `src/about.md` for an example). The two tones for each theme are `--duo-dark` and `--duo-light` in `src/assets/theme.css`. Pictures are stored in `src/assets/images/`.

## Before editing from a phone

A mistake in the top block of a file (between the `---` lines) can stop the site from building. Leave that block alone unless you are sure.

## Changes made when the Pali page was converted from the old site

The page text was copied unchanged, except for these points:

- The title "Pali  Resource Guide" had a double space; it is now "Pali Resource Guide".
- An invisible character (U+FEFF) after `Tipiṭaka"` in the Oberlies sentence was removed.
- An invisible trailing space after the heading "Further reading: Commercial books" was removed.
- Link lines such as "Download: https://..." are now buttons ("Download"). The addresses are no longer shown as text.
- The "reach out" link in the introduction now points to nibbidadhamma@gmail.com (the old page had a different address), as Jayadhamma instructed on 22 October 2026.
- Not changed, but noticed: "The guide begins  with" has a stray double space in the original.

## Publisher text (start page and inner pages)

- The start page, About, the Resources overview and the project cards were rewritten in a calmer, more formal publisher voice. Nibbidā is described as an independent Dhamma publisher; no book titles or authors are named as Nibbidā publications.
- "A passage to sit with" on the start page is a small carousel. The passages are in `src/_data/passages.yaml` (four Ayya Khema quotes so far). Each passage carries its own credit line. Add passages there; keep the wording unchanged. If the list is empty the section is hidden.
- The featured slot "The first Nibbidā editions" is a placeholder until real books are ready.
- Text changes in About: "It blew my mind" became "It changed how I saw my own mind"; the robes sentence and the closing wish were shortened; "The informative part" became "Background". A paragraph about Nibbidā as a publisher was added at the top.
- "Pali" is written without the diacritic in titles, by choice.

## Audit fixes

- Headings: the start page has one main heading; the Resources overview uses level-2 headings (page option `pageclass: entries`, `notoc: true`).
- "Pali" is written without the diacritic in the site's own headings and text. Names of other people's works ("Digital Pāli Reader", "Pāli Text Society") and the descriptions in the shared links list keep their original spelling.
- Apostrophes in the site's own text are curly. Quotations keep their original characters.
- Menu item "Books" opens the Dhamma-Dāna Archive. The footer has a "Contact" link (email).
- Donate page: one email invitation (the second sentence of the intro moved into "Ways to give").
- Fonts use `font-display: swap`. Smooth scrolling is off for visitors who ask for reduced motion. Stand-alone links on phones have a 44 px tap area.
- The signature on the About page is spelled "Haraldsson".

## Page weight

- The site went from 4.5 MB to 1.7 MB. The two fonts are now WOFF2 files (about 150 KB each instead of 520–590 KB), and the pictures are WebP, at most 900 px wide.
- The original pictures are kept in `design/original-images/` and the original TTF fonts in `design/original-fonts/`. To add a picture, save it as WebP (about 800 px wide, quality about 75) in `src/assets/images/`.

## Meditation Map page

- `/resources/map/` is built from `src/resources/map.njk` and the data file `src/_data/map.yaml`. The map itself is the saved Google Maps list (`map_url`). The page also lists the eleven "popular highlights" from the old page, other maps and lists, and guides from the archive.
- Text changes from the old page (grammar only): "it's now even more easy" → "it is now even easier", "The places gives" → "give", "who wants" → "who want", "try find" → "try to find", "contribute with" → "contribute", and the contact address is nibbidadhamma@gmail.com instead of the old one.
- The highlights have coordinates (lat/lng, taken from the Google Maps links) for a map on this site later. Na Uyana has none yet.
- To add a place, add a line under `highlights:`.

## Map on the Meditation Map page

- Continent buttons and a real map (Leaflet with OpenStreetMap tiles). The map loads only when the visitor presses "Show the map"; the list of places works without JavaScript.
- Every place in `src/_data/map.yaml` (under `highlights:`) needs a `continent`. A button appears for each continent that has a place. Places without `lat` and `lng` are listed but have no pin.
- To change the map style or provider, edit `tiles:` in the same file (`url`, optional `dark_url`, and `attribution`). OpenStreetMap's own server is meant for light use; for more traffic use a provider with a key and set its credit line.

## Archive entries (recommended shelf)

- Each book is one file in `src/archive/books/`. Fields: `title`, `author`, `shelf` (see above), `language` (the language of the edition offered here, for example “Pali and English”; shown only when it isn’t plain English, since the archive is an English bookshelf), `other_languages` (other language editions the publisher’s page offers: `list`, `at`, `url`; shown as “Other languages available”; also on a collection’s items, with `language` where an item differs), `recommended: true` (shown under "Recommended", and with a star on the shelf), `available` (the formats shown on the shelf), `formats` (the buttons: `name`, `label`, `url`), `about`, `source`, `source_url`, `terms`.
- A book whose file is not on this site yet has `pending: true` and no `formats`. The page says "The file will be added here soon." To host a file, put it in `src/archive/files/`, add a format with `url: /archive/files/NAME.pdf`, set `hosted: true` and a `permission:` note, and remove `pending`.
- The page shows every book by title ("All"). The buttons show the recommended books or one shelf, sorted by its groups with the group names as headings. A search looks through all books.
- The first 13 entries are the recommended titles (data in `import/dda-recommended.yaml`). Linked at the publisher: Numbered Discourses, Stillness Flowing, Breathing Like a Buddha, Wings to Awakening, the Jātaka, Sutta Nipāta, Buddhadhamma, Uncommon Wisdom. File to be added: The Life of the Buddha, The Anatomy of Awakening, The Concise Buddhist Monastic Code, Dhamma Everywhere, Dhamma Reflections. The covers are generated; real covers need the publishers' permission.
- The eight sample books were deleted.

## Meditation Map: one file per place

- Each place is a file in `src/map/places/` (70: the places of the old Google list "Meditation Map of The Dhamma"). Fields: `name` (in English), `continent`, `line` (where it is, starting with a place readers know, for example "Near London, England"), `traditions` (one or two, as a list, for sorting later: for example Mahāsi, Goenka, Sayagyi U Ba Khin, Pa-Auk, Ajahn Chah), `lat` and `lng` (leave out if unknown: the place is listed but has no pin), `google` (link), `website` (optional), `highlight: true` (shown first). The text under the `---` is the short overview shown on the card and on the small cards in the grid, for example "The biggest and most accessible monastery in the Ajahn Chah tradition. Dana-based."
- To add a place, copy a file, change the name and the fields, and commit. The map, the cards, the list, the dropdown and the continent buttons all follow the files. A link like `/resources/map/#amaravati-buddhist-monastery` opens that place.
- Most places have only the location line so far. The overview sentences are for Jayadhamma to add. The 70 places are the list Jayadhamma pasted from the old Google map. Coordinates were taken from his Google data where the place was in it (25 pins so far); other places are listed without a pin until their coordinates are checked. A place without a `continent` appears only under "All places" and in the menu group "Other places". Names were made English (for example Muttodaya Forest Monastery). 82 more candidate places from his reviews and saved places are kept in `import/map-candidates.csv` for later.
- On the page: a card shows one place at a time with Previous and Next (like the quotes on the start page). It follows the continent buttons, the "Jump to a place" menu and the pins; pins that are close together merge into numbered circles.

## Map: website buttons and English names

- Each place in `map.yaml` can have `website` (its own site). The card on the map and the list then show "Visit the website ↗" next to "Open in Google Maps ↗". Panditarama Lumbini has none yet (its address, panditarama-lumbini.info, could not be confirmed).
- Names on the map: OpenStreetMap's tiles write each country's names in its own language. For English only, use a tile style without labels (for example CARTO `light_nolabels` and `dark_nolabels`, free key from carto.com/basemaps/apikey), put the addresses and the key in `tiles:` in `map.yaml` and set `labels: false`. The page then writes English names of countries (`src/assets/countries-en.json`) and of the places itself.
- With light and dark tile addresses (`url` and `dark_url`), the map follows the Light/Dark button.

## Cover pictures

- A book can show its real cover: set `cover_image: /assets/covers/NAME.webp` and `cover_credit:` in its file. The picture is used only when the file exists in `src/assets/covers/`; otherwise the generated cover is shown. Covers are shown unchanged, as small thumbnails (about 420 px high, WebP), with the credit on the book's page.
- The 13 recommended books are already set up. Their thumbnails are a separate download (`dda-covers-thumbnails.zip`) and must be uploaded to `src/assets/covers/` by Jayadhamma (decision of 2026-10-23: all 13 as thumbnails, since they are free Dhamma publications). To remove one cover, delete its file.

- Google Maps is shown in one place only: the button on the place card (the card you get by clicking a pin or a name in the list). The card says that the button leaves nibbida.com. The old "Open the map in Google Maps" section and the share images were removed from the page; the list shows plain names.

## Archive collections

- A collection is a book file with `collection: true` and a list `items:` instead of `formats:`. On the shelf it shows a picture of book spines (colors follow the folder) and "Collection · N books". Its page lists every book in it, each with buttons. The search box also finds the books inside a collection.
- Each item has `title`, optional `author` and `about`, and `formats` (`name`, `url`, optional `label`). Items are shown in the order written: larger works first.
- Example: `src/archive/books/anandajoti-bhikkhu-canon-texts.md`. The build warns if a collection has no items or an item has no title or format.
- Items link to the publisher (`formats`) or to a file hosted on this site (`files`, see below). The archive no longer links to Google Drive; the build warns about any Drive link.

## Link check, 5 November 2026

- Checked every outbound link reachable from the built pages (166 links) with an automated fetch, then verified every failure by hand in a real browser, since several sites are known to block automated checks (see `LAUNCH-CHECKLIST.md`).
- Fixed: the Sāsanārakkha NotebookLM link on the Pali Resource Guide (`src/resources/pali.md`, "Sāsanārakkha: Notebook LM collections") pointed to `https://sasanarakkha.github.io/study-tools/notebook_lm.html`, which now 404s. The site (now titled "SBS DhammaVinaya Learning Tools") moved the page to `https://sasanarakkha.github.io/study-tools/7-notebook-lm/`, confirmed working and listing the same kind of NotebookLM notebooks (Early Suttas, Vinaya, Pātimokkha, and others). Updated the link.
- Flagged, not fixed: both Buddha-Vacana links on the Links page (`src/_data/links.yaml`, "La Parole du Bouddha" and "Buddha-Vacana") return 503 "Website unavailable" from OVHcloud, the host, not a transient error. No replacement address is known. Left in place since this may be a temporary hosting lapse rather than the site being gone for good; worth rechecking before the next link audit, and removing if still down.

## Link check, 20 November 2026

- Rechecked every outbound link (171, including the new Myanmar visa page), same method as 5 November: automated fetch, then every failure verified by hand in a real browser.
- Fixed: John Kelly's "Answer Key for Warder" on the Pali Resource Guide pointed to `audiobuddha.org/.../Answers.pdf`; that whole site is down (502, confirmed repeatedly, including its homepage). Replaced with the Access to Insight page for the same text (`https://accesstoinsight.org/lib/authors/kelly/warder-key/`), a long-established, stable source; changed the button from "Download PDF" to "Read online" since this source is HTML, not a PDF.
- Flagged, not fixed: the Warder "Introduction to Pali" PDF on the same page also points to `audiobuddha.org`, now down the same way. A copy exists at `wiswo.org/books/_resources/book-reference-pdfs/Warder-2001-Introduction-to-Pali.pdf` (confirmed a real ~30 MB PDF, matching filename and size for the right book) — but the page already carries its own caution about wiswo.org further down ("This link might be flagged as dangerous for some reason"), so this wasn't swapped in without asking. No Wayback Machine snapshot of the original file exists. Left as-is pending Jayadhamma's own judgment on the wiswo.org domain.
- Buddha-Vacana (flagged 5 November, still down): now returns 502 on the main domain and 404 "Site not installed" on the French page, rather than 503 — if anything, a stronger sign of a lasting lapse (sounds like the hosting account itself was dropped), not a transient outage. Still no replacement address found. Worth a decision now rather than another wait-and-see.
- www.suanmokkh.org: failed consistently (tunnel/connection failure, both through this tool's network path and a plain `curl`) across repeated attempts, unlike 5 November when it loaded fine in a browser after an automated check flagged it. Could not fully rule out that this is specific to this environment's network path rather than the site itself; worth a plain check from an ordinary browser.
- Everything else flagged by the automated pass (GitHub, Buddhist University, DhammaWheel, DhammaWiki, Buddhist Door, Freepik, Rawpixel, Oxford Bibliographies, and a few transient connection hiccups) was confirmed fine by hand — same bot-blocking pattern as 5 November, nothing new.

## Donate page, 20 November 2026

- The mother and the kappiya have agreed: `src/_data/donate.yaml` now has three methods (bank transfer, Revolut, Swish). Added `url` support to a method's `lines` entry (`src/donate.njk`) so the Revolut line renders as a clickable link instead of plain text; other lines are unchanged plain text.

## Myanmar Meditation Visa guide, 20 November 2026

- Built `src/resources/visa.md` from the old page (`nibbida.com/resources/visa`), text copied exactly except: "adress" → "address", "bath" → "baht" (currency), a doubled space, and "Meditation Map of the Dharma" → "...of the Dhamma" in the closing note, matching the same fix already made elsewhere (see the Links page notes above). The old page's "contact me" link went to a different, older email address; it now points to nibbidadhamma@gmail.com, as already done for the Pali guide and other pages.
- The "Look where the Embassy is on Google maps here" link went through a Tumblr redirect wrapper; replaced with the direct Google Maps link it pointed to (`https://goo.gl/maps/HyANxTgL6Zt`), confirmed still resolving.
- Images: the old page had three photos. Two downloaded and converted to WebP as `src/assets/images/visa-embassy.webp` and `src/assets/images/visa-photo-shop.webp`. The third (an "opening office hours" sign photo) could not be downloaded — its Google-hosted URL returns 403 to every method tried (plain fetch, browser fetch with referer). The page is built without it; the paragraph it illustrated is unchanged. Worth another attempt later, or asking Jayadhamma for his own copy of that photo.
- Marked `ready: true` in `src/_data/site.yaml` and `src/_data/projects.yaml`, and turned the Resources-overview entry (`src/resources/index.md`) into a working link. This was the last "coming soon" page.

## Meditation Map pins, 20 November 2026

- Of the 8 places without coordinates, only one could be confidently resolved: **Penang Bodhi Heart Sanctuary**, 5.436908, 100.297098 (from a place listing that names it specifically, cross-checked against its street address). Added to `src/map/places/penang-bodhi-heart-sanctuary.md`.
- The other 7 could not be resolved with confidence (no geocodable address, an address OSM/Nominatim couldn't resolve to a building, or — in one case — a published address that turned out to be in a different city than the place's name). Left without coordinates; see the chat record of 20 November 2026 for what was found on each, to hand to Jayadhamma for confirmation.

## Site review, 5 December 2026

- Pali Resource Guide: the second link under "Ajahn Brahmali: A Key to the Exercises" had no button text, so it showed as an empty button. It is now "Download PDF (SuttaCentral forum)". The address is unchanged.
- Straight apostrophes in the site's own text became curly, following the audit rule: the Myanmar visa guide (`src/resources/visa.md`), the note "This book is on the publisher’s website" on book pages (`src/_includes/book.njk`), three Meditation Map places, and the Ānandajoti collection notes. Quotation marks (single and double) were left as they were.
- Checked: every internal link and anchor in the built pages, and every page on phone (390 px and 320 px), tablet and desktop widths, in light and dark. No horizontal overflow and no script errors. Links into `/resources/map/#place` depend on JavaScript (`src/assets/map.js`), as intended.
- Outbound links were not rechecked this time: the checking environment could not reach outside sites. The last full check is the one of 20 November 2026.
- Follow-ups, decided by Jayadhamma on 5 December 2026 ("do what you can"):
  - "Pāli" became "Pali" in the site's own text: "canonical Pali style" (Pali guide, Ajahn Brahmali's Key) and "lists it in Pali and English" (three items of the Ānandajoti collection). "Tipiṭaka Pāli Reader" is the app's name and keeps the diacritic.
  - Warder, "Introduction to Pali": the dead audiobuddha.org PDF was replaced with the wiswo.org copy (`https://wiswo.org/books/_resources/book-reference-pdfs/Warder-2001-Introduction-to-Pali.pdf`), checked as the right file on 20 November.
  - Buddha-Vacana: both entries were removed from `src/_data/links.yaml` after a month offline. The old addresses were `https://www.buddha-vacana.org/` (Pali learning platform with word-by-word glossaries for selected suttas) and `http://www.buddha-vacana.org/fr/index.html` (La Parole du Bouddha, the French version). Add them back if the site returns.
  - Donate: the intro names the mother and the kappiya, so the old note that said it did not was removed. Under the ways to give, one line again invites visitors to write to meet in person or offer food.
  - Double quotation marks in the site's own text are now curly too (Audio descriptions, Pali guide book titles, visa guide, and the Swish note, which uses the Swedish form ”Jaya”). Quotations from other sources, such as the Dhammapada verse on the archive page, keep their original characters.


## Archive: book cards and hosted files (December 2026)

- On the archive page, a click on a book opens its card above the shelf, in the style of the place card on the Meditation Map page: cover, title, author, description, folder, language, formats, source, terms and buttons; a collection also lists its books. Previous and Next go through the books that are shown (they follow the search and the folder buttons). A link such as `/resources/archive/#ajahn-lee-collection` opens that card. Without JavaScript each book opens its own page, as before.
- The card and the book page are built from the same template (`src/_includes/bookinfo.njk`).
- A book hosted on this site lists its files instead of links:

```
files:
  - name: PDF
    file: beyond-i-making.pdf
```

  The file goes in `src/archive/files/`. The button appears only when the file is there; until then the card says "The file will be added here soon." The same works for a book inside a collection.
- `import/to-host.csv` lists the files to host with their Drive source and status (`host` = the book's own terms allow it; `check` = terms not yet cleared). `tools/fetch-drive-files.py` copies the files from Drive and reads the titles inside them. See `import/dda-site-report.md` for the full list, the books left out and the open questions.
- `check_title: true` marks a title taken from the Drive file name and not yet checked against the book. `terms_check: true` marks a file whose terms are not cleared. `csv_row` is the row in `dda-books.csv`.
- Archive page text: the sentence with the Google Drive link was removed, and "Choose a book to open its card with all its information and links." was added.
- Covers (December 2026): Jayadhamma wants each book's original cover, as for the recommended books. Every single book and every book inside a collection has `cover_image: /assets/covers/<name>.webp`; the picture is used only when the file exists, otherwise the generated cover stays. `tools/make-covers.py` takes the cover from the book file itself (the EPUB's cover image or the PDF's first page), resized to 420 px high, unchanged otherwise. `import/covers.csv` lists the covers; books without a cover are written to `import/covers-missing.csv`. Collections keep the spine picture on the shelf; their books show their small covers in the list.
- Design pass (December 2026):
  - The card now opens inside the shelf, as a full-width row right under the row of the chosen book, instead of above the shelf. The shelf line is drawn by each book (`.shelf .bk::after`), so the rows need no fixed height and the card is as tall as its content. Close or Escape puts the card away and returns to the book.
  - The shelf no longer says "file soon"; the card says it.
  - A collection's spine picture shows its name on the board (`shelf_label` in the book file, else the author). The chip "Collections" shows only the collections.
  - On phones the card's cover and title stand side by side; the books inside a collection are listed in a tighter form with small covers.
  - Archive page text: the shelf now comes right after the opening paragraph and "Below are the books…". The paragraph "The books are either from modern meditation teachers…" and the Pali English Glossary quote now follow the shelf. No wording changed.
- Titles (December 2026): the 50 titles taken from Drive file names were checked against the books themselves (`import/titles-from-files.csv`: the EPUB's own title and author, and the start of its title page). Each now follows the book's title page, with its diacritics; no `check_title` remains. Choices worth knowing: the Jātaka volumes all read "The Jātaka, Vol. I–VI" (volumes V and VI print "JATAKA" without the macron); "Towards the End of Forgiveness" follows the title page, while the e-book's catalog says "Ends"; the Therīgāthā translation is "Psalms of the Sisters" by Mrs. C.A.F. Rhys Davids, as on its title page.
- Deepening Insight and Excursions into the Thought-World of the Pāli Discourses (Bhikkhu Anālayo): their terms say "Link to Pariyatti only", so they are no longer listed for hosting. Their cards link to the free PDF on Pariyatti's own page (`https://pariyatti.org/products/6397` and `/4364`, checked 5 December 2026). In `import/to-host.csv` their status is `link`.
- Search, author filter and copy link (December 2026): the search box also looks through the books inside collections and their descriptions, and ignores diacritics and a few spellings of Pali names ("nyanavira" finds Ñāṇavīra, "ajaan" finds Ajahn). The folding is written twice, in `.eleventy.js` (`plain`) and `src/assets/archive.js` (`norm`); keep them alike. The Author list is built from the `author` of every book and every book inside a collection. Each open card has a "Copy link" button that copies the card's link (`/resources/archive/#slug`). There is no topic filter yet: the books have no topics to filter by.
- Topics (December 2026, approved by Jayadhamma): Meditation, Teacher biographies, Suttas and translations, Dhamma talks and essays, Vinaya, Chanting, Pali study (`topics` in `src/_data/archive.yaml`). A book lists its topics in its own file, e.g. `topics: [meditation, biographies]`; a collection carries the topics of its books. Topics were given only where the book's title, subtitle or description says so; six books have none yet (Geography of Early Buddhism, The Gracious Flow of Dharma, For the Benefit of Many, Towards the End of Forgiveness, The Song of a Dusty Old Rag, The Broken Gong). A topic chip shows only when some book has that topic, so "Pali study" is hidden for now.
- Descriptions (December 2026): 51 books that had no `about` now have one, quoted word for word from the book itself: the e-book's own description, its subtitle, its back cover, or the first sentence of its preface, foreword or introduction (each says which). The source texts are in `import/descriptions-from-files.csv`. Books whose own pages gave nothing usable keep no description.
- Format buttons (December 2026): every link and hosted file shows as a button with a small drawn icon (a page with the format on it for EPUB, PDF and others; an open book for reading online; an arrow for a page with all formats), the format in capitals and, under it, where it comes from ("Download from pariyatti.org", "at suttacentral.net"). The icons are inline SVG in `src/_includes/bookinfo.njk`; the button data comes from the `bookButtons` filter. On phones each button takes the full width.

## Cover line removed (5 December 2026)

The "Cover" line was taken off the cards and book pages (Jayadhamma: not useful for the reader). `cover_credit` stays in the book files as a record of where each cover came from.

## Collection name plates (5 December 2026)

The small uppercase name on each collection's board was too small to read (Jayadhamma). Each collection picture now has a plate at the top in the folder's color, with "COLLECTION" and the name in large serif type over up to three lines; a `shelf_label` with " · " puts the second part on its own italic line (e.g. Ānandajoti / Chanting). The spines are shorter to make room.

## Real formats and direct links (5 December 2026)

Cards no longer say only "Online" or "Downloads" where the publisher's page offers more (Jayadhamma). A link to a publisher's page is now named "All formats" and carries `offers:`, the formats that page has, checked on 5 December 2026; the shelf line, the Formats line and the button list them.

- dhammatalks.org (31 entries): direct EPUB and PDF buttons from import/direct-links.csv, plus "All formats" (read online, EPUB, PDF, AZW3, KEPUB; Wings and Beyond Desire & Passion also an audiobook). The file names carry a build date; old dated files stay online, so a link keeps working but may serve an older edition after a revision.
- Abhayagiri (Small Boat, Great Mountain; Stillness Flowing), Forest Dhamma (Uncommon Wisdom), buddhadhamma.github.io (Buddhadhamma), ancient-buddhist-texts.net (The Jātaka): direct EPUB and PDF plus "All formats".
- SuttaCentral: the download pages moved from /editions/… to /edition/…?lang=en. Cards link the edition page (EPUB, HTML, print ZIP; no PDF), not the files, because the files are renamed on every rebuild and the old links break.
- Sutta Nipāta (Mills): SuttaCentral has no Mills edition to download; the old link opened Sujato's Anthology of Discourses. The card now links Mills's translation online, starting at Snp 1.1.
- Not checked: Breathing Like a Buddha (Amaravati's page needs a browser); it still says "Download".

## Fuller descriptions (5 December 2026)

Books and collection items can carry a `summary:`, one or two paragraphs in our own words, drawn only from the book's own front matter (blurb, contents, preface, foreword, introduction) or the publisher's own description (Jayadhamma approved this, 5 December 2026). `summary_based_on:` records which parts were used. The summary is shown above the book's own words (`about`), which stay as the source line in smaller type. Write *title* for italics. No praise and no claims the book doesn't make; "Pali" in our own sentences, the book's spelling for its terms.

First batch: the 42 dhammatalks.org and SuttaCentral entries, from their pages on dhammatalks.org and suttacentral.net. The remaining entries are drafted from the book files on Jayadhamma's computer (import/descriptions-drafts.csv) and reviewed before they go in.

Also: on phones the format buttons' second line now wraps instead of being cut off.

Second batch (11 December 2026): 130 more summaries, drafted from the book files on Jayadhamma's computer (import/descriptions-drafts.csv, with based_on and notes per book). There's no summary for Breathing Like a Buddha, because the archive has no copy of it. The six Jatak Tales lost their "Pāli and English" line, because the files are in English only.

Breathing Like a Buddha (11 December 2026): it now links Abhayagiri's page, which Jayadhamma gave, with direct EPUB and PDF buttons instead of Amaravati's page. Its summary is drawn from the PDF's contents and opening note.

## Hosted book files (11 December 2026)

Jayadhamma confirmed the hosting list on 11 December 2026. The 51 files in groups 1 and 2 of import/hosting-list.csv (117.7 MB) are now in src/archive/files, copied unchanged from his archive. import/copy-map.csv records which file went where.

- Where a book had no Terms line, the notice from its own copyright page is given there.
- BPS books hosted by his decision, whose notice doesn't allow it, carry `hosting_note`, which explains why they are hosted.
- Ānandajoti Bhikkhu's books carry a note about his permission.
- A hosted file replaces an outside download link of the same format. Page links and other formats stay.
- Not hosted:
  - the 3 Mahasi PDFs (aimwell.org links instead);
  - Pa-Auk Daily Chants (who made it is unconfirmed);
  - the five books that need permission;
  - the Jatak Tales and Pure Inspiration, which have no notice.
- Ānandajoti's books also link to their own pages on ancient-buddhist-texts.net ("All formats"), so readers can choose PDF, MOBI or read online. These pages were checked on 11 December 2026. Blessing Chants is not on his site, so its card has no page link.

## 2026-12-11: no more "The file will be added here soon"

- 46 cards showed the line. Causes: a stale `pending: true` on hosted books (Anatomy of Awakening, Concise Buddhist Monastic Code, and three standalone pages), and old `files:` entries for files that are link-only and so never hosted.
- Link-only books now carry an "All formats" link to the official page (from import/official-sources.csv), with `offers:`.
- Books that cannot be offered carry `unavailable:`, shown in place of buttons: either the notice reserves rights (permission needed) or the file has no notice.
- The Book of the Discipline keeps its hosted EPUB; the MOBI entry was dropped (no copy).
- The Practice Which Leads to Nibbāna (public domain) was missed in the hosting copy; its PDF still has to be added to src/archive/files.
- Later the same day the user decided: Life of the Buddha and Dhamma Reflections fall under the host-all-BPS decision (BPS hosting_note), and Ānandajoti’s permission covers Pure Inspiration, which he compiled.

## Share button (12 December 2026)

Every page has a “Share” button at the top right, beside the title (moved there from the footer on 12 December 2026, at Jayadhamma’s choice, as icon and word without a frame). On phones and other devices with a share sheet it opens the device’s own sheet. Elsewhere it opens a menu: Copy link, Email, WhatsApp, Telegram, Facebook, X, Messenger (phones only; it opens the app), Line, Bluesky, Print.

- Files: `src/_includes/share.njk` (the menu as plain links), `src/assets/share.js` and `src/assets/share.css`. No outside scripts and no counting; nothing is sent anywhere until a visitor picks a link.
- Without JavaScript the menu still opens and its links work; Copy link and Print need JavaScript and are left out.
- In the archive, an open card has a Share button in place of “Copy link”. It shares the book’s own page (`/resources/archive/<book>/`), not the download and not the `#book` link on the archive page, because the book’s own page works without JavaScript and can have its own preview picture later. Print is left out there, because it would print the whole archive page.
- The links in the page carry the full address. Test builds (`NOINDEX=1`) use `https://nibbidadhamma.github.io`, other builds `https://nibbida.com`; `SITE_URL` overrides both (`src/_data/env.js`). With JavaScript the button always uses the address in the browser.

## Share previews (12 December 2026)

When a page is shared, apps show a picture, a title and a short description (Open Graph tags, in `src/_includes/base.njk`). Jayadhamma chose the designs on 12 December 2026.

- **Pages:** the name NIBBIDĀ, the small section line (“Resources”) and the page title on the light labyrinth card, with the labyrinth low on the right (version “4d”). A page title always stays on one line: it shrinks to fit, down to 40 px. The description under it is the page’s `description` line.
- **Book pages:** the cover (or the drawn cover, or a collection’s spines) beside the title and author. Book titles may wrap. Title: “Title — Author” (a collection: its title only). Description: the first sentence of the book’s summary, at most about 200 characters; otherwise its `about`.
- **Start page:** the emblem, NIBBIDĀ and the tagline.
- The pictures are `src/assets/previews/<page>.jpg` (1200 × 630), made by `tools/make-previews.js` from the built site with the template `tools/preview-card.html`. They are not made automatically: after changing a page title, a book, or a cover, run `npx eleventy && node tools/make-previews.js && npx eleventy` (needs Playwright). `node tools/make-previews.js about` remakes only one. A page without its own picture uses `home.jpg`.
- Full addresses come from `env.siteUrl`, as for the Share button: the test site uses nibbidadhamma.github.io/nibbida, other builds nibbida.com.

## Fresh styles after an update (12 December 2026)

Browsers keep a copy of the style and script files for a while (GitHub Pages allows 10 minutes), so right after a deploy a page could show new text with old styles. Jayadhamma saw this in Firefox: the Share button sat above the title and its menu opened upward, as in the earlier version. The site’s own CSS and JS links now end in `?v=` and a short code taken from the file (the `v` filter in `.eleventy.js`); the code changes whenever the file changes, so browsers load the new file at once. Use `{{ '/assets/x.css' | v | url }}` for any new style or script.

## Languages on the book cards (12 December 2026)

- Every card’s language was checked against the hosted file (title page and text) or the publisher’s page. Language names the edition offered here. Bilingual editions say so: “Pali and English” for the Amaravati Chanting Book, the Bhikkhu Manual, the Dhammayut Chanting Guide, Ānandajoti’s chanting books and four of his canon texts; his Bhikkhu Pātimokkha is Pali only.
- Where the publisher’s page offers the same book in other languages, the card lists them under “Other languages” with a link: Dhamma Everywhere and four other Tejaniya books, Essentials of Buddha-Dhamma (Pariyatti), Mindfulness: The Path to the Deathless and The Collected Teachings of Ajahn Chah (Amaravati), Mae Chee Kaew, Uncommon Wisdom and six Ajahn Mahā Boowa books (forestdhamma.org). Only languages the page itself names are listed; a site’s interface language menu (Abhayagiri, dhammatalks.org, Amaravati) is not counted as a translation.

## Language row removed from English cards (13 December 2026)

- The archive is an English bookshelf, so “Language: English” is no longer shown, on book cards or on a collection’s items. The Language row stays only where the edition is not plain English: “Pali and English”, Pali, the Patna Dhammapada, and Ānandajoti’s canon-texts collection.
- “Other languages” is now “Other languages available”. It shows only on books whose publisher’s page names other language editions (the 16 entries from 12 December); other books show nothing.

## One way to sort the archive: the shelf tree (13 December 2026)

- Nib found that the archive sorted books two ways at once (folders and topics), a leftover from the Google Drive folders. There is now one tree. Each book has one `shelf:` value, which replaces `folder:` and `topics:`.
- Shelves and groups: The Canon and its Commentaries (Discourses, Verses, Stories, Vinaya, Commentary); Teachers (Thai Forest Tradition, Burmese Traditions, Teachers in Sri Lanka, Other Teachers); Study and Reference (Studies of Early Buddhism, Lives and Literature, Other Traditions, Reference); Chanting and Monastic Life (Chanting, Monastic Codes).
- The page shows a contents list at the top, the search box, Start here (the 13 recommended books), then every shelf with its groups. Each group has its own address, for example `/resources/archive/#teachers-thai-forest`. The folder buttons, topic buttons and author menu were removed; search also finds shelf and group names.
- A book card and a book page show "Shelf: Teachers › Thai Forest Tradition", linked to that part of the shelf. Previous and Next on a card move through the book's own group.
- The intro now says "about 170 books" (77 single books and 96 inside 13 collections), and the Swedish and German folders are no longer mentioned. The walkthrough describes the four shelves.

## Back to one list, with shelf buttons (13 December 2026)

- Nib did not like the tree layout and asked for the long list as before, with buttons to sort for those who want it. The page is again one shelf, by title, with the search box and one row of buttons: All, Recommended, The Canon and its Commentaries, Teachers, Study and Reference, Chanting and Monastic Life.
- One shelf button shows that shelf's books by group (for example Teachers: Thai Forest Tradition, Burmese Traditions, Teachers in Sri Lanka, Other Teachers), with the group names as headings. The `shelf:` field and src/_data/archive.yaml are unchanged.
- The contents list and Start here were removed. Recommended books carry a star. Book cards and pages show the shelf as plain text.

## Links for books that were not offered here (13 December 2026)

- Nib asked that no book show "Not offered here". Four entries now link an official page instead; none is hosted, because their notices reserve the rights.
- The Clock of Vipassana Has Struck: Pariyatti's print page (https://pariyatti.org/products/4199), which also links the eBooks for sale. Pariyatti's free eBook is for old students only.
- Nature and the Environment in Early Buddhism: Pariyatti's page for the BPS print edition (https://pariyatti.org/products/5151). The BPS site was not reachable.
- Maha-Si Insight Meditation: Vipassana Fellowship's Dhammajīva page (https://vipassana.com/meditation/dhammajiva/), which offers the PDF.
- Collecting Gold Dust: ashintejaniya.org, which links a free PDF (the same file as the archive's) and the print order page.
- Against the Grain: the Muttodaya books page (Nib confirmed the book is there), which offers the PDF and a print copy.
- The Jātaka collection was removed at Nib’s request (13 December): the six Cowell volumes and the six Jatak Tales books of the Vipassana Research Institute, with their 12 covers. Ānandajoti Bhikkhu’s revised Jātaka stays. The archive now has 161 books (77 single books and 84 inside 12 collections); the intro says “about 160”.
- No card now says "Not offered here".

## Background wallpaper (16 December 2026)

- On trial (inner pages and, from the second PR, the start page): a seamless washi (handmade paper) texture replaces the labyrinth wallpaper on inner pages. Picture: `src/assets/washi.jpg` (made by Nib; save a new seamless picture under the same name to change it). Strength, tone and size are CSS variables in `src/assets/pattern.css`: `--pattern-opacity` (dark .3, light .22; 0 = off; in dark this fades the grain without changing the color), `--pattern-image` (dark `washi-dark.jpg`: the same paper with its average color set to the dark page color and low contrast, so only the grain shows; light `washi.jpg`), `--pattern-filter` (extra tone, now `none`) and `--pattern-size` (one repeat, 640px). The light values appear twice, as in `theme.css`; change both together.
- It uses the same fixed layer as the labyrinth wallpaper (`.site.plain::before` in `pages.css`) and overrides its picture; page boxes, header and footer stay solid. The labyrinth files (`wallpaper-*.svg`) are kept, so removing the `pattern.css` link in `base.njk` brings the labyrinth back.
- The start page (second PR) now has the same layout as the inner pages: `plain: true`, so the washi wallpaper is its wallpaper too, and its parts sit in separate solid boxes with a 28px gap between (`.home-box`, one `<div>` per part in `index.njk`: banner, letter, projects, publisher books and reading links, passage, about the publisher; in `start.css`, same border, color and margin as `.page`, but wider, 1120px, and without the `.page` text rules, which would restyle its buttons). The labyrinth is no longer the background but a banner across the top of the box, behind the quotation (`.start-hero`); change its size and position in that one rule. The sections inside share the same side padding (64px; 22px on phones).

## Meditation Map: the last 7 pins (20 December 2026)

- Jayadhamma sent Google Maps Plus Codes (and, for three, full street addresses) for the 7 places that still had no pin. Decoded with the reference implementation from Google's open-location-code project, recovering each short code against its named locality. Cross-checked one (Zen Center Regensburg's new Regensburg street address, replacing an earlier address that turned out to be 60 km away in Attenhausen) against an independent address geocode: the two agreed within about 20 meters, which is the confidence this method has for the rest.
- All 70 places now have coordinates and a pin.
- This also settles two of PR 4's open questions: the address confirms Bukit Bendera Sitavana Vihara is in Penang (its location line changed from "Northern Malaysia" to "Penang, Malaysia"), and the Pa-Auk Bogor address confirms it's a real, separate place from the Batam hermitage. Checked `dipabhavan.org` against `dipabhavan.weebly.com`: the `.org` address is live (redirects to `main.dipabhavan.net`, the center's real site) and the weebly one is dead, so no change needed there. PR 4 itself was out of date — it branched before this work and before a month of other changes to `build-skeleton` — and was closed rather than merged (5095f22 onward already carries the pins it was proposing).

## Wat Marp Jan added (20 December 2026)

- Added from Jayadhamma's request, chosen out of the 82 remaining candidates in `import/map-candidates.csv` (it was not actually one of them; added fresh). Researched: full name Wat Suphattha Banphot (locally known as Wat Marp Jan, after the village), near Rayong, Thailand — the 73rd branch of Wat Nong Pah Pong, founded by Ajahn Chah's disciple Ajahn Anan Akiñcano. Official site: watmarpjan.org.
- No coordinates at first: the official site gives only a text address, no map; the one third-party listing with coordinates (lovethailand.org) was a secondary aggregator, not confirmed independently.
- Jayadhamma then sent a Plus Code and street address. Decoded the Plus Code (recovered against Mueang Rayong District) to 12.677813, 101.427938 — within about 100 meters of the earlier lovethailand.org figure, which is now treated as cross-confirmed. The street address geocoded about 7–8 km away, but that geocode was unreliable (a partial, ambiguous Thai address matched only loosely by Nominatim), so the Plus Code is the coordinate trusted here. Pin added.

## Overview sentences expanded (20 December 2026)

- Of the 8 shortest overview sentences, 5 were expanded with confidently-sourced facts and 3 were left as they were (nothing could be found beyond what was already there: Bukit Bendera Sitavana Vihara, Pa-Auk Bogor, Wat Boonyawad).
- **Amaravati Buddhist Monastery** — founding (1984, Ajahn Sumedho, as an extension of Chithurst) and the 1999 temple opening added. Source: Wikipedia, corroborated by amaravati.org.
- **Panditarama Shwe Taung Gone Sasana Meditation Centre** — the exact founding month (October 1990) and U Pandita's prior role added. Sources: Lion's Roar, the Saddhamma Foundation.
- **Sumatipāla Nāhimi Hermitage** — founder and opening date (January 1956) added. Source: a Mahāsi-tradition fan blog (senasunarana.blogspot.com) — a secondary source, not the center's own site, which was unreachable.
- **Anenja Vihara** — its two leading nuns and Germany's first bhikkhunī ordination (2015) added. Source: bhikkhuni.net; the vihara's own site returned a 403 and couldn't be checked against it.
- **Wat Buddha Dhamma** — its two founders (Phra Khantipalo and Ayya Khema) added. Source: a Buddhist Council of NSW summary, found by web search, not the monastery's own site.

## Previous/Next buttons, smaller on phones (21 December 2026)

- The Previous/Next pair (place card on the Meditation Map, book card on the archive) could wrap onto two lines on narrow phones, moving the row out of place. Added a phone-only rule — under 400px for the place card (the only one still wrapping at 320–375px), under 700px for the book card, matching its existing breakpoint — that shrinks the buttons and the gap between them. Checked at 320, 375, 390, 414, 768 and 1280px: both now keep Previous, the count and Next on one line at every width, and the layout above 400/700px is unchanged.
- One bug found and fixed while checking this: an existing phone-width rule in `map.css` (line 28) came *before* the base `.pc-btn` rule later in the same file, so the base rule's later position in the stylesheet overrode it regardless of viewport width, even though its own media query matched. Moved the new, narrower override to the end of the file instead of extending that early rule.
