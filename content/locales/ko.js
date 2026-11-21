// Korean copy. Keys mirror en.js exactly (checked at build time). Informal polite style (해요체: -요/-세요).

export default {
  meta: {
    title: 'Timity — iPhone, iPad, Mac 및 Apple Watch용 카운트다운 및 시간 계산기',
    alternateName: 'Timity: 카운트다운 및 D-Day',
    description:
      '생일, 여행, 마감일까지 카운트다운하고, 지나간 순간 이후 얼마나 지났는지 확인하세요. 시간에 관한 일상적인 질문을 위한 14가지 계산기, 전 세계 어디서나 해와 달, 위젯, Mac 및 Apple Watch. 무료이며 계정이 필요 없어요.',
    ogTitle: 'Timity — 모든 순간을 세어 드려요',
    ogDescription: '시간에 관한 모든 질문을 위한 카운트다운, 카운트업 및 계산기 — iPhone, iPad, Mac 및 Apple Watch에서.',
    ogImageAlt: 'Timity 앱 아이콘(주황색 바탕의 카운트다운 링)과 함께 쓰인 문구: Timity, Every moment, counted.',
  },

  common: {
    skip: '본문으로 건너뛰기',
    backToTop: 'Timity, 맨 위로',
    sections: '섹션',
    download: '다운로드',
    appStoreBadge: 'App Store에서 다운로드하기',
    language: '언어',
    chooseLanguage: '언어 선택',
    home: '홈',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
  },

  nav: {
    events: '카운트다운',
    calculators: '계산기',
    sun: '해와 달',
    everywhere: '위젯 및 Watch',
    privacy: '개인정보 보호',
  },

  hero: {
    eyebrow: 'iPhone, iPad, Mac &amp; Apple Watch용 Timity',
    title: '모든 순간을,<br /><span class="hero__title-glow">세어 드려요.</span>',
    lede: '생일, 여행, 시험 등 다가오는 날까지 카운트다운하고, 지나간 날 이후 얼마나 지났는지 확인하세요. 시간에 관한 모든 질문을 위한 계산기와, 어디에 있든 해와 달의 정보도 함께 제공해요.',
    secondary: '카운트다운 만들기',
    meta: '무료 · 계정 없음 · 광고 없음',
    phoneAlt: 'iPhone의 Timity: 리스본 여행까지의 실시간 카운트다운. 12일 남았으며 주, 일, 시간, 분, 초로 나누어 표시되고, 기다림의 84%가 지났어요.',
    liveLabel: '새해까지',
    liveDays: { one: '일', other: '일' },
    cards: {
      birthday: { title: '엄마 생일', unit: { one: '일 남음', other: '일 남음' } },
      smokeFree: { title: '금연', unit: { one: '일 전', other: '일 전' } },
    },
  },

  units: {
    week: { one: '주', other: '주' },
    day: { one: '일', other: '일' },
    hour: { one: '시간', other: '시간' },
    minute: { one: '분', other: '분' },
    second: { one: '초', other: '초' },
  },

  glance: {
    label: '한눈에 보는 Timity',
    calculators: '가지 계산기, 각각 하나의 질문에 답해요',
    languages: '개 언어: English, Deutsch, Español, Français, Italiano, Português, Nederlands, 日本語, 한국어, 简体中文, Русский',
    devices: '가지 기기에서 동기화: iPhone, iPad, Mac, Apple Watch',
    accounts: '개의 계정, 광고, 추적기',
  },

  events: {
    eyebrow: '카운트다운',
    title: '소중한 날짜를,<br class="br-lg" /> 언제나 한눈에.',
    lede: '생일, 여행, 시험, 기념일 — Timity가 각 날짜까지 남은 일수나 그날 이후 지난 일수를 세요. 하루 단위로, 또는 초 단위까지 실시간으로.',
    ticks: [
      '<strong>카운트다운 또는 카운트업</strong> — 다가오는 날짜까지, 또는 담배를 끊은 날처럼 지나간 날짜 이후부터.',
      '<strong>매일부터 매년까지 반복</strong>되며, 중국력, 히브리력, 이슬람력도 지원하므로 음력 생일과 명절이 올바른 날짜에 표시돼요.',
      '<strong>나만의 이벤트로 꾸미기</strong> — 색상과 기호, 사진, 메모, 체크리스트, 진행률 막대, 알림 및 목록. 가장 중요한 이벤트는 고정하세요.',
      '<strong>날짜의 모든 세부사항</strong> — 요일과 주차, 그리고 생일이나 기념일이라면 처음 그날 이후 정확히 얼마나 지났는지 연 단위부터 초 단위까지.',
    ],
    alt: 'Timity의 이벤트 목록: 리스본 여행과 엄마 생일의 고정된 카드, 그 아래 다가오는 이벤트와 지난 이벤트가 각각 남은 일수 또는 지난 일수와 함께 표시돼요.',
  },

  tryit: {
    eyebrow: '사용해 보기',
    title: '나만의 카운트다운을,<br class="br-lg" /> 바로 여기에서.',
    lede: '날짜를 선택하고 시간이 흐르는 것을 확인하세요. Timity에서 보이는 모습 그대로, 크기만 작아요. 앱에서는 홈 화면, 잠금 화면, 손목 위에 표시돼요.',
    nameLabel: '이벤트',
    namePlaceholder: '나의 이벤트',
    dateLabel: '날짜',
    presetsLabel: '아이디어',
    presets: { newYear: '새해', christmas: '크리스마스', summer: '여름', weekend: '주말' },
    /** The day of December the Christmas preset counts to, as it is celebrated in the language. */
    christmasDay: 25,
    colorLabel: '색상',
    colors: { lagoon: '라군', sunrise: '일출', blossom: '꽃', aurora: '오로라', ember: '불씨', nightfall: '해 질 녘' },
    toGo: { one: '일 남음', other: '일 남음' },
    ago: { one: '일 전', other: '일 전' },
    today: '바로 오늘이에요!',
    alsoLabel: '다시 말해',
    workdays: { one: '근무일 {n}일(월~금)', other: '근무일 {n}일(월~금)' },
    weekends: { one: '주말 {n}번', other: '주말 {n}번' },
    heartbeats: '심장 박동 약 {n}회',
    fineprint: '여기에서는 근무일에 공휴일이 반영되지 않아요. Timity에서는 사용자 지역의 공휴일이 반영돼요.',
  },

  calculators: {
    eyebrow: '계산기',
    title: '시간에 관한 모든 질문을 위한<br class="br-lg" /> 계산기.',
    lede: '공식도, 익혀야 할 설정도 없어요. 각 계산기는 하나의 질문에 답해요. 궁금한 계산기를 선택하면 입력하는 즉시 답이 표시돼요.',
    groups: [
      {
        title: '날짜 및 마감일',
        items: [
          ['기간 계산', '두 날짜 사이는 얼마나 될까?'],
          ['날짜 찾기', '오늘부터 90일 후는 며칠일까?'],
          ['근무일', '마감일까지 근무일이 며칠 남았을까?'],
          ['징검다리 휴일', '어느 날 쉬면 가장 긴 연휴가 될까?'],
          ['주차', '올해의 몇 번째 주일까?'],
          ['달력 변환기', '히브리력이나 이슬람력으로 오늘은 며칠일까?'],
        ],
      },
      {
        title: '시간 및 시간대',
        items: [
          ['시간 합산', '시간을 모두 더하면 얼마일까?'],
          ['근무 시간', '얼마나 일했고, 얼마를 벌었을까?'],
          ['시간대', '해외에 있는 친구는 지금 몇 시일까?'],
          ['항공편 도착', '현지 시간으로 언제 도착할까?'],
          ['취침 시간', '오늘 밤 언제 잠자리에 들어야 할까?'],
        ],
      },
      {
        title: '나와 가족',
        items: [
          ['정확한 나이', '정확히 몇 살일까?'],
          ['마일스톤', '태어난 지 10,000일이 되는 날은?'],
          ['주 단위 인생', '지금까지 몇 주를 살았을까?'],
        ],
      },
    ],
    listAlt: 'Timity의 계산 화면: 날짜 및 마감일, 시간 및 시간대로 묶인 계산기가 각각 답하는 질문과 함께 표시돼요.',
    alt: 'Timity의 기간 계산: 2026년 10월 13일부터 11월 13일까지는 31일, 즉 4주 3일 또는 745시간이에요.',
  },

  sun: {
    eyebrow: '해와 달',
    title: '골든 아워를 놓치지 마세요.',
    lede: '현재 위치나 원하는 도시의 일출, 일몰, 골든 아워와 블루 아워, 박명, 그리고 달까지 — 각 도시의 시간대로 표시해요. 사진 산책, 출근 전 달리기, 발코니에서 보내는 저녁을 위해.',
    ticks: [
      '<strong>하루 동안의 태양의 경로</strong>와 지금의 태양 고도, 낮 시간이 얼마나 길어지거나 짧아지는지.',
      '<strong>달도 함께</strong> — 오늘의 위상, 한 달간의 위상, 월출 및 월몰, 올해의 보름달.',
      '<strong>전 세계 어느 도시든</strong> 해당 시간대로 — 집에서 다음 여행지의 일몰을 계획하세요.',
      '<strong>홈 화면</strong>에 위젯으로, 그리고 Apple Watch에서.',
    ],
    alt: 'Timity의 리스본 해 탭: 하루 동안의 태양의 경로, 일출 7:42, 일몰 19:02, 낮 시간 11시간 20분, 골든 아워와 블루 아워.',
  },

  everywhere: {
    eyebrow: '어디서나',
    title: '앱을 열지 않아도<br class="br-lg" /> 남은 시간을 알 수 있어요.',
    lede: 'Timity는 눈길이 닿는 곳마다 카운트다운을 보여 주고, 사용자의 iCloud를 통해 모든 기기에서 동기화해요.',
    cards: [
      { title: '위젯', body: '다음 이벤트, 고정된 이벤트 또는 전체 목록을 홈 화면과 Mac 데스크탑에 소형, 중형, 대형으로 표시해요.' },
      { title: '잠금 화면 &amp; Watch 페이스', body: '손목이나 잠금 화면을 흘깃 보기만 해도 남은 일수가 보이며, 그날이 다가올수록 링이 채워져요.' },
      { title: '실시간 현황', body: '마지막 몇 시간은 잠금 화면과 Dynamic Island에서 실시간으로 카운트다운돼요.' },
      { title: 'Apple Watch 앱', body: '손목 위의 이벤트. 그 자리에서 새로운 이벤트를 추가하고 지난 이벤트를 삭제할 수 있어요.' },
      { title: 'Siri &amp; 단축어', body: '이벤트까지 얼마나 남았는지 묻고, 음성으로 이벤트를 추가하거나, 나만의 단축어에 넣을 수 있어요.' },
      { title: '제어 센터 &amp; Spotlight', body: '제어 센터에서 이벤트를 추가하고, iPhone에서 검색하여 어떤 이벤트든 찾을 수 있어요.' },
    ],
    widgetDays: { one: '일', other: '일' },
    widgetTitle: '리스본 여행',
    widgetDate: '10월 25일 (일)',
    liveTitle: '콘서트',
    liveIn: '시작까지',
  },

  details: {
    eyebrow: '세심한 디테일',
    title: '빠르게 입력하고.<br class="br-lg" /> 아름답게 확인하고.',
    cards: [
      { title: '그냥 입력하세요', body: '‘3월 3일 엄마 생일’이라고 입력하면 Timity가 제목, 날짜, 반복, 색상 및 기호를 채워 줘요.' },
      { title: '한 번에 가져오기', body: '연락처의 생일과 기념일, 캘린더의 이벤트, 그리고 여러 국가의 공휴일을 가져올 수 있어요.' },
      { title: '미리 만들어진 이벤트', body: '새해 전야, 월급날, 주말, 여름 또는 다음 공휴일 — 스스로 최신 상태를 유지해요.' },
      { title: '원하는 방식의 알림', body: '며칠 전, 당일 또는 바로 그 순간에, 그리고 1,000일 같은 마일스톤에도 알려 드려요.' },
      { title: '카운트다운 공유', body: '어떤 이벤트든 아름다운 카드로 친구에게 보내거나, 이벤트 자체를 공유하여 추가하게 할 수 있어요.' },
      { title: '올해 돌아보기', body: '한 해의 순간을 돌아보세요. 무엇을 기다렸는지, 얼마나 오래 꾸준히 이어 왔는지.' },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: '모든 순간을 위한 넉넉한 공간.',
    lede: 'iPad에서는 사이드바 하나로 이벤트, 모든 계산기, 해와 달 어디든 이동할 수 있으며, 목록과 카운트다운이 나란히 표시돼요.',
    alt: 'iPad의 Timity: 이벤트, 계산, 해 및 설정이 있는 사이드바, 이벤트 목록, 그리고 체크리스트가 있는 리스본 여행까지의 실시간 카운트다운.',
    points: [
      '<strong>세 개의 열</strong> — 사이드바, 목록, 카운트다운을 한 번에.',
      '<strong>모든 계산기</strong>를 사이드바에서 탭 한 번으로.',
      '<strong>키보드 단축키</strong>로 새로운 이벤트, 검색 등을.',
    ],
  },

  duo: {
    eyebrow: 'iPhone Duo',
    title: '펼치면 더 크게.',
    lede: '접었을 때는 이동 중에 빠르게 확인하고, 펼치면 다가오는 모든 이벤트와 남은 시간이 눈앞에 펼쳐져요.',
    alt: '펼친 iPhone Duo의 Timity: 왼쪽에는 고정된 카드 두 개가 있는 이벤트 목록, 오른쪽에는 리스본 여행까지의 실시간 카운트다운.',
    points: [
      '<strong>이동 중에</strong> — 한 손으로 다음 카운트다운을 확인하세요.',
      '<strong>한눈에</strong> — 다가오는 이벤트와 남은 시간을 함께.',
      '<strong>빠짐없이</strong> — 모든 계산기, 해와 달.',
    ],
  },

  mac: {
    eyebrow: 'Mac',
    title: 'Mac에서도 자연스럽게.',
    lede: '윈도우 속 iPad 앱이 아닌 진정한 Mac 앱이에요. 이벤트, 모든 계산기, 해와 달을 하나의 윈도우에서 — iCloud를 통해 iPhone과 동기화돼요.',
    alt: 'MacBook의 Timity: 이벤트, 계산기 및 천문이 있는 사이드바, 고정된 카드 두 개와 검색 필드가 있는 이벤트 목록, 그리고 리스본 여행까지의 실시간 카운트다운.',
    points: [
      '<strong>메뉴 막대에서</strong> — 다음 카운트다운을 클릭 한 번으로.',
      '<strong>키보드에 최적화</strong> — 화살표 키로 이벤트 탐색, ⌘F로 검색, ⌘N으로 새로운 이벤트.',
      '<strong>데스크탑 위젯</strong> — 그리고 실행 취소를 지원하는 개별 윈도우의 이벤트.',
    ],
  },

  privacy: {
    eyebrow: '개인정보 보호',
    title: '나의 순간은 나만의 것.',
    lede: 'Timity에는 계정도, 자체 서버도 없어요. 이벤트는 사용자의 기기와 비공개 iCloud에만 저장되며, 개발자를 포함해 누구도 읽을 수 없어요.',
    pillars: [
      { title: '계정 없음', body: '가입도, 이메일도, 암호도 필요 없어요. 앱을 열고 바로 시작하세요.' },
      { title: '나만의 iCloud', body: '동기화는 사용자만 읽을 수 있는 비공개 iCloud 데이터베이스를 통해 이루어져요. 끌 수도 있어요.' },
      { title: '광고 없음, 추적 없음', body: '분석, 광고, 데이터를 수집하는 타사 코드가 없어요.' },
    ],
    link: '개인정보 처리방침 읽기',
  },

  support: {
    eyebrow: '무료',
    title: '모든 기능을. 무료로.',
    lede: 'Timity는 완전히 무료예요. 모든 기능과 모든 앱 아이콘을 앱 내 구입, 유료 잠금, 광고 없이 사용할 수 있어요. 가장 마음에 드는 아이콘을 선택하세요.',
    iconsLabel: '앱 아이콘',
    themes: { classic: '클래식', sunrise: '일출', lagoon: '라군', forest: '숲', rose: '로즈', midnight: '미드나이트', ember: '불씨' },
    note: '모든 아이콘은 누구나 무료로 사용할 수 있으며, 각 아이콘에 어울리는 강조 색상이 함께 적용돼요.',
  },

  cta: {
    iconAlt: 'Timity 앱 아이콘',
    title: '모든 순간을 소중하게.',
    lede: 'Timity는 App Store에서 iPhone, iPad, Mac 및 Apple Watch용으로 무료 제공돼요.',
    meta: 'iOS 27 또는 macOS 27 이상 필요 · 11개 언어 지원',
  },

  footer: {
    label: '법적 고지 및 연락처',
    versions: '버전 기록',
    privacy: '개인정보 처리방침',
    imprint: '법적 고지',
    terms: '이용 약관(Apple 표준 EULA)',
    feedback: '피드백 보내기',
    source: '오픈 소스',
    disclaimer:
      'Apple, Apple 로고, Apple Watch, iPad, iPhone, Mac, macOS, iCloud, Siri 및 App Store는 미국과 기타 국가에서 등록된 Apple Inc.의 상표예요.',
  },

  versions: {
    title: '버전 기록',
    lede: 'App Store에 출시된 Timity 각 버전의 새로운 기능.',
    description: '2011년부터 App Store에 출시된 모든 Timity 버전과 그 변경 사항 — iPhone, iPad, Mac 및 Apple Watch용.',
    version: '버전',
  },

  legal: {
    lastUpdated: '시행일',
    contents: '목차',
    otherLanguages: '다른 언어로 보기',
    privacyTitle: '개인정보 처리방침',
    privacyDescription: 'Timity의 데이터 처리 방식: 계정 없음, 자체 서버 없음, 추적 없음. 이벤트는 사용자의 기기와 비공개 iCloud에만 저장돼요.',
    imprintTitle: '법적 고지(Impressum)',
    imprintDescription: 'Timity의 법적 고지(Impressum): 독일 디지털 서비스법(DDG) 제5조에 따른 서비스 제공자 정보.',
  },
};
