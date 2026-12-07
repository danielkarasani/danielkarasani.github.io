# Fabrikplanung, Austaktung & `visTABLE`-Layout: Werk IKEA-ALVE

*Veröffentlicht am 4. Juni 2024 · Engineering & Research*

Eine durchdachte Fabrikplanung verbindet langfristige Standortökonomie mit zentimetergenauer Intralogistik und ergonomischer Arbeitsplatzgestaltung. Im Rahmen eines zweiköpfigen Industrieprojekts an der Freien Universität Bozen (`unibz`) entwarfen wir ein vollständiges Greenfield-Produktionskonzept für das Produkt **IKEA-ALVE** – von der europäischen Standortbewertung über Lean-Austaktung bis zur **3D-Layoutoptimierung in `visTABLE`**.

![3D-Fabriklayout für IKEA-ALVE in visTABLE](images/ikea-vistable-layout-1.webp)

## 1. Europäische Standortwahl & 30-Jahres-Break-Even

Der Vergleich von vier europäischen Zielstandorten – **Spanien, Portugal, Slowakei und Polen** – über Investitionskosten, rund 10 % geringere Fixkosten in Spanien, Transportaufwand, Lohnniveau sowie Steuer- und Fördereffekte über einen 30-Jahres-Horizont ergab klare Mengenkorridore:
- **Slowakei:** Günstigster Standort bei Kleinserien (**≤ 900 Einheiten**).
- **Portugal:** Optimaler Mittelbereich zwischen **100 und 3.800 Einheiten** (je nach Fixkostensensitivität).
- **Spanien:** Überlegener Gesamtstandort ab **> 3.900 Einheiten** dank niedrigster variabler Kosten, geringer Transport- und Steuerlasten sowie höchster Subventionen.
- **Polen:** An keinem Punkt der Break-Even-Kurve kostenminimal.

## 2. Montage-Austaktung & Engpassidentifikation

Auf Basis der Kundennachfrage dimensionierten wir eine **Kundentaktzeit von ~1.329 s** sowie eine **maximale Produktionszeit von 1.268 s** über **fünf Montagestationen**. Anhand des Vorranggraphen verglichen wir zwei klassische Heuristiken:
- **LCR (Längste Vorgangszeit zuerst)** vs. **LNFT (Geringste Anzahl Nachfolger)**: **LNFT** erreichte einen leicht höheren Austaktungsgrad bei ausgewogenerer Stationsauslastung.
- **Station 2** erwies sich eindeutig als taktbestimmender Engpass der Linie.

![Ergonomische Detailansicht der fünf Montagestationen in visTABLE](images/ikea-vistable-assembly.webp)

## 3. Lean-Pull-Steuerung (Kanban & CONWIP) & Cobot-Entscheidung

Zur Vermeidung verdeckter Bestände zwischen den Stationen berechneten wir **Kanban**-Behältergrößen und **CONWIP**-Regelkreise für drei Verbindungselemente (Holzdübel sowie zwei Schraubentypen, u. a. Teil **`101350`**).

Bei der Wirtschaftlichkeits- und Leistungsprüfung eines kollaborativen Roboters (**Cobot**, Ausgangs-**OEE 75 %**, Durchsatz **2,748 Einheiten/h**) lehnten wir dessen Einsatz unter Ausgangsbedingungen **datenbasiert ab**, da er die Gesamtausbringung der Linie gedrosselt hätte. Eine weiterführende Zuverlässigkeitsanalyse zeigte jedoch: Erst eine **parallele Redundanz kritischer Steuerelektronik** hebt die Gesamtsystemzuverlässigkeit deutlich über 75 % und schafft die technische Voraussetzung für einen späteren Cobot-Einsatz.

## 4. `CRAFT`, `ALDEP` & interaktive 3D-Visualisierung in `visTABLE`

Auf Basis der Transportintensitätsmatrix über **acht Funktionsbereiche** (Produktion `488,9 m²`, Lager `451,0 m²`, Korridore `311,4 m²`, Wareneingang `130,0 m²`, Wartung `105,0 m²`, Warenausgang `100,0 m²`, Büros & F&E, Direktverkauf):
- **`CRAFT`** lieferte einen starken Nachbarschaftswert (**`112`**).
- **`ALDEP`** generierte mit Bandbreite **`4`** ein gültiges Basislayout und mit Bandbreite **`5`** mehrere tragfähige Varianten.
- Die finale Auswahl erfolgte über eine gewichtete **Nutzwertanalyse** samt Investitionsrechnung und wurde im **3D-Modell von `visTABLE`** hinsichtlich Staplergassen, Laderampen und Materialfluss validiert.

![2D-Materialflussmatrix und Flächenbelegung in visTABLE](images/ikea-vistable-layout-2.webp)
