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

function dayOfYear(d) {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000);
}

async function main() {
  const now = new Date();
  const [title, message] = MESSAGES[dayOfYear(now) % MESSAGES.length];
  const out = {
    title,
    message,
    date: now.toISOString().slice(0, 10),
    language: 'nl',
    share_url: SITE_URL + 'dagelijkse-hoop.html',
    share_text: `${title}: ${message} — De Glimlachfabriek`
  };
  await fs.mkdir('./_data', { recursive: true });
  await fs.writeFile(OUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log('daily.json bijgewerkt:', out.date, title);
}

main().catch((e) => { console.error(e); process.exit(1); });
