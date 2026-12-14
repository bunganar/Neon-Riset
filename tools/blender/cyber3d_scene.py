"""Headless Blender 4.2+ photorealistic 3D scene builder & GPU renderer for Theory Deep ("The Construct").

Called by render_episode_3d.py:
  blender -b --python-exit-code 1 --python tools/blender/cyber3d_scene.py -- \
      --mode globe --frames 360 --accent red --kill-switch 0 --samples 12 --out /tmp/frames/f_

Modes: globe | network | sandbox | isometric | monolith
Engine: Cycles GPU (OPTIX -> CUDA -> CPU fallback), AgX Medium High Contrast, denoised, 1920x1080 30 fps.
"""
import math
import sys
from pathlib import Path

import bpy
import mathutils


def parse_args():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    opt = {}
    i = 0
    while i < len(args):
        if args[i].startswith("--"):
            k = args[i].lstrip("-")
            if i + 1 < len(args) and not args[i + 1].startswith("--"):
                opt[k] = args[i + 1]
                i += 2
            else:
                opt[k] = True
                i += 1
        else:
            i += 1
    return opt


PALETTE = {
    "red": (0.92, 0.14, 0.14, 1.0),
    "teal": (0.14, 0.85, 0.84, 1.0),
    "blue": (0.22, 0.55, 0.98, 1.0),
}
CYAN = (0.14, 0.85, 0.84, 1.0)
DARK_SLATE = (0.018, 0.028, 0.042, 1.0)
OBSIDIAN = (0.010, 0.015, 0.022, 1.0)


def setup_scene(frames, samples, out_prefix):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.render.resolution_x = 1920
    s.render.resolution_y = 1080
    s.render.resolution_percentage = 100
    s.render.fps = 30
    s.frame_start = 1
    s.frame_end = max(1, frames)

    s.cycles.samples = samples
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = 0.03
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 4
    s.cycles.diffuse_bounces = 2
    s.cycles.glossy_bounces = 2
    s.cycles.transmission_bounces = 3
    s.cycles.transparent_max_bounces = 4
    s.cycles.sample_clamp_indirect = 4.0
    s.render.use_persistent_data = True
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGB"
    s.render.filepath = str(out_prefix)
    s.render.use_overwrite = False  # resume safely if interrupted

    # Color management: AgX cinematic dark contrast
    try:
        s.view_settings.view_transform = "AgX"
        s.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        s.view_settings.view_transform = "Filmic"
    s.view_settings.exposure = 0.25

    # GPU selection: try OPTIX first (fastest on T4), then CUDA, else CPU
    prefs = bpy.context.preferences.addons["cycles"].preferences
    gpu_found = False
    for dev_type in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = dev_type
            prefs.get_devices()
            gpus = [d for d in prefs.devices if d.type == dev_type]
            if gpus:
                for d in prefs.devices:
                    d.use = (d.type == dev_type)
                s.cycles.device = "GPU"
                if dev_type == "OPTIX":
                    # Colab T4 containers can run OptiX raytracing but lack the OptiX denoiser runtime;
                    # OpenImageDenoise avoids "Failed to create OptiX denoiser" while keeping GPU speed.
                    try:
                        s.cycles.denoiser = "OPENIMAGEDENOISE"
                    except Exception:
                        pass
                print(f"BLENDER_GPU: {dev_type} {[d.name for d in gpus]}")
                gpu_found = True
                break
        except Exception:
            continue
    if not gpu_found:
        s.cycles.device = "CPU"
        print("BLENDER_GPU: CPU fallback")

    # Dark moody obsidian world
    world = bpy.data.worlds.new("ConstructWorld")
    s.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.005, 0.009, 0.016, 1.0)
        bg.inputs[1].default_value = 1.0

    # Compositor subtle glare for glowing cyber accents
    s.use_nodes = True
    nt = s.node_tree
    nt.nodes.clear()
    rl = nt.nodes.new("CompositorNodeRLayers")
    glare = nt.nodes.new("CompositorNodeGlare")
    glare.glare_type = "FOG_GLOW"
    glare.quality = "MEDIUM"
    glare.threshold = 1.2
    glare.size = 7
    glare.mix = -0.35
    comp = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(rl.outputs["Image"], glare.inputs["Image"])
    nt.links.new(glare.outputs["Image"], comp.inputs["Image"])

    return s


def mat_principled(name, color, rough=0.35, metal=0.5, transmission=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = color
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if transmission > 0 and "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    elif transmission > 0 and "Transmission" in bsdf.inputs:
        bsdf.inputs["Transmission"].default_value = transmission
    return m


def mat_emissive(name, color, strength=6.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0, 0, 0, 1)
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = color
    elif "Emission" in bsdf.inputs:
        bsdf.inputs["Emission"].default_value = color
    if "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Strength"].default_value = strength
    return m


def add_studio_floor_and_lights(accent_rgba):
    # Reflective obsidian architectural floor
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -1.6))
    floor = bpy.context.active_object
    floor.name = "ObsidianFloor"
    floor.data.materials.append(mat_principled("FloorMat", (0.008, 0.013, 0.020, 1.0), rough=0.14, metal=0.65))

    # Subtle glowing floor grid lines
    grid_mat = mat_emissive("GridLine", (0.09, 0.22, 0.34, 1.0), strength=1.4)
    for k in range(-6, 7, 2):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(k * 1.2, 0, -1.595))
        lx = bpy.context.active_object
        lx.scale = (0.012, 14.0, 0.005)
        lx.data.materials.append(grid_mat)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, k * 1.2, -1.595))
        ly = bpy.context.active_object
        ly.scale = (14.0, 0.012, 0.005)
        ly.data.materials.append(grid_mat)

    # Key area light (cold blue-white)
    bpy.ops.object.light_add(type="AREA", location=(5.5, -5.0, 6.5))
    key = bpy.context.active_object
    key.data.energy = 320
    key.data.size = 4.5
    key.data.color = (0.68, 0.86, 1.0)
    key.rotation_euler = (math.radians(48), 0, math.radians(42))

    # Rim accent light
    bpy.ops.object.light_add(type="AREA", location=(-5.5, 4.5, 3.8))
    rim = bpy.context.active_object
    rim.data.energy = 260
    rim.data.size = 3.5
    rim.data.color = accent_rgba[:3]
    rim.rotation_euler = (math.radians(65), 0, math.radians(-135))

    # Overhead cyan fill strip
    bpy.ops.object.light_add(type="AREA", location=(0, 2.0, 7.5))
    top = bpy.context.active_object
    top.data.energy = 140
    top.data.shape = "RECTANGLE"
    top.data.size = 8.0
    top.data.size_y = 1.2
    top.data.color = (0.20, 0.82, 0.88)


def add_camera(frames, radius=7.6, height=2.5, target=(0, 0, 0.2), sweep=0.45):
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=target)
    tgt = bpy.context.active_object
    tgt.name = "CamTarget"

    bpy.ops.object.camera_add(location=(0, -radius, height))
    cam = bpy.context.active_object
    cam.name = "HeroCam"
    cam.data.lens = 42
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = tgt
    cam.data.dof.aperture_fstop = 4.0
    bpy.context.scene.camera = cam

    tr = cam.constraints.new(type="TRACK_TO")
    tr.target = tgt
    tr.track_axis = "TRACK_NEGATIVE_Z"
    tr.up_axis = "UP_Y"

    steps = 12
    for i in range(steps + 1):
        t = i / steps
        f = 1 + int(round(t * (frames - 1)))
        ang = -0.35 + t * sweep
        r = radius * (1.05 - 0.14 * t)
        cam.location = (math.sin(ang) * r, -math.cos(ang) * r, height - 0.35 * t)
        cam.keyframe_insert(data_path="location", frame=f)


def build_globe(frames, accent_rgba, kill_switch):
    bpy.ops.object.empty_add(location=(0, 0, 0.55))
    rig = bpy.context.active_object
    rig.rotation_euler = (0.18, 0, 0)
    rig.keyframe_insert("rotation_euler", frame=1)
    rig.rotation_euler = (0.18, 0, math.radians(75))
    rig.keyframe_insert("rotation_euler", frame=frames)

    # Obsidian core sphere
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=1.95, location=(0, 0, 0.55))
    core = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    core.data.materials.append(mat_principled("GlobeCore", (0.015, 0.025, 0.038, 1.0), rough=0.25, metal=0.75))
    core.parent = rig

    # Wireframe meridian shell
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=1.99, location=(0, 0, 0.55))
    wire = bpy.context.active_object
    mod = wire.modifiers.new("Wire", "WIREFRAME")
    mod.thickness = 0.012
    wire.data.materials.append(mat_emissive("GlobeWire", (0.12, 0.42, 0.62, 1.0), strength=2.2))
    wire.parent = rig

    # Glowing orbital rings
    ring_mat = mat_emissive("OrbitRing", CYAN, strength=4.0)
    for tilt in ((0.4, 0.2, 0), (-0.5, -0.3, 0.4)):
        bpy.ops.mesh.primitive_torus_add(major_radius=2.55, minor_radius=0.012, major_segments=64, location=(0, 0, 0.55))
        t_obj = bpy.context.active_object
        t_obj.rotation_euler = tilt
        t_obj.data.materials.append(ring_mat)
        t_obj.parent = rig

    # Fibonacci network nodes around globe
    lit_mat = mat_emissive("NodeLit", CYAN if kill_switch else accent_rgba, strength=9.0)
    alert_mat = mat_emissive("NodeAlert", accent_rgba, strength=9.0)
    for i in range(44):
        phi = math.acos(1 - (2 * (i + 0.5)) / 44)
        theta = math.pi * (1 + math.sqrt(5)) * i
        r = 2.02
        x = r * math.sin(phi) * math.cos(theta)
        y = r * math.sin(phi) * math.sin(theta)
        z = 0.55 + r * math.cos(phi)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.055, location=(x, y, z))
        n = bpy.context.active_object
        n.data.materials.append(lit_mat if (kill_switch and i % 2 == 0) else alert_mat)
        n.parent = rig
        # Pop-in animation
        start_f = max(1, int((i / 44) * frames * 0.65))
        n.scale = (0.15, 0.15, 0.15)
        n.keyframe_insert("scale", frame=1)
        n.keyframe_insert("scale", frame=start_f)
        n.scale = (1.1, 1.1, 1.1)
        n.keyframe_insert("scale", frame=min(frames, start_f + 12))

    add_camera(frames, radius=7.4, height=2.2, target=(0, 0, 0.55), sweep=0.45)


def build_network(frames, accent_rgba, kill_switch):
    rack_mat = mat_principled("RackBody", (0.02, 0.03, 0.045, 1.0), rough=0.22, metal=0.82)
    led_alert = mat_emissive("LedAlert", accent_rgba, strength=8.5)
    led_safe = mat_emissive("LedSafe", CYAN, strength=6.5)

    for gx in range(-3, 4):
        for gy in range(-3, 4):
            h = 0.85 + ((abs(gx * 7 + gy * 13) % 5) * 0.42)
            x, y = gx * 1.05, gy * 1.05
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -1.6 + h / 2))
            box = bpy.context.active_object
            box.scale = (0.48, 0.48, h)
            box.data.materials.append(rack_mat)

            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -1.6 + h + 0.03))
            cap = bpy.context.active_object
            cap.scale = (0.50, 0.50, 0.05)
            dist = math.hypot(gx, gy)
            cap.data.materials.append(led_safe if (kill_switch and dist > 2.2) else led_alert)

            # Vertical rise animation
            delay = int(dist * 10)
            cap.scale = (0.05, 0.05, 0.05)
            cap.keyframe_insert("scale", frame=1)
            cap.keyframe_insert("scale", frame=max(1, delay))
            cap.scale = (0.50, 0.50, 0.05)
            cap.keyframe_insert("scale", frame=min(frames, delay + 18))

    add_camera(frames, radius=8.5, height=3.8, target=(0, 0, 0.0), sweep=0.5)


def build_sandbox(frames, accent_rgba):
    glass = mat_principled("GlassVault", (0.10, 0.26, 0.38, 1.0), rough=0.06, metal=0.1, transmission=0.88)
    frame_mat = mat_emissive("VaultFrame", CYAN, strength=4.5)
    core_mat = mat_emissive("PayloadCore", accent_rgba, strength=10.0)

    bpy.ops.mesh.primitive_cube_add(size=2.6, location=(0, 0, 0.45))
    cube = bpy.context.active_object
    cube.data.materials.append(glass)
    cube.rotation_euler = (0.15, 0.1, 0)
    cube.keyframe_insert("rotation_euler", frame=1)
    cube.rotation_euler = (0.15, 0.1, math.radians(55))
    cube.keyframe_insert("rotation_euler", frame=frames)

    bpy.ops.mesh.primitive_cube_add(size=2.68, location=(0, 0, 0.45))
    cage = bpy.context.active_object
    mod = cage.modifiers.new("Wire", "WIREFRAME")
    mod.thickness = 0.035
    cage.data.materials.append(frame_mat)
    cage.parent = cube

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.82, location=(0, 0, 0.45))
    core = bpy.context.active_object
    core.data.materials.append(core_mat)
    core.rotation_euler = (0, 0, 0)
    core.keyframe_insert("rotation_euler", frame=1)
    core.rotation_euler = (math.radians(140), math.radians(210), 0)
    core.keyframe_insert("rotation_euler", frame=frames)

    bpy.ops.mesh.primitive_torus_add(major_radius=1.85, minor_radius=0.025, major_segments=64, location=(0, 0, 0.45))
    ring = bpy.context.active_object
    ring.data.materials.append(frame_mat)
    ring.rotation_euler = (0.4, 0, 0)
    ring.keyframe_insert("rotation_euler", frame=1)
    ring.rotation_euler = (0.4, math.radians(180), math.radians(90))
    ring.keyframe_insert("rotation_euler", frame=frames)

    add_camera(frames, radius=7.2, height=2.1, target=(0, 0, 0.45), sweep=0.45)


def build_isometric(frames, accent_rgba):
    bldg_mat = mat_principled("IsoBuilding", (0.025, 0.038, 0.055, 1.0), rough=0.28, metal=0.65)
    trim_red = mat_emissive("IsoRed", accent_rgba, strength=7.0)
    trim_cyan = mat_emissive("IsoCyan", CYAN, strength=5.0)
    blocks = [
        (-2.1, -0.7, 1.6, 1.3, 1.3),
        (0.0, -0.2, 2.0, 1.6, 2.2),
        (2.1, 0.5, 1.5, 1.4, 1.6),
        (-1.1, 1.5, 1.4, 1.2, 1.0),
        (1.3, -1.8, 1.3, 1.2, 1.1),
        (-2.6, 1.6, 1.0, 1.0, 0.8),
        (2.5, -1.5, 1.1, 1.0, 1.2),
    ]
    for i, (x, y, w, d, h) in enumerate(blocks):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -1.6 + h / 2))
        b = bpy.context.active_object
        b.scale = (w, d, h)
        b.data.materials.append(bldg_mat)

        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, -1.6 + h / 2))
        cage = bpy.context.active_object
        cage.scale = (w + 0.04, d + 0.04, h + 0.04)
        mod = cage.modifiers.new("Wire", "WIREFRAME")
        mod.thickness = 0.022
        cage.data.materials.append(trim_red if i < 4 else trim_cyan)

    add_camera(frames, radius=8.6, height=4.4, target=(0, 0, -0.2), sweep=0.42)


def build_monolith(frames, accent_rgba):
    slab_mat = mat_principled("MonolithGlass", (0.014, 0.022, 0.034, 1.0), rough=0.12, metal=0.88)
    bar_red = mat_emissive("BarRed", accent_rgba, strength=9.0)
    bar_cyan = mat_emissive("BarCyan", CYAN, strength=6.5)

    for i, x in enumerate((-2.3, 0.0, 2.3)):
        y = abs(x) * 0.25
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, 0.35))
        s = bpy.context.active_object
        s.scale = (1.65, 0.16, 2.65)
        s.rotation_euler = (0, 0, -x * 0.09)
        s.data.materials.append(slab_mat)

        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y - 0.09, 1.48))
        bar = bpy.context.active_object
        bar.scale = (1.42, 0.04, 0.09)
        bar.rotation_euler = (0, 0, -x * 0.09)
        bar.data.materials.append(bar_red if i == 1 else bar_cyan)

        # Gentle floating hover
        s.keyframe_insert("location", frame=1)
        bar.keyframe_insert("location", frame=1)
        s.location.z += 0.18 * (1 if i == 1 else -1)
        bar.location.z += 0.18 * (1 if i == 1 else -1)
        s.keyframe_insert("location", frame=max(2, frames // 2))
        bar.keyframe_insert("location", frame=max(2, frames // 2))
        s.location.z = 0.35
        bar.location.z = 1.48
        s.keyframe_insert("location", frame=frames)
        bar.keyframe_insert("location", frame=frames)

    add_camera(frames, radius=7.4, height=1.6, target=(0, 0, 0.35), sweep=0.35)


def main():
    opt = parse_args()
    mode = str(opt.get("mode", "globe"))
    frames = int(opt.get("frames", 300))
    accent = str(opt.get("accent", "red"))
    kill_switch = str(opt.get("kill-switch", "0")) in ("1", "true", "True")
    samples = int(opt.get("samples", 12))
    out_prefix = opt.get("out", "/tmp/frames/f_")
    Path(out_prefix).parent.mkdir(parents=True, exist_ok=True)

    accent_rgba = PALETTE.get(accent, PALETTE["red"])
    setup_scene(frames, samples, out_prefix)
    add_studio_floor_and_lights(accent_rgba)

    if mode == "globe":
        build_globe(frames, accent_rgba, kill_switch)
    elif mode == "network":
        build_network(frames, accent_rgba, kill_switch)
    elif mode == "sandbox":
        build_sandbox(frames, accent_rgba)
    elif mode == "isometric":
        build_isometric(frames, accent_rgba)
    elif mode == "monolith":
        build_monolith(frames, accent_rgba)
    else:
        build_network(frames, accent_rgba, kill_switch)

    try:
        bpy.ops.render.render(animation=True)
    except RuntimeError as exc:
        if "denoiser" not in str(exc).lower():
            raise
        print(f"BLENDER_DENOISER_FALLBACK: {exc}; switching to OPENIMAGEDENOISE")
        s = bpy.context.scene
        try:
            s.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            s.cycles.use_denoising = False
        bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
