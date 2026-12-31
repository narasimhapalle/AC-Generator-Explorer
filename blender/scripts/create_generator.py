"""
AC Generator Explorer - Procedural 3D Model Builder for Blender 5.x
Creates a museum-grade, scientifically accurate Class 10 AC Generator
with separate named components, realistic PBR materials, and clean
hierarchical pivots for interactive Three.js animation.

Coordinate convention (Blender Z-up, exported to glTF Y-up):
  X: Left (-X, North Pole) to Right (+X, South Pole)
  Y: Front (-Y, External Circuit / Bulb / Slip Rings) to Back (+Y, Crank / Turbine)
  Z: Vertical Up (Base top surface Z = 0.0, Shaft axis Z = 1.45)

Safe for Blender MCP: never calls read_factory_settings().
"""

import os
import math
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
PROJECT_DIR = r"D:\eclipsworkspace\AC-Generator-Explorer"
BLEND_PATH = os.path.join(PROJECT_DIR, "blender", "ac_generator.blend")
GLB_PATH = os.path.join(PROJECT_DIR, "public", "models", "ac_generator.glb")

SHAFT_Z = 1.45
POLE_CENTER_Y = 0.15
POLE_LEN = 1.48
POLE_INNER_R = 1.05
SR1_Y = -1.04
SR2_Y = -1.54
SR_OUTER_R = 0.31
SR_INNER_R = 0.175
SR_WIDTH = 0.17
FRONT_BEARING_Y = -2.02
REAR_BEARING_Y = 1.44
CRANK_Y = 2.04
CIRCUIT_Y = -2.88


# ---------------------------------------------------------------------------
# Scene reset (MCP-safe)
# ---------------------------------------------------------------------------
def reset_scene_for_project():
    """Switch to a fresh blend file path and clear old scene contents safely."""
    os.makedirs(os.path.dirname(BLEND_PATH), exist_ok=True)
    os.makedirs(os.path.dirname(GLB_PATH), exist_ok=True)

    # Save immediately to our new file path so any previous file is untouched.
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

    # Remove all existing objects
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)

    # Remove all existing child collections
    scene_col = bpy.context.scene.collection
    for col in list(bpy.data.collections):
        bpy.data.collections.remove(col, do_unlink=True)

    # Purge orphaned datablocks (meshes, curves, materials, lights, cameras)
    for pool in (
        bpy.data.meshes,
        bpy.data.curves,
        bpy.data.materials,
        bpy.data.lights,
        bpy.data.cameras,
        bpy.data.images,
        bpy.data.actions,
        bpy.data.fonts,
    ):
        for db in list(pool):
            if db.users == 0:
                pool.remove(db)

    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.scale_length = 1.0
    scene.frame_start = 1
    scene.frame_end = 120
    scene.frame_current = 1
    scene.render.fps = 30
    return scene_col


# ---------------------------------------------------------------------------
# Collection & material helpers
# ---------------------------------------------------------------------------
def make_collection(name, parent=None):
    col = bpy.data.collections.new(name)
    if parent is None:
        bpy.context.scene.collection.children.link(col)
    else:
        parent.children.link(col)
    return col


def link_to_col(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def set_bsdf(bsdf, name, value):
    if name in bsdf.inputs:
        bsdf.inputs[name].default_value = value


def make_material(
    name,
    color=(0.8, 0.8, 0.8, 1.0),
    metallic=0.0,
    roughness=0.4,
    emission=None,
    emission_strength=0.0,
    transmission=0.0,
    alpha=1.0,
    ior=1.45,
    coat=0.0,
    coat_roughness=0.1,
):
    if name in bpy.data.materials:
        mat = bpy.data.materials[name]
        return mat
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (320, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (0, 0)

    set_bsdf(bsdf, "Base Color", color)
    set_bsdf(bsdf, "Metallic", metallic)
    set_bsdf(bsdf, "Roughness", roughness)
    set_bsdf(bsdf, "IOR", ior)
    set_bsdf(bsdf, "Alpha", alpha)
    set_bsdf(bsdf, "Coat Weight", coat)
    set_bsdf(bsdf, "Coat Roughness", coat_roughness)
    set_bsdf(bsdf, "Transmission Weight", transmission)
    if emission is not None and emission_strength > 0:
        set_bsdf(bsdf, "Emission Color", emission)
        set_bsdf(bsdf, "Emission Strength", emission_strength)

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_materials():
    mats = {}
    # Base & structural
    mats["slate_base"] = make_material(
        "Mat_Slate_Base", (0.075, 0.095, 0.125, 1.0), metallic=0.18, roughness=0.38, coat=0.25, coat_roughness=0.22
    )
    mats["base_trim"] = make_material(
        "Mat_Base_Trim", (0.20, 0.24, 0.30, 1.0), metallic=0.82, roughness=0.28
    )
    mats["rubber_foot"] = make_material(
        "Mat_Rubber_Foot", (0.03, 0.032, 0.038, 1.0), metallic=0.0, roughness=0.88
    )
    mats["cast_iron"] = make_material(
        "Mat_Cast_Iron", (0.14, 0.16, 0.19, 1.0), metallic=0.78, roughness=0.42
    )
    mats["anodized_alu"] = make_material(
        "Mat_Anodized_Alu", (0.64, 0.69, 0.75, 1.0), metallic=0.92, roughness=0.24
    )
    mats["chrome_steel"] = make_material(
        "Mat_Chrome_Steel", (0.86, 0.89, 0.93, 1.0), metallic=1.0, roughness=0.12
    )
    mats["brushed_steel"] = make_material(
        "Mat_Brushed_Steel", (0.70, 0.74, 0.78, 1.0), metallic=0.95, roughness=0.28
    )
    mats["lam_iron"] = make_material(
        "Mat_Laminated_Iron", (0.22, 0.25, 0.30, 1.0), metallic=0.88, roughness=0.36
    )

    # Magnetic poles
    mats["north_red"] = make_material(
        "Mat_North_Pole_Red", (0.78, 0.10, 0.11, 1.0), metallic=0.25, roughness=0.26, coat=0.55, coat_roughness=0.12
    )
    mats["south_blue"] = make_material(
        "Mat_South_Pole_Blue", (0.08, 0.29, 0.78, 1.0), metallic=0.25, roughness=0.26, coat=0.55, coat_roughness=0.12
    )
    mats["pole_label"] = make_material(
        "Mat_Pole_Label_White", (0.97, 0.97, 0.95, 1.0), metallic=0.05, roughness=0.28, coat=0.3
    )
    mats["field_region"] = make_material(
        "Mat_Magnetic_Field_Region",
        (0.14, 0.68, 1.0, 1.0),
        metallic=0.0,
        roughness=0.25,
        emission=(0.12, 0.62, 1.0, 1.0),
        emission_strength=0.45,
        alpha=0.10,
    )
    mats["field_lines"] = make_material(
        "Mat_Magnetic_Field_Lines",
        (0.18, 0.78, 1.0, 1.0),
        metallic=0.1,
        roughness=0.22,
        emission=(0.16, 0.76, 1.0, 1.0),
        emission_strength=1.45,
    )

    # Electrical metals
    mats["copper"] = make_material(
        "Mat_Enameled_Copper", (0.86, 0.36, 0.14, 1.0), metallic=0.96, roughness=0.20, coat=0.45, coat_roughness=0.12
    )
    mats["copper_bright"] = make_material(
        "Mat_Bright_Copper", (0.95, 0.48, 0.24, 1.0), metallic=0.98, roughness=0.16
    )
    mats["brass"] = make_material(
        "Mat_Machined_Brass", (0.88, 0.66, 0.24, 1.0), metallic=0.98, roughness=0.19
    )
    mats["bronze"] = make_material(
        "Mat_Bronze_Bushing", (0.68, 0.46, 0.22, 1.0), metallic=0.94, roughness=0.28
    )
    mats["graphite"] = make_material(
        "Mat_Carbon_Graphite", (0.09, 0.10, 0.11, 1.0), metallic=0.25, roughness=0.68
    )
    mats["insulator"] = make_material(
        "Mat_Phenolic_Insulator", (0.06, 0.06, 0.075, 1.0), metallic=0.0, roughness=0.45, coat=0.2
    )
    mats["bakelite"] = make_material(
        "Mat_Bakelite_Panel", (0.11, 0.07, 0.06, 1.0), metallic=0.0, roughness=0.35, coat=0.4
    )
    mats["porcelain"] = make_material(
        "Mat_Porcelain_White", (0.92, 0.90, 0.86, 1.0), metallic=0.0, roughness=0.16, coat=0.65, coat_roughness=0.08
    )

    # Wires & terminals
    mats["wire_red"] = make_material(
        "Mat_Wire_Red", (0.82, 0.14, 0.12, 1.0), metallic=0.0, roughness=0.36, coat=0.35
    )
    mats["wire_blue"] = make_material(
        "Mat_Wire_Blue", (0.09, 0.48, 0.82, 1.0), metallic=0.0, roughness=0.36, coat=0.35
    )
    mats["wire_amber"] = make_material(
        "Mat_Lead_Amber_Insulation", (0.92, 0.62, 0.10, 1.0), metallic=0.0, roughness=0.32, coat=0.4
    )
    mats["wire_green"] = make_material(
        "Mat_Wire_Green", (0.12, 0.66, 0.36, 1.0), metallic=0.0, roughness=0.35, coat=0.35
    )

    # Wood handle (mahogany/teak lab handle)
    mats["wood"] = make_material(
        "Mat_Lab_Wood_Handle", (0.36, 0.16, 0.07, 1.0), metallic=0.0, roughness=0.34, coat=0.45, coat_roughness=0.18
    )

    # Bulb
    mats["bulb_glass"] = make_material(
        "Mat_Bulb_Glass",
        (0.95, 0.98, 1.0, 1.0),
        metallic=0.0,
        roughness=0.03,
        transmission=0.0,
        alpha=0.22,
        ior=1.50,
        coat=0.90,
        coat_roughness=0.03,
    )
    mats["filament"] = make_material(
        "Mat_Bulb_Filament",
        (1.0, 0.78, 0.32, 1.0),
        metallic=0.5,
        roughness=0.25,
        emission=(1.0, 0.72, 0.22, 1.0),
        emission_strength=6.5,
    )
    mats["meter_face"] = make_material(
        "Mat_Meter_Face", (0.94, 0.93, 0.89, 1.0), metallic=0.0, roughness=0.38
    )
    mats["meter_needle"] = make_material(
        "Mat_Meter_Needle", (0.88, 0.12, 0.10, 1.0), metallic=0.1, roughness=0.30
    )
    return mats


# ---------------------------------------------------------------------------
# Geometry builders
# ---------------------------------------------------------------------------
def smooth_shade(obj):
    if obj.type != 'MESH' or not obj.data.polygons:
        return
    vals = [True] * len(obj.data.polygons)
    obj.data.polygons.foreach_set("use_smooth", vals)
    obj.data.update()


def apply_clean_bevel_normals(obj):
    """Apply subtle weighted normal feel without deprecated APIs."""
    smooth_shade(obj)
    try:
        mod = obj.modifiers.new(name="WeightedNormal", type='WEIGHTED_NORMAL')
        mod.keep_sharp = False
        mod.weight = 60
        bpy.ops.object.select_all(action='DESELECT')
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    except Exception:
        pass


def add_bevel_box(name, size, loc, mat, col, bevel_width=0.025, segments=3, rot=(0, 0, 0)):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)

    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel_width > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bevel_width,
            segments=segments,
            affect='EDGES',
            clamp_overlap=True,
        )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_cylinder(name, radius, depth, loc, mat, col, rot=(0, 0, 0), verts=32, bevel_width=0.0):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)

    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=verts,
        radius1=radius,
        radius2=radius,
        depth=depth,
    )
    if bevel_width > 0:
        sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.7]
        if sharp_edges:
            bmesh.ops.bevel(
                bm, geom=sharp_edges, offset=bevel_width, segments=2, affect='EDGES', clamp_overlap=True
            )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_tube_ring(name, inner_r, outer_r, width, loc, mat, col, axis='Y', verts=48, bevel_width=0.01):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)

    bm = bmesh.new()
    hw = width * 0.5
    ring_verts = []
    for i in range(verts):
        a = 2.0 * math.pi * i / verts
        ca, sa = math.cos(a), math.sin(a)
        v_in_f = bm.verts.new((outer_r * ca, -hw, outer_r * sa))
        v_in_b = bm.verts.new((outer_r * ca, hw, outer_r * sa))
        v_oo_f = bm.verts.new((inner_r * ca, -hw, inner_r * sa))
        v_oo_b = bm.verts.new((inner_r * ca, hw, inner_r * sa))
        ring_verts.append((v_in_f, v_in_b, v_oo_f, v_oo_b))

    for i in range(verts):
        j = (i + 1) % verts
        a0, a1, a2, a3 = ring_verts[i]
        b0, b1, b2, b3 = ring_verts[j]
        bm.faces.new((a0, b0, b1, a1))  # outer
        bm.faces.new((a3, b3, b2, a2))  # inner
        bm.faces.new((a2, b2, b0, a0))  # front
        bm.faces.new((a1, b1, b3, a3))  # back

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel_width > 0:
        sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.8]
        if sharp_edges:
            bmesh.ops.bevel(
                bm, geom=sharp_edges, offset=bevel_width, segments=2, affect='EDGES', clamp_overlap=True
            )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = loc
    if axis == 'Z':
        obj.rotation_euler = (math.pi * 0.5, 0, 0)
    elif axis == 'X':
        obj.rotation_euler = (0, 0, math.pi * 0.5)
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_curve_tube(name, points, radius, mat, col, closed=False, resolution=10, bevel_res=6, smooth_pts=False):
    curve_data = bpy.data.curves.new(name + "_Curve", type='CURVE')
    curve_data.dimensions = '3D'
    curve_data.resolution_u = resolution
    curve_data.bevel_depth = radius
    curve_data.bevel_resolution = bevel_res
    curve_data.use_fill_caps = True

    spline_type = 'NURBS' if smooth_pts else 'POLY'
    spline = curve_data.splines.new(type=spline_type)
    spline.points.add(len(points) - 1)
    for i, pt in enumerate(points):
        spline.points[i].co = (pt[0], pt[1], pt[2], 1.0)
    spline.use_cyclic_u = closed
    if smooth_pts:
        spline.use_endpoint_u = not closed
        spline.order_u = min(4, len(points))

    temp_obj = bpy.data.objects.new(name + "_Tmp", curve_data)
    link_to_col(temp_obj, col)

    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = temp_obj.evaluated_get(depsgraph)
    mesh = bpy.data.meshes.new_from_object(eval_obj)
    mesh.name = name + "_Mesh"

    bpy.data.objects.remove(temp_obj, do_unlink=True)
    bpy.data.curves.remove(curve_data, do_unlink=True)

    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_cone(name, radius1, radius2, depth, loc, mat, col, rot=(0, 0, 0), verts=20):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)

    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=verts,
        radius1=radius1,
        radius2=radius2,
        depth=depth,
    )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_uv_sphere(name, radius, loc, mat, col, segs=24, rings=16, scale=(1, 1, 1)):
    mesh = bpy.data.meshes.new(name + "_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)

    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    if scale != (1, 1, 1):
        bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    bm.to_mesh(mesh)
    bm.free()

    obj.location = loc
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def add_text_mesh(name, text, size, extrude, loc, rot, mat, col):
    font_curve = bpy.data.curves.new(name + "_Font", type='FONT')
    font_curve.body = text
    font_curve.size = size
    font_curve.extrude = extrude
    font_curve.bevel_depth = 0.008
    font_curve.bevel_resolution = 2
    font_curve.align_x = 'CENTER'
    font_curve.align_y = 'CENTER'

    temp_obj = bpy.data.objects.new(name + "_Tmp", font_curve)
    link_to_col(temp_obj, col)
    temp_obj.location = loc
    temp_obj.rotation_euler = rot

    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = temp_obj.evaluated_get(depsgraph)
    mesh = bpy.data.meshes.new_from_object(eval_obj)
    mesh.name = name + "_Mesh"

    bpy.data.objects.remove(temp_obj, do_unlink=True)
    bpy.data.curves.remove(font_curve, do_unlink=True)

    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col)
    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    smooth_shade(obj)
    return obj


def join_objects(objs, target_name, col, origin=None):
    """Join a list of mesh objects into a single named mesh object."""
    objs = [o for o in objs if o is not None and o.type == 'MESH']
    if not objs:
        return None
    if len(objs) == 1:
        obj = objs[0]
        obj.name = target_name
        link_to_col(obj, col)
    else:
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
        obj = bpy.context.view_layer.objects.active
        obj.name = target_name
        link_to_col(obj, col)

    if origin is not None:
        # Shift mesh vertices so object origin sits exactly at `origin` in world space
        world_origin = Vector(origin)
        mat_w = obj.matrix_world.copy()
        obj.data.transform(Matrix.Translation(-world_origin) @ mat_w)
        obj.matrix_world = Matrix.Translation(world_origin)
    obj.data.name = target_name + "_Mesh"
    return obj


def add_hex_bolt(name, loc, radius, height, mat, col, rot=(0, 0, 0)):
    head = add_cylinder(name, radius, height, loc, mat, col, rot=rot, verts=6, bevel_width=radius * 0.12)
    return head


def add_coil_spring(name, center, axis_dir, radius, length, turns, wire_r, mat, col):
    pts = []
    steps = turns * 18
    for i in range(steps + 1):
        t = i / steps
        ang = t * turns * 2.0 * math.pi
        if axis_dir == 'X':
            pts.append((center[0] + (t - 0.5) * length, center[1] + radius * math.cos(ang), center[2] + radius * math.sin(ang)))
        elif axis_dir == 'Y':
            pts.append((center[0] + radius * math.cos(ang), center[1] + (t - 0.5) * length, center[2] + radius * math.sin(ang)))
        else:
            pts.append((center[0] + radius * math.cos(ang), center[1] + radius * math.sin(ang), center[2] + (t - 0.5) * length))
    return add_curve_tube(name, pts, wire_r, mat, col, resolution=6, bevel_res=4)


# ---------------------------------------------------------------------------
# Curved magnetic pole builder
# ---------------------------------------------------------------------------
def build_magnetic_pole(side, name, body_mat, shoe_mat, label_mat, iron_mat, col):
    """
    Build a realistic curved-face magnetic pole with beveled outer body,
    brushed steel pole shoe, cast-iron pedestal mount, bolts, and 3D N/S labels.
    side = -1 for North (-X), +1 for South (+X).
    """
    parts = []
    inner_r = POLE_INNER_R
    outer_x = 2.18
    z_bot = SHAFT_Z - 0.68
    z_top = SHAFT_Z + 0.68
    y_min = POLE_CENTER_Y - POLE_LEN * 0.5
    y_max = POLE_CENTER_Y + POLE_LEN * 0.5
    z_steps = 24

    # Build main pole block with concave cylindrical face facing shaft
    mesh = bpy.data.meshes.new(name + "_Core_Mesh")
    obj = bpy.data.objects.new(name + "_Core", mesh)
    link_to_col(obj, col)
    bm = bmesh.new()

    front_ring = []
    back_ring = []
    # Top-outer -> outer-bottom -> inner-arc (bottom to top)
    profile = [
        (side * outer_x, z_top),
        (side * outer_x, z_bot),
    ]
    ang_bot = -math.asin(0.68 / inner_r)
    ang_top = math.asin(0.68 / inner_r)
    for i in range(z_steps + 1):
        t = i / z_steps
        ang = ang_bot + (ang_top - ang_bot) * t
        px = side * inner_r * math.cos(ang)
        pz = SHAFT_Z + inner_r * math.sin(ang)
        profile.append((px, pz))

    for px, pz in profile:
        front_ring.append(bm.verts.new((px, y_min, pz)))
        back_ring.append(bm.verts.new((px, y_max, pz)))

    n = len(profile)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((front_ring[i], front_ring[j], back_ring[j], back_ring[i]))
    bm.faces.new(front_ring[::-1])
    bm.faces.new(back_ring)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.45]
    if sharp_edges:
        bmesh.ops.bevel(bm, geom=sharp_edges, offset=0.045, segments=3, affect='EDGES', clamp_overlap=True)
    bm.to_mesh(mesh)
    bm.free()

    obj.data.materials.append(body_mat)
    apply_clean_bevel_normals(obj)
    parts.append(obj)

    # Brushed steel concave inner pole shoe liner
    shoe_mesh = bpy.data.meshes.new(name + "_Shoe_Mesh")
    shoe = bpy.data.objects.new(name + "_Shoe", shoe_mesh)
    link_to_col(shoe, col)
    bm = bmesh.new()
    shoe_r_in = inner_r - 0.045
    shoe_r_out = inner_r + 0.045
    sy_min = y_min + 0.03
    sy_max = y_max - 0.03
    sf, sb = [], []
    # Outer arc then inner arc (same side as pole body, facing shaft!)
    for i in range(z_steps + 1):
        ang = ang_bot + (ang_top - ang_bot) * (i / z_steps)
        sf.append(bm.verts.new((side * shoe_r_out * math.cos(ang), sy_min, SHAFT_Z + shoe_r_out * math.sin(ang))))
        sb.append(bm.verts.new((side * shoe_r_out * math.cos(ang), sy_max, SHAFT_Z + shoe_r_out * math.sin(ang))))
    for i in range(z_steps, -1, -1):
        ang = ang_bot + (ang_top - ang_bot) * (i / z_steps)
        sf.append(bm.verts.new((side * shoe_r_in * math.cos(ang), sy_min, SHAFT_Z + shoe_r_in * math.sin(ang))))
        sb.append(bm.verts.new((side * shoe_r_in * math.cos(ang), sy_max, SHAFT_Z + shoe_r_in * math.sin(ang))))
    sn = len(sf)
    for i in range(sn):
        j = (i + 1) % sn
        bm.faces.new((sf[i], sf[j], sb[j], sb[i]))
    bm.faces.new(sf[::-1])
    bm.faces.new(sb)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(shoe_mesh)
    bm.free()
    shoe.data.materials.append(shoe_mat)
    apply_clean_bevel_normals(shoe)
    parts.append(shoe)

    # Outer yoke vertical back-rib & cooling chamfer accent
    rib = add_bevel_box(
        name + "_Rib",
        (0.18, POLE_LEN - 0.22, 1.06),
        (side * (outer_x + 0.06), POLE_CENTER_Y, SHAFT_Z),
        iron_mat,
        col,
        bevel_width=0.03,
    )
    parts.append(rib)

    # Sturdy cast-iron mounting pedestal feet bolted to base
    foot_x = side * 1.58
    ped = add_bevel_box(
        name + "_Pedestal",
        (0.98, POLE_LEN + 0.14, 0.78),
        (foot_x, POLE_CENTER_Y, 0.39),
        iron_mat,
        col,
        bevel_width=0.03,
    )
    parts.append(ped)

    # Stepped flange footplate
    flange = add_bevel_box(
        name + "_Flange",
        (1.24, POLE_LEN + 0.38, 0.12),
        (foot_x, POLE_CENTER_Y, 0.06),
        iron_mat,
        col,
        bevel_width=0.02,
    )
    parts.append(flange)

    # Corner hex bolts on flange
    for dx in (-0.49, 0.49):
        for dy in (-0.78, 0.78):
            bolt = add_hex_bolt(
                f"{name}_Bolt",
                (foot_x + dx, POLE_CENTER_Y + dy, 0.145),
                0.055,
                0.055,
                shoe_mat,
                col,
            )
            parts.append(bolt)

    # 3D raised N / S labels (front face, top face, outer side, back face)
    letter = "N" if side < 0 else "S"
    lx = side * 1.58
    # Front face label (-Y)
    parts.append(
        add_text_mesh(
            f"{name}_Label_Front", letter, 0.72, 0.034, (lx, y_min - 0.025, SHAFT_Z), (math.pi * 0.5, 0, 0), label_mat, col
        )
    )
    # Back face label (+Y)
    parts.append(
        add_text_mesh(
            f"{name}_Label_Back", letter, 0.72, 0.034, (lx, y_max + 0.025, SHAFT_Z), (math.pi * 0.5, 0, math.pi), label_mat, col
        )
    )
    # Top face label (+Z)
    parts.append(
        add_text_mesh(
            f"{name}_Label_Top", letter, 0.68, 0.032, (lx, POLE_CENTER_Y, z_top + 0.025), (0, 0, 0), label_mat, col
        )
    )

    center = Vector((side * 1.58, POLE_CENTER_Y, SHAFT_Z))
    return join_objects(parts, name, col, origin=center)


# ---------------------------------------------------------------------------
# Supporting Frame & Base Plinth
# ---------------------------------------------------------------------------
def build_supporting_frame(mats, col):
    parts = []
    # Main machined slate plinth
    parts.append(add_bevel_box("Base_Plinth", (5.50, 6.45, 0.28), (0.0, -0.52, -0.14), mats["slate_base"], col, bevel_width=0.05, segments=4))
    # Brushed aluminum perimeter trim bezel
    parts.append(add_bevel_box("Base_Trim", (5.62, 6.57, 0.07), (0.0, -0.52, -0.055), mats["base_trim"], col, bevel_width=0.015, segments=2))
    # Raised central generator bedplate
    parts.append(add_bevel_box("Gen_Bedplate", (4.55, 4.42, 0.045), (0.0, 0.02, 0.022), mats["cast_iron"], col, bevel_width=0.015, segments=2))
    # Four corner rubber vibration-isolation feet
    for fx in (-2.38, 2.38):
        for fy in (-3.32, 2.30):
            parts.append(add_cylinder("Base_Foot", 0.24, 0.14, (fx, fy, -0.35), mats["rubber_foot"], col, verts=28, bevel_width=0.02))
            parts.append(add_cylinder("Base_Foot_Washer", 0.26, 0.03, (fx, fy, -0.285), mats["brushed_steel"], col, verts=28))
    # Decorative corner bolts on main plinth
    for bx in (-2.48, 2.48):
        for by in (-3.45, 2.42):
            parts.append(add_hex_bolt("Base_Corner_Bolt", (bx, by, 0.025), 0.06, 0.045, mats["chrome_steel"], col))

    # Front brushed aluminum nameplate bar (visual anchor)
    parts.append(add_bevel_box("Nameplate_Bar", (2.10, 0.18, 0.035), (0.0, -3.55, 0.015), mats["brass"], col, bevel_width=0.008))

    return join_objects(parts, "Supporting_Frame", col, origin=(0.0, -0.52, -0.10))


# ---------------------------------------------------------------------------
# Magnetic Field Region & Field Lines
# ---------------------------------------------------------------------------
def build_magnetic_field(mats, col):
    # Subtle translucent magnetic flux volume between poles
    region = add_bevel_box(
        "Magnetic_Field",
        (1.78, POLE_LEN - 0.16, 1.24),
        (0.0, POLE_CENTER_Y, SHAFT_Z),
        mats["field_region"],
        col,
        bevel_width=0.08,
        segments=3,
    )
    region.visible_shadow = False
    return region


def build_magnetic_field_lines(mats, col):
    """3D curved flux tubes with directional cones from N (-X) to S (+X)."""
    parts = []
    ys = [POLE_CENTER_Y - 0.48, POLE_CENTER_Y, POLE_CENTER_Y + 0.48]
    zs = [SHAFT_Z - 0.46, SHAFT_Z, SHAFT_Z + 0.46]
    x_start = -0.96
    x_end = 0.96

    for y in ys:
        for z in zs:
            dz = z - SHAFT_Z
            dy = y - POLE_CENTER_Y
            # Slight realistic outward bow away from center
            pts = []
            segs = 16
            for i in range(segs + 1):
                t = i / segs
                x = x_start + (x_end - x_start) * t
                bulge = math.sin(math.pi * t)
                pz = z + dz * 0.14 * bulge
                py = y + dy * 0.08 * bulge
                pts.append((x, py, pz))
            line = add_curve_tube("Field_Line", pts, 0.016, mats["field_lines"], col, resolution=10, bevel_res=5)
            line.visible_shadow = False
            parts.append(line)

            # Directional arrowheads pointing +X (N -> S)
            for ax_t in (0.34, 0.72):
                ax = x_start + (x_end - x_start) * ax_t
                bulge = math.sin(math.pi * ax_t)
                az = z + dz * 0.14 * bulge
                ay = y + dy * 0.08 * bulge
                cone = add_cone(
                    "Field_Arrow",
                    0.044,
                    0.0,
                    0.125,
                    (ax, ay, az),
                    mats["field_lines"],
                    col,
                    rot=(0, math.pi * 0.5, 0),
                    verts=16,
                )
                cone.visible_shadow = False
                parts.append(cone)

    return join_objects(parts, "Magnetic_Field_Lines", col, origin=(0.0, POLE_CENTER_Y, SHAFT_Z))


# ---------------------------------------------------------------------------
# Rotor Assembly (Parented at (0, 0, SHAFT_Z) so Y-rotation is wobble-free)
# ---------------------------------------------------------------------------
def build_rotor_empty(col):
    empty = bpy.data.objects.new("Rotor_Assembly", None)
    empty.empty_display_type = 'ARROWS'
    empty.empty_display_size = 0.4
    empty.location = (0.0, 0.0, SHAFT_Z)
    link_to_col(empty, col)
    return empty


def parent_keep_world(child, parent):
    bpy.context.view_layer.update()
    child.parent = parent
    child.matrix_parent_inverse = parent.matrix_world.inverted()


def build_shaft(mats, col, rotor_parent):
    parts = []
    # Main precision steel shaft from front bearing cap to rear crank hub
    parts.append(
        add_cylinder(
            "Shaft_Main",
            0.092,
            4.32,
            (0.0, -0.02, SHAFT_Z),
            mats["chrome_steel"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=36,
            bevel_width=0.01,
        )
    )
    # Stepped shoulder collars near poles and bearings
    for cy in (-0.70, 0.96, -1.78, 1.22):
        parts.append(
            add_cylinder(
                "Shaft_Collar",
                0.132,
                0.08,
                (0.0, cy, SHAFT_Z),
                mats["brushed_steel"],
                col,
                rot=(math.pi * 0.5, 0, 0),
                verts=32,
                bevel_width=0.008,
            )
        )
    # Phenolic/ebonite insulated sleeve beneath both slip rings
    parts.append(
        add_cylinder(
            "Shaft_Insulator_Sleeve",
            0.125,
            0.96,
            (0.0, -1.30, SHAFT_Z),
            mats["insulator"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=32,
            bevel_width=0.01,
        )
    )
    shaft = join_objects(parts, "Rotating_Shaft", col, origin=(0.0, 0.0, SHAFT_Z))
    parent_keep_world(shaft, rotor_parent)
    return shaft


def build_armature(mats, col, rotor_parent):
    """Laminated soft-iron slotted armature core supporting the rectangular coil."""
    parts = []
    num_lams = 13
    lam_start = POLE_CENTER_Y - 0.50
    lam_end = POLE_CENTER_Y + 0.50
    lam_step = (lam_end - lam_start) / (num_lams - 1)

    for i in range(num_lams):
        ly = lam_start + i * lam_step
        # Narrow dumbbell/H-section slotted lamination so copper coil wraps prominently around it
        parts.append(
            add_bevel_box(
                f"Armature_Lam_{i}",
                (0.76, 0.056, 0.14),
                (0.0, ly, SHAFT_Z),
                mats["lam_iron"],
                col,
                bevel_width=0.012,
                segments=2,
            )
        )
        # Flared top/bottom-side keepers? Put keepers at X = ±0.40? Wait: coil winds in X-Y plane,
        # so top/bottom slots are along Z! Flared keepers on ±X keep coil neat and visible.
        for sx in (-1, 1):
            parts.append(
                add_bevel_box(
                    f"Armature_Keep_{i}",
                    (0.09, 0.056, 0.24),
                    (sx * 0.36, ly, SHAFT_Z),
                    mats["lam_iron"],
                    col,
                    bevel_width=0.012,
                    segments=2,
                )
            )

    # Central brass clamping hubs & axial tie rods
    for hy in (lam_start - 0.06, lam_end + 0.06):
        parts.append(
            add_cylinder(
                "Armature_Endplate",
                0.19,
                0.06,
                (0.0, hy, SHAFT_Z),
                mats["brass"],
                col,
                rot=(math.pi * 0.5, 0, 0),
                verts=28,
                bevel_width=0.008,
            )
        )
    for tx in (-0.22, 0.22):
        parts.append(
            add_cylinder(
                "Armature_TieRod",
                0.025,
                1.18,
                (tx, POLE_CENTER_Y, SHAFT_Z),
                mats["brushed_steel"],
                col,
                rot=(math.pi * 0.5, 0, 0),
                verts=14,
            )
        )

    arm = join_objects(parts, "Armature", col, origin=(0.0, POLE_CENTER_Y, SHAFT_Z))
    parent_keep_world(arm, rotor_parent)
    return arm


def build_copper_coil(mats, col, rotor_parent):
    """
    Multi-turn rectangular copper coil (ABCD) centered on the shaft, plus
    Lead A (to Slip Ring 1) and insulated Lead B (passes through SR1 to SR2).
    """
    parts = []
    half_x = 0.54
    y_back = POLE_CENTER_Y + 0.62
    y_front = POLE_CENTER_Y - 0.62
    wire_r = 0.028

    # 6 neatly layered rectangular copper turns (2 layers x 3 side-by-side)
    for layer_idx, z_off in enumerate((-0.07, -0.025, 0.025, 0.07)):
        for x_off_idx, r_off in enumerate((0.0, 0.056)):
            hx = half_x + r_off
            yf = y_front - r_off * 0.45
            yb = y_back + r_off * 0.45
            z = SHAFT_Z + z_off
            cr = 0.08  # corner rounding offset
            pts = [
                (-hx + cr, yf, z),
                (hx - cr, yf, z),
                (hx, yf + cr, z),
                (hx, yb - cr, z),
                (hx - cr, yb, z),
                (-hx + cr, yb, z),
                (-hx, yb - cr, z),
                (-hx, yf + cr, z),
            ]
            turn = add_curve_tube(
                f"Coil_Turn_{layer_idx}_{x_off_idx}",
                pts,
                wire_r,
                mats["copper"],
                col,
                closed=True,
                resolution=8,
                bevel_res=6,
            )
            parts.append(turn)

    # Side tie wraps (insulated amber lacing around coil arms for realism)
    for wy in (POLE_CENTER_Y - 0.30, POLE_CENTER_Y + 0.30):
        for sx in (-1, 1):
            wrap = add_bevel_box(
                "Coil_Tape",
                (0.145, 0.09, 0.22),
                (sx * (half_x + 0.028), wy, SHAFT_Z),
                mats["wire_amber"],
                col,
                bevel_width=0.014,
            )
            parts.append(wrap)

    # End-turn clamps near front/back of armature
    for wy in (y_front - 0.02, y_back + 0.02):
        clamp = add_bevel_box(
            "Coil_EndClamp",
            (0.42, 0.07, 0.22),
            (0.0, wy, SHAFT_Z),
            mats["insulator"],
            col,
            bevel_width=0.012,
        )
        parts.append(clamp)

    # Lead A (from LEFT side of coil -> forward -> solder lug on Slip Ring 1)
    lead_a_pts = [
        (-half_x, y_front, SHAFT_Z),
        (-0.34, y_front - 0.14, SHAFT_Z),
        (-0.18, y_front - 0.26, SHAFT_Z + 0.08),
        (-0.17, SR1_Y + 0.10, SHAFT_Z + 0.12),
        (-0.22, SR1_Y, SHAFT_Z + 0.13),
    ]
    parts.append(add_curve_tube("Coil_Lead_A", lead_a_pts, 0.026, mats["copper_bright"], col, resolution=10, smooth_pts=True))

    # Lead B (from RIGHT side of coil -> passes safely INSIDE Slip Ring 1 -> connects to Slip Ring 2)
    lead_b_pts = [
        (half_x, y_front, SHAFT_Z),
        (0.34, y_front - 0.14, SHAFT_Z),
        (0.15, y_front - 0.26, SHAFT_Z - 0.06),
        (0.14, SR1_Y, SHAFT_Z - 0.07),       # Passes through SR1 insulated inner bore!
        (0.15, SR2_Y + 0.12, SHAFT_Z - 0.08),
        (0.22, SR2_Y, SHAFT_Z - 0.11),        # Connects cleanly to SR2!
    ]
    parts.append(add_curve_tube("Coil_Lead_B", lead_b_pts, 0.026, mats["wire_amber"], col, resolution=10, smooth_pts=True))

    coil = join_objects(parts, "Copper_Coil", col, origin=(0.0, POLE_CENTER_Y, SHAFT_Z))
    parent_keep_world(coil, rotor_parent)
    return coil


def build_slip_ring(name, y_pos, lug_angle, mat_ring, mats, col, rotor_parent):
    parts = []
    # Main machined brass/copper slip ring (continuous 360-degree ring, NOT split!)
    parts.append(
        add_tube_ring(
            name + "_Ring",
            SR_INNER_R,
            SR_OUTER_R,
            SR_WIDTH,
            (0.0, y_pos, SHAFT_Z),
            mat_ring,
            col,
            axis='Y',
            verts=56,
            bevel_width=0.012,
        )
    )
    # Dark phenolic insulator hub keeping ring electrically isolated from steel shaft
    parts.append(
        add_tube_ring(
            name + "_Hub",
            0.120,
            SR_INNER_R + 0.004,
            SR_WIDTH + 0.03,
            (0.0, y_pos, SHAFT_Z),
            mats["insulator"],
            col,
            axis='Y',
            verts=40,
            bevel_width=0.008,
        )
    )
    # Small solder lug tab on back face where coil lead connects
    lx = (SR_INNER_R + 0.045) * math.cos(lug_angle)
    lz = SHAFT_Z + (SR_INNER_R + 0.045) * math.sin(lug_angle)
    parts.append(
        add_cylinder(
            name + "_Lug",
            0.036,
            0.06,
            (lx, y_pos + SR_WIDTH * 0.5 + 0.025, lz),
            mats["copper_bright"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=16,
        )
    )
    ring_obj = join_objects(parts, name, col, origin=(0.0, y_pos, SHAFT_Z))
    parent_keep_world(ring_obj, rotor_parent)
    return ring_obj


def build_mechanical_crank(mats, col, rotor_parent):
    """Spoked cast-brass/aluminum flywheel + turbine vane fins + mahogany hand crank."""
    parts = []
    # Central hub
    parts.append(
        add_cylinder(
            "Crank_Hub",
            0.22,
            0.22,
            (0.0, CRANK_Y, SHAFT_Z),
            mats["cast_iron"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=32,
            bevel_width=0.015,
        )
    )
    # Outer flywheel rim
    parts.append(
        add_tube_ring(
            "Crank_Rim",
            0.64,
            0.78,
            0.16,
            (0.0, CRANK_Y, SHAFT_Z),
            mats["anodized_alu"],
            col,
            axis='Y',
            verts=48,
            bevel_width=0.016,
        )
    )
    # Brass accent outer band
    parts.append(
        add_tube_ring(
            "Crank_BrassBand",
            0.77,
            0.805,
            0.07,
            (0.0, CRANK_Y, SHAFT_Z),
            mats["brass"],
            col,
            axis='Y',
            verts=48,
            bevel_width=0.008,
        )
    )
    # 6 angled turbine-style spokes
    for i in range(6):
        ang = i * (math.pi / 3.0)
        sx = 0.42 * math.cos(ang)
        sz = SHAFT_Z + 0.42 * math.sin(ang)
        spoke = add_bevel_box(
            f"Crank_Spoke_{i}",
            (0.50, 0.08, 0.11),
            (sx, CRANK_Y, sz),
            mats["brushed_steel"],
            col,
            bevel_width=0.015,
            rot=(0.28, -ang, 0),
        )
        parts.append(spoke)

    # Crank arm offset upward on the back face
    parts.append(
        add_bevel_box(
            "Crank_Arm",
            (0.14, 0.09, 0.62),
            (0.0, CRANK_Y + 0.16, SHAFT_Z + 0.25),
            mats["chrome_steel"],
            col,
            bevel_width=0.018,
        )
    )
    # Brass handle pin
    parts.append(
        add_cylinder(
            "Crank_Pin",
            0.045,
            0.48,
            (0.0, CRANK_Y + 0.40, SHAFT_Z + 0.50),
            mats["brass"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=24,
        )
    )
    # Turned wooden crank grip handle
    parts.append(
        add_cylinder(
            "Crank_Wood_Handle",
            0.088,
            0.42,
            (0.0, CRANK_Y + 0.44, SHAFT_Z + 0.50),
            mats["wood"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=28,
            bevel_width=0.025,
        )
    )
    # End brass ferrule cap
    parts.append(
        add_cylinder(
            "Crank_Cap",
            0.072,
            0.04,
            (0.0, CRANK_Y + 0.66, SHAFT_Z + 0.50),
            mats["brass"],
            col,
            rot=(math.pi * 0.5, 0, 0),
            verts=24,
            bevel_width=0.01,
        )
    )

    crank = join_objects(parts, "Mechanical_Crank", col, origin=(0.0, CRANK_Y, SHAFT_Z))
    parent_keep_world(crank, rotor_parent)
    return crank


# ---------------------------------------------------------------------------
# Stationary Bearings (Front & Rear Pillow Blocks with Visible Steel Balls)
# ---------------------------------------------------------------------------
def build_single_bearing(y_pos, prefix, mats, col):
    parts = []
    # Base flange plate
    parts.append(add_bevel_box(prefix + "_Base", (1.10, 0.24, 0.10), (0.0, y_pos, 0.05), mats["cast_iron"], col, bevel_width=0.016))
    # Pedestal tower beneath housing (clean sleek arched support)
    parts.append(add_bevel_box(prefix + "_Tower", (0.44, 0.18, SHAFT_Z - 0.18), (0.0, y_pos, (SHAFT_Z - 0.18) * 0.5 + 0.05), mats["anodized_alu"], col, bevel_width=0.022))
    # Side gusset ribs
    for sx in (-1, 1):
        parts.append(
            add_bevel_box(
                prefix + "_Gusset",
                (0.20, 0.12, 0.62),
                (sx * 0.28, y_pos, 0.36),
                mats["cast_iron"],
                col,
                bevel_width=0.018,
                rot=(0, sx * -0.28, 0),
            )
        )
    # Bearing outer housing ring (sleeker profile so slip rings behind stay wide open!)
    parts.append(add_tube_ring(prefix + "_OuterHousing", 0.22, 0.30, 0.19, (0.0, y_pos, SHAFT_Z), mats["cast_iron"], col, axis='Y', verts=40, bevel_width=0.014))
    # Chrome outer bearing race
    parts.append(add_tube_ring(prefix + "_OuterRace", 0.19, 0.225, 0.15, (0.0, y_pos, SHAFT_Z), mats["chrome_steel"], col, axis='Y', verts=36, bevel_width=0.008))
    # Inner bearing race (around shaft)
    parts.append(add_tube_ring(prefix + "_InnerRace", 0.095, 0.130, 0.15, (0.0, y_pos, SHAFT_Z), mats["chrome_steel"], col, axis='Y', verts=32, bevel_width=0.006))
    # Bronze cage accent ring
    parts.append(add_tube_ring(prefix + "_Cage", 0.150, 0.172, 0.05, (0.0, y_pos + 0.03, SHAFT_Z), mats["bronze"], col, axis='Y', verts=32))
    # 10 gleaming steel ball bearings visible from the front!
    for i in range(10):
        ang = 2.0 * math.pi * i / 10.0
        bx = 0.160 * math.cos(ang)
        bz = SHAFT_Z + 0.160 * math.sin(ang)
        parts.append(add_uv_sphere(f"{prefix}_Ball_{i}", 0.032, (bx, y_pos - 0.01, bz), mats["chrome_steel"], col, segs=16, rings=12))
    # Base mounting bolts
    for sx in (-0.42, 0.42):
        parts.append(add_hex_bolt(prefix + "_Bolt", (sx, y_pos, 0.125), 0.048, 0.048, mats["chrome_steel"], col))
    return parts


def build_bearings(mats, col):
    parts = []
    parts.extend(build_single_bearing(FRONT_BEARING_Y, "Bearing_Front", mats, col))
    parts.extend(build_single_bearing(REAR_BEARING_Y, "Bearing_Rear", mats, col))
    return join_objects(parts, "Bearings", col, origin=(0.0, -0.28, SHAFT_Z * 0.5))


# ---------------------------------------------------------------------------
# Stationary Carbon Brushes & Spring Holders
# ---------------------------------------------------------------------------
def build_carbon_brush(side, name, y_pos, mats, col):
    """
    Stationary graphite brush pressing firmly against its slip ring outer rim.
    side = -1 for Brush 1 (left, touches Slip Ring 1),
    side = +1 for Brush 2 (right, touches Slip Ring 2).
    """
    parts = []
    touch_x = side * (SR_OUTER_R - 0.004)
    # Curved/chamfered matte graphite brush block
    brush_len = 0.34
    brush_cx = touch_x + side * (brush_len * 0.5)
    parts.append(add_bevel_box(name + "_Graphite", (brush_len, 0.115, 0.13), (brush_cx, y_pos, SHAFT_Z), mats["graphite"], col, bevel_width=0.012))

    # Brass sleeve brush holder box
    holder_cx = side * 0.68
    parts.append(add_bevel_box(name + "_Holder", (0.38, 0.18, 0.20), (holder_cx, y_pos, SHAFT_Z), mats["brass"], col, bevel_width=0.015))
    # Pressure spring pushing graphite block inward
    parts.append(add_coil_spring(name + "_Spring", (holder_cx + side * 0.21, y_pos, SHAFT_Z), 'X', 0.048, 0.22, 6, 0.011, mats["chrome_steel"], col))
    # Rear brass spring retainer cap + knurled screw
    parts.append(add_bevel_box(name + "_BackStop", (0.06, 0.19, 0.22), (holder_cx + side * 0.34, y_pos, SHAFT_Z), mats["brass"], col, bevel_width=0.01))
    parts.append(add_cylinder(name + "_Screw", 0.045, 0.10, (holder_cx, y_pos, SHAFT_Z + 0.145), mats["copper_bright"], col, verts=20, bevel_width=0.008))

    # Insulated phenolic riser block & sturdy base pedestal
    stand_x = side * 0.88
    parts.append(add_bevel_box(name + "_InsulatorBlock", (0.30, 0.26, 0.32), (stand_x, y_pos, SHAFT_Z - 0.18), mats["insulator"], col, bevel_width=0.018))
    parts.append(add_bevel_box(name + "_StandPost", (0.20, 0.20, SHAFT_Z - 0.32), (stand_x, y_pos, (SHAFT_Z - 0.32) * 0.5 + 0.04), mats["anodized_alu"], col, bevel_width=0.018))
    parts.append(add_bevel_box(name + "_StandFoot", (0.44, 0.38, 0.08), (stand_x, y_pos, 0.04), mats["cast_iron"], col, bevel_width=0.015))
    # Brass wire terminal screw on side of holder
    parts.append(add_cylinder(name + "_TermPost", 0.042, 0.12, (holder_cx + side * 0.10, y_pos - 0.14, SHAFT_Z), mats["copper_bright"], col, rot=(math.pi * 0.5, 0, 0), verts=18))

    return join_objects(parts, name, col, origin=(holder_cx, y_pos, SHAFT_Z))


# ---------------------------------------------------------------------------
# Output Terminals, External Circuit, Knife Switch, Galvanometer & Bulb
# ---------------------------------------------------------------------------
def build_output_terminals(mats, col):
    parts = []
    # Bakelite mounting strip across front edge of generator bedplate
    strip_y = -2.38
    parts.append(add_bevel_box("Term_Strip", (3.20, 0.38, 0.11), (0.0, strip_y, 0.055), mats["bakelite"], col, bevel_width=0.018))

    # Left terminal (A / Red binding post) and Right terminal (B / Blue binding post)
    for tx, collar_mat, label in ((-1.25, mats["wire_red"], "A"), (1.25, mats["wire_blue"], "B")):
        parts.append(add_cylinder(f"Term_{label}_Base", 0.13, 0.08, (tx, strip_y, 0.15), mats["brass"], col, verts=28, bevel_width=0.01))
        parts.append(add_cylinder(f"Term_{label}_Post", 0.055, 0.24, (tx, strip_y, 0.29), mats["brass"], col, verts=24))
        parts.append(add_cylinder(f"Term_{label}_Knob", 0.115, 0.13, (tx, strip_y, 0.39), collar_mat, col, verts=18, bevel_width=0.018))
        parts.append(add_cylinder(f"Term_{label}_Cap", 0.042, 0.03, (tx, strip_y, 0.46), mats["brass"], col, verts=20))
        parts.append(add_text_mesh(f"Term_{label}_Txt", label, 0.16, 0.012, (tx, strip_y - 0.135, 0.115), (0, 0, 0), mats["pole_label"], col))

    return join_objects(parts, "Output_Terminals", col, origin=(0.0, strip_y, 0.18))


def build_external_circuit(mats, col):
    """
    Front external circuit platform containing:
      - Circuit sub-board & copper busbars
      - Knife switch base (with separate animated `Switch_Lever`)
      - Center-zero galvanometer housing (with separate animated `Galvanometer_Needle`)
    """
    parts = []
    # Main phenolic lab board at front of plinth
    parts.append(add_bevel_box("Circuit_Board", (4.10, 0.92, 0.09), (0.0, CIRCUIT_Y, 0.045), mats["bakelite"], col, bevel_width=0.02))
    # Subtle brass corner standoffs
    for sx in (-1.88, 1.88):
        for sy in (-0.34, 0.34):
            parts.append(add_cylinder("Circuit_Bolt", 0.04, 0.05, (sx, CIRCUIT_Y + sy, 0.105), mats["brass"], col, verts=12))

    # Left-side Knife Switch Base & Jaws (pivot hinge at X = -1.52, Z = 0.24)
    sw_y = CIRCUIT_Y
    parts.append(add_bevel_box("Switch_Pad", (0.76, 0.38, 0.08), (-1.22, sw_y, 0.13), mats["porcelain"], col, bevel_width=0.014))
    # Hinge jaw (left) & contact clip jaw (right)
    parts.append(add_bevel_box("Switch_HingeJaw", (0.09, 0.10, 0.18), (-1.48, sw_y, 0.24), mats["copper_bright"], col, bevel_width=0.008))
    parts.append(add_bevel_box("Switch_Clip_L", (0.08, 0.03, 0.19), (-0.96, sw_y - 0.035, 0.24), mats["copper_bright"], col, bevel_width=0.006))
    parts.append(add_bevel_box("Switch_Clip_R", (0.08, 0.03, 0.19), (-0.96, sw_y + 0.035, 0.24), mats["copper_bright"], col, bevel_width=0.006))
    # Switch binding screws
    parts.append(add_cylinder("Switch_Screw_L", 0.042, 0.08, (-1.52, sw_y, 0.19), mats["brass"], col, verts=16))
    parts.append(add_cylinder("Switch_Screw_R", 0.042, 0.08, (-0.92, sw_y, 0.19), mats["brass"], col, verts=16))

    # Right-side Center-Zero Analog Galvanometer (NO fake numeric values, just -  0  + and G)
    gx, gy = 1.24, CIRCUIT_Y + 0.02
    parts.append(add_bevel_box("Galv_Housing", (0.86, 0.44, 0.68), (gx, gy, 0.42), mats["cast_iron"], col, bevel_width=0.035))
    parts.append(add_bevel_box("Galv_Bezel", (0.76, 0.06, 0.56), (gx, gy - 0.21, 0.44), mats["anodized_alu"], col, bevel_width=0.018))
    parts.append(add_bevel_box("Galv_Face", (0.66, 0.03, 0.46), (gx, gy - 0.225, 0.44), mats["meter_face"], col, bevel_width=0.008))
    # Minimal tick marks: -, 0, + (center zero!)
    for i, ang_deg in enumerate((-42, -28, -14, 0, 14, 28, 42)):
        rad = math.radians(ang_deg)
        tx = gx + 0.20 * math.sin(rad)
        tz = 0.31 + 0.20 * math.cos(rad)
        tick_h = 0.065 if ang_deg in (-42, 0, 42) else 0.038
        parts.append(add_bevel_box(f"Galv_Tick_{i}", (0.012, 0.01, tick_h), (tx, gy - 0.242, tz), mats["insulator"], col, bevel_width=0.002, rot=(0, rad, 0)))
    parts.append(add_text_mesh("Galv_Txt_G", "G", 0.12, 0.006, (gx, gy - 0.243, 0.35), (math.pi * 0.5, 0, 0), mats["insulator"], col))
    parts.append(add_text_mesh("Galv_Txt_Neg", "-", 0.11, 0.006, (gx - 0.22, gy - 0.243, 0.54), (math.pi * 0.5, 0, 0), mats["wire_blue"], col))
    parts.append(add_text_mesh("Galv_Txt_0", "0", 0.10, 0.006, (gx, gy - 0.243, 0.59), (math.pi * 0.5, 0, 0), mats["insulator"], col))
    parts.append(add_text_mesh("Galv_Txt_Pos", "+", 0.11, 0.006, (gx + 0.22, gy - 0.243, 0.54), (math.pi * 0.5, 0, 0), mats["wire_red"], col))
    # Galvanometer binding posts
    parts.append(add_cylinder("Galv_Post_L", 0.04, 0.08, (gx - 0.26, gy + 0.12, 0.78), mats["brass"], col, verts=16))
    parts.append(add_cylinder("Galv_Post_R", 0.04, 0.08, (gx + 0.26, gy + 0.12, 0.78), mats["brass"], col, verts=16))

    # Flat copper busbar traces on circuit board connecting components
    parts.append(add_bevel_box("Bus_SW_Bulb", (0.58, 0.06, 0.025), (-0.64, sw_y, 0.10), mats["copper_bright"], col, bevel_width=0.004))
    parts.append(add_bevel_box("Bus_Bulb_Galv", (0.58, 0.06, 0.025), (0.64, sw_y, 0.10), mats["copper_bright"], col, bevel_width=0.004))

    circuit_obj = join_objects(parts, "External_Circuit", col, origin=(0.0, CIRCUIT_Y, 0.22))

    # Separate animated Knife Switch Blade + handle (origin at hinge (-1.48, sw_y, 0.25))
    sw_parts = []
    sw_parts.append(add_bevel_box("Switch_Blade", (0.62, 0.028, 0.075), (-1.18, sw_y, 0.255), mats["copper_bright"], col, bevel_width=0.006))
    sw_parts.append(add_cylinder("Switch_Handle_Stem", 0.022, 0.10, (-0.82, sw_y, 0.255), mats["brass"], col, rot=(0, math.pi * 0.5, 0), verts=16))
    sw_parts.append(add_cylinder("Switch_Handle_Grip", 0.046, 0.16, (-0.70, sw_y, 0.255), mats["wire_red"], col, rot=(0, math.pi * 0.5, 0), verts=20, bevel_width=0.014))
    switch_lever = join_objects(sw_parts, "Switch_Lever", col, origin=(-1.48, sw_y, 0.255))

    # Separate animated Galvanometer Needle (origin at pivot (gx, gy - 0.246, 0.30))
    needle_parts = []
    needle_parts.append(add_bevel_box("Galv_Needle_Bar", (0.016, 0.012, 0.27), (gx, gy - 0.248, 0.42), mats["meter_needle"], col, bevel_width=0.003))
    needle_parts.append(add_cylinder("Galv_Needle_Pivot", 0.028, 0.022, (gx, gy - 0.248, 0.30), mats["brass"], col, rot=(math.pi * 0.5, 0, 0), verts=18))
    needle_obj = join_objects(needle_parts, "Galvanometer_Needle", col, origin=(gx, gy - 0.248, 0.30))

    return circuit_obj, switch_lever, needle_obj


def build_bulb(mats, col):
    """Porcelain socket + brass collar + clear glass globe + coiled tungsten filament."""
    bx, by = 0.0, CIRCUIT_Y
    base_parts = []
    # Porcelain circular lamp holder base
    base_parts.append(add_cylinder("Bulb_Porcelain_Base", 0.34, 0.12, (bx, by, 0.15), mats["porcelain"], col, verts=36, bevel_width=0.025))
    base_parts.append(add_cylinder("Bulb_Porcelain_Dome", 0.24, 0.10, (bx, by, 0.23), mats["porcelain"], col, verts=32, bevel_width=0.02))
    # Brass screw socket collar
    base_parts.append(add_cylinder("Bulb_Brass_Socket", 0.165, 0.20, (bx, by, 0.35), mats["brass"], col, verts=32, bevel_width=0.012))
    # Subtle threaded ribs on brass cap
    for rz in (0.31, 0.355, 0.40):
        base_parts.append(add_tube_ring("Bulb_Thread", 0.155, 0.175, 0.022, (bx, by, rz), mats["brass"], col, axis='Z', verts=32))
    # Left/right binding screws
    base_parts.append(add_cylinder("Bulb_Screw_L", 0.042, 0.08, (bx - 0.29, by, 0.17), mats["brass"], col, verts=16))
    base_parts.append(add_cylinder("Bulb_Screw_R", 0.042, 0.08, (bx + 0.29, by, 0.17), mats["brass"], col, verts=16))
    # Internal glass stem + two thin support electrodes
    base_parts.append(add_cylinder("Bulb_Stem", 0.032, 0.28, (bx, by, 0.56), mats["brushed_steel"], col, verts=16))
    for sx in (-0.065, 0.065):
        base_parts.append(add_cylinder("Bulb_Electrode", 0.008, 0.26, (bx + sx, by, 0.62), mats["brushed_steel"], col, verts=10))
    bulb_base = join_objects(base_parts, "Bulb", col, origin=(bx, by, 0.42))

    # Glowing coiled tungsten filament (separate mesh so Three.js drives brightness smoothly)
    fil_pts = []
    for i in range(41):
        t = i / 40.0
        ang = t * 5.0 * 2.0 * math.pi
        fx = bx - 0.068 + 0.136 * t
        fz = 0.74 + 0.055 * math.sin(math.pi * t) + 0.015 * math.sin(ang)
        fy = by + 0.015 * math.cos(ang)
        fil_pts.append((fx, fy, fz))
    filament = add_curve_tube("Bulb_Filament", fil_pts, 0.011, mats["filament"], col, resolution=6, bevel_res=4)

    # Clear glass globe (pear-shaped Edison bulb profile using uv sphere + neck)
    globe = add_uv_sphere("Bulb_Glass", 0.275, (bx, by, 0.74), mats["bulb_glass"], col, segs=32, rings=22, scale=(1.0, 1.0, 1.12))
    globe.visible_shadow = False
    neck = add_cylinder("Bulb_Neck", 0.145, 0.22, (bx, by, 0.50), mats["bulb_glass"], col, verts=28)
    neck.visible_shadow = False
    bulb_glass = join_objects([globe, neck], "Bulb_Glass", col, origin=(bx, by, 0.72))

    return bulb_base, filament, bulb_glass


# ---------------------------------------------------------------------------
# Connecting Wires (Complete visual loop from Brushes -> Terminals -> Circuit)
# ---------------------------------------------------------------------------
def build_connecting_wires(mats, col):
    parts = []
    # Red wire: Carbon Brush 1 (-X, SR1_Y) -> Terminal A (-1.25, -2.38)
    red1 = [
        (-0.78, SR1_Y - 0.14, SHAFT_Z),
        (-1.08, SR1_Y - 0.25, SHAFT_Z - 0.26),
        (-1.35, -1.62, 0.72),
        (-1.42, -2.02, 0.34),
        (-1.25, -2.38, 0.24),
    ]
    parts.append(add_curve_tube("Wire_Brush1_TermA", red1, 0.028, mats["wire_red"], col, resolution=12, smooth_pts=True))

    # Red wire: Terminal A (-1.25, -2.38) -> Knife Switch Left (-1.52, CIRCUIT_Y)
    red2 = [
        (-1.25, -2.38, 0.24),
        (-1.54, -2.44, 0.22),
        (-1.60, CIRCUIT_Y + 0.12, 0.18),
        (-1.52, CIRCUIT_Y, 0.19),
    ]
    parts.append(add_curve_tube("Wire_TermA_Switch", red2, 0.026, mats["wire_red"], col, resolution=10, smooth_pts=True))

    # Blue wire: Carbon Brush 2 (+X, SR2_Y) -> Terminal B (+1.25, -2.38)
    blue1 = [
        (0.78, SR2_Y - 0.14, SHAFT_Z),
        (1.12, SR2_Y - 0.20, SHAFT_Z - 0.34),
        (1.36, -1.94, 0.68),
        (1.40, -2.14, 0.36),
        (1.25, -2.38, 0.24),
    ]
    parts.append(add_curve_tube("Wire_Brush2_TermB", blue1, 0.028, mats["wire_blue"], col, resolution=12, smooth_pts=True))

    # Blue wire: Terminal B (+1.25, -2.38) -> Galvanometer Right Post -> Circuit Board
    blue2 = [
        (1.25, -2.38, 0.24),
        (1.52, -2.46, 0.42),
        (1.50, CIRCUIT_Y + 0.14, 0.78),
    ]
    parts.append(add_curve_tube("Wire_TermB_Galv", blue2, 0.026, mats["wire_blue"], col, resolution=10, smooth_pts=True))

    # Short return jumper from Galvanometer Left Post -> Busbar right of bulb
    blue3 = [
        (0.98, CIRCUIT_Y + 0.14, 0.78),
        (0.84, CIRCUIT_Y + 0.16, 0.46),
        (0.82, CIRCUIT_Y, 0.115),
    ]
    parts.append(add_curve_tube("Wire_Galv_Bus", blue3, 0.024, mats["wire_blue"], col, resolution=10, smooth_pts=True))

    return join_objects(parts, "Connecting_Wires", col, origin=(0.0, -1.95, 0.60))


# ---------------------------------------------------------------------------
# Studio Lighting & Camera (for Blender render verification)
# ---------------------------------------------------------------------------
def setup_studio(col):
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE'
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.film_transparent = False

    # Deep navy science-lab world background
    world = bpy.data.worlds.get("World") or bpy.data.worlds.new("World")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.022, 0.042, 0.085, 1.0)
        bg.inputs["Strength"].default_value = 0.85

    # Key light (warm soft studio front-left-top)
    def add_area_light(name, loc, target, energy, size, color):
        ldata = bpy.data.lights.new(name=name, type='AREA')
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        link_to_col(lobj, col)
        lobj.location = loc
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
        return lobj

    add_area_light("Key_Light", (-4.8, -5.8, 5.2), (0.0, -0.5, 1.1), 900.0, 4.0, (1.0, 0.96, 0.90))
    add_area_light("Fill_Light", (5.5, -3.5, 3.6), (0.0, -0.4, 1.0), 420.0, 4.5, (0.72, 0.86, 1.0))
    add_area_light("Rim_Light", (0.8, 6.2, 4.6), (0.0, 0.0, 1.3), 750.0, 4.2, (0.45, 0.78, 1.0))

    # Main 3/4 Isometric Showcase Camera
    cam_data = bpy.data.cameras.new("Main_Camera")
    cam_data.lens = 38.0
    cam_obj = bpy.data.objects.new("Main_Camera", cam_data)
    link_to_col(cam_obj, col)
    cam_obj.location = (5.45, -7.85, 4.45)
    direction = Vector((0.0, -0.55, 0.92)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam_obj


# ---------------------------------------------------------------------------
# Basic animation inside Blender (so .blend file animates smoothly too)
# ---------------------------------------------------------------------------
def add_rotor_animation(rotor_parent):
    rotor_parent.rotation_mode = 'XYZ'
    rotor_parent.rotation_euler = (0.0, 0.0, 0.0)
    rotor_parent.keyframe_insert(data_path="rotation_euler", frame=1)
    rotor_parent.rotation_euler = (0.0, 2.0 * math.pi, 0.0)
    rotor_parent.keyframe_insert(data_path="rotation_euler", frame=121)

    if rotor_parent.animation_data and rotor_parent.animation_data.action:
        act = rotor_parent.animation_data.action
        # Linear interpolation across Blender versions
        fcurves = getattr(act, "fcurves", None)
        if fcurves:
            for fc in fcurves:
                for kp in fc.keyframe_points:
                    kp.interpolation = 'LINEAR'


# ---------------------------------------------------------------------------
# Build All
# ---------------------------------------------------------------------------
def build_ac_generator():
    reset_scene_for_project()
    mats = make_materials()

    root_col = make_collection("AC_Generator")
    col_mag = make_collection("Magnetic_System", root_col)
    col_rot = make_collection("Rotating_System", root_col)
    col_con = make_collection("Electrical_Contacts", root_col)
    col_out = make_collection("Output_System", root_col)
    col_sup = make_collection("Supporting_Structure", root_col)
    col_stu = make_collection("Studio")

    # Supporting frame
    frame = build_supporting_frame(mats, col_sup)

    # Magnetic system
    north = build_magnetic_pole(-1, "North_Pole", mats["north_red"], mats["brushed_steel"], mats["pole_label"], mats["cast_iron"], col_mag)
    south = build_magnetic_pole(1, "South_Pole", mats["south_blue"], mats["brushed_steel"], mats["pole_label"], mats["cast_iron"], col_mag)
    field_region = build_magnetic_field(mats, col_mag)
    field_lines = build_magnetic_field_lines(mats, col_mag)

    # Rotating system (all parented under Rotor_Assembly at (0, 0, SHAFT_Z))
    rotor = build_rotor_empty(col_rot)
    shaft = build_shaft(mats, col_rot, rotor)
    armature = build_armature(mats, col_rot, rotor)
    coil = build_copper_coil(mats, col_rot, rotor)
    sr1 = build_slip_ring("Slip_Ring_1", SR1_Y, math.radians(135), mats["brass"], mats, col_rot, rotor)
    sr2 = build_slip_ring("Slip_Ring_2", SR2_Y, math.radians(-45), mats["copper_bright"], mats, col_rot, rotor)
    crank = build_mechanical_crank(mats, col_rot, rotor)

    # Bearings (stationary)
    bearings = build_bearings(mats, col_rot)

    # Electrical contact system (stationary carbon brushes)
    brush1 = build_carbon_brush(-1, "Carbon_Brush_1", SR1_Y, mats, col_con)
    brush2 = build_carbon_brush(1, "Carbon_Brush_2", SR2_Y, mats, col_con)

    # Output system
    terminals = build_output_terminals(mats, col_out)
    circuit, sw_lever, galv_needle = build_external_circuit(mats, col_out)
    bulb, filament, bulb_glass = build_bulb(mats, col_out)
    wires = build_connecting_wires(mats, col_out)

    # Studio lights & camera
    setup_studio(col_stu)

    # Keyframe rotor rotation
    add_rotor_animation(rotor)

    bpy.context.view_layer.update()

    # Save .blend file
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

    # Select only AC_Generator objects for clean GLB export (exclude Studio lights/camera)
    bpy.ops.object.select_all(action='DESELECT')
    exported_names = []
    for obj in bpy.data.objects:
        if obj.name in ("Main_Camera", "Key_Light", "Fill_Light", "Rim_Light"):
            continue
        obj.select_set(True)
        exported_names.append(obj.name)

    bpy.ops.export_scene.gltf(
        filepath=GLB_PATH,
        export_format='GLB',
        use_selection=True,
        export_yup=True,
        export_apply=False,
        export_materials='EXPORT',
        export_lights=False,
        export_cameras=False,
        export_animations=False,  # Three.js drives live interactive rotation, AC wave & switch smoothly
    )

    return {
        "blend_path": BLEND_PATH,
        "glb_path": GLB_PATH,
        "glb_size_bytes": os.path.getsize(GLB_PATH) if os.path.exists(GLB_PATH) else 0,
        "exported_objects": sorted(exported_names),
        "object_count": len(exported_names),
    }


if __name__ == "__main__":
    info = build_ac_generator()
    print(info)
