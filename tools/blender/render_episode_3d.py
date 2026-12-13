"""Render all <Cyber3D ... /> shots of an episode using Blender 4.2 GPU (Cycles OptiX/CUDA) + crisp HUD overlay.

Run:
  python3 -I tools/blender/render_episode_3d.py ep001 /content/work/episodes/ep001/renders/remotion

Env:
  BLENDER_BIN      path to blender binary (default: "blender")
  BLENDER_SAMPLES  Cycles GPU samples per frame (default: 12)
  BLENDER_FPS_STEP render every Nth frame in Blender and hold to 30fps (default: 1; set 2 for 15fps->30fps 2x speedup)
  SKIP_EXISTING=1  skip shots already present in outDir
  COPY_TO=<dir>    copy each finished .mp4 to Drive at once (safe resume)
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path


def parse_cyber3d_shots(scenes_tsx: Path):
    """Extract [id, props] for every <Cyber3D ... /> entry in remotion/src/epNNN/scenes.tsx."""
    text = scenes_tsx.read_text(encoding="utf-8")
    # Resolve simple const strings (e.g., const NAO = "...";)
    consts = dict(re.findall(r'const\s+([A-Z0-9_]+)\s*=\s*"([^"]*)";', text))
    shots = []
    pat = re.compile(r'\["(b\d+[a-z]?)"\s*,\s*\(\)\s*=>\s*<Cyber3D\s+(.*?)\s*/>\s*\]', re.DOTALL)
    for m in pat.finditer(text):
        bid, attr_str = m.group(1), m.group(2)
        props = {}
        for am in re.finditer(r'(\w+)=(?:"([^"]*)"|\{([^}]*)\})', attr_str):
            k = am.group(1)
            if am.group(2) is not None:
                props[k] = am.group(2)
            else:
                val = am.group(3).strip()
                if val in consts:
                    props[k] = consts[val]
                elif val.startswith("`") and val.endswith("`"):
                    s = val[1:-1]
                    for ck, cv in consts.items():
                        s = s.replace("${" + ck + "}", cv)
                    props[k] = s
                else:
                    props[k] = val
        if re.search(r'\bkillSwitch\b', attr_str) and "killSwitch" not in props:
            props["killSwitch"] = "true"
        shots.append((bid, props))
    return shots


def render_hud_png(props: dict, out_png: Path):
    """Draw Netflix-style Theory Deep translucent HUD overlay (1920x1080 RGBA PNG) using Pillow."""
    from PIL import Image, ImageDraw, ImageFont

    W, H = 1920, 1080
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Subtle bottom gradient band for legibility
    for y in range(H - 360, H):
        alpha = int(195 * ((y - (H - 360)) / 360) ** 1.3)
        draw.line([(0, y), (W, y)], fill=(8, 12, 18, alpha))
    # Subtle top gradient band
    for y in range(0, 170):
        alpha = int(135 * (1 - y / 170) ** 1.4)
        draw.line([(0, y), (W, y)], fill=(8, 12, 18, alpha))

    def load_font(size, bold=False):
        cands = (
            ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"]
            if bold else
            ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"]
        )
        for p in cands:
            if Path(p).exists():
                return ImageFont.truetype(p, size)
        return ImageFont.load_default()

    accent_hex = {"red": (229, 57, 53, 255), "teal": (53, 214, 208, 255), "blue": (78, 154, 241, 255)}.get(
        props.get("accent", "red"), (229, 57, 53, 255)
    )

    f_kicker = load_font(24, bold=True)
    f_title = load_font(62, bold=True)
    f_sub = load_font(30, bold=False)
    f_call = load_font(34, bold=True)
    f_csub = load_font(22, bold=False)
    f_src = load_font(19, bold=False)

    # Top-left kicker + accent bar
    kicker = props.get("kicker", "")
    if kicker:
        draw.rectangle([90, 74, 98, 108], fill=accent_hex)
        draw.text((114, 77), kicker.upper(), font=f_kicker, fill=(190, 215, 232, 235))

    # Bottom-left title + subtitle
    title = props.get("title", "")
    sub = props.get("sub", "")
    if title:
        draw.text((90, H - 235), title, font=f_title, fill=(244, 248, 252, 255))
    if sub:
        draw.text((90, H - 155), sub, font=f_sub, fill=(195, 212, 226, 230))

    # Top-right callout card
    callout = props.get("callout", "")
    callout_sub = props.get("calloutSub", "")
    if callout:
        card_w = max(440, min(680, len(callout) * 23 + 80))
        x0, y0, x1, y1 = W - 90 - card_w, 66, W - 90, 186
        draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=(10, 16, 24, 205), outline=(*accent_hex[:3], 180), width=2)
        draw.rectangle([x0, y0, x0 + 6, y1], fill=accent_hex)
        draw.text((x0 + 24, y0 + 20), callout, font=f_call, fill=(245, 250, 255, 255))
        if callout_sub:
            draw.text((x0 + 24, y0 + 70), callout_sub[:64], font=f_csub, fill=(175, 200, 218, 230))

    # Bottom-left source attribution
    src = props.get("source", "")
    if src:
        draw.text((90, H - 62), src[:125], font=f_src, fill=(155, 175, 195, 210))

    img.save(out_png)


def main():
    if len(sys.argv) < 3:
        sys.exit("Usage: render_episode_3d.py <epNNN> <outDir>")
    ep = sys.argv[1]
    out_dir = Path(sys.argv[2]).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    root = Path(__file__).resolve().parent.parent.parent
    scenes_tsx = root / "remotion" / "src" / ep / "scenes.tsx"
    dur_json = root / "remotion" / "src" / ep / "durations.json"
    if not scenes_tsx.exists():
        print(f"No scenes.tsx for {ep}, skipping Blender 3D")
        return

    durations = json.loads(dur_json.read_text(encoding="utf-8")) if dur_json.exists() else {}
    shots = parse_cyber3d_shots(scenes_tsx)
    if not shots:
        print(f"No Cyber3D shots in {ep}")
        return

    blender_bin = os.environ.get("BLENDER_BIN", "blender")
    samples = str(os.environ.get("BLENDER_SAMPLES", "12"))
    fps_step = max(1, int(os.environ.get("BLENDER_FPS_STEP", "2")))  # 2 = 15fps native -> 30fps (2x faster, smooth drift)
    skip_existing = bool(os.environ.get("SKIP_EXISTING"))
    copy_to = Path(os.environ["COPY_TO"]) if os.environ.get("COPY_TO") else None
    scene_py = Path(__file__).resolve().parent / "cyber3d_scene.py"

    print(f"BLENDER {ep}: {len(shots)} 3D shots (samples={samples}, step={fps_step})")
    for bid, props in shots:
        comp_id = f"{ep}-{bid}"
        out_mp4 = out_dir / f"{comp_id}.mp4"
        if skip_existing and out_mp4.exists():
            print(f"SKIP_BLENDER {comp_id}")
            continue
        t0 = time.time()
        total_frames = max(30, int(durations.get(bid, 300)))
        render_frames = max(15, (total_frames + fps_step - 1) // fps_step)
        in_fps = 30.0 / fps_step

        with tempfile.TemporaryDirectory(prefix=f"bl_{comp_id}_") as td:
            tdp = Path(td)
            frames_dir = tdp / "frames"
            frames_dir.mkdir()
            hud_png = tdp / "hud.png"
            render_hud_png(props, hud_png)

            cmd = [
                blender_bin, "-b", "--python-exit-code", "1",
                "--python", str(scene_py), "--",
                "--mode", props.get("mode", "network"),
                "--frames", str(render_frames),
                "--accent", props.get("accent", "red"),
                "--kill-switch", "1" if props.get("killSwitch") else "0",
                "--samples", samples,
                "--out", str(frames_dir / "f_"),
            ]
            subprocess.run(cmd, check=True)

            # Encode Blender frames + HUD overlay -> 1920x1080 30fps MP4
            tmp_mp4 = out_dir / f"{comp_id}.part.mp4"
            ff_cmd = [
                "ffmpeg", "-y", "-loglevel", "error",
                "-framerate", f"{in_fps:.4f}",
                "-i", str(frames_dir / "f_%04d.png"),
                "-i", str(hud_png),
                "-filter_complex", "[0:v][1:v]overlay=0:0,fps=30,format=yuv420p",
                "-frames:v", str(total_frames),
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                "-an", str(tmp_mp4),
            ]
            subprocess.run(ff_cmd, check=True)
            tmp_mp4.rename(out_mp4)

        if copy_to:
            copy_to.mkdir(parents=True, exist_ok=True)
            dst = copy_to / out_mp4.name
            shutil.copy2(out_mp4, f"{dst}.part")
            os.replace(f"{dst}.part", dst)
        print(f"BLENDER_RENDERED {comp_id} ({props.get('mode')}) {total_frames}f {time.time() - t0:.0f}s", flush=True)


if __name__ == "__main__":
    main()
