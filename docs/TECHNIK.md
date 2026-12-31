# Technik

Alles steckt in `index.html`: HTML, CSS und JavaScript ohne Bibliotheken und ohne Build.

## Datenquellen

| Zweck | Quelle |
|---|---|
| Binance: Abfragen | `wss://ws-api.binance.com`, Ersatz `https://data-api.binance.vision` |
| Binance: live | `wss://data-stream.binance.vision` (Ticker, Orderbuch, Kerzen, Trades) |
| Bybit: Abfragen | `https://api.bybit.com`, Ersatz `https://api.bytick.com` |
| Bybit: live | `wss://stream.bybit.com/v5/public/linear` |
| Umlaufmenge, Marktkapitalisierung | CoinGecko, freies Limit, 6 Stunden zwischengespeichert |
| Top-10-Adressen | GeckoTerminal |

Offizielle Doku: [Binance](https://github.com/binance/binance-spot-api-docs), [Bybit](https://bybit-exchange.github.io/docs/v5/intro), [CoinGecko](https://docs.coingecko.com/).

Ticker sind bei CoinGecko nicht eindeutig. Ein Coin gilt nur als Treffer, wenn auch der Kurs auf 15 % genau passt.

## Aufbau des Codes

| Funktion | Aufgabe |
|---|---|
| `watchAll` | alle 10 s sämtliche Paare auf Zündung prüfen |
| `choose` | die 30 stärksten und gezündete Coins genau beobachten |
| `compute` | jede Sekunde Kennzahlen, Kriterien und Alarme |
| `setup` | Rückzug und Ausbruch erkennen |
| `relVol`, `vwapOf` | relatives Volumen, VWAP |
| `profile`, `shapeOf`, `advise` | Volumenprofil, Form, Empfehlung |
| `fpAdd`, `fpBar`, `fpStart` | Footprint sammeln und zusammensetzen |
| `btRun`, `btStat`, `backtest` | Backtest |
| `draw` | Chart zeichnen |

**Zeit:** Tage beginnen um 00:00 UTC, die Anzeige nutzt die Ortszeit. In der ersten Stunde des Tages rechnet der VWAP für das Setup den Vortag mit.

## Tests

```bash
# Rechenkern, nur Node.js nötig
node tests/relvol.js
node tests/volumenprofil.js
node tests/profilform.js
node tests/footprint-backtest.js

# Im Browser mit simulierten Börsen, benötigt Playwright
mkdir -p tests/out
node tests/browser-chart.js tests/out ws              # ws = Binance, by = Bybit, rest = Binance ohne WebSocket-API
node tests/browser-footprint-backtest.js tests/out by
```

Die Browser-Tests drucken Messwerte und am Ende `errors []`, wenn kein Skriptfehler auftrat. Bilder landen in `tests/out`.

## Prüfstand

| Teil | Simuliert | Mit echten Börsendaten |
|---|---|---|
| Binance-Modus, Tabelle, Orderbuch | ja | ja, frühere Version |
| Bybit-Modus | ja | noch nicht bestätigt |
| Zündungsalarm | ja | noch nicht bestätigt |
| Neuer Chart, Profile, Footprint | ja | noch nicht bestätigt |
| Backtest im Scanner | ja | im Browser noch nicht bestätigt, derselbe Rechenkern lief mit dem Binance-Archiv |
