import type { Language } from '@/lib/i18n';

export interface LocalizedVerseEntry {
  id: string;
  ref: Record<Language, string>;
  text: Record<Language, string>;
  theme: Record<Language, string>;
  reflection: Record<Language, string>;
}

export interface LocalizedVerseView {
  id: string;
  ref: string;
  text: string;
  theme: string;
  reflection: string;
}

/**
 * Curated 31-day Scripture treasury using classic public-domain translations
 * (Chinese Union Version, KJV/WEB-style English, Japanese Kogoyaku/classic, Korean classic).
 */
export const DAILY_VERSES: LocalizedVerseEntry[] = [
  {
    id: 'john-3-16',
    ref: {
      'zh-CN': '约翰福音 3:16',
      'zh-TW': '約翰福音 3:16',
      en: 'John 3:16',
      ja: 'ヨハネによる福音書 3:16',
      ko: '요한복음 3:16',
    },
    text: {
      'zh-CN': '神爱世人，甚至将他的独生子赐给他们，叫一切信他的，不至灭亡，反得永生。',
      'zh-TW': '神愛世人，甚至將他的獨生子賜給他們，叫一切信他的，不至滅亡，反得永生。',
      en: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
      ja: '神はそのひとり子を賜わったほどに、この世を愛してくださった。それは御子を信じる者がひとりも滅びないで、永遠の命を得るためである。',
      ko: '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라.',
    },
    theme: {
      'zh-CN': '神圣大爱',
      'zh-TW': '神聖大愛',
      en: 'Divine Love',
      ja: '神の愛',
      ko: '하나님의 사랑',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n这节经文被称为“圣经中的福音核心”。神的爱并非建立在人的完美之上，而是祂主动向世人伸出的恩典之手。\n\n### 给今天的一点温暖\n\n今天，无论面对怎样的软弱或压力，请记得你已被天父深深爱着；也试着把这份不求回报的接纳带给身边的一位家人或朋友。',
      'zh-TW': '### 陪你讀這句經文\n\n這節經文被稱為「聖經中的福音核心」。神的愛並非建立在人的完美之上，而是祂主動向世人伸出的恩典之手。\n\n### 給今天的一點溫暖\n\n今天，無論面對怎樣的軟弱或壓力，請記得你已被天父深深愛著；也試著把這份不求回報的接納帶給身邊的一位家人或朋友。',
      en: '### Reading With You\n\nOften called the heart of the Gospel, this verse reveals that grace begins with God’s initiative rather than human merit.\n\n### A Little Warmth for Today\n\nRest today in the certainty that you are deeply loved by the Father, and extend gentle patience to someone around you.',
      ja: '### この言葉をいっしょに\n\nこの御言葉は福音の核心です。神の愛は人間の完全さに基づくのではなく、神ご自身から差し出された恵みです。\n\n### 今日への小さなぬくもり\n\n自分が深く愛されていることを覚え、今日出会う人に温かな赦しと優しさを分かち合いましょう。',
      ko: '### 함께 읽는 말씀\n\n복음의 핵심이라 불리는 이 말씀은 하나님의 사랑이 우리의 공로가 아닌 그분의 먼저 베푸신 은혜임을 선포합니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 어떤 상황에서도 아버지께 깊이 사랑받고 있음을 기억하며, 곁에 있는 한 사람에게 따뜻한 용납을 전해 보세요.',
    },
  },
  {
    id: 'psalm-23-1',
    ref: {
      'zh-CN': '诗篇 23:1-2',
      'zh-TW': '詩篇 23:1-2',
      en: 'Psalm 23:1-2',
      ja: '詩編 23:1-2',
      ko: '시편 23:1-2',
    },
    text: {
      'zh-CN': '耶和华是我的牧者，我必不致缺乏。他使我躺卧在青草地上，领我在可安歇的水边。',
      'zh-TW': '耶和華是我的牧者，我必不致缺乏。他使我躺臥在青草地上，領我在可安歇的水邊。',
      en: 'The Lord is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
      ja: '主はわたしの牧者であって、わたしには乏しいことがない。主はわたしを緑の牧場に伏させ、いこいのみぎわに伴われる。',
      ko: '여호와는 나의 목자시니 내게 부족함이 없으리로다. 그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다.',
    },
    theme: {
      'zh-CN': '牧者看顾',
      'zh-TW': '牧者看顧',
      en: 'The Good Shepherd',
      ja: '良き羊飼い',
      ko: '선한 목자',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n大卫以牧羊人的经验见证神的信实：羊之所以不致缺乏，不是因为自己强壮，而是因为牧者时刻在前引导、在旁守护。\n\n### 给今天的一点温暖\n\n在忙碌之间留出十分钟静默祷告，把令你担忧的明天交托给大牧者，在祂怀中得着真正的安歇。',
      'zh-TW': '### 陪你讀這句經文\n\n大衛以牧羊人的經驗見證神的信實：羊之所以不致缺乏，不是因為自己強壯，而是因為牧者時刻在前引導、在旁守護。\n\n### 給今天的一點溫暖\n\n在忙碌之間留出十分鐘靜默禱告，把令你擔憂的明天交託給大牧者，在祂懷中得著真正的安歇。',
      en: '### Reading With You\n\nSheep thrive not because of their own strength, but because the Shepherd knows every path and watches over every need.\n\n### A Little Warmth for Today\n\nPause for ten quiet minutes today to surrender tomorrow’s worries to the Shepherd of your soul.',
      ja: '### この言葉をいっしょに\n\n羊が乏しさを覚えないのは、羊飼いである主が先立って導き、養ってくださるからです。\n\n### 今日への小さなぬくもり\n\n慌ただしい一日の合間に静かな祈りの時間を持ち、重荷を主に委ねて憩いを受け取りましょう。',
      ko: '### 함께 읽는 말씀\n\n양이 부족함이 없는 이유는 스스로 강해서가 아니라 목자가 앞서 인도하시고 지키시기 때문입니다.\n\n### 오늘을 위한 작은 온기\n\n바쁜 일과 중 잠시 멈추어 내일의 염려를 선한 목자께 맡기며 참된 쉼을 누리세요.',
    },
  },
  {
    id: 'philippians-4-13',
    ref: {
      'zh-CN': '腓立比书 4:13',
      'zh-TW': '腓立比書 4:13',
      en: 'Philippians 4:13',
      ja: 'ピリピ人への手紙 4:13',
      ko: '빌립보서 4:13',
    },
    text: {
      'zh-CN': '我靠着那加给我力量的，凡事都能作。',
      'zh-TW': '我靠著那加給我力量的，凡事都能作。',
      en: 'I can do all things through Christ which strengtheneth me.',
      ja: 'わたしを強くしてくださるかたによって、何事でもすることができる。',
      ko: '내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라.',
    },
    theme: {
      'zh-CN': '主内力量',
      'zh-TW': '主內力量',
      en: 'Strength in Christ',
      ja: 'キリストにある力',
      ko: '주 안의 능력',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n保罗写下这句话时身处监狱，他谈论的是无论是富足还是匮乏、顺境还是逆境，基督都能使信徒里面有刚强与知足的能力。\n\n### 给今天的一点温暖\n\n当你觉得自己力量耗尽时，不要只靠意志硬撑，向主承认自己的有限，支取从祂而来的平静力量。',
      'zh-TW': '### 陪你讀這句經文\n\n保羅寫下這句話時身處監獄，他談論的是無論是富足還是匱乏、順境還是逆境，基督都能使信徒裡面有剛強與知足的能力。\n\n### 給今天的一點溫暖\n\n當你覺得自己力量耗盡時，不要只靠意志硬撐，向主承認自己的有限，支取從祂而來的平靜力量。',
      en: '### Reading With You\n\nWritten from prison, Paul’s confidence is not self-reliance, but reliance on Christ who sustains us through abundance and hardship alike.\n\n### A Little Warmth for Today\n\nWhen your own strength runs thin today, acknowledge your limits in prayer and lean on His steady grace.',
      ja: '### この言葉をいっしょに\n\n獄中にあったパウロが語ったこの言葉は、順境でも逆境でも主が内側から支えてくださるという確信です。\n\n### 今日への小さなぬくもり\n\n自分の力に限界を感じたとき、祈りの中で主の力を仰ぎ求めましょう。',
      ko: '### 함께 읽는 말씀\n\n감옥에서 쓴 이 고백은 자기 과신이 아니라, 어떤 형편에서도 지탱하게 하시는 그리스도의 은혜에 대한 신뢰입니다.\n\n### 오늘을 위한 작은 온기\n\n힘이 부칠 때 혼자 버티려 하지 말고 주님께 연약함을 아뢰며 새 힘을 구하세요.',
    },
  },
  {
    id: 'isaiah-40-31',
    ref: {
      'zh-CN': '以赛亚书 40:31',
      'zh-TW': '以賽亞書 40:31',
      en: 'Isaiah 40:31',
      ja: 'イザヤ書 40:31',
      ko: '이사야 40:31',
    },
    text: {
      'zh-CN': '但那等候耶和华的，必从新得力。他们必如鹰展翅上腾；他们奔跑却不困倦，行走却不疲乏。',
      'zh-TW': '但那等候耶和華的，必從新得力。他們必如鷹展翅上騰；他們奔跑卻不困倦，行走卻不疲乏。',
      en: 'But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.',
      ja: 'しかし主を待ち望む者は新たなる力を得、鷲のように翼をはって、のぼることができる。走っても疲れることなく、歩いても弱ることがない。',
      ko: '오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개치며 올라감 같을 것이요 달음박질하여도 곤비하지 아니하겠고 걸어가도 피곤하지 아니하리로다.',
    },
    theme: {
      'zh-CN': '等候得力',
      'zh-TW': '等候得力',
      en: 'Renewed Strength',
      ja: '新たなる力',
      ko: '새 힘의 약속',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n“等候耶和华”不是消极停滞，而是把盼望扎根在神信实的应许里。正如鹰顺着气流高飞，信徒在仰望神时能超越重压。\n\n### 给今天的一点温暖\n\n在繁杂的事务中放慢脚步，用一段简短的经文默想来对齐内心，让神更新你的精力与眼光。',
      'zh-TW': '### 陪你讀這句經文\n\n「等候耶和華」不是消極停滯，而是把盼望扎根在神信實的應許裡。正如鷹順著氣流高飛，信徒在仰望神時能超越重壓。\n\n### 給今天的一點溫暖\n\n在繁雜的事務中放慢腳步，用一段簡短的經文默想來對齊內心，讓神更新你的精力與眼光。',
      en: '### Reading With You\n\nWaiting on the Lord is active trust—anchoring hope in His faithfulness so we rise above weariness like an eagle catching the wind.\n\n### A Little Warmth for Today\n\nSlow down briefly today and let prayer renew your inner strength.',
      ja: '### この言葉をいっしょに\n\n「主を待ち望む」とは諦めではなく、神の誠実さに信頼して心を高く保つ能動的な信仰です。\n\n### 今日への小さなぬくもり\n\n忙しさの中で歩みを緩め、短い祈りによって霊的な力を新しくしていただきましょう。',
      ko: '### 함께 읽는 말씀\n\n여호와를 앙망함은 수동적 기다림이 아니라 하나님의 신실하심을 바라보며 영혼의 힘을 회복하는 믿음입니다.\n\n### 오늘을 위한 작은 온기\n\n분주한 하루 속에서 잠시 숨을 고르고 주님의 약속을 붙들며 새 힘을 얻으세요.',
    },
  },
  {
    id: 'matthew-11-28',
    ref: {
      'zh-CN': '马太福音 11:28',
      'zh-TW': '馬太福音 11:28',
      en: 'Matthew 11:28',
      ja: 'マタイによる福音書 11:28',
      ko: '마태복음 11:28',
    },
    text: {
      'zh-CN': '凡劳苦担重担的人，可以到我这里来，我就使你们得安息。',
      'zh-TW': '凡勞苦擔重擔的人，可以到我這裡來，我就使你們得安息。',
      en: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
      ja: 'すべて重荷を負うて苦労している者は、わたしのもとにきなさい。あなたがたを休ませてあげよう。',
      ko: '수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.',
    },
    theme: {
      'zh-CN': '主前安息',
      'zh-TW': '主前安息',
      en: 'Rest in Jesus',
      ja: '主の安息',
      ko: '참된 쉼',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n主耶稣没有要求我们先卸下重担、变得体面再来见祂，祂邀请正在疲惫劳苦中的人直接到祂面前来。\n\n### 给今天的一点温暖\n\n在祷告中诚实说出今天最让你感到沉重的一件事，把控制权交在主的手中。',
      'zh-TW': '### 陪你讀這句經文\n\n主耶穌沒有要求我們先卸下重擔、變得體面再來見祂，祂邀請正在疲憊勞苦中的人直接到祂面前來。\n\n### 給今天的一點溫暖\n\n在禱告中誠實說出今天最讓你感到沉重的一件事，把控制權交在主的手中。',
      en: '### Reading With You\n\nJesus does not ask us to fix ourselves before coming; He welcomes the weary right in the middle of their heavy burdens.\n\n### A Little Warmth for Today\n\nName one burden in prayer today and intentionally place it into Christ’s hands.',
      ja: '### この言葉をいっしょに\n\n主イエスは私たちが完璧になるのを待っておられません。重荷を抱えたままの姿で来るように招いておられます。\n\n### 今日への小さなぬくもり\n\n今日もっとも重く感じていることを一つ祈りの中で主にお預けしましょう。',
      ko: '### 함께 읽는 말씀\n\n예수님은 우리가 문제를 다 해결하고 오길 기다리지 않으시고, 지친 모습 그대로 나아오라고 초청하십니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 마음을 가장 무겁게 하는 짐 한 가지를 기도로 주님께 내려놓아 보세요.',
    },
  },
  {
    id: 'proverbs-3-5-6',
    ref: {
      'zh-CN': '箴言 3:5-6',
      'zh-TW': '箴言 3:5-6',
      en: 'Proverbs 3:5-6',
      ja: '箴言 3:5-6',
      ko: '잠언 3:5-6',
    },
    text: {
      'zh-CN': '你要专心仰赖耶和华，不可倚靠自己的聪明，在你一切所行的事上都要认定他，他必指引你的路。',
      'zh-TW': '你要專心仰賴耶和華，不可倚靠自己的聰明，在你一切所行的事上都要認定他，他必指引你的路。',
      en: 'Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
      ja: '心をつくして主に信頼せよ、自分の知識にたよってはならない。すべての道で主を認めよ、そうすれば、主はあなたの道をまっすぐにされる。',
      ko: '너는 마음을 다하여 여호와를 신뢰하고 네 명철을 의지하지 말라. 너는 범사에 그를 인정하라 그리하면 네 길을 지도하시리라.',
    },
    theme: {
      'zh-CN': '仰赖指引',
      'zh-TW': '仰賴指引',
      en: 'Guided Paths',
      ja: '主の導き',
      ko: '인도하심',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n人的眼光有限，常只看到眼前的迷雾；但认识全貌的神乐意在每件日常小事上作我们的指引。\n\n### 给今天的一点温暖\n\n在做下一个决定前，先停下来作一句简短的祷告：“主啊，这件事上我愿认定你。”',
      'zh-TW': '### 陪你讀這句經文\n\n人的眼光有限，常只看到眼前的迷霧；但認識全貌的神樂意在每件日常小事上作我們的指引。\n\n### 給今天的一點溫暖\n\n在做下一個決定前，先停下來作一句簡短的禱告：「主啊，這件事上我願認定你。」',
      en: '### Reading With You\n\nHuman insight sees only a few steps ahead, yet God sees the whole horizon and delights to guide those who acknowledge Him.\n\n### A Little Warmth for Today\n\nBefore your next decision today, pause for a one-sentence prayer inviting God’s wisdom.',
      ja: '### この言葉をいっしょに\n\n人間の知恵には限りがありますが、すべてをご存じの神は日常の小さな決断の中でも道を整えてくださいます。\n\n### 今日への小さなぬくもり\n\n今日の次の選択の前に、「主よ、み心をお示しください」と短く祈ってみましょう。',
      ko: '### 함께 읽는 말씀\n\n우리의 시야는 제한되어 있지만 전지하신 하나님께서는 범사에 그분을 인정하는 자의 발걸음을 바르게 인도하십니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 중요한 선택이나 대화를 앞두고 주님의 지혜를 구하는 짧은 기도로 시작해 보세요.',
    },
  },
  {
    id: 'romans-8-28',
    ref: {
      'zh-CN': '罗马书 8:28',
      'zh-TW': '羅馬書 8:28',
      en: 'Romans 8:28',
      ja: 'ローマ人への手紙 8:28',
      ko: '로마서 8:28',
    },
    text: {
      'zh-CN': '我们晓得万事都互相效力，叫爱神的人得益处，就是按他旨意被召的人。',
      'zh-TW': '我們曉得萬事都互相效力，叫愛神的人得益處，就是按他旨意被召的人。',
      en: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
      ja: '神は、神を愛する者たち、すなわち、ご計画に従って召された者たちと共に働いて、万事を益となるようにしてくださることを、わたしたちは知っている。',
      ko: '우리가 알거니와 하나님을 사랑하는 자 곧 그의 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라.',
    },
    theme: {
      'zh-CN': '万事效力',
      'zh-TW': '萬事效力',
      en: 'Redemptive Purpose',
      ja: 'すべての益',
      ko: '합력하여 선',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n这并不是说发生的一切挫折本身都是美好的，而是说神有超越的主权与慈爱，能把破碎的碎片编织成造就生命的美好图画。\n\n### 给今天的一点温暖\n\n以盼望看待当下尚未解开的难题，相信神依然在幕后静默动工。',
      'zh-TW': '### 陪你讀這句經文\n\n這並不是說發生的一切挫折本身都是美好的，而是說神有超越的主權與慈愛，能把破碎的碎片編織成造就生命的美好圖畫。\n\n### 給今天的一點溫暖\n\n以盼望看待當下尚未解開的難題，相信神依然在幕後靜默動工。',
      en: '### Reading With You\n\nScripture does not claim every hardship is pleasant, but affirms that God can weave even painful threads into eternal good.\n\n### A Little Warmth for Today\n\nLook at one unresolved challenge today through the lens of hope in God’s faithfulness.',
      ja: '### この言葉をいっしょに\n\n苦しみそのものが良いということではなく、神の愛がすべての出来事を用いて霊的な成長へと導かれるという約束です。\n\n### 今日への小さなぬくもり\n\n今すぐには理解できない出来事の中にも、神の導きがあると信じて歩みましょう。',
      ko: '### 함께 읽는 말씀\n\n모든 시련 자체가 좋다는 뜻이 아니라, 하나님께서 그분의 선하신 손길로 아픔마저도 영적 유익으로 빚어 가신다는 약속입니다.\n\n### 오늘을 위한 작은 온기\n\n아직 풀리지 않은 문제 앞에서도 하나님의 신실한 일하심을 신뢰하며 평안을 지키세요.',
    },
  },
  {
    id: 'jeremiah-29-11',
    ref: {
      'zh-CN': '耶利米书 29:11',
      'zh-TW': '耶利米書 29:11',
      en: 'Jeremiah 29:11',
      ja: 'エレミヤ書 29:11',
      ko: '예레미야 29:11',
    },
    text: {
      'zh-CN': '耶和华说：我知道我向你们所怀的意念，是赐平安的意念，不是降灾祸的意念，要叫你们末后有指望。',
      'zh-TW': '耶和華說：我知道我向你們所懷的意念，是賜平安的意念，不是降災禍的意念，要叫你們末後有指望。',
      en: 'For I know the thoughts that I think toward you, saith the Lord, thoughts of peace, and not of evil, to give you an expected end.',
      ja: '主は言われる、わたしがあなたがたに対していだいている計画はわたしが知っている。それは災を与えようというのではなく、平安を与えようとするものであり、あなたがたに将来を与え、希望を与えようとするものである。',
      ko: '여호와의 말씀이니라 너희를 향한 나의 생각을 내가 아나니 평안이요 재앙이 아니니라 너희에게 미래와 희망을 주는 것이니라.',
    },
    theme: {
      'zh-CN': '平安与指望',
      'zh-TW': '平安與指望',
      en: 'Future and Hope',
      ja: '平安と希望',
      ko: '미래와 희망',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n这段应许赐给当时正处在被掳漫长等待中的百姓。即便外在环境看似停滞，神的蓝图依然带着平安与盼望。\n\n### 给今天的一点温暖\n\n在等待答案的季节里，保持忠心与忍耐，相信神的时间从不误事。',
      'zh-TW': '### 陪你讀這句經文\n\n這段應許賜給當時正處在被擄漫長等待中的百姓。即便外在環境看似停滯，神的藍圖依然帶著平安與盼望。\n\n### 給今天的一點溫暖\n\n在等待答案的季節裡，保持忠心與忍耐，相信神的時間從不誤事。',
      en: '### Reading With You\n\nSpoken to exiles enduring a long season of waiting, this promise reminds us that God’s heart toward His people is peace and enduring hope.\n\n### A Little Warmth for Today\n\nPractice patient faithfulness in whatever season of waiting you are walking through.',
      ja: '### この言葉をいっしょに\n\n捕囚という長い試練の中にいた民に与えられたこの約束は、どんな待機期間にあっても神の思いが平安と希望にあることを示します。\n\n### 今日への小さなぬくもり\n\n焦らず誠実に今日の一歩を歩み、主の時を信頼しましょう。',
      ko: '### 함께 읽는 말씀\n\n긴 포로 생활의 기다림 속에 있던 백성에게 주신 이 약속은, 현실이 더딜지라도 하나님의 계획은 여전히 평안과 소망임을 보여 줍니다.\n\n### 오늘을 위한 작은 온기\n\n기다림의 시간 속에서도 낙심하지 말고 하나님의 때를 인내로 신뢰하세요.',
    },
  },
  {
    id: 'john-14-6',
    ref: {
      'zh-CN': '约翰福音 14:6',
      'zh-TW': '約翰福音 14:6',
      en: 'John 14:6',
      ja: 'ヨハネによる福音書 14:6',
      ko: '요한복음 14:6',
    },
    text: {
      'zh-CN': '耶稣说：我就是道路、真理、生命；若不藉着我，没有人能到父那里去。',
      'zh-TW': '耶穌說：我就是道路、真理、生命；若不藉著我，沒有人能到父那裡去。',
      en: 'Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.',
      ja: 'イエスは彼に言われた、「わたしは道であり、真理であり、命である。だれでもわたしによらないでは、父のみもとに行くことはできない。」',
      ko: '예수께서 이르시되 내가 곧 길이요 진리요 생명이니 나로 말미암지 않고는 아버지께로 올 자가 없느니라.',
    },
    theme: {
      'zh-CN': '道路真理生命',
      'zh-TW': '道路真理生命',
      en: 'Way, Truth, Life',
      ja: '道・真理・命',
      ko: '길과 진리와 생명',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n主耶稣不仅是给我们指出方向的人，祂自己就是通往天父的道路、照亮迷茫的真理、以及更新枯竭心灵的生命。\n\n### 给今天的一点温暖\n\n当你不知何去何从时，注视基督的榜样与话语，跟随祂的脚踪而行。',
      'zh-TW': '### 陪你讀這句經文\n\n主耶穌不僅是給我們指出方向的人，祂自己就是通往天父的道路、照亮迷茫的真理、以及更新枯竭心靈的生命。\n\n### 給今天的一點溫暖\n\n當你不知何去何從時，注視基督的榜樣與話語，跟隨祂的腳蹤而行。',
      en: '### Reading With You\n\nChrist does not merely point to a map; He Himself is our path to the Father, our anchor of truth, and the source of spiritual life.\n\n### A Little Warmth for Today\n\nKeep your eyes fixed on Jesus in Scripture and follow His humility today.',
      ja: '### この言葉をいっしょに\n\n主イエスはただ道を示すだけでなく、ご自身が父なる神へと至る道であり、真理であり、いのちそのものです。\n\n### 今日への小さなぬくもり\n\n迷うときこそ主の御言葉に目を留め、キリストの歩みに倣いましょう。',
      ko: '### 함께 읽는 말씀\n\n예수님은 단순히 방향을 알려주시는 분이 아니라 친히 아버지께로 가는 길이요 진리요 생명이 되십니다.\n\n### 오늘을 위한 작은 온기\n\n방향을 잃은 듯할 때 말씀 속에서 예수님의 성품과 발자취를 바라보세요.',
    },
  },
  {
    id: '1-corinthians-13-4-5',
    ref: {
      'zh-CN': '哥林多前书 13:4-5',
      'zh-TW': '哥林多前書 13:4-5',
      en: '1 Corinthians 13:4-5',
      ja: 'コリント人への第一の手紙 13:4-5',
      ko: '고린도전서 13:4-5',
    },
    text: {
      'zh-CN': '爱是恒久忍耐，又有恩慈；爱是不嫉妒；爱是不自夸，不张狂，不做害羞的事，不求自己的益处，不轻易发怒，不计算人的恶。',
      'zh-TW': '愛是恆久忍耐，又有恩慈；愛是不嫉妒；愛是不自誇，不張狂，不做害羞的事，不求自己的益處，不輕易發怒，不計算人的惡。',
      en: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up, doth not behave itself unseemly, seeketh not her own, is not easily provoked, thinketh no evil.',
      ja: '愛は寛容であり、愛は情深い。また、ねたむことをしない。愛は高ぶらない、誇らない、不作法をしない、自分の利益を求めない、いらだたない、恨みをいだかない。',
      ko: '사랑은 오래 참고 사랑은 온유하며 시기하지 아니하며 사랑은 자랑하지 아니하며 교만하지 아니하며 무례히 행하지 아니하며 자기의 유익을 구하지 아니하며 성내지 아니하며 악한 것을 생각하지 아니하며.',
    },
    theme: {
      'zh-CN': '圣爱真谛',
      'zh-TW': '聖愛真諦',
      en: 'Patient Love',
      ja: '愛の讃歌',
      ko: '사랑의 본질',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n圣经中的爱不仅是一种转瞬即逝的情感，更是在日常冲突中仍然选择的忍耐、恩慈与放下计较。\n\n### 给今天的一点温暖\n\n今天试着在一次容易动怒的对话中慢半拍回应，用恩慈代替急躁。',
      'zh-TW': '### 陪你讀這句經文\n\n聖經中的愛不僅是一種轉瞬即逝的情感，更是在日常衝突中仍然選擇的忍耐、恩慈與放下計較。\n\n### 給今天的一點溫暖\n\n今天試著在一次容易動怒的對話中慢半拍回應，用恩慈代替急躁。',
      en: '### Reading With You\n\nBiblical love is not merely a passing feeling; it is steady patience, kindness, and grace lived out in everyday relationships.\n\n### A Little Warmth for Today\n\nChoose gentleness over haste in one challenging conversation today.',
      ja: '### この言葉をいっしょに\n\n聖書が語る愛は一時の感情ではなく、日々の関わりの中で選び取る寛容と柔和さです。\n\n### 今日への小さなぬくもり\n\n心が波立つ場面でも一呼吸おき、相手を思いやる言葉を選びましょう。',
      ko: '### 함께 읽는 말씀\n\n성경이 말하는 사랑은 스쳐 가는 감정이 아니라 일상의 관계 속에서 선택하는 오래 참음과 온유함입니다.\n\n### 오늘을 위한 작은 온기\n\n서운하거나 화가 날 수 있는 순간에 한 박자 쉬고 은혜로운 말로 반응해 보세요.',
    },
  },
  {
    id: 'ephesians-2-8-9',
    ref: {
      'zh-CN': '以弗所书 2:8-9',
      'zh-TW': '以弗所書 2:8-9',
      en: 'Ephesians 2:8-9',
      ja: 'エペソ人への手紙 2:8-9',
      ko: '에베소서 2:8-9',
    },
    text: {
      'zh-CN': '你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。',
      'zh-TW': '你們得救是本乎恩，也因著信；這並不是出於自己，乃是神所賜的；也不是出於行為，免得有人自誇。',
      en: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: not of works, lest any man should boast.',
      ja: 'あなたがたの救われたのは、実に、恵みにより、信仰によるのである。それは、あなたがた自身から出たものではなく、神の賜物である。決して行いによるのではない。それは、だれも誇ることがないためなのである。',
      ko: '너희는 그 은혜에 의하여 믿음으로 말미암아 구원을 받았으니 이것은 너희에게서 난 것이 아니요 하나님의 선물이라. 행위에서 난 것이 아니니 이는 누구든지 자랑하지 못하게 함이라.',
    },
    theme: {
      'zh-CN': '因信称义',
      'zh-TW': '因信稱義',
      en: 'Saved by Grace',
      ja: '恵みによる救い',
      ko: '은혜의 선물',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n救恩不是靠功德换来的奖赏，而是神白白赐下的礼物。这份恩典使人谦卑，也使软弱的人得着自由与释放。\n\n### 给今天的一点温暖\n\n卸下“必须靠表现完美才配被爱”的焦虑，怀着感恩的心领受神今日的恩典。',
      'zh-TW': '### 陪你讀這句經文\n\n救恩不是靠功德換來的獎賞，而是神白白賜下的禮物。這份恩典使人謙卑，也使軟弱的人得著自由與釋放。\n\n### 給今天的一點溫暖\n\n卸下「必須靠表現完美才配被愛」的焦慮，懷著感恩的心領受神今日的恩典。',
      en: '### Reading With You\n\nSalvation is a free gift of God’s grace, freeing us both from pride in our achievements and despair over our failures.\n\n### A Little Warmth for Today\n\nLet go of perfectionistic guilt today and live out of gratitude for God’s gift.',
      ja: '### この言葉をいっしょに\n\n救いは自分の功績で勝ち取るものではなく、神からの無償の贈り物です。この恵みが私たちを謙遜と自由へと導きます。\n\n### 今日への小さなぬくもり\n\n完璧であろうとする重荷を下ろし、感謝をもって今日を歩みましょう。',
      ko: '### 함께 읽는 말씀\n\n구원은 인간의 공로로 얻는 보상이 아니라 하나님의 값없는 선물입니다. 이 은혜가 교만을 꺾고 우리에게 참 자유를 줍니다.\n\n### 오늘을 위한 작은 온기\n\n완벽해야 사랑받는다는 부담을 내려놓고 은혜에 감사하며 기쁘게 하루를 사세요.',
    },
  },
  {
    id: 'psalm-46-10',
    ref: {
      'zh-CN': '诗篇 46:10',
      'zh-TW': '詩篇 46:10',
      en: 'Psalm 46:10',
      ja: '詩編 46:10',
      ko: '시편 46:10',
    },
    text: {
      'zh-CN': '你们要休息，要知道我是神！我必在外邦中被尊崇，在遍地上也被尊崇。',
      'zh-TW': '你們要休息，要知道我是神！我必在外邦中被尊崇，在遍地上也被尊崇。',
      en: 'Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.',
      ja: '静まって、わたしこそ神であることを知れ。わたしはもろもろの国民のうちにあがめられ、全地にあがめられる。',
      ko: '이르시기를 너희는 가만히 있어 내가 하나님 됨을 알지어다 내가 뭇 나라 중에서 높임을 받으리라 내가 세계 중에서 높임을 받으리라 하시도다.',
    },
    theme: {
      'zh-CN': '静默敬畏',
      'zh-TW': '靜默敬畏',
      en: 'Be Still',
      ja: '静まって主を知る',
      ko: '잠잠히 주를 앎',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n“休息”在原文有“松手、停止挣扎”之意。当我们不再紧握一切焦虑，静下来仰望神的主权，心就会重新站稳。\n\n### 给今天的一点温暖\n\n试着放开手机和杂音几分钟，在神面前安静呼吸，默念“你是神，我信靠你”。',
      'zh-TW': '### 陪你讀這句經文\n\n「休息」在原文有「鬆手、停止掙扎」之意。當我們不再緊握一切焦慮，靜下來仰望神的主權，心就會重新站穩。\n\n### 給今天的一點溫暖\n\n試著放開手機和雜音幾分鐘，在神面前安靜呼吸，默念「你是神，我信靠你」。',
      en: '### Reading With You\n\n“Be still” carries the sense of releasing our anxious grip. When we cease striving and remember who God is, peace returns.\n\n### A Little Warmth for Today\n\nStep away from screens for a few quiet minutes and affirm God’s sovereignty in prayer.',
      ja: '### この言葉をいっしょに\n\n「静まれ」とは、思い煩いで握りしめていた手を放すという意味があります。神の主権を覚えるとき、心に平安が戻ります。\n\n### 今日への小さなぬくもり\n\n数分間だけでも静かな時間をつくり、主がすべてを治めておられることを覚えましょう。',
      ko: '### 함께 읽는 말씀\n\n“가만히 있어”에는 불안하게 움켜쥔 손을 내려놓으라는 뜻이 담겨 있습니다. 주님의 주권을 인정할 때 마음에 평강이 임합니다.\n\n### 오늘을 위한 작은 온기\n\n잠시 소음을 끄고 주님 앞에서 고요히 호흡하며 “주님이 하나님이십니다”라고 고백해 보세요.',
    },
  },
  {
    id: 'hebrews-11-1',
    ref: {
      'zh-CN': '希伯来书 11:1',
      'zh-TW': '希伯來書 11:1',
      en: 'Hebrews 11:1',
      ja: 'ヘブル人への手紙 11:1',
      ko: '히브리서 11:1',
    },
    text: {
      'zh-CN': '信就是所望之事的实底，是未见之事的确据。',
      'zh-TW': '信就是所望之事的實底，是未見之事的確據。',
      en: 'Now faith is the substance of things hoped for, the evidence of things not seen.',
      ja: 'さて、信仰とは、望んでいる事柄を確信し、まだ見ていない事実を確認することである。',
      ko: '믿음은 바라는 것들의 실상이요 보이지 않는 것들의 증거니.',
    },
    theme: {
      'zh-CN': '信心实底',
      'zh-TW': '信心實底',
      en: 'Living Faith',
      ja: '信仰の確信',
      ko: '믿음의 실상',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n基督徒的信心不是盲目的乐观，而是因为认识了那位看不见却永远信实的神，从而对祂所应许的未来怀有笃定。\n\n### 给今天的一点温暖\n\n即使眼前还没有看到立刻的改变，今天仍带着盼望迈出顺服的一小步。',
      'zh-TW': '### 陪你讀這句經文\n\n基督徒的信心不是盲目的樂觀，而是因為認識了那位看不見卻永遠信實的神，從而對祂所應許的未來懷有篤定。\n\n### 給今天的一點溫暖\n\n即使眼前還沒有看到立刻的改變，今天仍帶著盼望邁出順服的一小步。',
      en: '### Reading With You\n\nBiblical faith is not blind optimism; it is grounded confidence in the unchanging character of the unseen God.\n\n### A Little Warmth for Today\n\nTake one faithful step forward today even where outcomes are not yet visible.',
      ja: '### この言葉をいっしょに\n\nキリスト者の信仰は根拠のない楽観ではなく、目に見えないけれど常に誠実な神への確かな信頼です。\n\n### 今日への小さなぬくもり\n\nまだ結果が見えなくても、主への信頼をもって今日なすべき小さな一歩を踏み出しましょう。',
      ko: '### 함께 읽는 말씀\n\n성경적 믿음은 막연한 낙관이 아니라 보이지 않으시나 신실하신 하나님의 성품에 근거한 확신입니다.\n\n### 오늘을 위한 작은 온기\n\n당장 눈앞에 변화가 보이지 않더라도 오늘 순종의 한 걸음을 믿음으로 내딛어 보세요.',
    },
  },
  {
    id: 'matthew-6-33',
    ref: {
      'zh-CN': '马太福音 6:33',
      'zh-TW': '馬太福音 6:33',
      en: 'Matthew 6:33',
      ja: 'マタイによる福音書 6:33',
      ko: '마태복음 6:33',
    },
    text: {
      'zh-CN': '你们要先求他的国和他的义，这些东西都要加给你们了。',
      'zh-TW': '你們要先求他的國和他的義，這些東西都要加給你們了。',
      en: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',
      ja: 'まず神の国と神の義とを求めなさい。そうすれば、これらのものは、すべて添えて与えられるであろう。',
      ko: '그런즉 너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라.',
    },
    theme: {
      'zh-CN': '先求神国',
      'zh-TW': '先求神國',
      en: 'Seek First His Kingdom',
      ja: '神の国を第一に',
      ko: '하나님의 나라 우선',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n主耶稣知道我们日常衣食所需，祂提醒我们调正生命的优先次序：当心先对准神与祂的公义，生活的忧虑就不再奴役我们。\n\n### 给今天的一点温暖\n\n安排今天待办清单时，先把敬拜与正直放在最前面，信靠天父的供应。',
      'zh-TW': '### 陪你讀這句經文\n\n主耶穌知道我們日常衣食所需，祂提醒我們調正生命的優先次序：當心先對準神與祂的公義，生活的憂慮就不再奴役我們。\n\n### 給今天的一點溫暖\n\n安排今天待辦清單時，先把敬拜與正直放在最前面，信靠天父的供應。',
      en: '### Reading With You\n\nJesus knows our daily needs; aligning our priorities around God’s kingdom frees our hearts from anxious striving.\n\n### A Little Warmth for Today\n\nPut prayer and integrity at the very top of today’s schedule.',
      ja: '### この言葉をいっしょに\n\n主は日々の必要をご存じです。神の国を第一に置くことで、思い煩いから心が解放されます。\n\n### 今日への小さなぬくもり\n\n今日の予定の最初に祈りと誠実さを置き、天の父の備えに信頼しましょう。',
      ko: '### 함께 읽는 말씀\n\n주님은 우리의 일용할 필요를 다 아십니다. 삶의 우선순위를 하나님께 둘 때 염려의 사슬에서 자유로워집니다.\n\n### 오늘을 위한 작은 온기\n\n오늘의 일정 가운데 기도와 정직함을 가장 첫 자리에 두어 보세요.',
    },
  },
  {
    id: 'proverbs-16-3',
    ref: {
      'zh-CN': '箴言 16:3',
      'zh-TW': '箴言 16:3',
      en: 'Proverbs 16:3',
      ja: '箴言 16:3',
      ko: '잠언 16:3',
    },
    text: {
      'zh-CN': '你所作的，要交托耶和华，你所谋的，就必成立。',
      'zh-TW': '你所作的，要交託耶和華，你所謀的，就必成立。',
      en: 'Commit thy works unto the Lord, and thy thoughts shall be established.',
      ja: 'あなたのなすべき事を主にゆだねよ、そうすれば、あなたの計るところは必ず成る。',
      ko: '너의 행사를 여호와께 맡기라 그리하면 네가 경영하는 것이 이루어지리라.',
    },
    theme: {
      'zh-CN': '交托主手',
      'zh-TW': '交託主手',
      en: 'Committed Works',
      ja: '主にゆだねる',
      ko: '행사를 맡김',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n“交托”的原意是把重担滚卸到另一位的肩上。尽心尽力地工作，同时把结果交由主来成全，是基督徒最踏实的节奏。\n\n### 给今天的一点温暖\n\n把今天正在推进的一项工作或计划献上祷告，以忠心替代焦虑。',
      'zh-TW': '### 陪你讀這句經文\n\n「交託」的原意是把重擔滾卸到另一位的肩上。盡心盡力地工作，同時把結果交由主來成全，是基督徒最踏實的節奏。\n\n### 給今天的一點溫暖\n\n把今天正在推進的一項工作或計劃獻上禱告，以忠心替代焦慮。',
      en: '### Reading With You\n\nTo commit our work to the Lord means rolling the weight of outcomes onto His shoulders while working faithfully with our hands.\n\n### A Little Warmth for Today\n\nDedicate one project or responsibility today to God in prayer before beginning.',
      ja: '### この言葉をいっしょに\n\n「ゆだねる」とは、重荷を主に転がし移すという意味です。誠実に働きつつ結果は主に委ねるのが信仰の歩みです。\n\n### 今日への小さなぬくもり\n\n今日取り組む仕事や計画を一つ、始める前に祈りによって主に捧げましょう。',
      ko: '### 함께 읽는 말씀\n\n‘맡기다’는 무거운 짐을 주님께 굴려 넘긴다는 뜻입니다. 땀 흘려 일하되 결과는 주님께 맡기는 것이 지혜입니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 진행하는 일이나 계획을 시작하기 전 주님께 올려 드리며 평안히 임해 보세요.',
    },
  },
  {
    id: 'psalm-37-4',
    ref: {
      'zh-CN': '诗篇 37:4',
      'zh-TW': '詩篇 37:4',
      en: 'Psalm 37:4',
      ja: '詩編 37:4',
      ko: '시편 37:4',
    },
    text: {
      'zh-CN': '又要以耶和华为乐，他就将你心里所求的赐给你。',
      'zh-TW': '又要以耶和華為樂，他就將你心裡所求的賜給你。',
      en: 'Delight thyself also in the Lord; and he shall give thee the desires of thine heart.',
      ja: '主によって喜びをなせ、主はあなたの心の願いをかなえられる。',
      ko: '또 여호와를 기뻐하라 그가 네 마음의 소원을 네게 이루어 주시리로다.',
    },
    theme: {
      'zh-CN': '以主为乐',
      'zh-TW': '以主為樂',
      en: 'Delight in the Lord',
      ja: '主にある喜び',
      ko: '여호와를 기뻐함',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n当我们真正以神自己为喜乐的泉源时，我们的心愿也会渐渐被祂更新，与祂善良美好的旨意对齐。\n\n### 给今天的一点温暖\n\n数算今天生活中的三件小恩典，向神献上真诚的赞美与感谢。',
      'zh-TW': '### 陪你讀這句經文\n\n當我們真正以神自己為喜樂的泉源時，我們的心願也會漸漸被祂更新，與祂善良美好的旨意對齊。\n\n### 給今天的一點溫暖\n\n數算今天生活中的三件小恩典，向神獻上真誠的讚美與感謝。',
      en: '### Reading With You\n\nWhen God Himself becomes our deepest delight, our desires are gently shaped to match His wise and loving heart.\n\n### A Little Warmth for Today\n\nCount three quiet blessings from today and thank God for each one.',
      ja: '### この言葉をいっしょに\n\n神ご自身を喜びとするとき、私たちの心の願いもまた主のみ心にかなうものへと整えられていきます。\n\n### 今日への小さなぬくもり\n\n今日与えられた小さな恵みを三つ数え、主に感謝を捧げましょう。',
      ko: '### 함께 읽는 말씀\n\n하나님 자체를 기쁨으로 삼을 때, 우리의 마음의 소원 역시 그분의 선하신 뜻과 닮아가도록 빚어집니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 삶 속에 주신 작은 은혜 세 가지를 떠올리며 감사 기도를 올려 드리세요.',
    },
  },
  {
    id: 'romans-12-2',
    ref: {
      'zh-CN': '罗马书 12:2',
      'zh-TW': '羅馬書 12:2',
      en: 'Romans 12:2',
      ja: 'ローマ人への手紙 12:2',
      ko: '로마서 12:2',
    },
    text: {
      'zh-CN': '不要效法这个世界，只要心意更新而变化，叫你们察验何为神的善良、纯全、可喜悦的旨意。',
      'zh-TW': '不要效法這個世界，只要心意更新而變化，叫你們察驗何為神的善良、純全、可喜悅的旨意。',
      en: 'And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.',
      ja: 'あなたがたは、この世と妥協してはならない。むしろ、心を新たにすることによって、造りかえられ、何が神の御旨であるか、何が善であって、神に喜ばれ、かつ全きことであるかを、わきまえ知るべきである。',
      ko: '너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라.',
    },
    theme: {
      'zh-CN': '心意更新',
      'zh-TW': '心意更新',
      en: 'Renewed Mind',
      ja: '心の刷新',
      ko: '마음의 새롭게 함',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n信仰的成长源自圣灵借着神的话语更新我们的心思意念，使我们不再被世俗的比较与浮躁裹挟，而能分辨真理。\n\n### 给今天的一点温暖\n\n用神的话语取代一个让你自卑或焦虑的念头。',
      'zh-TW': '### 陪你讀這句經文\n\n信仰的成長源自聖靈藉著神的話語更新我們的心思意念，使我們不再被世俗的比較與浮躁裹挾，而能分辨真理。\n\n### 給今天的一點溫暖\n\n用神的話語取代一個讓你自卑或焦慮的念頭。',
      en: '### Reading With You\n\nTrue transformation begins within—as Scripture reshapes how we think, judge, and live amidst a hurried world.\n\n### A Little Warmth for Today\n\nReplace one anxious or self-comparing thought today with a truth from Scripture.',
      ja: '### この言葉をいっしょに\n\n霊的な変革は、世の価値観に流されるのではなく、御言葉によって内側の思いが造りかえられることから始まります。\n\n### 今日への小さなぬくもり\n\n不安や比較の思いを一つ、聖書の約束の言葉で置き換えてみましょう。',
      ko: '### 함께 읽는 말씀\n\n참된 변화는 세상의 기준을 따르지 않고 말씀으로 생각과 가치관이 새롭게 빚어질 때 일어납니다.\n\n### 오늘을 위한 작은 온기\n\n마음을 흔드는 비교나 불안의 생각 하나를 성경 말씀으로 바꾸어 묵상해 보세요.',
    },
  },
  {
    id: 'joshua-1-9',
    ref: {
      'zh-CN': '约书亚记 1:9',
      'zh-TW': '約書亞記 1:9',
      en: 'Joshua 1:9',
      ja: 'ヨシュア記 1:9',
      ko: '여호수아 1:9',
    },
    text: {
      'zh-CN': '我岂没有吩咐你吗？你当刚强壮胆！不要惧怕，也不要惊惶，因为你无论往哪里去，耶和华你的神必与你同在。',
      'zh-TW': '我豈沒有吩咐你嗎？你當剛強壯膽！不要懼怕，也不要驚惶，因為你無論往哪裡去，耶和華你的神必與你同在。',
      en: 'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the Lord thy God is with thee whithersoever thou goest.',
      ja: 'わたしはあなたに命じたではないか。強く、かつ雄々しくあれ。恐れおののいてはならない。あなたの神、主は、あなたがどこへ行くにもあなたと共におられる。',
      ko: '내가 네게 명령한 것이 아니냐 강하고 담대하라 두려워하지 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하느니라 하시니라.',
    },
    theme: {
      'zh-CN': '刚强同在',
      'zh-TW': '剛強同在',
      en: 'Courage & Presence',
      ja: '主の臨在と勇気',
      ko: '담대함과 동행',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n约书亚面对未知的前路并非靠自己毫无畏惧，而是神亲自应许“无论往哪里去，必与你同在”，这同在就是胆量的根基。\n\n### 给今天的一点温暖\n\n勇敢面对今天原本想逃避的一件正事，记住神与你同行。',
      'zh-TW': '### 陪你讀這句經文\n\n約書亞面對未知的前路並非靠自己毫無畏懼，而是神親自應許「無論往哪裡去，必與你同在」，這同在就是膽量的根基。\n\n### 給今天的一點溫暖\n\n勇敢面對今天原本想逃避的一件正事，記住神與你同行。',
      en: '### Reading With You\n\nCourage in Scripture is never self-manufactured bravery; it flows directly from the promise of God’s constant presence.\n\n### A Little Warmth for Today\n\nStep toward one responsibility you felt hesitant about today, trusting God walks beside you.',
      ja: '### この言葉をいっしょに\n\n聖書が語る勇気とは、自分自身の強さではなく、「主が共におられる」という確かな約束から生まれます。\n\n### 今日への小さなぬくもり\n\n先延ばしにしていた大切な務めに、主の臨在を信じて今日一歩踏み出しましょう。',
      ko: '### 함께 읽는 말씀\n\n성경적 담대함은 타고난 용기가 아니라 “어디로 가든지 함께하겠다”는 하나님의 임재의 약속에서 나옵니다.\n\n### 오늘을 위한 작은 온기\n\n두려움 때문에 미뤄 두었던 일 하나를 주님의 동행을 믿으며 오늘 용기 있게 마주해 보세요.',
    },
  },
  {
    id: 'psalm-91-1-2',
    ref: {
      'zh-CN': '诗篇 91:1-2',
      'zh-TW': '詩篇 91:1-2',
      en: 'Psalm 91:1-2',
      ja: '詩編 91:1-2',
      ko: '시편 91:1-2',
    },
    text: {
      'zh-CN': '住在至高者隐密处的，必住在全能者的荫下。我要论到耶和华说：他是我的避难所，是我的山寨，是我的神，是我所倚靠的。',
      'zh-TW': '住在至高者隱密處的，必住在全能者的蔭下。我要論到耶和華說：他是我的避難所，是我的山寨，是我的神，是我所倚靠的。',
      en: 'He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty. I will say of the Lord, He is my refuge and my fortress: my God; in him will I trust.',
      ja: 'いと高き者の隠れ場に住む者、全能者の陰にやどる者は、主にむかって言う、「わが避け所、わが城、わが信頼しまつるわが神」と。',
      ko: '지존자의 은밀한 곳에 거주하며 전능자의 그늘 아래에 사는 자여, 나는 여호와를 향하여 말하기를 그는 나의 피난처요 나의 요새요 내가 의뢰하는 하나님이라 하리니.',
    },
    theme: {
      'zh-CN': '至高避难所',
      'zh-TW': '至高避難所',
      en: 'Refuge & Fortress',
      ja: 'いと高き方の陰',
      ko: '은밀한 피난처',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n世间没有绝对安全的堡垒，唯有住在神里面的灵魂能享有全能者翅膀荫下的遮蔽与安稳。\n\n### 给今天的一点温暖\n\n把这份“隐密处”带入日常，随时在心底向神呼求，使祂成为你第一时间的避难所。',
      'zh-TW': '### 陪你讀這句經文\n\n世間沒有絕對安全的堡壘，唯有住在神裡面的靈魂能享有全能者翅膀蔭下的遮蔽與安穩。\n\n### 給今天的一點溫暖\n\n把這份「隱密處」帶入日常，隨時在心底向神呼求，使祂成為你第一時間的避難所。',
      en: '### Reading With You\n\nWhen outward circumstances feel unpredictable, dwelling close to God provides an unshakable sanctuary for the soul.\n\n### A Little Warmth for Today\n\nTurn first to prayer—not panic—whenever an unexpected concern arises today.',
      ja: '### この言葉をいっしょに\n\n揺れ動く世の中にあっても、主との親しい交わりに留まる魂には全能者の確かな守りが与えられます。\n\n### 今日への小さなぬくもり\n\n不安な知らせを聞いたときも、まず最初に祈りの隠れ場へと立ち返りましょう。',
      ko: '### 함께 읽는 말씀\n\n세상의 어떤 요새도 영원하지 않지만, 지존자와의 친밀한 교제 안에 거하는 영혼은 흔들리지 않는 안식을 누립니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 예상치 못한 근심이 찾아올 때 걱정보다 먼저 기도의 피난처로 달려가세요.',
    },
  },
  {
    id: '1-john-4-19',
    ref: {
      'zh-CN': '约翰一书 4:19',
      'zh-TW': '約翰一書 4:19',
      en: '1 John 4:19',
      ja: 'ヨハネの第一の手紙 4:19',
      ko: '요한일서 4:19',
    },
    text: {
      'zh-CN': '我们爱，因为神先爱我们。',
      'zh-TW': '我們愛，因為神先愛我們。',
      en: 'We love him, because he first loved us.',
      ja: 'わたしたちが愛し合うのは、神がまずわたしたちを愛してくださったからである。',
      ko: '우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라.',
    },
    theme: {
      'zh-CN': '爱的源头',
      'zh-TW': '愛的源頭',
      en: 'First Loved',
      ja: '愛の源',
      ko: '먼저 베푸신 사랑',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n基督徒之所以有力量去爱不可爱的人，不是因为自己天生良善，而是因为我们先从神领受了丰盛无条件的爱。\n\n### 给今天的一点温暖\n\n向一位近期疲惫的亲友发一句真诚鼓励或为他祷告。',
      'zh-TW': '### 陪你讀這句經文\n\n基督徒之所以有力量去愛不可愛的人，不是因為自己天生良善，而是因為我們先從神領受了豐盛無條件的愛。\n\n### 給今天的一點溫暖\n\n向一位近期疲憊的親友發一句真誠鼓勵或為他禱告。',
      en: '### Reading With You\n\nOur capacity to love flows from receiving God’s love first—He is the spring, and we are vessels overflowing.\n\n### A Little Warmth for Today\n\nSend a thoughtful note of encouragement or pray for someone who feels overlooked today.',
      ja: '### この言葉をいっしょに\n\n私たちが愛せるのは自分の力ではなく、神の豊かな愛をまず受け取っているからです。\n\n### 今日への小さなぬくもり\n\n疲れている知人や家族を一人思い起こし、励ましの言葉か祈りを届けましょう。',
      ko: '### 함께 읽는 말씀\n\n우리가 누군가를 사랑할 수 있는 이유는 우리 안에 선함이 많아서가 아니라 하나님의 먼저 주신 사랑을 받았기 때문입니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 지쳐 보이는 지인에게 따뜻한 격려의 메시지나 기도를 전해 보세요.',
    },
  },
  {
    id: 'matthew-5-14-16',
    ref: {
      'zh-CN': '马太福音 5:14-16',
      'zh-TW': '馬太福音 5:14-16',
      en: 'Matthew 5:14-16',
      ja: 'マタイによる福音書 5:14-16',
      ko: '마태복음 5:14-16',
    },
    text: {
      'zh-CN': '你们是世上的光。城造在山上是不能隐藏的。人点灯，不放在斗底下，是放在灯台上，就照亮一家的人。你们的光也当这样照在人前，叫他们看见你们的好行为，便将荣耀归给你们在天上的父。',
      'zh-TW': '你們是世上的光。城造在山上是不能隱藏的。人點燈，不放在斗底下，是放在燈台上，就照亮一家的人。你們的光也當這樣照在人前，叫他們看見你們的好行為，便將榮耀歸給你們在天上的父。',
      en: 'Ye are the light of the world. A city that is set on an hill cannot be hid. Neither do men light a candle, and put it under a bushel, but on a candlestick; and it giveth light unto all that are in the house. Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.',
      ja: 'あなたがたは、世の光である。山の上にある町は隠れることができない。また、あかりをともして、それを枡の下におく者はいない。むしろ燭台の上において、家の中のすべてのものを照らさせる。そのように、あなたがたの光を人々の前に輝かし、そして、人々があなたがたのよいおこないを見て、天にいますあなたがたの父をあがめるようにしなさい。',
      ko: '너희는 세상의 빛이라 산 위에 있는 동네가 숨겨지지 못할 것이요 사람이 등불을 켜서 말 아래에 두지 아니하고 등경 위에 두나니 이러므로 집 안 모든 사람에게 비치느니라. 이같이 너희 빛이 사람 앞에 비치게 하여 그들로 너희 착한 행실을 보고 하늘에 계신 너희 아버지께 영광을 돌리게 하라.',
    },
    theme: {
      'zh-CN': '世上的光',
      'zh-TW': '世上的光',
      en: 'Light of the World',
      ja: '世の光',
      ko: '세상의 빛',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n光不靠喧哗引人注目，却在黑暗处自然照亮。真诚的善意、公义与温柔，就是最动人的福音见证。\n\n### 给今天的一点温暖\n\n在今天的工作或家庭细节中活出诚实与温暖，让周围人感受到基督的馨香。',
      'zh-TW': '### 陪你讀這句經文\n\n光不靠喧嘩引人注目，卻在黑暗處自然照亮。真誠的善意、公義與溫柔，就是最動人的福音見證。\n\n### 給今天的一點溫暖\n\n在今天的工作或家庭細節中活出誠實與溫暖，讓周圍人感受到基督的馨香。',
      en: '### Reading With You\n\nLight shines quietly, yet transforms every corner it touches. Humble goodness points people toward the Father’s love.\n\n### A Little Warmth for Today\n\nReflect Christ’s warmth through one quiet act of integrity and kindness today.',
      ja: '### この言葉をいっしょに\n\n光は騒ぎ立てることなく、ただそこにあることで周囲を照らします。誠実さと優しさそのものが福音の証しとなります。\n\n### 今日への小さなぬくもり\n\n職場や家庭での小さな誠実さを大切にし、主の光を映し出しましょう。',
      ko: '### 함께 읽는 말씀\n\n빛은 요란하게 자신을 드러내지 않아도 어둠을 밝힙니다. 일상의 정직하고 따뜻한 행실이 가장 아름다운 복음의 증언입니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 맡겨진 작은 자리에서 그리스도의 빛을 비추는 친절과 성실을 실천하세요.',
    },
  },
  {
    id: '2-corinthians-5-17',
    ref: {
      'zh-CN': '哥林多后书 5:17',
      'zh-TW': '哥林多後書 5:17',
      en: '2 Corinthians 5:17',
      ja: 'コリント人への第二の手紙 5:17',
      ko: '고린도후서 5:17',
    },
    text: {
      'zh-CN': '若有人在基督里，他就是新造的人，旧事已过，都变成新的了。',
      'zh-TW': '若有人在基督裡，他就是新造的人，舊事已過，都變成新的了。',
      en: 'Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.',
      ja: 'だれでもキリストにあるならば、その人は新しく造られた者である。古いものは過ぎ去った、見よ、すべてが新しくなったのである。',
      ko: '그런즉 누구든지 그리스도 안에 있으면 새로운 피조물이라 이전 것은 지나갔으니 보라 새 것이 되었도다.',
    },
    theme: {
      'zh-CN': '新造生命',
      'zh-TW': '新造生命',
      en: 'New Creation',
      ja: '新しい創造',
      ko: '새로운 피조물',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n在基督里，过去的失败、愧疚与标签不能定义我们的未来。神的恩典赐下全新的身份与起点。\n\n### 给今天的一点温暖\n\n不再被昨日的懊悔绊住，怀着新造生命的感恩迎接今天。',
      'zh-TW': '### 陪你讀這句經文\n\n在基督裡，過去的失敗、愧疚與標籤不能定義我們的未來。神的恩典賜下全新的身份與起點。\n\n### 給今天的一點溫暖\n\n不再被昨日的懊悔絆住，懷著新造生命的感恩迎接今天。',
      en: '### Reading With You\n\nIn Christ, past regrets do not hold the final word over our identity. Grace gives a genuinely fresh beginning.\n\n### A Little Warmth for Today\n\nRelease yesterday’s shame to God and step into today as His beloved new creation.',
      ja: '### この言葉をいっしょに\n\nキリストにあって、過去の失敗が私たちの将来を縛ることはありません。恵みによって毎日が新しい出発となります。\n\n### 今日への小さなぬくもり\n\n昨日の悔いを主に委ね、新しいいのちの感謝をもって今日を始めましょう。',
      ko: '### 함께 읽는 말씀\n\n그리스도 안에서 과거의 실수와 후회가 우리의 미래를 결정짓지 못합니다. 은혜는 날마다 새로운 시작을 선물합니다.\n\n### 오늘을 위한 작은 온기\n\n어제의 자책을 주님 앞에 내려놓고 새 생명의 기쁨으로 오늘을 맞이하세요.',
    },
  },
  {
    id: 'psalm-34-18',
    ref: {
      'zh-CN': '诗篇 34:18',
      'zh-TW': '詩篇 34:18',
      en: 'Psalm 34:18',
      ja: '詩編 34:18',
      ko: '시편 34:18',
    },
    text: {
      'zh-CN': '耶和华靠近伤心的人，拯救灵性痛悔的人。',
      'zh-TW': '耶和華靠近傷心的人，拯救靈性痛悔的人。',
      en: 'The Lord is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',
      ja: '主は心の砕けた者に近く、魂の悔い砕かれた者を救われる。',
      ko: '여호와는 마음이 상한 자를 가까이 하시고 충심으로 통회하는 자를 구원하시는도다.',
    },
    theme: {
      'zh-CN': '怜悯与亲近',
      'zh-TW': '憐憫與親近',
      en: 'Near the Brokenhearted',
      ja: '砕かれた心のそばに',
      ko: '상한 심령의 위로',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n世人往往在人成功时围拢，在人伤心时远离；但神恰恰在人心碎低谷时格外靠近，倾听每一声压抑的叹息。\n\n### 给今天的一点温暖\n\n如果心中有未愈合的伤口，容许自己来到主前诚实倾诉，不要独自硬撑。',
      'zh-TW': '### 陪你讀這句經文\n\n世人往往在人成功時圍攏，在人傷心時遠離；但神恰恰在人心碎低谷時格外靠近，傾聽每一聲壓抑的嘆息。\n\n### 給今天的一點溫暖\n\n如果心中有未癒合的傷口，容許自己來到主前誠實傾訴，不要獨自硬撐。',
      en: '### Reading With You\n\nWhile the world drifts away during sorrow, God draws nearest when our hearts ache, hearing even our unspoken tears.\n\n### A Little Warmth for Today\n\nBring any hidden grief honestly to God in prayer today.',
      ja: '### この言葉をいっしょに\n\n人が離れていくような悲しみの谷でこそ、主はもっとも近くに寄り添い、言葉にならないため息さえ聴いてくださいます。\n\n### 今日への小さなぬくもり\n\n強がらずに心の痛みをありのまま主の前に注ぎ出してみましょう。',
      ko: '### 함께 읽는 말씀\n\n세상은 아픔 앞에서 멀어지곤 하지만, 하나님께서는 마음이 무너진 순간에 가장 가까이 다가오십니다.\n\n### 오늘을 위한 작은 온기\n\n혼자 견디려 하지 말고 마음의 슬픔을 솔직하게 주님께 아뢰어 보세요.',
    },
  },
  {
    id: 'ephesians-3-20',
    ref: {
      'zh-CN': '以弗所书 3:20',
      'zh-TW': '以弗所書 3:20',
      en: 'Ephesians 3:20',
      ja: 'エペソ人への手紙 3:20',
      ko: '에베소서 3:20',
    },
    text: {
      'zh-CN': '神能照着运行在我们心里的大力，充充足足地成就一切，超过我们所求所想的。',
      'zh-TW': '神能照著運行在我們心裡的大力，充充足足地成就一切，超過我們所求所想的。',
      en: 'Now unto him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us.',
      ja: 'どうか、わたしたちのうちに働く力によって、わたしたちが求めまた思うところのすべてを、はるかに超えてかなえてくださるかたに。',
      ko: '우리 가운데서 역사하시는 능력대로 우리가 구하거나 생각하는 모든 것에 더 넘치도록 능히 하실 이에게.',
    },
    theme: {
      'zh-CN': '丰盛大能',
      'zh-TW': '豐盛大能',
      en: 'Abundant Power',
      ja: 'あふれる御力',
      ko: '넘치도록 이루시는 하나님',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n我们的想象力常受限于过去的失败和眼前的困难，但神的恩典与作为总比人所能筹算的更加宽广丰盛。\n\n### 给今天的一点温暖\n\n带着信心为一件看似很难的事祷告，把格局交给全能的主。',
      'zh-TW': '### 陪你讀這句經文\n\n我們的想像力常受限於過去的失敗和眼前的困難，但神的恩典與作為總比人所能籌算的更加寬廣豐盛。\n\n### 給今天的一點溫暖\n\n帶著信心為一件看似很難的事禱告，把格局交給全能的主。',
      en: '### Reading With You\n\nOur prayers often shrink to the size of our fears, yet God works far beyond our limited imagination.\n\n### A Little Warmth for Today\n\nPray boldly today for a situation that feels beyond human repair.',
      ja: '### この言葉をいっしょに\n\n私たちの想像は限界がありますが、神の恵みと御業は常に私たちの願いをはるかに超えて広がっています。\n\n### 今日への小さなぬくもり\n\n難しそうに見える課題のためにも、信頼をもって祈りを捧げましょう。',
      ko: '### 함께 읽는 말씀\n\n우리의 생각은 한계에 갇히기 쉽지만, 하나님의 역사는 우리가 구하고 꿈꾸는 것보다 훨씬 크고 풍성합니다.\n\n### 오늘을 위한 작은 온기\n\n불가능해 보이는 일에 대해서도 하나님의 선하신 능력을 믿고 담대히 기도해 보세요.',
    },
  },
  {
    id: 'philippians-4-6-7',
    ref: {
      'zh-CN': '腓立比书 4:6-7',
      'zh-TW': '腓立比書 4:6-7',
      en: 'Philippians 4:6-7',
      ja: 'ピリピ人への手紙 4:6-7',
      ko: '빌립보서 4:6-7',
    },
    text: {
      'zh-CN': '应当一无挂虑，只要凡事藉着祷告、祈求和感谢，将你们所要的告诉神。神所赐、出人意外的平安，必在基督耶稣里保守你们的心怀意念。',
      'zh-TW': '應當一無掛慮，只要凡事藉著禱告、祈求和感謝，將你們所要的告訴神。神所賜、出人意外的平安，必在基督耶穌裡保守你們的心懷意念。',
      en: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
      ja: '何事も思い煩ってはならない。ただ、事ごとに、感謝をもって祈と願いとをささげ、あなたがたの求めるところを神に申し上げるがよい。そうすれば、人知ではとうてい測り知ることのできない神の平安が、あなたがたの心と思いとを、キリスト・イエスにあって守るであろう。',
      ko: '아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라. 그리하면 모든 지각에 뛰어난 하나님의 평강이 그리스도 예수 안에서 너희 마음과 생각을 지키시리라.',
    },
    theme: {
      'zh-CN': '祷告与平安',
      'zh-TW': '禱告與平安',
      en: 'Peace Through Prayer',
      ja: '祈りと平安',
      ko: '기도와 평강',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n用祷告和感谢代替焦虑的反刍，神就会派遣祂的平安像忠诚的哨兵一样，守卫我们脆弱的心思与意念。\n\n### 给今天的一点温暖\n\n每当忧虑浮现时，立刻把它转化为一句带着感恩的祷告。',
      'zh-TW': '### 陪你讀這句經文\n\n用禱告和感謝代替焦慮的反芻，神就會派遣祂的平安像忠誠的哨兵一樣，守衛我們脆弱的心思與意念。\n\n### 給今天的一點溫暖\n\n每當憂慮浮現時，立刻把它轉化為一句帶著感恩的禱告。',
      en: '### Reading With You\n\nTrading worry for thankful prayer invites God’s peace to stand guard over our anxious thoughts like a faithful sentinel.\n\n### A Little Warmth for Today\n\nWhenever worry surfaces today, immediately convert it into a short prayer of thanks and petition.',
      ja: '### この言葉をいっしょに\n\n思い煩いを感謝の祈りへと変えるとき、人知を超えた神の平安が衛兵のように私たちの心を守ってくださいます。\n\n### 今日への小さなぬくもり\n\n不安が浮かぶたびに、その場で短い祈りと感謝を主に捧げましょう。',
      ko: '### 함께 읽는 말씀\n\n염려를 감사와 기도로 바꿀 때, 하나님의 평강이 든든한 파수꾼처럼 우리의 마음과 생각을 지켜 줍니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 걱정이 떠오르는 순간마다 곧바로 감사가 담긴 짧은 기도로 바꾸어 보세요.',
    },
  },
  {
    id: 'psalm-27-4',
    ref: {
      'zh-CN': '诗篇 27:4',
      'zh-TW': '詩篇 27:4',
      en: 'Psalm 27:4',
      ja: '詩編 27:4',
      ko: '시편 27:4',
    },
    text: {
      'zh-CN': '有一件事，我曾求耶和华，我仍要寻求：就是一生一世住在耶和华的殿中，瞻仰他的荣美，在他的殿里求问。',
      'zh-TW': '有一件事，我曾求耶和華，我仍要尋求：就是一生一世住在耶和華的殿中，瞻仰他的榮美，在他的殿裡求問。',
      en: 'One thing have I desired of the Lord, that will I seek after; that I may dwell in the house of the Lord all the days of my life, to behold the beauty of the Lord, and to enquire in his temple.',
      ja: 'わたしは一つの事を主に願った、わたしはそれを求める。わたしの生きるかぎり、主の家に住んで、主のうるわしきを見、その宮で尋ねきわめることを。',
      ko: '내가 여호와께 바라는 한 가지 일 그것을 구하리니 곧 내가 내 평생에 여호와의 집에 살면서 여호와의 아름다움을 바라보며 그의 성전에서 사모하는 그것이라.',
    },
    theme: {
      'zh-CN': '瞻仰荣美',
      'zh-TW': '瞻仰榮美',
      en: 'Beholding His Beauty',
      ja: '主の麗しさを仰ぐ',
      ko: '주의 아름다움',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n人生的请求可以有千百件，但灵命最深的满足来自于单单渴慕神的同在，在祂的荣美中寻得生命的焦点。\n\n### 给今天的一点温暖\n\n在今日的祷告中，不只祈求礼物，也单纯向主表达对祂的爱与敬拜。',
      'zh-TW': '### 陪你讀這句經文\n\n人生的請求可以有千百件，但靈命最深的滿足來自於單單渴慕神的同在，在祂的榮美中尋得生命的焦點。\n\n### 給今天的一點溫暖\n\n在今日的禱告中，不只祈求禮物，也單純向主表達對祂的愛與敬拜。',
      en: '### Reading With You\n\nAmid a thousand daily distractions, the soul finds its true center in seeking God Himself rather than merely His gifts.\n\n### A Little Warmth for Today\n\nSpend a moment today simply praising God for who He is.',
      ja: '### この言葉をいっしょに\n\n多くの願い事の中でも、魂の最も深い喜びは神ご自身の臨在を慕い求めることにあります。\n\n### 今日への小さなぬくもり\n\n今日の祈りでは願い事だけでなく、主への純粋な礼拝の言葉を捧げてみましょう。',
      ko: '### 함께 읽는 말씀\n\n수많은 기도 제목 가운데서도 영혼의 가장 깊은 만족은 하나님의 선물보다 하나님 자체를 사모하는 데 있습니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 기도 가운데 무언가를 구하기에 앞서 주님의 아름다우심을 먼저 찬양해 보세요.',
    },
  },
  {
    id: 'colossians-3-23',
    ref: {
      'zh-CN': '歌罗西书 3:23',
      'zh-TW': '歌羅西書 3:23',
      en: 'Colossians 3:23',
      ja: 'コロサイ人への手紙 3:23',
      ko: '골로새서 3:23',
    },
    text: {
      'zh-CN': '无论作什么，都要从心里作，像是给主作的，不是给人作的。',
      'zh-TW': '無論作什麼，都要從心裡作，像是給主作的，不是給人作的。',
      en: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.',
      ja: '何をするにも、人に対してではなく、主に対してするように、心から働きなさい。',
      ko: '무슨 일을 하든지 마음을 다하여 주께 하듯 하고 사람에게 하듯 하지 말라.',
    },
    theme: {
      'zh-CN': '忠心服事',
      'zh-TW': '忠心服事',
      en: 'Wholehearted Service',
      ja: '主への奉仕',
      ko: '주께 하듯 하는 삶',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n哪怕是最平凡的日常事务，只要怀着向主摆上的心去完成，平凡的工作就会散发出圣洁敬拜的光芒。\n\n### 给今天的一点温暖\n\n带着感恩与敬虔的态度完成手头一件看似琐碎的任务。',
      'zh-TW': '### 陪你讀這句經文\n\n哪怕是最平凡的日常事務，只要懷著向主擺上的心去完成，平凡的工作就會散發出聖潔敬拜的光芒。\n\n### 給今天的一點溫暖\n\n帶著感恩與敬虔的態度完成手頭一件看似瑣碎的任務。',
      en: '### Reading With You\n\nEven ordinary daily labor becomes sacred worship when offered wholeheartedly to Christ rather than for human applause.\n\n### A Little Warmth for Today\n\nTreat one mundane chore or task today as an act of quiet worship to the Lord.',
      ja: '### この言葉をいっしょに\n\n日常のありふれた仕事であっても、主への愛をもって誠実に果たすなら、それは尊い礼拝となります。\n\n### 今日への小さなぬくもり\n\n目の前の小さな務めを、主への感謝を込めて丁寧に行いましょう。',
      ko: '### 함께 읽는 말씀\n\n평범한 일상의 노동이라도 사람 눈치가 아닌 주님을 향한 마음으로 감당할 때 거룩한 예배가 됩니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 마주한 사소한 일 하나도 주님께 드리듯 정성껏 감당해 보세요.',
    },
  },
  {
    id: 'psalm-55-22',
    ref: {
      'zh-CN': '诗篇 55:22',
      'zh-TW': '詩篇 55:22',
      en: 'Psalm 55:22',
      ja: '詩編 55:22',
      ko: '시편 55:22',
    },
    text: {
      'zh-CN': '你要把你的重担卸给耶和华，他必抚养你，他永不叫义人动摇。',
      'zh-TW': '你要把你的重擔卸給耶和華，他必撫養你，他永不叫義人動搖。',
      en: 'Cast thy burden upon the Lord, and he shall sustain thee: he shall never suffer the righteous to be moved.',
      ja: 'あなたの荷を主にゆだねよ。主はあなたをささえられる。主は正しい人の動かされるのを、とこしえに許されない。',
      ko: '네 짐을 여호와께 맡기라 그가 너를 붙드시고 의인의 요동함을 영원히 허락하지 아니하시리로다.',
    },
    theme: {
      'zh-CN': '卸下重担',
      'zh-TW': '卸下重擔',
      en: 'Sustained by God',
      ja: '主の支え',
      ko: '붙드시는 주님',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n神并非只让我们卸下担子却不托住我们；相反，祂应许亲自抚养、搀扶，在风浪中不叫信赖祂的人彻底摇动。\n\n### 给今天的一点温暖\n\n写下让你挂心的一件事并为其祷告，刻意练习不再反复纠结。',
      'zh-TW': '### 陪你讀這句經文\n\n神並非只讓我們卸下擔子卻不托住我們；相反，祂應許親自撫養、攙扶，在風浪中不叫信賴祂的人徹底搖動。\n\n### 給今天的一點溫暖\n\n寫下讓你掛心的一件事並為其禱告，刻意練習不再反覆糾結。',
      en: '### Reading With You\n\nGod does not merely tell us to drop our burdens; He promises to sustain us personally so we will not collapse.\n\n### A Little Warmth for Today\n\nRelease one anxious worry in prayer today and resist picking it back up.',
      ja: '### この言葉をいっしょに\n\n主は重荷を受け取るだけでなく、私たち自身を支え、嵐の中でも揺るがないように守ってくださいます。\n\n### 今日への小さなぬくもり\n\n気がかりなことを祈りに委ね、繰り返し思い悩むのを手放してみましょう。',
      ko: '### 함께 읽는 말씀\n\n하나님은 짐만 받으시는 것이 아니라 우리 영혼을 직접 붙드시고 흔들리지 않게 지켜 주십니다.\n\n### 오늘을 위한 작은 온기\n\n마음을 짓누르던 고민을 기도로 맡긴 뒤 다시 걱정으로 집어 들지 않도록 마음을 지키세요.',
    },
  },
  {
    id: 'hebrews-12-1-2',
    ref: {
      'zh-CN': '希伯来书 12:1-2',
      'zh-TW': '希伯來書 12:1-2',
      en: 'Hebrews 12:1-2',
      ja: 'ヘブル人への手紙 12:1-2',
      ko: '히브리서 12:1-2',
    },
    text: {
      'zh-CN': '我们既有这许多的见证人，如同云彩围着我们，就当放下各样的重担，脱去容易缠累我们的罪，存心忍耐，奔那摆在我们前头的路程，仰望为我们信心创始成终的耶稣。',
      'zh-TW': '我們既有這許多見證人，如同雲彩圍著我們，就當放下各樣的重擔，脫去容易纏累我們的罪，存心忍耐，奔那擺在我們前頭的路程，仰望為我們信心創始成終的耶穌。',
      en: 'Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us, looking unto Jesus the author and finisher of our faith.',
      ja: 'こういうわけで、わたしたちは、このような多くの証人に雲のように囲まれているのであるから、いっさいの重荷と、からみつく罪とをかなぐり捨てて、わたしたちの参加すべき競走を、耐え忍んで走りぬこうではないか。信仰の導き手であり、またその完成者であるイエスを仰ぎ見つつ、走ろうではないか。',
      ko: '이러므로 우리에게 구름 같이 둘러싼 허다한 증인들이 있으니 모든 무거운 것과 얽매이기 쉬운 죄를 벗어 버리고 인내로써 우리 앞에 당한 경주를 하며, 믿음의 주요 또 온전하게 하시는 이인 예수를 바라보자.',
    },
    theme: {
      'zh-CN': '仰望耶稣',
      'zh-TW': '仰望耶穌',
      en: 'Looking unto Jesus',
      ja: 'イエスを仰ぎ見る',
      ko: '예수를 바라보자',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n人生的信仰赛程不是短跑，而是需要忍耐的长途奔跑。我们之所以能坚持，因为起跑线与终点线都是主耶稣自己。\n\n### 给今天的一点温暖\n\n辨识并放下一件消耗你灵命的无效执念，把目光重新定睛在基督身上。',
      'zh-TW': '### 陪你讀這句經文\n\n人生的信仰賽程不是短跑，而是需要忍耐的長途奔跑。我們之所以能堅持，因為起跑線與終點線都是主耶穌自己。\n\n### 給今天的一點溫暖\n\n辨識並放下一件消耗你靈命的無效執念，把目光重新定睛在基督身上。',
      en: '### Reading With You\n\nFaith is an endurance race, not a sprint. We keep going by fixing our gaze on Jesus, who began and will complete our faith.\n\n### A Little Warmth for Today\n\nLay down one unhelpful distraction today and refocus your heart on Christ.',
      ja: '### この言葉をいっしょに\n\n信仰の歩みは短距離走ではなく忍耐を要する長距離走です。主イエスご自身が私たちの信仰の始めであり終わりです。\n\n### 今日への小さなぬくもり\n\n心を散らすものを一つ手放し、主イエスに視線を定め直しましょう。',
      ko: '### 함께 읽는 말씀\n\n믿음의 여정은 단거리 질주가 아니라 인내가 필요한 경주입니다. 믿음의 시작과 완성이신 예수님을 바라볼 때 끝까지 달릴 수 있습니다.\n\n### 오늘을 위한 작은 온기\n\n마음을 얽매는 불필요한 염려 하나를 벗어 던지고 예수님께 시선을 고정하세요.',
    },
  },
  {
    id: 'psalm-118-24',
    ref: {
      'zh-CN': '诗篇 118:24',
      'zh-TW': '詩篇 118:24',
      en: 'Psalm 118:24',
      ja: '詩編 118:24',
      ko: '시편 118:24',
    },
    text: {
      'zh-CN': '这是耶和华所定的日子，我们在其中要高兴欢喜！',
      'zh-TW': '這是耶和華所定的日子，我們在其中要高興歡喜！',
      en: 'This is the day which the Lord hath made; we will rejoice and be glad in it.',
      ja: 'これこそ主の造られた日である。わたしたちはこの日に喜び楽しもう。',
      ko: '이 날은 여호와께서 정하신 것이라 이 날에 우리가 즐거워하고 기뻐하리로다.',
    },
    theme: {
      'zh-CN': '感恩今日',
      'zh-TW': '感恩今日',
      en: 'Gift of Today',
      ja: '今日という恵み',
      ko: '주신 오늘의 기쁨',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n每一个清晨都不是理所当然的，而是造物主赐予的礼物。欢喜不是忽视难处，而是选择在今日依然看见神同在的恩典。\n\n### 给今天的一点温暖\n\n用感恩的心迎接这一天，不把今天全部消耗在对明天的担忧里。',
      'zh-TW': '### 陪你讀這句經文\n\n每一個清晨都不是理所當然的，而是造物主賜予的禮物。歡喜不是忽視難處，而是選擇在今日依然看見神同在的恩典。\n\n### 給今天的一點溫暖\n\n用感恩的心迎接這一天，不把今天全部消耗在對明天的擔憂裡。',
      en: '### Reading With You\n\nEvery morning is a gift crafted by God. Joy is choosing to see His grace right here in today rather than surrendering today to tomorrow’s worries.\n\n### A Little Warmth for Today\n\nGreet this day with gratitude and share kindness with someone you meet.',
      ja: '### この言葉をいっしょに\n\nすべての朝は当たり前のことではなく、主が造ってくださった贈り物です。今日という日の中に主の恵みを見いだしましょう。\n\n### 今日への小さなぬくもり\n\n明日の心配で今日を覆うのではなく、今日の恵みに感謝して過ごしましょう。',
      ko: '### 함께 읽는 말씀\n\n오늘이라는 하루는 우연이 아니라 하나님께서 친히 정하시고 선물하신 날입니다. 기쁨은 상황보다 주님의 동행을 선택하는 태도입니다.\n\n### 오늘을 위한 작은 온기\n\n내일의 걱정으로 오늘을 소진하지 말고 주신 오늘을 감사로 누리세요.',
    },
  },
  {
    id: 'mark-11-24',
    ref: {
      'zh-CN': '马可福音 11:24',
      'zh-TW': '馬可福音 11:24',
      en: 'Mark 11:24',
      ja: 'マルコによる福音書 11:24',
      ko: '마가복음 11:24',
    },
    text: {
      'zh-CN': '所以我告诉你们，凡你们祷告祈求的，无论是什么，只要信是得着的，就必得着。',
      'zh-TW': '所以我告訴你們，凡你們禱告祈求的，無論是什麼，只要信是得著的，就必得著。',
      en: 'Therefore I say unto you, What things soever ye desire, when ye pray, believe that ye receive them, and ye shall have them.',
      ja: 'それだから、あなたがたに言うが、なんでも祈り求めることは、すでにかなえられたと信じなさい。そうすれば、そのとおりになるであろう。',
      ko: '그러므로 내가 너희에게 말하노니 무엇이든지 기도하고 구하는 것은 받은 줄로 믿으라 그리하면 너희에게 그대로 되리라.',
    },
    theme: {
      'zh-CN': '信心祷告',
      'zh-TW': '信心禱告',
      en: 'Faithful Prayer',
      ja: '信仰の祈り',
      ko: '믿음의 기도',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n真正的祷告不是向神下命令，而是怀着儿女对天父的信赖去求问，并深信祂垂听、祂也必按最美的旨意成全。\n\n### 给今天的一点温暖\n\n为自己或他人作一次具体而充满信赖的祷告，并安静等候神的回应。',
      'zh-TW': '### 陪你讀這句經文\n\n真正的禱告不是向神下命令，而是懷著兒女對天父的信賴去求問，並深信祂垂聽、祂也必按最美的旨意成全。\n\n### 給今天的一點溫暖\n\n為自己或他人作一次具體而充滿信賴的禱告，並安靜等候神的回應。',
      en: '### Reading With You\n\nPrayer is not forcing God’s hand, but trusting our Father’s loving readiness to hear and answer according to His perfect wisdom.\n\n### A Little Warmth for Today\n\nPray specifically for one person in need today with quiet confidence in God’s care.',
      ja: '### この言葉をいっしょに\n\n真の祈りとは神に命令することではなく、父なる神が必ず聴いて最善をなしてくださるという子としての信頼です。\n\n### 今日への小さなぬくもり\n\n誰かのために具体的な祈りを一つ捧げ、主の御手に委ねましょう。',
      ko: '### 함께 읽는 말씀\n\n기도는 하나님께 요구를 관철하는 수단이 아니라, 자녀의 음성을 기쁘게 들으시는 아버지를 향한 깊은 신뢰의 고백입니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 한 사람의 이름을 부르며 주님의 선하신 응답을 신뢰하는 기도를 드려 보세요.',
    },
  },
  {
    id: 'isaiah-41-10',
    ref: {
      'zh-CN': '以赛亚书 41:10',
      'zh-TW': '以賽亞書 41:10',
      en: 'Isaiah 41:10',
      ja: 'イザヤ書 41:10',
      ko: '이사야 41:10',
    },
    text: {
      'zh-CN': '你不要害怕，因为我与你同在；不要惊惶，因为我是你的神。我必坚固你，我必帮助你；我必用我公义的右手扶持你。',
      'zh-TW': '你不要害怕，因為我與你同在；不要驚惶，因為我是你的神。我必堅固你，我必幫助你；我必用我公義的右手扶持你。',
      en: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
      ja: '恐れてはならない、わたしはあなたと共にいる。驚いてはならない、わたしはあなたの神である。わたしはあなたを強くし、あなたを助け、わが勝利の右の手をもって、あなたをささえる。',
      ko: '두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라 내가 너를 굳세게 하리라 참으로 너를 도와 주리라 참으로 나의 의로운 오른손으로 너를 붙들리라.',
    },
    theme: {
      'zh-CN': '神必扶持',
      'zh-TW': '神必扶持',
      en: 'Do Not Fear',
      ja: '主の支えと助け',
      ko: '두려워 말라',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n在这节经文里，神连用了三个“我必”：坚固、帮助、扶持。我们之所以能走出恐惧，是因为神亲手托住我们。\n\n### 给今天的一点温暖\n\n当你心中升起莫名的不安时，慢声诵读这节经文，体会神右手的稳固托举。',
      'zh-TW': '### 陪你讀這句經文\n\n在這節經文裡，神連用了三個「我必」：堅固、幫助、扶持。我們之所以能走出恐懼，是因為神親手托住我們。\n\n### 給今天的一點溫暖\n\n當你心中升起莫名的不安時，慢聲誦讀這節經文，體會神右手的穩固托舉。',
      en: '### Reading With You\n\nThree steadfast promises anchor this verse: God will strengthen, help, and uphold His children when fear tries to overwhelm.\n\n### A Little Warmth for Today\n\nRead this verse aloud slowly whenever anxiety tries to steal your peace.',
      ja: '### この言葉をいっしょに\n\n「強くし、助け、ささえる」という三つの確かな約束が、恐れに揺れる私たちの足をしっかり支えてくれます。\n\n### 今日への小さなぬくもり\n\n不安を感じたとき、この御言葉を声に出してゆっくり味わってみましょう。',
      ko: '### 함께 읽는 말씀\n\n굳세게 하고, 도우며, 붙드시겠다는 세 가지 약속이 두려움에 흔들리는 우리를 든든히 받쳐 줍니다.\n\n### 오늘을 위한 작은 온기\n\n마음이 불안해질 때 이 말씀을 천천히 소리 내어 읽으며 주님의 손길을 묵상하세요.',
    },
  },
  {
    id: 'psalm-119-105',
    ref: {
      'zh-CN': '诗篇 119:105',
      'zh-TW': '詩篇 119:105',
      en: 'Psalm 119:105',
      ja: '詩編 119:105',
      ko: '시편 119:105',
    },
    text: {
      'zh-CN': '你的话是我脚前的灯，是我路上的光。',
      'zh-TW': '你的話是我腳前的燈，是我路上的光。',
      en: 'Thy word is a lamp unto my feet, and a light unto my path.',
      ja: 'あなたのみ言葉はわたしの足のともしび、わたしの道の光です。',
      ko: '주의 말씀은 내 발에 등이요 내 길에 빛이니이다.',
    },
    theme: {
      'zh-CN': '圣言如光',
      'zh-TW': '聖言如光',
      en: 'Lamp and Light',
      ja: '御言葉の光',
      ko: '발의 등불',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n古时的油灯不能一次照亮千里之外，却足以照亮脚下的下一步。神的话语也常常这样，温柔地照亮我们今天该走的路。\n\n### 给今天的一点温暖\n\n每天坚持读几节圣经，让圣言一步一步指引你的日常决定。',
      'zh-TW': '### 陪你讀這句經文\n\n古時的油燈不能一次照亮千里之外，卻足以照亮腳下的下一步。神的話語也常常這樣，溫柔地照亮我們今天該走的路。\n\n### 給今天的一點溫暖\n\n每天堅持讀幾節聖經，讓聖言一步一步指引你的日常決定。',
      en: '### Reading With You\n\nAn ancient oil lamp does not illuminate miles ahead, but clearly lights the very next step. So God’s Word guides us day by day.\n\n### A Little Warmth for Today\n\nRead a short passage of Scripture tonight and let it guide your next faithful step.',
      ja: '### この言葉をいっしょに\n\nともしびは遠くまで照らすのではなく、今踏み出す一歩先を確かに照らします。御言葉もまた、今日必要な導きを与えてくれます。\n\n### 今日への小さなぬくもり\n\n毎日数節でも聖書を開き、今日の一歩を御言葉の光で照らしていただきましょう。',
      ko: '### 함께 읽는 말씀\n\n고대의 등불은 저 먼 미래를 한눈에 비추진 않아도 바로 내딛을 한 걸음은 선명하게 비춥니다. 말씀이 오늘 우리의 걸음을 그렇게 비추십니다.\n\n### 오늘을 위한 작은 온기\n\n하루에 몇 절이라도 성경을 묵상하며 오늘 내딛을 믿음의 걸음을 비추어 보세요.',
    },
  },
  {
    id: '2-corinthians-12-9',
    ref: {
      'zh-CN': '哥林多后书 12:9',
      'zh-TW': '哥林多後書 12:9',
      en: '2 Corinthians 12:9',
      ja: 'コリント人への第二の手紙 12:9',
      ko: '고린도후서 12:9',
    },
    text: {
      'zh-CN': '他对我说：“我的恩典够你用的，因为我的能力是在人的软弱上显得完全。”所以，我更喜欢夸自己的软弱，好叫基督的能力覆庇我。',
      'zh-TW': '他對我說：「我的恩典夠你用的，因為我的能力是在人的軟弱上顯得完全。」所以，我更喜歡誇自己的軟弱，好叫基督的能力覆庇我。',
      en: 'And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness. Most gladly therefore will I rather glory in my infirmities, that the power of Christ may rest upon me.',
      ja: 'ところが、主が言われた、「わたしの恵みはあなたに対して十分である。わたしの力は弱いところに完全にあらわれる」。それだから、キリストの力がわたしに宿るように、むしろ、喜んで自分の弱さを誇ろう。',
      ko: '나에게 이르시기를 내 은혜가 네게 족하도다 이는 내 능력이 약한 데서 온전하여짐이라 하신지라 그러므로 도리어 크게 기뻐함으로 나의 여러 약한 것들에 대하여 자랑하리니 이는 그리스도의 능력이 내게 머물게 하려 함이라.',
    },
    theme: {
      'zh-CN': '恩典够用',
      'zh-TW': '恩典夠用',
      en: 'Sufficient Grace',
      ja: '十分な恵み',
      ko: '족한 은혜',
    },
    reflection: {
      'zh-CN': '### 陪你读这句经文\n\n我们总想隐藏自己的软弱，但主告诉保罗，人的尽头恰恰是神能力彰显的舞台。软弱不再是羞耻，而是承接恩典的器皿。\n\n### 给今天的一点温暖\n\n接纳自己有限的边界，在感到不足之处仰望基督的能力。',
      'zh-TW': '### 陪你讀這句經文\n\n我們總想隱藏自己的軟弱，但主告訴保羅，人的盡頭恰恰是神能力彰顯的舞台。軟弱不再是羞恥，而是承接恩典的器皿。\n\n### 給今天的一點溫暖\n\n接納自己有限的邊界，在感到不足之處仰望基督的能力。',
      en: '### Reading With You\n\nInstead of hiding our frailty, Christ invites us to see human weakness as the very place where His grace shines most brightly.\n\n### A Little Warmth for Today\n\nInvite Christ’s strength into the exact area where you feel inadequate today.',
      ja: '### この言葉をいっしょに\n\n弱さを隠そうとしがちな私たちに、主は「弱いところにこそキリストの力が宿る」と教えてくださいます。\n\n### 今日への小さなぬくもり\n\n自分の弱さを恥じるのではなく、主の恵みを受け取る場所としてお委ねしましょう。',
      ko: '### 함께 읽는 말씀\n\n우리는 약함을 감추려 하지만 주님은 인간의 연약함이야말로 하나님의 능력이 가장 온전히 드러나는 통로라고 말씀하십니다.\n\n### 오늘을 위한 작은 온기\n\n오늘 스스로 부족하다고 느끼는 그 지점에 그리스도의 은혜가 머물도록 기도해 보세요.',
    },
  },
];

export const DAILY_VERSE_COUNT = DAILY_VERSES.length;

export function getAllVerseIds(): string[] {
  return DAILY_VERSES.map((entry) => entry.id);
}

export function getVerseEntryById(
  id: string
): { index: number; entry: LocalizedVerseEntry } | null {
  const index = DAILY_VERSES.findIndex((entry) => entry.id === id);
  if (index === -1) return null;
  return { index, entry: DAILY_VERSES[index] };
}

export function getVerseByIndex(index: number, lang: Language): { index: number; verse: LocalizedVerseView } {
  const safeLang: Language = DAILY_VERSES[0].ref[lang] ? lang : 'zh-CN';
  const normalizedIndex = ((index % DAILY_VERSES.length) + DAILY_VERSES.length) % DAILY_VERSES.length;
  const entry = DAILY_VERSES[normalizedIndex];

  return {
    index: normalizedIndex,
    verse: {
      id: entry.id,
      ref: entry.ref[safeLang],
      text: entry.text[safeLang],
      theme: entry.theme[safeLang],
      reflection: entry.reflection[safeLang],
    },
  };
}

export function getDailyVerseIndexByUTCDate(): number {
  const now = new Date();
  const startOfUtcYear = Date.UTC(now.getUTCFullYear(), 0, 0);
  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  const dayOfYear = Math.floor((todayUtc - startOfUtcYear) / 86400000);
  return ((dayOfYear % DAILY_VERSES.length) + DAILY_VERSES.length) % DAILY_VERSES.length;
}

export function getDailyVerseByDate(lang: Language): { index: number; verse: LocalizedVerseView } {
  return getVerseByIndex(getDailyVerseIndexByUTCDate(), lang);
}

export function getRandomVerseIndex(excludeIndex?: number): number {
  if (DAILY_VERSES.length <= 1) return 0;
  let candidate = Math.floor(Math.random() * DAILY_VERSES.length);
  if (excludeIndex !== undefined && candidate === excludeIndex) {
    candidate = (candidate + 1) % DAILY_VERSES.length;
  }
  return candidate;
}
