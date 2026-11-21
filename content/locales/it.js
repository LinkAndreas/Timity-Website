// Italian copy. Keys mirror en.js exactly (checked at build time). Uses "tu", as the app does.

export default {
  meta: {
    title: 'Timity — Conti alla rovescia e calcolatori di tempo per iPhone, iPad, Mac e Apple Watch',
    alternateName: 'Timity: conto alla rovescia e giorni trascorsi',
    description:
      'Fai il conto alla rovescia per compleanni, viaggi e scadenze, e scopri quanto tempo è passato dai momenti alle tue spalle. Quattordici calcolatori per le domande di tutti i giorni sul tempo, sole e luna ovunque, widget, Mac e Apple Watch. Gratis, senza account.',
    ogTitle: 'Timity — Ogni momento, contato',
    ogDescription: 'Conti alla rovescia, conteggi in avanti e calcolatori per ogni domanda sul tempo, su iPhone, iPad, Mac e Apple Watch.',
    ogImageAlt: 'L’icona dell’app Timity, un anello del conto alla rovescia su sfondo arancione, con le parole: Timity, Ogni momento, contato.',
  },

  common: {
    skip: 'Vai al contenuto',
    backToTop: 'Timity, torna all’inizio',
    sections: 'Sezioni',
    download: 'Scarica',
    appStoreBadge: 'Scarica su App Store',
    language: 'Lingua',
    chooseLanguage: 'Scegli la lingua',
    home: 'Home',
    themeToDark: 'Passa all’aspetto scuro',
    themeToLight: 'Passa all’aspetto chiaro',
  },

  nav: {
    events: 'Conti alla rovescia',
    calculators: 'Calcolatori',
    sun: 'Sole e luna',
    everywhere: 'Widget e Watch',
    privacy: 'Privacy',
  },

  hero: {
    eyebrow: 'Timity per iPhone, iPad, Mac e Apple Watch',
    title: 'Ogni momento,<br /><span class="hero__title-glow">contato.</span>',
    lede: 'Fai il conto alla rovescia per le date in arrivo, come compleanni, viaggi ed esami, e scopri quanto tempo è passato da quelle alle tue spalle. In più, un calcolatore per ogni domanda sul tempo, e il sole e la luna ovunque tu sia.',
    secondary: 'Crea un conto alla rovescia',
    meta: 'Gratis · Senza account · Senza pubblicità',
    phoneAlt: 'Timity su iPhone: un conto alla rovescia in tempo reale per un viaggio a Lisbona, mancano 12 giorni, suddivisi in settimane, giorni, ore, minuti e secondi, con l’84% dell’attesa già passato.',
    liveLabel: 'Capodanno tra',
    liveDays: { one: 'giorno', other: 'giorni' },
    cards: {
      birthday: { title: 'Compleanno della mamma', unit: { one: 'giorno mancante', other: 'giorni mancanti' } },
      smokeFree: { title: 'Senza fumo', unit: { one: 'giorno fa', other: 'giorni fa' } },
    },
  },

  units: {
    week: { one: 'Settimana', other: 'Settimane' },
    day: { one: 'Giorno', other: 'Giorni' },
    hour: { one: 'Ora', other: 'Ore' },
    minute: { one: 'Minuto', other: 'Minuti' },
    second: { one: 'Secondo', other: 'Secondi' },
  },

  glance: {
    label: 'Timity in breve',
    calculators: 'calcolatori, ognuno risponde a una domanda',
    languages: 'lingue: English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: 'dispositivi, sincronizzati: iPhone, iPad, Mac, Apple Watch',
    accounts: 'account, pubblicità o tracker',
  },

  events: {
    eyebrow: 'Conti alla rovescia',
    title: 'Le date che contano,<br class="br-lg" /> sempre sotto gli occhi.',
    lede: 'Compleanni, viaggi, esami, anniversari: Timity conta i giorni che mancano a ciascuno, o quelli passati. Giorno per giorno, o in tempo reale fino al secondo.',
    ticks: [
      '<strong>Conta alla rovescia o in avanti</strong>: verso una data futura, o da una alle tue spalle, come il giorno in cui hai smesso di fumare.',
      '<strong>Ripetizioni da ogni giorno a ogni anno</strong>, anche nel calendario cinese, ebraico e islamico, così i compleanni e le feste lunari cadono nel giorno giusto.',
      '<strong>Rendi tuo ogni evento</strong> con un colore e un simbolo, una foto, note, una checklist, una barra di avanzamento, promemoria e liste. Fissa quelli che contano di più.',
      '<strong>Ogni dettaglio della data</strong>: il giorno della settimana e la settimana dell’anno, e per un compleanno o un anniversario il tempo esatto trascorso dal primo, dagli anni fino ai secondi.',
    ],
    alt: 'L’elenco Eventi di Timity: schede fissate per un viaggio a Lisbona e il compleanno della mamma, poi gli eventi in arrivo e passati, ciascuno con i giorni mancanti o trascorsi.',
  },

  tryit: {
    eyebrow: 'Provalo',
    title: 'Il tuo conto alla rovescia,<br class="br-lg" /> proprio qui.',
    lede: 'Scegli una data e guarda il tempo che scorre, come lo mostra Timity, solo più in piccolo. Nell’app vive nella schermata Home, nella schermata di blocco e al tuo polso.',
    nameLabel: 'Evento',
    namePlaceholder: 'Il mio evento',
    dateLabel: 'Data',
    presetsLabel: 'Idee',
    presets: { newYear: 'Capodanno', christmas: 'Natale', summer: 'Estate', weekend: 'Fine settimana' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: 'Colore',
    colors: { lagoon: 'Laguna', sunrise: 'Alba', blossom: 'Fioritura', aurora: 'Aurora', ember: 'Brace', nightfall: 'Imbrunire' },
    toGo: { one: 'giorno mancante', other: 'giorni mancanti' },
    ago: { one: 'giorno fa', other: 'giorni fa' },
    today: 'Oggi è il grande giorno!',
    alsoLabel: 'Ovvero anche',
    workdays: { one: '{n} giorno lavorativo (dal lunedì al venerdì)', other: '{n} giorni lavorativi (dal lunedì al venerdì)' },
    weekends: { one: '{n} fine settimana', other: '{n} fine settimana' },
    heartbeats: 'circa {n} battiti del cuore',
    fineprint: 'Qui i giorni lavorativi non tengono conto delle festività. In Timity sì, per la tua regione.',
  },

  calculators: {
    eyebrow: 'Calcolatori',
    title: 'Un calcolatore per ogni<br class="br-lg" /> domanda sul tempo.',
    lede: 'Niente formule, niente impostazioni da imparare. Ogni calcolatore risponde a una domanda: scegli quella che hai e ottieni la risposta mentre scrivi.',
    groups: [
      {
        title: 'Date e scadenze',
        items: [
          ['Tempo tra due date', 'Quanto tempo passa da una data all’altra?'],
          ['Trova una data', 'Che data sarà tra 90 giorni?'],
          ['Giorni lavorativi', 'Quanti giorni lavorativi mancano a una scadenza?'],
          ['Ponti', 'Quali giorni liberi danno i ponti più lunghi?'],
          ['Numero della settimana', 'In che settimana dell’anno siamo?'],
          ['Convertitore di calendari', 'Che data è nel calendario ebraico o islamico?'],
        ],
      },
      {
        title: 'Ore e fusi orari',
        items: [
          ['Somma tempi', 'Quanto fanno in totale i miei tempi?'],
          ['Orario di lavoro', 'Quanto ho lavorato e quanto ho guadagnato?'],
          ['Fusi orari', 'Che ore sono per gli amici all’estero?'],
          ['Arrivo del volo', 'A che ora atterro, in ora locale?'],
          ['Ora di dormire', 'A che ora dovrei andare a letto stasera?'],
        ],
      },
      {
        title: 'Tu e la tua famiglia',
        items: [
          ['Età esatta', 'Quanti anni ho, al giorno esatto?'],
          ['Traguardi', 'Quando compirò 10.000 giorni?'],
          ['La vita in settimane', 'Quante settimane ho vissuto finora?'],
        ],
      },
    ],
    listAlt: 'Calcola in Timity: i calcolatori raggruppati in Date e scadenze e Ore e fusi orari, ciascuno con la domanda a cui risponde.',
    alt: 'Tempo tra due date in Timity: dal 13 ottobre al 13 novembre 2026 sono 31 giorni, ovvero 4 settimane e 3 giorni, o 745 ore.',
  },

  sun: {
    eyebrow: 'Sole e luna',
    title: 'Cogli l’ora d’oro.',
    lede: 'Alba, tramonto, ora d’oro, ora blu e crepuscolo, e anche la luna, per il luogo in cui ti trovi o per qualsiasi città tu scelga, ciascuna nel proprio fuso orario. Per la passeggiata fotografica, la corsa prima del lavoro, la serata sul balcone.',
    ticks: [
      '<strong>Il percorso del sole durante il giorno</strong>, con la sua altezza in questo momento e quanta luce del giorno guadagni o perdi.',
      '<strong>Anche la luna</strong>: la fase di oggi, le fasi di un mese, il sorgere e il tramonto della luna e le lune piene dell’anno.',
      '<strong>Qualsiasi città del mondo</strong>, nel suo fuso orario: pianifica da casa il tramonto del tuo prossimo viaggio.',
      '<strong>Nella schermata Home</strong> come widget, e sul tuo Apple Watch.',
    ],
    alt: 'La scheda Sole di Timity per Lisbona: il percorso del sole durante il giorno, alba alle 7:42, tramonto alle 19:02, 11 ore e 20 minuti di luce, ora d’oro e ora blu.',
  },

  everywhere: {
    eyebrow: 'Ovunque',
    title: 'Non serve aprire l’app<br class="br-lg" /> per sapere quanto manca.',
    lede: 'Timity mette i tuoi conti alla rovescia ovunque guardi, e li mantiene sincronizzati tra i tuoi dispositivi tramite il tuo iCloud.',
    cards: [
      { title: 'Widget', body: 'Il tuo prossimo evento, uno fissato o un’intera lista nella schermata Home e sulla scrivania del Mac, in formato piccolo, medio e grande.' },
      { title: 'Schermata di blocco e quadranti di Apple Watch', body: 'Uno sguardo al polso o alla schermata di blocco ti mostra i giorni che mancano, con un anello che si riempie man mano che il giorno si avvicina.' },
      { title: 'Attività in tempo reale', body: 'Le ultime ore scorrono in tempo reale sulla schermata di blocco e nella Dynamic Island.' },
      { title: 'App per Apple Watch', body: 'I tuoi eventi al polso. Aggiungine di nuovi ed elimina quelli vecchi direttamente lì.' },
      { title: 'Siri e Comandi Rapidi', body: 'Chiedi quanto manca a un evento, aggiungine uno con la voce o inseriscilo nei tuoi comandi rapidi.' },
      { title: 'Centro di Controllo e Spotlight', body: 'Aggiungi un evento dal Centro di Controllo e trovali tutti cercando sul tuo iPhone.' },
    ],
    widgetDays: { one: 'giorno', other: 'giorni' },
    widgetTitle: 'Viaggio a Lisbona',
    widgetDate: 'dom 25 ott',
    liveTitle: 'Concerto',
    liveIn: 'inizia tra',
  },

  details: {
    eyebrow: 'Dettagli curati',
    title: 'Veloce da compilare.<br class="br-lg" /> Bello da vedere.',
    cards: [
      { title: 'Basta scriverlo', body: 'Scrivi “Compleanno della mamma il 3 marzo” e Timity compila titolo, data, ripetizione, colore e simbolo.' },
      { title: 'Importa in un colpo solo', body: 'Compleanni e anniversari da Contatti, eventi da Calendario e le festività di molti paesi.' },
      { title: 'Eventi pronti', body: 'San Silvestro, il giorno di paga, il fine settimana, l’estate o la prossima festività: si aggiornano da soli.' },
      { title: 'Promemoria a modo tuo', body: 'Ricevi un avviso giorni prima, il giorno stesso o nel momento esatto, e anche per traguardi come 1.000 giorni.' },
      { title: 'Condividi un conto alla rovescia', body: 'Invia agli amici una bella scheda di qualsiasi evento, o condividi l’evento stesso perché possano aggiungerlo.' },
      { title: 'Il tuo anno', body: 'Ripercorri i momenti dell’anno: ciò per cui hai contato alla rovescia e da quanto tempo vai avanti.' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Spazio per ogni momento.',
    lede: 'Su iPad, una barra laterale ti porta ovunque: i tuoi eventi, ogni calcolatore, il sole e la luna, con la lista e il conto alla rovescia uno accanto all’altro.',
    alt: 'Timity su iPad: una barra laterale con Eventi, Calcola, Sole e Impostazioni, l’elenco degli eventi e il conto alla rovescia in tempo reale per un viaggio a Lisbona con la sua checklist.',
    points: [
      '<strong>Tre colonne</strong>: barra laterale, lista e conto alla rovescia insieme.',
      '<strong>Ogni calcolatore</strong> a un tocco di distanza nella barra laterale.',
      '<strong>Abbreviazioni da tastiera</strong> per un nuovo evento, la ricerca e altro.',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: 'Aprilo per vedere il quadro completo.',
    lede: 'Chiuso, è il tuo colpo d’occhio in movimento. Aperto, tutto ciò che ti aspetta e quanto manca è proprio davanti a te.',
    alt: 'Timity su un iPhone Duo aperto: l’elenco degli eventi con due schede fissate a sinistra e il conto alla rovescia in tempo reale per un viaggio a Lisbona a destra.',
    points: [
      '<strong>In movimento</strong>: controlla il prossimo conto alla rovescia con una mano.',
      '<strong>A colpo d’occhio</strong>: cosa ti aspetta e quanto manca, insieme.',
      '<strong>Non manca niente</strong>: ogni calcolatore, il sole e la luna.',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Di casa sul tuo Mac.',
    lede: 'Una vera app per Mac, non un’app per iPad in una finestra: i tuoi eventi, ogni calcolatore, il sole e la luna in un’unica finestra, sincronizzati con il tuo iPhone tramite iCloud.',
    alt: 'Timity su un MacBook: una barra laterale con Eventi, i calcolatori e Astronomia, l’elenco degli eventi con due schede fissate e un campo di ricerca, e il conto alla rovescia in tempo reale per un viaggio a Lisbona.',
    points: [
      '<strong>Nella barra dei menu</strong>: i tuoi prossimi conti alla rovescia, a un clic di distanza.',
      '<strong>Pensata per la tastiera</strong>: scorri gli eventi con i tasti freccia, ⌘F per cercare, ⌘N per crearne uno nuovo.',
      '<strong>Widget sulla scrivania</strong>, ed eventi in finestre separate, con Annulla.',
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'I tuoi momenti restano tuoi.',
    lede: 'Timity non ha account né un proprio server. I tuoi eventi vivono sui tuoi dispositivi e nel tuo iCloud privato: nessun altro può leggerli, nemmeno noi.',
    pillars: [
      { title: 'Senza account', body: 'Nessuna registrazione, nessuna email, nessuna password. Apri l’app e inizia a contare.' },
      { title: 'Solo il tuo iCloud', body: 'La sincronizzazione passa dal tuo database iCloud privato, che solo tu puoi leggere. Oppure disattivala.' },
      { title: 'Niente pubblicità né tracciamento', body: 'Nessuna analisi statistica, nessuna pubblicità e nessun codice di terze parti che raccoglie dati.' },
    ],
    link: 'Leggi l’informativa sulla privacy',
  },

  support: {
    eyebrow: 'Gratis',
    title: 'Ogni funzione. Gratis.',
    lede: 'Timity è completamente gratuito: ogni funzione e ogni icona dell’app, senza acquisti in-app, senza paywall e senza pubblicità. Scegli l’icona che preferisci.',
    iconsLabel: 'Icone dell’app',
    themes: { classic: 'Classica', sunrise: 'Alba', lagoon: 'Laguna', forest: 'Foresta', rose: 'Rosa', midnight: 'Mezzanotte', ember: 'Brace' },
    note: 'Ogni icona è gratuita per tutti, ciascuna abbinata al proprio colore di evidenziazione.',
  },

  cta: {
    iconAlt: 'Icona dell’app Timity',
    title: 'Fai contare ogni momento.',
    lede: 'Timity è gratis su App Store per iPhone, iPad, Mac e Apple Watch.',
    meta: 'Richiede iOS 27 o macOS 27 o versioni successive · Disponibile in 11 lingue',
  },

  footer: {
    label: 'Note legali e contatti',
    versions: 'Cronologia versioni',
    privacy: 'Informativa sulla privacy',
    imprint: 'Note legali',
    terms: 'Condizioni d’uso (EULA standard di Apple)',
    feedback: 'Invia feedback',
    source: 'Open source',
    disclaimer:
      'Apple, il logo Apple, Apple Watch, iPad, iPhone, Mac, macOS, iCloud, Siri e App Store sono marchi di Apple Inc., registrati negli Stati Uniti e in altri Paesi.',
  },

  versions: {
    title: 'Cronologia versioni',
    lede: 'Le novità di ogni versione di Timity su App Store.',
    description: 'Ogni versione di Timity uscita su App Store dal 2011 e cosa ha portato, per iPhone, iPad, Mac e Apple Watch.',
    version: 'Versione',
  },

  legal: {
    lastUpdated: 'Data di entrata in vigore',
    contents: 'Indice',
    otherLanguages: 'Disponibile anche in',
    privacyTitle: 'Informativa sulla privacy',
    privacyDescription: 'Come Timity tratta i tuoi dati: nessun account, nessun server proprio, nessun tracciamento. Gli eventi restano sui tuoi dispositivi e nel tuo iCloud privato.',
    imprintTitle: 'Note legali (Impressum)',
    imprintDescription: 'Note legali (Impressum) di Timity: informazioni sul fornitore ai sensi del § 5 DDG.',
  },
};
