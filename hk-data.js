// 香港鐵路地標資料檔（hk-data.js）
// 【加新地標示範】：喺任何一個車站嘅 spots: [ ... ] 入面，加多一個以下格式嘅物件：
// {
//   name: "新地標名稱",
//   category: "海濱與公園", // 可選：海濱與公園、文化與古蹟、商圈與地標
//   exit: "A出口",
//   walk: "約 5 分鐘",
//   hours: "待核實（以官方公布為準）",
//   desc: "景點簡介。",
//   source: "參考來源名稱",
//   transferRequired: true, // 選填：需轉乘接駁時設為 true
//   transferHint: "轉乘或接駁提示" // 選填
// }
//
// 【加新路線示範】：喺 lines: [ ... ] 最後加多一個路線物件，頁面會自動出現新分頁：
// {
//   id: "tko",
//   name: "將軍澳綫",
//   stations: [
//     {
//       id: "pop",
//       name: "寶琳站",
//       spots: [
//         {
//           name: "新都城中心周邊",
//           category: "商圈與地標",
//           exit: "B出口",
//           walk: "約 3 分鐘",
//           hours: "待核實（以商場公布為準）",
//           desc: "鄰近車站之購物與餐飲集中地。",
//           source: "港鐵車站周邊參考"
//         }
//       ]
//     }
//   ]
// }

window.HK_RAIL_DATA = {
  changelog: [
    { version: "v3.1（轉乘接駁支援）", detail: "於港島綫中環站新增太平山頂示範，支援選填 transferRequired 與 transferHint 欄位。" },
    { version: "v3.0（拆分資料檔）", detail: "將資料獨立至 hk-data.js，方便日後新增路線、車站與景點。" },
    { version: "v1.2", detail: "涵蓋港島綫、荃灣綫及觀塘綫主要車站景點與開放時間參考。" }
  ],
  sources: [
    { name: "香港旅遊發展局", detail: "參考景點介紹與地區分佈。" },
    { name: "港鐵公司（MTR）", detail: "參考車站名稱及出口資訊。" }
  ],
  lines: [
    {
      id: "island",
      name: "港島綫",
      stations: [
        {
          id: "ket",
          name: "堅尼地城站",
          spots: [
             {
              name: "卑路乍灣海濱長廊 / 卑路乍灣公園",
              category: "公園與海濱",
              exit: "B出口",
              walk: "約 7 分鐘",
              hours: "廿四小時",
              desc: "人氣海濱長廊與休憩公園，可欣賞維港西面及日落景色。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "hku",
          name: "香港大學站",
          spots: [
            {
              name: "香港大學",
              category: "教育與地標",
              exit: "A2出口",
              walk: "約 3 分鐘",
              hours: "廿四小時（各學院及場館時間不一）",
              desc: "香港歷史最悠久之大學，出口乘搭升降機直達校園及百周年校園一帶。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "syp",
          name: "西營盤站",
          spots: [
            {
              name: "西營盤社區綜合大樓",
              category: "文化與社區",
              exit: "C出口",
              walk: "約 3 分鐘",
              hours: "視乎場內設施",
              desc: "由舊精神病院改建，保留花崗岩拱廊外牆，為區內知名歷史建築及社區設施。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "shw",
          name: "上環站",
          spots: [
            {
              name: "港澳客輪碼頭",
              category: "交通與地標",
              exit: "D出口",
              walk: "約 5 分鐘",
              hours: "廿四小時",
              desc: "往返香港與澳門及珠三角各地之主要客輪碼頭，位於信德中心內。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "cen",
          name: "中環站",
          spots: [
            {
              name: "大館",
              category: "文化與古蹟",
              exit: "D1出口",
              walk: "約 8 分鐘",
              hours: "常見參考時段約每日 08:00–23:00（個別場館以官方公布為準）",
              desc: "前中區警署建築群活化而成，結合歷史建築與展覽空間。",
              source: "香港旅遊發展局"
            },
            {
              name: "中環街市",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 5 分鐘",
              hours: "常見參考時段約每日 10:00–22:00（以官方公布為準）",
              desc: "活化歷史街市建築，設有餐飲、零售及休憩空間。",
              source: "香港旅遊發展局"
            },
            {
              name: "太平山頂",
              category: "海濱與公園",
              exit: "J2出口",
              walk: "需轉乘接駁",
              hours: "待核實（山頂纜車、觀景台及商場時間以官方公布為準）",
              desc: "香港島高處觀景地標，可俯瞰維多利亞港與市區景致。",
              source: "香港旅遊發展局",
              transferRequired: true,
              transferHint: "於 J2 出口步行至花園道總站轉乘山頂纜車，或於交易廣場轉乘巴士"
            }
          ]
        },
        {
          id: "adm",
          name: "金鐘站",
          spots: [
            {
              name: "香港公園",
              category: "海濱與公園",
              exit: "C1出口",
              walk: "約 12 分鐘",
              hours: "公園一般全日開放（設施開放時間以官方公布為準）",
              desc: "市中心綠化公園，設有水池與步行徑。",
              source: "香港旅遊發展局"
            },
            {
              name: "添馬公園",
              category: "海濱與公園",
              exit: "A出口",
              walk: "約 3 分鐘",
              hours: "全日開放（公共空間）",
              desc: "大草坪與海濱長廊相連，視野開揚。",
              source: "香港旅遊發展局"
            }
          ]
        },
        {
          id: "wnc",
          name: "灣仔站",
          spots: [
            {
              name: "灣仔海濱長廊",
              category: "海濱與公園",
              exit: "A5出口",
              walk: "約 16 分鐘",
              hours: "全日開放（公共海濱；以官方公布為準）",
              desc: "海傍空間寬闊，可欣賞維港景色。",
              source: "香港旅遊發展局"
            },
            {
              name: "利東街",
              category: "商圈與地標",
              exit: "D出口",
              walk: "約 2 分鐘",
              hours: "待核實（行人街及商戶時間以官方公布為準）",
              desc: "步行街串連餐飲與購物店舖。",
              source: "香港旅遊發展局"
            }
          ]
        },
        {
          id: "cwb",
          name: "銅鑼灣站",
          spots: [
            {
              name: "維多利亞公園",
              category: "海濱與公園",
              exit: "E出口",
              walk: "約 8 分鐘",
              hours: "公園一般全日開放（設施時間以官方公布為準）",
              desc: "大型市區公園，設有多項運動及休憩設施。",
              source: "香港旅遊發展局"
            },
            {
              name: "時代廣場",
              category: "商圈與地標",
              exit: "A出口",
              walk: "約 1 分鐘",
              hours: "常見參考時段約每日 10:00–22:00（以商場公布為準）",
              desc: "核心購物與餐飲地段，交通便利。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tih",
          name: "天后站",
          spots: [
            {
              name: "香港中央圖書館",
              category: "文化與設施",
              exit: "B出口",
              walk: "約 8 分鐘",
              hours: "視乎圖書館開放時間（逢星期一休館）",
              desc: "全港規模最大之公共圖書館，鄰近維多利亞公園，設有多層閱覽室及展覽館。",
              source: "港鐵車站地標參考"
            }
          ]
        },
                {
          id: "foh",
          name: "炮台山站",
          spots: [
            {
              name: "北角城中心",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 1 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "鄰近炮台山站之綜合商場，匯集餐飲、零售及生活配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
                {
          id: "nop",
          name: "北角站",
          spots: [
            {
              name: "北角匯",
              category: "商圈與地標",
              exit: "A1出口",
              walk: "約 2 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "位於北角邨里1號之海濱商場，匯集餐飲、零售及生活配套，鄰近北角海濱花園。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "qwb",
          name: "鰂魚涌站",
          spots: [
            {
              name: "鰂魚涌公園",
              category: "海濱與公園",
              exit: "A出口",
              walk: "約 16 分鐘",
              hours: "全日開放（公共海濱公園）",
              desc: "沿維港東岸伸展之休憩空間。",
              source: "港鐵出口參考"
            }
          ]
        },
        {
          id: "tak",
          name: "太古站",
          spots: [
            {
              name: "太古城",
              category: "商圈與地標",
              exit: "E1出口",
              walk: "約 5 分鐘",
              hours: "常見參考時段約每日 10:00–22:00（以商場公布為準）",
              desc: "大型綜合商場與社區，餐飲及購物配套齊全。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
                {
          id: "swh",
          name: "西灣河站",
          spots: [
            {
              name: "西灣河海濱公園",
              category: "海濱與公園",
              exit: "A出口",
              walk: "約 10 分鐘",
              hours: "24小時",
              desc: "鄰近鯉景灣及蘇豪東一帶之海濱公園，可欣賞維港東面景色。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "skw",
          name: "筲箕灣站",
          spots: [
            {
              name: "愛秩序灣海濱花園",
              category: "海濱與公園",
              exit: "D1出口",
              walk: "約 5 分鐘",
              hours: "24小時",
              desc: "位於筲箕灣海旁之休憩長廊，可望向鯉魚門及維港東面景致。",
              source: "港鐵車站地標參考"
            }
          ]
        },       
        {
          id: "hfc",
          name: "杏花邨站",
          spots: [
            {
              name: "杏花新城東翼",
              category: "商圈與地標",
              exit: "A2出口",
              walk: "約 5 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "連接杏花邨站之大型購物商場，匯集餐飲、超市及生活配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "chw",
          name: "柴灣站",
          spots: [
            {
              name: "柴灣公園",
              category: "海濱與公園",
              exit: "D出口",
              walk: "約 1 分鐘",
              hours: "全日開放（公共公園；設施時間以官方公布為準）",
              desc: "區內主要大型公園，環境清幽。",
              source: "港鐵出口參考"
            }
          ]
        }
      ]
    },
    {
      id: "tsuenwan",
      name: "荃灣綫",
      stations: [
         {
          id: "tst",
          name: "尖沙咀站",
          spots: [
            {
              name: "香港藝術館",
              category: "文化與展覽",
              exit: "E出口",
              walk: "約 9 分鐘",
              hours: "視乎場館開放時間（逢星期四休館）",
              desc: "位於尖沙咀海旁之旗艦藝術博物館，收藏豐富中國書畫、陶瓷及當代藝術作品，鄰近星光大道。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "jor",
          name: "佐敦站",
          spots: [
            {
              name: "香港天文台",
              category: "文化與古蹟",
              exit: "D出口",
              walk: "約 8 分鐘",
              hours: "平時不對外開放（每年開放日除外）",
              desc: "位於九龍彌敦道134A號之法定古蹟及氣象總部，為香港重要歷史建築。",
              source: "港鐵車站地標參考"
            }
          ]
        },      
        {
          id: "ymt",
          name: "油麻地站",
          spots: [
            {
              name: "女人街",
              category: "商圈與地標",
              exit: "A2出口",
              walk: "約 5 分鐘",
              hours: "約 11:00–23:30（各攤檔時間不一）",
              desc: "著名露天市集（通菜街），匯集服飾、精品及地道小食，極具本地特色。",
              source: "港鐵車站地標參考"
            }
          ]
        },     
        {
          id: "mok",
          name: "旺角站",
          spots: [
            {
              name: "旺角中心",
              category: "商圈與地標",
              exit: "D2出口",
              walk: "直達",
              hours: "視乎商場及店舖開放時間",
              desc: "旺角核心人氣購物商場，匯集年輕潮流服飾、美妝精品及小食店。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "pre",
          name: "太子站",
          spots: [
            {
              name: "花墟道",
              category: "商圈與地標",
              exit: "B1出口",
              walk: "約 7 分鐘",
              hours: "待核實（花店時間以店舖公布為準）",
              desc: "匯聚大量鮮花及盆栽店舖。",
              source: "香港旅遊發展局"
            }
          ]
        },
        {
          id: "ssp",
          name: "深水埗站",
          spots: [
            {
              name: "鴨寮街",
              category: "商圈與地標",
              exit: "A2出口",
              walk: "約 0 分鐘",
              hours: "待核實（店舖及攤檔時間以商戶公布為準）",
              desc: "以電子零件、數碼配件及生活用品聞名。",
              source: "香港旅遊發展局"
            }
          ]
        },
        {
          id: "csw",
          name: "長沙灣站",
          spots: [
            {
              name: "李鄭屋漢墓博物館",
              category: "文化與古蹟",
              exit: "A3出口",
              walk: "約 7 分鐘",
              hours: "視乎場館開放時間（逢星期四休館）",
              desc: "位於深水埗東京街41號，展示東漢時期磚室墓遺跡及出土文物，為區內重要法定古蹟。",
              source: "港鐵車站地標參考"
            }
          ]
        },
         {
          id: "lck",
          name: "荔枝角站",
          spots: [
            {
              name: "九龍廣場",
              category: "商圈與地標",
              exit: "B1出口",
              walk: "約 3 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "位於荔枝角商貿區之綜合商場及寫字樓，匯集餐飲、零售及日常配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
                {
          id: "mef",
          name: "美孚站",
          spots: [
            {
              name: "荔枝角公園（荔灣道）",
              category: "海濱與公園",
              exit: "D出口",
              walk: "約 1 分鐘",
              hours: "廿四小時",
              desc: "鄰近美孚站之大型市區公園，園內設有嶺南之風及休憩設施。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "lak",
          name: "荔景站",
          spots: [
            {
              name: "永得利廣場",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 5 分鐘",
              hours: "視乎場內設施及店舖時間",
              desc: "荔景及葵涌一帶之商業及工廈地標，提供基本餐飲及商貿配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "kth",
          name: "葵芳站",
          spots: [
            {
              name: "新都會廣場及葵涌廣場一帶",
              category: "商圈與地標",
              exit: "E出口",
              walk: "約 3 分鐘",
              hours: "待核實（商場及店舖時間以官方公布為準）",
              desc: "葵青區主要購物與小食集中地。",
              source: "香港旅遊發展局"
            }
          ]
        },
      
        {
          id: "kwh",
          name: "葵興站",
          spots: [
            {
              name: "九龍貿易中心",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 2 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "葵涌區甲級商廈及商場，設有行人天橋連接車站，匯集多間餐廳及商店。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "twh",
          name: "大窩口站",
          spots: [
            {
              name: "三棟屋博物館",
              category: "文化與古蹟",
              exit: "B出口",
              walk: "約 10 分鐘",
              hours: "視乎場館開放時間（逢星期二休館）",
              desc: "擁有二百多年歷史之客家圍村法定古蹟，現為非物質文化遺產中心。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "tsw",
          name: "荃灣站",
          spots: [
            {
              name: "大鴻輝（荃灣）中心",
              category: "商圈與地標",
              exit: "B1出口",
              walk: "約 3 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "荃灣核心地段綜合商業大廈，雲集多間食肆、零售及娛樂商戶。",
              source: "港鐵車站地標參考"
            }
          ]
        }
      ]
    },
    {
      id: "kwuntong",
      name: "觀塘綫",
      stations: [
               {
          id: "wha",
          name: "黃埔站",
          spots: [
            {
              name: "黃埔廣場",
              category: "商圈與地標",
              exit: "C2出口",
              walk: "約 3 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "位於黃埔花園核心地段之大型商場，匯集餐飲、零售及戲院等生活配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "hom",
          name: "何文田站",
          spots: [
            {
              name: "何文田廣場",
              category: "商圈與地標",
              exit: "A3出口",
              walk: "約 13 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "區內主要社區購物商場，連接何文田邨，提供日常餐飲及超市配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "skm",
          name: "石硤尾站",
          spots: [
            {
              name: "大坑東遊樂場",
              category: "公園與休憩",
              exit: "B1出口",
              walk: "約 9 分鐘",
              hours: "視乎場地設施開放時間",
              desc: "位於界限街63號之大型休憩及體育場地，鄰近花墟公園。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "kot",
          name: "九龍塘站",
          spots: [
            {
              name: "又一城",
              category: "商圈與地標",
              exit: "C2出口",
              walk: "約 3 分鐘",
              hours: "常見參考時段約每日 10:33–21:30（以商場公布為準）",
              desc: "與車站直接相連之大型商場。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "lof",
          name: "樂富站",
          spots: [
            {
              name: "九龍寨城公園",
              category: "文化與古蹟",
              exit: "B出口",
              walk: "約 12 分鐘",
              hours: "每日 06:30–23:00",
              desc: "位於東正道之歷史主題公園，以清代江南園林風格建造，保留九龍寨城歷史遺跡。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "wts",
          name: "黃大仙站",
          spots: [
            {
              name: "嗇色園黃大仙祠",
              category: "文化與古蹟",
              exit: "B3出口",
              walk: "約 4 分鐘",
              hours: "常見參考時段約每日 07:30–16:30（以官方公布為準）",
              desc: "香火鼎盛之傳統廟宇，建築具中國傳統特色。",
              source: "香港旅遊發展局"
            }
          ]
        },
                {
          id: "dih",
          name: "鑽石山站",
          spots: [
            {
              name: "志蓮淨苑",
              category: "文化與古蹟",
              exit: "C2出口",
              walk: "約 6 分鐘",
              hours: "每日 09:00–16:30（以官方公布為準）",
              desc: "位於鑽石山志蓮道5號之唐代風格木構建築佛寺，環境清幽，毗鄰南蓮園池。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "chh",
          name: "彩虹站",
          spots: [
            {
              name: "牛池灣文娛中心",
              category: "文化與社區",
              exit: "B出口",
              walk: "約 1 分鐘",
              hours: "視乎場館及節目時間",
              desc: "鄰近彩虹站之社區演藝場館，毗鄰牛池灣市政大廈及街市。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "kob",
          name: "九龍灣站",
          spots: [
            {
              name: "德福廣場1期",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 3 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "連接九龍灣站之大型購物商場，匯集餐飲、零售及戲院等配套。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "ntk",
          name: "牛頭角站",
          spots: [
            {
              name: "九龍東如心酒店",
              category: "商圈與地標",
              exit: "B6出口",
              walk: "約 3 分鐘",
              hours: "視乎酒店及設施開放時間",
              desc: "位於觀塘商貿區內之酒店地標，鄰近巧明街及海濱一帶。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "kwt",
          name: "觀塘站",
          spots: [
            {
              name: "aPM",
              category: "商圈與地標",
              exit: "A2出口",
              walk: "約 1 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "位於觀塘道418號之旗艦大型商場，主打潮流購物、餐飲及夜間消閒。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "lat",
          name: "藍田站",
          spots: [
            {
              name: "晒草灣遊樂場",
              category: "公園與休憩",
              exit: "D1出口",
              walk: "約 10 分鐘",
              hours: "視乎場地設施開放時間",
              desc: "位於茜發道之大型戶外休憩及運動場地，環境開揚。",
              source: "港鐵車站地標參考"
            }
          ]
        },
        {
          id: "yat",
          name: "油塘站",
          spots: [
            {
              name: "大本型",
              category: "商圈與地標",
              exit: "A1出口",
              walk: "約 4 分鐘",
              hours: "視乎商場及店舖開放時間",
              desc: "連接油塘站之大型購物商場，匯集多元餐飲、零售及家庭娛樂設施。",
              source: "港鐵車站地標參考"
            }
          ]
        },
                {
          id: "tik",
          name: "調景嶺站",
          spots: [
            {
              name: "調景嶺公共圖書館",
              category: "文化與社區",
              exit: "A2出口",
              walk: "約 6 分鐘",
              hours: "視乎圖書館開放時間（以官方公布為準）",
              desc: "位於翠嶺路4號之社區圖書館及文化設施，鄰近知專設計學院及將軍澳海濱。",
              source: "港鐵車站地標參考"
            }
          ]
        }
      ]
    },
    {
      id: "tko",
      name: "將軍澳綫",
      stations: [
        {
          id: "pop",
          name: "寶琳站",
          spots: [
            {
              name: "新都城中心周邊",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 3 分鐘",
              hours: "待核實（以商場公布為準）",
              desc: "鄰近車站之購物與餐飲集中地。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "hah",
          name: "坑口站",
          spots: [
            {
              name: "香港單車館公園",
              category: "海濱與公園",
              exit: "A2出口",
              walk: "約 9 分鐘",
              hours: "公園一般全日開放（設施時間以官方公布為準）",
              desc: "設有草坪、人工湖及單車館設施之大型公園，適合散步及休憩。",
              source: "港鐵車站周邊參考"
            }
           ]
          },
          {
          id: "lohas",
          name: "康城站",
          spots: [
            {
              name: "The LOHAS 康城",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 6 分鐘",
              hours: "24小時（以商場公布為準）",
              desc: "連接車站之大型商場，匯聚餐飲、零售及日常購物配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tko",
          name: "將軍澳站",
          spots: [
            {
              name: "入境事務處總部",
              category: "交通與地標",
              exit: "B1出口",
              walk: "約 4 分鐘",
              hours: "視乎政府部門辦公時間",
              desc: "位於將軍澳市中心之大型政府大樓地標，鄰近唐賢街及PopCorn一帶。",
              source: "港鐵車站地標參考"
            }
          ]
        }
      ]
    },
    {
      id: "tcl",
      name: "東涌綫",
      stations: [
                {
          id: "hkg",
          name: "香港站",
          spots: [
            {
              name: "中環街市",
              category: "商圈與地標",
              exit: "E出口",
              walk: "約 6 分鐘",
              hours: "10:00-22:00（以官方公布為準）",
              desc: "活化後之歷史建築與市集空間，結合餐飲、文創及日常逛街選擇。",
              source: "港鐵車站周邊參考"
             }
          ]
        },
        {
          id: "kow",
          name: "九龍站",
          spots: [
            {
              name: "M+ 博物館",
              category: "文化與藝術",
              exit: "C1出口",
              walk: "約 10 分鐘",
              hours: "10:00 - 18:00（逢星期一休館；星期五延長至 22:00）",
              desc: "西九文化區內之當代視覺文化博物館，展出藝術、設計及建築等作品。",
              source: "西九文化區官方網站"
            }
          ]
        },
        {
          id: "oly",
          name: "奧運站",
          spots: [
            {
              name: "奧海城2期",
              category: "商圈與地標",
              exit: "D3出口",
              walk: "約 4 分鐘",
              hours: "10:00 - 22:00",
              desc: "連接奧運站之大型商場，設有多間餐廳、戲院及日常購物設施。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "nac",
          name: "南昌站",
          spots: [
            {
              name: "V Walk",
              category: "商圈與地標",
              exit: "A2出口",
              walk: "約 2 分鐘",
              hours: "10:00 - 22:00",
              desc: "位於南昌站上蓋之購物商場，匯聚餐飲、零售及戲院等配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tsy",
          name: "青衣站",
          spots: [
            {
              name: "青衣城1期",
              category: "商圈與地標",
              exit: "A2 / F / G出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通青衣站上蓋之大型商場，匯聚餐飲、購物及戲院等配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tuc",
          name: "東涌站",
          spots: [
            {
              name: "東薈城名店倉",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 3 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通東涌站之大型特賣場商場，匯聚各類品牌折扣店及餐飲選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        }
      ]
    },
    {
      id: "ael",
      name: "機場快綫",
      stations: [
                {
          id: "air",
          name: "機場站",
          spots: [
            {
              name: "香港國際機場",
              category: "商圈與地標",
              exit: "離港／抵港層出口",
              walk: "約 2 分鐘",
              hours: "廿四小時",
              desc: "直通車站之主要國際機場，設有多間餐廳、免稅店及航空設施。",
              source: "香港國際機場"
            }
          ]
        },
       {
          id: "awe",
          name: "博覽館站",
          spots: [
            {
              name: "亞洲國際博覽館",
              category: "商圈與地標",
              exit: "A出口",
              walk: "約 2 分鐘",
              hours: "視乎展覽及活動時間",
              desc: "連接車站之大型展覽及演藝場地，定期舉辦演唱會、展覽及會議。",
              source: "港鐵車站周邊參考"
            }
          ]
        }
      ]
    },
    {
      id: "drl",
      name: "迪士尼綫",
      stations: [
                {
          id: "dis",
          name: "迪士尼站",
          spots: [
            {
              name: "香港迪士尼樂園",
              category: "商圈與地標",
              exit: "A出口",
              walk: "約 5 分鐘",
              hours: "10:00 - 20:30（視乎官方每日公布為準)",
              desc: "沿迎樂路步行可達之主題樂園，設有多個主題園區、遊樂設施及表演。",
              source: "香港迪士尼樂園官方網站"
            }
          ]
        }
      ]
    },
    {
      id: "sil",
      name: "南港島綫",
      stations: [
                {
          id: "ocp",
          name: "海洋公園站",
          spots: [
            {
              name: "香港海洋公園",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 5 分鐘",
              hours: "10:00 - 19:00（視乎官方每日公布為準）",
              desc: "經天橋直達正門之大型主題樂園，設有動物展館、水族館及機動遊戲。",
              source: "香港海洋公園官方網站"
            }
          ]
        },
        {
          id: "wch",
          name: "黃竹坑站",
          spots: [
            {
              name: "THE SOUTHSIDE",
              category: "商圈與地標",
              exit: "C出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通黃竹坑站上蓋之大型購物商場，匯聚餐飲、超市、戲院及零售品牌。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "let",
          name: "利東站",
          spots: [
            {
              name: "鴨脷洲海濱長廊",
              category: "海濱與公園",
              exit: "A1出口",
              walk: "約 3 分鐘",
              hours: "廿四小時",
              desc: "沿避風塘而建之海濱長廊，可遠眺香港仔一帶漁港風貌及散步休憩。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "soh",
          name: "海怡半島站",
          spots: [
            {
              name: "海怡東商場",
              category: "商圈與地標",
              exit: "A出口",
              walk: "約 2 分鐘",
              hours: "10:00 - 22:00",
              desc: "鄰近車站之社區商場，提供餐飲、超級市場及日常購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        }
      ]
    },
    {
      id: "eal",
      name: "東鐵綫",
      stations: [
                {
          id: "exc",
          name: "會展站",
          spots: [
            {
              name: "香港會議展覽中心",
              category: "商圈與地標",
              exit: "B3出口",
              walk: "約 12 分鐘",
              hours: "視乎展覽及活動時間",
              desc: "灣仔海旁之大型會議及展覽場地，定期舉辦各類展覽、會議及活動。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "huh",
          name: "紅磡站",
          spots: [
            {
              name: "香港體育館",
              category: "商圈與地標",
              exit: "D2出口",
              walk: "約 0 分鐘",
              hours: "視乎演出及活動時間",
              desc: "俗稱紅館，鄰近紅磡站之主要室內多用途體育及大型演唱會場館。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "mkk",
          name: "旺角東站",
          spots: [
            {
              name: "新世紀廣場",
              category: "商圈與地標",
              exit: "D出口",
              walk: "1 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通旺角東站上蓋之大型商場，匯聚餐飲、購物及戲院等配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tai",
          name: "大圍站",
          spots: [
            {
              name: "圍方",
              category: "商圈與地標",
              exit: "B出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通大圍站上蓋之大型商場，設有多間餐廳、戲院及日常購物設施。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
                {
          id: "sht",
          name: "沙田站",
          spots: [
            {
              name: "新城市廣場",
              category: "商圈與地標",
              exit: "A3出口",
              walk: "10 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通沙田站上蓋之大型購物商場，匯聚餐飲、時裝零售、戲院及空中花園。",
              source: "港鐵車站周邊參考"
            }
          ]
        },        {
          id: "fot",
          name: "火炭站",
          spots: [
            {
              name: "駿景廣場",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 9 分鐘",
              hours: "10:00 - 22:00",
              desc: "鄰近火炭站之社區商場，提供餐飲、超級市場及日常購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "rac",
          name: "馬場站",
          spots: [
            {
              name: "沙田馬場",
              category: "商圈與地標",
              exit: "A / B / C出口",
              walk: "0 分鐘",
              hours: "只於沙田賽馬日開放",
              desc: "直通車站之大型賽馬場，設有看台、餐飲及公眾觀賽區，留意馬場站僅於賽馬日及特定活動日開放。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "uni",
          name: "大學站",
          spots: [
            {
              name: "香港中文大學",
              category: "文化與古蹟",
              exit: "A / C出口",
              walk: "約 11 分鐘",
              hours: "視乎校園開放安排",
              desc: "毗鄰大學站之高等學府，校園內設有文物館、未圓湖及多個觀景點。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tap",
          name: "大埔墟站",
          spots: [
            {
              name: "香港鐵路博物館",
              category: "文化與古蹟",
              exit: "A2出口",
              walk: "約 11 分鐘",
              hours: "10:00 - 18:00（逢星期二休館）",
              desc: "由舊大埔墟火車站改建而成之戶外博物館，展出歷史火車車卡及鐵路文物。",
              source: "香港鐵路博物館"
            }
          ]
        },
        {
          id: "two",
          name: "太和站",
          spots: [
            {
              name: "太和廣場",
              category: "商圈與地標",
              exit: "B出口",
              walk: "7 分鐘",
              hours: "09:00 - 22:00",
              desc: "直通太和站之社區商場，設有多間餐廳、超級市場及日常購物設施。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "fan",
          name: "粉嶺站",
          spots: [
            {
              name: "粉嶺名都商場",
              category: "商圈與地標",
              exit: "A1出口",
              walk: "約 4 分鐘",
              hours: "10:00 - 22:00",
              desc: "鄰近粉嶺站之商場，提供各類餐飲、戲院及日常購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "shs",
          name: "上水站",
          spots: [
            {
              name: "上水廣場",
              category: "商圈與地標",
              exit: "A4出口",
              walk: "約 4 分鐘",
              hours: "10:00 - 22:00",
              desc: "經天橋連接上水站之大型商場，匯聚美妝、零售及餐飲品牌。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "low",
          name: "羅湖站",
          spots: [
            {
              name: "羅湖管制站",
              category: "商圈與地標",
              exit: "離境大堂",
              walk: "約 1 分鐘",
              hours: "06:30 - 00:00",
              desc: "連接香港與深圳羅湖之主要陸路邊境管制站，方便跨境往返。",
              source: "入境事務處"
            }
          ]
        },
        {
          id: "lmc",
          name: "落馬洲站",
          spots: [
            {
              name: "落馬洲支線管制站",
              category: "商圈與地標",
              exit: "離境大堂",
              walk: "約 2 分鐘",
              hours: "06:30 - 22:30",
              desc: "連接香港與深圳福田口岸之鐵路邊境管制站，可直接轉乘深圳地鐵。",
              source: "入境事務處"
            }
          ]
        }
      ]
    },
    {
      id: "tml",
      name: "屯馬綫",
      stations: [
         {
          id: "tum",
          name: "屯門站",
          spots: [
            {
              name: "V city",
              category: "商圈與地標",
              exit: "E出口",
              walk: "約 4 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通屯門站之大型商場，匯聚各類餐飲、美妝、時尚零售及生活百貨。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "sih",
          name: "兆康站",
          spots: [
            {
              name: "兆康商場",
              category: "商圈與地標",
              exit: "C2出口",
              walk: "約 1 分鐘",
              hours: "09:00 - 22:00",
              desc: "鄰近兆康站及輕鐵站之社區商場，提供餐飲、超市及日常購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tis",
          name: "天水圍站",
          spots: [
            {
              name: "天盛商場",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 8 分鐘",
              hours: "09:00 - 22:00",
              desc: "鄰近車站之大型民生商場及街市，設有多間餐廳及日常配套設施。",
              source: "港鐵車站周邊參考"
            }
          ]
        },        
        {
          id: "lop",
          name: "朗屏站",
          spots: [
            {
              name: "朗壹廣場",
              category: "商圈與地標",
              exit: "F出口",
              walk: "約 10 分鐘",
              hours: "10:00 - 22:00",
              desc: "鄰近朗屏站之商場，設有多間餐廳、咖啡店及日常購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "yul",
          name: "元朗站",
          spots: [
            {
              name: "新時代廣場",
              category: "商圈與地標",
              exit: "K出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通元朗站上蓋之大型商場，匯聚餐飲、戲院及大量零售品牌。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tww",
          name: "荃灣西站",
          spots: [
            {
              name: "海之戀商場",
              category: "商圈與地標",
              exit: "C2出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通荃灣西站上蓋之海濱商場，匯聚大型日系百貨、餐飲及生活品牌。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
         {
          id: "aus",
          name: "柯士甸站",
          spots: [
            {
              name: "戲曲中心",
              category: "文化與古蹟",
              exit: "E出口",
              walk: "約 7 分鐘",
              hours: "10:00 - 22:30",
              desc: "西九文化區內以現代設計演繹傳統戲曲建築之表演藝術場地，設有大劇院、茶館劇場及展覽空間。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "ets",
          name: "尖東站",
          spots: [
            {
              name: "星光大道",
              category: "海濱與公園",
              exit: "J出口",
              walk: "約 4 分鐘",
              hours: "廿四小時",
              desc: "沿維多利亞港海旁而建之海濱長廊，設有電影工作者手印及銅像，可遠眺港島天際線。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tkw",
          name: "土瓜灣站",
          spots: [
            {
              name: "牛棚藝術村",
              category: "文化與古蹟",
              exit: "A出口",
              walk: "約 10 分鐘",
              hours: "10:00 - 22:00",
              desc: "由前馬頭角牲畜檢疫站活化而成之紅磚藝術空間，設有多個藝術團體工作室及展覽場地。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "suw",
          name: "宋皇臺站",
          spots: [
            {
              name: "宋皇臺花園",
              category: "文化與古蹟",
              exit: "D出口",
              walk: "約 4 分鐘",
              hours: "廿四小時",
              desc: "鄰近車站之歷史公園，內有紀念南宋末代皇帝駐蹕九龍之「宋王臺」石碑。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "kat",
          name: "啟德站",
          spots: [
            {
              name: "AIRSIDE",
              category: "商圈與地標",
              exit: "C出口",
              walk: "5 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通啟德站之大型商場及商廈綜合體，匯聚餐飲、戲院、藝術展覽及消閒娛樂。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "hik",
          name: "顯徑站",
          spots: [
            {
              name: "顯徑商場",
              category: "商圈與地標",
              exit: "A出口",
              walk: "約 2 分鐘",
              hours: "09:00 - 22:00",
              desc: "鄰近顯徑站之社區商場及街市，提供日常餐飲及民生購物選擇。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
                {
          id: "ckt",
          name: "車公廟站",
          spots: [
            {
              name: "車公廟",
              category: "文化與古蹟",
              exit: "B出口",
              walk: "約 8 分鐘",
              hours: "07:00 - 18:00",
              desc: "大圍著名之傳統廟宇，每逢農曆新年及車公誕均有大量善信前往參拜及轉風車。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "stw",
          name: "沙田圍站",
          spots: [
            {
              name: "沙角邨",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 3 分鐘",
              hours: "24小時",
              desc: "鄰近沙田圍站之公共屋邨，設有日常餐飲及民生購物配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "cio",
          name: "第一城站",
          spots: [
            {
              name: "置富第一城",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 8 分鐘",
              hours: "10:00 - 22:00",
              desc: "沙田第一城大型社區商場，設有各類餐廳、超級市場及生活百貨。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "shm",
          name: "石門站",
          spots: [
            {
              name: "京瑞廣場2期",
              category: "商圈與地標",
              exit: "C出口",
              walk: "約 1 分鐘",
              hours: "10:00 - 22:00",
              desc: "石門區主要商場及餐飲集中地，鄰近車站，設有多間特色食肆及生活店舖。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "tsh",
          name: "大水坑站",
          spots: [
            {
              name: "大水坑單車公園",
              category: "海濱與公園",
              exit: "A出口",
              walk: "約 7 分鐘",
              hours: "廿四小時",
              desc: "鄰近馬鞍山海濱及單車徑之休憩公園，適合踩單車及散步。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "heo",
          name: "恆安站",
          spots: [
            {
              name: "恆安商場",
              category: "商圈與地標",
              exit: "B出口",
              walk: "約 6 分鐘",
              hours: "09:00 - 22:00",
              desc: "恆安邨社區商場及街市，設有多間餐廳及日常購物設施。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "mos",
          name: "馬鞍山站",
          spots: [
            {
              name: "新港城中心",
              category: "商圈與地標",
              exit: "B出口",
              walk: "0 分鐘",
              hours: "10:00 - 22:00",
              desc: "直通馬鞍山站之區內旗艦商場，匯聚餐飲、戲院及大量零售品牌。",
              source: "港鐵車站周邊參考"
            }
          ]
        },
        {
          id: "wks",
          name: "烏溪沙站",
          spots: [
            {
              name: "迎海薈",
              category: "商圈與地標",
              exit: "A1出口",
              walk: "約 2 分鐘",
              hours: "08:00 - 22:00",
              desc: "鄰近烏溪沙站之社區商場，設有餐廳、超市及咖啡店等配套。",
              source: "港鐵車站周邊參考"
            }
          ]
        }
      ]
    }
  ]
};
