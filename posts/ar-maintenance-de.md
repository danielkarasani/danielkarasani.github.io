# Wirtschaftlichkeit & Methodik von AR in der industriellen Instandhaltung

*Veröffentlicht am 15. Mai 2026 · Engineering & Research*

Ungeplante Anlagenstillstände zählen zu den größten Kostentreibern in der Lebensmittelindustrie – verschärft durch strenge Hygienevorschriften, mehrsprachige Instandhaltungsteams und eng verkettete Produktionslinien. Basierend auf der Methodik meiner Bachelorarbeit in einer anonymisierten europäischen Produktionsumgebung fasst dieser Beitrag das Bewertungsmodell, die Systemarchitektur sowie die finanzielle Realität hinter industrieller Augmented Reality (AR) zusammen.

![AR-gestütztes Instandhaltungs-Framework](images/ar-maintenance-framework.svg)

> „Eine technologische Innovation ist nur so wertvoll wie die operative Reibung, die sie beseitigt.“

## 1. Mixed-Methods-Diagnose & die Lücke zwischen CMMS und SCADA

Ob AR tatsächlich messbaren Nutzen stiftet, lässt sich nicht technologiegetrieben, sondern nur über empirische Problemidentifikation klären (*Palmarini et al., 2018; Santi et al., 2021*). Ein **Mixed-Methods-Ansatz** aus quantitativer CMMS-Auftragsanalyse und qualitativen Werkstatt-Interviews zeigte zwei zentrale Erkenntnisse:
- **CMMS-Arbeitszeiten ≠ reale Linienausfallzeit:** Erfasste Instandhaltungsdauern spiegeln häufig manuelle Rückmeldungen oder Arbeiten während geplanter Stillstände wider. Belastbare Ausfallkostenanalysen erfordern die Kopplung von CMMS-Aufträgen mit automatisierten **SCADA-/SPS-Stillstandsdaten**.
- **Warum pauschale „digitale Handbücher“ scheitern:** Der Großteil wiederkehrender Routinewartungen dauert **unter einer Stunde** und weist geringe Komplexität auf. Für kurze Standardprüfungen übersteigt der Rüstaufwand einer AR-Sitzung den zeitlichen Nutzen.

Der Strategiewechsel von einem *technologiegetriebenen* Rollout hin zu einem **anwendungsfallbasierten (Use-Case-driven) Konzept** fokussiert zwei wirkungsvolle Schwerpunkte:

1. **Use Case 1 — Gezielte Expertenführung & Remote Support:** Beschränkt auf komplexe, mehrstufige mechanische Eingriffe, präzise Antriebs-/Justagearbeiten und Störungsdiagnosen an kritischen Verpackungs- und Prozessanlagen, bei denen hohe kognitive Last oder Expertenengpässe auftreten (*Alves et al., 2021; Mourtzis et al., 2020*).
2. **Use Case 2 — AR-gestütztes Condition Monitoring (CM) & „Hidden Failures“:** Echtzeit-Einblendung von IIoT-Zustandsdaten (Vibration, Temperatur, Druck, Stromaufnahme) über bestehende **QR-Code-Etiketten** – insbesondere für oft übersehene Versorgungsaggregate (z. B. Druckluft, Kälteerzeuger, HVAC), deren Defekte sonst erst über verzögerte Folgesymptome auffallen.

## 2. Zehn-Stufen-Workflow im geschlossenen AR–CMMS-Kreislauf

Im industriellen Alltag entfaltet AR seinen Mehrwert erst als visuelle Schnittstelle zu CMMS und IIoT (*Wang et al., 2024*):

1. **Anlagenidentifikation:** Scan des vorhandenen QR-Markers per Industrie-Tablet oder Datenbrille.
2. **CMMS-Abfrage:** Übergabe der eindeutigen Equipment-ID an die CMMS-Schnittstelle.
3. **Datenaggregation:** Abruf von Historie, Prüfplänen sowie aktuellen SCADA-/Sensor-Gesundheitswerten.
4. **Ersatzteil- & Wegführung:** Anzeige von Lagerfach-Codes und gezielte Navigation zur betroffenen Anlage.
5. **Verpflichtendes Sicherheits- & LOTO-Gate:** Vor Freigabe der Arbeitsschritte erzwingt das System die Prüfung von Arbeitsfreigaben, Lockout-Tagout (LOTO) und Gefahrhinweisen (Druck, Temperatur, Mechanik).
6. **Kontextbezogene Ausführungshilfe:** Einblendung von Einstellmaßen, Live-Messwerten und optionaler Remote-Unterstützung durch Fachexperten (*Nee & Ong, 2022*).
7. **Hygiene- & Qualitätsfreigabe:** Dokumentierte Kontrolle lebensmittelrechtlicher Reinigungs- und Werkzeugregeln vor Wiederanlauf.
8. **Strukturierte Rückmeldung vor Ort:** Direkte Erfassung von Messwerten, Fotos und Prüfergebnissen.
9. **Bidirektionale Synchronisation:** Automatisierte Rückübertragung in das CMMS ohne Medienbruch.
10. **KPI-Steuerung:** Laufende Aktualisierung von **MTTR**, **MTBF**, **MTTF** und **First-Time Fix Rate**.

## 3. Investitionsrechnung: Warum der statische ROI in die Irre führt

Für eine belastbare Investitionsentscheidung reicht eine undiskontierte Betrachtung (**Simple ROI / statische Amortisation**) nicht aus. Die Wirtschaftlichkeitsmethodik der Arbeit stellt statische Kennzahlen einer dynamischen **Time-Value-of-Money-Analyse (Kapitalwert NPV, interner Zinsfuß IRR, dynamische Amortisation)** über einen konservativen **5-Jahres-Technologielaufzeit-Horizont** bei **10 % Kalkulationszinssatz (Hurdle Rate)** über Sensitivitätsszenarien von **15 % bis 30 % Ausfallkostenreduktion** gegenüber:

- **Die 25-%-Falle:** Bereits eine mittlere Reduktion von 25 % kann statisch einen positiven ROI (~4,4 Jahre Amortisation) ausweisen, verfehlt jedoch bei **10 % Diskontierung** einen positiven Kapitalwert (NPV < 0) und die geforderte Mindestverzinsung.
- **Die 30-%-Wirtschaftlichkeitsschwelle:** Erst ab rund **30 % nachhaltiger Senkung** ungeplanter Stillstandskosten an kontinuierlich betriebenen Engpasslinien übersteigt die Investition sowohl die 10-%-Hurdle-Rate als auch das Obsoleszenzrisiko innerhalb des 5-Jahres-Fensters.
- **Konservatives Basismodell:** Kurzlebige staatliche Förderprogramme oder steuerliche Anreize werden im Basisszenario bewusst ausgeklammert, da Fördertöpfe vor Projektgenehmigung auslaufen können. Eine vollständige **Total-Cost-of-Ownership-(TCO)-Rechnung** berücksichtigt zudem wiederkehrende SaaS-Lizenzen, 3D-Content-Pflege, anteilige WLAN-/Server-Infrastruktur sowie Hardware-Ersatzzyklen.

## 4. Stufenweiser Hardware-Fahrplan & SWOT-Synthese

| Dimension | Zentrale Ergebnisse der Methodik |
| :--- | :--- |
| **Stärken (Strengths)** | Kontextuelle Fehlertransparenz, sprachneutrale Piktogramme für internationale Teams, schnelleres Onboarding, standortunabhängiger Remote-Support |
| **Schwächen (Weaknesses)** | Ergonomie- und SWaP-Grenzen (Größe, Gewicht, Energie) bei Datenbrillen, Tracking-Robustheit sowie Aufwand für 3D-Workflow-Pflege |
| **Chancen (Opportunities)** | Konvergenz mit IIoT, Digitalen Zwillingen und KI-gestützter Predictive Maintenance; sinkende Hardwarekosten |
| **Risiken (Threats)** | Hohe (~30 %) Break-even-Schwelle, schnelle Hardware-Obsoleszenz, OT/IT-Cybersicherheit sowie Akzeptanzhürden im Betrieb |

Statt einer verfrühten Vollbeschaffung teurer AR-Datenbrillen empfiehlt die Methodik einen **mehrstufigen Rollout im Sinne von Industrie 5.0**: Start auf robusten **Industrie-Tablets und Smartphones** mit bestehenden QR-Codes zur Validierung von Live-CM-Daten an kritischen Engpässen – und gezielter Einsatz von **Optical-/Video-See-Through-HMDs** ausschließlich dort, wo beidhändiges Arbeiten zwingend erforderlich ist.
