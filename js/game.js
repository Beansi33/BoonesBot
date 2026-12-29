/* 03:33 — De Glimlachroute
   Originele game van De Glimlachfabriek. Vanilla JS + Canvas, geen externe
   scripts, geen tracking, geen account. Voortgang blijft lokaal in de browser. */
(function () {
  'use strict';

  var THEMES = [
    ['Hoopvolle start','Kies vandaag één klein ding dat je wél kunt doen.','Eerste Lichtje',['Kies één klein ding en doe het meteen','Zet een timer van 10 minuten en begin','Maak je bed op als eerste kleine overwinning','Schrijf één zin op over wat je vandaag wil']],
    ['Verbinding','Een kort bericht aan een vriend kan iemands dag veranderen.','Warme Draad',['Stuur één kort bericht naar iemand','Zeg vandaag één oprecht compliment','Bel iemand twee minuten','Bedank iemand die je ooit hielp']],
    ['Adem','Adem driemaal diep in en geef jezelf rust.','Rustige Adem',['Adem driemaal diep in en uit','Ga even aan een raam staan en adem rustig','Leg je hand op je borst en adem traag','Tel tot tien terwijl je rustig uitademt']],
    ['Kleine stap','Je hoeft de hele trap niet te zien om de eerste trede te nemen.','Eerste Trede',['Doe alleen de eerste vijf minuten','Ruim één klein hoekje op','Open het document en schrijf één zin','Zet je schoenen klaar voor een wandeling']],
    ['Dankbaarheid','Noem één ding waar je vandaag dankbaar voor bent, hoe klein ook.','Dankbaar Hart',['Noem één ding waar je dankbaar voor bent','Schrijf één dankbare zin op','Denk aan één persoon die je steunde','Geniet bewust van één kop koffie of thee']],
    ['Rust','Rust nemen is geen opgeven. Het is opladen om verder te kunnen.','Oplaadplek',['Neem vijf minuten echte pauze','Leg je telefoon even weg','Ga zitten en kijk naar buiten','Zeg één keer rustig nee tegen extra druk']],
    ['Moed','Moed is niet zonder angst zijn. Moed is toch beginnen.','Toch Begonnen',['Begin ondanks de twijfel','Stel één vraag die je al lang wil stellen','Probeer iets kleins dat nieuw is','Zeg hardop: ik begin gewoon']],
    ['Glimlach','Deel vandaag één glimlach. Je weet nooit wie hem nodig heeft.','Gedeelde Glimlach',['Glimlach naar iemand die je tegenkomt','Stuur een grappig bericht naar een vriend','Kijk in de spiegel en glimlach terug','Deel één vriendelijk woord vandaag']],
    ['Vandaag','Gisteren is voorbij, morgen is nog niet hier. Vandaag telt.','Vandaag Telt',['Kies één moment om echt bij stil te staan','Eet één maaltijd zonder scherm','Kijk naar de lucht en benoem de kleuren','Doe één ding alleen voor vandaag']],
    ['Kracht','Je bent al door dagen geraakt waarvan je dacht dat het niet zou lukken.','Door Dagen Heen',['Herinner je één dag die je doorstond','Schrijf op wat je toen hielp','Zeg tegen jezelf: ik kan dit aan','Sta recht, schouders los, adem in']],
    ['Begin opnieuw','Opnieuw beginnen mag elke dag, ook vandaag, ook nu.','Nieuwe Bladzijde',['Begin opnieuw met één kleine gewoonte','Gooi één oud papiertje weg, symbolisch','Schrijf een nieuwe eerste zin','Vergeef jezelf één oude fout']],
    ['Luisteren','Echt luisteren is soms het mooiste cadeau dat je kunt geven.','Open Oor, Warm Hart',['Luister twee minuten zonder te onderbreken','Vraag iemand hoe het écht gaat','Luister naar één liedje met volle aandacht','Herhaal in je hoofd wat iemand zei']],
    ['Geduld','Groei gaat langzaam, maar langzaam is ook vooruit.','Langzaam Vooruit',['Wacht één minuut bewust en rustig','Geef een plant water en kijk ernaar','Doe één taak trager en met aandacht','Zeg: langzaam is ook vooruit']],
    ['Licht','Zelfs een klein lichtje verandert een donkere kamer.','Kamer Vol Licht',['Steek een kaars of lampje aan','Open de gordijnen voor daglicht','Zet één lichtpuntje in je kamer','Zoek één mooi lichtmoment buiten']],
    ['Zelfzorg','Zorg vandaag voor jezelf zoals je voor een goede vriend zou zorgen.','Vriend Voor Jezelf',['Drink een glas water, rustig','Eet iets dat je energie geeft','Was je gezicht met fris water','Gun jezelf tien minuten zonder moeten']],
    ['Hoop','Hoop is een keuze die je elke ochtend opnieuw mag maken.','Hoop Kiezen',['Benoem één hoop voor deze week','Schrijf één wens op een briefje','Kijk naar de zonsopgang of de lucht','Zeg: vandaag kies ik hoop']],
    ['Samen','Samen dragen maakt elke last lichter.','Samen Lichter',['Vraag iemand om kleine hulp','Help iemand met iets kleins','Deel een taak in plaats van alleen te dragen','Stuur: samen lukt het beter']],
    ['Fouten','Een fout is geen einde. Het is informatie voor je volgende poging.','Fout Als Wegwijzer',['Benoem wat je van één fout leerde','Probeer het nog één keer, anders','Schrijf: fouten horen erbij','Lach even om een kleine misser']],
    ['Stilte','Vijf minuten stilte kan meer zeggen dan een uur piekeren.','Vijf Minuten Stil',['Zit vijf minuten in stilte','Zet alle geluiden even uit','Luister naar de stilte om je heen','Adem en laat gedachten voorbijgaan']],
    ['Vertrouwen','Vertrouw erop dat kleine stappen je ergens brengen.','Kleine Stappen, Ver Weg',['Vertrouw op je volgende kleine stap','Kijk terug op hoe ver je al kwam','Doe één stap zonder het eind te zien','Zeg: ik vertrouw het proces']],
    ['Vriendelijkheid','Vriendelijkheid kost niets en blijft het langst hangen.','Blijft Hangen',['Doe één onverwacht vriendelijk gebaar','Houd de deur open voor iemand','Geef een compliment aan een onbekende','Laat een vriendelijk briefje achter']],
    ['Focus','Kies één ding voor vandaag en doe dat met aandacht.','Eén Ding Met Aandacht',['Kies één ding en werk er 15 minuten aan','Leg afleidingen buiten bereik','Schrijf je ene doel bovenaan een blad','Werk één taak helemaal af']],
    ['Herstel','Herstellen is ook werken, alleen aan de binnenkant.','Werk Aan De Binnenkant',['Gun jezelf hersteltijd zonder schuld','Ga vroeg naar bed vanavond','Doe één zachte beweging of rek','Zeg: herstellen mag traag gaan']],
    ['Trots','Wees trots op hoe ver je al gekomen bent, ook als niemand keek.','Trots, Ook Ongezien',['Noem één iets waar je trots op bent','Kijk naar een oude foto en zie je groei','Schrijf je prestatie van deze week op','Klop jezelf symbolisch op de schouder']],
    ['Nieuwsgierig','Stel vandaag één vraag waar je het antwoord nog niet op weet.','Eén Goede Vraag',['Stel één nieuwe vraag','Zoek op hoe iets werkt','Probeer een nieuwe route of smaak','Vraag iemand naar zijn verhaal']],
    ['Grenzen','Nee zeggen tegen iets is ja zeggen tegen jezelf.','Ja Tegen Jezelf',['Zeg één keer vriendelijk nee','Bewaar één uur voor jezelf','Zet meldingen even uit','Kies wat vandaag echt belangrijk is']],
    ['Warmte','Een warme groet kan een koude dag zachter maken.','Warme Groet',['Groet iemand warm en oprecht','Maak iets warms om te drinken','Stuur een warme wens naar iemand','Geef jezelf een warm moment']],
    ['Doorzetten','Stoppen mag even. Opgeven hoeft niet.','Even Stoppen Mag',['Pauzeer even en ga dan verder','Doe nog vijf minuten, meer niet','Herinner jezelf waarom je begon','Rust uit zonder op te geven']],
    ['Eenvoud','Maak het vandaag eenvoudiger dan gisteren.','Eenvoudiger Dan Gisteren',['Maak één ding eenvoudiger','Schrap één onnodige taak','Kies de makkelijkste goede optie','Ruim je bureau of tafel leeg']],
    ['Betekenis','Betekenis zit vaak in de kleinste momenten van de dag.','Klein Moment, Groot',['Sta stil bij één klein mooi moment','Schrijf één betekenisvolle zin op','Deel een herinnering met iemand','Kijk naar iets kleins met aandacht']],
    ['Dromen Denken Doen','Droom het. Denk het uit. Doe vandaag de eerste stap.','De Hele Route',['Droom één minuut, denk één minuut, doe één stap','Schrijf je droom en de eerste stap op','Vertel iemand je plan in één zin','Doe vandaag de allereerste stap']]
  ];

  var STORAGE_KEY = 'glimlachroute-v1';
  var GAME_URL = 'https://beansi33.github.io/BoonesBot/game.html';

  function routeDateFor(now) {
    // Route wisselt om 03:33 Europe/Brussels.
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now || new Date());
    var p = {};
    parts.forEach(function (x) { p[x.type] = x.value; });
    var d = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
    if (+p.hour < 3 || (+p.hour === 3 && +p.minute < 33)) d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }
  function themeIndexFor(routeDate) {
    // Eén bron van waarheid met scripts/rotation_generate.mjs:
    // 2026-12-30 = thema 0 (Hoopvolle start), daarna elke dag +1, cyclus van 31.
    var epoch = Date.parse('2026-12-30T00:00:00Z');
    var days = Math.floor((Date.parse(routeDate + 'T00:00:00Z') - epoch) / 86400000);
    return ((days % 31) + 31) % 31;
  }
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function buildRoute(routeDate, practiceSeed) {
    var idx = themeIndexFor(routeDate);
    var rng = mulberry32(hashSeed('glimlachroute-' + (practiceSeed || routeDate)));
    function items() {
      var arr = [];
      for (var i = 0; i < 15; i++) arr.push({ x: 0.08 + rng() * 0.84, delay: i * 2.4 + rng() * 0.7, drift: (rng() - 0.5) * 0.05, size: 0.9 + rng() * 0.35 });
      return arr;
    }
    var steps = THEMES[idx][3].slice();
    for (var i = steps.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = steps[i]; steps[i] = steps[j]; steps[j] = t; }
    return { date: routeDate, themeIndex: idx, theme: THEMES[idx][0], message: THEMES[idx][1], badge: THEMES[idx][2], lights: items(), clouds: items(), cards: steps.slice(0, 3) };
  }
  function scoreOf(r) { return r.lightsCaught * 10 + r.cloudsAvoided * 10 + (r.step ? 33 : 0); }

  var api = { THEMES: THEMES, routeDateFor: routeDateFor, themeIndexFor: themeIndexFor, buildRoute: buildRoute, scoreOf: scoreOf };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  window.Glimlachroute = api;

  document.addEventListener('DOMContentLoaded', function () { init(); });

  function $(id) { return document.getElementById(id); }
  function loadState() {
    try {
      var s = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      s.badges = s.badges || {}; s.routes = s.routes || []; s.settings = s.settings || {};
      return s;
    } catch (e) { return { badges: {}, routes: [], settings: {} }; }
  }
  function saveState(s) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) {} }

  function init() {
    var canvas = $('game-canvas'); if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var state = loadState();
    var reducedDefault = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof state.settings.reduced !== 'boolean') state.settings.reduced = !!reducedDefault;
    if (typeof state.settings.sound !== 'boolean') state.settings.sound = false;
    if (typeof state.settings.arrows !== 'boolean') state.settings.arrows = true;

    var route = buildRoute(routeDateFor(new Date()));
    var practice = false;
    var screen = 'start';
    var round = 0, items = [], resolved = 0, caught = 0, avoided = 0, chosenStep = '';
    var playerX = 0.5, targetX = 0.5, keys = {}, raf = null, lastTs = 0, elapsed = 0, paused = false, greyUntil = 0, slowUntil = 0;
    var audioCtx = null;

    function announce(msg) { $('game-live').textContent = msg; }
    function beep(freq) {
      if (!state.settings.sound) return;
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.frequency.value = freq; o.type = 'sine';
        g.gain.setValueAtTime(0.06, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
        o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.26);
      } catch (e) {}
    }
    function show(id) {
      ['screen-start','screen-play','screen-cards','screen-result'].forEach(function (s) { $(s).hidden = s !== id; });
      screen = id;
    }
    function fmtDate(iso) {
      return new Intl.DateTimeFormat('nl-BE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z'));
    }
    function weekCount() {
      var today = routeDateFor(new Date());
      var cutoff = new Date(Date.parse(today + 'T00:00:00Z') - 6 * 86400000).toISOString().slice(0, 10);
      return state.routes.filter(function (d) { return d >= cutoff && d <= today; }).length;
    }
    function renderMeta() {
      $('route-date').textContent = fmtDate(route.date);
      $('route-theme').textContent = route.theme;
      $('route-message').textContent = '“' + route.message + '”';
      $('badge-count').textContent = Object.keys(state.badges).length + ' van 31 badges';
      $('week-count').textContent = 'Deze week op ' + weekCount() + (weekCount() === 1 ? ' dag' : ' dagen') + ' gespeeld';
      var done = state.lastResult && state.lastResult.date === route.date;
      $('start-title').textContent = done ? 'Je route van vandaag is voltooid' : 'Speel de route van vandaag';
      $('start-btn').textContent = done ? 'Oefenen (telt niet mee)' : 'Start de route';
      if (done) {
        $('start-note').textContent = 'Score van vandaag: ' + state.lastResult.score + '/333 · Badge: ' + route.badge + '. Morgen vanaf 03:33 staat een nieuwe route klaar. Oefenen kan altijd, zonder extra beloning.';
      }
      renderBadges();
    }
    function renderBadges() {
      var grid = $('badge-grid'); grid.innerHTML = '';
      THEMES.forEach(function (t, i) {
        var b = state.badges[i];
        var cell = document.createElement('div');
        cell.className = 'badge-cell' + (b ? '' : ' locked');
        cell.innerHTML = '<span class="badge-icon" aria-hidden="true">' + (b ? '☀️' : '○') + '</span><strong></strong><small></small>';
        cell.querySelector('strong').textContent = t[2];
        cell.querySelector('small').textContent = b ? (t[0] + ' · ' + b.date + (b.count > 1 ? ' · ' + b.count + '×' : '')) : t[0] + ' · komt nog';
        grid.appendChild(cell);
      });
    }
    function syncSettings() {
      $('set-reduced').checked = state.settings.reduced;
      $('set-sound').checked = state.settings.sound;
      $('set-arrows').checked = state.settings.arrows;
      $('game-controls').hidden = !state.settings.arrows;
    }

    function startGame(isPractice) {
      practice = !!isPractice;
      if (practice) route = buildRoute(routeDateFor(new Date()), 'oefen-' + Date.now());
      else route = buildRoute(routeDateFor(new Date()));
      caught = 0; avoided = 0; chosenStep = '';
      startRound(1);
    }
    function startRound(r) {
      round = r; resolved = 0; elapsed = 0; paused = false; playerX = 0.5; targetX = 0.5;
      var src = r === 1 ? route.lights : route.clouds;
      items = src.map(function (it) { return { x: it.x, delay: it.delay, drift: it.drift, size: it.size, y: -0.08, done: false, hit: false }; });
      $('round-title').textContent = r === 1 ? 'Ronde 1 · Dromen — vang het licht' : 'Ronde 2 · Denken — laat de wolken voorbijgaan';
      $('round-help').textContent = r === 1
        ? 'Beweeg de zon met je vinger, muis, pijltjestoetsen of de knoppen. Vang zoveel lichtjes als je kan — missen is oké.'
        : 'Beweeg de zon zodat de grijze wolken je niet raken. Raakt een wolk je even? Adem, en ga verder. Geen straf.';
      show('screen-play');
      updateHud();
      announce($('round-title').textContent);
      lastTs = 0;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
      canvas.focus({ preventScroll: true });
    }
    function updateHud() {
      var label = round === 1 ? 'Lichtjes: ' + caught + ' · gespeeld: ' + resolved + '/15' : 'Wolken voorbij: ' + avoided + ' · gespeeld: ' + resolved + '/15';
      $('game-progress').textContent = label;
      $('pause-btn').textContent = paused ? 'Verder' : 'Pauze';
      $('pause-btn').setAttribute('aria-pressed', String(paused));
    }
    function frame(ts) {
      if (screen !== 'screen-play') return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      if (!paused) step(dt);
      draw();
      if (resolved < 15) raf = requestAnimationFrame(frame);
      else roundDone();
    }
    function step(dt) {
      elapsed += dt;
      var speed = state.settings.reduced ? 0.16 : 0.24; // schermhoogtes per seconde
      var move = (keys.left ? -1 : 0) + (keys.right ? 1 : 0);
      var slow = performance.now() < slowUntil ? 0.45 : 1;
      if (move) targetX = Math.max(0.06, Math.min(0.94, targetX + move * dt * 0.85 * slow));
      playerX += (targetX - playerX) * Math.min(1, dt * 10 * slow);
      items.forEach(function (it) {
        if (it.done || elapsed < it.delay) return;
        it.y += speed * dt;
        it.x = Math.max(0.05, Math.min(0.95, it.x + it.drift * dt));
        var playerY = 0.86;
        var touching = Math.abs(it.y - playerY) < 0.055 && Math.abs(it.x - playerX) < 0.085 * it.size;
        if (round === 1 && touching) { it.done = true; resolved++; caught++; beep(660 + caught * 18); updateHud(); }
        else if (round === 2 && touching && !it.hit) {
          it.hit = true; it.done = true; resolved++;
          greyUntil = performance.now() + 1000; slowUntil = performance.now() + 1000;
          announce('Een wolk raakte je even. Adem in… en verder.');
          updateHud();
        } else if (it.y > 1.04) {
          it.done = true; resolved++;
          if (round === 2 && !it.hit) { avoided++; beep(520); }
          updateHud();
        }
      });
    }
    function draw() {
      var W = canvas.width, H = canvas.height;
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#10243e'); grad.addColorStop(0.55, '#1d4a5f'); grad.addColorStop(1, '#2e7d5b');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      // sterren (vast patroon, geen flitsen)
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (var i = 0; i < 42; i++) {
        var sx = ((i * 173) % W), sy = ((i * 97) % (H * 0.55));
        ctx.beginPath(); ctx.arc(sx, sy, i % 5 === 0 ? 2.4 : 1.4, 0, 7); ctx.fill();
      }
      // horizon
      ctx.fillStyle = 'rgba(255,213,79,0.20)';
      ctx.beginPath(); ctx.ellipse(W / 2, H * 1.02, W * 0.75, H * 0.16, 0, 0, 7); ctx.fill();
      items.forEach(function (it) {
        if (it.done || elapsed < it.delay) return;
        var x = it.x * W, y = it.y * H, s = it.size;
        if (round === 1) drawLight(x, y, 26 * s);
        else drawCloud(x, y, 44 * s);
      });
      drawSun(playerX * W, H * 0.86, 46);
      if (performance.now() < greyUntil) { ctx.fillStyle = 'rgba(120,130,140,0.28)'; ctx.fillRect(0, 0, W, H); }
      if (paused) {
        ctx.fillStyle = 'rgba(8,20,32,0.55)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fff'; ctx.font = '700 44px system-ui, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Pauze', W / 2, H / 2);
        ctx.font = '400 26px system-ui, sans-serif';
        ctx.fillText('Neem je tijd. Tik op Verder als je klaar bent.', W / 2, H / 2 + 44);
      }
    }
    function drawLight(x, y, r) {
      ctx.save();
      ctx.shadowColor = 'rgba(255,213,79,0.9)'; ctx.shadowBlur = 24;
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var ang = -Math.PI / 2 + i * Math.PI / 5;
        var rad = i % 2 === 0 ? r : r * 0.48;
        var px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#7a5200';
      ctx.beginPath(); ctx.arc(x - r * 0.22, y - r * 0.08, r * 0.09, 0, 7); ctx.arc(x + r * 0.22, y - r * 0.08, r * 0.09, 0, 7); ctx.fill();
      ctx.strokeStyle = '#7a5200'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y + r * 0.08, r * 0.34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.restore();
    }
    function drawCloud(x, y, r) {
      ctx.save(); ctx.fillStyle = '#aeb9c2';
      [[0, 0, 1], [-0.62, 0.14, 0.72], [0.62, 0.14, 0.78], [0, 0.28, 0.9]].forEach(function (c) {
        ctx.beginPath(); ctx.arc(x + c[0] * r, y + c[1] * r, c[2] * r * 0.62, 0, 7); ctx.fill();
      });
      ctx.fillStyle = '#5d6f7a';
      ctx.beginPath(); ctx.arc(x - r * 0.22, y, r * 0.07, 0, 7); ctx.arc(x + r * 0.22, y, r * 0.07, 0, 7); ctx.fill();
      ctx.strokeStyle = '#5d6f7a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y + r * 0.34, r * 0.26, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
      ctx.restore();
    }
    function drawSun(x, y, r) {
      ctx.save();
      ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * r * 1.18, y + Math.sin(a) * r * 1.18);
        ctx.lineTo(x + Math.cos(a) * r * 1.48, y + Math.sin(a) * r * 1.48);
        ctx.stroke();
      }
      ctx.shadowColor = 'rgba(255,213,79,0.85)'; ctx.shadowBlur = 30;
      ctx.fillStyle = '#ffdf6b'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#7a5200';
      ctx.beginPath(); ctx.arc(x - r * 0.32, y - r * 0.14, r * 0.11, 0, 7); ctx.arc(x + r * 0.32, y - r * 0.14, r * 0.11, 0, 7); ctx.fill();
      ctx.strokeStyle = '#7a5200'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.48, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
      ctx.restore();
    }
    function roundDone() {
      draw();
      if (round === 1) {
        announce('Je verzamelde ' + caught + ' van de 15 lichtjes. Elk lichtje telt.');
        setTimeout(function () { startRound(2); }, state.settings.reduced ? 400 : 1100);
      } else {
        announce('Je liet ' + avoided + ' wolken voorbijgaan. Kies nu je kleine stap.');
        setTimeout(showCards, state.settings.reduced ? 400 : 1100);
      }
    }
    function showCards() {
      var wrap = $('step-cards'); wrap.innerHTML = '';
      route.cards.forEach(function (stepText, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'step-card';
        b.innerHTML = '<small>Kleine stap ' + (i + 1) + ' van 3</small>';
        b.appendChild(document.createTextNode(stepText));
        b.addEventListener('click', function () { chosenStep = stepText; finish(); });
        wrap.appendChild(b);
      });
      show('screen-cards');
      var first = wrap.querySelector('button'); if (first) first.focus({ preventScroll: true });
    }
    function resultObj() {
      return { date: route.date, theme: route.theme, message: route.message, badge: route.badge, lightsCaught: caught, cloudsAvoided: avoided, step: chosenStep, score: scoreOf({ lightsCaught: caught, cloudsAvoided: avoided, step: chosenStep }) };
    }
    function finish() {
      var r = resultObj();
      if (!practice) {
        var b = state.badges[route.themeIndex] || { date: route.date, count: 0 };
        if (state.lastResult && state.lastResult.date === route.date) { /* zelfde dag opnieuw: niet dubbel tellen */ }
        else { b.count += 1; b.date = route.date; state.badges[route.themeIndex] = b; if (state.routes.indexOf(route.date) < 0) state.routes.push(route.date); }
        state.lastResult = r; saveState(state);
      }
      $('result-theme').textContent = 'Vandaag: ' + r.theme;
      $('result-message').textContent = '“' + r.message + '”';
      $('result-step').textContent = 'Jouw kleine stap: ' + r.step;
      $('result-badge').textContent = '☀️ Badge: ' + r.badge + (practice ? ' (oefenroute)' : '');
      $('result-score').textContent = r.score + ' / 333';
      $('result-detail').textContent = r.lightsCaught + ' lichtjes gevangen · ' + r.cloudsAvoided + ' wolken voorbij · kleine stap gekozen. De badge is voor het voltooien, niet voor perfectie.';
      var share = shareText(r);
      $('share-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(share);
      show('screen-result');
      renderMeta();
      announce('Route voltooid. Score ' + r.score + ' van 333. Badge ' + r.badge + '.');
      beep(784);
      $('result-title').focus({ preventScroll: true });
    }
    function shareText(r) {
      return '03:33 — De Glimlachroute ☀️\nVandaag: ' + r.theme + ' — ' + r.score + '/333\n☀️ ' + r.lightsCaught + ' lichtjes · ☁️ ' + r.cloudsAvoided + ' wolken voorbij · 🌱 stap gekozen\n“' + r.message + '”\nSpeel gratis mee: ' + GAME_URL + '\n#DagelijkseHoop #DeGlimlachfabriek #Project0333';
    }
    function resultCardBlob(cb) {
      var c = document.createElement('canvas'); c.width = 1080; c.height = 1080;
      var g = c.getContext('2d'); var r = resultObj();
      var grad = g.createLinearGradient(0, 0, 0, 1080);
      grad.addColorStop(0, '#10243e'); grad.addColorStop(0.6, '#1d4a5f'); grad.addColorStop(1, '#2e7d5b');
      g.fillStyle = grad; g.fillRect(0, 0, 1080, 1080);
      g.textAlign = 'center'; g.fillStyle = '#ffd54f';
      g.font = '800 54px system-ui, sans-serif'; g.fillText('03:33', 540, 150);
      g.fillStyle = '#fff'; g.font = '900 76px system-ui, sans-serif';
      g.fillText('De Glimlachroute', 540, 245);
      g.font = '700 44px system-ui, sans-serif'; g.fillText('Vandaag: ' + r.theme, 540, 345);
      g.font = '900 150px system-ui, sans-serif'; g.fillStyle = '#ffd54f';
      g.fillText(r.score + '/333', 540, 540);
      g.fillStyle = '#fff'; g.font = '500 40px system-ui, sans-serif';
      g.fillText(r.lightsCaught + ' lichtjes · ' + r.cloudsAvoided + ' wolken voorbij', 540, 635);
      g.font = 'italic 500 38px system-ui, sans-serif';
      wrapText(g, '“' + r.message + '”', 540, 730, 880, 52);
      g.font = '700 36px system-ui, sans-serif'; g.fillStyle = '#ffd54f';
      g.fillText('Badge: ' + r.badge, 540, 925);
      g.fillStyle = '#fff'; g.font = '500 32px system-ui, sans-serif';
      g.fillText('beansi33.github.io/BoonesBot/game.html', 540, 995);
      c.toBlob(cb, 'image/png');
    }
    function wrapText(g, text, x, y, maxWidth, lineHeight) {
      var words = text.split(' '), line = '', lines = [];
      words.forEach(function (w) {
        var test = line ? line + ' ' + w : w;
        if (g.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
      });
      if (line) lines.push(line);
      lines.slice(0, 3).forEach(function (l, i) { g.fillText(l, x, y + i * lineHeight); });
    }

    // Bediening
    function pointerToX(e) {
      var rect = canvas.getBoundingClientRect();
      return Math.max(0.06, Math.min(0.94, (e.clientX - rect.left) / rect.width));
    }
    canvas.addEventListener('pointerdown', function (e) { targetX = pointerToX(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) { if (e.buttons) targetX = pointerToX(e); });
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { keys.left = true; e.preventDefault(); }
      if (e.key === 'ArrowRight') { keys.right = true; e.preventDefault(); }
      if (e.key === ' ' || e.key === 'Escape') { togglePause(); e.preventDefault(); }
    });
    canvas.addEventListener('keyup', function (e) {
      if (e.key === 'ArrowLeft') keys.left = false;
      if (e.key === 'ArrowRight') keys.right = false;
    });
    function hold(id, key) {
      var el = $(id);
      ['pointerdown'].forEach(function (ev) { el.addEventListener(ev, function (e) { keys[key] = true; e.preventDefault(); }); });
      ['pointerup','pointerleave','pointercancel'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
      el.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') keys[key] = true; });
      el.addEventListener('keyup', function () { keys[key] = false; });
    }
    hold('btn-left', 'left'); hold('btn-right', 'right');
    function togglePause() { if (screen === 'screen-play') { paused = !paused; updateHud(); draw(); } }
    $('pause-btn').addEventListener('click', togglePause);
    document.addEventListener('visibilitychange', function () { if (document.hidden && screen === 'screen-play' && !paused) togglePause(); });

    $('start-btn').addEventListener('click', function () {
      var done = state.lastResult && state.lastResult.date === routeDateFor(new Date());
      startGame(!!done);
    });
    $('practice-btn').addEventListener('click', function () { startGame(true); });
    $('again-btn').addEventListener('click', function () { startGame(true); });
    $('home-btn').addEventListener('click', function () { route = buildRoute(routeDateFor(new Date())); renderMeta(); show('screen-start'); });

    $('share-copy').addEventListener('click', function () {
      var txt = shareText(resultObj());
      function done() { $('share-copy').textContent = 'Gekopieerd ✓'; setTimeout(function () { $('share-copy').textContent = 'Kopieer deeltekst'; }, 2500); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); });
      else { fallbackCopy(txt); done(); }
    });
    function fallbackCopy(txt) {
      var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
    }
    $('share-native').addEventListener('click', function () {
      var txt = shareText(resultObj());
      if (navigator.share) navigator.share({ title: '03:33 — De Glimlachroute', text: txt, url: GAME_URL }).catch(function () {});
      else $('share-copy').click();
    });
    $('share-card').addEventListener('click', function () {
      resultCardBlob(function (blob) {
        if (!blob) return;
        var file = new File([blob], 'glimlachroute-resultaat.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: '03:33 — De Glimlachroute', text: shareText(resultObj()) }).catch(function () {});
        } else {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob); a.download = 'glimlachroute-resultaat.png'; a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        }
      });
    });

    ['reduced','sound','arrows'].forEach(function (k) {
      $('set-' + k).addEventListener('change', function (e) { state.settings[k] = e.target.checked; saveState(state); syncSettings(); });
    });
    $('wipe-btn').addEventListener('click', function () {
      if (!window.confirm('Al je lokale badges, scores en instellingen van De Glimlachroute wissen? Dit kan niet ongedaan worden gemaakt.')) return;
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      state = loadState(); state.settings = { reduced: !!reducedDefault, sound: false, arrows: true };
      route = buildRoute(routeDateFor(new Date()));
      syncSettings(); renderMeta(); show('screen-start');
      announce('Lokale gamegegevens gewist.');
    });

    syncSettings(); renderMeta(); show('screen-start');
    draw();
    // Testhaak voor geautomatiseerde controle (geen invloed op spelers).
    window.__glimlachrouteTest = {
      route: function () { return route; },
      state: function () { return { screen: screen, round: round, resolved: resolved, caught: caught, avoided: avoided, paused: paused }; },
      start: function () { startGame(false); },
      fastForward: function (seconds) { var t = 0; while (t < seconds && resolved < 15) { step(0.05); t += 0.05; } draw(); if (resolved >= 15) roundDone(); },
      chooseFirstCard: function () { var b = document.querySelector('.step-card'); if (b) b.click(); }
    };
  }
})();
