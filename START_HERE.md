# START HERE — hand-off template for a new Claude session, a new Claude account, or a new niche

Read this file first in every new session, then `CLAUDE.md` (the engine), `point.md` (decisions log),
`niche/NICHE.md` and `niche/roadmap.md` (the current channel). This file sums up everything the owner has approved
up to 2026-12-12, so a new session continues exactly where the last one stopped.

Talk to the owner in Indonesian, short. Videos are in the language set in `niche/NICHE.md`.

---

## 1. How to resume (new session or new Claude account)

1. Give the session the GitHub repo `bunganar/the-last-shift` (claude.ai/code: connect GitHub, select the repo).
   The work branch is named in `point.md` (batch 1: `ep/003-jnsups`). `git pull` it.
2. Connect the **Google Drive** connector (same Google account that holds `My Drive/TheLastShift/`).
3. Cloud environment network: **unrestricted** (needed to open source pages for fact checks). If a new account blocks
   hosts, ask for it with the environment tools (the owner approves on a card).
4. Read: this file → `CLAUDE.md` → `point.md` → `niche/NICHE.md` → `niche/roadmap.md` → the newest
   `episodes/epNNN/STATUS.md`.
5. Say in one line where you are (CLOUD or LOCAL) and what the next step is. Do not start a new batch without the
   owner's message (rule below).

Owner phrases and what they mean:

| Owner says | Do |
|---|---|
| "cek colab" | Look at Drive `episodes/epNNN/` and `logs/` (and the saved notebook output) and report progress |
| "cek error colab" | Read `logs/colab_error.md`, find the root cause, fix code or notebook, re-upload, tell them to Run all |
| "lanjut batch" / "batch 2" | Prepare the next 5 episodes from `niche/roadmap.md` to Colab-ready |
| "ganti niche: <name>" | Section 6 below |

---

## 2. Rules the owner approved (do not change without asking)

- **Free services only.** No Colab Pro, RunPod, Vast.ai, render farms, paid APIs. Pexels API keys are not available
  (issuance paused, 2026-12-12); Pixabay/Pexels web pages block the cloud browser. A free Pixabay API key works (owner's,
  2026-12-12): it lives ONLY in Drive `TheLastShift/_keys/pixabay.txt`, never in git or chat logs. Search with
  `tools/stock_search.py` (env PIXABAY_KEY on CLOUD, the Drive file on Colab), check the preview jpgs, log the direct
  cdn.pixabay.com mp4 in sources.md; skip AI-generated/CGI hits. Public-domain archive footage still comes first.
- **Laptop does no heavy work.** No renders, no TTS, no Whisper on the laptop. Everything heavy runs on Colab:
  notebook A on the free T4 (voice), notebook B on the T4 when free (faster shots), else CPU (footage, animation, video, QC, subtitles, upload folder).
- **Never upload or publish** anything to YouTube. The owner uploads.
- **Facts:** never invent a number, date, quote or source. Every fact in `research.md` with its URL, read on the page
  itself. Unverified = `[CHECK]`, never in the voiceover. No accusation against a living person or existing company:
  attribute to the report, jury or court.
- **Footage:** public domain first (U.S. federal: USGS, NPS, NOAA/CIRA, NASA, USACE/DVIDS, NARA, HABS/HAER, Prelinger
  films on archive.org), then credited CC BY / BY-SA own-work uploads on Wikimedia Commons. Never TV news, other
  YouTubers' videos (many Commons CC BY clips are YouTube re-uploads: skip them), film or documentary footage.
  Target ≥ 50% real moving footage, stills ≤ 15%, stills move and last ≤ 6 s, never two stills in a row.
- **3D:** Sculta models (`tools/sculta/*.sculta` → `remotion/public/epNNN/*.glb`) animated in Remotion with the
  `Model3D` template, CPU only. **No Blender** unless the owner asks again.
- **Maps:** public-domain basemaps only (USGS in the U.S., Natural Earth outside).
- **Thumbnails:** the owner makes them. Do not build thumbnails.
- **SEO every episode:** script built around 3 target search queries; title < 60 chars with the query first;
  description with the queries in the first two lines; ≤ 15 tags; sources and footage/music credits; chapters.
- **Subtitles:** `.srt` (English), made by notebook B for every final video.
- **Batch mode:** 5 episodes per batch, prepared in one go to Colab-ready without asking for script review.
  **After a batch is done, stop and wait for the owner's message before the next batch.**
- **One command per episode/batch:** the owner only clicks Run all (A, then B).
- **YouTube monetization safety (owner, 2026-12-12), from batch 2:** vary each episode's opening and ending (no fixed
  chain card at the end every time); fewer same-looking quote/stat cards, more real footage and topic-specific maps;
  every description keeps the AI-voice disclosure (ep001-ep008: "an AI voice generated with Chatterbox from a recording of a member of the creator's family, used with permission"; batch 2 on, male voice = the owner's own: "the creator's own voice, generated with Chatterbox from a recording of their voice"); the owner
  uploads 1-2 videos a week, not a whole batch at once. Our topic is not health/legal/finance/politics advice.
- **Visual upgrade from batch 2 (owner, 2026-12-12):** each episode gets one signature map (route drawing or a terrain
  flyover; MapLibre + USGS imagery/3DEP elevation in the U.S., Natural Earth elsewhere; no Mapbox/MapTiler/Cesium
  imagery: not public domain); HUD overlays on real footage (gauges, timeline bars, callouts; skills `remotion-maps`,
  `remotion-markup`) replace part of the quote/stat cards; 3D terrain at most 1-2 shots per episode on CPU (slow).
  No burned-in word captions (the .srt is enough). Read any third-party skill repo before using it.
- **Documentary grammar from batch 2 (owner, 2026-12-12; ideas only, our own Remotion code; voice stays Chatterbox):**
  evidence-board recipes (scanned primary-source pages from reports/court rulings pinned on a board; underline or
  highlighter sweep on the exact quoted phrase; magnifier lift of a key line; year stamp badge; "old assumption" struck
  through, then the fact); rotate board surfaces per chapter; at least 4 different recipes per chapter; split any beat
  over ~8 s into 2-3 shots cut on narration words; first 7 s cut fast (3-4 shots). Never AI-generated plates or faces,
  never fake newspaper mastheads; scans only from public-domain/CC sources with the page URL in sources.md.
- **Subscribe banner from batch 2 (owner, 2026-12-13):** every episode from ep009 on gets the `SubscribeBanner`
  overlay once (white pill "THE LAST SHIFT", like, SUBSCRIBE -> SUBSCRIBED, bell, cursor clicks with a click sound;
  idea from the Mixkit template "YouTube channel banner with buttons", item 302, drawn in our own Remotion code).
  Place it after the payoff (CLAUDE.md: no subscribe ask before it), on a calm footage beat of at least 8 s, not the
  last beat, and at a different point in each episode (monetization rule: varied endings). How: `<SubscribeOverlay
  ep="ep009" />` in the episode's `scenes.tsx` -> composition `ep009-subscribe-ovl` (ProRes 4444 .mov with alpha);
  in `edit/plan.json` that beat gets `"ovl": ["renders/remotion/ep009-subscribe-ovl.mov", 1.5]`. The click sound
  `mouse_click.wav` lives in Drive `TheLastShift/library/sfx/` (not in git); notebook B copies it in.
- **Narration voice (owner, 2026-12-12):** batch 1 (ep001-ep008) = `voice/voice_reference.wav`; from batch 2 the male
  reference `voice/voice_reference_man.wav` (11.5 s, 24 kHz, on Drive only, never in git). Each batch-2 episode gets
  `episodes/epNNN/voice.txt` containing `voice_reference_man.wav`; notebook A passes it to tts.py as VOICE_REF.
  No ElevenLabs, no Suno: free tools only.
- Replies to the owner: Indonesian, short, no filler.

---

## 3. The production machine (what exists and works)

| Stage | Where | Tool / file |
|---|---|---|
| Research (sources read in full) | Claude, cloud | `episodes/epNNN/research.md` (facts table: # · fact · source · V) |
| Script + hooks | Claude | `script.md`: `**B1** [FOOTAGE: ID]` / `[2D: id]` / `[3D: id]` / `[STILL: ID]` + `[ON SCREEN: ...]`, narration written as spoken, `### mm:ss — Chapter title` headings |
| Edit files from the script | Claude | `python tools/script_to_edit.py episodes/epNNN` → `tts.txt`, `shots.md`, `edit/plan.json`, `edit/vo_map.json` ("A01+D01f" = two clips in one beat) |
| Footage list | Claude | `sources.md`: Video table (ID · content · URL · licence), Cuts table (clip · source · start s · length s), Stills, 3D models, Music (Kevin MacLeod, CC BY 4.0) |
| 2D/3D animation | Claude | `remotion/src/epNNN/scenes.tsx`, one composition per 2D/3D beat (`epNNN-b7`), lengths from `remotion/src/epNNN/durations.json`; templates in `remotion/src/templates/` (`Cards.tsx`: Quote, Stat, ListCard, Bars, Chain, DateCard; `Model3D.tsx`; `Graphics.tsx`; `CrossSection.tsx`; `look.tsx`; `MapScene`) |
| Estimated timing (before VO) | Claude | `python tools/vo_timing.py episodes/epNNN remotion/src/epNNN/durations.json` (then restore `vo_map.json`) |
| SEO | Claude | `seo.md` with `{{CHAPTERS}}` placeholder (filled on Colab from the real VO) |
| Hand-off | Claude | commit + push; `git archive HEAD tools remotion episodes` → upload `code.zip` to Drive `TheLastShift/code/` (rename the old one `code_OLDn.zip` first; Drive cannot replace content) |
| Voice | Colab A (T4) | `notebooks/A_gpu_tts.ipynb`: Chatterbox (exaggeration 0.4, cfg 0.5) + Whisper check, every episode without `vo/durations.json` |
| Video | Colab B (CPU) | `notebooks/B_cpu_video.ipynb`: footage download + cuts, VO timing, Remotion shots (each copied to Drive at once), 1-minute chunks, final −14 LUFS, QC, `.srt`, `upload/` folder; resumes after a closed tab |
| Notebook source | repo | `tools/make_notebooks.py` writes both notebooks; `notebooks/COLAB_SPEC.md` = the owner's Colab spec |

Drive layout: `My Drive/TheLastShift/` → `code/code.zip`, `notebooks/`, `episodes/epNNN/` (vo, footage, renders,
chunks, qc, upload), `logs/` (`colab_ok.md` / `colab_error.md`), `voice/voice_reference.wav`, `_cache/`.

Free footage sources that worked from the cloud: DVIDS pages via headless Chromium (Playwright, preinstalled) for the
cloudfront `.mp4` link; USGS video pages (S3 `.mp4`, "Public Domain"); Commons API (slow down: rate limits);
archive.org advancedsearch + metadata API; Pixabay API via tools/stock_search.py. Pexels/Pixabay web pages block the cloud.

Skills in `.claude/skills/` (used without being asked): yt-script, yt-seo, yt-package, yt-chapters, yt-viral, yt-plan,
yt-shorts, remotion-best-practices, karpathy-guidelines, systematic-debugging, grill-me, cinema-skill (3D only on request).

---

## 4. Batch checklist (per episode)

1. Topic from `niche/roadmap.md` (next 5). Research: 15–40 facts, primary sources, ANOMALY + STAKES.
2. Script: hook with "you" in the first 6 words, anomaly → stakes → chain of decisions; 2,300–3,000 words target
   (shorter is allowed only when verified facts run out: say so in STATUS.md).
3. `script_to_edit.py` → check the word count and the footage/2D split.
4. Footage: find, check licences, pick cut times (contact sheets when possible), write `sources.md`.
5. Sculta models (if any) + `scenes.tsx` + register in `remotion/src/Root.tsx`; `npx tsc --noEmit`; render a few
   stills to check (`--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/...`, `--gl=swangle`).
6. `SubscribeBanner` (batch 2 on): `<SubscribeOverlay ep="epNNN" />` + `"ovl"` on one beat after the payoff.
7. `edit/music.json`, `seo.md`, `STATUS.md`. Commit + push.
8. After all 5: rebuild and upload `code.zip`, tell the owner:
   "Buka A_gpu_tts.ipynb (T4), Run all. Setelah selesai, buka B_cpu_video.ipynb (CPU), Run all." Then stop.

---

## 5. State on 2026-12-12

- ep001–ep003 rendered (ep003 rated ~90% good; its upload texts are in Drive `episodes/ep003/upload/`).
- Batch 1 (ep004–ep008) Colab-ready; gaps listed in each `STATUS.md` and in `point.md`.
- Batch 1 (ep004-ep008): VO done (A, wife's voice = "a member of the creator's family"), all five rendered (B).
  QC fixes queued as `episodes/epNNN/edit/revisi.json` (ep004 re-cut clips; ep005-ep007 stills > 6 s now shared with a
  clip); notebook B runs them by itself (no cell edit) and marks `revisi_done.txt`. ep004 revision done 2026-12-12.
- Notebook B: `GL = "auto"` (T4 angle-egl when a T4 is attached, else CPU swangle). Use the newest B on Drive.
- Batch 2 (ep009-ep013) only on the owner's go: male voice (owner's own, `voice_reference_man.wav` via `voice.txt`),
  signature map + HUD overlays + evidence-board recipes, varied openings/endings, beats split into 2-3 shots,
  one SubscribeBanner after the payoff.
- 2026-12-13: batch 2 started. ep009 Tacoma Narrows, ep010 Chicago River reversal, ep011 Oroville are Colab-ready
  (code.zip on Drive). ep012 Spiral Tunnels on hold: Parks Canada pages 404, no primary source readable, free footage
  is one 60 s 1889 film + CC BY-SA stills. ep013 London sewers: no public-domain UK video found yet. Topics for the two
  slots wait for the owner. New template bits: `Board.tsx` (EvidenceBoard, Hud, StrikeFact).
- A daily scheduled task (09:47 WIB) only finishes an unfinished batch; it never starts a new one.

---

## 6. New niche ("ganti niche: <name>")

The engine is channel-agnostic. Keep everything in sections 2–4 (rules, tools, notebooks, batch mode). Then:

1. Move `niche/NICHE.md`, `niche/roadmap.md` and `niche/voice.md` to `niche/_archive/<old-name>/`.
2. Research the new niche (yt-viral for demand, gap checks if a YouTube API key exists), fill a new `niche/NICHE.md`
   from `niche/_TEMPLATE_NICHE.md`: channel, audience, language, format, visual mix, series look
   (`remotion/src/theme.ts` palette), allowed sources, description, keywords.
3. Write a new `niche/roadmap.md` (ordered topics, each with demand evidence and free-footage availability).
4. Ask the owner for three of their own scripts or videos to write a new `niche/voice.md` (voice profile).
5. STOP: show the owner the new NICHE.md + first 10 roadmap topics before producing anything.
6. Episodes continue numbering in a new folder set or a new repo, as the owner prefers (ask).

## Drive connector

Two Google Drive connectors may be attached. This project uses ONLY the one named "Google Drive" (tools `mcp__Google_Drive__*`,
folder `TheLastShift`). Never use the "Zandy Tampan" Drive account for this project (owner, 2026-12-12).

## 7. Known Colab problems and their fixes (2026-12-12; all fixed in the code)

| Symptom | Cause | Fix now in place |
|---|---|---|
| Black frames in QC (0.9–2.4 s) | DVIDS/USGS B-roll reels have black between shots and a black opening; cuts crossed them | `prep_footage.py` drops every black stretch ≥ 0.2 s from each clip (`drop_black`, not if > 50% of the clip is dark). When picking cut times, check the source with `ffmpeg -vf blackdetect=d=0.2:pix_th=0.10` (CLOUD may download a source only for this, in the scratchpad, then delete it) |
| `delayRender() "Loading map" ... not cleared`, 404 `public/ne/ne_10m_*.geojson` | Natural Earth layers (pd-vector basemap) are not in git / code.zip | Notebook B downloads them once to Drive `_cache/ne/` and copies them to `remotion/public/ne/` |
| Map never loads (worker) | MapLibre worker was fetched from unpkg at render time | `remotion/ensure_static.mjs` copies the worker to `public/maplibre/` (run by `render_folder.mjs`; run it by hand before Studio or `npx remotion render`) |
| Shots very slow on Colab CPU | SVG film grain redrawn every frame; x264 `medium` per shot | Grain removed from `Finish`; shots encoded `veryfast` crf 18 (re-encoded by rough_cut). Measured on Colab: 2D 0.66 → 0.33 s/frame |
| Footage prep slow | ffmpeg wrote frame by frame to the Drive folder | `prep_footage.py` encodes to local disk, then one copy to Drive |
| Notebook B queue misses an episode | B builds its queue once, when cell 2 runs | Run all again after A has finished the missing VO; finished episodes are skipped |
| Second notebook "Runtime disconnected" / "Active sessions" | Free Colab allows ONE session at a time | One notebook at a time. Never click "Terminate other sessions" while a render runs |
| "Your daily free of charge resource allowance has run out" | Free daily quota used (A on T4 + many CPU hours) | Keep the tab open; if cut off, wait for the reset and Run all (every shot and chunk is on Drive, the run resumes). No second Google account (Colab FAQ: multiple accounts to dodge limits is abuse) |
| T4 render test showed `nvidia-smi: not found` | Quota gone: Colab gave a CPU runtime | Re-test `notebooks/C_gpu_render_test.ipynb` on a real T4 after the reset. Without a GPU, `angle-egl` is slower for 2D and cannot create a WebGL context for 3D: T4 re-test (15:26 UTC, after the quota reset) worked once NVIDIA EGL + Vulkan ICD were set up: `angle-egl` is 2.1x (2D) to 5.7x (3D) faster. Notebook B now uses `GL = "auto"` (T4 if attached, else CPU swangle); rough_cut stays x264 (`ROUGHCUT_CPU=1`) so chunks match |
| QC reports long "black frames" on a title card | Dark card with short text (STUCK, THE ROOF) counted as black | `qc.py` blackdetect `pic_th=0.995`: only frames that are 99.5% black count |
| Stills on screen longer than 6 s | One still for a whole long beat | `[STILL: S04+D01b]`: the still shares the beat with a clip (script_to_edit splits the time) |
| Two Drive connectors attached | Owner's second account | Use only "Google Drive" (folder `TheLastShift`), never the "Zandy Tampan" one |
| Whisper `CHECK` lines in `vo/check.md` | Mostly number formatting or homophones (Landes/Landis) | Listen only to real mispronunciations (e.g. ep004 #35 "Des Plaines" heard as "Day Plains"); fix spelling in `tts.txt`, then `TTS_ONLY = [n]` with `EPISODE` |
| Colab disables **Run all** ("shared for writing with more than one user") | Notebook or its parent folder inherited write access from another Google account (e.g. `timsedekah99@gmail.com`) | Keep notebooks ONLY in a 100% private single-owner folder (`My Drive/Neon Riset/notebooks`, ID `1hWuHvJ6FIJSdHsewXV50ZC65liqakexV`, owner `imbroanas@gmail.com`, zero other editors) and upload fresh copies owned by `imbroanas@gmail.com` |
| `footage download` fails (`unknown URL type`, `403`, `404`) | `sources.md` had HTML page URLs (DVIDS/FBI/DOJ), Pexels 403 pages, or wrong NASA SVS filename | `download_footage.py` resolves `fbi.gov/video-repository/*.mp4/view` (`@@download/file`) and `dvidshub.net`; all `ep001`–`ep010` `sources.md` use verified HTTP 200 direct PD MP4s (DVIDS CloudFront, NASA `BlackMarble_2016_rotate_1080p.mp4`, FBI, Archive.org) |
| `footage prep` fails (`moov atom not found`) | Mid-download connection drop saved truncated `.mp4` (e.g. `F01.mp4` 929 KB of 19.2 MB) | `download_footage.py` checks `Content-Length` and retries up to 3x before renaming `.part` to final `.mp4` |
| `remotion` hangs on T4 (`TimeoutError: 303000ms exceeded`) | Two parallel WebGL Chrome tabs (`REMOTION_CONCURRENCY=2`) deadlocked NVIDIA EGL (`angle-egl`) | `remotion/render_folder.mjs` pins `concurrency = 1` for `angle-egl` + auto-retries once with `swangle` fallback |
| `video` (`rough_cut.py`) fails (`KeyError: 'file'`) | `edit/music.json` used `"track": "M01"` instead of `"file": "music/M01.mp3"` | `rough_cut.py` accepts both `"file"` and `"track"`; normalized `ep001`–`ep010` `edit/music.json` to `{"from", "file", "db"}` |
| `setup` fails (`tar -xf _cache/node/node_modules.tar` exit status 2) | Previous interrupted Colab session left a truncated/corrupt `node_modules.tar` on Drive | `make_notebooks.py` auto-deletes corrupt `node_modules.tar` and falls back to `npm ci`, writing cache atomically via `.tar.part` -> rename |
| `start` fails after `Drive already mounted` | Stale Colab Drive FUSE cache after `code.zip` updated externally, or `shutil.copy2` metadata error on FUSE | `make_notebooks.py` auto-remounts Drive (`force_remount=True`) if `code.zip` fails to open, uses `shutil.copyfile`, and prints error details directly in cell output |

---

## 8. Neon-Riset / Theory Deep environment memory (2026-12-13)

- **GitHub repo:** `bunganar/Neon-Riset`, work branch `ep/003-jnsups`.
- **Google Drive folder (STRICT):** ONLY use the owner's personal folder **`My Drive/Neon Riset`** (ID `1NWmPQA9cbRsKKFouPPXL93kxH3pbhgup`, Owner: `imbroanas@gmail.com`). NEVER use the shared lowercase folder `neon riset` (`1QkYTQcQR3-tvNHWV0ablImRZgImTQh6c`, `timsedekah99@gmail.com`).
- **Colab `ROOT`:** Strictly `/content/drive/MyDrive/Neon Riset` (pinned in `tools/make_notebooks.py`).
- **Private Colab notebooks folder (single-owner, Run all enabled):** `My Drive/Neon Riset/notebooks` (ID `1hWuHvJ6FIJSdHsewXV50ZC65liqakexV`, ONLY `imbroanas@gmail.com`):
  - `A_gpu_tts.ipynb`: `1BvoXyZitnsYZwAhjCacVX0HJGO25KBOt`
  - `B_cpu_video.ipynb`: `1lFkNTnqMkiYMovzNS3RRnXeCtgyW8HLG`
  - Always use `gdrive mutate update` on these IDs (never upload into `notebooks_OLD_shared`).
- **Code snapshot on Drive:** `My Drive/Neon Riset/code/code.zip` (ID `1vvbEbUjKh8w8oczMiebLyS3-dyGBPSBY`).
- **Batch status (Theory Deep `@theorydeep`):** Batch 1 (`ep001`–`ep005`) and Batch 2 (`ep006`–`ep010`) are Colab-ready in git (`ep/003-jnsups`) and `code.zip`.

