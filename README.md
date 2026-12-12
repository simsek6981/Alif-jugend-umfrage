# Alif Jugend – Wunschthemen-Umfrage

Eine Seite, auf der Jugendliche anonym ein Wunschthema und eine Notiz einsenden. Die Antworten landen in einer Google-Tabelle.

## Einrichten (einmalig, ca. 5 Minuten)

1. Lege in Google Sheets eine neue, leere Tabelle an, z. B. „Alif Jugend Umfrage“.
2. Öffne in der Tabelle **Erweiterungen → Apps Script**, lösche den Beispielcode und füge den Inhalt von `apps-script.gs` ein. Speichere.
3. Klicke auf **Bereitstellen → Neue Bereitstellung → Typ: Web-App**.
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
   - Bestätige die Google-Berechtigungen.
4. Kopiere die angezeigte **Web-App-URL** (endet auf `/exec`).
5. Trage sie in `index.html` bei `const SCRIPT_URL = "";` zwischen die Anführungszeichen ein und lade die Änderung hoch.

## Antworten exportieren

In der Google-Tabelle unter **Datei → Herunterladen → Microsoft Excel (.xlsx)** oder als **CSV**.
