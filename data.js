// 2026/12/4 - 12/13 東京・青森・函館・仙台 互動行程資料
window.TRIP_DATA = {
  meta: {
    title: "2026 冬遊日本",
    subtitle: "東京・青森・函館・仙台｜10天9夜親子鐵道之旅",
    dateRange: "2026/12/04 (五) — 12/13 (日)",
    defaultExchangeRate: 0.215
  },

  // AES-256-GCM 加密的私密預訂資訊（不含任何明文密碼或訂位代號）
  encryptedVault: {
    salt: "LHXV7nFQYB5x0d7gfORiNw==",
    iv: "W+KyVJRcrgAIHzUm",
    data: "ZA9fBRo9BuqUqX94GakS5zq8EockKjjML88HicDT+LsDzFNMQJQ/9ud+/Rkviclf0dvnOfG4EptzkWLqs7WNVC8/fwv8faOMmFy562tJBT+AVN+ZH/YBzr5TUiaoLcvNfQopH+OMA3tQxao6dOJUMi2YbJX16bnZNMfvOfSykLalHZccsoNUiuuoBbPro+R8ohHWINbI2aIggfQ7A0pOwF+ie2hICM98HylYOs/xM6GA9Y65r/x+x//K1fm2UtgPZSCbqVx+LAyQ2F483AP8LfiBdKrQC9CH5mmPCCZtuS85khhUlFmN45a1QKK0cdnSc3dL5rMxVeE9M4bseAzC/MYvVRISQeZEWUgAVssEgs2WkEXDvcc73mbCZlifTpiNd0aoo2rl7ocKxCJD9vk3IpBrg+DeGuieM1/NhSVeNt6ohP/WcR005ekf4Q0BpQGUCnap3/f9m3ypOExGSEPJfH+WfYsF+nRAPaTuPf2FCEWOi2NHTEN2xZSFM7osshNHatYbnfI78F31j5iCN6svz9uq+IAkbYDbVuUsdPvCw1J+sZUuw1kqM0euL5RykcB8hp/TcG4TDRZ3vVS/jaU2zY/lju0V5evIRHBbXIq/vltH220GQn8w0E1m25pjxI1q7gvoN3+638LvFlatMaiQhogO7hM+opEenMEYbx1Nyfzd9kXN7CTP9rYhBHeCfPyFIVuFP0/FYKFUBYrJluHJBrhr1hott3W2Sy9wysS6ieZl0Cp8ejxVzPWRVF2CntW1MaQ7Qyh0hnWaFMS+tbS8ayjVrrF7u8fPLxbbgbZjU4fiW6eaaVctbiP1FYpaV0wkFuAtoErGUBrKvtk8LDkPTZhnK+UsOMXN9i6mO6ENcXPm3D7FIDkhux5xAH17i/MbAdrn7HUcvLWJZndcXOFJlUXZ/XnockbXqgnGGYcduyei+wpKX2oWHD7ofwCIubfqDRxfxfJ8bqpF+KWsWPE1or91ebOi0VIF09HrOS/a+2257NQ="
  },

  flights: [
    {
      dir: "去程",
      date: "12/04 (五)",
      airline: "中華航空 China Airlines",
      flightNo: "CI106",
      from: "台北桃園 T2",
      fromTime: "16:25",
      to: "東京成田 T2",
      toTime: "20:30",
      cost: "來回共 NTD 56,676"
    },
    {
      dir: "回程",
      date: "12/13 (日)",
      airline: "中華航空 China Airlines",
      flightNo: "CI109",
      from: "東京成田 T2",
      fromTime: "19:30",
      to: "台北桃園 T2",
      toTime: "22:45",
      cost: "含 N'EX 機場特快（JR Pass）"
    }
  ],

  passes: [
    {
      name: "JR 東日本・南北海道鐵路周遊券",
      price: "100,000円",
      note: "芸不用車票錢｜新幹線要提前劃位｜成田特快 N'EX 有包含",
      link: "https://www.jreast.co.jp/multi/zh-CHT/pass/easthokkaido.html"
    },
    {
      name: "函館市電一日券",
      price: "成人 800円",
      note: "Day 7 玩八幡坂、元町、金森倉庫超方便",
      link: "https://www.city.hakodate.hokkaido.jp/docs/2014012100977/"
    },
    {
      name: "仙台一日券 (Sendai Marugoto / Loople)",
      price: "依方案",
      note: "Day 9 搭盧蒲兒仙台巴士遊仙台城跡與瑞鳳殿",
      link: "https://loople-sendai.jp/zh-hant/"
    },
    {
      name: "網路 eSIM / SIM（Klook）",
      price: "NTD 104",
      note: "出發前確認開通與 APN 設定",
      link: "https://www.klook.com/zh-TW/"
    },
    {
      name: "機場停車 & 旅遊保險",
      price: "待確認",
      note: "出發前記得預約信用卡機場停車與旅平險／不便險",
      link: ""
    }
  ],

  hotels: [
    {
      dates: "12/04 — 12/08 (4晚)",
      city: "東京・兩國",
      name: "兩國 Airbnb",
      price: "NTD 16,275",
      breakfast: "不含早（附近有 24h 超市）",
      addressDisplay: "墨田區綠 1 丁目（詳細門牌、房號與密碼請解鎖私密保險箱）",
      lat: 35.6945,
      lng: 139.7968,
      mapQuery: "Ryogoku Station Tokyo",
      isPrivate: true
    },
    {
      dates: "12/08 — 12/10 (2晚)",
      city: "青森",
      name: "JAL City Aomori（青森日航都市飯店）",
      price: "40,000円",
      breakfast: "含早餐",
      addressDisplay: "青森市安方 2-4-12（JR 青森站步行約 6 分鐘）",
      lat: 40.8275,
      lng: 140.7420,
      mapQuery: "Hotel JAL City Aomori",
      link: "https://www.aomori-jalcity.co.jp/"
    },
    {
      dates: "12/10 — 12/11 (1晚)",
      city: "函館",
      name: "HOTEL MYSTAYS 函館站前",
      price: "NTD 3,174",
      breakfast: "不含早（隔天早起吃函館朝市帝王蟹！）",
      addressDisplay: "北海道函館市若松町 28-9（JR 函館站步行 3 分鐘）",
      lat: 41.7724,
      lng: 140.7279,
      mapQuery: "HOTEL MYSTAYS Hakodate Station",
      link: "https://www.mystays.com/zh-tw/hotel-mystays-hakodate-station-hokkaido/"
    },
    {
      dates: "12/11 — 12/12 (1晚)",
      city: "仙台",
      name: "仙台華盛頓飯店（Sendai Washington Hotel）",
      price: "20,100円",
      breakfast: "不含早",
      addressDisplay: "宮城縣仙台市青葉區中央 4-10-8（仙台站步行約 3 分鐘）",
      lat: 38.2588,
      lng: 140.8808,
      mapQuery: "Sendai Washington Hotel",
      link: "https://washington-hotels.jp/sendai/"
    },
    {
      dates: "12/12 — 12/13 (1晚)",
      city: "東京・錦糸町",
      name: "Kiyo Skytree Hotel",
      price: "NTD 4,988",
      breakfast: "不含早｜16:00 後自助入住｜10:00 前退房（超時每 30 分 ¥1,000，最晚 12:00）｜全館禁菸",
      addressDisplay: "Kinshi 3-12-4, Sumida-ku, Tokyo（房號、大門密碼、鑰匙盒密碼與聯絡電話請解鎖上方私密保險箱）",
      lat: 35.6997,
      lng: 139.8142,
      mapQuery: "3-chome-12-4 Kinshi, Sumida City, Tokyo 130-0013"
    }
  ],

  days: [
    {
      day: 1,
      date: "12/04 (五)",
      region: "東京",
      title: "抵達東京・入住兩國",
      summary: "桃園 T2 飛往成田 T2，搭京成本線轉總武線前往兩國 Airbnb，順路超市採買補給。",
      stay: "兩國 Airbnb",
      color: "#2563eb",
      spots: [
        {
          id: "d1-1",
          time: "20:30",
          name: "成田機場第 2 航廈 (NRT T2)",
          category: "transport",
          lat: 35.7731,
          lng: 140.3874,
          notes: "華航 CI106（16:25 台北 T2 → 20:30 東京 T2）抵達。搭京成本線到船橋站換中央總武線至兩國站（約 1,099円、1小時24分鐘）。",
          mapQuery: "Narita International Airport Terminal 2",
          links: [
            { label: "成田機場官網", url: "https://www.narita-airport.jp/zh-hant/" },
            { label: "京成電鐵路線", url: "https://www.keisei.co.jp/keisei/tetudou/skyliner/tc/" }
          ]
        },
        {
          id: "d1-2",
          time: "22:30",
          name: "兩國 Airbnb 入住",
          category: "hotel",
          lat: 35.6945,
          lng: 139.7968,
          notes: "連住 4 晚（12/4–12/8）。詳細地址、Room 204 門鎖密碼與預訂碼請至「交通住宿 → 私密保險箱」解鎖查看。",
          mapQuery: "Ryogoku Station Tokyo"
        },
        {
          id: "d1-3",
          time: "晚間補給",
          name: "Maruetsu Petit（南側 24h 超市）",
          category: "shop",
          lat: 35.6942,
          lng: 139.7995,
          notes: "24 小時營業，半夜也能買牛奶、宵夜，價格稍微高一點點。",
          mapQuery: "Maruetsu Petit Ryogoku Midori"
        },
        {
          id: "d1-4",
          time: "晚間補給",
          name: "まいばすけっと My Basket",
          category: "shop",
          lat: 35.6952,
          lng: 139.7958,
          notes: "AEON 旗下小型平價超市，價格比 Maruetsu Petit 親民。",
          mapQuery: "My Basket Ryogoku"
        }
      ]
    },
    {
      day: 2,
      date: "12/05 (六)",
      region: "東京",
      title: "科學技術館・丸之內聖誕燈海・錦糸町",
      summary: "上午玩科學技術館、散步皇居外苑與 KITTE，傍晚拍丸之內仲通聖誕燈海，晚上衝錦糸町 ARCAKIT 大採買！",
      stay: "兩國 Airbnb",
      color: "#dc2626",
      spots: [
        {
          id: "d2-1",
          time: "09:30",
          name: "科學技術館",
          category: "sight",
          lat: 35.6915,
          lng: 139.7523,
          notes: "預計 09:00 出發｜09:30 開館｜大人 950円、小孩 500円｜東京 Metro 竹橋站步行 8 分鐘。",
          mapQuery: "Science Museum Tokyo Kitanomaru",
          links: [{ label: "科學技術館官網", url: "https://www.jsf.or.jp/" }]
        },
        {
          id: "d2-2",
          time: "午餐選項",
          name: "mori no butchers / 雞蛋與我 八重洲",
          category: "food",
          lat: 35.6805,
          lng: 139.7695,
          notes: "午餐口袋名單：mori no butchers、雞蛋與我（八重洲蛋包飯），或直接在 KITTE 吃午餐。",
          mapQuery: "Tamago to Watashi Yaesu Tokyo"
        },
        {
          id: "d2-3",
          time: "午後散步",
          name: "皇居外苑 & Can☆Do 100円店",
          category: "sight",
          lat: 35.6809,
          lng: 139.7568,
          notes: "散步欣賞皇居外苑冬季景色，順路逛 Can☆Do 百元店。",
          mapQuery: "Kokyo Gaien National Garden"
        },
        {
          id: "d2-4",
          time: "下午",
          name: "KITTE 丸之內 & 丸之內大廈哈利波特點燈",
          category: "sight",
          lat: 35.6797,
          lng: 139.7649,
          notes: "KITTE 午餐、6 樓免費博物館（Intermediatheque）＋屋頂庭園拍東京車站。走地下通道連丸之內大廈 1 樓看哈利波特聖誕點燈！",
          mapQuery: "KITTE Marunouchi Tokyo",
          links: [{ label: "KITTE 丸之內", url: "https://marunouchi.jp-kitte.jp/" }]
        },
        {
          id: "d2-5",
          time: "下午",
          name: "HOKA Marunouchi",
          category: "shop",
          lat: 35.6776,
          lng: 139.7623,
          notes: "丸之內門市逛 HOKA 鞋款。",
          mapQuery: "HOKA Marunouchi Tokyo"
        },
        {
          id: "d2-6",
          time: "16:00",
          name: "東京車站・丸之內仲通燈海",
          category: "sight",
          lat: 35.6800,
          lng: 139.7626,
          notes: "16:00 左右即可抵達！路線：東京站 → 行幸通 → 丸之內仲通（記得找丸之內側 Marunouchi）。",
          mapQuery: "Marunouchi Naka-dori Tokyo",
          links: [{ label: "丸之內冬季點燈資訊", url: "https://www.marunouchi.com/" }]
        },
        {
          id: "d2-7",
          time: "18:30 - 21:00",
          name: "錦糸町北口 ARCAKIT",
          category: "shop",
          lat: 35.6976,
          lng: 139.8126,
          notes: "⏰ 商場 21:00 關門！必逛：Sun Drug、Akachan 阿卡將、THREEPPY、Uniqlo、B1 Life 超市（開到 22:00）。",
          mapQuery: "Arcakit Kinshicho",
          links: [{ label: "ARCAKIT 樓層指南", url: "https://mitsui-shopping-park.com/arcakit/" }]
        },
        {
          id: "d2-8",
          time: "備案",
          name: "錦糸町南口（丸井／Parco／Olinas）",
          category: "shop",
          isBackup: true,
          lat: 35.6955,
          lng: 139.8145,
          notes: "備案商場：Thank You Mart 丸井店、Luck Rack 錦糸町丸井、Parco（Workman Girl）、BREEZE オリナス錦糸町店。",
          mapQuery: "Kinshicho PARCO Tokyo"
        }
      ]
    },
    {
      day: 3,
      date: "12/06 (日)",
      region: "東京",
      title: "吉祥寺公園・和牛肉餅・藥妝掃貨",
      summary: "搭 JR 總武線直達吉祥寺，南口逛井之頭公園，北口吃 Satou 牛肉餅、OS Drug 與 Sun Drug 採購，晚餐吃燒肉！",
      stay: "兩國 Airbnb",
      color: "#059669",
      spots: [
        {
          id: "d3-1",
          time: "上午",
          name: "井之頭恩賜公園（吉祥寺南口）",
          category: "sight",
          lat: 35.6998,
          lng: 139.5746,
          notes: "從兩國搭 JR 總武線直達吉祥寺站（約 46 分鐘）。先從南口散步逛公園。",
          mapQuery: "Inokashira Park Kichijoji"
        },
        {
          id: "d3-2",
          time: "午餐",
          name: "Satou 黑毛和牛肉餅（吉祥寺さとう）",
          category: "food",
          lat: 35.7044,
          lng: 139.5795,
          notes: "排隊名店必吃爆汁元祖丸子炸牛肉餅！",
          mapQuery: "Kichijoji Satou"
        },
        {
          id: "d3-3",
          time: "下午",
          name: "吉祥寺北口商店街（3COINS 等）",
          category: "shop",
          lat: 35.7048,
          lng: 139.5806,
          notes: "北口 Sunroad 商店街散步，逛 3COINS（買隨身小梳子）。",
          mapQuery: "Kichijoji Sunroad Shopping Street"
        },
        {
          id: "d3-4",
          time: "藥妝①",
          name: "OS Drug 藥妝店（現金支付）",
          category: "shop",
          lat: 35.7047,
          lng: 139.5809,
          notes: "💵 注意：僅收現金、無退稅但價格超便宜！採買藥品類：口角炎護唇膏、熱敷眼罩。",
          mapQuery: "OS Drug Kichijoji"
        },
        {
          id: "d3-5",
          time: "藥妝②",
          name: "Sun Drug 吉祥寺店",
          category: "shop",
          lat: 35.7043,
          lng: 139.5801,
          notes: "採買保養美妝（豆乳面膜、遮瑕、防曬乳）：滿 5,500円以上辦理免稅，記得搭配手機出示優惠券！",
          mapQuery: "Sundrug Kichijoji"
        },
        {
          id: "d3-6",
          time: "晚餐",
          name: "燒肉日 🍽️",
          category: "food",
          lat: 35.7031,
          lng: 139.5798,
          notes: "晚上找間喜歡的燒肉店大快朵頤！",
          mapQuery: "Yakiniku Kichijoji"
        }
      ]
    },
    {
      day: 4,
      date: "12/07 (一)",
      region: "東京",
      title: "KidZania 職業體驗・豐洲買雪靴",
      summary: "全天豐洲 LaLaport：小朋友玩 KidZania 第一部，大人順便逛 Workman 買防滑雪靴為東北北海道做準備！晚上早睡打包。",
      stay: "兩國 Airbnb（打包早睡日 💤）",
      color: "#d97706",
      spots: [
        {
          id: "d4-1",
          time: "08:30 - 15:00",
          name: "KidZania Tokyo（第一部）",
          category: "sight",
          lat: 35.6552,
          lng: 139.7923,
          notes: "位於 Urban Dock LaLaport 豐洲｜第一部 09:00–15:00（開始前 30 分鐘可入場）｜兒童 5,000円、陪同 2,600円｜Klook 購票 NTD 2,534。",
          mapQuery: "KidZania Tokyo",
          links: [
            { label: "KidZania 官網", url: "https://www.kidzania.jp/tokyo/" },
            { label: "Klook 門票", url: "https://www.klook.com/zh-TW/" }
          ]
        },
        {
          id: "d4-2",
          time: "15:00",
          name: "Urban Dock LaLaport 豐洲（WORKMAN / Uniqlo）",
          category: "shop",
          lat: 35.6555,
          lng: 139.7918,
          notes: "逛 WORKMAN Shoes / #workman colors：大人防滑防潑水雪靴（FieldCore 系列，約 2,900–3,900円，CP 值極高！）。館內也有大型 Uniqlo。",
          mapQuery: "Urban Dock LaLaport Toyosu",
          links: [{ label: "LaLaport 豐洲官網", url: "https://mitsui-shopping-park.com/lalaport/toyosu/" }]
        },
        {
          id: "d4-3",
          time: "備案",
          name: "錦糸町 Parco（Workman Girl）",
          category: "shop",
          isBackup: true,
          lat: 35.6955,
          lng: 139.8145,
          notes: "若豐洲沒買到合適尺寸，可回錦糸町 Parco 逛 Workman Girl。",
          mapQuery: "Kinshicho PARCO"
        }
      ]
    },
    {
      day: 5,
      date: "12/08 (二)",
      region: "青森",
      title: "新幹線北上青森・青森犬・海灣伴手禮",
      summary: "搭 06:38 隼號新幹線直奔青森！吃味噌咖哩牛奶拉麵、廣田神社、美術館看奈良美智青森犬，傍晚逛 A-FACTORY 與 ASPAM。",
      stay: "JAL City Aomori",
      color: "#0284c7",
      spots: [
        {
          id: "d5-1",
          time: "06:38 - 09:49",
          name: "東北新幹線 隼 Hayabusa（上野 → 新青森 → 青森）",
          category: "transport",
          lat: 40.8287,
          lng: 140.7347,
          notes: "上野 06:38 發車 → 新青森 09:49 抵達（約 3 小時，記得提前劃位），轉 JR 奧羽本線至青森站。",
          mapQuery: "Aomori Station"
        },
        {
          id: "d5-2",
          time: "午餐",
          name: "味之札幌 大西（味噌咖哩牛奶拉麵）",
          category: "food",
          lat: 40.8257,
          lng: 140.7405,
          notes: "青森靈魂美食「味噌咖哩牛奶拉麵」，冬天吃超暖胃！",
          mapQuery: "Aji no Sapporo Onishi Aomori"
        },
        {
          id: "d5-3",
          time: "下午",
          name: "廣田神社",
          category: "sight",
          lat: 40.8211,
          lng: 140.7448,
          notes: "開放時間 08:30–16:30｜JR 青森站步行約 15 分鐘｜⚠️ 週三、四公休（今天週二有開！）。",
          mapQuery: "Hirota Shrine Aomori",
          links: [{ label: "廣田神社官網", url: "https://hirotajinja.or.jp/" }]
        },
        {
          id: "d5-4",
          time: "下午",
          name: "青森縣立美術館（奈良美智・青森犬）",
          category: "sight",
          lat: 40.8074,
          lng: 140.7004,
          notes: "09:30–17:00｜成人 700円｜青森站東口 6 號巴士約 20 分鐘｜必拍巨大純白「青森犬」！",
          mapQuery: "Aomori Museum of Art",
          links: [{ label: "青森縣立美術館官網", url: "https://www.aomori-museum.jp/" }]
        },
        {
          id: "d5-5",
          time: "備案",
          name: "三內丸山遺跡",
          category: "sight",
          isBackup: true,
          lat: 40.8110,
          lng: 140.6975,
          notes: "09:00–17:00｜世界文化遺產、大人 500円，就在青森縣立美術館旁邊。",
          mapQuery: "Sannai-Maruyama Site"
        },
        {
          id: "d5-6",
          time: "傍晚",
          name: "A-FACTORY（蘋果伴手禮・退稅）",
          category: "shop",
          lat: 40.8298,
          lng: 140.7359,
          notes: "蘋果西打、蘋果派、伴手禮大集合，可辦理退稅！必買：Patissier's 蘋果棒、睡魔金魚一口羊羹、百年木之香蘋果乾。",
          mapQuery: "A-FACTORY Aomori",
          links: [{ label: "A-FACTORY 官網", url: "https://www.jre-abc.com/wp/afactory/" }]
        },
        {
          id: "d5-7",
          time: "傍晚",
          name: "青森縣觀光物產館 ASPAM",
          category: "sight",
          lat: 40.8296,
          lng: 140.7412,
          notes: "09:00–22:00｜JR 青森站步行 8 分鐘｜13 樓觀景台看海景、1 樓買青森物產伴手禮。",
          mapQuery: "ASPAM Aomori"
        },
        {
          id: "d5-8",
          time: "晚餐推薦",
          name: "海的食堂 大福丸（海の食堂 大福丸）",
          category: "food",
          lat: 40.8277,
          lng: 140.7429,
          notes: "青森在地海鮮鄉土料理餐廳，就在 JAL City 飯店附近超方便！",
          mapQuery: "Daifukumaru Aomori"
        }
      ]
    },
    {
      day: 6,
      date: "12/09 (三)",
      region: "弘前・青森",
      title: "弘前城雪景・蘋果派・睡魔之家",
      summary: "搭奧羽本線前往弘前，漫步弘前城與藤田記念庭園吃蘋果派，下午回青森站旁參觀超震撼的睡魔之家！",
      stay: "JAL City Aomori",
      color: "#7c3aed",
      spots: [
        {
          id: "d6-1",
          time: "上午",
          name: "JR 奧羽本線（青森 → 弘前）",
          category: "transport",
          lat: 40.5991,
          lng: 140.4852,
          notes: "飯店吃完早餐出發｜JR 青森站搭奧羽本線前往弘前約 45–55 分鐘（單程 680円，JR Pass 可直接搭）。",
          mapQuery: "Hirosaki Station"
        },
        {
          id: "d6-2",
          time: "上午",
          name: "弘前城（弘前公園）",
          category: "sight",
          lat: 40.6080,
          lng: 140.4638,
          notes: "日本現存十二天守之一，12 月有機會欣賞超美的雪妝弘前城。",
          mapQuery: "Hirosaki Castle",
          links: [{ label: "弘前公園官網", url: "https://www.hirosakipark.jp/" }]
        },
        {
          id: "d6-3",
          time: "午茶",
          name: "藤田記念庭園（大正浪漫喫茶室蘋果派）",
          category: "food",
          lat: 40.6047,
          lng: 140.4619,
          notes: "必吃弘前精選蘋果派配紅茶，洋館窗景超有氣氛！",
          mapQuery: "Fujita Memorial Garden Hirosaki"
        },
        {
          id: "d6-4",
          time: "下午",
          name: "睡魔之家 WA RASSE",
          category: "sight",
          lat: 40.8295,
          lng: 140.7370,
          notes: "09:00–18:00｜JR 青森站步行 1 分鐘｜大人 620円、小孩 260円｜近距離感受超巨型睡魔燈籠。",
          mapQuery: "Nebuta Museum WA RASSE",
          links: [{ label: "睡魔之家官網", url: "https://www.nebuta.jp/warasse/" }]
        }
      ]
    },
    {
      day: 7,
      date: "12/10 (四)",
      region: "函館",
      title: "北海道新幹線進函館・金森倉庫・百萬夜景",
      summary: "搭北海道新幹線穿越青函隧道！買市電一日券玩八幡坂、元町教堂群、吃幸運小丑漢堡，傍晚搭纜車看函館山夜景！",
      stay: "HOTEL MYSTAYS 函館站前",
      color: "#0ea5e9",
      spots: [
        {
          id: "d7-1",
          time: "09:04 - 10:50",
          name: "北海道新幹線 → 函館 Liner",
          category: "transport",
          lat: 41.7737,
          lng: 140.7264,
          notes: "新青森 09:04 → 新函館北斗 10:30，轉函館 Liner 到函館站（全程約 1.5 小時）。抵達後購買「函館市電一日券」（成人 800円）。",
          mapQuery: "Hakodate Station"
        },
        {
          id: "d7-2",
          time: "上午",
          name: "八幡坂 & 元町公園教堂群",
          category: "sight",
          lat: 41.7634,
          lng: 140.7107,
          notes: "搭函館市電至「末廣町」站，步行 1–3 分鐘即達八幡坂絕美海港坡道，順遊元町公園與教堂群。",
          mapQuery: "Hachimanzaka Slope Hakodate"
        },
        {
          id: "d7-3",
          time: "午餐",
          name: "幸運小丑漢堡（海灣倉庫旁最大間）",
          category: "food",
          lat: 41.7667,
          lng: 140.7155,
          notes: "必點招牌「中華炸雞漢堡」！倉庫旁的瑪麗娜末廣店最大間。備案：大沼牛肉咖哩。",
          mapQuery: "Lucky Pierrot Marina Suehiro Hakodate",
          links: [{ label: "幸運小丑官網", url: "https://luckypierrot.jp/" }]
        },
        {
          id: "d7-4",
          time: "下午",
          name: "金森紅磚倉庫",
          category: "shop",
          lat: 41.7661,
          lng: 140.7166,
          notes: "港灣紅磚倉庫群逛街買伴手禮，還能遠眺摩周丸郵輪。",
          mapQuery: "Kanemori Red Brick Warehouse"
        },
        {
          id: "d7-5",
          time: "16:00 傍晚前",
          name: "函館山夜景（函館山纜車）",
          category: "sight",
          lat: 41.7604,
          lng: 140.7142,
          notes: "從倉庫步行約 10 分鐘至纜車站。⚠️ 12 月日落很早，建議傍晚前就上山卡位！山上很冷注意保暖。",
          mapQuery: "Mt. Hakodate Ropeway",
          links: [{ label: "函館山纜車官網（看即時天氣）", url: "https://334.co.jp/cht/" }]
        },
        {
          id: "d7-6",
          time: "晚餐",
          name: "根室花丸迴轉壽司（備案：世壹屋海鮮丼）",
          category: "food",
          lat: 41.7728,
          lng: 140.7271,
          notes: "超人氣北海道迴轉壽司，就在函館站旁キラリス函館 B1！備案：世壹屋海鮮丼。",
          mapQuery: "Nemuro Hanamaru Hakodate"
        }
      ]
    },
    {
      day: 8,
      date: "12/11 (五)",
      region: "函館 → 仙台",
      title: "函館朝市帝王蟹・新幹線南下仙台",
      summary: "早起衝函館朝市大啖帝王蟹與海鮮，搭 10:53 隼號新幹線南下仙台，下午輕鬆入住休息。",
      stay: "仙台 Washington Hotel",
      color: "#ea580c",
      spots: [
        {
          id: "d8-1",
          time: "清晨",
          name: "函館朝市（早起吃帝王蟹！）",
          category: "food",
          lat: 41.7725,
          lng: 140.7254,
          notes: "從飯店步行 2 分鐘就到！早起吃新鮮帝王蟹、海膽丼、釣活烏賊。",
          mapQuery: "Hakodate Morning Market"
        },
        {
          id: "d8-2",
          time: "10:53 - 13:29",
          name: "東北新幹線 HAYABUSA（新函館北斗 → 仙台）",
          category: "transport",
          lat: 38.2601,
          lng: 140.8824,
          notes: "新函館北斗 10:53 → 仙台 13:29（約 2.5 小時）。記得預留函館站搭函館 Liner 去新函館北斗的時間！",
          mapQuery: "Sendai Station"
        },
        {
          id: "d8-3",
          time: "下午",
          name: "仙台 Washington Hotel 入住",
          category: "hotel",
          lat: 38.2588,
          lng: 140.8808,
          notes: "仙台站步行約 3 分鐘，晚上可在仙台車站周邊逛街吃美食。",
          mapQuery: "Sendai Washington Hotel"
        }
      ]
    },
    {
      day: 9,
      date: "12/12 (六)",
      region: "仙台 → 東京",
      title: "仙台豆沙屋・利久牛舌・伊達政宗・返抵東京",
      summary: "買人氣方形銅鑼燒、大口吃利久牛舌，搭市區巴士遊仙台城跡與瑞鳳殿，傍晚搭新幹線回東京入住錦糸町。",
      stay: "錦糸町 Kiyo Skytree Hotel",
      color: "#be123c",
      spots: [
        {
          id: "d9-1",
          time: "11:00",
          name: "Anko 豆沙屋 站前店（方形銅鑼燒）",
          category: "shop",
          lat: 38.2610,
          lng: 140.8794,
          notes: "11:00–19:00｜仙台車站步行 5 分鐘｜必買可愛又好吃的方形銅鑼燒！",
          mapQuery: "Anko Sendai Station"
        },
        {
          id: "d9-2",
          time: "午餐",
          name: "利久牛舌",
          category: "food",
          lat: 38.2603,
          lng: 140.8821,
          notes: "仙台必吃炭烤厚切牛舌！仙台站 3 樓牛舌通有多間分店。",
          mapQuery: "Gyutan Sumiyaki Rikyu Sendai Station"
        },
        {
          id: "d9-3",
          time: "下午",
          name: "仙台城跡（青葉城跡・伊達政宗像）",
          category: "sight",
          lat: 38.2528,
          lng: 140.8559,
          notes: "搭仙台觀光巴士 Loople Sendai（搭配仙台一日券），俯瞰仙台市景與伊達政宗騎馬像。",
          mapQuery: "Sendai Castle Site"
        },
        {
          id: "d9-4",
          time: "下午",
          name: "瑞鳳殿",
          category: "sight",
          lat: 38.2504,
          lng: 140.8665,
          notes: "伊達政宗靈廟，杉木林間的華麗桃山建築。搭市區觀光巴士直達。",
          mapQuery: "Zuihoden Sendai",
          links: [{ label: "瑞鳳殿官網", url: "https://www.zuihoden.com/" }]
        },
        {
          id: "d9-5",
          time: "18:31 - 20:04",
          name: "東北新幹線（仙台 → 東京）→ 錦糸町",
          category: "transport",
          lat: 35.6997,
          lng: 139.8142,
          notes: "仙台 18:31 發車 → 東京 20:04 抵達，轉總武快速線 8 分鐘到錦糸町入住 Kiyo Skytree Hotel（Kinshi 3-12-4，16:00 後自助入住、隔日 10:00 前退房）。房號、大門與鑰匙盒密碼請解鎖「🔒 密碼」查看。",
          mapQuery: "3-chome-12-4 Kinshi, Sumida City, Tokyo 130-0013"
        }
      ]
    },
    {
      day: 10,
      date: "12/13 (日)",
      region: "東京 → 台北",
      title: "江戶東京博物館・晴空塔美食・返台",
      summary: "上午參觀江戶東京博物館，中午在晴空塔吃六厘舍沾麵或敘敘苑商業午餐＋最後補貨，搭 N'EX 前往成田機場返台！",
      stay: "溫暖的家 🇹🇼",
      color: "#4f46e5",
      spots: [
        {
          id: "d10-1",
          time: "上午",
          name: "江戶東京博物館（⚠️ 記得預約門票）",
          category: "sight",
          lat: 35.6966,
          lng: 139.7958,
          notes: "從錦糸町搭總武線 1 站就到兩國！出發前務必先上網預約門票。",
          mapQuery: "Edo-Tokyo Museum",
          links: [{ label: "江戶東京博物館官網", url: "https://www.edo-tokyo-museum.or.jp/zh-tw/" }]
        },
        {
          id: "d10-2",
          time: "午餐 & 採買",
          name: "晴空塔 Solamachi（六厘舍沾麵 / 敘敘苑燒肉）",
          category: "food",
          lat: 35.7101,
          lng: 139.8107,
          notes: "美食二選一：六厘舍沾麵（晴空塔店）或 敘敘苑燒肉（晴空塔 30F，商業午餐高 CP 值景觀超棒！）。館內有大型 Uniqlo 最後補貨。",
          mapQuery: "Tokyo Solamachi",
          links: [
            { label: "晴空塔 Solamachi", url: "https://www.tokyo-solamachi.jp/tcn/" },
            { label: "敘敘苑晴空塔預約", url: "https://www.jojoen.co.jp/shop/jojoen/skytree/" }
          ]
        },
        {
          id: "d10-3",
          time: "16:30 搭車 / 19:30 起飛",
          name: "N'EX 成田特快 → 成田機場 T2（CI109）",
          category: "transport",
          lat: 35.7731,
          lng: 140.3874,
          notes: "JR Pass 有包含 N'EX（記得劃位）！華航 CI109 東京 T2 (19:30) → 台北 T2 (22:45)。",
          mapQuery: "Narita International Airport Terminal 2"
        }
      ]
    }
  ],

  shoppingList: [
    {
      group: "💊 藥妝必買（OS Drug 現金 / Sun Drug 滿5500免稅）",
      items: [
        { id: "s1", text: "熱敷眼罩（OS Drug）" },
        { id: "s2", text: "Shiseido Moilip 口角炎護唇膏（OS Drug）" },
        { id: "s3", text: "防曬乳（Sun Drug）" },
        { id: "s4", text: "豆乳面膜（Sun Drug）" },
        { id: "s5", text: "黑眼圈遮瑕（Sun Drug）" },
        { id: "s6", text: "Systema 極薄牙刷" },
        { id: "s7", text: "兒童牙線" },
        { id: "s8", text: "唐吉訶德：c+ mania 毛穴徹底分解 酵素洗顏（純度99%維他命C）" }
      ]
    },
    {
      group: "🧥 服飾 & 雪靴（Workman / Uniqlo / Honeys）",
      items: [
        { id: "s9", text: "Workman：大人防滑防潑水雪靴（FieldCore 約 2,900–3,900円）" },
        { id: "s10", text: "Workman：冬季外套" },
        { id: "s11", text: "Uniqlo：限定發熱衣、襪子、皮帶（先比價）" },
        { id: "s12", text: "Uniqlo：C 系列休閒寬褲（台灣價 NTD 1,290）" },
        { id: "s13", text: "Honeys：衣服、外套" },
        { id: "s14", text: "👧🏻 小朋友水瓶、雨衣" }
      ]
    },
    {
      group: "🛍️ 雜貨 & 伴手禮",
      items: [
        { id: "s15", text: "3COINS：隨身小梳子" },
        { id: "s16", text: "Thank You Mart (390円店)：給小孩逛" },
        { id: "s17", text: "幼稚園辦公室 ＆ 雅雅老師 伴手禮" },
        { id: "s18", text: "青森：Patissier's 蘋果棒" },
        { id: "s19", text: "青森：睡魔金魚一口羊羹" },
        { id: "s20", text: "青森：百年木之香 蘋果乾" },
        { id: "s21", text: "仙台：Anko 豆沙屋 方形銅鑼燒" }
      ]
    },
    {
      group: "💡 退稅 & 購物小撇步",
      items: [
        { id: "s22", text: "多慶屋 / Bic Camera / 鶴羽藥妝：退稅免手續費" },
        { id: "s23", text: "大型 Uniqlo 據點：錦糸町站前 ARCAKIT、豐洲 LaLaport、晴空塔 Solamachi" }
      ]
    }
  ],

  refImages: [
    {
      src: "assets/enzyme-wash.jpg",
      title: "c+ mania 毛穴徹底分解 酵素洗顏",
      caption: "唐吉訶德找這盒！黃黑包裝「純度 99% 生維他命 C」藥用酵素洗顏"
    },
    {
      src: "assets/supermarket-guide.jpg",
      title: "日本超商 ＆ 超市挖寶攻略",
      caption: "超商限定新品、LIFE / AEON 自有品牌、在地牛奶布丁、成城石井、業務超市整理"
    }
  ]
};
