# Produktionsplanung & -steuerung (PPS) in Excel/VBA: Konditorei MAX

*Veröffentlicht am 5. Mai 2023 · Engineering & Research*

Kleine und mittlere Fertigungsbetriebe scheitern in der Praxis selten am Mangel an theoretischen Formeln, sondern daran, dass klassische PPS-Modelle in statischen Folien statt in praxistauglichen Werkzeugen vorliegen. In einer dreiköpfigen Fallstudie an der Freien Universität Bozen (`unibz`) entwickelten wir für den Modellbetrieb **Konditorei MAX** ein durchgängiges **PPS-Tool auf Basis von Excel und VBA**.

![Systemarchitektur des Excel/VBA-PPS-Tools für Konditorei MAX](images/pps-konditorei-architecture.svg)

## Modulare Architektur über 19 Tabellenblätter

Das Arbeitsbuch umfasst **19 verknüpfte Arbeitsblätter**, **65 dynamische Diagramme** sowie maßgeschneiderte **VBA-Makros** zur klaren Trennung zwischen Kalkulationskern und täglicher Bedienoberfläche:
- **Interaktives `Startmenü`:** Makrogestützte Auswahlmaske mit Drehfeldern (`KW`, Artikelauswahl), über die Planerinnen und Planer direkt in die gewünschte Artikelplanung abspringen können, ohne Formelstrukturen manuell aufzusuchen.
- **Statistik- & Prognosekern (`Vorjahr`, `Saisonalitäten`, `Prognose KW`, `Prognose`):** Auswertung vollständiger 52-Wochen-Zeitreihen über **12 Artikel** (Apfelstrudel, 7 Kuchen/Schnitten, 4 saisonale Eissorten) inklusive **Minimum, Maximum, Mittelwert, Standardabweichung und Variationskoeffizient (CV)** sowie **6 Saisonregimen**.
- **Stammdatenblatt (`Angaben`):** Hinterlegung von **95 % Servicegrad (`z = 1,645`)**, **30 % Lagerkostensatz**, standardisiertem Stundensatz von **0,417 €/Min. (25 €/h)** sowie produktspezifischen Rüst-/Bestellkosten (**Strudel 112,50 €**, **Schnitten 8,33 €**, **Eis 14,58 €**).
- **12 dedizierte Artikel-Dashboards:** Wöchentliche Absatzprognose, Anfangs-/Endbestand, produzierte Menge sowie vorgeschlagene Losgröße je Artikel.

![Startmenü-Oberfläche des Konditorei MAX PPS-Tools](images/pps-konditorei-tool-ui.webp)

## Quantifizierte Losgrößenoptimierung nach Andler (`Losgröße`)

Der Vergleich klassischer Andler-EOQ-Berechnungen mit den bisherigen Erfahrungswerten zeigte deutliches Optimierungspotenzial:

| Artikel (SKU) | Bisherige Losgröße | Optimale Losgröße (EOQ) | Planungserkenntnis |
| :--- | :---: | :---: | :--- |
| **Apfelstrudel** | 280 | **396** | Hohe Rüstkosten (112,50 €) rechtfertigen größere Produktionslose |
| **Cremeschnitte** | 400 | **900** | Starker Wochenabsatz trägt Faktor-2,25-Bündelung |
| **Schokoschnitte** | 400 | **650** | Weniger Rüstwechsel und ruhigere Linienbelegung |
| **Buchweizenschnitte** | 200 | **550** | Eliminiert unnötige Kleinserienwechsel |
| **Vanilleeis** | 60 | **105** | Effizientere Saisonkampagnen im Sommerfenster |
| **Schokoeis** | 60 | **85** | Ausgewogenes Verhältnis zwischen Rüst- und Lagerkosten |
| **Kastanienherz** | 400 | **400** | Bestehende Losgröße entsprach bereits dem Optimum |
| **Früchte- / Jogurtschnitte** | 350 | **300** | Kleinere Lose reduzieren Bestandsbindung & Frischerisiko |
| **Kastanienschnitte** | 400 | **300** | Reduzierte Losgröße senkt Kapitalbindung |
| **Erdbeer- / Zitroneneis** | 45 | **40** | Feinanpassung für geringere Saisonnachfrage |

## Fazit für die Produktionssteuerung

Durch die Kapselung von Sicherheitsbestand (`z = 1,645`), 6-fach-Saisonalität und EOQ-Rechnung hinter einer intuitiven VBA-Maske erhalten operative Verantwortliche belastbare Wochenempfehlungen auf Basis realer Kostensätze statt reiner Erfahrungswerte.
