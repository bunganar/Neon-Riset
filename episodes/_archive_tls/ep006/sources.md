# EP006 — footage and image sources

Rules: `niche/NICHE.md`. Downloaded on Colab by notebook B. Few free moving images of the Seattle tunnel project exist
(WSDOT's own photos and videos are not public domain; news footage is not allowed). This episode uses U.S. military
public-domain B-roll of Seattle (DVIDS), Commons photographs (credited), and Sculta 3D models.

## Video

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| D01 | "Time lapse b-roll in Seattle" (DVIDS, 2:33) | https://www.dvidshub.net/video/747045/time-lapse-b-roll-seattle ([file](https://d34w7g4gy10iej.cloudfront.net/video/2004/DOD_107765789/DOD_107765789-1024x576-1769k.mp4)) | U.S. federal work, public domain | B1, B8, B8b, B17, B21, B31, B36, B44 | ✅ Seattle |
| D02 | "B-Roll of Seattle Seafair Parade of Ships 2017" (DVIDS, 1:12): Elliott Bay and the waterfront | https://www.dvidshub.net/video/541564/b-roll-seattle-seafair-parade-ships-2017 ([file](https://d34w7g4gy10iej.cloudfront.net/video/1708/DOD_104673109/DOD_104673109.mp4)) | U.S. federal work, public domain | B3, B6a, B6d, B11, B23, B33, B38, B41, B48 | ✅ Seattle waterfront, 2017 |


## Video — Pixabay (added 2026-12-12 to raise the footage share)

Found with tools/stock_search.py; previews checked; no AI-generated or CGI clips. Generic b-roll only: the on-screen text carries the fact, the narration names the real place.

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| P01 | Seattle skyline at dusk (Pixabay #176991, 15 s, 1920 px, by MAURICIO_BR) | https://pixabay.com/videos/id-176991/ ([file](https://cdn.pixabay.com/video/2023/08/20/176991-856259248_large.mp4)) | Pixabay Content License (free, no credit required) | B6b | generic b-roll under an on-screen fact |
| P02 | Seattle freeway from the air (Pixabay #37010, 11 s, 1920 px, by wildeva1960) | https://pixabay.com/videos/id-37010/ ([file](https://cdn.pixabay.com/video/2020/04/23/37010-413208238_large.mp4)) | Pixabay Content License (free, no credit required) | B6c | generic b-roll under an on-screen fact |
| P03 | An urban excavation site (illustrative) (Pixabay #52890, 30 s, 1920 px, by LadislavBur) | https://pixabay.com/videos/id-52890/ ([file](https://cdn.pixabay.com/video/2020/10/19/52890-471156119_medium.mp4)) | Pixabay Content License (free, no credit required) | B9c | generic b-roll under an on-screen fact |
| P04 | A city construction site from above (illustrative) (Pixabay #199375, 26 s, 2560 px, by LadislavBur) | https://pixabay.com/videos/id-199375/ ([file](https://cdn.pixabay.com/video/2024/02/05/199375-910162314_medium.mp4)) | Pixabay Content License (free, no credit required) | B22 | generic b-roll under an on-screen fact |
| P05 | A county courthouse at dusk (illustrative) (Pixabay #72883, 41 s, 2560 px, by Sapphoto) | https://pixabay.com/videos/id-72883/ ([file](https://cdn.pixabay.com/video/2021/05/02/72883-545276927_medium.mp4)) | Pixabay Content License (free, no credit required) | B40 | generic b-roll under an on-screen fact |

## Cuts (seconds)

| Clip | Source | Start | Length | Beats |
|---|---|---|---|---|
| D01a | D01 | 5 | 45 | B1, B21, B44 |
| D01b | D01 | 55 | 45 | B8, B31 |
| D01c | D01 | 105 | 45 | B8b, B17, B36 |
| D02a | D02 | 3 | 30 | B3, B6d, B23, B38, B41 |
| D02b | D02 | 36 | 34 | B6a, B11, B33, B48 |

## Stills (each moves, ≤ 6 s, never two in a row)

| ID | Content | URL | Licence | Beats |
|---|---|---|---|---|
| S01 | "Bertha TBM retrieval site" | https://commons.wikimedia.org/wiki/File:Bertha_TBM_retrieval_site.jpg | CC BY-SA 2.0 (credit per file page) | B30 |
| S02 | "Alaskan Way Viaduct demolition, 2019" | https://commons.wikimedia.org/wiki/File:Alaskan_Way_Viaduct_demolition,_2019_(52704923489).jpg | CC BY 2.0 (credit per file page) | spare |
| S03 | "Highway 99 tunnel south portal by stadiums" | https://commons.wikimedia.org/wiki/File:Highway_99_tunnel_south_portal_by_stadiums.jpg | CC BY-SA 4.0 (credit per file page) | B37, B47 |
| S04 | "Alaskan Way Viaduct Replacement Project, 2011-06" | https://commons.wikimedia.org/wiki/File:Alaskan_Way_Viaduct_Replacement_Project,_2011-06_(9018392666).jpg | CC0 | B6 |
| S05 | "Alaskan way tunnel" | https://commons.wikimedia.org/wiki/File:Alaskan_way_tunnel.jpg | Public domain | B14 |

## 3D models (Sculta, rendered in Remotion on Colab)

| File | Source | Beats |
|---|---|---|
| `remotion/public/test3d/tbm.glb` | `tools/sculta/tbm.sculta` (generic TBM, labelled "illustration, not Bertha") | B2, B13, B19 |
| `remotion/public/ep006/pipe.glb` | `tools/sculta/ep006_pipe.sculta` (TBM front and a vertical steel pipe, schematic) | B25, B27 |

## Music

Kevin MacLeod (incompetech.com), CC BY 4.0.

| ID | Cue | Track | URL |
|---|---|---|---|
| M01 | from B1 | Ossuary 1 - A Beginning | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%201%20-%20A%20Beginning.mp3 |
| M02 | from B12 | Metaphysik | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Metaphysik.mp3 |
| M03 | from B25 | Lost Time | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lost%20Time.mp3 |
| M04 | from B39 | Ossuary 5 - Rest | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%205%20-%20Rest.mp3 |
| M05 | from B44 | Dreams Become Real | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dreams%20Become%20Real.mp3 |
