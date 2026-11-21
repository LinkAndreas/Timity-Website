// Dutch copy. Keys mirror en.js exactly (checked at build time). Uses “je”, as the app does.

export default {
  meta: {
    title: 'Timity — Countdowns en tijdcalculators voor iPhone, iPad, Mac en Apple Watch',
    alternateName: 'Timity: countdown en dagen sinds',
    description:
      'Tel af naar verjaardagen, reizen en deadlines, en zie hoelang de momenten achter je geleden zijn. Veertien calculators voor alledaagse vragen over tijd, de zon en maan overal, widgets, Mac en Apple Watch. Gratis, zonder account.',
    ogTitle: 'Timity — Elk moment geteld',
    ogDescription: 'Aftellen, optellen en calculators voor elke vraag over tijd – op iPhone, iPad, Mac en Apple Watch.',
    ogImageAlt: 'Het appsymbool van Timity – een countdownring op oranje – met de woorden: Timity, Elk moment geteld.',
  },

  common: {
    skip: 'Ga naar inhoud',
    backToTop: 'Timity, terug naar boven',
    sections: 'Onderdelen',
    download: 'Download',
    appStoreBadge: 'Download in de App Store',
    language: 'Taal',
    chooseLanguage: 'Kies taal',
    home: 'Home',
    themeToDark: 'Schakel over naar donkere weergave',
    themeToLight: 'Schakel over naar lichte weergave',
  },

  nav: {
    events: 'Countdowns',
    calculators: 'Calculators',
    sun: 'Zon en maan',
    everywhere: 'Widgets en Watch',
    privacy: 'Privacy',
  },

  hero: {
    eyebrow: 'Timity voor iPhone, iPad, Mac &amp; Apple Watch',
    title: 'Elk moment,<br /><span class="hero__title-glow">geteld.</span>',
    lede: 'Tel af naar wat er komt – verjaardagen, reizen, examens – en zie hoelang het geleden is sinds wat achter je ligt. Plus een calculator voor elke vraag over tijd, en de zon en maan waar je ook bent.',
    secondary: 'Maak een countdown',
    meta: 'Gratis · Geen account · Geen advertenties',
    phoneAlt: 'Timity op iPhone: een live countdown naar een reis naar Lissabon, nog 12 dagen te gaan, uitgesplitst in weken, dagen, uren, minuten en seconden, met 84% van het wachten erop.',
    liveLabel: 'Nieuwjaar over',
    liveDays: { one: 'dag', other: 'dagen' },
    cards: {
      birthday: { title: 'Mama’s verjaardag', unit: { one: 'dag te gaan', other: 'dagen te gaan' } },
      smokeFree: { title: 'Rookvrij', unit: { one: 'dag geleden', other: 'dagen geleden' } },
    },
  },

  units: {
    week: { one: 'Week', other: 'Weken' },
    day: { one: 'Dag', other: 'Dagen' },
    hour: { one: 'Uur', other: 'Uur' },
    minute: { one: 'Minuut', other: 'Minuten' },
    second: { one: 'Seconde', other: 'Seconden' },
  },

  glance: {
    label: 'Timity in één oogopslag',
    calculators: 'calculators, elk met het antwoord op één vraag',
    languages: 'talen: English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: 'apparaten, gesynchroniseerd: iPhone, iPad, Mac, Apple Watch',
    accounts: 'accounts, advertenties of trackers',
  },

  events: {
    eyebrow: 'Countdowns',
    title: 'De datums die ertoe doen,<br class="br-lg" /> altijd in zicht.',
    lede: 'Verjaardagen, reizen, examens, jubilea – Timity telt de dagen tot elk ervan, of sinds het gebeurde. Per dag, of live tot op de seconde.',
    ticks: [
      '<strong>Tel af of tel op</strong> – naar een datum die komt, of vanaf een datum achter je, zoals de dag dat je stopte met roken.',
      '<strong>Herhalingen van dagelijks tot jaarlijks</strong>, zelfs in de Chinese, Hebreeuwse en islamitische kalender, zodat verjaardagen en feestdagen volgens de maankalender op de juiste dag vallen.',
      '<strong>Maak elke gebeurtenis van jou</strong> met een kleur en symbool, een foto, notities, een checklist, een voortgangsbalk, herinneringen en lijsten. Zet de belangrijkste vast.',
      '<strong>Elk detail van de datum</strong> – de weekdag en week, en bij een verjaardag of jubileum de exacte tijd sinds de allereerste, van jaren tot seconden.',
    ],
    alt: 'De lijst met gebeurtenissen in Timity: vastgezette kaarten voor een reis naar Lissabon en mama’s verjaardag, daarna komende en voorbije gebeurtenissen, elk met de dagen te gaan of dagen geleden.',
  },

  tryit: {
    eyebrow: 'Probeer het',
    title: 'Je countdown,<br class="br-lg" /> hier en nu.',
    lede: 'Kies een datum en zie de tijd wegtikken – zoals Timity het toont, alleen kleiner. In de app staat hij op je beginscherm, je toegangsscherm en je pols.',
    nameLabel: 'Gebeurtenis',
    namePlaceholder: 'Mijn gebeurtenis',
    dateLabel: 'Datum',
    presetsLabel: 'Ideeën',
    presets: { newYear: 'Nieuwjaar', christmas: 'Kerst', summer: 'Zomer', weekend: 'Weekend' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: 'Kleur',
    colors: { lagoon: 'Lagune', sunrise: 'Zonsopkomst', blossom: 'Bloesem', aurora: 'Poollicht', ember: 'Gloed', nightfall: 'Avondschemer' },
    toGo: { one: 'dag te gaan', other: 'dagen te gaan' },
    ago: { one: 'dag geleden', other: 'dagen geleden' },
    today: 'Vandaag is het zover!',
    alsoLabel: 'Dat is ook',
    workdays: { one: '{n} werkdag (maandag t/m vrijdag)', other: '{n} werkdagen (maandag t/m vrijdag)' },
    weekends: { one: '{n} weekend', other: '{n} weekenden' },
    heartbeats: 'ongeveer {n} hartslagen',
    fineprint: 'Werkdagen houden hier geen rekening met feestdagen. In Timity wel – voor jouw regio.',
  },

  calculators: {
    eyebrow: 'Calculators',
    title: 'Een calculator voor elke<br class="br-lg" /> vraag over tijd.',
    lede: 'Geen formules, geen instellingen om te leren. Elke calculator beantwoordt één vraag – kies de vraag die je hebt en krijg het antwoord terwijl je typt.',
    groups: [
      {
        title: 'Datums en deadlines',
        items: [
          ['Tijdspanne', 'Hoelang is het van de ene datum tot de andere?'],
          ['Datum berekenen', 'Welke datum is het over 90 dagen?'],
          ['Werkdagen', 'Hoeveel werkdagen tot een deadline?'],
          ['Brugdagen', 'Met welke vrije dagen heb ik het langst vrij?'],
          ['Weeknummer', 'Welke week van het jaar is het?'],
          ['Kalenderomzetter', 'Welke datum is het in de Hebreeuwse of islamitische kalender?'],
        ],
      },
      {
        title: 'Uren en tijdzones',
        items: [
          ['Tijden optellen', 'Wat is het totaal van mijn tijden?'],
          ['Werkuren', 'Hoelang heb ik gewerkt, en wat heb ik verdiend?'],
          ['Tijdzones', 'Hoe laat is het bij vrienden in het buitenland?'],
          ['Vluchtaankomst', 'Wanneer land ik, in lokale tijd?'],
          ['Bedtijd', 'Wanneer moet ik vanavond naar bed?'],
        ],
      },
      {
        title: 'Jij en je familie',
        items: [
          ['Exacte leeftijd', 'Hoe oud ben ik, op de dag nauwkeurig?'],
          ['Mijlpalen', 'Wanneer ben ik 10.000 dagen oud?'],
          ['Leven in weken', 'Hoeveel weken heb ik al geleefd?'],
        ],
      },
    ],
    listAlt: 'Bereken in Timity: calculators gegroepeerd in Datums en deadlines en Uren en tijdzones, elk met de vraag die ze beantwoorden.',
    alt: 'Tijdspanne in Timity: van 13 oktober tot 13 november 2026 is 31 dagen – ook 4 weken en 3 dagen, of 745 uur.',
  },

  sun: {
    eyebrow: 'Zon en maan',
    title: 'Vang het gouden uur.',
    lede: 'Zonsopkomst, zonsondergang, het gouden en blauwe uur en de schemering – en de maan – voor waar je bent, of voor elke stad die je kiest, elk in de eigen tijdzone. Voor de fotowandeling, het rondje hardlopen voor het werk, de avond op het balkon.',
    ticks: [
      '<strong>De baan van de zon over de dag</strong>, met de hoogte op dit moment en hoeveel daglicht je erbij krijgt of verliest.',
      '<strong>Ook de maan</strong> – de fase van vandaag, een maand aan fasen, maanopkomst en maanondergang, en de volle manen van het jaar.',
      '<strong>Elke stad ter wereld</strong>, in de eigen tijdzone – plan de zonsondergang van je volgende reis vanuit huis.',
      '<strong>Op je beginscherm</strong> als widget, en op je Apple Watch.',
    ],
    alt: 'Het tabblad ‘Zon’ in Timity voor Lissabon: de baan van de zon over de dag, zonsopkomst om 7.42 uur, zonsondergang om 19.02 uur, 11 uur en 20 minuten daglicht, gouden uur en blauwe uur.',
  },

  everywhere: {
    eyebrow: 'Overal',
    title: 'Je hoeft de app nooit te openen<br class="br-lg" /> om te weten hoelang nog.',
    lede: 'Timity zet je countdowns overal waar je kijkt – en houdt ze gesynchroniseerd op je apparaten via je eigen iCloud.',
    cards: [
      { title: 'Widgets', body: 'Je volgende gebeurtenis, een vastgezette of een hele lijst op het beginscherm en op het bureaublad van je Mac – in klein, middelgroot en groot.' },
      { title: 'Toegangsscherm &amp; wijzerplaten', body: 'Eén blik op je pols of je toegangsscherm toont de dagen te gaan, met een ring die zich vult naarmate de dag dichterbij komt.' },
      { title: 'Live Activities', body: 'De laatste uren tellen live af op het toegangsscherm en in het Dynamic Island.' },
      { title: 'Apple Watch-app', body: 'Je gebeurtenissen om je pols. Voeg daar direct nieuwe toe en verwijder oude.' },
      { title: 'Siri &amp; Opdrachten', body: 'Vraag hoelang het nog duurt tot een gebeurtenis, voeg er een toe met je stem, of bouw het in je eigen opdrachten.' },
      { title: 'Bedieningspaneel &amp; Spotlight', body: 'Voeg een gebeurtenis toe vanuit het bedieningspaneel, en vind ze allemaal terug door te zoeken op je iPhone.' },
    ],
    widgetDays: { one: 'dag', other: 'dagen' },
    widgetTitle: 'Reis naar Lissabon',
    widgetDate: 'zo 25 okt.',
    liveTitle: 'Concert',
    liveIn: 'begint over',
  },

  details: {
    eyebrow: 'Doordachte details',
    title: 'Snel ingevuld.<br class="br-lg" /> Mooi om te zien.',
    cards: [
      { title: 'Typ het gewoon', body: 'Typ ‘Mama’s verjaardag op 3 maart’ en Timity vult de titel, datum, herhaling, kleur en het symbool in.' },
      { title: 'Importeer in één keer', body: 'Verjaardagen en jubilea uit Contacten, activiteiten uit Agenda en de feestdagen van veel landen.' },
      { title: 'Kant-en-klare gebeurtenissen', body: 'Oudejaarsavond, betaaldag, het weekend, de zomer of de volgende feestdag – ze houden zichzelf actueel.' },
      { title: 'Herinneringen zoals jij wilt', body: 'Krijg een seintje dagen van tevoren, op de dag zelf of op het moment zelf – en bij mijlpalen zoals 1000 dagen.' },
      { title: 'Deel een countdown', body: 'Stuur vrienden een mooie kaart van elke gebeurtenis, of deel de gebeurtenis zelf zodat zij die kunnen toevoegen.' },
      { title: 'Je jaaroverzicht', body: 'Kijk terug op de momenten van het jaar – waar je naar aftelde, en hoelang je het hebt volgehouden.' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Ruimte voor elk moment.',
    lede: 'Op de iPad brengt één navigatiekolom je overal – je gebeurtenissen, elke calculator, de zon en de maan – met je lijst en de countdown naast elkaar.',
    alt: 'Timity op iPad: een navigatiekolom met Gebeurtenissen, Bereken, Zon en Instellingen, de lijst met gebeurtenissen, en de live countdown naar een reis naar Lissabon met de checklist.',
    points: [
      '<strong>Drie kolommen</strong> – navigatiekolom, lijst en countdown tegelijk.',
      '<strong>Elke calculator</strong> op één tik afstand in de navigatiekolom.',
      '<strong>Toetscombinaties</strong> voor een nieuwe gebeurtenis, zoeken en meer.',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: 'Klap open voor het grotere geheel.',
    lede: 'Dichtgeklapt is het je snelle blik onderweg. Opengeklapt heb je alles wat eraan komt en hoelang het nog duurt recht voor je.',
    alt: 'Timity op een opengeklapte iPhone Duo: links de lijst met gebeurtenissen met twee vastgezette kaarten, rechts de live countdown naar een reis naar Lissabon.',
    points: [
      '<strong>Onderweg</strong> – bekijk je volgende countdown met één hand.',
      '<strong>In één oogopslag</strong> – wat eraan komt en hoelang het nog duurt, samen.',
      '<strong>Niets weggelaten</strong> – elke calculator, de zon en de maan.',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Helemaal thuis op je Mac.',
    lede: 'Een echte Mac-app, geen iPad-app in een venster: je gebeurtenissen, elke calculator, de zon en de maan in één venster – gesynchroniseerd met je iPhone via iCloud.',
    alt: 'Timity op een MacBook: een navigatiekolom met Gebeurtenissen, de calculators en Astronomie, de lijst met gebeurtenissen met twee vastgezette kaarten en een zoekveld, en de live countdown naar een reis naar Lissabon.',
    points: [
      '<strong>In de menubalk</strong> – je volgende countdowns, op één klik afstand.',
      '<strong>Gemaakt voor het toetsenbord</strong> – met de pijltoetsen door je gebeurtenissen, ⌘F om te zoeken, ⌘N voor een nieuwe.',
      '<strong>Widgets op het bureaublad</strong> – en gebeurtenissen in hun eigen vensters, met Herstel.',
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Je momenten blijven van jou.',
    lede: 'Timity heeft geen account en geen eigen server. Je gebeurtenissen staan op je apparaten en in je privé-iCloud – niemand anders kan ze lezen, ook wij niet.',
    pillars: [
      { title: 'Geen account', body: 'Geen registratie, geen e-mail, geen wachtwoord. Open de app en begin met tellen.' },
      { title: 'Alleen jouw iCloud', body: 'Synchronisatie loopt via je privé-iCloud-database, die alleen jij kunt lezen. Of zet het uit.' },
      { title: 'Geen advertenties, geen tracking', body: 'Geen analyse, geen advertenties en geen code van derden die gegevens verzamelt.' },
    ],
    link: 'Lees het privacybeleid',
  },

  support: {
    eyebrow: 'Gratis',
    title: 'Elke functie. Gratis.',
    lede: 'Timity is helemaal gratis: elke functie en elk appsymbool, zonder in-app-aankopen, zonder betaalmuur en zonder advertenties. Kies het symbool dat je het mooist vindt.',
    iconsLabel: 'Appsymbolen',
    themes: { classic: 'Klassiek', sunrise: 'Zonsopkomst', lagoon: 'Lagune', forest: 'Bos', rose: 'Roos', midnight: 'Middernacht', ember: 'Gloed' },
    note: 'Elk symbool is gratis voor iedereen, elk met een eigen bijpassende accentkleur.',
  },

  cta: {
    iconAlt: 'Appsymbool van Timity',
    title: 'Laat elk moment tellen.',
    lede: 'Timity is gratis in de App Store voor iPhone, iPad, Mac en Apple Watch.',
    meta: 'Vereist iOS 27 of macOS 27 of nieuwer · Beschikbaar in 11 talen',
  },

  footer: {
    label: 'Juridisch en contact',
    versions: 'Versiegeschiedenis',
    privacy: 'Privacybeleid',
    imprint: 'Juridische informatie',
    terms: 'Gebruiksvoorwaarden (standaard-EULA van Apple)',
    feedback: 'Stuur feedback',
    source: 'Open source',
    disclaimer:
      'Apple, het Apple-logo, Apple Watch, iPad, iPhone, Mac, macOS, iCloud, Siri en App Store zijn handelsmerken van Apple Inc., geregistreerd in de VS en andere landen.',
  },

  versions: {
    title: 'Versiegeschiedenis',
    lede: 'Wat er nieuw is in elke versie van Timity in de App Store.',
    description: 'Elke release van Timity in de App Store sinds 2011 en wat die bracht – voor iPhone, iPad, Mac en Apple Watch.',
    version: 'Versie',
  },

  legal: {
    lastUpdated: 'Ingangsdatum',
    contents: 'Inhoud',
    otherLanguages: 'Ook beschikbaar in',
    privacyTitle: 'Privacybeleid',
    privacyDescription: 'Hoe Timity met je gegevens omgaat: geen account, geen eigen server, geen tracking. Gebeurtenissen blijven op je apparaten en in je privé-iCloud.',
    imprintTitle: 'Juridische informatie (Impressum)',
    imprintDescription: 'Juridische informatie (Impressum) van Timity: informatie over de aanbieder volgens § 5 DDG (Duitse wet digitale diensten).',
  },
};
