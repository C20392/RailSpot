// taipei-data.js - 台北都會區捷運沿線地標資料（含台北捷運、新北捷運、桃園機場捷運）
const TAIPEI_DATA = {
  city: "台北",
  lines: [
    {
      id: "bl",
      name: "板南線（藍線）",
      operator: "台北捷運",
      stations: [
        {
          id: "bl01",
          name: "頂埔站",
          spots: [
            {
              name: "頂埔科技園區",
              category: "商圈與地標",
              exit: "3號出口",
              walk: "約 1 分鐘",
              hours: "廿四小時",
              desc: "板南線南端終點站旁之科技產業園區，匯聚多間電子與製造企業總部，出口即達主要出入口。",
              source: "台北捷運車站周邊參考"
            }
          ]
        },
       {
        id: "bl02",
          name: "永寧站",
          spots: [
            {
              name: "承天禪寺",
              category: "文化與景點",
              exit: "2號出口",
              walk: "轉乘接駁公車（約 9 分鐘)",
              hours: "8:00-16:00",
              desc: "土城知名佛教聖地與賞桐步道起點，出站後可轉乘接駁公車或計程車前往。",
              source: "台北捷運車站周邊參考"
            }
          ]
        },
        {
        id: "bl03",
          name: "土城站",
          spots: [
            {
              name: "斬龍山遺址文化公園",
              category: "文化與古蹟",
              exit: "1號出口",
              walk: "約 14 分鐘",
              hours: "8:00-16:00",
              desc: "土城史前圓山文化遺址公園，結合考古導覽與親子遊樂設施。",
              source: "新北市文化局"
            }
          ]
        },
        {
          id: "bl04",
          name: "海山站",
          spots: [
            {
              name: "土城國民運動中心",
              category: "公園與休憩",
              exit: "3號出口",
              walk: "約 19 分鐘",
              hours: "每日 06:00–22:00（以場館公告為準）",
              desc: "鄰近海山站之社區運動場館，提供泳池、健身及球類設施。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
        {
          id: "bl05",
          name: "亞東醫院站",
          spots: [
            {
              name: "亞東紀念醫院",
              category: "交通與地標",
              exit: "2號出口",
              walk: "約 5 分鐘",
              hours: "視乎門診及院區時段",
              desc: "板橋與土城交界之大型醫療中心，亦為該站主要辨識地標。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
        {
          id: "bl06",
          name: "府中站",
          spots: [
            {
              name: "林本源園邸（林家花園）",
              category: "文化與古蹟",
              exit: "3號出口",
              walk: "約 14 分鐘",
              hours: "每日 09:00–17:00（逢每月首個星期一休園）",
              desc: "板橋最具代表性之清代庭園古蹟，保留完整傳統建築與造景。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
        {
          id: "banqiao",
          name: "板橋站",
          spots: [
            {
              name: "住宅 (新北市政府市民廣場)",
              category: "商圈與地標",
              exit: "2號出口",
              walk: "約 6 分鐘",
              hours: "24小時",
              desc: "板橋新板特區核心地標，毗鄰新北市政府，亦為大型節慶活動場地。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
        {
          id: "xinpu",
          name: "新埔站",
          spots: [
            {
              name: "致理科技大學",
              category: "文化與社區",
              exit: "2號出口",
              walk: "約 11 分鐘",
              hours: "視乎校園開放規定",
              desc: "位於板橋文化路一段之知名大專院校，鄰近新埔站核心生活圈。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
         {
          id: "jiangzicui",
          name: "江子翠站",
          spots: [
            {
              name: "新北市藝文中心",
              category: "文化與社區",
              exit: "3號出口",
              walk: "約 8 分鐘",
              hours: "每日 09:00–17:00（逢每月首個星期一休館）",
              desc: "板橋區重要藝文展演及閱讀空間，設有演藝廳與圖書分館。",
              source: "台北捷運車站地標參考"
            }
          ]
        },
        {
          id: "longshan-temple",
          name: "龍山寺站",
          spots: [
            {
              name: "艋舺龍山寺",
              category: "文化與古蹟",
              exit: "1號出口",
              walk: "約 7 分鐘",
              hours: "每日 06:00–22:00（以官方公告為準）",
              desc: "萬華區著名國定古蹟廟宇，保留傳統建築工藝與歷史信仰文化。",
              source: "台北捷運車站地標參考"
            },
            {
              name: "廣州街觀光夜市",
              category: "商圈與地標",
              exit: "1號出口",
              walk: "約 10 分鐘",
              hours: "每日傍晚至深夜（以攤商營業為準）",
              desc: "緊鄰龍山寺之傳統夜市，匯集多款台灣小吃、滷味與甜品。",
              source: "台北捷運車站地標參考"
            }
          ]
        }
      ]
    }
  ]
};
