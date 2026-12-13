# Słówka: my Polish words

A personal Polish vocabulary trainer. It's an installable web app (PWA): free to host, works offline,
needs no account or licence. Word data comes from Wiktionary (CC BY-SA 4.0).

## Put it online (free, once): GitHub Pages
1. Create a free account at github.com and click **New repository**. Name it `slowka`, make it **Public**, and click **Create**.
2. On the new repo page, click **uploading an existing file**. Drag in **everything inside** this folder
   (index.html, manifest.webmanifest, sw.js, README.md and the css, js and icons folders), then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Branch" choose `main` / `(root)` and click **Save**.
4. After about a minute your app is at `https://YOUR-NAME.github.io/slowka/`.

(Netlify or Cloudflare Pages work too: drag the folder in. Any static host is fine.)

## Install on your phone
- **iPhone:** open the link in **Safari**, tap Share, then **Add to Home Screen**.
- **Android:** open it in Chrome, tap ⋮, then **Install app**.

Open it once while online. After that it works offline. Looking up a *new* word needs internet.
Words you add offline are saved and filled in automatically the next time you're online.

**Your words are stored on each device.** To keep phone and iPad in step, switch on **Sync** (below). Without sync you can
move words with More → **Export backup** on one device and **Import backup** on the other (the copies are merged).

## Sync between devices (optional, free): More → Sync between devices
Uses a private ("secret") gist in your GitHub account as the shared copy.
1. Open https://github.com/settings/tokens/new?scopes=gist&description=Slowka%20sync (a *classic* token; the link ticks **gist**,
   leave everything else unticked). Choose an expiration, click **Generate token**, copy it (starts with `ghp_`).
2. In the app: More → Sync between devices → paste → **Connect**. Do the same on the other device.
3. It then syncs by itself: when the app opens, after study sessions and after changes, whenever you're online.
- Merging: the most recent change to each word wins; deletions carry over; a word added on both devices is kept once
  (the more practised copy); settings follow the most recent change; the streak adds up answers from all devices.
- Offline is fine: changes wait and sync later. The key stays on the device and is never in backup files.
- The file is called `slowka-sync.json` in your gists (gist.github.com). Don't edit it by hand.
- If the key expires: make a new one and Connect again; nothing is lost.

## How studying works
- **Today** gives you the words that are due, plus up to N new words a day (set this under More).
- Each word has a mastery level from 0 to 100% in 5 steps. If you answer right, the word moves up a level and comes back
  after 1, 3, 7, 21 and then 90 days. If you answer wrong, it drops back to 0 and you get it again in the same session.
- Exercises get harder as you learn a word: multiple choice, then typing, then fill-in sentences and form drills
  (`oni ___ (umieć)`, `Nie ma ___ (dom)`).
- If you only miss Polish letters (umiec → umieć), the answer counts as "almost". You can choose under More whether "almost" still moves the word up.

## Word packs (Add → Browse word packs)
425 words and phrases in 22 themes, filtered by level:
- **B1 everyday (160):** shops & money, getting around, home & offices (urząd), health, work & plans, sounding natural, food & cooking, people & feelings, weather & free time
- **B2 next step (74):** news & society, opinions & discussion, professional Polish (reports, formal emails), home repairs & moving
- **From my tutor (126):** składać & friends, at the doctor's, police & driving, trains & flights, flat-hunting, the 9/11 text, a day at the base
- **Work: aviation (65):** aviation engineering (airframe, maintenance, NDT, airworthiness…) and the military workplace (ITWL, rank, passes, procedures)
 Each comes with a natural example sentence and works offline straight away.
When you're online, Wiktionary adds forms and aspect partners. New words enter your reviews a few per day.

## Grammar tab
8 lessons (99 practice sentences) based on my tutor's worksheets: składać / złożyć (all meanings), aspect (process vs result),
verbs of motion, gerunds & -ąc / -wszy participles, passive voice, cases after verbs & prepositions, dates & time,
and everyday traps (być + instrumental, swój, polite forms, confusable words). Each lesson has the rules; adding it puts its
gap-fill sentences into the daily reviews (default 5 new per day, separate from new words). Every answer shows why.
Tutor vocabulary (126 words from 7 lessons) is under Add → Browse word packs → From my tutor.

## How the study method works (research-based)
- **Retrieval practice + spacing:** you're always asked to recall, never just shown, and reviews get further apart as you learn.
- **Recognition first, then production:** multiple choice → typing → forms → speaking, because recall builds what you need to speak.
- **Words in context and chunks:** sentences and set phrases (na wynos, dać znać, w razie czego) rather than single words only.
- **Listening:** hear a sentence and write the missing word (uses the phone's Polish voice).
- **Speaking:** see the English, say the Polish out loud, then compare and repeat.
- **Aspect partners:** robić → zrobić drills for verbs, the key B1 skill.
- **Daily goal + streak:** little and often beats long, rare sessions.

## AI helper (optional): More → AI helper
The AI only fills gaps and is never required. It writes example sentences (used for the fill-in exercises), adds a short usage
tip, and fills in the meaning for words Wiktionary doesn't have. **Results are saved on the device, so they work offline.**
If the AI is off, offline or failing, you can still add and study words. Words just wait in a queue until it's reachable again.
- **Copy & paste (free, no key):** copy the request, paste it into any AI chat (Claude, ChatGPT, Gemini…), then paste the answer back.
- **OpenRouter (free models):** create a key at openrouter.ai and use the model `openrouter/free`.
- **Claude API**, or **any OpenAI-compatible API** (OpenAI, Groq, a local Ollama…).
Sentences are checked before they're saved. The word must really appear in the sentence and be a real form of the word
(checked against Wiktionary's tables), so a bad AI sentence can't create a broken exercise. Anything written by AI is marked **AI**.
Your API key stays on the device and is left out of backup files.

## Code layout (one job per file)
| File | Job |
|---|---|
| `js/util.js` | small helpers |
| `js/check.js` | compares typed answers (exact / almost / wrong) |
| `js/srs.js` | spaced-repetition levels and today's queue |
| `js/grammar.js` | builds conjugation and declension tables and drill questions from the stored forms |
| `js/store.js` | saving on the device (IndexedDB), settings, backup import/export |
| `js/wiktionary.js` | dictionary lookup. **The only file that talks to Wiktionary**, so other sources can be added here |
| `js/speech.js` | reads Polish aloud with the phone's built-in voice |
| `js/grammar-lessons.js`, `js/grammar-view.js` | grammar lessons (data) and the Grammar tab |
| `js/packs.js`, `js/packs-more.js`, `js/packs-tutor.js` | the bundled word packs (add more packs in a new file like these) |
| `js/exercises.js` | chooses and builds exercises; add new exercise types here |
| `js/ai.js` | optional AI helper: providers, the prompt, checking and saving answers, background queue |
| `js/views.js` | screens: Today, Add, Words, Word detail, Edit, More |
| `js/study.js` | the study session screen |
| `js/sync.js` | optional GitHub gist sync between devices (merge rules at the top of the file) |
| `js/app.js` | startup, navigation, offline handling |
| `sw.js` | offline caching |

**When you change any file, bump `VERSION` in `sw.js`** (e.g. `slowka-v1.0.1`) so installed phones pick up the update.
After the update, reopen the app once or twice to see it.

## Ideas for later modules
- Automatic sync between devices (e.g. through a file in your cloud drive).
- Import from a photo of a page (OCR).
- Statistics and streaks.
