# PLC Control Architecture for a 3-Axis Vacuum Gripper Robot (VGR)

*Published on 10 July 2024 · Engineering & Research*

In automated production cells, multi-axis transfer robots connect machining, storage, and sorting stations into a continuous material flow. During the *Process Control & Industrial Automation* (PCIA) laboratory at the Free University of Bozen-Bolzano (`unibz`), four stations ran on a 24V **Fischertechnik Training Factory Industry 4.0 (`#554868`)** testbed: Multi-Processing (`MPO`), High-Bay Warehouse (`HBW`), Sorting & Detection (`SSC+DSP`), and the **3-Axis Vacuum Gripper Robot (`VGR`)**. I engineered and documented the complete **VGR station** control software as a dedicated solo module.

![3-Axis Vacuum Gripper Robot IEC 61131-3 PLC Architecture](images/vgr-plc-overview.svg)

## Station Kinematics & Hardware I/O

The VGR operates in cylindrical coordinates (`angle`, `radius`, `height`) across a working envelope of **270° X-axis rotation**, **140 mm Y-axis radial reach**, and **120 mm Z-axis vertical lift**. Seven discrete pickup and deposit positions connect the surrounding warehouse and processing conveyors.

| Subsystem | Channel Specification | Role in Control Loop |
| :--- | :--- | :--- |
| **Position Feedback** | 3× Incremental Encoders | Continuous angular, radial, and vertical coordinate tracking |
| **Reference Switches** | 3× Hardware Limit Switches | Deterministic zero-point calibration during startup |
| **Actuation** | 3× PWM Motor Outputs | Speed and direction modulation for all three axes |
| **End-Effector** | Compressor + 3/2-Way Solenoid Valve | Vacuum generation and controlled workpiece release |

## Modular IEC 61131-3 Software Design

To keep machine logic transparent and maintainable, I structured the controller into a top-level **`MAIN`** Program Organisation Unit (POU) delegating hardware behaviour to specialised Function Blocks (FBs).

![VGR Control State Chart](images/vgr-plc-state-chart.webp)

1. **`Homing` Calibration Block:** On startup, the homing routine writes an offset of **`20000`** to the encoder registers, targets **`1000`**, drives every axis cleanly onto its mechanical limit switch, calibrates each reference counter to **`1000`**, and asserts **`homed := TRUE`** before allowing autonomous cycles.
2. **`Position2Coordinates` Lookup:** Translates symbolic station IDs (`1`–`7`) into target tuples `(angle, radius, height)`.
3. **`Position_Control` & Collision Avoidance:** Compares real-time encoder values against target coordinates via absolute-difference checks and modulates the three PWM outputs. Crucially, the Z-axis raises cleanly to safe target clearance *before* radial/rotational slewing completes, preventing physical collisions with peripheral stations.
4. **Pneumatic Vacuum Sequencing:** Synchronises compressor activation and the 3/2-way valve with `TargetReached` handshake signals.

![Closed-loop Position_Control FBD PLC Logic](images/vgr-plc-code.webp)

## Engineering Review & Next-Iteration Hardening

Once multi-station pick-and-place cycles ran reliably on the physical lab rig, I documented three architectural refinements for production hardening:
- Refactor axis control into generic, parameterisable Function Blocks rather than duplicating per-axis FB instances.
- Restrict global variable (`GVL`) access strictly to **`MAIN`**, passing state cleanly through FB interfaces to simplify commissioning and unit testing.
- Switch the pneumatic compressor to **on-demand activation** during pick/hold windows rather than continuous idling to reduce acoustic noise and energy draw.
