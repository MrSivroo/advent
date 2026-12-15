'use strict';

// Linkovi na stranice s dodatnim informacijama o događajima.
const sources = {
  zenica: 'https://www.zenicablog.com/servisne-informacije/dogadjaji/?od=2026-12-01',
  gradZenica: 'https://zenica.ba/',
  studengrad: 'https://tasteandrate.ba/dogadjaji/studengrad-zenica-2026/',
  travnik:
    'https://travnik.ba/advent-u-travniku-2026-objavljen-bogat-program-manifestacija-koncerata-i-blagdanskih-druzenja/',
  vlasic:
    'https://travnik.ba/u-petak-otvaranje-zimske-turisticke-sezone-na-podrucju-srednjobosanskog-kantona/',
  vitez: 'https://tasteandrate.ba/dogadjaji/bozic-u-vitezu-2026/',
  sarajevo: 'https://www.entrio.ba/dogadaji/sarajevo',
  togo: 'https://togo.ba/ba/blog/eventi-u-sarajevu-decembar',
  mostar: 'https://adventumostaru.ba/',
  zagreb: 'https://www.adventzagreb.hr/hr/'
};

// Podaci koji se prikazuju u kalendaru, listi i prozoru s detaljima.
// start i end predstavljaju dane u decembru 2026.
const events = [
  {
    id: 1,
    start: 10,
    title: 'Sve mi diraj, očevinu ne 2',
    city: 'Zenica',
    category: 'Kultura',
    venue: 'BNP Zenica',
    time: '20:00',
    description: 'Pozorišna predstava u decembarskom programu BNP-a.',
    url: sources.zenica
  },
  {
    id: 2,
    start: 11,
    title: 'Otvaranje zimske turističke sezone',
    city: 'Vlašić',
    category: 'Festival',
    venue: 'Hotel Sunce',
    time: '15:00',
    description: 'Početak zimske turističke sezone Srednjobosanskog kantona.',
    url: sources.vlasic
  },
  {
    id: 3,
    start: 16,
    title: 'Silent Echoes – Tihi odjeci',
    city: 'Zenica',
    category: 'Kultura',
    venue: 'BNP Zenica',
    time: '19:00',
    description: 'Samostalna izložba Alena Ahmića.',
    url: sources.zenica
  },
  {
    id: 4,
    start: 16,
    end: 17,
    title: 'Advent na gradskom trgu',
    city: 'Travnik',
    category: 'Festival',
    venue: 'Središnji gradski trg',
    time: '',
    description: 'Dva dana prazničnog, muzičkog i kulturnog programa.',
    url: sources.travnik
  },
  {
    id: 5,
    start: 17,
    title: 'Demo Stage Festival',
    city: 'Sarajevo',
    category: 'Muzika',
    venue: 'Cinemas Sloga',
    time: '20:00',
    description: 'Festivalska večer u Sarajevu.',
    url: sources.sarajevo
  },
  {
    id: 6,
    start: 18,
    title: 'Božić u Travniku',
    city: 'Travnik',
    category: 'Kultura',
    venue: 'Centar za kulturu',
    time: '',
    description: 'Tradicionalni blagdanski program.',
    url: sources.travnik
  },
  {
    id: 7,
    start: 18,
    end: 31,
    title: 'Studengrad',
    city: 'Zenica',
    category: 'Festival',
    venue: 'Zenica',
    time: '',
    description:
      'Zimske kućice i klizalište; manifestacija traje do 17. januara 2027.',
    url: sources.studengrad
  },
  {
    id: 8,
    start: 19,
    title: 'Horski potpurri',
    city: 'Zenica',
    category: 'Muzika',
    venue: 'BNP Zenica',
    time: '20:00',
    description: 'Horski koncert u Bosanskom narodnom pozorištu.',
    url: sources.zenica
  },
  {
    id: 9,
    start: 19,
    end: 20,
    title: 'Božić u Vitezu',
    city: 'Vitez',
    category: 'Festival',
    venue: 'Gradski trg',
    time: '16:30',
    description: 'Praznični sajam i program na gradskom trgu.',
    url: sources.vitez
  },
  {
    id: 10,
    start: 19,
    end: 20,
    title: 'Divanhana – Naših 15 godina',
    city: 'Sarajevo',
    category: 'Muzika',
    venue: 'Bosanski kulturni centar',
    time: '20:00',
    description:
      'Dva najavljena koncerta povodom jubileja grupe. Provjeri dostupnost ulaznica.',
    url: sources.sarajevo
  },
  {
    id: 11,
    start: 20,
    title: 'Vitez Open 2026',
    city: 'Vitez',
    category: 'Sport',
    venue: 'Vitez',
    time: '',
    description: 'Judo turnir u okviru decembarskog programa.',
    url: sources.vitez
  },
  {
    id: 12,
    start: 20,
    title: 'Sreća je vila skrivalica',
    city: 'Sarajevo',
    category: 'Kultura',
    venue: 'UNITIC – amfiteatar',
    time: '11:00',
    description: 'Novogodišnja predstava za djecu.',
    url: sources.sarajevo
  },
  {
    id: 13,
    start: 23,
    title: 'Konvoj',
    city: 'Sarajevo',
    category: 'Muzika',
    venue: 'Cinemas Sloga',
    time: '',
    description: 'Koncert grupe Konvoj.',
    url: sources.togo
  },
  {
    id: 14,
    start: 25,
    title: 'Enis Bešlagić – Da sam ja neko',
    city: 'Zenica',
    category: 'Kultura',
    venue: 'BNP Zenica',
    time: '20:00',
    description: 'Gostovanje Enisa Bešlagića u Zenici.',
    url: sources.zenica
  },
  {
    id: 15,
    start: 28,
    title: 'Peđa Jovanović',
    city: 'Vitez',
    category: 'Muzika',
    venue: 'Gradska sportska dvorana',
    time: '',
    description: 'Koncert u okviru zimskog programa u Vitezu.',
    url: sources.vitez
  },
  {
    id: 16,
    start: 28,
    title: 'Amira Medunjanin',
    city: 'Sarajevo',
    category: 'Muzika',
    venue: 'Vijećnica',
    time: '',
    description: 'Decembarski koncert u Vijećnici.',
    url: sources.togo
  },
  {
    id: 17,
    start: 31,
    title: 'Doček Nove godine',
    city: 'Zenica',
    category: 'Festival',
    venue: 'Gradski trg',
    time: '',
    description:
      'Javni doček 2027. godine. Detalji u najavama Grada Zenica.',
    url: sources.gradZenica
  },
  {
    id: 18,
    start: 31,
    title: 'Novogodišnji doček – Grupa Retro',
    city: 'Vitez',
    category: 'Muzika',
    venue: 'Gradski trg',
    time: '',
    description: 'Doček Nove godine na gradskom trgu.',
    url: sources.vitez
  },
  {
    id: 19,
    start: 31,
    title: 'Gradski doček Nove godine',
    city: 'Sarajevo',
    category: 'Festival',
    venue: 'Sarajevo',
    time: '',
    description:
      'Javni novogodišnji program. Provjeri konačnu najavu organizatora.',
    url: sources.togo
  },
  {
    id: 20,
    start: 1,
    end: 31,
    title: 'Advent u Mostaru',
    city: 'Mostar',
    category: 'Festival',
    venue: 'Park Zrinjevac',
    time: '',
    description:
      'Praznični program traje od kraja novembra do 8. januara 2027. Provjeri dnevni raspored.',
    url: sources.mostar
  },
  {
    id: 21,
    start: 1,
    end: 31,
    title: 'Advent Zagreb',
    city: 'Zagreb',
    category: 'Festival',
    venue: 'Razne lokacije',
    time: '',
    description:
      'Zimska manifestacija od 28. novembra do 7. januara 2027. Dnevni program na službenoj stranici.',
    url: sources.zagreb
  }
];

// Kratice i postavke koje koristi ostatak skripte.
const $ = id => document.getElementById(id);
const pad = number => String(number).padStart(2, '0');
const colors = ['#ffd77d', '#a9e4ff', '#ffc4b8', '#b8e7cf', '#e1c5ff'];
const categories = {
  Muzika: ['music', '♫'],
  Festival: ['festival', '✦'],
  Kultura: ['culture', '🎭'],
  Sport: ['sport', '⛸']
};

// Dobija današnji datum u vremenskoj zoni Sarajeva, nezavisno od uređaja.
function localDate(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Sarajevo',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    })
      .formatToParts(now)
      .map(part => [part.type, part.value])
  );

  return new Date(
    Date.UTC(+parts.year, +parts.month - 1, +parts.day)
  );
}

const start = Date.UTC(2026, 11, 1);
const end = Date.UTC(2026, 11, 31);
const dayMs = 86400000;
const dayDate = day => new Date(Date.UTC(2026, 11, day));

// Izračunava broj upaljenih lampica i datum koji je trenutno na redu.
function activeDay() {
  const today = localDate().getTime();

  if (today < start) return 0;
  if (today > end) return 31;

  return Math.floor((today - start) / dayMs) + 1;
}

function currentDay() {
  const today = localDate().getTime();
  return today >= start && today <= end ? activeDay() : 0;
}

let selected = currentDay() || (activeDay() === 31 ? 31 : 1);
let lastDate = localDate().getTime();
let favorites = new Set();

// Učitava sačuvane favorite i zanemaruje ID-eve kojih više nema.
try {
  const saved = JSON.parse(
    localStorage.getItem('december-favorites') || '[]'
  );

  if (Array.isArray(saved)) {
    favorites = new Set(
      saved.map(Number).filter(id => events.some(event => event.id === id))
    );
  }
} catch {}

// Vraća događaje koji počinju ili traju na odabrani dan.
function getDayEvents(day) {
  return events.filter(
    event => event.start <= day && (event.end || event.start) >= day
  );
}

// Pravi kratak datum za oznake na karticama i u prozoru s detaljima.
function dateLabel(event) {
  const range =
    event.end && event.end !== event.start
      ? `–${pad(event.end)}`
      : '';

  return `${pad(event.start)}${range}. DEC`;
}

// Crta lampice i ažurira broj i napredak.
function syncLights() {
  const lit = activeDay();
  const today = currentDay();

  $('litCount').textContent = `${lit} / 31`;
  $('progress').style.width = `${(lit / 31) * 100}%`;
  $('todayText').textContent = today
    ? `Danas: ${today}. decembar`
    : lit === 31
      ? 'Svih 31 lampica svijetli!'
      : 'Decembar uskoro počinje.';

  $('lightsGrid').innerHTML = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    const classes = [
      'light-day',
      day <= lit ? 'lit' : '',
      day === today ? 'today' : '',
      day === selected ? 'selected' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <button
        class="${classes}"
        style="--bulb:${colors[index % colors.length]}"
        data-day="${day}"
        aria-pressed="${day === selected}"
        aria-label="${day}. decembar, ${day <= lit ? 'upaljena' : 'ugašena'} lampica"
      >
        <span class="bulb" aria-hidden="true"></span>
        <small>${pad(day)}.12.</small>
      </button>
    `;
  }).join('');
}

// Crta kalendar za decembar i označava datume s događajima.
function renderCalendar() {
  const today = currentDay();
  const lit = activeDay();
  // 1. decembar 2026. je utorak, zato kalendar počinje jednom praznom ćelijom.
  const offset = (dayDate(1).getUTCDay() + 6) % 7;
  const emptyCells = '<span></span>'.repeat(offset);
  const dateCells = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    const eventCount = getDayEvents(day).length;
    const classes = [
      'date-cell',
      day <= lit ? 'past' : '',
      day === today ? 'today' : '',
      day === selected ? 'selected' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <button
        data-day="${day}"
        class="${classes}"
        aria-pressed="${day === selected}"
        aria-label="${day}. decembar, ${eventCount} događaja"
      >
        <span>${day}</span>
        <span class="dot">${eventCount ? '●' : ''}</span>
      </button>
    `;
  }).join('');

  $('calendarGrid').innerHTML = emptyCells + dateCells;
}

// Prikazuje događaje za odabrani dan.
function renderDay() {
  $('selectedTitle').textContent = `${selected}. decembar`;
  const dayEvents = getDayEvents(selected);

  $('dayEvents').innerHTML = dayEvents.length
    ? dayEvents
        .map(
          event => `
            <div class="day-item">
              <button data-detail="${event.id}">
                <b>${event.title}</b>
                <small>${event.city} · ${event.venue}${event.time ? ` · ${event.time}` : ''}</small>
              </button>
            </div>
          `
        )
        .join('')
    : '<p class="muted">Za ovaj dan trenutno nema unesenih najava. Možda je idealan za zimsku šetnju!</p>';
}

// Mijenja odabrani datum i osvježava prikaze koji zavise od njega.
function selectDay(day, scroll = false) {
  selected = day;
  syncLights();
  renderCalendar();
  renderDay();

  if ($('when').value === 'day') {
    renderEvents();
  }

  if (scroll) {
    $('calendar').scrollIntoView({ behavior: 'smooth' });
  }
}

// Vraća početak i kraj vikenda za trenutnu sedmicu.
function weekendRange() {
  const now = localDate();
  const weekday = now.getUTCDay();
  const daysUntilSaturday =
    weekday === 0 ? -1 : 6 - weekday;
  const saturday = new Date(now.getTime() + daysUntilSaturday * dayMs);

  return [saturday.getTime(), saturday.getTime() + dayMs];
}

// Normalizira tekst kako bi pretraga radila i bez dijakritičkih znakova.
function normalize(text) {
  return text
    .toLocaleLowerCase('bs')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

// Filtrira događaje i iscrtava njihove kartice.
function renderEvents() {
  const query = normalize($('search').value.trim());
  const city = $('city').value;
  const category = $('category').value;
  const when = $('when').value;
  const today = localDate().getTime();
  const [saturday, sunday] = weekendRange();

  const filtered = events
    .filter(event => {
      const searchableText = normalize(
        [
          event.title,
          event.city,
          event.venue,
          event.description
        ].join(' ')
      );

      if (
        (city && city !== event.city) ||
        (category && category !== event.category) ||
        (query && !searchableText.includes(query))
      ) {
        return false;
      }

      if (
        when === 'upcoming' &&
        dayDate(event.end || event.start).getTime() < today
      ) {
        return false;
      }

      if (
        when === 'weekend' &&
        (dayDate(event.start).getTime() > sunday ||
          dayDate(event.end || event.start).getTime() < saturday)
      ) {
        return false;
      }

      if (
        when === 'day' &&
        !(event.start <= selected && (event.end || event.start) >= selected)
      ) {
        return false;
      }

      if (when === 'favorites' && !favorites.has(event.id)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => a.start - b.start || a.id - b.id);

  $('resultCount').textContent = `${filtered.length} događaja`;
  $('favCount').textContent = favorites.size;

  $('eventGrid').innerHTML = filtered.length
    ? filtered
        .map(event => {
          const [className, icon] = categories[event.category];
          const saved = favorites.has(event.id);

          return `
            <article class="event-card">
              <div class="card-art ${className}">
                <span class="date-tag">${dateLabel(event)}</span>
                <span class="art-icon" aria-hidden="true">${icon}</span>
                <button
                  class="heart ${saved ? 'saved' : ''}"
                  data-fav="${event.id}"
                  aria-label="${saved ? 'Ukloni iz' : 'Dodaj u'} favorite: ${event.title}"
                  aria-pressed="${saved}"
                >${saved ? '♥' : '♡'}</button>
              </div>
              <div class="card-body">
                <span class="meta">${event.city} · ${event.category}</span>
                <h3>${event.title}</h3>
                <span class="meta">${event.venue}${event.time ? ` · ${event.time}` : ''}</span>
                <p>${event.description}</p>
                <button class="outline" data-detail="${event.id}">Detalji događaja ↗</button>
              </div>
            </article>
          `;
        })
        .join('')
    : '<p class="empty">Nema događaja za odabrane filtere. Pokušaj drugi datum, grad ili kategoriju.</p>';
}

// Dodaje ili uklanja događaj iz favorita i čuva izmjenu u pregledniku.
function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }

  try {
    localStorage.setItem(
      'december-favorites',
      JSON.stringify([...favorites])
    );
  } catch {}

  renderEvents();
}

// Otvara dijalog s detaljima i poveznicom na izvor događaja.
function showDetails(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;

  $('dialogContent').innerHTML = `
    <p class="eyebrow">${dateLabel(event)} · ${event.category}</p>
    <h2>${event.title}</h2>
    <p>${event.city} · ${event.venue}${event.time ? ` · ${event.time}` : ''}</p>
    <p class="muted">${event.description}</p>
    <p class="small muted">Termini i dostupnost mogu se promijeniti. Provjeri najavu prije polaska.</p>
    <a class="primary" href="${event.url}" target="_blank" rel="noopener noreferrer">
      Izvor i više informacija ↗
    </a>
  `;

  const dialog = $('details');

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

// Odbrojava do Nove godine i osvježava prikaz kad se promijeni dan.
function countdown() {
  const target = new Date('2027-01-01T00:00:00+01:00').getTime();
  const difference = Math.max(
    0,
    Math.floor((target - Date.now()) / 1000)
  );
  const units = [
    [Math.floor(difference / 86400), 'DANA'],
    [Math.floor((difference % 86400) / 3600), 'SATI'],
    [Math.floor((difference % 3600) / 60), 'MIN'],
    [difference % 60, 'SEK']
  ];

  $('countdown').innerHTML = units
    .map(
      ([value, label]) => `
        <div>
          <b>${pad(value)}</b>
          <small>${label}</small>
        </div>
      `
    )
    .join('');

  const today = localDate().getTime();
  if (today === lastDate) return;

  const oldToday =
    lastDate >= start && lastDate <= end
      ? Math.floor((lastDate - start) / dayMs) + 1
      : 0;

  lastDate = today;

  if (selected === oldToday && currentDay()) {
    selected = currentDay();
  }

  syncLights();
  renderCalendar();
  renderDay();
  renderEvents();
}

// Popunjava padajući meni gradovima i kategorijama iz podataka.
function populateSelect(id, values) {
  values.forEach(value => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    $(id).appendChild(option);
  });
}

populateSelect(
  'city',
  [...new Set(events.map(event => event.city))].sort((a, b) =>
    a.localeCompare(b, 'bs')
  )
);
populateSelect('category', Object.keys(categories));

// Povezuje kontrole stranice s funkcijama za odabir, filtriranje i prikaz.
$('lightsGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-day]');
  if (button) selectDay(+button.dataset.day, true);
});

$('calendarGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-day]');
  if (button) selectDay(+button.dataset.day);
});

$('todayBtn').addEventListener('click', () => {
  selectDay(currentDay() || (activeDay() === 31 ? 31 : 1));
});

$('showDay').addEventListener('click', () => {
  $('when').value = 'day';
  $('search').value = '';
  $('city').value = '';
  $('category').value = '';
  renderEvents();
  $('events').scrollIntoView({ behavior: 'smooth' });
});

$('favNav').addEventListener('click', () => {
  $('when').value = 'favorites';
  $('search').value = '';
  $('city').value = '';
  $('category').value = '';
  renderEvents();
  $('events').scrollIntoView({ behavior: 'smooth' });
});

['city', 'category', 'when'].forEach(id => {
  $(id).addEventListener('change', renderEvents);
});
$('search').addEventListener('input', renderEvents);

$('reset').addEventListener('click', () => {
  $('search').value = '';
  $('city').value = '';
  $('category').value = '';
  $('when').value = 'upcoming';
  renderEvents();
});

document.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-fav]');
  const detailsButton = event.target.closest('[data-detail]');

  if (favoriteButton) {
    toggleFavorite(+favoriteButton.dataset.fav);
  }

  if (detailsButton) {
    showDetails(+detailsButton.dataset.detail);
  }
});

$('closeDialog').addEventListener('click', () => $('details').close());
$('details').addEventListener('click', event => {
  if (event.target === $('details')) {
    $('details').close();
  }
});

// Mjesec se udaljava od kursora postepeno, prateći njegovu brzinu.
const moon = document.querySelector('.moon');
const winterWindow = document.querySelector('.hero-art');

if (moon && winterWindow) {
  let moonX = moon.offsetLeft;
  let moonY = moon.offsetTop;
  let previousPointer = null;
  moon.style.right = 'auto';

  winterWindow.addEventListener('mousemove', event => {
    const rect = winterWindow.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;

    if (previousPointer) {
      const pointerDX = pointerX - previousPointer.x;
      const pointerDY = pointerY - previousPointer.y;
      const pointerDistance = Math.hypot(pointerDX, pointerDY);
      const moonCenterX = moonX + moon.offsetWidth / 2;
      const moonCenterY = moonY + moon.offsetHeight / 2;
      const awayX = moonCenterX - pointerX;
      const awayY = moonCenterY - pointerY;
      const distanceToMoon = Math.hypot(awayX, awayY);

      if (pointerDistance && distanceToMoon < moon.offsetWidth * 1.6) {
        const directionX = distanceToMoon
          ? awayX / distanceToMoon
          : -pointerDX / pointerDistance;
        const directionY = distanceToMoon
          ? awayY / distanceToMoon
          : -pointerDY / pointerDistance;
        const maxX = Math.max(
          0,
          winterWindow.clientWidth - moon.offsetWidth
        );
        const maxY = Math.max(
          0,
          winterWindow.clientHeight - moon.offsetHeight
        );

        moonX = Math.max(
          0,
          Math.min(maxX, moonX + directionX * pointerDistance)
        );
        moonY = Math.max(
          0,
          Math.min(maxY, moonY + directionY * pointerDistance)
        );
        moon.style.left = `${moonX}px`;
        moon.style.top = `${moonY}px`;
      }
    }

    previousPointer = { x: pointerX, y: pointerY };
  });
}

// Dodaje animirane pahulje osim kada korisnik traži manje animacija.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let index = 0; index < 32; index++) {
    const flake = document.createElement('span');
    const size = 1 + Math.random() * 3;

    flake.className = 'flake';
    flake.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${10 + Math.random() * 17}s;
      animation-delay: -${Math.random() * 25}s;
    `;

    $('snow').appendChild(flake);
  }
}

// Početni prikaz i ažuriranje odbrojavanja svake sekunde.
syncLights();
renderCalendar();
renderDay();
renderEvents();
countdown();
setInterval(countdown, 1000);
