# Shipping Warehouse Intralogistics Automation: Industry Challenge at duka AG

*Published on 20 January 2024 · Engineering & Research*

Transitioning a high-throughput dispatch facility from manual pallet handling to automated guided vehicles (AGVs) requires solving real physical bottlenecks without interrupting live customer shipments. During a seven-student **Industry Challenge** in partnership with South Tyrolean shower-enclosure manufacturer **duka AG** (~300,000 enclosures/year), our team engineered an intralogistics automation roadmap validated with AutoCAD path modelling, video-timed workflows, and a multi-scenario business case.

![duka AG shipping warehouse hybrid AGV intralogistics architecture](images/duka-intralogistics-architecture.svg)

## Baseline Material Flow & Bottleneck Diagnosis

Operating data inside the shipping warehouse highlighted immediate automation leverage:
- **Buffer & Palletisation Load:** Automated buffer warehouse with **2,800 package slots** processing **~1,400 packages/day in and out** (~7 packages/pallet), requiring **25 pallets/hour (2.4 min takt)** across **224 truck-sorted dispatch bays**.
- **Empty-Pallet Supply:** **~200 empty pallets/day** required at induction (~150 with blue protective frames, ~50 standard), currently fed via a manual **Stapler-Weico** station alongside forklift handling.
- **Exception Handling Overhead:** Roughly **40% of daily pallets (~80/day)** are ejected before the final cabin onto an **Express exit** for manual completion, plus **+10 high-priority orders**, **+10 general exceptions**, and **~2 RFID scanning faults per day**.

## Three-Tier Trade-Off & Recommended Hybrid System

Instead of forcing an over-engineered greenfield overhaul, we benchmarked three structured architecture options:

| Scenario | Core Architecture | Engineering Trade-Off |
| :--- | :--- | :--- |
| **Minimal** | 2 AGVs while retaining *Stapler-Weico* | Lowest initial spend, leaves manual empty-pallet handling unresolved |
| **Maximal** | Full conveyor extension + pallet inspection machine + robotic frame cell | High CAPEX and unacceptable downtime risk during civil works |
| **Hybrid (Recommended)** | **2× counterweight AGVs** (no straddle legs, e.g. ROFA/MLR Phoenix AH 1.0) + extended roller conveyors + **3-pallet buffer** + auto pallet magazine | Retires *Stapler-Weico*, handles full transverse pallet pickup, enables 4-phase installation during holiday shutdowns |

Eliminating straddle legs on the counterweight AGVs proved critical: it allows orthogonal/transverse Euro-pallet extraction directly from existing roller lanes without rebuilding racks or floor civil structures.

## AutoCAD Time-Motion Validation

Measuring physical aisles directly inside the AutoCAD warehouse layout (**22.6 m**, **45.9 m**, and **23.3 m** runs) at **2.0 m/s (7.2 km/h)** cruise speed combined with **10 s / 8 s video-timed load transfers**:
- **Smart Cycle Time:** **81.1 s (1.4 min)** average, **86.9 s (1.45 min)** peak.
- **Non-Optimised Worst Case:** **109.5 s (1.8 min)** — still comfortably faster than the **2.4 min shipping takt**.
- **Fleet Sizing Decision:** One AGV satisfies nominal line throughput, whereas **two AGVs** provide operational redundancy plus parallel coverage of Express-exit and empty-pallet magazine cycles.

## Investment & Payback

Combining vendor equipment budgets (**2 × €60,000** AGVs + **€40,000** automated empty-pallet magazine) with dismantling effort (**360 technician hours × €47.15/h = €16,974**) totals **€176,974** core CAPEX. Against annual operational savings of **€80,000/year** (reallocating **2 FTE/shift** across dual shifts from repetitive transport to higher-value tasks), the hybrid solution delivers a **1.5–3 year payback** and an estimated **~36% 3-year ROI** with a staged **4-phase switchover** timed around factory holiday windows.
