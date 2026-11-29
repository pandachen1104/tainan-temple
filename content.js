const stations = [
  {
    id: 'temple', color: 'coral', icon: '🏮',
    name: '{祀典武廟|ㄙˋ ㄉㄧㄢˇ ㄨˇ ㄇㄧㄠˋ}',
    place: '中西區永福路二段 229 號',
    hook: '為什麼大家會來這裡拜{關公|ㄍㄨㄢ ㄍㄨㄥ}？',
    photoAlt: '祀典武廟外觀，可看到紅色牆面和彎翹的屋頂',
    photoTitle: '祀典武廟一景', author: 'Mrmarkertw', license: '4.0',
    photoSource: 'https://commons.wikimedia.org/wiki/File:祀典武廟一景.jpg',
    storySource: 'https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=28',
    storySourceLabel: '內政部臺灣宗教文化地圖',
    story: '你聽過{關公|ㄍㄨㄢ ㄍㄨㄥ}嗎？他的名字叫{關羽|ㄍㄨㄢ ㄩˇ}，是很久以前的一位{將領|ㄐㄧㄤˋ ㄌㄧㄥˇ}。後來，人們在故事裡記住他勇敢、重情義的樣子，也把他當成神明來{敬奉|ㄐㄧㄥˋ ㄈㄥˋ}。清朝時，官方也在這裡依照{禮儀|ㄌㄧˇ ㄧˊ}祭拜關公。直到今天，這座廟仍有人來{祈福|ㄑㄧˊ ㄈㄨˊ}。',
    task: '站在廟外看一看。找到紅色牆面或彎翹的{屋頂|ㄨ ㄉㄧㄥˇ}，指給同伴看。',
    check: '我找到一項特色，也指給同伴看了。',
    question: '這座廟主要{祭拜|ㄐㄧˋ ㄅㄞˋ}誰？',
    options: ['{媽祖|ㄇㄚ ㄗㄨˇ}', '{關公|ㄍㄨㄢ ㄍㄨㄥ}', '{土地公|ㄊㄨˇ ㄉㄧˋ ㄍㄨㄥ}'], answer: 1,
    feedback: '答對了！{關公|ㄍㄨㄢ ㄍㄨㄥ}就是故事裡的關羽。'
  },
  {
    id: 'hall', color: 'mint', icon: '🥋',
    name: '{原臺南武德殿|ㄩㄢˊ ㄊㄞˊ ㄋㄢˊ ㄨˇ ㄉㄜˊ ㄉㄧㄢˋ}',
    place: '中西區忠義路二段 2 號',
    hook: '以前的人在哪裡練{劍道|ㄐㄧㄢˋ ㄉㄠˋ}？',
    photoAlt: '原臺南武德殿外觀，可看到抬高的基座、屋身和屋頂',
    photoTitle: 'Tainan Taiwan Martial-Art-Hall Butokuden-01', author: 'Photo by CEphoto, Uwe Aranas', license: '3.0',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Tainan_Taiwan_Martial-Art-Hall_Butokuden-01.jpg',
    storySource: 'https://nchdb.boch.gov.tw/assets/overview/monument/19980626000005',
    storySourceLabel: '文化部國家文化資產網',
    story: '想像一下，你穿著練習服，走進一間大{禮堂|ㄌㄧˇ ㄊㄤˊ}，準備跟同伴練{劍道|ㄐㄧㄢˋ ㄉㄠˋ}。這就是{日治時期|ㄖˋ ㄓˋ ㄕˊ ㄑㄧˊ}武德殿裡可能看到的情景。武德殿是練習{武道|ㄨˇ ㄉㄠˋ}、比賽和上課的地方。後來{忠義國小|ㄓㄨㄥ ㄧˋ ㄍㄨㄛˊ ㄒㄧㄠˇ}搬來這裡，武德殿也成了學校的禮堂。',
    task: '從老師指定的戶外位置看。由下往上找出{基座|ㄐㄧ ㄗㄨㄛˋ}、{屋身|ㄨ ㄕㄣ}、{屋頂|ㄨ ㄉㄧㄥˇ}。如果視線被擋住，也可以在照片上找。',
    check: '我由下往上找到了建築的三個部分。',
    question: '武德殿原本是做什麼用的？',
    options: ['{練武|ㄌㄧㄢˋ ㄨˇ}和比賽', '收信和寄信', '看病和拿藥'], answer: 0,
    feedback: '答對了！以前有人在這裡練{武道|ㄨˇ ㄉㄠˋ}，也在這裡比賽。'
  },
  {
    id: 'court', color: 'lavender', icon: '⚖️',
    name: '{原臺南地方法院|ㄩㄢˊ ㄊㄞˊ ㄋㄢˊ ㄉㄧˋ ㄈㄤ ㄈㄚˇ ㄩㄢˋ}',
    place: '中西區府前路一段 307 號',
    hook: '這座{圓頂|ㄩㄢˊ ㄉㄧㄥˇ}下，以前發生過什麼事？',
    photoAlt: '司法博物館的圓頂，上面有小窗和小塔',
    photoTitle: '臺南地方法院圓頂', author: 'Mrmarkertw', license: '4.0',
    photoSource: 'https://commons.wikimedia.org/wiki/File:臺南地方法院圓頂.jpg',
    storySource: 'https://www.judicial.gov.tw/tw/cp-2427-1438836-7511d-6.html',
    storySourceLabel: '司法院司法博物館',
    story: '以前，這座建築是{法院|ㄈㄚˇ ㄩㄢˋ}。有人為了處理{糾紛|ㄐㄧㄡ ㄈㄣ}來到這裡，法官會聽大家怎麼說、看{證據|ㄓㄥˋ ㄐㄩˋ}，再依照法律作判斷。法院搬走後，這棟老建築經過修復，在 2016 年以{司法博物館|ㄙ ㄈㄚˇ ㄅㄛˊ ㄨˋ ㄍㄨㄢˇ}的身分開放，讓大家認識法院的歷史。',
    task: '在戶外抬頭找{圓頂|ㄩㄢˊ ㄉㄧㄥˇ}。再跟同伴說一句：「這裡以前是＿＿，現在是＿＿。」',
    check: '我找到圓頂，也說出了這裡以前和現在的用途。',
    question: '這座古蹟現在是什麼地方？',
    options: ['車站', '練武的地方', '{司法博物館|ㄙ ㄈㄚˇ ㄅㄛˊ ㄨˋ ㄍㄨㄢˇ}'], answer: 2,
    feedback: '答對了！老{法院|ㄈㄚˇ ㄩㄢˋ}現在是司法博物館。'
  }
];

const gifts = [
  { id: 'pouch', color: 'coral', icon: '🧧', name: '{關公平安小布袋|ㄍㄨㄢ ㄍㄨㄥ ㄆㄧㄥˊ ㄢ ㄒㄧㄠˇ ㄅㄨˋ ㄉㄞˋ}', description: '以祀典武廟的關公為靈感，可以收納小卡。', slogan: '{關公伴我行|ㄍㄨㄢ ㄍㄨㄥ ㄅㄢˋ ㄨㄛˇ ㄒㄧㄥˊ}，{勇敢又平安|ㄩㄥˇ ㄍㄢˇ ㄧㄡˋ ㄆㄧㄥˊ ㄢ}！' },
  { id: 'bookmark', color: 'mint', icon: '🔖', name: '{媽祖平安書籤|ㄇㄚ ㄗㄨˇ ㄆㄧㄥˊ ㄢ ㄕㄨ ㄑㄧㄢ}', description: '以臺南大天后宮的媽祖信仰為靈感，夾在書裡剛剛好。', slogan: '{媽祖伴我看世界|ㄇㄚ ㄗㄨˇ ㄅㄢˋ ㄨㄛˇ ㄎㄢˋ ㄕˋ ㄐㄧㄝˋ}，{一路平安到家|ㄧˊ ㄌㄨˋ ㄆㄧㄥˊ ㄢ ㄉㄠˋ ㄐㄧㄚ}！' },
  { id: 'sticker', color: 'lavender', icon: '🦁', name: '{廟門石獅貼紙|ㄇㄧㄠˋ ㄇㄣˊ ㄕˊ ㄕ ㄊㄧㄝ ㄓˇ}', description: '把廟門前的石獅變成小貼紙，貼在筆記本上。', slogan: '{小獅守門口|ㄒㄧㄠˇ ㄕ ㄕㄡˇ ㄇㄣˊ ㄎㄡˇ}，{平安跟我走|ㄆㄧㄥˊ ㄢ ㄍㄣ ㄨㄛˇ ㄗㄡˇ}！' }
];
