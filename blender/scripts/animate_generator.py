"""
AC Generator Explorer - Animation Setup Script for Blender 5.x
Adds synchronized animation keyframes for:
  - Rotor_Assembly (continuous 360-degree rotation around Y axis)
  - Galvanometer_Needle (oscillating left/right in phase with sin(theta))
  - Switch_Lever (closed during main AC cycle)
  - Bulb_Filament emission strength (pulses smoothly with sin^2(theta))

Run inside Blender after create_generator.py or open ac_generator.blend first.
"""

import math
import bpy


def set_linear_fcurves(obj):
    if obj and obj.animation_data and obj.animation_data.action:
        act = obj.animation_data.action
        fcurves = getattr(act, "fcurves", None)
        if fcurves:
            for fc in fcurves:
                for kp in fc.keyframe_points:
                    kp.interpolation = 'LINEAR'


def animate_ac_generator(frame_start=1, frame_end=121):
    scene = bpy.context.scene
    scene.frame_start = frame_start
    scene.frame_end = frame_end - 1
    scene.render.fps = 30

    rotor = bpy.data.objects.get("Rotor_Assembly")
    needle = bpy.data.objects.get("Galvanometer_Needle")
    switch = bpy.data.objects.get("Switch_Lever")
    filament_mat = bpy.data.materials.get("Mat_Bulb_Filament")

    # 1. Rotor full 360-degree rotation
    if rotor:
        rotor.animation_data_clear()
        rotor.rotation_mode = 'XYZ'
        rotor.rotation_euler = (0.0, 0.0, 0.0)
        rotor.keyframe_insert(data_path="rotation_euler", frame=frame_start)
        rotor.rotation_euler = (0.0, 2.0 * math.pi, 0.0)
        rotor.keyframe_insert(data_path="rotation_euler", frame=frame_end)
        set_linear_fcurves(rotor)

    # 2. Switch closed position
    if switch:
        switch.rotation_mode = 'XYZ'
        switch.rotation_euler = (0.0, 0.0, 0.0)

    # 3. Galvanometer needle swings with induced EMF = sin(theta)
    if needle:
        needle.animation_data_clear()
        needle.rotation_mode = 'XYZ'
        max_angle = math.radians(38.0)
        steps = 24
        for i in range(steps + 1):
            t = i / steps
            frame = int(round(frame_start + t * (frame_end - frame_start)))
            theta = t * 2.0 * math.pi
            needle.rotation_euler = (0.0, math.sin(theta) * max_angle, 0.0)
            needle.keyframe_insert(data_path="rotation_euler", frame=frame)
        set_linear_fcurves(needle)

    # 4. Filament emission brightness tracks sin^2(theta)
    if filament_mat and filament_mat.use_nodes:
        bsdf = next(
            (n for n in filament_mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'),
            None,
        )
        if bsdf and "Emission Strength" in bsdf.inputs:
            inp = bsdf.inputs["Emission Strength"]
            steps = 24
            for i in range(steps + 1):
                t = i / steps
                frame = int(round(frame_start + t * (frame_end - frame_start)))
                theta = t * 2.0 * math.pi
                inp.default_value = 0.6 + 8.5 * (math.sin(theta) ** 2)
                inp.keyframe_insert(data_path="default_value", frame=frame)

    return {
        "rotor": bool(rotor),
        "needle": bool(needle),
        "switch": bool(switch),
        "filament": bool(filament_mat),
        "frames": [frame_start, frame_end - 1],
    }


if __name__ == "__main__":
    print(animate_ac_generator())
