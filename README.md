# De Glimlachfabriek / BoonesBot — Project0333

Dagelijkse inspiratie, positieve verhalen en praktische hoop. Van tegenslag naar kracht.
03:33 — Dromen • Denken • Doen.

Live site: https://beansi33.github.io/BoonesBot/

## Automatische flow

- GitHub Actions draait elke ochtend de workflow **Dagelijkse rotatie (terugvaloptie)**
  (`.github/workflows/fallback-rotation.yml`, cron in UTC).
- `scripts/rotation_generate.mjs` kiest op basis van de dag van het jaar een originele
  boodschap uit een vaste lijst en schrijft die naar `_data/daily.json`.
- De site toont die boodschap op de homepagina en op Dagelijkse Hoop.
- Er is geen AI-API-key nodig voor deze flow: geen kosten, geen geheimen in de repo,
  en geen risico op verzonnen of auteursrechtelijk beschermde teksten.

## Geldstroom (moneyflow)

Zie `docs/MONEYFLOW.md` voor het volledige, legale plan: vrijwillige steun,
digitale producten, sponsoring en affiliate alleen met duidelijke vermelding.
Belangrijk: er staan bewust **geen** betaallinks op de site zolang er geen echte
Ko-fi/PayPal/Stripe-accounts van de eigenaar gekoppeld zijn. Placeholder-links
naar ko-fi.com of paypal.me zonder account zijn verwijderd omdat ze bezoekers
misleiden en niets opleveren.

## Privacy en veiligheid

- Zet nooit een thuisadres, wachtwoord of API-key in deze publieke repo.
- Privacybeleid: `privacybeleid.html`.
- De site is inspiratie, geen medisch of therapeutisch advies. Bij crisis:
  Zelfmoordlijn 1813 (gratis, 24/7) of Tele-Onthaal 106.

## Lokaal bekijken

Open `index.html` in een browser, of start een eenvoudige server:

```bash
python3 -m http.server 8000
```

## AI & samenleving + PWA (29 december 2026)

- `ai-samenleving.html`: wekelijkse rubriek met hoopvolle AI-/sociale weetjes,
  altijd met bron + datum, handmatig gecontroleerd vóór publicatie (nooit
  automatisch ongecontroleerd nieuws).
- PWA-basis: `manifest.json` met PNG-iconen (192/512/maskable) en `sw.js`
  (offline-pagina `offline.html`). Pagina's laden eerst van het netwerk,
  zodat de Dagelijkse Hoop altijd vers is.
