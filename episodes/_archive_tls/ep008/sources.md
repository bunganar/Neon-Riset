# EP008 — footage and image sources

Rules: `niche/NICHE.md`. Downloaded on Colab by notebook B. USGS time-lapses are U.S. federal works (public domain,
"Sources/Usage: Public Domain" on each usgs.gov page). River clips are own-work Commons uploads (credited).

## Video

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| U01 | USGS "Elwha Dam timelapse" (0:48) | https://usgs-ocapsv2-public-output-media.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/video/Elwha_Dam_timelapse/MP4/Elwha_Dam_timelapse.mp4 (page: https://www.usgs.gov/media/videos/elwha-dam-timelapse) | Public domain (USGS) | B2, B11, B25, B27 | ✅ Elwha Dam removal |
| U02 | USGS "Glines Canyon timelapse" (2:10) | https://usgs-ocapsv2-public-output-media.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/video/Glines_Canyon_timelapse/MP4/Glines_Canyon_timelapse.mp4 (page: https://www.usgs.gov/media/videos/glines-canyon-timelapse) | Public domain (USGS) | B1, B30, B31, B41 | ✅ Glines Canyon Dam removal |
| U03 | USGS "Lower Lake Mills from Glines Canyon Dam timelapse" (1:03) | https://usgs-ocapsv2-public-output-media.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/video/Lower_Lake_Mills_from_Glines_Canyon_Dam_timelapse/MP4/Lower_Lake_Mills_from_Glines_Canyon_Dam_timelapse.mp4 (page: https://www.usgs.gov/media/videos/lower-lake-mills-glines-canyon-dam-timelapse) | Public domain (USGS) | B12, B19, B34 | ✅ Lake Mills draining |
| U04 | USGS "Elwha River mouth virtual flyover and timelapse" (2:35) | https://usgs-ocapsv2-public-output-media.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/media/video/Elwha_River_Mouth_virtual_flyover_and_timelapse/MP4/Elwha_River_Mouth_virtual_flyover_and_timelapse.mp4 (page: https://www.usgs.gov/media/videos/elwha-river-mouth-virtual-flyover-and-timelapse) | Public domain (USGS) | B24, B32 | ✅ river mouth and delta |
| V01 | "Elwha River 2022 by Madison Falls" (4K, 2:31) | https://commons.wikimedia.org/wiki/File:Elwha_River_2022_by_Madison_Falls.webm | CC BY-SA 4.0 (credit per file page) | B4, B6, B15, B21, B39 | ✅ the Elwha today |
| V02 | "Elwha River 5482" (0:42) | https://commons.wikimedia.org/wiki/File:Elwha_River_5482.ogg | CC BY-SA 4.0 (credit per file page) | B8, B17, B37 | ✅ the Elwha |

## Cuts

2026-12-12: U01a-U04a start at 3.5 s and U01b, U02c, U03b end earlier: the USGS files open with 3.3 s of black
and have black gaps (ffmpeg blackdetect) that the first cuts crossed. (seconds; time-lapse cut points not previewed, check at review)

| Clip | Source | Start | Length | Beats |
|---|---|---|---|---|
| U01a | U01 | 3.5 | 20.5 | B2, B25 |
| U01b | U01 | 24 | 20.2 | B11, B27 |
| U02a | U02 | 3.5 | 41.5 | B1, B41 |
| U02b | U02 | 45 | 40 | B30 |
| U02c | U02 | 88 | 38.7 | B31 |
| U03a | U03 | 3.5 | 28.5 | B12, B34 |
| U03b | U03 | 32 | 27.6 | B19 |
| U04a | U04 | 3.5 | 56.5 | B24 |
| U04b | U04 | 70 | 80 | B32 |
| V01a | V01 | 5 | 40 | B4, B21 |
| V01b | V01 | 50 | 40 | B6, B39 |
| V01c | V01 | 100 | 40 | B15 |
| V02a | V02 | 0 | 20 | B8, B37 |
| V02b | V02 | 21 | 20 | B17 |

## Stills

None.

## 3D models (Sculta, rendered in Remotion on Colab)

| File | Source | Beats |
|---|---|---|
| `remotion/public/ep008/glines.glb` | `tools/sculta/ep008_glines.sculta` (notched dam in a canyon, schematic) | B28, B29 |

## Music

Kevin MacLeod (incompetech.com), CC BY 4.0.

| ID | Cue | Track | URL |
|---|---|---|---|
| M01 | from B1 | Ossuary 1 - A Beginning | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%201%20-%20A%20Beginning.mp3 |
| M02 | from B9 | Metaphysik | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Metaphysik.mp3 |
| M03 | from B18 | Lost Time | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lost%20Time.mp3 |
| M04 | from B25 | Ossuary 5 - Rest | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%205%20-%20Rest.mp3 |
| M05 | from B32 | Dreams Become Real | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dreams%20Become%20Real.mp3 |
