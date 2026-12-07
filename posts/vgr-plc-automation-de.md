# SPS-Steuerungsarchitektur eines 3-Achs-Vakuum-Sauggreifers (VGR)

*Veröffentlicht am 10. Juli 2024 · Engineering & Research*

In automatisierten Fertigungszellen verbinden Mehrachs-Handhabungsgeräte Bearbeitungs-, Lager- und Sortierstationen zu einem durchgängigen Materialfluss. Im Rahmen des Labors *Process Control & Industrial Automation* (PCIA) an der Freien Universität Bozen (`unibz`) kamen vier Stationen auf einer 24V-**Fischertechnik Trainingsfabrik Industrie 4.0 (`#554868`)** zum Einsatz: Bearbeitungsstation (`MPO`), Hochregallager (`HBW`), Sortierstrecke (`SSC+DSP`) sowie der zentrale **3-Achs-Vakuum-Sauggreifer (`VGR`)**. Die vollständige Steuerungslogik der **VGR-Station** habe ich als eigenständiges Einzelmodul entworfen und dokumentiert.

![SPS-Steuerungsarchitektur des 3-Achs-Vakuum-Sauggreifers](images/vgr-plc-overview.svg)

## Kinematik & Hardware-Peripherie

Der VGR arbeitet in Zylinderkoordinaten (`angle`, `radius`, `height`) über einen Arbeitsraum von **270° Rotationswinkel (X-Achse)**, **140 mm Radialhub (Y-Achse)** und **120 mm Vertikalhub (Z-Achse)**. Über sieben definierte Aufnahme- und Ablagepositionen verbindet er sämtliche umliegenden Prozessstationen.

| Teilsystem | Kanalspezifikation | Aufgabe im Regelkreis |
| :--- | :--- | :--- |
| **Positionsrückmeldung** | 3× Inkremental-Encoder | Kontinuierliche Istwert-Erfassung je Bewegungsachse |
| **Referenzierung** | 3× Endschalter | Reproduzierbare Nullpunktkalibrierung beim Hochlauf |
| **Antriebsregelung** | 3× PWM-Ausgänge | Drehzahl- und Richtungsvorgabe für alle drei Achsen |
| **Greiftechnik** | Kompressor + 3/2-Wege-Magnetventil | Aufbau des Unterdrucks und gezieltes Lösen der Werkstücke |

## Modulare Software-Architektur nach IEC 61131-3

Für maximale Wartbarkeit und klare Signalflüsse gliederte ich die Steuerung in ein übergeordnetes **`MAIN`**-Programm (POU) sowie spezialisierte Funktionsbausteine (FBs):

![Zustandsdiagramm der VGR-Steuerung](images/vgr-plc-state-chart.webp)

1. **Referenzfahrt (`Homing`):** Initialisiert die Encoder-Zähler auf **`20000`**, fährt gezielt auf **`1000`** gegen alle drei Endschalter, setzt die Referenzpunkte exakt auf **`1000`** und gibt erst mit **`homed := TRUE`** den Automatikbetrieb frei.
2. **`Position2Coordinates`:** Ordnet sieben symbolischen Zielstationen die jeweiligen Sollkoordinaten `(angle, radius, height)` zu.
3. **`Position_Control` mit Kollisionsvermeidung:** Vergleicht laufend Soll- und Istwerte der Encoder über Differenz- und Betragsbausteine (`SUB`, `ABSOLUTE`) zur Ansteuerung der drei PWM-Ausgänge. Dabei wird die **Z-Achse stets zuerst** auf sichere Arbeitshöhe gehoben, bevor Radial- oder Schwenkbewegungen kollisionsfrei verfahren werden.
4. **Pneumatische Greifsequenz:** Steuert Kompressor und 3/2-Wege-Ventil synchron zum Zustand **`TargetReached`**.

![Geschlossener Regelkreis im Funktionsbaustein Position_Control](images/vgr-plc-code.webp)

## Systemanalyse & Optimierungspotenziale

Nach erfolgreicher Inbetriebnahme auf dem realen Laboraufbau habe ich drei gezielte Verbesserungen für den industriellen Dauereinsatz festgehalten:
- Konsolidierung der Achsregler in generische, parametrisierbare Funktionsbausteine statt mehrfacher Einzelinstanzen.
- Konsequente Kapselung globaler Variablen (`GVL`) innerhalb von **`MAIN`** mit sauberer Übergabe über FB-Schnittstellen.
- **Bedarfsgesteuerte Kompressor-Aktivierung** ausschließlich während aktiver Greifphasen zur Senkung von Geräuschemissionen und Energiebedarf.
