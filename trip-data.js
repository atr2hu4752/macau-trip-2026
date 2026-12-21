/* ============================================================
 * MACAU TRIP DATA — SINGLE EDITABLE SOURCE OF TRUTH
 * 澳門家庭旅行資料（編輯此檔案即可更新整個 App）
 * Dates: Sat, Dec 26 – Mon, Dec 28, 2026
 * Schema v4: meta • places (with GPS/showtimes/zones) • days • library • expenses
 * ============================================================ */

window.TRIP_DATA = {
  meta: {
    titleEn: "Macau Trip",
    titleZh: "澳門聖誕親子遊",
    datesEn: "Sat, Dec 26 – Mon, Dec 28, 2026",
    datesShortEn: "Dec 26–28, 2026",
    datesZh: "2026年12月26日（六）– 28日（一）",
    partyEn: "2 Adults + 2 Kids (Ages 6–9)",
    partyZh: "2位成人 + 2位小朋友（6–9歲）",
    transportEn: "HZMB Shuttle Bus (Golden Bus) / Cross-border Bus",
    transportZh: "港珠澳大橋金巴 / 港澳跨境巴士",
    mopPerHkd: 1.03,
    defaultRadiusM: 300,
    hzmbPort: {
      nameEn: "HZMB Macau Port",
      nameZh: "港珠澳大橋澳門邊檢大樓",
      lat: 22.2039,
      lng: 113.5754
    },
    hotel: {
      placeId: "artyzen-grand-lapa",
      nameEn: "Artyzen Grand Lapa Macau",
      nameZh: "澳門雅辰酒店",
      addressEn: "956-1110 Avenida da Amizade, Macao",
      addressZh: "澳門友誼大馬路956-1110號",
      checkIn: "Sat, Dec 26, 2026",
      checkOut: "Mon, Dec 28, 2026",
      confirmation: "1800032213",
      phone: "+853 2856 7888",
      guest: "Lick Him Dennis Chiu",
      totalHkd: 2677.23,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Artyzen+Grand+Lapa+Macau",
      hzmbNoteEn: "From HZMB Macau Port: Bus 102X (to Sands Macao) or 101X; or take a direct cross-border bus to Sands Macao — right across the street from the hotel.",
      hzmbNoteZh: "由港珠澳大橋澳門口岸出發：乘 102X（往金沙）或 101X 巴士；或乘直通巴士往澳門金沙，酒店正位於對面。"
    },
    emergency: {
      policeFireAmbulance: "999 / 110 / 112",
      tourismHotline: "+853 2833 3000"
    },
    a46Schedule: {
      route: "A46",
      operatorEn: "Long Win Bus (LWB)",
      operatorZh: "龍運巴士",
      fareAdult: "HK$23.4",
      fareChild: "HK$11.7",
      durationEst: "~50–65 min",
      outboundStops: [
        { seq: 1, nameEn: "Royal Ascot Terminus", nameZh: "駿景園總站" },
        { seq: 2, nameEn: "Jubilee Garden", nameZh: "銀禧花園" },
        { seq: 3, nameEn: "Fo Tan Station", nameZh: "火炭站" },
        { seq: 4, nameEn: "Wo Che Estate", nameZh: "禾輋邨" },
        { seq: 5, nameEn: "Lek Yuen Estate", nameZh: "瀝源邨" },
        { seq: 6, nameEn: "Sha Tin Central", nameZh: "沙田市中心總站" },
        { seq: 7, nameEn: "Royal Park Hotel / Hilton Plaza", nameZh: "帝都酒店／希爾頓中心" },
        { seq: 8, nameEn: "Tung Lo Wan Village", nameZh: "銅鑼灣村" },
        { seq: 9, nameEn: "Mei Tao House, Mei Lam Estate", nameZh: "美林邨美桃樓" },
        { seq: 10, nameEn: "Mei Fai Street", nameZh: "美輝街" },
        { seq: 11, nameEn: "Mei Lam Bus Terminus", nameZh: "美林總站" },
        { seq: 12, nameEn: "Tsing Sha Hwy BBI", nameZh: "青沙公路轉車站" },
        { seq: 13, nameEn: "Lantau Link BBI", nameZh: "青嶼幹線轉車站" }
      ],
      outboundRows: [
        { window: "05:30", freq: "First bus (頭班車)", times: "05:30" },
        { window: "06:25 – 09:55", freq: "Every 30 min", times: "06:25, 06:55, 07:25, 07:55, 08:25, 08:55, 09:25, 09:55" },
        { window: "10:30 – 14:30", freq: "Every 40 min", times: "10:30, 11:10, 11:50, 12:30, 13:10, 13:50, 14:30" },
        { window: "14:30 – 23:30", freq: "Every 60 min", times: "15:30, 16:30 … 23:30 (last bus)" }
      ],
      outboundNoteEn: "Sat / Sun / PH departures from Royal Ascot terminus (Dec 26 is Sat / Boxing Day). Add ~5–15 min for Sha Tin / Mei Lam stops.",
      outboundNoteZh: "星期六、日及公眾假期由駿景園總站開出；沙田／美林一帶請加約 5–15 分鐘。",
      inboundRows: [
        { window: "05:35 – 06:15", freq: "Every 40 min", times: "HZMB est. ~05:42, ~06:22" },
        { window: "06:15 – 16:15", freq: "Every 60 min", times: "HZMB est. :22 past each hour" },
        { window: "16:15 – 17:35", freq: "Every 40 min", times: "HZMB est. 16:22, 17:02, 17:42" },
        { window: "17:35 – 21:05", freq: "Every 30 min", times: "HZMB est. 17:42, 18:12, 18:42, 19:12, 19:42, 20:12, 20:42, 21:12" },
        { window: "21:05 – 23:05", freq: "Every 40 min", times: "HZMB est. 21:52, 22:32, 23:12" },
        { window: "00:00", freq: "Last bus (尾班車)", times: "HZMB est. ~00:07" }
      ],
      inboundNoteEn: "Est. HZMB HK Port arrivals (~6–8 min after Airport GTC; Dec 28 is Mon weekday). Tap ↻ ETA for exact live times once across the bridge.",
      inboundNoteZh: "估算港珠澳大橋香港口岸到站時間（機場開出後約 6–8 分鐘；12/28 為週一）。過橋後按「↻ ETA」查閱實時到站。"
    }
  },

  /* -------------------- TRANSIT HUBS (ROUTING ONLY, NOT SHOWN IN PLACES TAB) -------------------- */
  transitPoints: [
    {
      id: "hzmb-hk-port",
      nameEn: "HZMB Hong Kong Port",
      nameZh: "港珠澳大橋香港口岸",
      lat: 22.3164,
      lng: 113.9506
    },
    {
      id: "hzmb-macau-port",
      nameEn: "HZMB Macau Port",
      nameZh: "港珠澳大橋澳門邊檢大樓",
      lat: 22.2039,
      lng: 113.5754
    }
  ],

  /* -------------------- ALL PLACES (SINGLE DIRECTORY) -------------------- */
  /* Categories: "hotel" | "site" | "food" | "event" */
  places: [
    {
      id: "artyzen-grand-lapa",
      category: "hotel",
      district: "Peninsula",
      nameEn: "Artyzen Grand Lapa Macau",
      nameZh: "澳門雅辰酒店",
      lat: 22.1947,
      lng: 113.5567,
      radiusM: 250,
      defaultDay: "Day 1",
      hours: "Check-in 15:00 • Check-out 11:00–12:00 (bag drop anytime)",
      introEn: "Your warm resort-style base on the Macau Peninsula right across from Sands Macao. Walking distance to Fisherman’s Wharf, Grand Prix Museum, and Science Center.",
      introZh: "位於澳門半島的度假風住宿基地，對面即為澳門金沙；步行可達漁人碼頭、大賽車博物館及科學館。",
      usefulInfoEn: "Conf #1800032213 • Deluxe Twin (Non-Smoking, 2A+2K) • Under Lick Him Dennis Chiu • 2 nights (HK$2,677.23). Tel: +853 2856 7888 • Free Wi-Fi, Coffee/Tea & Express Check-in • Free cancel before Dec 25 • Bring photo ID showing address.",
      usefulInfoZh: "預訂編號 #1800032213 • 豪華雙床房（禁煙，2大2小）• 住客：Lick Him Dennis Chiu • 兩晚 HK$2,677.23。電話：+853 2856 7888 • 免費Wi-Fi、咖啡/茶及特快登記入住 • 12/25 前免費取消 • 入住須出示顯示地址之附相片證件。",
      gotchas: [
        { en: "Store bags free at concierge on Day 1 & Day 3", zh: "Day 1 及 Day 3 可免費寄存行李於禮賓部" },
        { en: "Cross-border bus to Sands Macao stops right opposite", zh: "直通巴往澳門金沙正正停於酒店對面" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Artyzen+Grand+Lapa+Macau"
    },
    {
      id: "fishermans-wharf",
      category: "site",
      district: "Peninsula",
      nameEn: "Macau Fisherman's Wharf",
      nameZh: "澳門漁人碼頭",
      lat: 22.1932,
      lng: 113.5586,
      radiusM: 300,
      defaultDay: "Day 1",
      hours: "Outdoor 24 hrs (restaurants ~11:00–22:00)",
      introEn: "Harborfront entertainment complex featuring Roman Amphitheatre replicas, hotels, waterfront promenade, shops, and family-friendly eateries.",
      introZh: "海濱綜合娛樂區，有古羅馬表演場建築群、海濱長廊、商舖及親子餐廳。",
      usefulInfoEn: "Great Day 1 lunch stop right after arrival so kids can stretch their legs after the HZMB bus ride. Mostly flat and stroller-friendly.",
      usefulInfoZh: "抵達後第一站午餐好去處，坐完巴士正好讓小朋友在海邊散步活動；路面平坦方便推車。",
      gotchas: [
        { en: "Outdoor promenade gets breezy in December — bring light layers", zh: "12月海邊較大風，建議備薄外套" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macau+Fisherman's+Wharf"
    },
    {
      id: "flora-garden",
      category: "site",
      district: "Peninsula",
      nameEn: "Flora Garden Children's Playground & Cable Car",
      nameZh: "二龍喉公園兒童遊樂場及松山纜車",
      lat: 22.1981,
      lng: 113.5504,
      radiusM: 250,
      defaultDay: "Day 1",
      hours: "Garden 06:00–20:30 • Cable Car 08:00–18:00 (Closed Mon)",
      introEn: "Lush hillside park with a popular kids’ playground and the bottom station of the world’s shortest cable car up to Guia Hill.",
      introZh: "綠樹成蔭的山邊公園，設有大型兒童遊樂場及全球最短纜車之一「松山纜車」下站。",
      usefulInfoEn: "Guia Cable Car (松山纜車): ~MOP 2 one-way / MOP 3 round-trip (verify exact fare at booth). Takes ~80 seconds straight up to Guia Hill!",
      usefulInfoZh: "松山纜車單程約 MOP 2／雙程約 MOP 3（以現場為準），約 80 秒直達松山山頂。",
      gotchas: [
        { en: "Cable Car is CLOSED Mondays — great that you visit on Sat Dec 26!", zh: "松山纜車逢週一休息，週六去剛剛好！" },
        { en: "Bring small MOP coins for the cable car ticket booth", zh: "建議自備少量澳門元硬幣購買纜車票" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Flora+Garden+Macau+Playground"
    },
    {
      id: "guia-fortress",
      category: "site",
      district: "Peninsula",
      nameEn: "Guia Fortress and Lighthouse",
      nameZh: "東望洋炮台及燈塔",
      lat: 22.1964,
      lng: 113.5499,
      radiusM: 260,
      defaultDay: "Day 1",
      hours: "10:00–17:00 (Chapel closes ~17:30)",
      introEn: "UNESCO World Heritage hilltop fortress with a 15-metre colonial stone lighthouse (built 1865, oldest modern lighthouse on the Chinese coast) and sweeping views across Macau.",
      introZh: "世界遺產地標，擁有 1865 年建成的 15 米高古老燈塔（中國沿岸首座現代燈塔）及聖母雪地殿聖堂，可俯瞰澳門全景。",
      usefulInfoEn: "Free outdoor access to the fortress courtyard & panoramic terrace. Arrive before 16:30 for daylight photos before closing at 17:00.",
      usefulInfoZh: "炮台庭園及觀景台免費開放。建議 16:30 前抵達，方便於日落及 17:00 關門前參觀拍照。",
      gotchas: [
        { en: "NO flash photography inside the chapel (frescoes)", zh: "小教堂內有古老壁畫，切勿使用閃光燈拍照" },
        { en: "Closes at 17:00 sharp", zh: "17:00 準時關門" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Guia+Fortress+and+Lighthouse+Macau"
    },
    {
      id: "tap-seac-market",
      category: "event",
      district: "Peninsula",
      nameEn: "Tap Seac Square Christmas Market",
      nameZh: "塔石廣場 聖誕市集",
      lat: 22.1972,
      lng: 113.5469,
      radiusM: 260,
      defaultDay: "Day 1",
      hours: "Afternoon – late evening (holiday market)",
      introEn: "Festive outdoor Christmas market at Tap Seac Square (Campo Do Cel. Mesquita) with glowing lights, holiday stalls, seasonal snacks, and kids’ entertainment.",
      introZh: "塔石廣場年度聖誕市集，設有節日燈飾、文創及美食攤位、親子互動遊戲區。",
      usefulInfoEn: "Free entry to browse the square; bring cash / MacauPass / e-wallets for snacks and games. Best mood starts right around dusk (~17:30).",
      usefulInfoZh: "免費入場行市集；小食及攤位遊戲建議備現金或電子支付。約 17:30 入黑後亮燈最有氣氛。",
      gotchas: [
        { en: "Evening crowds peak on Saturday — keep kids close", zh: "週六傍晚人流較多，請留意看管小朋友" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tap+Seac+Square+Macau"
    },
    {
      id: "oriental-coast",
      category: "event",
      district: "Peninsula",
      nameEn: "Oriental Coast (Tower 1) — Light Up Macao",
      nameZh: "東方海岸（第一座）— 澳門光影節",
      lat: 22.2089,
      lng: 113.5568,
      radiusM: 320,
      defaultDay: "Day 1",
      hours: "Shows: 19:30–19:45 & 20:30–20:45",
      introEn: "Light Up Macao (澳門光影節) venue featuring short night-time outdoor performances and festive light installations along the northern waterfront.",
      introZh: "澳門光影節活動場地，晚上設有多場限定戶外光影表演及燈光裝置。",
      usefulInfoEn: "Dec 26 outdoor shows are free to watch. Arrive 10–15 min early for a front viewing spot with kids.",
      usefulInfoZh: "12月26日戶外表演免費欣賞，建議提前 10–15 分鐘霸位方便小朋友觀看。",
      showtimes: [
        { date: "Sat, Dec 26", time: "19:30–19:45", titleEn: "Colorful K-Pop Show", titleZh: "炫彩K-POP秀" },
        { date: "Sat, Dec 26", time: "20:30–20:45", titleEn: "Illusion Light Acrobatics", titleZh: "幻影炫光雜技秀" },
        { date: "Sun, Dec 27 (alt)", time: "19:30 & 20:30", titleEn: "Light Flying Bells", titleZh: "光影飛鈴" },
        { date: "Dec 22–27", time: "18:00–19:00 / 20:00–21:00", titleEn: "Warm Light Kitchen (FULL)", titleZh: "暖光廚房（已額滿）", status: "full" }
      ],
      gotchas: [
        { en: "暖光廚房 (Warm Light Kitchen) is already marked FULL", zh: "暖光廚房已額滿（FULL），切勿專程前往" },
        { en: "Far north from Tap Seac (~21 min walk) — take taxi/bus", zh: "距塔石較遠（步行約 21 分鐘），建議乘的士或巴士" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Oriental+Coast+Tower+1+Macau",
      extUrl: "https://lum.macaotourism.gov.mo/#schedule",
      extLabelEn: "Official Schedule",
      extLabelZh: "官方時間表"
    },
    {
      id: "panda-pavilion",
      category: "site",
      district: "Coloane",
      nameEn: "Macao Giant Panda Pavilion",
      nameZh: "澳門大熊貓館",
      lat: 22.1237,
      lng: 113.5579,
      radiusM: 320,
      defaultDay: "Day 2",
      hours: "10:00–13:00 & 14:00–17:00 (Closed Mon)",
      introEn: "Fan-shaped bamboo pavilion inside Seac Pai Van Park featuring giant pandas in indoor & outdoor habitats, rare animals, exhibits, and a gift shop.",
      introZh: "位於石排灣郊野公園內，設室內外大熊貓棲息地、珍稀動物館、科普展覽及禮品店。",
      usefulInfoEn: "Arrive near 10:00 opening when pandas are most active! Adult ~MOP 10; children under 12 often free — bring kids’ IDs to verify at ticket window.",
      usefulInfoZh: "建議 10:00 開館時到達，熊貓最活躍！成人約 MOP 10；12歲以下一般免費，記得帶小朋友證件核對。",
      gotchas: [
        { en: "Midday break 13:00–14:00 (CLOSED during lunch hour)", zh: "13:00–14:00 午休閉館" },
        { en: "CLOSED Mondays (good that you go Sun Dec 27!)", zh: "逢週一休館" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macao+Giant+Panda+Pavilion",
      extUrl: "https://www.macaupanda.org.mo/",
      extLabelEn: "Panda Info",
      extLabelZh: "大熊貓館網頁"
    },
    {
      id: "vila-de-coloane",
      category: "site",
      district: "Coloane",
      nameEn: "Vila De Coloane",
      nameZh: "路環市區",
      lat: 22.1185,
      lng: 113.5515,
      radiusM: 280,
      defaultDay: "Day 2",
      hours: "Open all day",
      introEn: "Charming seaside village of pastel lanes, Portuguese heritage tiles, fishing piers, and slow-paced coastal charm — feels worlds away from the casinos!",
      introZh: "充滿葡式風情的海邊小村，彩屋巷弄、漁村碼頭及悠閒海岸線。",
      usefulInfoEn: "Compact walkable village — once you arrive by bus/taxi from Panda Pavilion, stops #2 through #9 are all within a 1–8 min walk!",
      usefulInfoZh: "村內非常適合步行！由大熊貓館搭車抵達後，第 2 至第 9 站全部步行 1–8 分鐘可達。",
      gotchas: [
        { en: "Skip the 17-min unshaded roadside walk from Panda Pavilion", zh: "避免由熊貓館行 17 分鐘無遮蔭馬路，建議搭車" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vila+de+Coloane+Macau"
    },
    {
      id: "lord-stows",
      category: "food",
      district: "Coloane",
      nameEn: "Lord Stow's Bakery Main Store",
      nameZh: "安德魯餅店總店",
      lat: 22.1180,
      lng: 113.5515,
      radiusM: 180,
      defaultDay: "Day 2",
      hours: "07:00–21:00",
      introEn: "The original iconic bakery founded in 1989, famed across Asia for warm, flaky, caramelized Portuguese egg tarts (葡撻).",
      introZh: "1989 年開業的澳門葡撻傳奇總店，外脆內嫩、焦香四溢。",
      usefulInfoEn: "Takeaway window moves fast. Buy half a dozen or a full box of warm egg tarts to share while strolling toward the pier and chapel.",
      usefulInfoZh: "外賣速度很快，可買半打或一打熱辣辣葡撻邊行邊享。",
      gotchas: [
        { en: "Tiny takeaway shop — no sit-down cafe inside main store", zh: "總店只做外賣，無堂食座位（附近有咖啡座）" },
        { en: "Fresh tarts are molten hot inside — cool 1 min for kids!", zh: "新鮮出爐內餡極熱，記得吹凍少少先俾小朋友食" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lord+Stow's+Bakery+Coloane+Main+Store"
    },
    {
      id: "coloane-pier-noodles",
      category: "food",
      district: "Coloane",
      nameEn: "Coloane Pier Ribbon Soup Shop",
      nameZh: "路環碼頭麵館",
      lat: 22.1173,
      lng: 113.5506,
      radiusM: 180,
      defaultDay: "Day 2",
      hours: "Check local hours (~08:00–18:00)",
      introEn: "Local favorite noodle shop right by Coloane Pier known for comforting soup noodles and fishball noodles — Lunch Option A in Coloane.",
      introZh: "路環碼頭旁的地道麵館，主打魚翅撈麵及清甜湯麵（路環午餐選擇 A）。",
      usefulInfoEn: "Very close to Cafe Nga Tim (Lunch Option B). Pick one for a full sit-down meal, or grab a light bowl to share before visiting Nga Tim.",
      usefulInfoZh: "與雅憩（午餐選擇 B）距離極近，可二選一或各點小份 share。",
      gotchas: [
        { en: "Small local shop — cash/MOP handy; check holiday hours", zh: "小店未必收信用卡，建議備現金及核對假日營業時間" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Coloane+Pier+Ribbon+Soup+Shop+Macau"
    },
    {
      id: "largo-eduardo-marques",
      category: "site",
      district: "Coloane",
      nameEn: "Largo Eduardo Marques",
      nameZh: "恩尼斯總統前地",
      lat: 22.1179,
      lng: 113.5516,
      radiusM: 180,
      defaultDay: "Day 2",
      hours: "Open all day",
      introEn: "Leafy village square ringed by classic yellow shophouses, bakeries, a Cupid statue fountain, and a giant shady banyan tree.",
      introZh: "路環市中心小廣場，旁邊有傳統黃色葡式建築、小噴泉及百年大榕樹。",
      usefulInfoEn: "Natural waypoint and quick shaded rest/photo stop between Lord Stow’s and the Chapel of St. Francis Xavier.",
      usefulInfoZh: "前往聖方濟各聖堂途中的必經小廣場，適合遮蔭歇腳及拍照。",
      gotchas: [],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Largo+Eduardo+Marques+Macau"
    },
    {
      id: "chapel-st-francis",
      category: "site",
      district: "Coloane",
      nameEn: "Chapel of St. Francis Xavier",
      nameZh: "聖方濟各聖堂",
      lat: 22.1168,
      lng: 113.5513,
      radiusM: 180,
      defaultDay: "Day 2",
      hours: "09:30–17:30",
      introEn: "Built in 1928, this charming butter-yellow and white Catholic chapel sits right beside Coloane’s cobbled seaside plaza.",
      introZh: "建於 1928 年的鵝黃色小教堂，鐘樓及彩繪玻璃極具葡式風情。",
      usefulInfoEn: "Free entry. Classic family photo spot in front of the striped wave mosaic plaza and bell tower.",
      usefulInfoZh: "免費參觀；教堂前的波浪紋地磚廣場非常適合拍全家福。",
      gotchas: [
        { en: "Quiet place of worship — keep voices gentle inside", zh: "教堂內請保持輕聲" },
        { en: "Closes at 17:30", zh: "17:30 關門" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Chapel+of+St.+Francis+Xavier+Coloane+Macau"
    },
    {
      id: "cafe-nga-tim",
      category: "food",
      district: "Coloane",
      nameEn: "Cafe Nga Tim",
      nameZh: "雅憩花園餐廳",
      lat: 22.1166,
      lng: 113.5514,
      radiusM: 180,
      defaultDay: "Day 2",
      hours: "Daily ~12:00–22:00 (verify holiday hours)",
      introEn: "Iconic outdoor courtyard eatery right beside the chapel serving Macanese-Portuguese dishes & Chinese seafood — Lunch Option B in Coloane.",
      introZh: "聖方濟各聖堂旁的露天花園餐廳，主打葡澳菜及地道海鮮小菜（路環午餐選擇 B）。",
      usefulInfoEn: "Great family-style dishes (garlic clams, grilled chicken, fried rice). Sitting right under the banyan trees beside the chapel is wonderful on sunny winter days.",
      usefulInfoZh: "適合一家大細叫餸分享（蒜蓉炒蜆、燒雞、炒飯等），冬日坐露天花園十分舒服。",
      gotchas: [
        { en: "Sundays get busy quickly — arrive near 12:00 or book ahead", zh: "週日午市非常旺場，建議 12:00 準時到或提早訂位" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cafe+Nga+Tim+Coloane+Macau"
    },
    {
      id: "animal-specimen-hall",
      category: "site",
      district: "Coloane",
      nameEn: "Macao Animal Specimen Exhibition Hall",
      nameZh: "澳門動物標本展示館",
      lat: 22.1176,
      lng: 113.5522,
      radiusM: 200,
      defaultDay: "Day 2",
      hours: "10:00–17:30 (Closed Mon) • FREE",
      introEn: "Macau’s first animal & ecology museum inside a historic former maternity clinic — home to 8 themed rooms including beloved Asian black bear BOBO!",
      introZh: "澳門首間動物科普展示館（前身為路環留產所），設 8 個展室，展出黑熊「BOBO」等珍貴標本。",
      usefulInfoEn: "FREE admission, air-conditioned, and super engaging for kids ages 6–9! Includes a quick local biodiversity overview (~30–45 min visit).",
      usefulInfoZh: "免費入場兼有冷氣，非常適合 6–9 歲小朋友認識本地生態及動物（參觀約 30–45 分鐘）。",
      gotchas: [
        { en: "CLOSED Mondays (open Sun Dec 27!)", zh: "逢週一休館（12/27 週日開放）" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macao+Animal+Specimen+Exhibition+Hall+Coloane"
    },
    {
      id: "lai-chi-vun",
      category: "site",
      district: "Coloane",
      nameEn: "Estaleiros Navais de Lai Chi Vun",
      nameZh: "荔枝碗船廠片區",
      lat: 22.1149,
      lng: 113.5507,
      radiusM: 260,
      defaultDay: "Day 2",
      hours: "Open daytime",
      introEn: "Revitalized heritage wooden shipbuilding yards right on the water, showing giant timber frames, historic boatbuilding tools, and exhibition boards.",
      introZh: "活化的歷史木造船廠片區，展示澳門傳統造船工藝、巨型木構廠房與海濱風光。",
      usefulInfoEn: "Free outdoor/semi-open heritage space. Easy 8-min flat waterfront stroll from Coloane village before hopping back to the Peninsula.",
      usefulInfoZh: "免費參觀的活化歷史空間；由路環市區沿平坦海邊步行約 8 分鐘即可到達。",
      gotchas: [
        { en: "Less shade on hot sunny afternoons — great quick 20–30 min stop", zh: "可安排 20–30 分鐘輕鬆參觀拍照，再乘車過橋返半島" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Estaleiros+Navais+de+Lai+Chi+Vun+Macau"
    },
    {
      id: "macao-science-center",
      category: "site",
      district: "Peninsula",
      nameEn: "Macao Science Center (天文館, 兒童世界 & 醺光派對)",
      nameZh: "澳門科學館（天文館、兒童世界及醺光派對）",
      lat: 22.1862,
      lng: 113.5570,
      radiusM: 320,
      defaultDay: "Day 2",
      hours: "Museums / 天文館 / 兒童世界: 10:00–18:00 • 醺光派對: 18:00–22:00",
      introEn: "I.M. Pei-designed silver cone museum right on the waterfront! Catch a 3D Planetarium dome show (天文館), explore 13 hands-on galleries, play inside Kid’s World (兒童世界), and stay outside for the 醺光派對 night light party (6–10 PM).",
      introZh: "貝聿銘設計的銀色圓錐形科學館！下午可看天文館 3D 球幕節目、逛 13 個互動展廳及玩「兒童世界」，傍晚 18:00–22:00 無縫接「醺光派對」。",
      usefulInfoEn: "Exhibition Center, Planetarium (天文館), and Kid’s World (兒童世界) each require timed tickets! Closed Thursdays (Sun Dec 27 is open). Heart-shaped tree sits outside by the waterfront.",
      usefulInfoZh: "展覽中心、天文館及「兒童世界」須分別購票或預約場次！逢週四休館（12/27 週日開放）。館外海濱有心形樹打卡位。",
      showtimes: [
        { date: "Sat Dec 26 & Sun Dec 27", time: "11:00–11:30", titleEn: "Arctic: Our Frozen Planet", titleZh: "北極：冰凍星球" },
        { date: "Sat Dec 26 & Sun Dec 27", time: "12:00–12:30", titleEn: "The Great Solar System Adventure 3D", titleZh: "星星馬戲團：太陽系大冒險 3D" },
        { date: "Sat Dec 26 & Sun Dec 27", time: "14:00–14:30", titleEn: "Magic Globe 3D", titleZh: "魔力地球 3D" },
        { date: "Sat Dec 26 & Sun Dec 27", time: "15:00–15:30", titleEn: "The Great Solar System Adventure 3D", titleZh: "星星馬戲團：太陽系大冒險 3D" },
        { date: "Mon Dec 28 (alt)", time: "12:00–12:30", titleEn: "The Great Solar System Adventure 3D", titleZh: "星星馬戲團：太陽系大冒險 3D" },
        { date: "Mon Dec 28 (alt)", time: "14:00–14:30", titleEn: "Magic Globe 3D", titleZh: "魔力地球 3D" },
        { date: "Mon Dec 28 (alt)", time: "15:00–15:30", titleEn: "The Great Solar System Adventure 3D", titleZh: "星星馬戲團：太陽系大冒險 3D" },
        { date: "Mon Dec 28 (alt)", time: "16:00–16:30", titleEn: "Alien Squad 3D", titleZh: "外星特遣隊 3D" },
        { date: "Mon Dec 28 (alt)", time: "16:50–17:20", titleEn: "Cosmos Odyssey", titleZh: "星際征途：無垠時空" },
        { date: "Evening Event", time: "18:00–22:00", titleEn: "Glow Party (Outdoor Waterfront)", titleZh: "醺光派對（戶外海濱）" }
      ],
      zones: [
        { floor: "Lobby", nameEn: "Kid’s World (兒童世界) & Planetarium (天文館)", nameZh: "入口大堂：兒童世界（50分鐘分節、須穿襪）及天文館球幕" },
        { floor: "1F", nameEn: "G01 Stargazer • G02 Special • G03 Children’s Fun • G04 Water Science • G05 Navigation", nameZh: "G01 觀星者 • G02 特展 • G03 兒童樂園廳 • G04 兒童科學廳 • G05 航海科學廳" },
        { floor: "2F–3F", nameEn: "G06 Biodiversity • G07 Smart Tech / Robots • G08 Acoustics • G09 Physics • G10 Chinese Scientists • G11 Sustainability • G12–13 Data Science", nameZh: "G06 生物多樣性 • G07 智能科技 • G08 聲學 • G09 物理 • G10 中國科學家 • G11 可持續發展 • G12–13 數據科學" },
        { floor: "Outdoors", nameEn: "Heart-shaped Tree & Glow Party Waterfront", nameZh: "戶外海濱：心形樹及醺光派對（18:00–22:00）" }
      ],
      gotchas: [
        { en: "兒童世界 requires SOCKS for BOTH kids and adults!", zh: "兒童世界：大人小朋友均須穿襪入場！" },
        { en: "兒童世界 runs 50-min sessions on the hour (13:00–14:00 cleaning)", zh: "兒童世界每節 50 分鐘（13:00–14:00 清潔閉館）" },
        { en: "Check Planetarium audio language (Cantonese / English headsets)", zh: "入場前確認天文館節目語言／語音耳機" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macao+Science+Center",
      extUrl: "https://www.msc.org.mo/",
      extLabelEn: "MSC / Planetarium",
      extLabelZh: "科學館／天文館"
    },
    {
      id: "nam-van-lake",
      category: "event",
      district: "Peninsula",
      nameEn: "Nam Van Lake Nautical Centre",
      nameZh: "南灣．雅文湖畔",
      lat: 22.1859,
      lng: 113.5432,
      radiusM: 320,
      defaultDay: "Day 2",
      hours: "Singing Shows: 20:00–20:30 & 21:00–21:30",
      introEn: "Lakeside promenade with festive lighting, cafes, pedal boats, and live evening singing performances.",
      introZh: "南灣湖畔休閒區，設有節日燈飾、餐飲及晚間現場歌唱表演。",
      usefulInfoEn: "Optional evening add-on after Science Center. Drop off at 南灣湖景大馬路: Bus 6B, 9, 9A, 18, 18B, 23, 32 (or Bus 8/12 transfer to 23 at 仙德麗街). Bus 32 returns directly to Artyzen Grand Lapa!",
      usefulInfoZh: "科學館後的晚間選擇。於「南灣湖景大馬路」下車（巴士 6B/9/9A/18/18B/23/32；或 8/12 於仙德麗街轉 23）。回程乘 32 號直達雅辰酒店！",
      showtimes: [
        { date: "Evening", time: "20:00–20:30", titleEn: "Live Singing Show #1", titleZh: "現場歌唱表演（第1場）" },
        { date: "Evening", time: "21:00–21:30", titleEn: "Live Singing Show #2", titleZh: "現場歌唱表演（第2場）" }
      ],
      gotchas: [
        { en: "Return to hotel: Bus 32 direct (~10–15 min)", zh: "回雅辰酒店可乘 32 號巴士直達！" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nam+Van+Lake+Nautical+Centre+Macau"
    },
    {
      id: "macau-tower",
      category: "site",
      district: "Peninsula",
      nameEn: "Macau Tower Convention and Entertainment Center",
      nameZh: "澳門旅遊塔會展娛樂中心",
      lat: 22.1797,
      lng: 113.5367,
      radiusM: 320,
      defaultDay: "Day 3",
      hours: "Observation Deck 10:00–19:00 • Buffet 11:30–13:00",
      introEn: "338-metre landmark tower offering panoramic observation decks, glass floor skywalk views, cinema, shops, and the famous 360° Café revolving restaurant.",
      introZh: "338 米高澳門地標，設觀光層、玻璃地板步道、商舖、戲院及 360° 旋轉餐廳。",
      usefulInfoEn: "360° Café revolving lunch buffet slot: 11:30–13:00 (confirm observation deck bundle tickets!). Afterwards take Bus 32 straight to Grand Prix Museum.",
      usefulInfoZh: "360° 旋轉餐廳自助午餐時段：11:30–13:00（確認是否已包觀光層門票）。餐後可乘 32 號巴士直達大賽車博物館。",
      showtimes: [
        { date: "Mon, Dec 28", time: "11:30–13:00", titleEn: "360° Café Revolving Lunch Buffet", titleZh: "360° 旋轉餐廳自助午餐" }
      ],
      gotchas: [
        { en: "Arrive 15 min before 11:30 seating for elevator queue", zh: "建議提前 15 分鐘到場排電梯入座" },
        { en: "Observation deck glass floor can thrill or spook younger kids", zh: "玻璃地板較刺激，可先讓小朋友適應" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macau+Tower+Convention+and+Entertainment+Center",
      extUrl: "https://www.macautower.com.mo/",
      extLabelEn: "Macau Tower",
      extLabelZh: "旅遊塔網頁"
    },
    {
      id: "grand-prix-museum",
      category: "site",
      district: "Peninsula",
      nameEn: "Macao Grand Prix Museum",
      nameZh: "澳門大賽車博物館",
      lat: 22.1959,
      lng: 113.5540,
      radiusM: 250,
      defaultDay: "Day 3",
      hours: "10:00–18:00 (Closed Tue)",
      introEn: "Four-storey interactive museum celebrating Macau’s legendary Guia street race with real F3/GT cars, motorbikes, wax drivers, and racing simulators!",
      introZh: "四層高互動賽車博物館，展出歷屆真實戰車、電單車、車手蠟像及體感賽車模擬器！",
      usefulInfoEn: "Check student/child discounts for ages 6–9. Only ~5–8 min walk back to Artyzen Grand Lapa to collect luggage before heading to HZMB Port!",
      usefulInfoZh: "6–9 歲小童記得查詢優惠票價。完場後步行約 5–8 分鐘返酒店取行李，再去港珠澳大橋口岸返港！",
      gotchas: [
        { en: "CLOSED Tuesdays (open Mon Dec 28!)", zh: "逢週二休館（12/28 週一開放）" },
        { en: "VR/Simulator stations may have height rules & short queues", zh: "部分模擬器有身高限制，建議入館後先玩熱門項目" }
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Macao+Grand+Prix+Museum",
      extUrl: "https://mgpm.macaotourism.gov.mo/",
      extLabelEn: "Tickets & Info",
      extLabelZh: "門票及資訊"
    }
  ],

  /* -------------------- 3-DAY ITINERARY (WITH TRANSPORT OPTIONS) -------------------- */
  days: [
    {
      id: "day1",
      labelEn: "Day 1",
      dateShort: "Dec 26",
      weekdayEn: "Sat",
      weekdayZh: "週六",
      areaEn: "Macau Peninsula",
      areaZh: "澳門半島",
      summaryEn: "Fisherman’s Wharf, Flora Garden & Guia Lighthouse, Tap Seac Christmas Market, Light Up Macao shows.",
      summaryZh: "漁人碼頭、二龍喉公園及東望洋燈塔、塔石聖誕市集、東方海岸光影節表演。",
      alerts: [
        {
          type: "showtime",
          textEn: "",
          textZh: "東方海岸表演（12/26）：19:30–19:45 炫彩K-POP秀 • 20:30–20:45 幻影炫光雜技秀"
        }
      ],
      stops: [
        {
          id: "d1-hzmb",
          placeId: "hzmb-hk-port",
          order: "HK",
          kind: "transit",
          timeHint: "Morning · A46",
          titleOverrideEn: "Home → HZMB Hong Kong Port",
          titleOverrideZh: "出發：家 → 港珠澳大橋香港口岸",
          a46Widget: "O",
          badges: [
            { type: "tip", labelEn: "Bus A46 · HK$23.4", labelZh: "龍運 A46 · HK$23.4" },
            { type: "hours", labelEn: "~50–65 min", labelZh: "約 50–65 分鐘" }
          ],
          transportOptions: [
            { mode: "bus", textEn: "LWB Bus A46 → HZMB HK Port", textZh: "龍運 A46 往港珠澳大橋香港口岸", useCurrentOrigin: true },
            { mode: "coach", textEn: "Then HZMB Golden Bus → Macau Port (~40 min)", textZh: "過關後乘金巴往澳門口岸（約 40 分鐘）", fromPlaceId: "hzmb-hk-port", toPlaceId: "hzmb-macau-port" }
          ],
          notesEn: "Pick your boarding stop below to check live A46 arrival times. After HK immigration, take the Golden Bus (~40 min, HK$65 adult / HK$33 child) across the bridge to Macau Port.",
          notesZh: "於下方選擇上車站查看 A46 實時到站時間；於香港口岸過關後乘金巴（約 40 分鐘）往澳門口岸。"
        },
        {
          id: "d1-hotel",
          placeId: "artyzen-grand-lapa",
          fromOrigin: "hzmbPort",
          order: "H",
          kind: "hotel",
          timeHint: "Morning / 15:00 check-in",
          badges: [{ type: "tip", labelEn: "Conf #1800032213", labelZh: "預訂編號 #1800032213", bookingId: "bk-hotel" }],
          transportOptions: [
            { mode: "bus", textEn: "Bus 102X / 101X from HZMB Port → Sands Macao", textZh: "港珠澳口岸乘 102X / 101X 至金沙" },
            { mode: "coach", textEn: "Direct cross-border bus → Sands Macao (right opposite)", textZh: "跨境直通巴直達澳門金沙（酒店對面）" },
            { mode: "taxi", textEn: "Taxi ~10 min from HZMB Port", textZh: "的士約 10 分鐘" }
          ],
          notesEn: "Drop bags anytime if arriving before 15:00. Reservation under Lick Him Dennis Chiu • HK$2,677.23.",
          notesZh: "15:00 前到達可先寄存行李。預訂人：Lick Him Dennis Chiu • HK$2,677.23。"
        },
        {
          id: "d1-1",
          placeId: "fishermans-wharf",
          order: 1,
          timeHint: "Lunch",
          badges: [{ type: "meal", labelEn: "Lunch Here", labelZh: "午餐地點" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~5–8 min from hotel", textZh: "酒店步行約 5–8 分鐘" }
          ],
          notesEn: "Planned lunch stop. Great waterfront space for kids to stretch their legs after the bus ride.",
          notesZh: "原訂午餐地點；坐完巴士後適合讓小朋友於海濱散步。"
        },
        {
          id: "d1-2",
          placeId: "flora-garden",
          order: 2,
          timeHint: "Early PM",
          badges: [{ type: "tip", labelEn: "Cable Car Open", labelZh: "松山纜車開放" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~15 min (1.3 km)", textZh: "步行約 15 分鐘" },
            { mode: "taxi", textEn: "Taxi ~4–5 min (saves kids' legs)", textZh: "的士約 4–5 分鐘（慳腳力）" },
            { mode: "bus", textEn: "Bus 12 / 17 / 28C nearby", textZh: "附近巴士 12 / 17 / 28C" }
          ],
          notesEn: "Playground break first, then hop on the Guia Cable Car (~MOP 2–3) straight up to Guia Hill!",
          notesZh: "先放電玩遊樂場，再乘松山纜車上山（逢週一休息，今日週六開放）。"
        },
        {
          id: "d1-3",
          placeId: "guia-fortress",
          order: 3,
          timeHint: "Before 16:30",
          badges: [{ type: "hours", labelEn: "Closes 17:00", labelZh: "17:00 關門" }],
          transportOptions: [
            { mode: "cable", textEn: "Guia Cable Car (~80 sec) + flat path", textZh: "松山纜車（約 80 秒）再輕鬆平路" },
            { mode: "walk", textEn: "Walk ~11 min uphill (0.9 km)", textZh: "步行上山約 11 分鐘" }
          ],
          notesEn: "Arrive before 16:30 for sweeping golden-hour views before closing at 17:00.",
          notesZh: "建議 16:30 前抵達，方便於日落前參觀及拍照。"
        },
        {
          id: "d1-4",
          placeId: "tap-seac-market",
          order: 4,
          timeHint: "Dusk / Evening",
          badges: [{ type: "showtime", labelEn: "Christmas Market", labelZh: "節日市集" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~11 min downhill (0.9 km)", textZh: "落山步行約 11 分鐘" },
            { mode: "taxi", textEn: "Taxi ~5 min", textZh: "的士約 5 分鐘" }
          ],
          notesEn: "Festive lights, holiday stalls, and snacks before heading north to Oriental Coast.",
          notesZh: "適合傍晚打卡及品嚐節日小食。"
        },
        {
          id: "d1-5",
          placeId: "oriental-coast",
          order: 5,
          timeHint: "19:15–20:50",
          badges: [
            { type: "showtime", labelEn: "19:30 & 20:30", labelZh: "19:30 及 20:30" }
          ],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~6–10 min (recommended w/ kids)", textZh: "的士約 6–10 分鐘（親子首選）" },
            { mode: "bus", textEn: "Bus toward Oriental Pearl / 北區", textZh: "乘巴士往東方明珠／北區方向" },
            { mode: "walk", textEn: "Walk ~21 min (1.8 km)", textZh: "步行約 21 分鐘（較遠）" }
          ],
          notesEn: "Dec 26: 19:30–19:45 炫彩K-POP秀 • 20:30–20:45 幻影炫光雜技秀.",
          notesZh: "2026-12-26：19:30–19:45 炫彩K-POP秀 / 20:30–20:45 幻影炫光雜技秀。"
        },
        {
          id: "d1-back-hotel",
          placeId: "artyzen-grand-lapa",
          fromPlaceId: "oriental-coast",
          order: "H",
          kind: "hotel",
          timeHint: "After ~20:50",
          titleOverrideEn: "Back to Hotel · Artyzen Grand Lapa",
          titleOverrideZh: "返回酒店 · 澳門雅辰酒店",
          badges: [{ type: "tip", labelEn: "End of Day 1", labelZh: "返酒店休息" }],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~5–8 min from Oriental Coast (3.8 km)", textZh: "由東方海岸乘的士返酒店約 5–8 分鐘" },
            { mode: "bus", textEn: "Bus 102X / 10B / 2A toward Sands / Hotel", textZh: "巴士 102X / 10B / 2A 往金沙／酒店方向" }
          ],
          notesEn: "Quick ride back to Artyzen Grand Lapa after the Oriental Coast light shows.",
          notesZh: "睇完東方海岸光影表演後返雅辰酒店休息。"
        }
      ]
    },

    {
      id: "day2",
      labelEn: "Day 2",
      dateShort: "Dec 27",
      weekdayEn: "Sun",
      weekdayZh: "週日",
      areaEn: "Coloane → Peninsula",
      areaZh: "路環 → 澳門半島",
      summaryEn: "Pandas, Coloane village, Animal Specimen Hall & Lai Chi Vun shipyards, then Science Center (天文館, 兒童世界 + 醺光派對) and Nam Van Lake singing shows.",
      summaryZh: "早上路環熊貓、老街、動物標本館及荔枝碗船廠，下午返半島科學館（天文館、兒童世界＋醺光派對）及南灣湖歌唱表演。",
      alerts: [
        {
          type: "hours",
          textEn: "Panda Pavilion midday break: 13:00–14:00 (Closed Mon). Animal Specimen Hall is FREE entry (10:00–17:30, Closed Mon).",
          textZh: "大熊貓館 13:00–14:00 午休（週一休館）；澳門動物標本展示館免費入場（10:00–17:30，週一休館）。"
        },
        {
          type: "dress",
          textEn: "Macao Science Center: Planetarium 3D shows (天文館) & 兒童世界 close at 18:00 (socks required for 兒童世界!). Stay for 醺光派對 (18:00–22:00).",
          textZh: "澳門科學館：天文館 3D 節目及「兒童世界」18:00 閉館（兒童世界須穿襪！），之後可接「醺光派對」(18:00–22:00)。"
        }
      ],
      stops: [
        {
          id: "d2-1",
          placeId: "panda-pavilion",
          fromPlaceId: "artyzen-grand-lapa",
          order: 1,
          timeHint: "10:00–11:15",
          badges: [
            { type: "hours", labelEn: "Break 13:00–14:00", labelZh: "午休 13:00–14:00" },
            { type: "tip", labelEn: "Under 12 Free", labelZh: "12歲以下免費" }
          ],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~12–15 min from hotel (10.6 km)", textZh: "酒店搭的士約 12–15 分鐘" },
            { mode: "bus", textEn: "Bus 25 / 26A / 50 toward Coloane", textZh: "巴士 25 / 26A / 50 往路環方向" }
          ],
          notesEn: "Arrive near 10:00 opening when pandas are most active!",
          notesZh: "建議 10:00 開門時到達，熊貓最活躍！"
        },
        {
          id: "d2-2",
          placeId: "vila-de-coloane",
          order: 2,
          timeHint: "Late AM",
          badges: [{ type: "tip", labelEn: "Take Bus/Taxi", labelZh: "建議搭車" }],
          transportOptions: [
            { mode: "bus", textEn: "Bus 15 / 21A / 25 / 26 / 26A / 50 (~3 min)", textZh: "巴士 15/21A/25/26/26A/50（約 3 分鐘）" },
            { mode: "taxi", textEn: "Taxi ~3 min", textZh: "的士約 3 分鐘" },
            { mode: "walk", textEn: "Walk 17 min (unshaded roadside)", textZh: "步行 17 分鐘（無遮蔭不建議）" }
          ],
          notesEn: "Save kids’ energy for exploring the village lanes.",
          notesZh: "省下步行力氣慢慢逛路環市區。"
        },
        {
          id: "d2-3",
          placeId: "lord-stows",
          order: 3,
          timeHint: "Snack",
          badges: [{ type: "meal", labelEn: "Egg Tart Must-Try", labelZh: "必試葡撻" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~1 min (30 m)", textZh: "步行約 1 分鐘" }
          ],
          notesEn: "Grab a fresh box of egg tarts to share while strolling to the pier.",
          notesZh: "可買熱辣辣葡撻邊行邊享。"
        },
        {
          id: "d2-4",
          placeId: "coloane-pier-noodles",
          order: 4,
          timeHint: "Lunch Opt. A",
          badges: [{ type: "meal", labelEn: "Lunch Opt. A", labelZh: "午餐選擇 A" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~2 min (150 m)", textZh: "步行約 2 分鐘" }
          ],
          notesEn: "Overlaps with Cafe Nga Tim (#7) — pick one or share a light bowl.",
          notesZh: "與雅憩（#7）極近，建議二選一或各點小份 share。"
        },
        {
          id: "d2-5",
          placeId: "largo-eduardo-marques",
          order: 5,
          timeHint: "Photo Stop",
          badges: [],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~3 min (270 m)", textZh: "步行約 3 分鐘" }
          ],
          notesEn: "Leafy village square right on the way to the chapel.",
          notesZh: "前往聖方濟各聖堂途中的必經廣場。"
        },
        {
          id: "d2-6",
          placeId: "chapel-st-francis",
          order: 6,
          timeHint: "Before 17:30",
          badges: [{ type: "hours", labelEn: "Closes 17:30", labelZh: "17:30 關門" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~1 min (90 m)", textZh: "步行約 1 分鐘" }
          ],
          notesEn: "Classic family photo spot in front of the butter-yellow chapel.",
          notesZh: "廣場前非常適合拍全家福。"
        },
        {
          id: "d2-7",
          placeId: "cafe-nga-tim",
          order: 7,
          timeHint: "Lunch Opt. B",
          badges: [{ type: "meal", labelEn: "Lunch Opt. B", labelZh: "午餐選擇 B" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk <1 min (30 m)", textZh: "步行不到 1 分鐘" }
          ],
          notesEn: "Arrive near noon on Sundays or book ahead for courtyard seats!",
          notesZh: "週日午市較旺，建議提早訂座或 12:00 準時到達。"
        },
        {
          id: "d2-8",
          placeId: "animal-specimen-hall",
          order: 8,
          timeHint: "Early PM",
          badges: [{ type: "tip", labelEn: "Free Entry", labelZh: "免費入場" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~3 min (210 m)", textZh: "步行約 3 分鐘" }
          ],
          notesEn: "Air-conditioned stop with black bear BOBO — great for ages 6–9!",
          notesZh: "免費又有冷氣，非常適合 6–9 歲小朋友認識本地動物。"
        },
        {
          id: "d2-9",
          placeId: "lai-chi-vun",
          order: 9,
          timeHint: "Quick Stop",
          badges: [],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~8 min waterfront (700 m)", textZh: "沿平坦海邊步行約 8 分鐘" }
          ],
          notesEn: "Quick stroll to see the giant heritage wooden shipbuilding yards.",
          notesZh: "短暫參觀船廠結構及拍照，再乘車返回半島。"
        },
        {
          id: "d2-10",
          placeId: "macao-science-center",
          order: 10,
          timeHint: "14:00–19:30",
          badges: [
            { type: "showtime", labelEn: "天文館 14:00 / 15:00", labelZh: "天文館下午場" },
            { type: "showtime", labelEn: "醺光派對 18–22:00", labelZh: "18:00–22:00" },
            { type: "dress", labelEn: "兒童世界: Socks", labelZh: "兒童世界須穿襪" }
          ],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~13 min across bridge (11.4 km)", textZh: "的士過橋返回半島約 13 分鐘" },
            { mode: "bus", textEn: "Bus 25 / 26A + transfer to 8 / 12 / 3A", textZh: "巴士 25/26A 返半島再轉 8/12/3A" }
          ],
          notesEn: "Sun Dec 27 Planetarium shows: 14:00 Magic Globe 3D • 15:00 Solar System Adventure 3D! Tap 'Place Details →' for full schedule & floor guide.",
          notesZh: "12/27 週日天文館下午場：14:00 魔力地球 3D • 15:00 太陽系大冒險 3D！按「地點詳情 →」查閱完整時間表及樓層指南。"
        },
        {
          id: "d2-11",
          placeId: "nam-van-lake",
          order: 11,
          timeHint: "20:00 or 21:00",
          badges: [{ type: "showtime", labelEn: "20:00 & 21:00", labelZh: "20:00 及 21:00" }],
          transportOptions: [
            { mode: "bus", textEn: "Bus 6B / 9 / 9A / 18 / 18B / 23 / 32", textZh: "巴士 6B/9/9A/18/18B/23/32" },
            { mode: "taxi", textEn: "Taxi ~6 min", textZh: "的士約 6 分鐘" },
            { mode: "walk", textEn: "Walk ~30 min waterfront", textZh: "步行約 30 分鐘" }
          ],
          notesEn: "Optional evening singing show after Science Center. Return to Artyzen Grand Lapa via Bus 32 direct!",
          notesZh: "科學館後晚間選擇。回雅辰酒店乘巴士 32 號直達！"
        },
        {
          id: "d2-back-hotel",
          placeId: "artyzen-grand-lapa",
          fromPlaceId: "nam-van-lake",
          order: "H",
          kind: "hotel",
          timeHint: "Evening",
          titleOverrideEn: "Back to Hotel · Artyzen Grand Lapa",
          titleOverrideZh: "返回酒店 · 澳門雅辰酒店",
          badges: [{ type: "tip", labelEn: "Bus 32 Direct", labelZh: "巴士 32 直達" }],
          transportOptions: [
            { mode: "bus", textEn: "Bus 32 direct from Nam Van Lake (~10 min)", textZh: "南灣湖乘巴士 32 號直達酒店" },
            { mode: "taxi", textEn: "Taxi ~6–8 min from Nam Van Lake", textZh: "南灣湖乘的士返酒店約 6–8 分鐘" },
            { mode: "walk", textEn: "Or from Science Center: Walk ~10 min", textZh: "如直接由科學館離開：步行約 10 分鐘", fromPlaceId: "macao-science-center" }
          ],
          notesEn: "Bus 32 runs directly from Nam Van Lake back to Artyzen Grand Lapa. If heading straight back from Macao Science Center, it’s an easy ~10 min flat walk.",
          notesZh: "南灣湖乘 32 號巴士直達雅辰酒店；如直接由科學館返酒店，沿平路步行約 10 分鐘即達。"
        }
      ]
    },

    {
      id: "day3",
      labelEn: "Day 3",
      dateShort: "Dec 28",
      weekdayEn: "Mon",
      weekdayZh: "週一",
      areaEn: "Macau Peninsula",
      areaZh: "澳門半島",
      summaryEn: "Check out & leave bags at hotel, Macau Tower, then Bus 32 to Macao Grand Prix Museum — relaxed departure day.",
      summaryZh: "退房寄存行李後前往澳門旅遊塔，再乘 32 號巴士返大賽車博物館，行程輕鬆。",
      alerts: [
        {
          type: "showtime",
          textEn: "✓ Macau Tower 360° Café Lunch Buffet CONFIRMED (11:30–13:00, Trip.com, 2A+2K). Show 4 QR vouchers at entrance; free cancel before Dec 27 23:00.",
          textZh: "✓ 澳門旅遊塔 360° 旋轉餐廳自助午餐已確認（11:30–13:00，Trip.com，2大2小）。入場出示 4 個二維碼憑證；12/27 23:00 前免費取消。"
        },
        {
          type: "tip",
          textEn: "Grand Prix Museum is right near your hotel (~5–8 min walk), making luggage pickup super easy before heading to HZMB Port!",
          textZh: "大賽車博物館離雅辰酒店步行僅約 5–8 分鐘，取行李返港珠澳大橋口岸超方便！"
        }
      ],
      stops: [
        {
          id: "d3-hotel",
          placeId: "artyzen-grand-lapa",
          noRoute: true,
          order: "H",
          kind: "hotel",
          timeHint: "Check-out",
          badges: [{ type: "tip", labelEn: "Store Bags", labelZh: "寄存行李" }],
          transportOptions: [
            { mode: "walk", textEn: "Start of Day 3 (bag drop at concierge)", textZh: "第三天出發（禮賓部寄存行李）" }
          ],
          notesEn: "Double-check passports/HKIDs, chargers, and kids’ booklets before leaving the room!",
          notesZh: "離房前檢查證件、充電器及小朋友探險護照！"
        },
        {
          id: "d3-1",
          placeId: "macau-tower",
          order: 1,
          timeHint: "10:45–13:15",
          badges: [
            { type: "meal", labelEn: "✓ 11:30–13:00 Buffet", labelZh: "已訂 11:30–13:00 自助午餐", bookingId: "bk-tower" },
            { type: "tip", labelEn: "Bus 32 Next", labelZh: "後接巴士 32" }
          ],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~5–8 min from hotel (2.7 km)", textZh: "酒店搭的士約 5–8 分鐘" },
            { mode: "bus", textEn: "Bus 32 / 9A / 18B", textZh: "巴士 32 / 9A / 18B" }
          ],
          notesEn: "360° Café revolving lunch buffet 11:30–13:00 + observation deck views.",
          notesZh: "11:30–13:00 360° 旋轉餐廳自助午餐及觀光層打卡。"
        },
        {
          id: "d3-2",
          placeId: "grand-prix-museum",
          order: 2,
          timeHint: "Afternoon",
          badges: [
            { type: "hours", labelEn: "Closes 18:00", labelZh: "18:00 閉館" },
            { type: "tip", labelEn: "Closed Tue", labelZh: "逢週二休館" }
          ],
          transportOptions: [
            { mode: "bus", textEn: "Bus 32 direct (~10 min, 5.1 km)", textZh: "乘巴士 32 直達（約 10 分鐘）" },
            { mode: "taxi", textEn: "Taxi ~6–10 min", textZh: "的士約 6–10 分鐘" }
          ],
          notesEn: "Kids love the racing simulators! Afterwards walk ~5–8 min to Artyzen Grand Lapa to pick up bags, then head to HZMB Port.",
          notesZh: "小朋友大愛賽車模擬器！完場後步行約 5–8 分鐘返酒店取行李，再去港珠澳大橋口岸返港。"
        },
        {
          id: "d3-back-hotel",
          placeId: "artyzen-grand-lapa",
          fromPlaceId: "grand-prix-museum",
          order: "H",
          kind: "hotel",
          timeHint: "Pick Up Bags",
          titleOverrideEn: "Back to Hotel · Pick Up Luggage",
          titleOverrideZh: "返回澳門雅辰酒店取行李",
          badges: [{ type: "tip", labelEn: "Collect Bags", labelZh: "取回行李" }],
          transportOptions: [
            { mode: "walk", textEn: "Walk ~5–8 min from Grand Prix Museum (500 m)", textZh: "由大賽車博物館步行約 5–8 分鐘返酒店" },
            { mode: "taxi", textEn: "Taxi ~3 min", textZh: "的士約 3 分鐘" }
          ],
          notesEn: "Collect stored bags at Artyzen Grand Lapa concierge and do a quick passport/toy check before heading to HZMB Port.",
          notesZh: "於雅辰酒店禮賓部取回寄存行李，出發往口岸前檢查證件及小朋友隨身物品。"
        },
        {
          id: "d3-hzmb-macau",
          placeId: "hzmb-macau-port",
          fromPlaceId: "artyzen-grand-lapa",
          order: "MO",
          kind: "transit",
          timeHint: "To HZMB Port",
          titleOverrideEn: "Hotel → HZMB Macau Port & Golden Bus",
          titleOverrideZh: "酒店 → 港珠澳大橋澳門口岸及金巴",
          badges: [{ type: "tip", labelEn: "Golden Bus ~40m", labelZh: "金巴約 40 分鐘" }],
          transportOptions: [
            { mode: "taxi", textEn: "Taxi ~10 min from hotel (5.5 km)", textZh: "酒店乘的士約 10 分鐘往澳門口岸" },
            { mode: "bus", textEn: "Bus 102X / 101X from Sands Macao → HZMB Port", textZh: "酒店對面金沙乘 102X / 101X 往口岸" },
            { mode: "coach", textEn: "HZMB Golden Bus → HK Port (~40 min)", textZh: "過關後乘金巴往香港口岸（約 40 分鐘）", fromPlaceId: "hzmb-macau-port", toPlaceId: "hzmb-hk-port" }
          ],
          notesEn: "Allow ~15–20 min Macau immigration + ~40 min Golden Bus + ~15 min HK immigration before reaching the A46 bus bay at HZMB Hong Kong Port.",
          notesZh: "預留約 15–20 分鐘澳門過關 + 40 分鐘金巴車程 + 15 分鐘香港過關，然後於香港口岸乘 A46 回家。"
        },
        {
          id: "d3-a46-home",
          placeId: "hzmb-hk-port",
          noRoute: true,
          order: "HK",
          kind: "transit",
          timeHint: "Bus A46 Home",
          titleOverrideEn: "HZMB HK Port → Home (Bus A46)",
          titleOverrideZh: "港珠澳大橋香港口岸 → 回家（龍運 A46）",
          a46Widget: "I",
          badges: [
            { type: "tip", labelEn: "Bus A46 · HK$23.4", labelZh: "龍運 A46 · HK$23.4" },
            { type: "showtime", labelEn: "Live ETA", labelZh: "實時到站" }
          ],
          transportOptions: [
            { mode: "bus", textEn: "LWB Bus A46 (HZMB HK Port → Sha Tin / Fo Tan)", textZh: "龍運 A46（港珠澳大橋香港口岸 → 沙田／火炭）" }
          ],
          notesEn: "Board A46 at HZMB Hong Kong Port Public Transport Interchange (towards Fo Tan Royal Ascot). Tap ↻ ETA below once across the bridge for exact arrival times.",
          notesZh: "於港珠澳大橋香港口岸公共運輸交匯處乘龍運 A46（往火炭駿景園）。過橋後按下方「↻ ETA」查閱準確班次。"
        }
      ]
    }
  ],

  /* -------------------- REFERENCE LIBRARY (BOOKINGS, QR, LINKS) -------------------- */
  library: {
    bookings: [
      {
        id: "bk-hotel",
        placeId: "artyzen-grand-lapa",
        titleEn: "Artyzen Grand Lapa Macau",
        titleZh: "澳門雅辰酒店（兩晚住宿）",
        category: "Hotel",
        status: "confirmed",
        ref: "1800032213",
        datetime: "Sat Dec 26 – Mon Dec 28, 2026",
        costLabel: "HK$2,677.23",
        url: "",
        pdfData: "",
        pdfName: "",
        notes: "Agoda • Deluxe Twin (Non-Smoking, 2A+2K) • Free Wi-Fi & Express Check-in • Free cancel before Dec 25 • Tel: +853 2856 7888 • Show photo ID with address & voucher at check-in.",
        qrImage: ""
      },
      {
        id: "bk-insurance",
        placeId: "",
        titleEn: "Allianz Travel Insurance (Gold Plan)",
        titleZh: "安聯旅遊保險（單次來回 - 金計劃）",
        category: "Insurance",
        status: "confirmed",
        ref: "",
        datetime: "Dec 26–28, 2026 (Issued Dec 19)",
        costLabel: "HK$254.65",
        url: "https://www.allianz-travel.com.hk/zh_HK/make-a-claim.html",
        pdfData: "",
        pdfName: "",
        notes: "24h Emergency Medical: +852 2193 5875 • Single Trip Gold Plan (Macau, 4 pax, incl. IA levy) • Add Policy # & attach policy PDF privately via Edit / QR (syncs via Secret Gist).",
        qrImage: ""
      },
      {
        id: "bk-bus-out",
        placeId: "artyzen-grand-lapa",
        titleEn: "HZMB / Cross-border Bus (Outbound)",
        titleZh: "港澳跨境巴士 / 金巴（去程）",
        category: "Transport",
        status: "to_book",
        ref: "",
        datetime: "Sat Dec 26, 2026 (Morning)",
        costLabel: "Est. HK$260–600",
        url: "https://www.hzmbus.com/",
        notes: "Tip: Cross-border bus to Sands Macao drops you right across from Artyzen Grand Lapa.",
        qrImage: ""
      },
      {
        id: "bk-bus-ret",
        placeId: "artyzen-grand-lapa",
        titleEn: "HZMB / Cross-border Bus (Return)",
        titleZh: "港澳跨境巴士 / 金巴（回程）",
        category: "Transport",
        status: "to_book",
        ref: "",
        datetime: "Mon Dec 28, 2026 (Afternoon/Eve)",
        costLabel: "Est. HK$260–600",
        url: "https://www.hzmbus.com/",
        notes: "Book once return time after Grand Prix Museum is decided.",
        qrImage: ""
      },
      {
        id: "bk-science",
        placeId: "macao-science-center",
        titleEn: "Macao Science Center (天文館, 兒童世界 & 醺光派對)",
        titleZh: "澳門科學館（天文館、兒童世界及醺光派對）",
        category: "Attraction",
        status: "to_book",
        ref: "",
        datetime: "Sun Dec 27 (Afternoon + 18:00–22:00)",
        costLabel: "Est. MOP 200–380",
        url: "https://www.msc.org.mo/",
        notes: "Planetarium shows Dec 27: 11:00, 12:00, 14:00 (Magic Globe 3D), 15:00 (Solar System 3D) • 兒童世界 50-min sessions (socks required!) • Stay for 醺光派對 18:00–22:00.",
        qrImage: ""
      },
      {
        id: "bk-tower",
        placeId: "macau-tower",
        titleEn: "Macau Tower + 11:30–13:00 Lunch Buffet",
        titleZh: "澳門旅遊塔觀光層 + 11:30–13:00 旋轉餐廳自助午餐",
        category: "Dining",
        status: "confirmed",
        ref: "",
        datetime: "Mon Dec 28 (11:30–13:00)",
        costLabel: "HK$835.80 (PayMe, -$40)",
        url: "",
        pdfData: "",
        pdfName: "",
        notes: "Trip.com • 2 Adults (12+) + 2 Kids (3–11) • HK$875.80 − HK$40 PayMe = HK$835.80 • Free cancel before Dec 27 23:00 • Attach Trip.com PDF (4 QR vouchers) via Edit / QR.",
        qrImage: ""
      },
      {
        id: "bk-gp",
        placeId: "grand-prix-museum",
        titleEn: "Macao Grand Prix Museum",
        titleZh: "澳門大賽車博物館門票",
        category: "Attraction",
        status: "to_book",
        ref: "",
        datetime: "Mon Dec 28 (10:00–18:00)",
        costLabel: "Est. MOP 160–240",
        url: "https://mgpm.macaotourism.gov.mo/",
        notes: "Check student/child discount for ages 6–9 (Closed Tue).",
        qrImage: ""
      },
      {
        id: "bk-panda",
        placeId: "panda-pavilion",
        titleEn: "Macao Giant Panda Pavilion",
        titleZh: "澳門大熊貓館（現場購票/免費核對）",
        category: "Attraction",
        status: "to_book",
        ref: "",
        datetime: "Sun Dec 27 (10:00–13:00 / 14:00–17:00)",
        costLabel: "MOP 0–20 (Under 12 free!)",
        url: "https://www.macaupanda.org.mo/",
        notes: "Bring kids' IDs to verify free under-12 entry • Closed Mon.",
        qrImage: ""
      }
    ],
    links: [
      {
        icon: "✨",
        titleEn: "Light Up Macao Official Schedule",
        titleZh: "澳門光影節官方時間表",
        descEn: "Verify Oriental Coast Dec 26 showtimes & Warm Light Kitchen updates.",
        url: "https://lum.macaotourism.gov.mo/#schedule"
      },
      {
        icon: "🪐",
        titleEn: "Macao Science Center & Planetarium",
        titleZh: "澳門科學館及天文館節目表",
        descEn: "Check 3D dome showtimes, ticket booking & Kid’s World sessions.",
        url: "https://www.msc.org.mo/"
      },
      {
        icon: "🚌",
        titleEn: "HZMB Golden Bus (港珠澳大橋金巴)",
        titleZh: "金巴官網購票及班次",
        descEn: "Official shuttle bus tickets & cross-border schedule.",
        url: "https://www.hzmbus.com/"
      },
      {
        icon: "🚏",
        titleEn: "DSAT Macau Bus Route Finder",
        titleZh: "澳門交通事務局巴士路線",
        descEn: "Real-time bus stops for 102X, 101X, 32, 25, 26A, 50.",
        url: "https://www.dsat.gov.mo/"
      },
      {
        icon: "🏎️",
        titleEn: "Macao Grand Prix Museum Tickets",
        titleZh: "澳門大賽車博物館官方網站",
        descEn: "Online ticket booking & simulator schedule.",
        url: "https://mgpm.macaotourism.gov.mo/"
      },
      {
        icon: "🏨",
        titleEn: "Artyzen Grand Lapa on Google Maps",
        titleZh: "澳門雅辰酒店地圖定位",
        descEn: "956-1110 Avenida da Amizade (opposite Sands Macao).",
        url: "https://www.google.com/maps/search/?api=1&query=Artyzen+Grand+Lapa+Macau"
      },
      {
        icon: "🛡️",
        titleEn: "Allianz Travel Insurance — Claims & Support",
        titleZh: "安聯旅遊保險 — 查詢及索償申請",
        descEn: "24h Emergency Medical: +852 2193 5875 · Online claims portal.",
        url: "https://www.allianz-travel.com.hk/zh_HK/make-a-claim.html"
      },
      {
        icon: "📋",
        titleEn: "Allianz Gold Plan — Schedule of Benefits (PDF)",
        titleZh: "安聯旅遊保險 — 保障表 (PDF)",
        descEn: "Official benefit limits summary (hosted by Allianz).",
        url: "https://allianzprd-2025-wd-h4h7ckehdxgfe8e5.southeastasia-01.azurewebsites.net/media/5ecbgm0v/20251023_azti21a_b2c-travel-schedule-of-benefits.pdf"
      },
      {
        icon: "📑",
        titleEn: "Allianz Travel Insurance — Policy Wording (PDF)",
        titleZh: "安聯旅遊保險 — 保單條款 (PDF)",
        descEn: "Full terms, conditions & exclusions (2.3 MB official PDF).",
        url: "https://allianzprd-2025-wd-h4h7ckehdxgfe8e5.southeastasia-01.azurewebsites.net/media/hagm2lhe/20250919_azti21a_allianz-travel-insurance-policy-wording_final.pdf"
      }
    ],
    survivalCards: [
      {
        titleEn: "🚌 Bus & Taxi Survival Card",
        titleZh: "澳門巴士及的士速查",
        lines: [
          "Standard Macau bus fare: MOP 6 flat per ride (no change given — bring MOP coins or MacauPass!).",
          "Key routes: 102X / 101X (HZMB ↔ Sands/Hotel) • 32 (Macau Tower ↔ Grand Prix / Hotel / Nam Van) • 15/21A/25/26A/50 (Coloane).",
          "HKD is widely accepted 1:1 at shops/taxis (you may get MOP back as change)."
        ]
      },
      {
        titleEn: "🆘 Emergency & Hotlines",
        titleZh: "緊急求助及旅遊熱線",
        lines: [
          "Allianz 24h Emergency Medical: +852 2193 5875",
          "Artyzen Grand Lapa Hotel: +853 2856 7888",
          "Police / Fire / Ambulance: 999 / 110 / 112",
          "Macau Tourism Hotline: +853 2833 3000",
          "Hotel Conf #: 1800032213 (Artyzen Grand Lapa Macau)"
        ]
      }
    ]
  },

  /* -------------------- INITIAL EXPENSES (LINKED TO PLACE ID) -------------------- */
  expenses: [
    {
      id: "exp-hotel",
      placeId: "artyzen-grand-lapa",
      desc: "Artyzen Grand Lapa Macau (2 nights)",
      amount: 2677.23,
      currency: "HKD",
      category: "Lodging",
      day: "Day 1",
      prebooked: true
    },
    {
      id: "exp-insurance",
      placeId: "",
      desc: "Allianz Travel Insurance (Gold Plan, 4 pax)",
      amount: 254.65,
      currency: "HKD",
      category: "Other",
      day: "Day 1",
      prebooked: true
    },
    {
      id: "exp-buffet",
      placeId: "macau-tower",
      desc: "Macau Tower 360° Café Lunch Buffet (2A+2K, PayMe -$40)",
      amount: 835.8,
      currency: "HKD",
      category: "Dining",
      day: "Day 3",
      prebooked: true
    }
  ]
};
