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
        }
      ]
    }
  ]
};
