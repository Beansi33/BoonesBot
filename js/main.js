// Main JS voor De Glimlachfabriek — geen tracking, geen cookies.
// Basispad van dit script meteen vastleggen (document.currentScript is
// alleen tijdens het uitvoeren van het script beschikbaar).
const SCRIPT_BASE = document.currentScript?.src || window.location.href;
const siteUrl = (rel) => new URL('../' + rel, SCRIPT_BASE).href;

function storageGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function storageSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* privémodus */ } }

document.addEventListener('DOMContentLoaded', async () => {
  const year = new Date().getFullYear();
  document.querySelectorAll('[id^="year"]').forEach((el) => { el.textContent = year; });

  // Mobiel menu
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // Thema (alleen functionele lokale opslag, geen cookie)
  const themeToggle = document.getElementById('theme-toggle');
  const applyTheme = (theme) => {
    const dark = theme === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(dark));
  };
  const savedTheme = storageGet('dgf_theme');
  if (savedTheme) applyTheme(savedTheme);
  else applyTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      storageSet('dgf_theme', next);
      applyTheme(next);
    });
  }

  // Dagelijkse Hoop + deelknoppen — NIET op de gamepagina, daar beheert
  // game.js de deelknoppen (share-whatsapp/share-copy) zelf.
  const isGamePage = !!document.getElementById('game-canvas');
  if (!isGamePage) {
    // Zelfde 31 boodschappen en 03:33-rotatie (Europe/Brussels) als
    // scripts/rotation_generate.mjs en de game: één bron van waarheid.
    const entries = [
      { title: 'Hoopvolle start', text: 'Kies vandaag één klein ding dat je wél kunt doen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Verbinding', text: 'Een kort bericht aan een vriend kan iemands dag veranderen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Adem', text: 'Adem driemaal diep in en geef jezelf rust.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Kleine stap', text: 'Je hoeft de hele trap niet te zien om de eerste trede te nemen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Dankbaarheid', text: 'Noem één ding waar je vandaag dankbaar voor bent, hoe klein ook.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Rust', text: 'Rust nemen is geen opgeven. Het is opladen om verder te kunnen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Moed', text: 'Moed is niet zonder angst zijn. Moed is toch beginnen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Glimlach', text: 'Deel vandaag één glimlach. Je weet nooit wie hem nodig heeft.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Vandaag', text: 'Gisteren is voorbij, morgen is nog niet hier. Vandaag telt.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Kracht', text: 'Je bent al door dagen geraakt waarvan je dacht dat het niet zou lukken.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Begin opnieuw', text: 'Opnieuw beginnen mag elke dag, ook vandaag, ook nu.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Luisteren', text: 'Echt luisteren is soms het mooiste cadeau dat je kunt geven.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Geduld', text: 'Groei gaat langzaam, maar langzaam is ook vooruit.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Licht', text: 'Zelfs een klein lichtje verandert een donkere kamer.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Zelfzorg', text: 'Zorg vandaag voor jezelf zoals je voor een goede vriend zou zorgen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Hoop', text: 'Hoop is een keuze die je elke ochtend opnieuw mag maken.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Samen', text: 'Samen dragen maakt elke last lichter.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Fouten', text: 'Een fout is geen einde. Het is informatie voor je volgende poging.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Stilte', text: 'Vijf minuten stilte kan meer zeggen dan een uur piekeren.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Vertrouwen', text: 'Vertrouw erop dat kleine stappen je ergens brengen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Vriendelijkheid', text: 'Vriendelijkheid kost niets en blijft het langst hangen.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Focus', text: 'Kies één ding voor vandaag en doe dat met aandacht.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Herstel', text: 'Herstellen is ook werken, alleen aan de binnenkant.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Trots', text: 'Wees trots op hoe ver je al gekomen bent, ook als niemand keek.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Nieuwsgierig', text: 'Stel vandaag één vraag waar je het antwoord nog niet op weet.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Grenzen', text: 'Nee zeggen tegen iets is ja zeggen tegen jezelf.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Warmte', text: 'Een warme groet kan een koude dag zachter maken.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Doorzetten', text: 'Stoppen mag even. Opgeven hoeft niet.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Eenvoud', text: 'Maak het vandaag eenvoudiger dan gisteren.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Betekenis', text: 'Betekenis zit vaak in de kleinste momenten van de dag.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' },
      { title: 'Dromen Denken Doen', text: 'Droom het. Denk het uit. Doe vandaag de eerste stap.', tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' }
    ];
    const routeDateFor = (now) => {
      const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
      const p = {}; for (const x of parts) p[x.type] = x.value;
      const d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
      if (+p.hour < 3 || (+p.hour === 3 && +p.minute < 33)) d.setUTCDate(d.getUTCDate() - 1);
      return d.toISOString().slice(0, 10);
    };
    const routeDate = routeDateFor(new Date());
    const themeIndex = ((Math.floor((Date.parse(routeDate + 'T00:00:00Z') - Date.parse('2026-12-30T00:00:00Z')) / 86400000) % entries.length) + entries.length) % entries.length;
    let entry = entries[themeIndex];
    try {
      const res = await fetch(siteUrl('_data/daily.json'), { cache: 'no-store' });
      if (res.ok) {
        const d = await res.json();
        if (d && d.title && d.message && d.date === routeDate) entry = { title: d.title, text: d.message, tip: 'Deel deze boodschap met iemand die ze vandaag kan gebruiken.' };
      }
    } catch (e) { /* fallback-boodschappen blijven werken, ook offline/file:// */ }

    const dailyEl = document.getElementById('daily');
    if (dailyEl) {
      const card = document.createElement('article');
      card.className = 'card';
      const h = document.createElement('h3'); h.textContent = entry.title;
      const p = document.createElement('p'); p.textContent = entry.text;
      const tip = document.createElement('p'); tip.className = 'muted';
      const strong = document.createElement('strong'); strong.textContent = 'Tip: ';
      tip.append(strong, document.createTextNode(entry.tip));
      card.append(h, p, tip);
      dailyEl.replaceChildren(card);
    }
    const todayQuote = document.getElementById('today-quote');
    if (todayQuote) todayQuote.textContent = entry.text;

    const shareText = entry.title + ': ' + entry.text + ' — De Glimlachfabriek';
    const wa = document.getElementById('share-whatsapp');
    if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + window.location.href);
    const fb = document.getElementById('share-facebook');
    if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href);
    const copyBtn = document.getElementById('share-copy');
    if (copyBtn) copyBtn.addEventListener('click', async () => {
      const original = copyBtn.textContent;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareText + ' ' + window.location.href);
        } else {
          const ta = document.createElement('textarea');
          ta.value = shareText + ' ' + window.location.href;
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy'); ta.remove();
        }
        copyBtn.textContent = 'Gekopieerd ✓';
      } catch (e) { copyBtn.textContent = 'Kopiëren lukte niet'; }
      setTimeout(() => { copyBtn.textContent = original; }, 2500);
    });
  }

  // Formulieren (contact/nieuwsbrief/remix) versturen native via hun
  // action naar Formspree; geen JS-interceptie nodig, werkt ook zonder JS.

  window.addEventListener('keydown', function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
  });
});

// Service worker (PWA): alleen via http(s), relatief aan de site-root
if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(siteUrl('sw.js')).catch(() => { /* site werkt ook zonder */ });
  });
}
