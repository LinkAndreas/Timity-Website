// Simplified Chinese copy. Keys mirror en.js exactly (checked at build time). Uses "你", as the app does.

export default {
  meta: {
    title: 'Timity — 适用于 iPhone、iPad、Mac 和 Apple Watch 的倒计时与时间计算器',
    alternateName: 'Timity：倒计时与已过天数',
    description:
      '为生日、旅行和截止日期倒计时，并查看重要时刻已过去多久。14 款计算器解答日常时间问题，随处查看太阳和月亮，还有小组件、Mac 和 Apple Watch。免费，无需账户。',
    ogTitle: 'Timity — 每一刻，都算数',
    ogDescription: '倒计时、正计时和计算器，解答所有关于时间的问题，适用于 iPhone、iPad、Mac 和 Apple Watch。',
    ogImageAlt: 'Timity App 图标：橙色背景上的倒计时圆环，配有文字“Timity，每一刻，都算数”。',
  },

  common: {
    skip: '跳到内容',
    backToTop: 'Timity，返回顶部',
    sections: '栏目',
    download: '下载',
    appStoreBadge: '在 App Store 下载',
    language: '语言',
    chooseLanguage: '选择语言',
    home: '首页',
    themeToDark: '切换到深色外观',
    themeToLight: '切换到浅色外观',
  },

  nav: {
    events: '倒计时',
    calculators: '计算器',
    sun: '太阳与月亮',
    everywhere: '小组件与手表',
    privacy: '隐私',
  },

  hero: {
    eyebrow: '适用于 iPhone、iPad、Mac 和 Apple Watch 的 Timity',
    title: '每一刻，<br /><span class="hero__title-glow">都算数。</span>',
    lede: '为即将到来的日子倒计时，比如生日、旅行、考试，并查看已过去的日子过了多久。另有计算器解答所有关于时间的问题，无论你身在何处，都能查看太阳和月亮。',
    secondary: '创建倒计时',
    meta: '免费 · 无需账户 · 无广告',
    phoneAlt: 'iPhone 上的 Timity：里斯本之旅的实时倒计时，还有 12 天，细分为周、天、小时、分钟和秒，等待已过去 84%。',
    liveLabel: '距新年还有',
    liveDays: { one: '天', other: '天' },
    cards: {
      birthday: { title: '妈妈的生日', unit: { one: '天后', other: '天后' } },
      smokeFree: { title: '戒烟', unit: { one: '天前', other: '天前' } },
    },
  },

  units: {
    week: { one: '周', other: '周' },
    day: { one: '天', other: '天' },
    hour: { one: '小时', other: '小时' },
    minute: { one: '分钟', other: '分钟' },
    second: { one: '秒', other: '秒' },
  },

  glance: {
    label: 'Timity 概览',
    calculators: '款计算器，每款解答一个问题',
    languages: '种语言：English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: '种设备同步：iPhone、iPad、Mac、Apple Watch',
    accounts: '账户、广告或跟踪器',
  },

  events: {
    eyebrow: '倒计时',
    title: '重要的日子，<br class="br-lg" />始终在眼前。',
    lede: '生日、旅行、考试、纪念日：Timity 计算距离每个日子还有多少天，或已过去多少天。按天计算，或实时精确到秒。',
    ticks: [
      '<strong>倒计时或正计时</strong>：计算到未来的某个日期，或从过去的某个日期算起，比如你戒烟的那天。',
      '<strong>从每天到每年重复</strong>，甚至支持农历、希伯来历和伊斯兰历，让农历生日和节日落在正确的日子。',
      '<strong>打造专属于你的事件</strong>：颜色和符号、照片、备注、清单、进度条、提醒和列表。将最重要的事件置顶。',
      '<strong>日期的每个细节</strong>：星期几、第几周；生日或纪念日还会显示自第一次以来的确切时间，从年精确到秒。',
    ],
    alt: 'Timity 中的事件列表：里斯本之旅和妈妈生日的置顶卡片，下方是即将到来和过去的事件，每个都显示还有多少天或已过去多少天。',
  },

  tryit: {
    eyebrow: '试试看',
    title: '你的倒计时，<br class="br-lg" />就在这里。',
    lede: '选取一个日期，看时间流逝，和 Timity 中的显示方式一样，只是更小。在 App 中，它可以出现在你的主屏幕、锁定屏幕和手腕上。',
    nameLabel: '事件',
    namePlaceholder: '我的事件',
    dateLabel: '日期',
    presetsLabel: '灵感',
    presets: { newYear: '新年', christmas: '圣诞节', summer: '夏天', weekend: '周末' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: '颜色',
    colors: { lagoon: '潟湖', sunrise: '日出', blossom: '花开', aurora: '极光', ember: '余烬', nightfall: '暮色' },
    toGo: { one: '天后', other: '天后' },
    ago: { one: '天前', other: '天前' },
    today: '就是今天！',
    alsoLabel: '这也相当于',
    workdays: { one: '{n} 个工作日（周一至周五）', other: '{n} 个工作日（周一至周五）' },
    weekends: { one: '{n} 个周末', other: '{n} 个周末' },
    heartbeats: '约 {n} 次心跳',
    fineprint: '此处的工作日不排除公共假日。在 Timity 中会排除，并按你所在的地区计算。',
  },

  calculators: {
    eyebrow: '计算器',
    title: '每个时间问题，<br class="br-lg" />都有一款计算器。',
    lede: '无需公式，无需学习设置。每款计算器解答一个问题：选择你要问的，边输入边得到答案。',
    groups: [
      {
        title: '日期与截止日期',
        items: [
          ['时间间隔', '两个日期之间相隔多久？'],
          ['查找日期', '从今天起 90 天后是哪一天？'],
          ['工作日', '距离截止日期还有多少个工作日？'],
          ['拼假', '请哪几天假能休最长的假期？'],
          ['周数', '现在是一年中的第几周？'],
          ['历法转换', '希伯来历或伊斯兰历中是哪一天？'],
        ],
      },
      {
        title: '时长与时区',
        items: [
          ['累计时长', '我的时间加起来是多少？'],
          ['工作时间', '我工作了多久，挣了多少？'],
          ['时区', '国外的朋友那里现在几点？'],
          ['航班到达', '按当地时间我何时降落？'],
          ['就寝时间', '我今晚该几点上床？'],
        ],
      },
      {
        title: '你与家人',
        items: [
          ['精确年龄', '精确到天，我几岁了？'],
          ['里程碑', '我什么时候满 10,000 天？'],
          ['人生周历', '我已经活了多少周？'],
        ],
      },
    ],
    listAlt: 'Timity 中的计算：计算器分为“日期与截止日期”和“时长与时区”两组，每款都标有它解答的问题。',
    alt: 'Timity 中的时间间隔：2026 年 10 月 13 日到 11 月 13 日相隔 31 天，也就是 4 周零 3 天，或 745 小时。',
  },

  sun: {
    eyebrow: '太阳与月亮',
    title: '捕捉黄金时刻。',
    lede: '日出、日落、黄金时刻、蓝调时刻和晨昏蒙影，还有月亮，适用于你所在的地方或你选择的任何城市，各按其所在时区显示。无论是外出拍照、上班前跑步，还是傍晚在阳台小坐。',
    ticks: [
      '<strong>太阳一天的轨迹</strong>，显示此刻的太阳高度，以及日照时长增加或减少了多少。',
      '<strong>还有月亮</strong>：今天的月相、一个月的月相、月出和月落，以及全年的满月。',
      '<strong>世界上任何城市</strong>，按其所在时区显示：在家就能规划下一次旅行的日落。',
      '<strong>以小组件显示在主屏幕上</strong>，也可以在 Apple Watch 上查看。',
    ],
    alt: 'Timity 中里斯本的“太阳”标签页：太阳一天的轨迹，日出 7:42，日落 19:02，日照 11 小时 20 分钟，以及黄金时刻和蓝调时刻。',
  },

  everywhere: {
    eyebrow: '随处可见',
    title: '无需打开 App，<br class="br-lg" />也知道还有多久。',
    lede: 'Timity 将你的倒计时放在你目光所及之处，并通过你自己的 iCloud 在你的设备之间保持同步。',
    cards: [
      { title: '小组件', body: '在主屏幕和 Mac 桌面上显示你的下一个事件、某个置顶事件或整个列表，有小、中、大三种尺寸。' },
      { title: '锁定屏幕与表盘', body: '看一眼手腕或锁定屏幕就知道还有多少天，圆环会随着日子临近逐渐填满。' },
      { title: '实时活动', body: '最后几个小时会在锁定屏幕和灵动岛上实时倒计时。' },
      { title: 'Apple Watch App', body: '你的事件就在手腕上。直接在手表上添加新事件、删除旧事件。' },
      { title: 'Siri 与快捷指令', body: '询问距离某个事件还有多久，用语音添加事件，或将它加入你自己的快捷指令。' },
      { title: '控制中心与聚焦', body: '从控制中心添加事件，并在 iPhone 上搜索找到任意事件。' },
    ],
    widgetDays: { one: '天', other: '天' },
    widgetTitle: '里斯本之旅',
    widgetDate: '10 月 25 日 周日',
    liveTitle: '演唱会',
    liveIn: '距开始',
  },

  details: {
    eyebrow: '贴心细节',
    title: '填写快捷，<br class="br-lg" />赏心悦目。',
    cards: [
      { title: '直接输入', body: '输入“3 月 3 日妈妈生日”，Timity 就会填写标题、日期、重复方式、颜色和符号。' },
      { title: '一次导入', body: '从通讯录导入生日和纪念日，从日历导入事件，还有许多国家和地区的公共假日。' },
      { title: '现成的事件', body: '跨年夜、发薪日、周末、夏天或下一个公共假日：它们会自动保持更新。' },
      { title: '按你的方式提醒', body: '提前几天、当天或事件发生时收到提醒，还有 1,000 天这样的里程碑提醒。' },
      { title: '共享倒计时', body: '将任意事件的精美卡片发送给朋友，或直接共享事件让他们添加。' },
      { title: '你的年度回顾', body: '回顾一年中的时刻：你曾为什么倒计时，又坚持了多久。' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: '每个时刻都有空间。',
    lede: '在 iPad 上，一个边栏就能带你去任何地方：你的事件、每款计算器、太阳和月亮，列表和倒计时并排显示。',
    alt: 'iPad 上的 Timity：包含“事件”“计算”“太阳”和“设置”的边栏、事件列表，以及里斯本之旅的实时倒计时和清单。',
    points: [
      '<strong>三栏布局</strong>：边栏、列表和倒计时同时显示。',
      '<strong>每款计算器</strong>在边栏中轻点一下即可打开。',
      '<strong>键盘快捷键</strong>：新建事件、搜索等。',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: '展开，看到更多。',
    lede: '合上时，随时随地快速查看。展开后，所有即将到来的事件和剩余时间都一览无余。',
    alt: '展开的 iPhone Duo 上的 Timity：左侧是带两张置顶卡片的事件列表，右侧是里斯本之旅的实时倒计时。',
    points: [
      '<strong>随时随地</strong>：单手查看你的下一个倒计时。',
      '<strong>一目了然</strong>：即将到来的事件和剩余时间同时呈现。',
      '<strong>一应俱全</strong>：每款计算器、太阳和月亮。',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: '在 Mac 上得心应手。',
    lede: '真正的 Mac App，而不是窗口中的 iPad App：你的事件、每款计算器、太阳和月亮都在一个窗口中，并通过 iCloud 与你的 iPhone 同步。',
    alt: 'MacBook 上的 Timity：包含“事件”、计算器和“天文”的边栏，带两张置顶卡片和搜索栏的事件列表，以及里斯本之旅的实时倒计时。',
    points: [
      '<strong>位于菜单栏</strong>：你接下来的倒计时，点按一下即可查看。',
      '<strong>专为键盘打造</strong>：用方向键浏览事件，按 ⌘F 搜索，按 ⌘N 新建事件。',
      '<strong>桌面小组件</strong>：还可在独立窗口中打开事件，并支持撤销。',
    ],
  },

  privacy: {
    eyebrow: '隐私',
    title: '你的时刻只属于你。',
    lede: 'Timity 没有账户，也没有自己的服务器。你的事件保存在你的设备和你的私人 iCloud 中，其他人都无法读取，包括我们。',
    pillars: [
      { title: '无需账户', body: '无需注册、电子邮件或密码。打开 App 即可开始计时。' },
      { title: '仅限你的 iCloud', body: '同步通过你的私人 iCloud 数据库进行，只有你能读取。你也可以将其关闭。' },
      { title: '无广告，无跟踪', body: '没有分析工具、没有广告，也没有收集数据的第三方代码。' },
    ],
    link: '阅读隐私政策',
  },

  support: {
    eyebrow: '免费',
    title: '所有功能，全部免费。',
    lede: 'Timity 完全免费：所有功能和所有 App 图标，没有 App 内购买、没有付费墙，也没有广告。选一个你最喜欢的图标吧。',
    iconsLabel: 'App 图标',
    themes: { classic: '经典', sunrise: '日出', lagoon: '潟湖', forest: '森林', rose: '玫瑰', midnight: '午夜', ember: '余烬' },
    note: '每个图标对所有人免费，并各自搭配专属色调。',
  },

  cta: {
    iconAlt: 'Timity App 图标',
    title: '让每个时刻都有意义。',
    lede: 'Timity 可在 App Store 免费下载，适用于 iPhone、iPad、Mac 和 Apple Watch。',
    meta: '需要 iOS 27 或 macOS 27 或更高版本 · 支持 11 种语言',
  },

  footer: {
    label: '法律信息与联系方式',
    versions: '版本历史',
    privacy: '隐私政策',
    imprint: '法律声明',
    terms: '使用条款（Apple 标准 EULA）',
    feedback: '发送反馈',
    source: '开源',
    disclaimer:
      'Apple、Apple 标志、Apple Watch、iPad、iPhone、Mac、macOS、iCloud、Siri 和 App Store 是 Apple Inc. 在美国和其他国家和地区注册的商标。',
  },

  versions: {
    title: '版本历史',
    lede: 'App Store 上每个 Timity 版本的新功能。',
    description: '自 2011 年以来 App Store 上每个 Timity 版本及其带来的内容，适用于 iPhone、iPad、Mac 和 Apple Watch。',
    version: '版本',
  },

  legal: {
    lastUpdated: '生效日期',
    contents: '目录',
    otherLanguages: '其他语言版本',
    privacyTitle: '隐私政策',
    privacyDescription: 'Timity 如何处理你的数据：无账户、无自有服务器、无跟踪。事件保留在你的设备和你的私人 iCloud 中。',
    imprintTitle: '法律声明（Impressum）',
    imprintDescription: 'Timity 的法律声明（Impressum）：依据德国《数字服务法》（DDG）第 5 条提供的服务提供者信息。',
  },
};
