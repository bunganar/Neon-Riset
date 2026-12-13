# EP004 — footage and image sources

Rules: `niche/NICHE.md` (public domain first; never TV news, other YouTubers' videos, film or documentary footage).
Downloaded on Colab by notebook B (`tools/download_footage.py`, then `tools/prep_footage.py` for the cuts below).
Library checked 2026-12-11: no Chicago clips yet. Cut times chosen from contact sheets of the actual files (CLOUD, 2026-12-11).

Not used on purpose: MWRD photos and videos (MWRD material, not public domain), Wikimedia Commons CC BY clips of Chicago
(uploads from other creators' YouTube channels), TV news footage of the 2023 and 2026 storms, Metro Manila TBM videos.

## Video

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| D01 | USACE B-roll "Chicago Harbor Lock Opening Day 2026" (Apr 15, 2026, 2:44): lock, skyline, gates, fireboat, tour boat | https://www.dvidshub.net/video/1002692/chicago-harbor-lock-opening-day-2026 ([file](https://d34w7g4gy10iej.cloudfront.net/video/2604/DOD_111630544/DOD_111630544.mp4)) | U.S. federal work (USACE), public domain | B1, B4, B32, B38, B40, B41, B41a, B47, B52, B57, B67, B70 | ✅ the lock used for reversals to Lake Michigan |
| D02 | USACE B-roll "Lockport Lock" (May 21, 2026, 6:07): Sanitary and Ship Canal, filling chamber, gates | https://www.dvidshub.net/video/1008623/lockport-lock ([file](https://d34w7g4gy10iej.cloudfront.net/video/2605/DOD_111737137/DOD_111737137.mp4)) | U.S. federal work (USACE), public domain | B3, B14, B14a, B15, B23, B29, B33a, B42, B49, B55, B59, B59a, B65, B68 | ✅ the canal that reversed the river |
| D03 | U.S. Coast Guard B-roll "Operation Fall Retrieve on Lake Michigan" (1:33): open lake, cutter | https://www.dvidshub.net/video/1029736/coast-guard-crews-conduct-operation-fall-retrieve-lake-michigan-b-roll ([file](https://d34w7g4gy10iej.cloudfront.net/video/2611/DOD_112146354/DOD_112146354.mp4)) | U.S. federal work (USCG), public domain | B9, B63 | 🟡 Lake Michigan, northern part (not Chicago) |
| N01 | "Clean Waters" (1945, 19 min): sewer outfalls, polluted shores, treatment plants | https://archive.org/details/0991_Clean_Waters_01_00_56_00 | Prelinger Archives (archive.org), public domain | B10, B10a, B11, B17, B19, B26, B34, B37, B45, B62 | 🟡 period illustration, not Chicago |
| N02 | Amateur film, Chicago World's Fair 1933 (13 min): lakefront, aerials of Chicago | https://archive.org/details/ChicagoW1933 | Public domain (archive.org licence mark) | B6, B13, B20 | ✅ Chicago, 1930s |
| A01 | "Severe Storm Erupts over Chicago" (CIRA/NOAA, June 14, 2022, satellite, no labels) | https://commons.wikimedia.org/wiki/File:Severe_Storm_Erupts_over_Chicago_(CIRA_2022-06-14_-_nolabels).webm | Public domain (NOAA) | B4 | ✅ storm over Chicago |
| A02 | "Lightning within Severe Storm near Chicago" (CIRA/NOAA, June 14, 2022, no labels) | https://commons.wikimedia.org/wiki/File:Lightning_within_Severe_Storm_near_Chicago_(CIRA_2022-06-14_-_nolabels).webm | Public domain (NOAA) | B59 | ✅ storm near Chicago |

## Cuts

2026-12-12: D01a, D01b, D01d, D01e and N01h were re-cut as D01k, D01m, D01n, D01p and N01q: the old cuts
crossed black gaps between shots in the source reels (QC found 0.9 to 2.4 s of black at seven points). (tools/prep_footage.py; start and length in seconds)

| Clip | Source | Start | Length | Beats |
|---|---|---|---|---|
| D01k | D01 | 11.7 | 10.7 | B1, B52, B70 (lock wall + skyline, chamber) |
| D01m | D01 | 59.6 | 19.5 | B47, B67 (fireboat in the lock) |
| D01c | D01 | 120 | 9 | B38, B41a (gates open, water) |
| D01n | D01 | 144 | 18.5 | B41 (tour boat leaves the lock) |
| D01p | D01 | 101.7 | 13.5 | B32, B57 (lock walkway and chamber) |
| D01f | D01 | 44.5 | 10 | B4, B40 (channel to the lake) |
| D02a | D02 | 20 | 18 | B23, B68 (water pouring into the chamber) |
| D02b | D02 | 100 | 40 | B3, B49, B59, B59a (white water) |
| D02c | D02 | 190 | 35 | B15, B29, B55 (gates and walls) |
| D02d | D02 | 300 | 18 | B14a, B42, B65 (the canal) |
| D02e | D02 | 40 | 30 | B14, B33a (canal above the lock) |
| N01b | N01 | 238 | 20 | B11 (outfall pipe) |
| N01c | N01 | 278 | 18 | B17 (polluted shore) |
| N01d | N01 | 518 | 22 | B10, B19, B37 (rushing foam) |
| N01e | N01 | 540 | 18 | B45 (plant buildings) |
| N01f | N01 | 818 | 18 | B26 (treatment basins) |
| N01q | N01 | 979.2 | 14.8 | B10a (settling tanks) |
| N01i | N01 | 1058 | 20 | B34, B62 (turbulent water) |
| N02a | N02 | 60 | 25 | B13 (lakefront and harbor) |
| N02b | N02 | 120 | 50 | B6, B20 (Chicago from the air) |

## Stills

None (stills share 0%).

## 3D models (Sculta, rendered in Remotion on Colab)

| File | Source | Beats |
|---|---|---|
| `remotion/public/ep004/shaft.glb` | `tools/sculta/ep004_shaft.sculta` (drop shaft + rock tunnel, schematic) | B24 |
| `remotion/public/test3d/tbm.glb` | `tools/sculta/tbm.sculta` (generic TBM, labelled "illustration") | B28 |

## Music

Kevin MacLeod (incompetech.com), CC BY 4.0; monetization allowed per https://incompetech.com/music/royalty-free/faq.html.
Credit in the description. Cues in edit/music.json.

| ID | Cue | Track | URL |
|---|---|---|---|
| M01 | from B1 | Ossuary 1 - A Beginning | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%201%20-%20A%20Beginning.mp3 |
| M02 | from B11 | Metaphysik | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Metaphysik.mp3 |
| M03 | from B27 | Lost Time | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lost%20Time.mp3 |
| M04 | from B50 | Ossuary 5 - Rest | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%205%20-%20Rest.mp3 |
| M05 | from B64 | Dreams Become Real | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dreams%20Become%20Real.mp3 |
