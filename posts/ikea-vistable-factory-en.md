# Factory Planning, Line Balancing & `visTABLE` Layout: IKEA-ALVE Production Facility

*Published on 4 June 2024 · Engineering & Research*

Designing an industrial manufacturing site requires uniting strategic macro-economics with centimetre-level intralogistics and shop-floor ergonomics. In a two-person industrial engineering project at the Free University of Bozen-Bolzano (`unibz`), we executed an end-to-end greenfield factory design for the **IKEA-ALVE** product family, moving from European location scoring through Lean assembly balancing and **3D `visTABLE` layout optimisation**.

![3D visTABLE factory layout overview for IKEA-ALVE](images/ikea-vistable-layout-1.webp)

## 1. European Site Selection & 30-Year Break-Even Analysis

Evaluating four candidate European manufacturing locations (**Spain, Portugal, Slovakia, and Poland**) across capital expenditure, ~10% structural fixed-cost differentials, transport costs, labour economics, and tax/subsidy incentives over a 30-year horizon produced clear capacity break-even boundaries:
- **Slovakia:** Most cost-effective at very low volumes (**≤ 900 units**).
- **Portugal:** Optimal intermediate band between **100 and 3,800 units** (depending on fixed-cost sensitivity).
- **Spain:** Overall optimal European location above **3,900 units**, combining the lowest variable/distribution/tax rates, ~10% lower fixed facility costs, and the strongest regional subsidies.
- **Poland:** Never achieved lowest total cost at any point along the break-even curve.

## 2. Assembly Line Balancing & Bottleneck Verification

Based on customer demand, we sized the line to a **customer takt time of ~1,329 s** and enforced a **maximum production time ceiling of 1,268 s** across **five sequential workstations**. Modelling the complete task precedence graph allowed us to compare classical heuristics head-to-head:
- **LCR (Longest Operation Time First)** vs. **LNFT (Least Number of Following Tasks)**: **LNFT** delivered a marginally higher balancing efficiency and smoother workload distribution.
- **Station 2** emerged cleanly as the paced bottleneck driving line replenishment cadence.

![Close-up 3D ergonomic workstation flow in visTABLE](images/ikea-vistable-assembly.webp)

## 3. Lean Pull Control (Kanban & CONWIP) & Quantitative Cobot Rejection

To prevent work-in-progress buffers from concealing station starvation, we dimensioned **Kanban** and **CONWIP** loops for high-turnover hardware (including wooden dowels and dual fastener SKUs such as part **`101350`**).

When evaluating collaborative robotics (**Cobot**, baseline **75% OEE**, throughput **2.748 units/h**), quantitative throughput calculations led us to **reject deployment** under baseline specs because it would constrain overall line output compared to manual assembly. However, subsequent reliability modelling proved that installing **parallel redundancy on critical electronic control components** lifts subsystem reliability significantly above the 75% threshold, which gives a concrete engineering trigger for future automation.

## 4. `CRAFT`, `ALDEP` & Interactive `visTABLE` 3D Layout

Using mathematical from-to material flow matrices across **eight functional departments** (Production `488.9 m²`, Warehouse `451.0 m²`, Corridors `311.4 m²`, Receiving `130.0 m²`, Maintenance `105.0 m²`, Dispatch `100.0 m²`, Offices/R&D, Direct Sales):
- **`CRAFT`** adjacency scoring achieved a strong layout score of **`112`**.
- **`ALDEP`** sweep width **`4`** isolated one feasible baseline topology, while sweep width **`5`** opened multiple strong alternatives.
- Final layout selection combined formal **Utility Analysis (*Nutzwertanalyse*)** and **Investment Appraisal**, validated visually in **3D `visTABLE`** to verify forklift aisle clearances, truck dock geometry, and line-of-sight replenishment.

![2D visTABLE material flow and area utilisation map](images/ikea-vistable-layout-2.webp)
