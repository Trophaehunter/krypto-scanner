# Strategie

Grundlage ist die Momentum-Strategie von Ross Cameron (Warrior Trading) für Aktien. Die Übertragung auf Krypto und die Grenzwerte sind eigene Festlegungen und zeigten im [Backtest](BACKTEST.md#ergebnis-juni-bis-november-2026) **keinen Vorteil**.

## Die sechs Kriterien

| Kriterium | Aktien (Cameron) | Hier |
|---|---|---|
| Anstieg | deutlich im Plus | ab 10 % seit 00:00 UTC |
| Relatives Volumen | hoch | ab 5× |
| Float | wenige frei handelbare Aktien | Umlaufwert bis 100 Mio. $ |
| Preisspanne | niedriger Aktienkurs | ersetzt durch Spread bis 15 bp, der Stückpreis eines Coins sagt nichts aus |
| Nachricht | Auslöser nötig | von Hand prüfen und anhaken |
| Tageschart | Aufwärtstrend | über dem Schnitt von 20 und 50 Tagen |

Zu Camerons eigenen Zahlen nennen Quellen unterschiedliche Werte (etwa beim Float), deshalb stehen hier keine.

## Vom Signal zum Trade

**Zündung:** mindestens 3 % Anstieg und 10-faches Volumen in 5 Minuten.

**Rückzug:** Das Hoch des Schubs liegt 1 bis 8 fertige Kerzen zurück. Der Schub betrug mindestens 3 % (bei 1-Minuten-Kerzen 2 %) und höchstens die Hälfte davon wurde abgegeben.

**Ausbruch:** Die laufende Kerze steigt über das Hoch der letzten fertigen Kerze. Der Kurs muss über dem VWAP liegen, der Rückzug EMA 9 oder VWAP ungefähr halten und der MACD über seiner Signallinie stehen. Sonst heißt das Setup „schwach“.

**Trigger-Alarm:** Ausbruch und dazu mindestens 4 von 6 Kriterien *oder* eine Zündung in der letzten Stunde.

**Plan:** Stop am Tief des Rückzugs, Ziel 2:1.

## Profilformen

| Form | Bedeutung | Regel für Long |
|---|---|---|
| **P** | Schub hoch, dann Handel oben | über VAH ja, darunter warten |
| **b** | Abverkauf, dann Handel unten | nur nach Ausbruch über VAH |
| **D** | Gleichgewicht, seitwärts | erst über VAH |
| **Trend aufwärts** | lief ohne Pause hoch | nur nach Rückzug und über dem POC |
| **Trend abwärts** | lief ohne Pause runter | kein Long |
| **B** (Doppelverteilung) | zwei Zonen, dünne Mitte | nur in der oberen Zone |
| **keine klare Form** | passt zu keinem Muster | nur über VAH |

Bei P, b, D und unklarer Form gilt: unter VAL kein Long. Ein laufendes Profil kann seine Form noch ändern. In den ersten zwei Stunden des Tages (erste Stunde der Session) zählt deshalb das vorige Profil.

| Empfehlung | Bedeutung |
|---|---|
| LONG möglich | Profil passt und Trigger ist aktiv |
| BEREIT | Profil passt, der Ausbruch fehlt noch |
| WARTEN | Richtung offen oder kein Trigger |
| KEIN LONG | Profil spricht dagegen, auch bei einem Trigger |

Short-Empfehlungen gibt es nicht.

## Beispiel RED (30.12.2026)

Aus CoinGecko-Kursen in 12-Minuten-Schritten, Zeiten in MEZ:

| Zeit | Ereignis |
|---|---|
| 08:54 | Zündung: 0,080 auf 0,094 $ |
| 09:18 | erster Rückzug |
| 09:42–09:54 | Ausbruch, der eigentliche Einstieg |
| 12:19 | Hoch bei rund 0,160 $ |

Eine auslösende Nachricht war nicht zu finden. Stark gestiegenes Futures-Volumen und Open Interest sprechen für einen vom Futures-Markt getriebenen Schub. Das ist **ein** Beispiel und kein Beleg für die Strategie.
