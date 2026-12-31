# Anleitung

## Der Ablauf in vier Schritten

1. **Zündung:** Ein Coin springt an. Ein Ton. **Noch nicht kaufen.**
2. **Rückzug, warten:** Der Kurs gibt kurz nach. Setup beobachten, Nachrichten prüfen.
3. **Ausbruch = Trigger:** Der Kurs steigt über das Hoch der letzten fertigen Kerze. Drei Töne.
4. **Prüfen:** Handelsplan, Profil-Empfehlung, Spread und Footprint ansehen, dann entscheiden.

Für die Töne oben **Ton** anhaken und den Tab offen lassen.

## Einstellungen

| Feld | Standard | Bedeutung |
|---|---|---|
| Daten | Binance Spot | Datenquelle. Bybit liefert Futures |
| Zündung ab | 3 % und 10× | Anstieg und relatives Volumen in 5 Minuten |
| Anstieg heute ab | 10 % | seit 00:00 UTC |
| Rel. Vol. heute ab | 5× | gegen dieselbe Uhrzeit der letzten 20 Tage |
| Float bis | 100 Mio. $ | Wert der umlaufenden Coins |
| Spread bis | 15 bp | 1 bp = 0,01 % |
| Umsatz ab | 1 Mio. $ | Mindestumsatz in 24 Stunden |
| Setup-Kerzen | 5 min | Kerzen, auf denen Rückzug und Ausbruch gesucht werden |
| Risiko | 20 USDT | gewünschter Verlust am Stop |
| Konto | 0 | Kontogröße, 0 = keine Prüfung |
| Max. Verlust/Position | 0,5 % | bitte mit den eigenen Kontoregeln abgleichen |
| Hebel bis | 3x | begrenzt die Menge |
| Taker / Maker | 0,035 % / 0,016 % | Gebühren für Market- und Limit-Orders |

## Spalten der Tabelle

Ein ✓ heißt: Kriterium erfüllt. Ein Tipp auf den Spaltenkopf sortiert, ein Tipp auf die Zeile öffnet den Coin.

| Spalte | Bedeutung |
|---|---|
| **Kriterien** | Wie viele der sechs Kriterien erfüllt sind |
| **Setup** | Zündung, Rückzug oder Ausbruch. **Nur „Ausbruch“ ist der Trigger** |
| **5 min** | Kursänderung der letzten 5 Minuten |
| **Rel. Vol. 5 min** | Umsatz der letzten 5 Minuten gegen dieselbe Stunde der letzten 20 Tage |
| **Seit 00 UTC** | Anstieg seit Beginn der Tageskerze (01:00 MEZ, 02:00 MESZ) |
| **Rel. Vol. heute** | Tagesumsatz gegen dieselbe Uhrzeit der letzten 20 Tage. 1× ist normal |
| **24 h** | Änderung über gleitende 24 Stunden |
| **Vom Hoch** | Abstand zum 24-Stunden-Hoch. Weit darunter: Schub wahrscheinlich vorbei |
| **Marktkap./Float $** | Umlaufende Coins × Kurs |
| **Umlaufquote** | Umlauf im Verhältnis zur Gesamtmenge. Niedrig: Es können noch viele Coins auf den Markt kommen |
| **Umschlag 24 h** | Umsatz im Verhältnis zur Marktkapitalisierung |
| **Umsatz 24 h $** | Umsatz an der gewählten Börse |
| **Tageschart** | Kurs über dem Schnitt der letzten 20 und 50 Tage |
| **Spread bp** | Abstand zwischen bestem Kauf- und Verkaufsgebot |
| **Imbalance ±1 %** | Übergewicht der Kauf- (+) oder Verkaufsorders (−) nahe am Kurs. Orders können jederzeit gelöscht werden |
| **Bybit-Future** | Name des passenden Bybit-Futures, „nein“ = keiner gefunden |

**Langzeithalter:** Dafür gibt es keine freie Quelle. Ersatzweise fragt der Knopf *Top-Halter abfragen* den Anteil der zehn größten Adressen ab. Darunter sind oft Börsen und Verträge.

## Chart

- **Schieben:** seitlich ziehen. **Zoomen:** zwei Finger, Mausrad oder +/−
- **24 h** setzt die Ansicht zurück, **Live ►** springt zum aktuellen Kurs
- **Kerze antippen** zeigt Eröffnung (O), Hoch (H), Tief (T), Schluss (S) und Umsatz
- Die Zeitachse zeigt Ortszeit. Die Tagesansicht zeigt rund 60 Tage

### Volumenprofil

![Tagesprofil, simulierte Kurse](bilder/tagesprofil.png)

| Element | Bedeutung |
|---|---|
| **POC** (pink) | Preis mit dem meisten Volumen |
| **VAH / VAL** (gestrichelt) | oberes und unteres Ende des Wertbereichs mit rund 70 % des Volumens |
| **kurze Balken** | dünne Zone, der Kurs läuft oft schnell hindurch |

Sessions in UTC: Asien 00–08, Europa 08–13, USA 13–24. Das Profil ist eine Näherung aus Kerzen und kann von anderen Programmen abweichen. Die Profilformen stehen in der [Strategie](STRATEGIE.md#profilformen).

### Footprint

![Footprint, simulierte Kurse](bilder/footprint.png)

| Element | Bedeutung |
|---|---|
| links / rechts | Verkäufe / Käufe per Market-Order in $ |
| fette Zahl | mindestens 3:1 Übergewicht, diagonal verglichen |
| pinker Rahmen | meistgehandelter Preis der Kerze |
| unten | Delta (Käufe minus Verkäufe) und Gesamtumsatz Σ |
| ▲ / ▼ 3 Stufen | Übergewicht auf mindestens drei Stufen übereinander |

**Aussagekraft:** *gut* ab 60 Trades pro Minute und Spread bis 15 bp, *mittel* ab 15 Trades und bis 40 bp, sonst *gering*. Bei „gering“ den Footprint ignorieren. Wash-Trading erkennt er nicht.

Rückwirkend gibt es bei Bybit nur die letzten 1.000 Trades, bei Binance bis zu 10.000. „keine Trades“ heißt: Daten fehlen für diese Kerze.

## Handelsplan

Einstieg über dem Hoch der letzten fertigen Kerze, Stop am Tief des Rückzugs, Ziel beim Doppelten des Risikos (2:1). Die Menge ergibt sich aus Risiko, Gebühren, Verlustgrenze und Hebel. Dazu kommen Warnungen vor einem Tageshoch oder einer Verkaufswand vor dem Ziel.

## Hilfe bei Problemen

| Anzeige | Lösung |
|---|---|
| „Failed to fetch“ | Datei in Chrome statt in einer Vorschau öffnen. Sonst andere Quelle unter **Daten** wählen, VPN oder Werbeblocker prüfen |
| „CoinGecko antwortet gerade nicht“ | Kostenloses Limit erreicht, der Scanner versucht es selbst erneut |
| Coin fehlt auf der Handelsplattform | Nicht handeln, wenn dort kein Live-Kurs kommt |
| Einstellungen weg | Sie gelten je Browser und Adresse und müssen einmal neu eingegeben werden |
