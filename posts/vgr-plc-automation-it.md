# Architettura PLC per Robot a Ventosa a 3 Assi (VGR)

*Pubblicato il 10 Luglio 2024 · Engineering & Research*

Nelle celle produttive automatizzate, i manipolatori multiasse collegano le unità di lavorazione, stoccaggio e smistamento in un flusso continuo. Durante il laboratorio *Process Control & Industrial Automation* (PCIA) presso la Libera Università di Bolzano (`unibz`), quattro stazioni operavano su una **Fischertechnik Training Factory Industry 4.0 a 24V (`#554868`)**: lavorazione (`MPO`), magazzino automatico (`HBW`), smistamento (`SSC+DSP`) e il **Robot a Ventosa a 3 Assi (`VGR`)**. Ho sviluppato e documentato in autonomia l'intera logica di controllo della stazione **VGR**.

![Architettura di controllo PLC IEC 61131-3 del robot VGR](images/vgr-plc-overview.svg)

## Cinematica e Interfacce I/O

Il manipolatore opera in coordinate cilindriche (`angle`, `radius`, `height`) con escursione di **270° sull'asse rotativo X**, **140 mm di corsa radiale sull'asse Y** e **120 mm di sollevamento verticale sull'asse Z**, collegando **7 posizioni discrete** di prelievo e deposito.

| Sottosistema | Specifica Canali | Ruolo nell'Anello di Controllo |
| :--- | :--- | :--- |
| **Feedback di Posizione** | 3× Encoder incrementali | Monitoraggio continuo su angolo, raggio e quota verticale |
| **Finecorsa di Zero** | 3× Microinterruttori | Calibrazione deterministica del punto di riferimento |
| **Attuazione Assi** | 3× Uscite PWM | Modulazione di velocità e senso di marcia dei motori |
| **Pinza Pneumatica** | Compressore + Elettrovalvola 3/2 | Generazione del vuoto e rilascio controllato del pezzo |

## Architettura Software Modulare IEC 61131-3

Per garantire chiarezza diagnostica e modularità, ho strutturato il software attorno al programma principale **`MAIN`** (POU), affidando la gestione fisica a Blocchi Funzionali (FB) dedicati:

![Diagramma a stati del controllo VGR](images/vgr-plc-state-chart.webp)

1. **Procedura `Homing`:** All'avvio scrive il valore **`20000`** nei registri encoder, punta a **`1000`** fino all'intervento dei tre finecorsa meccanici, calibra ciascun contatore a **`1000`** e attiva il flag **`homed := TRUE`**.
2. **`Position2Coordinates`:** Converte l'identificativo delle 7 stazioni nelle terne di coordinate `(angle, radius, height)`.
3. **`Position_Control` con Anti-Collisione:** Confronta i valori encoder in tempo reale tramite blocchi `SUB` e `ABSOLUTE` pilotando le uscite PWM. L'asse **Z viene sollevato prioritariamente** alla quota di sicurezza prima della traslazione orizzontale e rotativa, evitando urti contro i moduli adiacenti.
4. **Ciclo Vuoto e Presa:** Coordina compressore ed elettrovalvola 3/2 in sincronia con il segnale **`TargetReached`**.

![Logica FBD del blocco Position_Control in anello chiuso](images/vgr-plc-code.webp)

## Analisi Critica e Sviluppi Futuri

Validato il ciclo operativo sul banco fisico di laboratorio, ho individuato tre miglioramenti chiave per un'architettura di livello industriale:
- Generalizzare i blocchi di posizionamento in **Function Block parametrici riutilizzabili**, eliminando le duplicazioni per singolo asse.
- Confinare l'accesso alle variabili globali (`GVL`) all'interno di **`MAIN`**, scambiando i segnali tramite interfacce esplicite degli FB.
- Attivare il compressore pneumatico **su richiesta** esclusivamente durante le fasi di presa per ridurre rumorosità e consumi energetici.
