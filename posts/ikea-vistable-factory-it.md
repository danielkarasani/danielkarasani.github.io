# Progettazione di Stabilimento, Bilanciamento & Layout `visTABLE`: Caso IKEA-ALVE

*Pubblicato il 4 Giugno 2024 · Engineering & Research*

Progettare un sito produttivo industriale richiede di integrare strategia localizzativa, logistica interna ed ergonomia di linea. In un progetto accademico a due svolto alla Libera Università di Bolzano (`unibz`), abbiamo sviluppato da zero lo stabilimento **IKEA-ALVE**: dalla scelta geografica europea al bilanciamento di assemblaggio, fino all'**ottimizzazione del layout 3D in `visTABLE`**.

![Vista d'insieme 3D dello stabilimento IKEA-ALVE in visTABLE](images/ikea-vistable-layout-1.webp)

## 1. Selezione del Sito Europeo & Break-Even a 30 Anni

Confrontando quattro sedi europee candidate — **Spagna, Portogallo, Slovacchia e Polonia** — su investimenti iniziali, ~10% di minori costi fissi strutturali, trasporti, lavoro, fiscalità e incentivi su un orizzonte trentennale, l'analisi di break-even ha definito tre fasce di convenienza:
- **Slovacchia:** Più conveniente a bassissimi volumi (**≤ 900 unità**).
- **Portogallo:** Fascia intermedia ottimale tra **100 e 3.800 unità** (secondo la sensibilità ai costi fissi).
- **Spagna:** Scelta migliore oltre **3.900 unità**, unendo minori costi variabili/distributivi/fiscali, ~10% di costi fissi in meno e maggiori sussidi pubblici.
- **Polonia:** Mai risultata la soluzione a costo totale minimo lungo l'intera curva.

## 2. Bilanciamento della Linea di Montaggio & Collo di Bottiglia

Sulla base della domanda di mercato, la linea è stata dimensionata su un **takt time cliente di ~1.329 s** con limite massimo di **tempo produttivo di 1.268 s** distribuito su **5 stazioni sequenziali**. Sul grafo delle precedenze abbiamo confrontato due euristiche classiche:
- **LCR** (*Longest Operation Time First*) vs. **LNFT** (*Least Number of Following Tasks*): **LNFT** ha garantito un'efficienza di bilanciamento leggermente superiore.
- La **Stazione 2** si è confermata il collo di bottiglia critico della linea.

![Dettaglio ergonomico 3D delle cinque postazioni di assemblaggio in visTABLE](images/ikea-vistable-assembly.webp)

## 3. Controllo Pull Lean (Kanban & CONWIP) e Esclusione Ragionata del Cobot

Per governare i flussi tra le postazioni, abbiamo dimensionato i circuiti **Kanban** e **CONWIP** su tre componenti di fissaggio (spine in legno e due viti, incluso il codice **`101350`**).

Valutando l'introduzione di un **Cobot** (OEE base **75%**, cadenza **2,748 unità/h**), il calcolo di capacità ha portato a **scartarne l'adozione** in configurazione standard perché avrebbe ridotto la produttività della linea. Tuttavia, l'analisi di affidabilità ha dimostrato che l'introduzione di una **ridondanza parallela sui componenti elettronici critici di controllo** eleva sensibilmente l'affidabilità oltre la soglia del 75%, definendo il criterio ingegneristico per una futura automazione.

## 4. `CRAFT`, `ALDEP` & Modellazione Interattiva 3D in `visTABLE`

Sulla matrice origine-destinazione tra **otto reparti** (Produzione `488,9 m²`, Magazzino `451,0 m²`, Corridoi `311,4 m²`, Ricevimento `130,0 m²`, Manutenzione `105,0 m²`, Spedizioni `100,0 m²`, Uffici/R&S, Vendita Diretta):
- **`CRAFT`** ha raggiunto un punteggio di adiacenza pari a **`112`**.
- **`ALDEP`** ha individuato una configurazione ammissibile con ampiezza **`4`** e molteplici alternative con ampiezza **`5`**.
- La scelta finale è nata da un'**Analisi del Valore (*Nutzwertanalyse*)** integrata con valutazione economico-finanziaria, validata in **`visTABLE` 3D** per verificare corsie carrelli, banchine e rifornimento a bordo linea.

![Mappa 2D dei flussi materiali e delle superfici di reparto in visTABLE](images/ikea-vistable-layout-2.webp)
