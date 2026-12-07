# Sistema di Pianificazione Produzione (PPS) in Excel/VBA: Caso Konditorei MAX

*Pubblicato il 5 Maggio 2023 · Engineering & Research*

Le piccole e medie imprese manifatturiere raramente soffrono per mancanza di teoria gestionale: il vero ostacolo è trasformare i modelli matematici in strumenti operativi quotidiani accessibili a chi pianifica i reparti. In un progetto in team da tre studenti presso la Libera Università di Bolzano (`unibz`), abbiamo progettato un intero applicativo **PPS (Production Planning & Control)** in **Excel e VBA** per il caso studio dolciario **Konditorei MAX**.

![Architettura modulare del sistema PPS Excel/VBA per Konditorei MAX](images/pps-konditorei-architecture.svg)

## Architettura a 19 Fogli e Automazione VBA

Costruito su **19 fogli di lavoro integrati**, **65 grafici dinamici** e **macro VBA** dedicate, lo strumento separa nettamente i motori di calcolo dall'interfaccia utente:
- **Centro di Controllo Interattivo (`Startmenü`):** Dashboard guidata con pulsanti di selezione rapida (`KW` e singolo articolo) per aprire immediatamente la vista desiderata senza manipolare formule complesse.
- **Analisi Storica e Previsionale (`Vorjahr`, `Saisonalitäten`, `Prognose KW`, `Prognose`):** Elaborazione completa delle 52 settimane dell'anno precedente su **12 referenze** (strudel di mele, 7 torte/tranci, 4 gusti gelato stagionali) con calcolo di **minimo, massimo, media, deviazione standard, coefficiente di variazione (CV)** e **6 fasce stagionali**.
- **Parametri Economici (`Angaben`):** Livello di servizio al **95% (`z = 1,645`)**, costo di mantenimento a scorta del **30%**, tariffa manodopera standardizzata di **0,417 €/min (25 €/h)** e costi di riattrezzaggio/ordine differenziati (**Strudel 112,50 €**, **Tranci 8,33 €**, **Gelati 14,58 €**).
- **12 Cruscotto Articolo:** Monitoraggio settimanale di domanda attesa, giacenza iniziale/finale, quantità prodotta e lotto suggerito.

![Interfaccia utente Startmenü dell'applicativo PPS Konditorei MAX](images/pps-konditorei-tool-ui.webp)

## Ottimizzazione Quantitativa dei Lotti EOQ (`Losgröße`)

Il confronto tra i lotti storici aziendali e la formula del **Lotto Economico (EOQ / Andler)** ha evidenziato significativi recuperi di efficienza:

| Articolo (SKU) | Lotto Storico | Lotto Ottimale EOQ | Evidenza di Pianificazione |
| :--- | :---: | :---: | :--- |
| **Apfelstrudel** | 280 | **396** | L'elevato costo di setup (112,50 €) premia lotti più ampi |
| **Cremeschnitte** | 400 | **900** | L'alta rotazione settimanale giustifica un lotto 2,25× superiore |
| **Schokoschnitte** | 400 | **650** | Riduce i cambi formato e stabilizza il carico di forno |
| **Buchweizenschnitte** | 200 | **550** | Elimina micro-produzioni con riattrezzaggi frequenti |
| **Vanilleeis** | 60 | **105** | Campagna stagionale più estesa rispetto ai costi di stoccaggio |
| **Schokoeis** | 60 | **85** | Migliore equilibrio tra setup di mantecazione e scorta |
| **Kastanienherz** | 400 | **400** | Il lotto storico coincideva già con l'ottimo matematico |
| **Früchte- / Jogurtschnitte** | 350 | **300** | Lotto più snello per ridurre giacenze e rischi di deperibilità |
| **Kastanienschnitte** | 400 | **300** | Ridimensionamento mirato a contenere i costi di mantenimento |
| **Erdbeer- / Zitroneneis** | 45 | **40** | Calibrazione fine sui volumi estivi effettivi |

## Valore Ingegneristico

Integrando scorte di sicurezza statistiche (`z = 1,645`), coefficienti stagionali a 6 periodi e ottimizzazione EOQ dietro un'interfaccia VBA immediata, i responsabili di produzione ottengono proposte di lancio settimanali trasparenti e fondate su costi reali.
