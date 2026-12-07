# Automazione Intralogistica in Spedizione: Industry Challenge presso duka AG

*Pubblicato il 20 Gennaio 2024 · Engineering & Research*

Introdurre veicoli a guida autonoma (AGV) in un reparto spedizioni ad alta cadenza significa eliminare i colli di bottiglia fisici senza interrompere le consegne ai clienti. Nel corso di una **Industry Challenge** in team di sette studenti presso l'azienda altoatesina **duka AG** (~**300.000 box doccia all'anno**), abbiamo progettato l'automazione della movimentazione interna validando tempi ciclo su planimetrie AutoCAD, rilievi video e analisi di rientro economico.

![Architettura intralogistica ibrida con AGV per il magazzino spedizioni duka AG](images/duka-intralogistics-architecture.svg)

## Analisi dei Flussi & Diagnosi Operativa

L'analisi dei volumi nel magazzino spedizioni ha evidenziato tre direttrici di intervento:
- **Magazzino Buffer & Cadenza:** Buffer automatizzato da **2.800 posizioni pacchi** (~**1.400 pacchi/giorno** in ingresso e uscita, ~7 pacchi/pallet), pari a **25 pallet/ora (takt 2,4 min)** verso **224 corsie** di carico per camion.
- **Alimentazione Pallet Vuoti:** Circa **200 pallet vuoti/giorno** (~150 con telaio protettivo blu, ~50 standard), gestiti manualmente tramite postazione **Stapler-Weico** e carrelli elevatori.
- **Gestione Eccezioni:** Il **40% dei pallet giornalieri (~80/giorno)** viene deviato sull'uscita **Express** per completamento manuale sull'ultimo collo, insieme a **+10 ordini prioritari**, **+10 errori generali** e **~2 anomalie RFID/giorno**.

## Confronto a Tre Scenari & Soluzione Ibrida Consigliata

Per coniugare efficienza ed esecuzione graduale, abbiamo confrontato tre scenari progettuali:

| Scenario | Configurazione Impianto | Valutazione Ingegneristica |
| :--- | :--- | :--- |
| **Minimal** | 2 AGV mantenendo *Stapler-Weico* | Esborso ridotto ma permane la gestione manuale dei pallet vuoti |
| **Maximal** | Rulliera integrale + controllo pallet + cella robotica telai | CAPEX elevato e rischi di fermo impianto in fase di cantiere |
| **Hybrid (Scelta Ottimale)** | **2× AGV a contrappeso senza razze** (es. ROFA/MLR Phoenix AH 1.0) + estensione rulliere + **buffer 3 pallet** + magazzino automatico pallet | Sostituisce *Stapler-Weico*, permette presa trasversale dei pallet e posa in 4 fasi durante le fermate feriali |

L'adozione di AGV a contrappeso privi di razze anteriori consente il prelievo trasversale degli Europallet direttamente dalle linee a rulli esistenti senza opere murarie invasive.

## Validazione Tempi-Metodi su AutoCAD

Misurando le tratte reali nel layout AutoCAD (**22,6 m**, **45,9 m** e **23,3 m**) a **2,0 m/s (7,2 km/h)** con tempi di carico/scarico cronometrati via video (**10 s / 8 s**):
- **Tempo Ciclo Ottimizzato:** **81,1 s (1,4 min)** di media e **86,9 s (1,45 min)** di picco.
- **Caso Peggiore Non Ottimizzato:** **109,5 s (1,8 min)** — ampiamente sotto al **takt di 2,4 min**.
- **Dimensionamento Flotta:** Un singolo AGV coprirebbe la cadenza nominale; **due AGV** garantiscono continuità operativa, ridondanza e servizio parallelo su uscita Express e magazzino pallet.

## Investimento & Rientro Economico

Con un CAPEX principale di **176.974 €** (**2 × 60.000 €** per gli AGV + **40.000 €** magazzino automatico pallet + **360 h × 47,15 €/h = 16.974 €** per smontaggi tecnici) e un risparmio annuo di **80.000 €/anno** (**2 FTE** riallocabili su doppio turno), il progetto consegue un **payback tra 1,5 e 3 anni** e un **ROI triennale stimato di ~36%**, pianificato in **4 fasi** durante le chiusure aziendali.
