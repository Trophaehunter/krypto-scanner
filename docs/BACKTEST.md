# Backtest

Prüft die Kette Zündung → Rückzug → Ausbruch auf 5-Minuten-Kerzen über alle Paare der gewählten Datenquelle, direkt im Browser.

## Bedienung

1. Datenquelle wählen und warten, bis der Scanner live ist
2. Zeitraum (7, 30 oder 90 Tage) und Slippage einstellen
3. **Backtest starten**, Bildschirm anlassen
4. Optional **CSV speichern**, dort steht jeder einzelne Trade

Verwendet werden die oben eingestellten Werte für Zündung und Gebühren sowie die gewählte Profilart (Tag oder Session).

## Regeln

- Einstieg nur innerhalb einer Stunde nach der Zündung, je Coin eine Position gleichzeitig
- Einstieg zum Ausbruchskurs, bei einer Kurslücke zum Eröffnungskurs
- Stop, Ziel 2:1 oder Ausstieg nach 4 Stunden
- Berührt eine Kerze Stop und Ziel, zählt der **Stop**
- Eröffnet eine Kerze unter dem Stop, zählt der schlechtere Eröffnungskurs
- Taker-Gebühr und Slippage bei Market-Orders, Maker-Gebühr am Ziel
- Zum Zeitpunkt des Einstiegs werden nur Daten benutzt, die damals bekannt waren

## Kennzahlen

| Spalte | Bedeutung |
|---|---|
| **R** | geplanter Verlust bis zum Stop. +2 R = doppelter Gewinn davon |
| **Ø je Trade** | Durchschnitt nach Gebühren, die wichtigste Zahl |
| **Unsicherheit** | ungefährer 95-%-Bereich um den Durchschnitt |
| **Profitfaktor** | Gewinne geteilt durch Verluste, über 1 ist Plus |
| **Max. Rückgang** | größter Rückgang vom Höchststand |

**Lesart:** Erst ab 100 Trades gibt es ein Urteil. Positiv ist das Ergebnis nur, wenn „Ø je Trade“ größer als die „Unsicherheit“ ist. Beide Zeithälften sollten ähnlich ausfallen.

## Grenzen

- News, Float, Spread, Orderbuch, Footprint und die 4-von-6-Regel sind **nicht** enthalten
- Inzwischen gelöschte Coins fehlen, das Ergebnis fällt eher zu gut aus
- Die echte Slippage kleiner Coins ist oft höher. Auch mit 0,2 % rechnen
- Coins steigen und fallen oft gemeinsam, die Unsicherheit ist deshalb eher zu klein angegeben
- Wer Werte so lange ändert, bis das Ergebnis passt, findet meist nur Zufall

**Stand:** Der Backtest ist mit künstlichen Kursen geprüft. Ein Ergebnis mit echten Kursen liegt noch nicht vor.
