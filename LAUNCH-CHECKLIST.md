# Launch checklist (internal notes; leave this file out of the fresh public repository)

Updated 12 December 2026, against `build-skeleton` after PR 13. The test site is https://nibbidadhamma.github.io/nibbida/ (built with `NOINDEX=1`). The build is clean: 102 files, no warnings.

Who does each step:
- **Nib**: a decision, an answer or a setting that only Nib can give.
- **Thread**: a Claude thread can do it in the repository.
- **Nib's computer**: needs Nib's computer or devices, because the cloud cannot reach outside sites or run Safari.

Merges and deploys always wait for Nib's go-ahead.

## To do, in order

### 1. Meditation Map pins (PR 4, open)
63 of 70 places have pins. PR 4 lists the 7 without one.
- [ ] **Nib:** send the Google Maps link from the saved list for each of the 7 places: Bukit Bendera Sitavana Vihara, Dipabhāvan Meditation Center, IMC Yangon, Pa-Auk Bogor, Springhill Forest Monastery, Wat Boonyawad, Zen Center Regensburg.
- [ ] **Nib:** answer the questions in PR 4: is Pa-Auk Bogor separate from the Batam hermitage or should it go; Regensburg or Attenhausen for the Zen Center; dipabhavan.org or dipabhavan.weebly.com; is "Penang, Malaysia" right for Bukit Bendera.
- [ ] **Thread:** add the pins and links to PR 4, then ask to merge.

### 2. Archive checks
- [ ] **Nib:** decide what to do with the 11 cards that say "Not offered here" (ask for permission, keep the card as it is, or remove it).
  - No notice in the file: the six Jatak Tales books (VRI).
  - Rights reserved: Against the Grain (Mettiko Bhikkhu); Nature and the Environment in Early Buddhism (S. Dhammika); The Clock of Vipassana Has Struck (U Ba Khin, Confalonieri); Maha-Si Insight Meditation (Mahāsi collection); Collecting Gold Dust (Tejaniya collection).
- [ ] **Nib:** Jatak Tales. The six cards have descriptions, but no file is offered, and the files give no title page, translator or terms. Their English seems to follow Cowell, though the files don't say so. Keep, link elsewhere, or remove. A thread can look for an official tipitaka.org page to link.
- [ ] **Thread, on Nib's computer:** check the translator's name "U Min Swe" on the title page of Brahmavihāra Dhamma (Mahāsi collection). The PDF's font was scrambled, so the name was read from decoded text.
- [ ] **Nib:** Ānandajoti's Jātaka. The standalone card hosts version 2 (2022). The Ānandajoti collection has version 3 (2023) of the same work. Choose: replace version 2 with version 3, or keep both. A thread then makes the change.
- [ ] **Nib:** Sutta Nipāta (Mills) cover, the black swan. Find the artist or confirm the license with SuttaCentral, or use the generated cover.
- [ ] **Nib:** the archive page says "more than 300 books". The site now has 78 single books and 13 collections with 96 books inside them, about 174 in all. Choose the new wording.

### 3. Open points from the site reviews
The Pali spelling and Donate questions from the first review were settled in PR 3 (5 December). These remain:
- [ ] **Nib's computer:** check that the second link under Ajahn Brahmali's Key (SuttaCentral forum PDF) is the same file as the wiswo.org one.
- [ ] **Nib:** the third photo on the Myanmar visa guide (office hours sign) could not be downloaded. Send a copy, or leave the page without it.
- [ ] **Nib:** confirm the copyright holder on the License page: "Nibbidā Dhamma (Jayadhamma Bhikkhu)".
- [ ] **Nib:** the mobile problem mentioned earlier: say what it was, or drop it if it is gone.

### 4. Browser and phone check
Threads have checked every page in Chromium at phone, tablet and laptop widths, in light and dark. Safari has never been tested.
- [ ] **Nib's computer:** Safari on a Mac and on an iPhone, and one Android phone if possible. Pages to look at most: the start page, the archive (open a card, a collection, search), the Meditation Map (show the map, a pin, a place card), Audio (play), the Light / Dark button.

### 5. Outbound link check
The last full check was on 20 November 2026. The cloud cannot reach outside sites.
- [ ] **Nib's computer:** check every outbound link, including the new archive links (publisher pages, dhammatalks.org and Abhayagiri direct files, SuttaCentral edition pages, ancient-buddhist-texts.net). A thread can run it there with the built-in browser or Remote Control.
- [ ] Look again at: www.suanmokkh.org (failed on 20 November), the wiswo.org Warder PDF, and the three moved addresses (BuddhaNexus, Oxford Bibliographies, SuttaFriends).
- [ ] Sites that block automatic checks and must be opened by hand: Buddhist University, Buddhist Door, Dhamma Wheel, DhammaWiki, Amaravati.

### 6. Launch decisions
- [ ] **Nib:** the real address. Is it nibbida.com, and where is that domain registered (for the DNS change)? The old nibbida.com stays untouched until then.
- [ ] **Nib:** the main branch. Today `main` is only an early draft and the site source is `build-skeleton`. The proposal is that the fresh repository has one branch, `main`, holding what is now `build-skeleton`.

### 7. Launch
- [ ] **Thread, then Nib:** the fresh repository. A thread prepares a clean copy with one first commit and no earlier history, leaving out the internal notes (`nibbida-handover.md`, `HANDOFF-archive.md`, `SURVEY.md`, `DECISIONS.md`, `EDITING.md`, `LAUNCH-CHECKLIST.md`, `previews/`, `import/`). Nib renames the old repository to `nibbida-old` and makes it private, creates a new empty `nibbida`, and turns on Pages. The old history holds the old Gmail address and the real name. Delete `nibbida-old` once the new one works. The same for `dhammadana` later.
- [ ] **Thread, then Nib:** automatic publishing with GitHub Actions, so an edit from a phone goes live without help. Nib sets the Pages source to Actions.
- [ ] **Thread, then Nib:** share previews are built (EDITING.md, “Share previews”). Check that full addresses in share links say the real address (`src/_data/env.js`); after launch, test a shared link in WhatsApp or Facebook’s Sharing Debugger.
- [ ] **Thread, with Nib's go-ahead:** remove "noindex" by building without `NOINDEX=1` (it is only a build switch, in `src/_data/env.js`), and with the new path prefix. Deploy.
- [ ] **Nib:** point nibbida.com to the new site (DNS, and the custom domain in Pages).
- [ ] After launch: a link check every month.

## Not needed for launch
- More Ayya Khema quotes: 4 of the 139 are on the start page; permission is in place.
- Picture frame: three ornamented frame options (`previews/frame-options/`) wait for a choice.
- Six archive books have no topic yet, so the "Pali study" chip stays hidden.
- The 30 extra Ānandajoti books on Drive, offered as an option.
- The "Outline" idea (parked).
- The Dhammadana 3D bookshelf: paused on purpose and kept out of this site (PR 12 closed unmerged). Its notes are in the project files, not here.

## Done
- Sample books deleted; the real archive is in (PRs 2–13): cards, collections, original covers, fuller descriptions, topics, real formats, and 55 hosted files with each book's notice. No Google Drive links remain, and no card says "added here soon".
- Hosting decisions: all BPS books hosted (Nib's decision); Ānandajoti's permission covers his books, including Pure Inspiration.
- Buddhadhamma and Dhamma Everywhere link their official pages, so no permission is needed unless they should be hosted. The Buddhadhamma email is only needed for hosting.
- Breathing Like a Buddha links Abhayagiri's page. Wings to Awakening links the current dhammatalks.org edition.
- Donate details added with the agreement of the mother and the kappiya.
- Meditation Map: a real map on this site (Leaflet and OpenStreetMap), one file per place.
- Wallpaper chosen: labyrinths with four-pointed stars (C3-C).
- Pali spelling, curly quotes, Warder PDF, Buddha-Vacana removal and the Donate invitation line (PR 3).
