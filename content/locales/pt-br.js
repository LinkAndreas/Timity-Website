// Brazilian Portuguese copy. Keys mirror en.js exactly (checked at build time). Uses "você", as the app does.

export default {
  meta: {
    title: 'Timity — Contagens regressivas e calculadoras de tempo para iPhone, iPad, Mac e Apple Watch',
    alternateName: 'Timity: contagem regressiva e dias desde',
    description:
      'Faça a contagem regressiva para aniversários, viagens e prazos, e veja quanto tempo já passou desde os momentos que ficaram para trás. Quatorze calculadoras para as perguntas do dia a dia sobre o tempo, o sol e a lua em qualquer lugar, widgets, Mac e Apple Watch. Gratuito, sem conta.',
    ogTitle: 'Timity — Cada momento, contado',
    ogDescription: 'Contagens regressivas, contagens progressivas e calculadoras para cada pergunta sobre o tempo — no iPhone, iPad, Mac e Apple Watch.',
    ogImageAlt: 'O ícone do app Timity — um anel de contagem regressiva sobre laranja — com as palavras: Timity, Cada momento, contado.',
  },

  common: {
    skip: 'Pular para o conteúdo',
    backToTop: 'Timity, voltar ao topo',
    sections: 'Seções',
    download: 'Baixar',
    appStoreBadge: 'Baixar na App Store',
    language: 'Idioma',
    chooseLanguage: 'Escolher idioma',
    home: 'Início',
    themeToDark: 'Mudar para a aparência escura',
    themeToLight: 'Mudar para a aparência clara',
  },

  nav: {
    events: 'Contagens',
    calculators: 'Calculadoras',
    sun: 'Sol e Lua',
    everywhere: 'Widgets e Watch',
    privacy: 'Privacidade',
  },

  hero: {
    eyebrow: 'Timity para iPhone, iPad, Mac e Apple Watch',
    title: 'Cada momento,<br /><span class="hero__title-glow">contado.</span>',
    lede: 'Faça a contagem regressiva para as datas que estão por vir — aniversários, viagens, provas — e veja quanto tempo passou desde as que ficaram para trás. E ainda uma calculadora para cada pergunta sobre o tempo, e o sol e a lua onde quer que você esteja.',
    secondary: 'Criar uma contagem regressiva',
    meta: 'Gratuito · Sem conta · Sem anúncios',
    phoneAlt: 'Timity no iPhone: uma contagem regressiva ao vivo para uma viagem a Lisboa, faltando 12 dias, dividida em semanas, dias, horas, minutos e segundos, com 84% da espera já passada.',
    liveLabel: 'Ano-Novo em',
    liveDays: { one: 'dia', other: 'dias' },
    cards: {
      birthday: { title: 'Aniversário da mamãe', unit: { one: 'dia restante', other: 'dias restantes' } },
      smokeFree: { title: 'Sem fumar', unit: { one: 'dia atrás', other: 'dias atrás' } },
    },
  },

  units: {
    week: { one: 'Semana', other: 'Semanas' },
    day: { one: 'Dia', other: 'Dias' },
    hour: { one: 'Hora', other: 'Horas' },
    minute: { one: 'Minuto', other: 'Minutos' },
    second: { one: 'Segundo', other: 'Segundos' },
  },

  glance: {
    label: 'O Timity em resumo',
    calculators: 'calculadoras, cada uma respondendo a uma pergunta',
    languages: 'idiomas: English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: 'dispositivos, sincronizados: iPhone, iPad, Mac, Apple Watch',
    accounts: 'contas, anúncios ou rastreadores',
  },

  events: {
    eyebrow: 'Contagens regressivas',
    title: 'As datas que importam,<br class="br-lg" /> sempre à vista.',
    lede: 'Aniversários, viagens, provas, datas comemorativas — o Timity conta os dias até cada uma, ou desde que aconteceu. Por dia, ou ao vivo até o segundo.',
    ticks: [
      '<strong>Contagem regressiva ou progressiva</strong> — até uma data futura, ou desde uma que já passou, como o dia em que você parou de fumar.',
      '<strong>Repetições de diárias a anuais</strong>, até nos calendários chinês, hebraico e islâmico, para que aniversários e feriados lunares caiam no dia certo.',
      '<strong>Deixe cada uma do seu jeito</strong> com uma cor e um símbolo, uma foto, notas, uma lista de verificação, uma barra de progresso, lembretes e listas. Fixe as que mais importam.',
      '<strong>Cada detalhe da data</strong> — o dia da semana e a semana do ano, e, para um aniversário ou uma data comemorativa, o tempo exato desde a primeira vez, de anos até segundos.',
    ],
    alt: 'A lista de eventos no Timity: cartões fixados para uma viagem a Lisboa e o aniversário da mamãe, seguidos de eventos futuros e passados, cada um com os dias restantes ou os dias atrás.',
  },

  tryit: {
    eyebrow: 'Experimente',
    title: 'A sua contagem regressiva,<br class="br-lg" /> bem aqui.',
    lede: 'Escolha uma data e veja o tempo passar — do jeito que o Timity mostra, só que menor. No app, ela fica na sua Tela de Início, na sua Tela Bloqueada e no seu pulso.',
    nameLabel: 'Evento',
    namePlaceholder: 'Meu evento',
    dateLabel: 'Data',
    presetsLabel: 'Ideias',
    presets: { newYear: 'Ano-Novo', christmas: 'Natal', summer: 'Verão', weekend: 'Fim de semana' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: 'Cor',
    colors: { lagoon: 'Lagoa', sunrise: 'Nascer do sol', blossom: 'Flor', aurora: 'Aurora', ember: 'Brasa', nightfall: 'Anoitecer' },
    toGo: { one: 'dia restante', other: 'dias restantes' },
    ago: { one: 'dia atrás', other: 'dias atrás' },
    today: 'Hoje é o dia!',
    alsoLabel: 'Isso também é',
    workdays: { one: '{n} dia útil (de segunda a sexta)', other: '{n} dias úteis (de segunda a sexta)' },
    weekends: { one: '{n} fim de semana', other: '{n} fins de semana' },
    heartbeats: 'cerca de {n} batimentos cardíacos',
    fineprint: 'Aqui, os dias úteis não descontam os feriados. No Timity, sim — os da sua região.',
  },

  calculators: {
    eyebrow: 'Calculadoras',
    title: 'Uma calculadora para cada<br class="br-lg" /> pergunta sobre o tempo.',
    lede: 'Sem fórmulas, sem ajustes para aprender. Cada calculadora responde a uma pergunta — escolha a sua e tenha a resposta enquanto digita.',
    groups: [
      {
        title: 'Datas e prazos',
        items: [
          ['Tempo entre datas', 'Quanto tempo de uma data a outra?'],
          ['Encontrar uma data', 'Que data será daqui a 90 dias?'],
          ['Dias úteis', 'Quantos dias úteis até um prazo?'],
          ['Emendas', 'Quais folgas rendem as emendas mais longas?'],
          ['Número da semana', 'Em que semana do ano estamos?'],
          ['Conversor de calendários', 'Que data é no calendário hebraico ou islâmico?'],
        ],
      },
      {
        title: 'Horas e fusos horários',
        items: [
          ['Somar tempos', 'Quanto somam os meus tempos?'],
          ['Horas de trabalho', 'Quanto tempo trabalhei e quanto ganhei?'],
          ['Fusos horários', 'Que horas são para os amigos no exterior?'],
          ['Chegada do voo', 'Quando vou pousar, no horário local?'],
          ['Hora de dormir', 'A que horas devo ir dormir hoje?'],
        ],
      },
      {
        title: 'Você e sua família',
        items: [
          ['Idade exata', 'Qual é a minha idade exata?'],
          ['Marcos', 'Quando vou completar 10.000 dias de vida?'],
          ['A vida em semanas', 'Quantas semanas já vivi até agora?'],
        ],
      },
    ],
    listAlt: 'Calcular no Timity: calculadoras agrupadas em Datas e prazos e Horas e fusos horários, cada uma com a pergunta que responde.',
    alt: 'Tempo entre datas no Timity: de 13 de outubro a 13 de novembro de 2026 são 31 dias — ou 4 semanas e 3 dias, ou 745 horas.',
  },

  sun: {
    eyebrow: 'Sol e Lua',
    title: 'Aproveite a hora dourada.',
    lede: 'Nascer e pôr do sol, hora dourada e hora azul e o crepúsculo — e a lua — onde você está, ou em qualquer cidade que escolher, cada uma no seu fuso horário. Para o passeio fotográfico, a corrida antes do trabalho, o fim de tarde na varanda.',
    ticks: [
      '<strong>A trajetória do sol ao longo do dia</strong>, com a altura dele agora e quanto de luz do dia você ganha ou perde.',
      '<strong>A lua também</strong> — a fase de hoje, um mês de fases, o nascer e o pôr da lua e as luas cheias do ano.',
      '<strong>Qualquer cidade do mundo</strong>, no seu próprio fuso horário — planeje de casa o pôr do sol da sua próxima viagem.',
      '<strong>Na sua Tela de Início</strong> como widget, e no seu Apple Watch.',
    ],
    alt: 'A aba Sol no Timity para Lisboa: a trajetória do sol ao longo do dia, nascer do sol às 7:42, pôr do sol às 19:02, 11 horas e 20 minutos de luz do dia, hora dourada e hora azul.',
  },

  everywhere: {
    eyebrow: 'Em todo lugar',
    title: 'Não precisa abrir o app<br class="br-lg" /> para saber quanto falta.',
    lede: 'O Timity coloca as suas contagens regressivas onde quer que você olhe — e as mantém sincronizadas entre os seus dispositivos pelo seu próprio iCloud.',
    cards: [
      { title: 'Widgets', body: 'O seu próximo evento, um fixado ou uma lista inteira na Tela de Início e na mesa do Mac — nos tamanhos pequeno, médio e grande.' },
      { title: 'Tela Bloqueada e mostradores do Watch', body: 'Uma olhada no pulso ou na Tela Bloqueada mostra os dias restantes, com um anel que se completa à medida que o dia se aproxima.' },
      { title: 'Atividades ao Vivo', body: 'As últimas horas fazem a contagem regressiva ao vivo na Tela Bloqueada e na Dynamic Island.' },
      { title: 'App para Apple Watch', body: 'Os seus eventos no pulso. Adicione novos e apague os antigos ali mesmo.' },
      { title: 'Siri e Atalhos', body: 'Pergunte quanto falta para um evento, adicione um por voz ou inclua-o nos seus próprios atalhos.' },
      { title: 'Central de Controle e Spotlight', body: 'Adicione um evento pela Central de Controle e encontre qualquer um deles buscando no iPhone.' },
    ],
    widgetDays: { one: 'dia', other: 'dias' },
    widgetTitle: 'Viagem a Lisboa',
    widgetDate: 'dom., 25 de out.',
    liveTitle: 'Show',
    liveIn: 'começa em',
  },

  details: {
    eyebrow: 'Detalhes pensados',
    title: 'Rápido de preencher.<br class="br-lg" /> Lindo de ver.',
    cards: [
      { title: 'É só digitar', body: 'Digite “Aniversário da mamãe em 3 de março” e o Timity preenche o título, a data, a repetição, a cor e o símbolo.' },
      { title: 'Importe de uma vez', body: 'Aniversários e datas comemorativas dos Contatos, eventos do Calendário e os feriados de muitos países.' },
      { title: 'Eventos prontos', body: 'Véspera de Ano-Novo, dia do pagamento, o fim de semana, o verão ou o próximo feriado — eles se mantêm atualizados sozinhos.' },
      { title: 'Lembretes do seu jeito', body: 'Receba um aviso dias antes, no dia ou no exato momento — e em marcos como 1.000 dias.' },
      { title: 'Compartilhe uma contagem', body: 'Envie aos amigos um lindo cartão de qualquer evento, ou compartilhe o próprio evento para eles adicionarem.' },
      { title: 'A sua retrospectiva do ano', body: 'Relembre os momentos do ano — para o que você contou os dias e há quanto tempo você segue firme.' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Espaço para cada momento.',
    lede: 'No iPad, uma barra lateral leva você a todo lugar — os seus eventos, todas as calculadoras, o sol e a lua — com a sua lista e a contagem regressiva lado a lado.',
    alt: 'Timity no iPad: uma barra lateral com Eventos, Calcular, Sol e Ajustes, a lista de eventos e a contagem regressiva ao vivo para uma viagem a Lisboa com a sua lista de verificação.',
    points: [
      '<strong>Três colunas</strong> — barra lateral, lista e contagem regressiva ao mesmo tempo.',
      '<strong>Todas as calculadoras</strong> a um toque na barra lateral.',
      '<strong>Atalhos de teclado</strong> para um novo evento, a busca e muito mais.',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: 'Abra para ver o quadro completo.',
    lede: 'Fechado, é a sua consulta rápida para levar. Aberto, tudo o que vem por aí e quanto falta fica bem na sua frente.',
    alt: 'Timity em um iPhone Duo aberto: a lista de eventos com dois cartões fixados à esquerda e a contagem regressiva ao vivo para uma viagem a Lisboa à direita.',
    points: [
      '<strong>Em movimento</strong> — confira a sua próxima contagem regressiva com uma só mão.',
      '<strong>De relance</strong> — o que vem por aí e quanto falta, juntos.',
      '<strong>Nada fica de fora</strong> — todas as calculadoras, o sol e a lua.',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Em casa no seu Mac.',
    lede: 'Um verdadeiro app para Mac, e não um app de iPad numa janela: os seus eventos, todas as calculadoras, o sol e a lua em uma só janela — sincronizados com o seu iPhone pelo iCloud.',
    alt: 'Timity em um MacBook: uma barra lateral com Eventos, as calculadoras e Astronomia, a lista de eventos com dois cartões fixados e um campo de busca, e a contagem regressiva ao vivo para uma viagem a Lisboa.',
    points: [
      '<strong>Na barra de menus</strong> — as suas próximas contagens regressivas, a um clique.',
      '<strong>Feito para o teclado</strong> — teclas de seta para percorrer os eventos, ⌘F para buscar, ⌘N para um novo.',
      '<strong>Widgets na mesa</strong> — e eventos em janelas próprias, com Desfazer.',
    ],
  },

  privacy: {
    eyebrow: 'Privacidade',
    title: 'Os seus momentos continuam seus.',
    lede: 'O Timity não tem conta nem servidor próprio. Os seus eventos ficam nos seus dispositivos e no seu iCloud privado — ninguém mais pode lê-los, nem nós.',
    pillars: [
      { title: 'Sem conta', body: 'Sem cadastro, sem e-mail, sem senha. Abra o app e comece a contar.' },
      { title: 'Só o seu iCloud', body: 'A sincronização passa pelo seu banco de dados privado do iCloud, que só você pode ler. Ou desative-a.' },
      { title: 'Sem anúncios, sem rastreamento', body: 'Sem análises, sem publicidade e sem código de terceiros que colete dados.' },
    ],
    link: 'Ler a Política de Privacidade',
  },

  support: {
    eyebrow: 'Gratuito',
    title: 'Todos os recursos. De graça.',
    lede: 'O Timity é totalmente gratuito: todos os recursos e todos os ícones do app, sem compras dentro do app, sem paywall e sem anúncios. Escolha o ícone de que você mais gosta.',
    iconsLabel: 'Ícones do app',
    themes: { classic: 'Clássico', sunrise: 'Nascer do sol', lagoon: 'Lagoa', forest: 'Floresta', rose: 'Rosa', midnight: 'Meia-noite', ember: 'Brasa' },
    note: 'Todos os ícones são gratuitos para todos, cada um combinado com a sua própria cor de destaque.',
  },

  cta: {
    iconAlt: 'Ícone do app Timity',
    title: 'Faça cada momento valer.',
    lede: 'O Timity é gratuito na App Store para iPhone, iPad, Mac e Apple Watch.',
    meta: 'Requer iOS 27 ou macOS 27 ou posterior · Disponível em 11 idiomas',
  },

  footer: {
    label: 'Informações legais e contato',
    versions: 'Histórico de versões',
    privacy: 'Política de Privacidade',
    imprint: 'Aviso legal',
    terms: 'Termos de Uso (EULA padrão da Apple)',
    feedback: 'Enviar feedback',
    source: 'Código aberto',
    disclaimer:
      'Apple, o logotipo da Apple, Apple Watch, iPad, iPhone, Mac, macOS, iCloud, Siri e App Store são marcas comerciais da Apple Inc., registradas nos EUA e em outros países.',
  },

  versions: {
    title: 'Histórico de versões',
    lede: 'As novidades de cada versão do Timity na App Store.',
    description: 'Todas as versões do Timity lançadas na App Store desde 2011 e o que cada uma trouxe — para iPhone, iPad, Mac e Apple Watch.',
    version: 'Versão',
  },

  legal: {
    lastUpdated: 'Data de vigência',
    contents: 'Índice',
    otherLanguages: 'Também disponível em',
    privacyTitle: 'Política de Privacidade',
    privacyDescription: 'Como o Timity trata os seus dados: sem conta, sem servidor próprio, sem rastreamento. Os eventos ficam nos seus dispositivos e no seu iCloud privado.',
    imprintTitle: 'Aviso legal (Impressum)',
    imprintDescription: 'Aviso legal (Impressum) do Timity: informações do provedor nos termos do § 5 da DDG.',
  },
};
