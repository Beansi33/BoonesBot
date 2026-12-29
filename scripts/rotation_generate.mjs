#!/usr/bin/env node
// Dagelijkse boodschap zonder API-kosten: originele teksten, gekozen op dag van het jaar.
import fs from 'fs/promises';

const OUT_PATH = './_data/daily.json';
const SITE_URL = 'https://beansi33.github.io/BoonesBot/';

const MESSAGES = [
  ['Hoopvolle start', 'Kies vandaag één klein ding dat je wél kunt doen.'],
  ['Verbinding', 'Een kort bericht aan een vriend kan iemands dag veranderen.'],
  ['Adem', 'Adem driemaal diep in en geef jezelf rust.'],
  ['Kleine stap', 'Je hoeft de hele trap niet te zien om de eerste trede te nemen.'],
  ['Dankbaarheid', 'Noem één ding waar je vandaag dankbaar voor bent, hoe klein ook.'],
  ['Rust', 'Rust nemen is geen opgeven. Het is opladen om verder te kunnen.'],
  ['Moed', 'Moed is niet zonder angst zijn. Moed is toch beginnen.'],
  ['Glimlach', 'Deel vandaag één glimlach. Je weet nooit wie hem nodig heeft.'],
  ['Vandaag', 'Gisteren is voorbij, morgen is nog niet hier. Vandaag telt.'],
  ['Kracht', 'Je bent al door dagen geraakt waarvan je dacht dat het niet zou lukken.'],
  ['Begin opnieuw', 'Opnieuw beginnen mag elke dag, ook vandaag, ook nu.'],
  ['Luisteren', 'Echt luisteren is soms het mooiste cadeau dat je kunt geven.'],
  ['Geduld', 'Groei gaat langzaam, maar langzaam is ook vooruit.'],
  ['Licht', 'Zelfs een klein lichtje verandert een donkere kamer.'],
  ['Zelfzorg', 'Zorg vandaag voor jezelf zoals je voor een goede vriend zou zorgen.'],
  ['Hoop', 'Hoop is een keuze die je elke ochtend opnieuw mag maken.'],
  ['Samen', 'Samen dragen maakt elke last lichter.'],
  ['Fouten', 'Een fout is geen einde. Het is informatie voor je volgende poging.'],
  ['Stilte', 'Vijf minuten stilte kan meer zeggen dan een uur piekeren.'],
  ['Vertrouwen', 'Vertrouw erop dat kleine stappen je ergens brengen.'],
  ['Vriendelijkheid', 'Vriendelijkheid kost niets en blijft het langst hangen.'],
  ['Focus', 'Kies één ding voor vandaag en doe dat met aandacht.'],
  ['Herstel', 'Herstellen is ook werken, alleen aan de binnenkant.'],
  ['Trots', 'Wees trots op hoe ver je al gekomen bent, ook als niemand keek.'],
  ['Nieuwsgierig', 'Stel vandaag één vraag waar je het antwoord nog niet op weet.'],
  ['Grenzen', 'Nee zeggen tegen iets is ja zeggen tegen jezelf.'],
  ['Warmte', 'Een warme groet kan een koude dag zachter maken.'],
  ['Doorzetten', 'Stoppen mag even. Opgeven hoeft niet.'],
  ['Eenvoud', 'Maak het vandaag eenvoudiger dan gisteren.'],
  ['Betekenis', 'Betekenis zit vaak in de kleinste momenten van de dag.'],
  ['Dromen Denken Doen', 'Droom het. Denk het uit. Doe vandaag de eerste stap.']
];

// Eén bron van waarheid met js/game.js: routedatum wisselt om 03:33
// Europe/Brussels; 2026-12-30 = thema 0 (Hoopvolle start), cyclus van 31.
function routeDateFor(now) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(now);
  const p = {};
  for (const x of parts) p[x.type] = x.value;
  const d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
  if (+p.hour < 3 || (+p.hour === 3 && +p.minute < 33)) d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
function themeIndexFor(routeDate) {
  const epoch = Date.parse('2026-12-30T00:00:00Z');
  const days = Math.floor((Date.parse(routeDate + 'T00:00:00Z') - epoch) / 86400000);
  return ((days % MESSAGES.length) + MESSAGES.length) % MESSAGES.length;
}

async function main() {
  const routeDate = routeDateFor(new Date());
  const [title, message] = MESSAGES[themeIndexFor(routeDate)];
  const out = {
    title,
    message,
    date: routeDate,
    language: 'nl',
    share_url: SITE_URL + 'dagelijkse-hoop.html',
    share_text: `${title}: ${message} — De Glimlachfabriek`
  };
  await fs.mkdir('./_data', { recursive: true });
  await fs.writeFile(OUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log('daily.json bijgewerkt:', out.date, title);
}

main().catch((e) => { console.error(e); process.exit(1); });
