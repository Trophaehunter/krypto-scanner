#!/usr/bin/env bash
# Lädt index.html in das Startverzeichnis des FTP-Zugangs. Erst unter Zweitnamen, dann umbenennen,
# damit bei einem Abbruch keine halbe Datei online steht. Löscht nichts anderes.
set -euo pipefail
lftp --env-password -u "$FTP_USER" "ftp://$FTP_HOST" <<'CMD'
set cmd:fail-exit yes
set ftp:ssl-force yes
set ftp:ssl-protect-data yes
set ssl:verify-certificate yes
set net:max-retries 3
set net:timeout 20
put index.html -o index.html.neu
mv index.html.neu index.html
cls -l index.html
CMD
