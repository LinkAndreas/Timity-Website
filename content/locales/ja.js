// Japanese copy. Keys mirror en.js exactly (checked at build time). Polite です/ます register as in the app; Japanese punctuation (、。「」).
// Strings may contain inline HTML. Feature and calculator names use the app's own wording.

export default {
  meta: {
    title: 'Timity — iPhone、iPad、Mac、Apple Watch向けのカウントダウンと時間計算ツール',
    alternateName: 'Timity：カウントダウンと経過日数',
    description:
      '誕生日や旅行、期限までをカウントダウンし、過ぎた出来事からどれくらい経ったかも確認できます。時間にまつわる日常の疑問に答える14の計算ツール、世界中の日の出・日の入りと月、ウィジェット、Mac、Apple Watchに対応。無料、アカウント不要です。',
    ogTitle: 'Timity — すべての瞬間を、カウント。',
    ogDescription: '時間に関するあらゆる疑問に答えるカウントダウン、カウントアップ、計算ツール。iPhone、iPad、Mac、Apple Watchで。',
    ogImageAlt: 'TimityのAppアイコン（オレンジの背景にカウントダウンのリング）と、「Timity すべての瞬間を、カウント。」という言葉。',
  },

  common: {
    skip: 'コンテンツへスキップ',
    backToTop: 'Timity、ページの先頭へ戻る',
    sections: 'セクション',
    download: 'ダウンロード',
    appStoreBadge: 'App Storeからダウンロード',
    language: '言語',
    chooseLanguage: '言語を選択',
    home: 'ホーム',
    themeToDark: 'ダークモードに切り替える',
    themeToLight: 'ライトモードに切り替える',
  },

  nav: {
    events: 'カウントダウン',
    calculators: '計算ツール',
    sun: '太陽と月',
    everywhere: 'ウィジェットとWatch',
    privacy: 'プライバシー',
  },

  hero: {
    eyebrow: 'iPhone、iPad、Mac、Apple Watch向けTimity',
    title: 'すべての瞬間を、<br /><span class="hero__title-glow">カウント。</span>',
    lede: '誕生日、旅行、試験など、これから来る日までをカウントダウン。過ぎた日からどれくらい経ったかもわかります。さらに、時間に関するあらゆる疑問に答える計算ツールと、どこにいても確認できる太陽と月の情報も。',
    secondary: 'カウントダウンを作る',
    meta: '無料 · アカウント不要 · 広告なし',
    phoneAlt: 'iPhoneのTimity：リスボン旅行までのリアルタイムのカウントダウン。あと12日で、週、日、時間、分、秒に分けて表示され、待ち時間の84%が経過しています。',
    liveLabel: '新年まで',
    liveDays: { one: '日', other: '日' },
    cards: {
      birthday: { title: 'お母さんの誕生日', unit: { one: '日後', other: '日後' } },
      smokeFree: { title: '禁煙', unit: { one: '日前', other: '日前' } },
    },
  },

  units: {
    week: { one: '週', other: '週' },
    day: { one: '日', other: '日' },
    hour: { one: '時間', other: '時間' },
    minute: { one: '分', other: '分' },
    second: { one: '秒', other: '秒' },
  },

  glance: {
    label: 'Timityの概要',
    calculators: '計算ツール（それぞれが1つの疑問に答えます）',
    languages: '言語：English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: 'デバイスで同期：iPhone、iPad、Mac、Apple Watch',
    accounts: 'アカウント・広告・トラッカー',
  },

  events: {
    eyebrow: 'カウントダウン',
    title: '大切な日を、<br class="br-lg" />いつも目の前に。',
    lede: '誕生日、旅行、試験、記念日。Timityはその日までの日数や、その日からの日数を数えます。日単位でも、秒単位のリアルタイムでも。',
    ticks: [
      '<strong>カウントダウンもカウントアップも</strong>。これから来る日まで、または禁煙を始めた日のように過ぎた日から数えます。',
      '<strong>毎日から毎年まで繰り返し</strong>に対応。中国暦、ユダヤ暦、イスラム暦にも対応しているので、旧暦の誕生日や祝祭日も正しい日になります。',
      '<strong>自分だけのイベントに</strong>。カラーとシンボル、写真、メモ、チェックリスト、進捗バー、リマインダー、リストを設定できます。特に大切なものはピンで固定できます。',
      '<strong>日付のあらゆる情報</strong>。曜日と週番号に加え、誕生日や記念日では最初の日からの正確な経過時間を年から秒まで表示します。',
    ],
    alt: 'Timityのイベントリスト：リスボン旅行とお母さんの誕生日の固定されたカード、その下に今後と過去のイベントが、それぞれ残り日数または経過日数とともに表示されています。',
  },

  tryit: {
    eyebrow: '試してみる',
    title: 'あなたのカウントダウンを、<br class="br-lg" />ここで。',
    lede: '日付を選んで、時間が刻まれていく様子を見てみてください。Timityと同じ表示を、少し小さくしたものです。Appでは、ホーム画面やロック画面、手首の上に表示されます。',
    nameLabel: 'イベント',
    namePlaceholder: 'マイイベント',
    dateLabel: '日付',
    presetsLabel: 'アイデア',
    presets: { newYear: '新年', christmas: 'クリスマス', summer: '夏', weekend: '週末' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: 'カラー',
    colors: { lagoon: 'ラグーン', sunrise: 'サンライズ', blossom: 'ブロッサム', aurora: 'オーロラ', ember: 'エンバー', nightfall: 'ナイトフォール' },
    toGo: { one: '日後', other: '日後' },
    ago: { one: '日前', other: '日前' },
    today: '今日がその日です！',
    alsoLabel: 'つまり',
    workdays: { one: '{n}営業日（月曜日〜金曜日）', other: '{n}営業日（月曜日〜金曜日）' },
    weekends: { one: '週末{n}回', other: '週末{n}回' },
    heartbeats: '心拍約{n}回',
    fineprint: 'ここでの営業日には祝日が考慮されていません。Timityでは、お住まいの地域の祝日が考慮されます。',
  },

  calculators: {
    eyebrow: '計算ツール',
    title: '時間に関するあらゆる疑問に、<br class="br-lg" />計算ツールを。',
    lede: '数式も、覚える設定もありません。各計算ツールが1つの疑問に答えます。知りたいことに合ったツールを選べば、入力しながら答えがわかります。',
    groups: [
      {
        title: '日付と期限',
        items: [
          ['期間', 'ある日付から別の日付まではどれくらい？'],
          ['日付を求める', '今日から90日後は何日？'],
          ['営業日', '期限まであと何営業日？'],
          ['連休プランナー', 'どこで休めば一番長く休める？'],
          ['週番号', '今日は年の第何週？'],
          ['暦の変換', 'ユダヤ暦やイスラム暦では何日？'],
        ],
      },
      {
        title: '時間とタイムゾーン',
        items: [
          ['時間を合計', '時間を合計すると？'],
          ['勤務時間', '何時間働いて、いくら稼いだ？'],
          ['タイムゾーン', '海外の友達のところは今何時？'],
          ['到着時刻', '現地時刻で何時に着く？'],
          ['就寝時刻', '今夜は何時に寝ればいい？'],
        ],
      },
      {
        title: 'あなたと家族',
        items: [
          ['正確な年齢', '自分は正確に何歳何日？'],
          ['節目', '生まれて10,000日目はいつ？'],
          ['人生の週', 'これまで何週間生きてきた？'],
        ],
      },
    ],
    listAlt: 'Timityの計算ツール：「日付と期限」と「時間とタイムゾーン」に分類された計算ツールが、それぞれが答える疑問とともに表示されています。',
    alt: 'Timityの「期間」：2026年10月13日から11月13日までは31日。4週間と3日、または745時間でもあります。',
  },

  sun: {
    eyebrow: '太陽と月',
    title: 'ゴールデンアワーを逃さずに。',
    lede: '日の出、日の入り、ゴールデンアワーとブルーアワー、薄明、そして月。現在地でも、選んだ任意の都市でも、それぞれのタイムゾーンで表示します。写真散歩にも、出勤前のランニングにも、ベランダで過ごす夕暮れにも。',
    ticks: [
      '<strong>1日の太陽の軌道</strong>を、現在の高度や日照時間の増減とともに表示します。',
      '<strong>月の情報も</strong>。今日の月相、1か月分の満ち欠け、月の出と月の入り、今年の満月がわかります。',
      '<strong>世界中のどの都市でも</strong>、その都市のタイムゾーンで。次の旅行先の夕日の時刻を家にいながら計画できます。',
      '<strong>ホーム画面</strong>のウィジェットや、Apple Watchでも。',
    ],
    alt: 'Timityの「太陽」タブ（リスボン）：1日の太陽の軌道、日の出7:42、日の入り19:02、日照時間11時間20分、ゴールデンアワーとブルーアワー。',
  },

  everywhere: {
    eyebrow: 'どこでも',
    title: 'Appを開かなくても、<br class="br-lg" />あと何日かわかる。',
    lede: 'Timityは、目を向けるところにカウントダウンを表示します。そして、あなた自身のiCloudを通じてデバイス間で同期します。',
    cards: [
      { title: 'ウィジェット', body: '次のイベント、固定したイベント、またはリスト全体を、ホーム画面やMacのデスクトップに。サイズは小、中、大から選べます。' },
      { title: 'ロック画面と文字盤', body: '手首やロック画面をちらっと見るだけで残り日数がわかり、その日が近づくにつれてリングが満ちていきます。' },
      { title: 'ライブアクティビティ', body: '最後の数時間を、ロック画面とDynamic Islandでリアルタイムにカウントダウンします。' },
      { title: 'Apple Watch App', body: 'イベントを手首の上に。その場で新しいイベントを追加したり、古いイベントを削除したりできます。' },
      { title: 'Siriとショートカット', body: 'イベントまであとどれくらいかを尋ねたり、音声でイベントを追加したり、自分のショートカットに組み込んだりできます。' },
      { title: 'コントロールセンターとSpotlight', body: 'コントロールセンターからイベントを追加し、iPhoneの検索でどのイベントでも見つけられます。' },
    ],
    widgetDays: { one: '日', other: '日' },
    widgetTitle: 'リスボン旅行',
    widgetDate: '10月25日(日)',
    liveTitle: 'コンサート',
    liveIn: '開始まで',
  },

  details: {
    eyebrow: '細部へのこだわり',
    title: 'すばやく入力。<br class="br-lg" />見た目も美しく。',
    cards: [
      { title: '入力するだけ', body: '「3月3日はお母さんの誕生日」と入力すると、Timityがタイトル、日付、繰り返し、カラー、シンボルを入力します。' },
      { title: 'まとめて読み込み', body: '「連絡先」から誕生日と記念日を、「カレンダー」からイベントを、さらに多くの国の祝日を読み込めます。' },
      { title: '用意済みのイベント', body: '大晦日、給料日、週末、夏、次の祝日。これらは自動的に最新の状態に保たれます。' },
      { title: '自分好みのリマインダー', body: '数日前、当日、またはその瞬間にお知らせ。1,000日などの節目にも通知します。' },
      { title: 'カウントダウンを共有', body: 'どのイベントも美しいカードにして友達に送ったり、イベント自体を共有して追加してもらったりできます。' },
      { title: '1年の振り返り', body: '1年のイベントを振り返りましょう。何をカウントダウンしてきたか、どれくらい続けてきたかがわかります。' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'すべての瞬間に、ゆとりを。',
    lede: 'iPadでは、1つのサイドバーからイベント、すべての計算ツール、太陽と月へ移動でき、リストとカウントダウンを並べて表示できます。',
    alt: 'iPadのTimity：「イベント」「計算」「太陽」「設定」のあるサイドバー、イベントのリスト、チェックリスト付きのリスボン旅行までのリアルタイムのカウントダウン。',
    points: [
      '<strong>3カラム表示</strong>。サイドバー、リスト、カウントダウンを同時に。',
      '<strong>すべての計算ツール</strong>に、サイドバーからワンタップで。',
      '<strong>キーボードショートカット</strong>で、新規イベント、検索などをすばやく。',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: '広げれば、全体が見える。',
    lede: '閉じれば、外出先でさっと確認。開けば、これからの予定と残り時間がすべて目の前に。',
    alt: '開いた状態のiPhone DuoのTimity：左側に2枚の固定されたカードのあるイベントのリスト、右側にリスボン旅行までのリアルタイムのカウントダウン。',
    points: [
      '<strong>外出先で</strong>。片手で次のカウントダウンを確認。',
      '<strong>ひと目で</strong>。これからの予定と残り時間を一緒に。',
      '<strong>すべてそろう</strong>。すべての計算ツール、太陽と月も。',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Macにぴったりなじむ。',
    lede: 'ウインドウで動くiPad Appではなく、本物のMac App。イベント、すべての計算ツール、太陽と月を1つのウインドウで扱え、iCloudでiPhoneと同期します。',
    alt: 'MacBookのTimity：「イベント」、計算ツール、「天文」のあるサイドバー、2枚の固定されたカードと検索フィールドのあるイベントのリスト、リスボン旅行までのリアルタイムのカウントダウン。',
    points: [
      '<strong>メニューバーに</strong>。次のカウントダウンにワンクリックで。',
      '<strong>キーボードに最適化</strong>。矢印キーでイベントを移動、⌘Fで検索、⌘Nで新規作成。',
      '<strong>デスクトップにウィジェット</strong>。イベントを個別のウインドウで開くこともでき、操作は取り消せます。',
    ],
  },

  privacy: {
    eyebrow: 'プライバシー',
    title: 'あなたの瞬間は、あなただけのもの。',
    lede: 'Timityにはアカウントも独自のサーバーもありません。イベントはあなたのデバイスとプライベートなiCloudに保存され、私たちを含め、ほかの誰も読み取ることはできません。',
    pillars: [
      { title: 'アカウント不要', body: '登録も、メールアドレスも、パスワードも不要。Appを開いてすぐにカウントを始められます。' },
      { title: 'あなたのiCloudだけ', body: '同期は、あなただけが読み取れるプライベートなiCloudデータベースを通じて行われます。オフにすることもできます。' },
      { title: '広告もトラッキングもなし', body: '分析も広告も、データを収集する第三者のコードも一切ありません。' },
    ],
    link: 'プライバシーポリシーを読む',
  },

  support: {
    eyebrow: '無料',
    title: 'すべての機能が無料。',
    lede: 'Timityは完全に無料です。すべての機能とすべてのAppアイコンが使え、App内課金も、ペイウォールも、広告もありません。好きなアイコンを選んでください。',
    iconsLabel: 'Appアイコン',
    themes: { classic: 'クラシック', sunrise: 'サンライズ', lagoon: 'ラグーン', forest: 'フォレスト', rose: 'ローズ', midnight: 'ミッドナイト', ember: 'エンバー' },
    note: 'すべてのアイコンを誰でも無料で使え、それぞれに合ったアクセントカラーが設定されます。',
  },

  cta: {
    iconAlt: 'TimityのAppアイコン',
    title: 'すべての瞬間を、大切に。',
    lede: 'Timityは、iPhone、iPad、Mac、Apple Watch向けにApp Storeで無料で配信中です。',
    meta: 'iOS 27またはmacOS 27以降が必要 · 11言語に対応',
  },

  footer: {
    label: '法的情報とお問い合わせ',
    versions: 'バージョン履歴',
    privacy: 'プライバシーポリシー',
    imprint: '法的表示',
    terms: '利用規約（Appleの標準EULA）',
    feedback: 'フィードバックを送信',
    source: 'オープンソース',
    disclaimer:
      'Apple、Appleのロゴ、Apple Watch、iPad、iPhone、Mac、macOS、iCloud、Siri、App Storeは、米国およびその他の国や地域で登録されたApple Inc.の商標です。',
  },

  versions: {
    title: 'バージョン履歴',
    lede: 'App StoreのTimityの各バージョンの新機能。',
    description: '2011年以降のApp StoreでのTimityの全リリースと、それぞれの新機能。iPhone、iPad、Mac、Apple Watch向け。',
    version: 'バージョン',
  },

  legal: {
    lastUpdated: '施行日',
    contents: '目次',
    otherLanguages: 'ほかの言語',
    privacyTitle: 'プライバシーポリシー',
    privacyDescription: 'Timityによるデータの取り扱い：アカウントも独自のサーバーもトラッキングもありません。イベントはあなたのデバイスとプライベートなiCloudに保存されます。',
    imprintTitle: '法的表示（Impressum）',
    imprintDescription: 'Timityの法的表示（Impressum）：ドイツデジタルサービス法（DDG）第5条に基づく提供者情報。',
  },
};
