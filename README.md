# Krypto-Momentum-Scanner

Sucht am Kryptomarkt live nach Coins, die gerade anspringen, und überträgt die Momentum-Strategie von Ross Cameron auf Krypto: **Zündung → erster Rückzug → Ausbruch**.

Eine einzige HTML-Datei, ohne Installation, Anmeldung oder API-Schlüssel. Der Scanner zeigt nur an, er handelt nicht.

> **Keine Anlageberatung.** Im Backtest über sechs Monate brachten die Signale mit den Standardwerten nach Gebühren **Verlust**, siehe [Ergebnis](docs/BACKTEST.md#ergebnis-juni-bis-november-2026).

## Starten

- **Im Netz:** auf dem eigenen Webspace, siehe [Webspace einrichten](docs/WEBSPACE.md)
- **Als Datei:** `index.html` herunterladen und in Chrome öffnen. App-Vorschauen und „HTML-Viewer“ sperren oft die Verbindung zur Börse.

Oben unter **Daten** die Quelle wählen: *Binance Spot* oder *Bybit Futures*.

## Was er kann

- Alle USDT-Paare überwachen, Alarm bei Zündung und Trigger
- Orderbuch (Level 2), Spread, Verkaufswände
- Marktkapitalisierung, Umlaufmenge, Top-10-Adressen
- Chart über 24 Stunden mit 1 min bis 1 Tag, zum Schieben und Zoomen
- Volumenprofil pro Tag oder Session mit POC, VAH, VAL, Profilform und Empfehlung
- Footprint aus Einzeltrades
- Handelsplan mit Stop, Ziel, Menge und Gebühren
- Backtest über 7, 30 oder 90 Tage

![Chart mit Session-Profilen, simulierte Kurse](docs/bilder/session-profil.png)

*Alle Bilder in dieser Doku zeigen simulierte Kurse.*

## Doku

| Datei | Inhalt |
|---|---|
| [Anleitung](docs/ANLEITUNG.md) | Bedienung, jede Spalte, Chart, Footprint |
| [Strategie](docs/STRATEGIE.md) | Regeln, Grenzwerte, Profilformen, Beispiel RED |
| [Backtest](docs/BACKTEST.md) | Ablauf, Kennzahlen, Grenzen |
| [Webspace](docs/WEBSPACE.md) | Automatisch hochladen, Passwortschutz |
| [Technik](docs/TECHNIK.md) | Datenquellen, Aufbau, Tests, Prüfstand |
| [Änderungen](CHANGELOG.md) | Versionen |

## Datenschutz

Einstellungen wie Risiko und Kontogröße bleiben im Browser (`localStorage`). Der Scanner ruft nur öffentliche Marktdaten bei Binance, Bybit, CoinGecko und GeckoTerminal ab.
