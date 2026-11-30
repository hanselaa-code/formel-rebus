# Formel-rebusløp — Digitalt Escape Room

En 100 % statisk, klientbasert webapplikasjon for et pedagogisk formel-rebusløp for 6 elevgrupper, klar for publisering direkte på **GitHub Pages** uten byggesteg eller backend.

## Filstruktur

- `index.html` — Semantisk HTML5-struktur for både elevflyt og lærerpanel (`#admin`).
- `style.css` — Mobilvennlig, kontrastrikt mørkt design med egen `@media print`-layout for utskrift av alle 6 QR-koder på A4-ark.
- `app.js` — Oppgavebank (10 formeloppgaver), fleksibel svarvalidering (komma/punktum og valgfrie enheter), Base64-koding av koordinater i QR-lenker, SHA-256-verifisert admin-innlogging og generering av nedlastbare PNG QR-koder.

## Publisering på GitHub Pages

1. Last opp `index.html`, `style.css` og `app.js` til et GitHub-repository (f.eks. på `main`-branchen).
2. Gå til **Settings → Pages** i repositoriet.
3. Velg **Deploy from a branch**, sett branch til `main` og mappe til `/ (root)`, og klikk **Save**.
4. Åpne den publiserte lenken og gå til `#admin` (eller klikk på **Admin** nederst i footeren) for å legge inn start- og målkoordinater og generere QR-koder til Gruppe 1–6.
