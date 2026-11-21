// French copy. Keys mirror en.js exactly (checked at build time). Uses "tu".

export default {
  meta: {
    title: 'Timity — Comptes à rebours et calculateurs de temps pour iPhone, iPad, Mac et Apple Watch',
    alternateName: 'Timity : compte à rebours et jours écoulés',
    description:
      'Compte les jours jusqu’aux anniversaires, voyages et échéances, et vois depuis combien de temps tes grands moments sont passés. Quatorze calculateurs pour les questions de tous les jours sur le temps, le soleil et la lune partout, widgets, Mac et Apple Watch. Gratuit, sans compte.',
    ogTitle: 'Timity — Chaque instant compte',
    ogDescription: 'Comptes à rebours, jours écoulés et calculateurs pour chaque question sur le temps — sur iPhone, iPad, Mac et Apple Watch.',
    ogImageAlt: 'L’icône de Timity — un anneau de compte à rebours sur fond orange — avec le texte : Timity, Chaque instant compte.',
  },

  common: {
    skip: 'Aller au contenu',
    backToTop: 'Timity, retour en haut',
    sections: 'Sections',
    download: 'Télécharger',
    appStoreBadge: 'Télécharger dans l’App Store',
    language: 'Langue',
    chooseLanguage: 'Choisir la langue',
    home: 'Accueil',
    themeToDark: 'Passer à l’apparence sombre',
    themeToLight: 'Passer à l’apparence claire',
  },

  nav: {
    events: 'Comptes à rebours',
    calculators: 'Calculateurs',
    sun: 'Soleil et Lune',
    everywhere: 'Widgets et Watch',
    privacy: 'Confidentialité',
  },

  hero: {
    eyebrow: 'Timity pour iPhone, iPad, Mac et Apple Watch',
    title: 'Chaque instant,<br /><span class="hero__title-glow">compté.</span>',
    lede: 'Compte les jours jusqu’à ce qui t’attend — anniversaires, voyages, examens — et vois depuis combien de temps tes grands moments sont passés. Avec un calculateur pour chaque question sur le temps, et le soleil et la lune où que tu sois.',
    secondary: 'Créer un compte à rebours',
    meta: 'Gratuit · Sans compte · Sans publicité',
    phoneAlt: 'Timity sur iPhone : un compte à rebours en direct jusqu’à un voyage à Lisbonne, 12 jours restants, détaillés en semaines, jours, heures, minutes et secondes ; 84 % de l’attente est passé.',
    liveLabel: 'Nouvel An dans',
    liveDays: { one: 'jour', other: 'jours' },
    cards: {
      birthday: { title: 'Anniversaire de maman', unit: { one: 'jour restant', other: 'jours restants' } },
      smokeFree: { title: 'Sans tabac', unit: { one: 'jour écoulé', other: 'jours écoulés' } },
    },
  },

  units: {
    week: { one: 'Semaine', other: 'Semaines' },
    day: { one: 'Jour', other: 'Jours' },
    hour: { one: 'Heure', other: 'Heures' },
    minute: { one: 'Minute', other: 'Minutes' },
    second: { one: 'Seconde', other: 'Secondes' },
  },

  glance: {
    label: 'Timity en un coup d’œil',
    calculators: 'calculateurs, chacun répond à une question',
    languages: 'langues : English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: 'appareils synchronisés : iPhone, iPad, Mac, Apple Watch',
    accounts: 'compte, publicité ou traqueur',
  },

  events: {
    eyebrow: 'Comptes à rebours',
    title: 'Les dates qui comptent,<br class="br-lg" /> toujours en vue.',
    lede: 'Anniversaires, voyages, examens, fêtes — Timity compte les jours jusqu’à chacun, ou depuis qu’il a eu lieu. Au jour près, ou en direct à la seconde.',
    ticks: [
      '<strong>Compte à rebours ou jours écoulés</strong> — jusqu’à une date à venir, ou depuis une date passée, comme le jour où tu as arrêté de fumer.',
      '<strong>Répétitions de quotidiennes à annuelles</strong>, même dans les calendriers chinois, hébraïque et musulman, pour que les anniversaires lunaires et les fêtes tombent le bon jour.',
      '<strong>Personnalise chacun</strong> avec une couleur et un symbole, une photo, des notes, une liste de contrôle, une barre de progression, des rappels et des listes. Épingle les plus importants.',
      '<strong>Chaque détail de la date</strong> — le jour de la semaine et son numéro, et pour un anniversaire le temps exact depuis le tout premier, des années aux secondes.',
    ],
    alt: 'La liste des événements dans Timity : des cartes épinglées pour un voyage à Lisbonne et l’anniversaire de maman, puis les événements à venir et passés, chacun avec ses jours.',
  },

  tryit: {
    eyebrow: 'Essaie',
    title: 'Ton compte à rebours,<br class="br-lg" /> ici même.',
    lede: 'Choisis une date et regarde le temps défiler — comme Timity l’affiche, en plus petit. Dans l’app, il vit sur ton écran d’accueil, ton écran verrouillé et ton poignet.',
    nameLabel: 'Événement',
    namePlaceholder: 'Mon événement',
    dateLabel: 'Date',
    presetsLabel: 'Idées',
    presets: { newYear: 'Nouvel An', christmas: 'Noël', summer: 'Été', weekend: 'Week-end' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: 'Couleur',
    colors: { lagoon: 'Lagon', sunrise: 'Lever du soleil', blossom: 'Floraison', aurora: 'Aurore', ember: 'Braise', nightfall: 'Tombée de la nuit' },
    toGo: { one: 'jour restant', other: 'jours restants' },
    ago: { one: 'jour écoulé', other: 'jours écoulés' },
    today: 'C’est le grand jour !',
    alsoLabel: 'Cela fait aussi',
    workdays: { one: '{n} jour ouvré (du lundi au vendredi)', other: '{n} jours ouvrés (du lundi au vendredi)' },
    weekends: { one: '{n} week-end', other: '{n} week-ends' },
    heartbeats: 'environ {n} battements de cœur',
    fineprint: 'Ici, les jours fériés comptent comme jours ouvrés. Pas dans Timity, qui suit ta région.',
  },

  calculators: {
    eyebrow: 'Calculateurs',
    title: 'Un calculateur pour chaque<br class="br-lg" /> question sur le temps.',
    lede: 'Pas de formules, pas de réglages à apprendre. Chaque calculateur répond à une question — choisis la tienne et obtiens la réponse pendant que tu tapes.',
    groups: [
      {
        title: 'Dates et échéances',
        items: [
          ['Durée entre deux dates', 'Combien de temps d’une date à l’autre ?'],
          ['Trouver une date', 'Quelle date dans 90 jours ?'],
          ['Jours ouvrés', 'Combien de jours ouvrés avant une échéance ?'],
          ['Ponts', 'Quels jours poser pour faire le plus long pont ?'],
          ['Numéro de semaine', 'Quelle semaine de l’année sommes-nous ?'],
          ['Convertisseur de calendriers', 'Quelle est la date dans le calendrier hébraïque ou musulman ?'],
        ],
      },
      {
        title: 'Heures et fuseaux horaires',
        items: [
          ['Additionner des durées', 'Quel est le total de mes durées ?'],
          ['Heures de travail', 'Combien de temps ai-je travaillé, et combien ai-je gagné ?'],
          ['Fuseaux horaires', 'Quelle heure est-il chez mes amis à l’étranger ?'],
          ['Arrivée du vol', 'À quelle heure vais-je atterrir, heure locale ?'],
          ['Heure du coucher', 'À quelle heure me coucher ce soir ?'],
        ],
      },
      {
        title: 'Toi et ta famille',
        items: [
          ['Âge exact', 'Quel âge ai-je, au jour près ?'],
          ['Étapes clés', 'Quand aurai-je 10 000 jours ?'],
          ['La vie en semaines', 'Combien de semaines ai-je vécues jusqu’ici ?'],
        ],
      },
    ],
    listAlt: 'Calculer dans Timity : des calculateurs regroupés en Dates et échéances et Heures et fuseaux horaires, chacun avec la question à laquelle il répond.',
    alt: 'Durée entre deux dates dans Timity : du 13 oct. 2026 au 13 nov. 2026, il y a 31 jours — soit 4 semaines et 3 jours, ou 745 heures.',
  },

  sun: {
    eyebrow: 'Soleil et Lune',
    title: 'Ne manque plus l’heure dorée.',
    lede: 'Lever et coucher du soleil, heure dorée, heure bleue et crépuscule — et la lune — là où tu es ou dans la ville de ton choix, chacune dans son fuseau horaire. Pour la balade photo, le footing avant le travail, la soirée sur le balcon.',
    ticks: [
      '<strong>La course du soleil dans la journée</strong>, avec sa hauteur en ce moment et la lumière du jour gagnée ou perdue.',
      '<strong>La lune aussi</strong> — la phase du jour, les phases d’un mois, le lever et le coucher de la lune, et les pleines lunes de l’année.',
      '<strong>Toutes les villes du monde</strong>, dans leur propre fuseau horaire — prépare le coucher de soleil de ton prochain voyage depuis chez toi.',
      '<strong>Sur ton écran d’accueil</strong> en widget, et sur ton Apple Watch.',
    ],
    alt: 'L’onglet Soleil de Timity pour Lisbonne : la course du soleil dans la journée, lever à 7 h 42, coucher à 19 h 02, 11 h 20 min de jour, heure dorée et heure bleue.',
  },

  everywhere: {
    eyebrow: 'Partout',
    title: 'Combien de temps encore ?<br class="br-lg" /> Sans ouvrir l’app.',
    lede: 'Timity affiche tes comptes à rebours partout où tu regardes — et les garde synchronisés sur tes appareils grâce à ton propre iCloud.',
    cards: [
      { title: 'Widgets', body: 'Ton prochain événement, un événement épinglé ou toute une liste sur l’écran d’accueil et sur le bureau du Mac — en petit, moyen et grand format.' },
      { title: 'Écran verrouillé et cadrans', body: 'Un coup d’œil à ton poignet ou à ton écran verrouillé affiche les jours restants, avec un anneau qui se remplit à l’approche du jour J.' },
      { title: 'Activités en direct', body: 'Les dernières heures s’égrènent en direct sur l’écran verrouillé et dans la Dynamic Island.' },
      { title: 'App Apple Watch', body: 'Tes événements au poignet. Ajoutes-en de nouveaux et supprime les anciens, directement là.' },
      { title: 'Siri et Raccourcis', body: 'Demande combien de temps il reste avant un événement, ajoutes-en un à la voix, ou intègre-le à tes raccourcis.' },
      { title: 'Centre de contrôle et Spotlight', body: 'Ajoute un événement depuis le centre de contrôle, et retrouve-les tous en cherchant sur ton iPhone.' },
    ],
    widgetDays: { one: 'jour', other: 'jours' },
    widgetTitle: 'Voyage à Lisbonne',
    widgetDate: 'dim. 25 oct.',
    liveTitle: 'Concert',
    liveIn: 'commence dans',
  },

  details: {
    eyebrow: 'Des détails soignés',
    title: 'Vite rempli.<br class="br-lg" /> Agréable à regarder.',
    cards: [
      { title: 'Tape-le, simplement', body: 'Tape « Anniversaire de maman le 3 mars » et Timity remplit le titre, la date, la répétition, la couleur et le symbole.' },
      { title: 'Tout importer d’un coup', body: 'Anniversaires depuis Contacts, événements depuis Calendrier, et les jours fériés de nombreux pays.' },
      { title: 'Événements tout prêts', body: 'La Saint-Sylvestre, le jour de paie, le week-end, l’été ou le prochain jour férié — ils se mettent à jour tout seuls.' },
      { title: 'Des rappels à ta façon', body: 'Reçois un rappel quelques jours avant, le jour même ou à l’instant précis — et aux étapes clés comme les 1 000 jours.' },
      { title: 'Partager un compte à rebours', body: 'Envoie à tes amis une jolie carte de n’importe quel événement, ou l’événement lui-même pour qu’ils l’ajoutent.' },
      { title: 'Ton bilan de l’année', body: 'Revis les moments de l’année — ce que tu attendais avec impatience, et depuis combien de temps tu tiens bon.' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'De la place pour chaque instant.',
    lede: 'Sur iPad, une barre latérale t’emmène partout — tes événements, chaque calculateur, le soleil et la lune — avec la liste et le compte à rebours côte à côte.',
    alt: 'Timity sur iPad : une barre latérale avec Événements, Calculer, Soleil et Réglages, la liste des événements et le compte à rebours en direct du voyage à Lisbonne avec sa liste de contrôle.',
    points: [
      '<strong>Trois colonnes</strong> — barre latérale, liste et compte à rebours en même temps.',
      '<strong>Chaque calculateur</strong> à portée de toucher dans la barre latérale.',
      '<strong>Raccourcis clavier</strong> pour un nouvel événement, la recherche et plus encore.',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: 'Déplie pour voir plus grand.',
    lede: 'Plié, c’est ton coup d’œil rapide en déplacement. Déplié, tout ce qui t’attend et le temps qu’il reste sont sous tes yeux.',
    alt: 'Timity sur un iPhone Duo déplié : à gauche la liste des événements avec deux cartes épinglées, à droite le compte à rebours en direct jusqu’au voyage à Lisbonne.',
    points: [
      '<strong>En déplacement</strong> — consulte ton prochain compte à rebours d’une main.',
      '<strong>En un coup d’œil</strong> — ce qui t’attend et le temps qu’il reste, ensemble.',
      '<strong>Rien ne manque</strong> — chaque calculateur, le soleil et la lune.',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Parfaitement à sa place sur ton Mac.',
    lede: 'Une vraie app Mac, pas une app iPad dans une fenêtre : tes événements, chaque calculateur, le soleil et la lune dans une seule fenêtre — synchronisés avec ton iPhone via iCloud.',
    alt: 'Timity sur un MacBook : une barre latérale avec Événements, les calculateurs et Astronomie, la liste des événements avec deux cartes épinglées et un champ de recherche, et le compte à rebours en direct du voyage à Lisbonne.',
    points: [
      '<strong>Dans la barre des menus</strong> — tes prochains comptes à rebours, à un clic.',
      '<strong>Pensée pour le clavier</strong> — parcours tes événements avec les flèches, ⌘F pour chercher, ⌘N pour en créer un.',
      '<strong>Des widgets sur le bureau</strong> — et des événements dans leur propre fenêtre, avec Annuler.',
    ],
  },

  privacy: {
    eyebrow: 'Confidentialité',
    title: 'Tes instants restent à toi.',
    lede: 'Timity n’a ni compte ni serveur propre. Tes événements restent sur tes appareils et dans ton iCloud privé — personne d’autre ne peut les lire, pas même nous.',
    pillars: [
      { title: 'Pas de compte', body: 'Pas d’inscription, pas d’e-mail, pas de mot de passe. Ouvre l’app et commence à compter.' },
      { title: 'Ton iCloud, et c’est tout', body: 'La synchronisation passe par ta base de données iCloud privée, que personne d’autre que toi ne peut lire. Ou désactive-la.' },
      { title: 'Ni publicité ni suivi', body: 'Pas d’analyse, pas de publicité et aucun code tiers qui collecte des données.' },
    ],
    link: 'Lire la politique de confidentialité',
  },

  support: {
    eyebrow: 'Gratuit',
    title: 'Toutes les fonctions. Gratuites.',
    lede: 'Timity est entièrement gratuit : toutes les fonctions et toutes les icônes, sans achats intégrés, sans paywall et sans publicité. Choisis l’icône qui te plaît le plus.',
    iconsLabel: 'Icônes de l’app',
    themes: { classic: 'Classique', sunrise: 'Lever du soleil', lagoon: 'Lagon', forest: 'Forêt', rose: 'Rose', midnight: 'Minuit', ember: 'Braise' },
    note: 'Toutes les icônes sont gratuites pour tous, chacune avec sa propre couleur d’accentuation.',
  },

  cta: {
    iconAlt: 'Icône de Timity',
    title: 'Fais compter chaque instant.',
    lede: 'Timity est gratuit sur l’App Store pour iPhone, iPad, Mac et Apple Watch.',
    meta: 'Nécessite iOS 27 ou macOS 27, ou version ultérieure · Disponible en 11 langues',
  },

  footer: {
    label: 'Informations légales et contact',
    versions: 'Historique des versions',
    privacy: 'Politique de confidentialité',
    imprint: 'Mentions légales',
    terms: 'Conditions d’utilisation (CLUF standard d’Apple)',
    feedback: 'Envoyer un commentaire',
    source: 'Open source',
    disclaimer:
      'Apple, le logo Apple, Apple Watch, iPad, iPhone, Mac, macOS, iCloud, Siri et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.',
  },

  versions: {
    title: 'Historique des versions',
    lede: 'Les nouveautés de chaque version de Timity sur l’App Store.',
    description: 'Toutes les versions de Timity sur l’App Store depuis 2011 et leurs nouveautés, pour iPhone, iPad, Mac et Apple Watch.',
    version: 'Version',
  },

  legal: {
    lastUpdated: 'Date d’entrée en vigueur',
    contents: 'Sommaire',
    otherLanguages: 'Également disponible en',
    privacyTitle: 'Politique de confidentialité',
    privacyDescription: 'Comment Timity traite tes données : pas de compte, pas de serveur propre, pas de suivi. Les événements restent sur tes appareils et dans ton iCloud privé.',
    imprintTitle: 'Mentions légales',
    imprintDescription: 'Mentions légales de Timity : informations sur le prestataire conformément au § 5 DDG.',
  },
};
