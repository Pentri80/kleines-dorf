# Tests (Playwright)

Einrichten: `mkdir -p /home/claude/t && cd /home/claude/t && npm i playwright-core@1 three@0.128.0`, dann die Dateien hierher kopieren und z. B. `node away.js` starten.
`lib.js` startet einen kleinen Server auf das Repo (`ROOT`, Standard `/home/claude/kleines-dorf`) und Chromium (`/opt/pw-browsers/chromium-1243`). `town.js` baut ein Mittelspiel-Dorf (35 Gebäude, Stufe 5).
