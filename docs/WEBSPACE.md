# Eigener Webspace (Netcup, Plesk)

Jede Änderung an `index.html` auf `main` wird nach bestandenen Tests automatisch per verschlüsseltem FTP hochgeladen. Übertragen wird nur `index.html`, gelöscht wird nichts.

## Einmal einrichten

1. **Subdomain** anlegen, zum Beispiel `scanner`, mit eigenem Verzeichnis, und dafür **Let's Encrypt** einschalten.
2. **Passwortschutz** für dieses Verzeichnis einrichten (in Plesk „Passwortgeschützte Verzeichnisse“).
3. **Zusätzlichen FTP-Zugang** anlegen, dessen Startverzeichnis genau dieses Verzeichnis ist. So bleibt der übrige Webspace unerreichbar.
4. In GitHub unter *Settings → Secrets and variables → Actions → New repository secret* eintragen:

| Name | Inhalt |
|---|---|
| `FTP_HOST` | Servername laut Hoster, ohne `ftp://` |
| `FTP_USER` | Name des zusätzlichen FTP-Zugangs |
| `FTP_PASSWORD` | dessen Passwort |

5. Unter *Actions → Auf Webspace laden → Run workflow* starten.

## Wenn es nicht klappt

| Meldung | Ursache |
|---|---|
| „Zugangsdaten fehlen noch“ | Ein Secret fehlt oder ist falsch benannt |
| „Login failed“ / 530 | Benutzer oder Passwort falsch |
| „Certificate verification“ | Der Name in `FTP_HOST` passt nicht zum Zertifikat. Den Servernamen aus der Hoster-Verwaltung nehmen, nicht die eigene Domain |
| Seite fragt kein Passwort ab | Passwortschutz prüfen, bevor die Adresse weitergegeben wird |
