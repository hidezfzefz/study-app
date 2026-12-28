# Study Calm

A small offline study app for Bilal (2STE 3, bac 2027). It has five parts: **Today**, **Learn**, **Recall cards**, **Mistakes**, and **Settings**. It also has settings for the timetable, tests, and backups.

**Live app:** <https://hidezfzefz.github.io/study-app/>  
**Code:** <https://github.com/hidezfzefz/study-app>

It uses only plain HTML, CSS, and JavaScript. There is no build step, no account, no backend, and no AI chat. All data stays in the browser on the phone.

## Run it on a computer

Open a terminal in this folder and run:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000> in a browser.

- Keep the command running while you use the app.
- Do not open `index.html` by double-clicking it. The offline part needs `http://localhost` or an HTTPS site.
- To stop the server, press `Ctrl+C`.

There are no packages to install.

## Put it on Bilal's Android phone

Open this live HTTPS address: <https://hidezfzefz.github.io/study-app/>

The phone needs an **HTTPS** address. A plain `http://192.168...` address from a computer on the same Wi-Fi will not install as an app and will not work offline.

1. Open <https://hidezfzefz.github.io/study-app/> in **Chrome** on the phone.
2. Wait for the page to load fully the first time.
3. Tap the three-dot menu in Chrome.
4. Tap **Add to Home screen**, then **Install** (the words can also be **Install app**).
5. Confirm. The Study Calm icon now appears with the other apps.
6. Open it from the home screen once while online. After that, it opens without internet.

What works offline:

- Opening the app and moving between all screens.
- Reading all lessons, taking quizzes, and adding lesson cards.
- Marking blocks done, adding or removing classes and tests.
- Adding cards and rating them.
- Exporting a backup. Importing a backup also works offline.

Each phone and browser keeps its own data. Use **Settings → Backup** to move data to another phone.

## Deploy it as a static site

Every file here is already a finished static site. Upload the **contents** of this folder, keeping the same structure:

```text
index.html
styles.css
lessons.js
app.js
sw.js
manifest.webmanifest
icons/
```

Do not upload test screenshots or other extra files. All paths are relative, so the app works at a domain root and in a subfolder.

### GitHub Pages (this app)

This app is live on GitHub Pages at <https://hidezfzefz.github.io/study-app/>. The repository is <https://github.com/hidezfzefz/study-app>. GitHub Pages uses branch `main` and folder `/ (root)`.

To set up another copy:

1. Create a GitHub repository.
2. Upload the files above to the root of the `main` branch.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
5. After a minute, the site is at `https://YOUR-NAME.github.io/YOUR-REPO/`.

### Option B: Netlify Drop

1. Go to <https://app.netlify.com/drop>.
2. Drag this folder onto the page.
3. Netlify gives you an HTTPS address. You can rename it in the site settings.

### Option C: Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Upload assets**.
2. Give the project a name, drag this folder in, and deploy.
3. Use the `*.pages.dev` HTTPS address it gives you.

Any other static host with HTTPS works too.

When you change the app files later, change `CACHE_VERSION` in `sw.js` (the current value is `study-calm-v7`; use `study-calm-v8` for the next change) before you upload. That clears the old saved copy on the phone.

## How the rules work

### Today

- Shows the date and up to 4 subjects from that weekday's timetable. The extra subject on Wednesday takes turns week by week.
- Each subject on the list is one **35-minute block**. Tap **Mark done** under a block. Tap it again to undo. Done marks are kept for that date only, so a new day starts fresh.
- Order: the subject with the **closest upcoming test** comes first. Other subjects then follow in a weekly rotation.
- Tests in the past are ignored. When a test time passes, the order updates by itself.
- Saturday and Sunday show a rest day and a preview of Monday's plan. Preview cards cannot be marked done early.

### Learn

- **Learn** has a group selector at the top with three groups: **SI** (16 lessons), **Maths** (17 lessons), and **Physique** (7 lessons). That is 40 lessons in total. The selector shows `read/total` for each group. The selected group has its own progress card and lesson list, with the **Read** mark and best quiz score on each row.
- **SI** keeps the four units: **ADC** (3), **ATC** (9), **T** (3), and **PE** (1), with the unit chips to jump to a unit.
- **Maths** follows the 2 bac STE program, with big chapters split into two lessons: limits and continuity (2), derivation and variations (2), log and exp (2), suites (2), primitives and integrals (2), complexes (2), space geometry (2), probability and statistics (2), and differential equations (1). Differential equations are in the STE maths program, so there is one lesson for them.
- **Physique** follows the 2 bac STE program: dipôle RC, dipôle RL, dipôle RLC, ondes, nucléaire, électricité et électromagnétisme, and mécanique.
- All lesson text is in `lessons.js`, in plain JavaScript. No internet is needed. The old SI lessons are unchanged. Lessons without a `group` field count as SI.
- Each lesson has six parts: what it is for, the idea step by step, formulas with every letter explained, one worked example, a quiz of 3 questions (multiple choice and one short calculation) with a full explanation after each answer, and one line on what the exam asks.
- The ATC filtering lesson repeats the **filtre moyenneur** exercise (`Av = 2/(1 + jRCω)`, `R = 2 kΩ`, `C = 15 µF`, `f0 ≈ 5.3 Hz`), then gives 3 new exercises with solutions hidden behind **Show solution**. The CNA/CAN lesson works through the 3-bit **R-2R** exercise (`q = 15 mV`, change to `5 mV`).
- A lesson row shows two progress marks: **Read / Not read**, and the best quiz score (for example `Quiz 2/3`). Progress is kept per lesson. **Mark lesson as read** can be tapped again to undo. **Try again** clears the quiz answers but keeps your best score.
- **Add cards from this lesson** puts 4 to 5 ready-made cards into the Recall cards deck for that subject (`ADC`, `ATC`, `Transmettre`, `PE`, `Maths`, or `Physique`). Each card shows the lesson name. New cards are due now. The button is disabled after the cards are added, so a lesson does not add duplicates.
- **PE note:** the official 2 bac SI unit called PE is usually a guided project (*Projet encadré*). This app has a short **pneumatics** lesson in the PE slot, as requested. Tell me if you want the project version instead.

### Recall cards

- After a class, add 3 to 5 short question-and-answer cards in **Cards → Add card**. The form stays open so you can add several cards for the same subject.
- A new card is due now. Tap **Show answer**, then rate yourself:
  - **Again:** comes back in **10 minutes** and goes into Mistakes.
  - **Hard:** comes back in **1 day**.
  - **Good:** comes back in **3 days**.
- A second **Good in a row** sets the wait to **7 days**. A third and later Good sets it to **14 days**.
- **Hard** or **Again** starts the Good row again.
- "Due today" counts cards that are ready now. A new day, or a card that is due later, is handled when its time comes.

### Mistakes

- Every **Again** puts the card in Mistakes and starts its Good row again.
- Rate **Good twice in a row** to fix it. The status goes from `0 of 2 Good` to `1 of 2 Good` to `Fixed`.
- Only a **Fixed** card shows **Remove from mistakes**. Removing it takes it out of the Mistakes list only; the card stays in the deck for later review.
- If a removed card gets **Again** later, it comes back to Mistakes.

### Timetable, tests, and backup

- **Timetable** starts with the G1 week: 21 classes from Monday to Friday. Add a class with day, subject, start, end, and room. Remove a class with the bin button; a toast lets you undo.
- **Tests** takes a subject, date, and time. Only future tests are allowed. Remove a test with the bin button; a toast lets you undo.
- **Backup → Export my data** downloads one JSON file with the timetable, tests, cards, done marks, and Learn progress (read marks and quiz answers).
- **Backup → Import a backup** asks before it replaces all current data. After it loads, the toast has an **Undo** button. A file that is not a Study Calm backup is refused.
- Times use the `Africa/Casablanca` time zone, so Morocco's clock rules are followed. Morocco has been on GMT (UTC+0) all year since 20 September 2026.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure, bottom tabs, and the pop-up sheet. |
| `styles.css` | Dark, calm, phone-first design. |
| `lessons.js` | All Learn content: 40 lessons (SI 16, Maths 17, Physique 7), formulas, examples, quizzes, and ready-made cards. |
| `app.js` | All logic: timetable, tests, plan, Learn, cards, mistakes, backup. |
| `sw.js` | Service worker. Saves the app files so it opens offline. |
| `manifest.webmanifest` | App name, colors, and icons for installing on the phone. |
| `icons/` | App icon and favicon. |

Easy changes:

- **Timetable that ships with the app:** edit `SEED_ROWS` at the top of `app.js`.
- **Block length:** change `BLOCK_MIN` near the top of `app.js`.
- **Card waits:** change the numbers in `applyRating()` and `goodIntervalDays()` in `app.js`.
- **Lesson text and quizzes:** edit the lesson objects in `lessons.js`. Keep the same field names. Change `CACHE_VERSION` in `sw.js` after any edit to `lessons.js`.
- **PE lesson:** replace the `pe-pneumatique` object in `lessons.js` if the class teacher uses the *Projet encadré* instead.
- Changing `SEED_ROWS` only affects a phone with no saved data yet. Clear the app data or import a new backup to reload the timetable.

## Data and privacy

- Data is saved in `localStorage` under the key `study-calm-v1`.
- Nothing is sent to a server. The app has no analytics and no tracking.
- Clearing Chrome's site data, clearing the app's storage, or uninstalling the app deletes the data. Export a backup from time to time.
- The app starts with no tests and no cards. Only the timetable and Learn lessons are pre-loaded.
- Old backups without `learn` still load: the Learn progress starts empty, and cards without a lesson name still work.
