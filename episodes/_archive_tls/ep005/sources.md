# EP005 — footage and image sources

Rules: `niche/NICHE.md`. Downloaded on Colab by notebook B. Few public-domain moving images of the Forth Bridge exist;
this episode leans on Sculta 3D models and period photographs (stills ≤ 15%, never two in a row). CC BY / BY-SA clips are
own-work uploads by their photographers (not YouTube channels) and are credited in the description.
Not used: BBC archive clips, TV news, YouTube compilations on archive.org, Crown-copyright Evelyn Carey plates (NRS).

## Video

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| V01 | "Forth Bridge - AIVR video data" (cab-view crossing, 1080p, 2:10) | https://commons.wikimedia.org/wiki/File:Forth_Bridge_-_AIVR_video_data.webm | CC BY 3.0 (credit per file page) | B1, B33, B38, B48, B56, B66 | ✅ Forth Bridge |
| V02 | "Over the Forth Bridge: Northwards" (Tom Parnell, 720p) | https://archive.org/download/Flickr-5872828217/Over_the_Forth_Bridge_-_Northwards-5872828217.mov | CC BY-SA 2.0, Tom Parnell | B4, B19, B45, B58 | ✅ Forth Bridge |
| V03 | "Over the Forth Bridge: Southwards" (Tom Parnell, 720p) | https://archive.org/download/Flickr-5872903263/Over_the_Forth_Bridge_-_Southwards-5872903263.mov | CC BY-SA 2.0, Tom Parnell | B13, B31, B50, B60 | ✅ Forth Bridge |
| V04 | "Over the Forth Bridge: Southwards MkII" (Tom Parnell) | https://archive.org/download/Flickr-14877143865/Over_the_Forth_Bridge_-_Southwards_MkII-14877143865.mov | CC BY-SA 2.0, Tom Parnell | B14, B42, B52 | ✅ Forth Bridge |
| V05 | "Train crossing Tay Bridge (June 2019)" | https://commons.wikimedia.org/wiki/File:Train_crossing_Tay_Bridge_(June_2019).webm | CC BY-SA 4.0 (credit per file page) | B6, B11, B17, B28, B62 | ✅ today's Tay Bridge |


## Video — Pixabay (added 2026-12-12 to raise the footage share)

Found with tools/stock_search.py; previews checked; no AI-generated or CGI clips. Generic b-roll only: the on-screen text carries the fact, the narration names the real place.

| ID | Content | URL | Licence | Beats | Match |
|---|---|---|---|---|---|
| P01 | Stormy sea under a low sky (Pixabay #200244, 29 s, 2560 px, by harrisonmiller) | https://pixabay.com/videos/id-200244/ ([file](https://cdn.pixabay.com/video/2024/02/12/200244-912370046_medium.mp4)) | Pixabay Content License (free, no credit required) | B16a | generic b-roll under an on-screen fact |
| P02 | Waves breaking on a grey shore (Pixabay #201766, 18 s, 2560 px, by JoshuaWoroniecki) | https://pixabay.com/videos/id-201766/ ([file](https://cdn.pixabay.com/video/2024/02/24/201766-916357972_medium.mp4)) | Pixabay Content License (free, no credit required) | B24 | generic b-roll under an on-screen fact |
| P03 | Storm waves on a rocky coast (Pixabay #214942, 30 s, 2560 px, by Kanenori) | https://pixabay.com/videos/id-214942/ ([file](https://cdn.pixabay.com/video/2024/06/02/214942_medium.mp4)) | Pixabay Content License (free, no credit required) | B27 | generic b-roll under an on-screen fact |
| P04 | A steel truss railway bridge at dusk (illustrative) (Pixabay #165003, 55 s, 1920 px, by WN79) | https://pixabay.com/videos/id-165003/ ([file](https://cdn.pixabay.com/video/2023/05/29/165003-831362593_large.mp4)) | Pixabay Content License (free, no credit required) | B29 | generic b-roll under an on-screen fact |
| P05 | A steelworks (illustrative) (Pixabay #10447, 51 s, 1920 px, by 2427999) | https://pixabay.com/videos/id-10447/ ([file](https://cdn.pixabay.com/video/2017/07/03/10447-224712880_large.mp4)) | Pixabay Content License (free, no credit required) | B39 | generic b-roll under an on-screen fact |
| P06 | A smith working hot iron on an anvil (illustrative) (Pixabay #144317, 32 s, 1920 px, by Nightwolfone) | https://pixabay.com/videos/id-144317/ ([file](https://cdn.pixabay.com/video/2022/12/26/144317-784384601_large.mp4)) | Pixabay Content License (free, no credit required) | B47 | generic b-roll under an on-screen fact |
| P07 | Fog over the Firth of Forth at Queensferry (Pixabay #293116, 21 s, 2560 px, by 46031972) | https://pixabay.com/videos/id-293116/ ([file](https://cdn.pixabay.com/video/2025/07/23/293116_medium.mp4)) | Pixabay Content License (free, no credit required) | B49 | generic b-roll under an on-screen fact |
| P08 | A steam train crossing open country (illustrative) (Pixabay #163900, 14 s, 1920 px, by AndyWolares) | https://pixabay.com/videos/id-163900/ ([file](https://cdn.pixabay.com/video/2023/05/20/163900-828705305_large.mp4)) | Pixabay Content License (free, no credit required) | B53 | generic b-roll under an on-screen fact |

## Cuts (start and length in seconds; tools/prep_footage.py)

| Clip | Source | Start | Length | Beats |
|---|---|---|---|---|
| V01a | V01 | 10 | 18 | B1, B48 |
| V01b | V01 | 40 | 18 | B33, B56 |
| V01c | V01 | 72 | 18 | B38, B66 |
| V02a | V02 | 5 | 18 | B4, B58 |
| V02b | V02 | 30 | 18 | B19 |
| V02c | V02 | 56 | 18 | B45 |
| V03a | V03 | 5 | 18 | B13, B50 |
| V03b | V03 | 40 | 18 | B31, B60 |
| V04a | V04 | 5 | 18 | B14, B42 |
| V04b | V04 | 40 | 18 | B52 |
| V05a | V05 | 2 | 18 | B6, B17, B62 |
| V05b | V05 | 26 | 18 | B11, B28 |

## Stills (public domain; each moves, ≤ 6 s, never two in a row)

| ID | Content | URL | Licence | Beats |
|---|---|---|---|---|
| S01 | "Catastrophe du pont sur le Tay - 1879", illustration | https://commons.wikimedia.org/wiki/File:Catastrophe_du_pont_sur_le_Tay_-_1879_-_Illustration.jpg | Public domain | B3, B64 |
| S02 | "Fallen girders, Tay Bridge" (1880) | https://commons.wikimedia.org/wiki/File:Fallen_girders,_Tay_Bridge.jpg | Public domain | B9 |
| S03 | "Tay Bridge from north" (before the collapse) | https://commons.wikimedia.org/wiki/File:Tay_Bridge_from_north.jpg | Public domain | B23 |
| S04 | "Large girders, Tay Bridge" | https://commons.wikimedia.org/wiki/File:Large_girders,_Tay_Bridge.jpg | Public domain | B25, B26b |
| S05 | "Forth Bridge - Fife cantilever, showing arrangement of platforms for construction of struts and ties" | https://commons.wikimedia.org/wiki/File:Forth_Bridge_-_Fife_cantilever,_showing_arrangement_of_platforms_for_construction_of_struts_and_ties.jpg | Public domain | B52a |

## 3D models (Sculta, rendered in Remotion on Colab)

| File | Source | Beats |
|---|---|---|
| `remotion/public/ep005/tay.glb` | `tools/sculta/ep005_tay.sculta` (high girders on iron piers, schematic) | B7, B9a, B15, B26, B26a |
| `remotion/public/ep005/forth.glb` | `tools/sculta/ep005_forth.sculta` (one double cantilever, schematic) | B36, B40, B55 |

## Music

Kevin MacLeod (incompetech.com), CC BY 4.0; monetization allowed per https://incompetech.com/music/royalty-free/faq.html.

| ID | Cue | Track | URL |
|---|---|---|---|
| M01 | from B1 | Ossuary 1 - A Beginning | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%201%20-%20A%20Beginning.mp3 |
| M02 | from B12 | Metaphysik | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Metaphysik.mp3 |
| M03 | from B25 | Lost Time | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lost%20Time.mp3 |
| M04 | from B38 | Ossuary 5 - Rest | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ossuary%205%20-%20Rest.mp3 |
| M05 | from B58 | Dreams Become Real | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dreams%20Become%20Real.mp3 |
