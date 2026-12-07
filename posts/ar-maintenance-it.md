# Metodologia ed Economia della Realtà Aumentata nella Manutenzione Industriale

*Pubblicato il 15 Maggio 2026 · Engineering & Research*

I fermi macchina non pianificati rappresentano uno dei principali centri di costo nell’industria alimentare, dove severi requisiti igienici, team tecnici multilingue e interdipendenze di linea amplificano ogni minuto di inattività. Sulla base della metodologia sviluppata nella mia tesi di laurea in un contesto produttivo europeo anonimizzato, questo contributo sintetizza il modello diagnostico, l’architettura software e i criteri economico-finanziari per un impiego efficace della Realtà Aumentata (AR).

![Framework di Manutenzione Industriale Supportata da AR](images/ar-maintenance-framework.svg)

> «Un’innovazione tecnologica ha valore solo nella misura in cui elimina attrito operativo reale.»

## 1. Diagnosi Mixed-Methods e il Divario tra CMMS e SCADA

Valutare se l’AR generi un reale vantaggio industriale impone di superare l’entusiasmo puramente tecnologico (*Palmarini et al., 2018; Santi et al., 2021*). Un approccio **mixed-methods** che integra l’analisi quantitativa degli ordini CMMS con interviste qualitative ai tecnici di stabilimento evidenzia due nodi chiave:
- **Ore CMMS ≠ Fermo Linea Reale:** Le durate registrate nel CMMS risentono spesso di inserimenti manuali o attività svolte durante fermate programmate. Un’analisi affidabile dei costi di guasto richiede l’integrazione tra **CMMS e telemetria automatica SCADA/PLC**.
- **Perché fallisce il «manuale digitale generico»:** La netta maggioranza delle manutenzioni cicliche ordinarie si completa in **meno di un’ora** con bassa complessità procedurale. Su compiti brevi e ripetitivi, l’avvio di un sistema AR introduce più attrito di quanto ne rimuova.

Il passaggio da una logica *technology-driven* a una strategia **guidata dai casi d’uso** individua due archetipi ad alto impatto:

1. **Use Case 1 — Guida Procedurale Mirata e Supporto Remoto:** Applicata esclusivamente a revisioni meccaniche complesse, calibrazioni di precisione e ricerca guasti su macchinari critici di confezionamento e processo, dove carico cognitivo e carenza di competenze specialistiche rallentano il ripristino (*Alves et al., 2021; Mourtzis et al., 2020*).
2. **Use Case 2 — Condition Monitoring (CM) in AR e «Guasti Nascosti»:** Sovrapposizione in tempo reale di parametri IIoT (vibrazioni, temperature, pressioni, assorbimenti elettrici) mediante i **codici QR già presenti sugli impianti**, affrontando in particolare gli impianti ausiliari spesso trascurati (centrali frigo esterne, aria compressa, HVAC) per abbandonare la manutenzione a guasto (Run-To-Failure).

## 2. Flusso Operativo a 10 Fasi nel Ciclo Chiuso AR–CMMS

Per creare valore continuo, l’AR deve operare come interfaccia spaziale integrata con l’ecosistema CMMS e IIoT (*Wang et al., 2024*):

1. **Identificazione Asset:** Scansione del marcatore QR esistente tramite tablet industriale o visore.
2. **Interrogazione CMMS:** Invio dell’ID univoco impianto all’API del sistema manutentivo.
3. **Analisi Stato Salute:** Aggregazione di storico interventi, procedure e indicatori SCADA/IIoT.
4. **Navigazione Ricambi e Linea:** Guida visiva alle ubicazioni di magazzino e verso l’asset target.
5. **Controllo Sicurezza e LOTO Obbligatorio:** Verifica digitale di permessi di lavoro, sezionamento energetico (Lockout-Tagout) e rischi idraulici, pneumatici o termici prima di sbloccare le istruzioni.
6. **Sovrapposizione Contestuale:** Visualizzazione di quote, schemi, dati live e collegamento remoto con specialisti (*Nee & Ong, 2022*).
7. **Verifica Igienica Finale:** Controllo delle procedure sanitarie e rimozione utensili richieste nel settore alimentare.
8. **Acquisizione Strutturata in Campo:** Registrazione immediata di misure, immagini ed esiti.
9. **Sincronizzazione di Ritorno:** Scrittura automatica dei dati nel CMMS eliminando trascrizioni cartacee.
10. **Aggiornamento KPI:** Ricalcolo continuo di **MTTR**, **MTBF**, **MTTF** e **First-Time Fix Rate**.

## 3. Metodologia di Valutazione Economica: TVM (NPV e IRR) vs. ROI Semplice

L’analisi di sostenibilità finanziaria applicata nella tesi confronta gli indicatori statici non attualizzati (**ROI semplice e Payback semplice**) con i metodi basati sul **valore temporale del denaro (TVM: Valore Attuale Netto NPV, Tasso Interno di Rendimento IRR e Payback Attualizzato)** su un **orizzonte di 5 anni** (legato alla rapida obsolescenza hardware) con **tasso di attualizzazione del 10%** su scenari di sensibilità dal **15% al 30% di riduzione dei costi di fermo**:

- **La Trappola del 25%:** Una riduzione intermedia dei costi di guasto (25%) può apparire profittevole con un ROI semplice positivo (~4,4 anni di rientro statico), ma generare comunque un **NPV negativo** e un **IRR inferiore alla soglia minima aziendale del 10%**.
- **Soglia Critica del 30%:** Superare l’asticella del 10% (NPV > 0) e rientrare prima del rinnovo tecnologico quinquennale richiede almeno un **~30% di abbattimento sostenibile** dei fermi critici su linee a funzionamento continuo.
- **Prudenza Finanziaria e TCO:** Il modello base esclude volutamente crediti d’imposta o bandi pubblici transitori (soggetti a esaurimento rapido dei fondi) ed evidenzia la necessità di includere in un’analisi **Total Cost of Ownership (TCO)** completa licenze SaaS ricorrenti, aggiornamento dei contenuti 3D, quota infrastruttura IT/WLAN e ciclo di ricambio dei dispositivi.

## 4. Roadmap Hardware Graduale e Sintesi SWOT

| Dimensione | Evidenze Principali dello Studio |
| :--- | :--- |
| **Punti di Forza** | Visibilità immediata dei guasti, iconografia multilingue indipendente dalla lingua madre, onboarding più rapido e telediagnosi esperta |
| **Debolezze** | Limiti ergonomici e SWaP (peso, autonomia, ingombro) dei visori HMD, stabilità del tracciamento e costi di authoring 3D |
| **Opportunità** | Convergenza tra IIoT, Digital Twin, IA per manutenzione predittiva e progressivo calo dei costi hardware |
| **Minacce** | Elevata soglia di rientro (~30% di riduzione fermi), rapida obsolescenza dei dispositivi, sicurezza OT/IT e resistenza all’adozione |

Anziché introdurre da subito costosi visori su tutto lo stabilimento, la metodologia raccomanda una **roadmap a stadi orientata a Industry 5.0**: avviare i progetti pilota su **tablet e smartphone industriali** abbinati ai codici QR già in uso per il Condition Monitoring dei colli di bottiglia, riservando i visori **Optical/Video See-Through (HMD)** esclusivamente alle operazioni meccaniche che richiedono mani libere.
