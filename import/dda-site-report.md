# Dhamma-Dāna Archive: the marked books on the site (December 2026)

Internal note. Made from Jayadhamma's marked list (`dda-books.csv`, 175 rows marked with X, plus notes). This note lists what was done and what is still open.

## What is on the site

- 64 single books and 12 collections, plus the 13 recommended books that were already there (7 of the marked rows are those books).
- Collections, as the notes asked: SuttaCentral translations; Ṭhānissaro Bhikkhu's texts from the canon (Handful of Leaves and the Khuddaka Nikāya books); Ānandajoti Bhikkhu's canon texts (already there; Drive links replaced); Ānandajoti Bhikkhu's chanting books; the Jātaka (Cowell's six volumes and the six Jatak Tales books of the Vipassana Research Institute on one page); the Amaravati Chanting Book, volumes one and two; Ajahn Chah; Ajaan Lee; Ajahn Mahā Boowa; Ayya Khema; Mahāsi Sayādaw; Sayadaw U Tejaniya; Ṭhānissaro Bhikkhu's own books.
- No Google Drive links remain in the archive. A book either links to its publisher's page (only pages that were checked), or has a file to be hosted in `src/archive/files/`. Until the file is there, the card says "The file will be added here soon."

## Hosting the files

`import/to-host.csv` lists every file to host, with its Drive id. `tools/fetch-drive-files.py` copies them from Drive into `src/archive/files/` and writes the metadata found inside each EPUB or PDF to `import/hosted-metadata.csv`. The script could not be tested here (no internet access in this environment).

Status `host` (19 files): the book itself says it may be redistributed freely (Creative Commons, BPS free-distribution notice, public domain, or similar):

- `bhikkhu-manual.epub`: Bhikkhu Manual: All Chants with English Translations and Vinaya Notes
- `bhikkhu-manual.pdf`: Bhikkhu Manual: All Chants with English Translations and Vinaya Notes
- `a-taste-of-dhamma.pdf`: A Taste of Dhamma: A Collection of Mountain Dhamma Discourses
- `beyond-i-making.pdf`: Beyond I-Making: A Contemplative Investigation of the Concept of Anattā and the Path to its Realization
- `noble-eightfold-path-bodhi.pdf`: The Noble Eightfold Path: The Way to the End of Suffering
- `buddhist-women-time-of-the-buddha.pdf`: Buddhist Women at the Time of the Buddha
- `noble-eightfold-path-ledi.pdf`: The Noble Eightfold Path and its Factors Explained (Maggaṅga-dīpanī)
- `clearing-the-path.pdf`: Clearing the Path: Writings of Ñāṇavīra Thera (1960–1965)
- `anatta-collected-essays.pdf`: The Three Basic Facts of Existence: III — Egolessness (Anattā)
- `practice-which-leads-to-nibbana.pdf`: The Practice Which Leads To Nibbāna (Part 1)
- `good-question-good-answer.pdf`: Good Question Good Answer
- `amaravati-chanting-book-chanting-book-volume-one.epub`: Chanting Book · Volume One: Morning and Evening Chanting (Pūjā) and Reflections
- `amaravati-chanting-book-chanting-book-volume-one.pdf`: Chanting Book · Volume One: Morning and Evening Chanting (Pūjā) and Reflections
- `amaravati-chanting-book-chanting-book-volume-two.epub`: Chanting Book · Volume Two: Suttas, Parittas and Funeral Chanting
- `amaravati-chanting-book-chanting-book-volume-two.pdf`: Chanting Book · Volume Two: Suttas, Parittas and Funeral Chanting
- `ayya-khema-meditating-on-no-self.pdf`: Meditating on No-Self: A Dhamma Talk
- `mahasi-sayadaw-the-progress-of-insight.pdf`: The Progress of Insight: A Treatise on Buddhist Satipaṭṭhāna Meditation
- `mahasi-sayadaw-satipatthana-vipassana.pdf`: Satipaṭṭhāna Vipassanā: Insight through Mindfulness
- `mahasi-sayadaw-thoughts-on-the-dhamma.pdf`: Thoughts on the Dhamma: Selected from His Discourses

Status `check` (103 files): the terms are not stated in the opening pages, or the book allows free copies but not clearly hosting (for example "a gift of Dhamma … you may make photocopies to give away"), or the terms were not read (EPUB files). Run the script with `--row N` for one book once its terms are cleared.

## Not put on the site

These are marked X but are sale books or say not to share them. They need the publisher's agreement or a free source:

- A Comprehensive Manual of Abhidhamma, Bhikkhu Bodhi (row 410). Pariyatti/BPE e-book with a notice not to share it.
- Satipaṭṭhāna: The Direct Path to Realization, Bhikkhu Anālayo (row 408). Windhorse book; the Drive copy (73 MB) has no readable text.
- A Manual for Buddhism and Deep Ecology, Daniel H. Henning (row 431). © 2002, all rights reserved.
- Modern Buddhist Masters, Jack Kornfield (row 435). BPS sale book.
- The Experience of Insight, Joseph Goldstein (row 437). BPS sale book.
- Great Disciples of the Buddha, Nyanaponika Thera and Hellmuth Hecker (row 461). BPS sale book.
- The Heart of Buddhist Meditation, Nyanaponika Thera (row 464). BPS sale book.
- The Seven Contemplations of Insight (row 468). BPS 1997, all rights reserved.

## Titles and authors

- Titles of the PDFs were taken from the books' own title pages; titles of books linked to dhammatalks.org, SuttaCentral and ancient-buddhist-texts.net from those sites. These keep their diacritics.
- Update, December 2026: all 50 titles have since been read from the books themselves and corrected (see `import/titles-from-files.csv` and EDITING.md). The note below is kept as it was.
- The EPUB titles could not be read here. They are the Drive file names, unchanged, and marked `check_title: true` in their files. After hosting, `import/hosted-metadata.csv` gives the titles inside the books to compare. Entries with unchecked titles:

- `a-history-of-mindfulness`
- `a-swift-pair-of-messengers`
- `ajahn-chah-collection`: 2 books inside
- `ajahn-maha-boowa-collection`: 8 books inside
- `anandajoti-bhikkhu-chanting`: 3 books inside
- `ayya-khema-collection`: 1 books inside
- `book-of-the-discipline-horner`
- `broad-view-boundless-heart`
- `buddha-nature-human-nature`
- `buddhist-legends-burlingame`
- `buddhist-parables-burlingame`
- `buddhist-stories-khandhakas-horner`
- `clock-of-vipassana-has-struck`
- `dhammapada-buddharakkhita`
- `dhammapada-burlingame`
- `dhammapada-narada`
- `encouragements-towards-awakening`
- `essentials-of-buddha-dhamma`
- `geography-of-early-buddhism`
- `itivuttaka-ireland`
- `jataka-collection`: 6 books inside
- `light-of-asia`
- `mindfulness-path-to-the-deathless`
- `on-love-jayasaro`
- `pure-inspiration`
- `selections-connected-discourses`
- `selections-middle-length-discourses`
- `selections-numerical-discourses`
- `small-boat-great-mountain`
- `sutta-nipata-fausboll`
- `therigatha-psalms-of-the-sisters`
- `towards-the-ends-of-forgiveness`
- `tragic-comic-personal`
- `treasures-of-the-buddhas-teaching`
- `working-with-the-five-hindrances`

## Questions and readings of the notes

- Row 6 (Aṅguttara Nikāya, Pali Text Society): the note asks for a PTS collection if there is one in the buddhadust issues. The issue list had no open issues (5 December 2026), so nothing was added.
- Row 7 (Bhikkhu Pātimokkha, Ānandajoti) has the note but no X. It stays in the Ānandajoti collection, as before.
- Row 29 (Handful of Leaves, Dīgha Nikāya) has the note but no X. It is in the Ṭhānissaro canon collection.
- Rows 4, 30, 46, 57 are older EPUBs of Bhikkhu Sujato's translations; rows 94–97 are the 2025 editions. The SuttaCentral collection links each translation once, to SuttaCentral.
- Row 443 (Mae Chee Kaew) has the note "as a mahasi collection". Read as meant for the Mahāsi rows below it; Mae Chee Kaew is a single book.
- Row 372 (Ajahn Khao Analayo: A True Spiritual Warrior, by Ajahn Mahā Boowa) is in the Mahā Boowa collection.
- Row 387: the file is named "Booklet of Dhamma Verses", but its title page says "The Song of a Dusty Old Rag And Other Poems: A Miscellany of Mountain Dhamma in 108 Verses". The author's name is not on the pages read.
- Row 447: the translator is named (Uda Eriyagama Dhammajīva Mahā Thero) but the author was not on the pages read; the file name says Mahāsi Sayadaw.
- Row 479: the book's title is "The Gracious Flow of Dharma" (the file name says Dhamma).
- Row 482 asks to find all of Sayadaw U Tejaniya's books. His website could not be opened from here; the five books in the list are in the collection.
- Sayadaw U Tejaniya's books, the Ānandajoti chanting books, the BPS sale books and the VRI books were not hosted: their terms allow free copies but say nothing clear about putting them on another website.
