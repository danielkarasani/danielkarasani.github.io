# Excel/VBA Production Planning & Control (PPS) System: Konditorei MAX

*Published on 5 May 2023 · Engineering & Research*

Small- and medium-sized manufacturing businesses rarely fail from a lack of ERP theory. They struggle because classical formulas remain locked inside static lecture slides rather than usable operator workflows. In a three-student industrial engineering project at the Free University of Bozen-Bolzano (`unibz`), we designed a self-contained **Production Planning & Control (`PPS`) tool** in **Excel and VBA** for the bakery/confectionery case study **Konditorei MAX**.

![Konditorei MAX Excel/VBA PPS Architecture](images/pps-konditorei-architecture.svg)

## Modular 19-Sheet System Architecture

Built across **19 interconnected worksheets**, **65 automated charts**, and custom **VBA macros**, the workbook separates master cost/forecast engineering from intuitive operator entry:
- **Interactive Control Hub (`Startmenü`):** Macro-driven dispatcher with spin-button selectors (`KW`, SKU selection) allowing planners to open any article view in one click without browsing formulas.
- **Statistical & Forecast Core (`Vorjahr`, `Saisonalitäten`, `Prognose KW`, `Prognose`):** Processes full prior-year 52-week series across **12 SKUs** (apple strudel, 7 cakes/pastries, 4 seasonal ice-cream varieties), computing **minimum, maximum, arithmetic mean, standard deviation, and coefficient of variation (CV)** mapped against **6 seasonal demand regimes**.
- **Master Parameter Sheet (`Angaben`):** Enforces a **95% target service level (`z = 1.645`)**, **30% annual inventory holding-cost index**, standardised operator labour rate of **€0.417/min (€25/h)**, and category setup/order costs (**Strudel €112.50**, **Slices/Pastries €8.33**, **Ice Cream €14.58**).
- **12 Dedicated Article Dashboards:** Each SKU tracks weekly projected demand, beginning/ending inventory, cumulative production, and recommended batch sizes.

![Konditorei MAX Startmenü VBA user interface](images/pps-konditorei-tool-ui.webp)

## Quantified EOQ Batch Size Improvements (`Losgröße`)

Evaluating classical **Andler Economic Order Quantity (EOQ)** vs. legacy production batches revealed over-frequent setups on high-runner pastries and subtle over-batching on seasonal ice creams:

| SKU | Legacy Lot Size | Optimal EOQ Lot Size | Planning Insight |
| :--- | :---: | :---: | :--- |
| **Apfelstrudel** | 280 | **396** | Higher setup cost (€112.50) justifies larger consolidated runs |
| **Cremeschnitte** | 400 | **900** | Strong weekly throughput supports 2.25× batch sizing |
| **Schokoschnitte** | 400 | **650** | Reduced setup frequency & smoother bakery capacity |
| **Buchweizenschnitte** | 200 | **550** | Eliminates unnecessary small-batch setup changeovers |
| **Vanilleeis** | 60 | **105** | Larger seasonal campaign lot vs. holding cost |
| **Schokoeis** | 60 | **85** | Balanced holding vs. change-over trade-off |
| **Kastanienherz** | 400 | **400** | Legacy batch already matched mathematical optimum |
| **Früchteschnitte / Jogurtschnitte** | 350 | **300** | Tighter lot avoids spoilage/holding excess |
| **Kastanienschnitte** | 400 | **300** | Right-sized downward to trim carrying cost |
| **Erdbeereis / Zitroneneis** | 45 | **40** | Fine-tuned smaller summer batch size |

## Industrial Takeaway

By wrapping stochastic safety stock (`z = 1.645`), 6-season forecasting, and EOQ mathematics inside an operator-friendly VBA shell, production supervisors gain transparent weekly batch proposals backed directly by live cost sensitivity rather than intuition.
