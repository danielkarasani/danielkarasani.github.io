# Intralogistik-Automatisierung im Warenausgang: Industry Challenge bei duka AG

*Veröffentlicht am 20. Januar 2024 · Engineering & Research*

Die Automatisierung eines hochfrequentierten Warenausgangs mithilfe fahrerloser Transportsysteme (FTS/AGV) erfordert es, reale Materialfluss-Engpässe ohne Unterbrechung laufender Kundenauslieferungen zu lösen. Im Rahmen einer **Industry Challenge** in einem siebenköpfigen Studierendenteam mit dem Südtiroler Duschkabinen-Hersteller **duka AG** (rund **300.000 Duschkabinen pro Jahr**) entwickelte unser Team ein vollständig durchgerechnetes Automatisierungskonzept – validiert durch AutoCAD-Wegzeitmodelle, Video-Zeitstudien und eine dreistufige Wirtschaftlichkeitsanalyse.

![Hybride FTS-Intralogistikarchitektur für den Warenausgang der duka AG](images/duka-intralogistics-architecture.svg)

## Bestandsanalyse & Engpassdiagnose

Die Analyse des Materialflusses im Versandzentrum identifizierte konkrete Automatisierungshebel:
- **Pufferlager & Palettiertakt:** Automatisches Pufferlager mit **2.800 Paketstellplätzen** und rund **1.400 Paketen/Tag Ein- und Auslagerung** (~7 Pakete/Palette), entsprechend **25 Paletten/Stunde (2,4 Min. Taktzeit)** über **224 nach Lkw sortierte Versandbahnen**.
- **Leerpaletten-Zuführung:** Rund **200 Leerpaletten/Tag** (~150 mit blauem Schutzrahmen, ~50 Standardpaletten), bislang manuell über **Stapler-Weico** und Gabelstapler eingespeist.
- **Sonder- & Expressprozesse:** Rund **40 % der Tagespaletten (~80/Tag)** werden vor dem letzten Paket über den **Express-Ausgang** zur manuellen Nacharbeit ausgeschleust – zusätzlich zu **+10 Eilaufträgen**, **+10 allgemeinen Fehlerpaletten** und **~2 RFID-Lesefehlern pro Tag**.

## Dreistufiger Variantenvergleich & Hybrides Zielkonzept

Statt einer kostenintensiven Komplettumgestaltung bewerteten wir drei Ausbaustufen systematisch gegeneinander:

| Variante | Systemarchitektur | Ingenieurtechnische Bewertung |
| :--- | :--- | :--- |
| **Minimal** | 2 FTS unter Beibehaltung des *Stapler-Weico* | Niedrigste Erstinvestition, belässt manuelles Leerpaletten-Handling im Prozess |
| **Maximal** | Voll-Rollenbahn + Palettenprüfmaschine + Roboter-Rahmenmontage | Hoher CAPEX und unvertretbares Stillstandsrisiko bei Hallenumbauten |
| **Hybrid (Empfehlung)** | **2× Gegengewichts-FTS ohne Radarme** (z. B. ROFA/MLR Phoenix AH 1.0) + erweiterte Rollenbahnen + **3-Paletten-Puffer** + automatisches Palettenmagazin | Löst *Stapler-Weico* vollständig ab, ermöglicht Queraufnahme von Europaletten und 4-Phasen-Inbetriebnahme in Betriebsurlauben |

Der Verzicht auf vordere Radarme bei Gegengewichts-FTS erwies sich als entscheidend: So können Euro-Paletten orthogonal ohne Umbau bestehender Rollenbahnen aufgenommen werden.

## Weg-Zeit-Validierung im AutoCAD-Layout

Auf Basis realer Hallenwege im AutoCAD-Plan (**22,6 m**, **45,9 m** und **23,3 m** Fahrstrecken) bei **2,0 m/s (7,2 km/h)** Fahrgeschwindigkeit sowie **10 s / 8 s video-gemessener Übergabezeit**:
- **Optimierte Zykluszeit:** **81,1 s (1,4 Min.)** im Durchschnitt, **86,9 s (1,45 Min.)** im Maximum.
- **Nicht-optimierter Worst-Case:** **109,5 s (1,8 Min.)** – weiterhin deutlich unter dem **2,4-Min.-Versandtakt**.
- **Flottendimensionierung:** Rein rechnerisch genügt ein Fahrzeug für den Regelbetrieb; **zwei FTS** sichern Ausfallsicherheit sowie parallele Abwicklung von Express-Ausgang und Palettenmagazin.

## Wirtschaftlichkeit & Migrationsplan

Die Kerninvestition von **176.974 €** (**2 × 60.000 €** je FTS + **40.000 €** automatisches Leerpalettenmagazin + **360 Technikerstunden × 47,15 €/h = 16.974 €** Demontageaufwand) steht einer jährlichen Einsparung von **80.000 €/Jahr** (**2 FTE** im Zweischichtbetrieb) gegenüber. Daraus resultieren eine **Amortisationszeit von 1,5–3 Jahren** sowie rund **36 % 3-Jahres-ROI** bei risikoarmer **4-Phasen-Umstellung** während geplanter Werkstillstände.
