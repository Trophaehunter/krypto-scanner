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

- In der Einstiegskerze ist die Reihenfolge von Hoch und Tief unbekannt. Der Scanner rechnet dort pessimistisch und fällt dadurch rund 0,1 R zu schlecht aus

## Ergebnis Juni bis November 2026

Alle 909 USDT-Futures im Binance-Archiv, Standardwerte, 7.394 Trades. Einstiege nach dem Rechenkern des Scanners, Verlauf danach **minutengenau**. In Klammern der 95-%-Bereich, nach Tagen gruppiert. Zeitraum und Werte standen vorher fest.

| Kosten | Ø je Trade |
|---|---|
| ohne Gebühren und Slippage | 0,00 R (−0,06 bis +0,05) |
| Gebühren und 0,05 % Slippage | **−0,10 R** (−0,15 bis −0,05) |
| Gebühren und 0,2 % Slippage | **−0,26 R** (−0,30 bis −0,22) |

Das Ziel wurde in 32 % der Fälle erreicht. Bei 2:1 braucht es schon ohne Kosten 33 %.

| Auswahl (0,05 % Slippage) | Trades | Ø je Trade |
|---|---|---|
| Juni–August | 3.700 | −0,13 R |
| September–November | 3.694 | −0,07 R |
| Profil passt | 5.982 | −0,09 R (−0,14 bis −0,04) |
| Profil offen | 1.342 | −0,14 R (−0,21 bis −0,06) |
| Profil dagegen | 70 | +0,04 R (−0,31 bis +0,38), zu wenige Trades |

**Schluss:** Zündung, Rückzug und Ausbruch allein haben keinen Vorteil. Die Kosten machen daraus Verlust. Das Volumenprofil trennt gute von schlechten Trades nicht nachweisbar. Selbst wenn jeder Zweifelsfall als Gewinn zählt, bleiben −0,08 R.

Nicht geprüft sind Nachrichten, Float, Orderbuch und Footprint. Es sind Binance-Futures, bei Bybit können die Werte abweichen.

Nachrechnen: Skripte in `tests/archiv/` der Reihe nach in einem leeren Ordner starten, Nr. 2 viermal mit `0 4` bis `3 4`.
