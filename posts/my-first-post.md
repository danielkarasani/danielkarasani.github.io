# The Business Case for AR in Industrial Maintenance: Methodology & Economic Reality

*Published on 15 May 2026 · Engineering & Research*

Unplanned equipment downtime remains one of the largest cost drivers in modern food manufacturing—where stringent hygiene regulations, diverse multilingual workforces, and continuous line interdependencies amplify every minute of stoppage. Building on my Bachelor thesis research into an anonymised European food-manufacturing environment, this note outlines the methodological framework, system architecture, and financial hurdles behind practical Augmented Reality (AR) deployment.

![AR-Supported Industrial Maintenance Framework](images/ar-maintenance-framework.svg)

> "A technological innovation is only as valuable as the operational friction it eliminates."

## 1. Mixed-Methods Diagnosis & The CMMS–SCADA Data Gap

Evaluating whether AR genuinely creates industrial value requires moving past technology-first hype (*Palmarini et al., 2018; Santi et al., 2021*). A **mixed-methods methodology** combining quantitative CMMS order-duration screening with qualitative shop-floor technician feedback uncovered two structural realities:
- **CMMS Hours ≠ True Line Stoppage:** Logged maintenance order durations frequently reflect manual reporting variance or interventions executed during scheduled stops rather than net equipment outage. Accurate root-cause economics require synchronising CMMS records with automated **SCADA / PLC downtime telemetry**.
- **Why Generic "Digital User Manuals" Fail:** The vast majority of recurring, scheduled maintenance routines conclude in **under one hour** with low procedural complexity. For short, repetitive checks, launching a dedicated AR session adds time rather than removing friction.

Shifting from a *technology-driven* rollout to a **use-case-driven strategy** isolates two high-leverage archetypes:

1. **Use Case 1 — Targeted Procedural & Remote Guidance:** Reserved strictly for complex, multi-step mechanical overhauls, precision timing adjustments, and specialist troubleshooting on high-impact packaging and processing assets where cognitive load and scarce expertise prolong recovery (*Alves et al., 2021; Mourtzis et al., 2020*).
2. **Use Case 2 — AR Condition Monitoring (CM) & "Hidden Failures":** Overlaying live IIoT telemetry (vibration, temperature, pressure, current draw) onto physical assets via existing **QR equipment markers**—especially targeting utility "monitoring blind spots" (external cooling units, compressed air, HVAC) where faults otherwise surface only as lagging downstream symptoms.

## 2. Ten-Step Closed-Loop AR–CMMS Workflow

For industrial viability, AR cannot operate as an isolated viewer; it must act as the spatial frontend to an integrated CMMS + IIoT backbone (*Wang et al., 2024*):

1. **Asset Identification:** Technician scans an existing QR marker via tablet or headset.
2. **CMMS Lookup:** Application queries the CMMS API using the unique equipment identifier.
3. **Health Index Retrieval:** Backend aggregates maintenance history, SOPs, and SCADA/IIoT sensor health metrics.
4. **Spare-Parts & Route Guidance:** System highlights warehouse storage bins and guides shop-floor navigation.
5. **Mandatory LOTO & Hazard Gate:** Before unlocking task steps, the interface enforces Lockout-Tagout (LOTO) power isolation, approved work-permit verification, and high-pressure/thermal hazard warnings.
6. **Spatial Execution Overlay:** Context-aware visuals (torque specs, alignment references, live sensor overlays) and optional remote expert escalation support step-by-step execution (*Nee & Ong, 2022*).
7. **Hygiene & Quality Sign-Off:** Prompts mandatory food-safety sanitation and tool-removal checks before restart.
8. **Hands-Free / Structured Data Entry:** Technician logs measurements, photos, and pass/fail outcomes in situ.
9. **API Write-Back:** Results synchronise back to the CMMS without paper or double entry.
10. **KPI Feedback Loop:** Updates plant baselines for **MTTR**, **MTBF**, **MTTF**, and **First-Time Fix Rate**.

## 3. Investment Appraisal Methodology: Why Simple ROI Misleads

Financial justification is where industrial AR pilots most frequently stumble. A rigorous business case must benchmark naive **Simple ROI / Simple Payback** against **Time Value of Money (TVM)** discipline (**NPV, IRR, and Discounted Payback**) over a conservative **5-year hardware lifecycle** (reflecting HMD battery degradation and rapid device obsolescence) at a representative **10% corporate hurdle/discount rate** across **15%–30% critical downtime-reduction sensitivity scenarios**:

- **The 25% Trap:** Moderate failure-cost reductions (around 25%) can display a positive undiscounted ROI and ~4.4-year simple payback, yet still generate a **negative Net Present Value (NPV)** and an **IRR below the 10% hurdle rate**.
- **The 30% Viability Threshold:** Achieving positive NPV and clearing the ~5-year technology lifecycle typically demands at least **~30% sustained reduction** in critical unplanned failure costs on continuously operated bottleneck lines.
- **Conservative Modeling:** Robust capital-budgeting baselines intentionally exclude transient public Industry 4.0/5.0 tax credits or safety subsidies (due to rapid policy and fund depletion cycles) while accounting in a full **Total Cost of Ownership (TCO)** review for recurring SaaS licensing, 3D workflow authoring, shared WLAN/server allocation, and hardware refresh cycles.

## 4. Tiered Hardware Roadmap & SWOT Synthesis

| Dimension | Core Thesis Findings |
| :--- | :--- |
| **Strengths** | Contextual fault visibility, language-neutral iconography for diverse teams, faster novice onboarding, and decoupled remote expert support |
| **Weaknesses** | Strict headset SWaP (size, weight, power) ergonomics, shop-floor tracking sensitivity, and ongoing effort to author/maintain 3D workflows |
| **Opportunities** | Convergence of IIoT, Digital Twins, AI object recognition, and predictive maintenance alerts; long-term hardware price declines |
| **Threats** | High (~30%) downtime-reduction break-even bar, rapid hardware obsolescence, OT/IT cybersecurity exposure, and operator scepticism |

Rather than procuring expensive head-mounted displays (HMDs) plant-wide upfront, the recommended deployment follows a **tiered roadmap** aligned with **Industry 5.0**: begin with rugged **industrial tablets/smartphones** tied to existing QR equipment markers to validate live SCADA/CMMS condition monitoring on critical bottleneck assets, and reserve specialised **Optical/Video See-Through HMDs** strictly for verified hands-free mechanical interventions.
