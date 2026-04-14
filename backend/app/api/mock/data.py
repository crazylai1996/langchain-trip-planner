from ...models.schemas import TripPlan

tripPlan: TripPlan = {
  "city": "广州",
  "start_date": "2026-04-08",
  "end_date": "2026-04-10",
  "days": [
    {
      "date": "2026-04-08",
      "day_index": 0,
      "description": "第一天：探索广州历史文化核心区域。上午参观南越王博物院了解岭南历史，下午游览越秀公园和中山纪念堂，感受广州的城市风貌。",
      "transportation": "地铁2号线为主，配合步行",
      "accommodation": "西洲宾馆",
      "hotel": {
        "name": "西洲宾馆",
        "address": "增槎路松洲西洲北路28号",
        "location": {
          "latitude": 23.1291,
          "longitude": 113.2644
        },
        "price_range": "150-250元/晚",
        "rating": "4.0",
        "distance": "距市中心约8公里",
        "type": "经济型宾馆",
        "estimated_cost": 200
      },
      "attractions": [
        {
          "name": "南越王博物院(王墓展区)",
          "address": "解放北路867号",
          "location": {
            "latitude": 23.1375,
            "longitude": 113.2644
          },
          "visit_duration": 120,
          "description": "西汉南越王墓原址博物馆，展示南越国历史文化，可参观墓室原址和珍贵文物",
          "category": "历史文化",
          "rating": 4.6,
          "image_url": "https://example.com/nanyuewang.jpg",
          "ticket_price": 12
        },
        {
          "name": "越秀公园",
          "address": "解放北路988号",
          "location": {
            "latitude": 23.1403,
            "longitude": 113.2669
          },
          "visit_duration": 90,
          "description": "广州最大的综合性公园，有五羊石像、镇海楼等景点，是广州的标志性公园",
          "category": "公园休闲",
          "rating": 4.5,
          "image_url": "https://example.com/yuexiu.jpg",
          "ticket_price": 0
        },
        {
          "name": "中山纪念堂",
          "address": "东风中路299号",
          "location": {
            "latitude": 23.1347,
            "longitude": 113.2708
          },
          "visit_duration": 60,
          "description": "为纪念孙中山先生而建的大型纪念性建筑，八角形宫殿式建筑气势宏伟",
          "category": "历史文化",
          "rating": 4.4,
          "image_url": "https://example.com/zhongshan.jpg",
          "ticket_price": 10
        }
      ],
      "meals": [
        {
          "type": "breakfast",
          "name": "银记肠粉(解放北路店)",
          "address": "解放北路861号",
          "location": {
            "latitude": 23.1372,
            "longitude": 113.2641
          },
          "description": "广州老字号肠粉店，推荐牛肉肠粉和及第粥",
          "estimated_cost": 25
        },
        {
          "type": "lunch",
          "name": "陶陶居(越秀店)",
          "address": "解放中路410号",
          "location": {
            "latitude": 23.1289,
            "longitude": 113.2625
          },
          "description": "百年老字号粤菜餐厅，推荐虾饺、烧鹅",
          "estimated_cost": 80
        },
        {
          "type": "dinner",
          "name": "炳胜品味(越秀店)",
          "address": "东风中路389号",
          "location": {
            "latitude": 23.1352,
            "longitude": 113.2715
          },
          "description": "知名粤菜连锁，推荐脆皮叉烧、菠萝包",
          "estimated_cost": 100
        }
      ]
    },
    {
      "date": "2026-04-09",
      "day_index": 1,
      "description": "第二天：感受西关风情和岭南建筑艺术。上午参观陈家祠堂欣赏精美木雕，下午漫步永庆坊体验老广州生活，傍晚游览沙面岛欣赏欧式建筑。",
      "transportation": "地铁1号线、8号线，配合步行",
      "accommodation": "西洲宾馆",
      "hotel": {
        "name": "西洲宾馆",
        "address": "增槎路松洲西洲北路28号",
        "location": {
          "latitude": 23.1291,
          "longitude": 113.2644
        },
        "price_range": "150-250元/晚",
        "rating": "4.0",
        "distance": "距市中心约8公里",
        "type": "经济型宾馆",
        "estimated_cost": 200
      },
      "attractions": [
        {
          "name": "陈家祠堂",
          "address": "中山七路恩龙里34号",
          "location": {
            "latitude": 23.1267,
            "longitude": 113.2425
          },
          "visit_duration": 90,
          "description": "广东现存规模最大、保存最完整的祠堂建筑群，以精美的木雕、砖雕、石雕闻名",
          "category": "历史文化",
          "rating": 4.7,
          "image_url": "https://example.com/chenjia.jpg",
          "ticket_price": 10
        },
        {
          "name": "永庆坊",
          "address": "恩宁路99号",
          "location": {
            "latitude": 23.1186,
            "longitude": 113.2394
          },
          "visit_duration": 120,
          "description": "广州最具代表性的历史文化街区，融合传统岭南建筑与现代文创，可体验非遗文化",
          "category": "商业街区",
          "rating": 4.5,
          "image_url": "https://example.com/yongqing.jpg",
          "ticket_price": 0
        },
        {
          "name": "沙面岛",
          "address": "沙面南街52号",
          "location": {
            "latitude": 23.1078,
            "longitude": 113.2458
          },
          "visit_duration": 90,
          "description": "曾是英法租界，保留大量欧式建筑，是拍照和散步的理想地点",
          "category": "特色体验",
          "rating": 4.4,
          "image_url": "https://example.com/shamian.jpg",
          "ticket_price": 0
        }
      ],
      "meals": [
        {
          "type": "breakfast",
          "name": "伍湛记(龙津店)",
          "address": "龙津中路391号",
          "location": {
            "latitude": 23.1225,
            "longitude": 113.2458
          },
          "description": "老字号粥品店，推荐及第粥、艇仔粥",
          "estimated_cost": 30
        },
        {
          "type": "lunch",
          "name": "泮溪酒家",
          "address": "龙津西路103号",
          "location": {
            "latitude": 23.1242,
            "longitude": 113.2398
          },
          "description": "广州三大园林酒家之一，推荐虾饺、马蹄糕",
          "estimated_cost": 90
        },
        {
          "type": "dinner",
          "name": "惠食佳(滨江店)",
          "address": "滨江西路168号",
          "location": {
            "latitude": 23.1095,
            "longitude": 113.2512
          },
          "description": "米其林推荐粤菜餐厅，推荐啫啫煲系列",
          "estimated_cost": 120
        }
      ]
    },
    {
      "date": "2026-04-10",
      "day_index": 2,
      "description": "第三天：体验广州现代都市魅力。上午游览北京路步行街购物品尝美食，下午参观大佛寺感受佛教文化，晚上乘坐珠江夜游欣赏广州夜景。",
      "transportation": "地铁1号线、2号线，配合步行和游船",
      "accommodation": "西洲宾馆",
      "hotel": {
        "name": "西洲宾馆",
        "address": "增槎路松洲西洲北路28号",
        "location": {
          "latitude": 23.1291,
          "longitude": 113.2644
        },
        "price_range": "150-250元/晚",
        "rating": "4.0",
        "distance": "距市中心约8公里",
        "type": "经济型宾馆",
        "estimated_cost": 200
      },
      "attractions": [
        {
          "name": "北京路步行街",
          "address": "越秀区北京路",
          "location": {
            "latitude": 23.1238,
            "longitude": 113.2689
          },
          "visit_duration": 120,
          "description": "广州最繁华的商业步行街，有千年古道遗址，集购物、美食、文化于一体",
          "category": "商业街区",
          "rating": 4.3,
          "image_url": "https://example.com/beijinglu.jpg",
          "ticket_price": 0
        },
        {
          "name": "大佛寺",
          "address": "惠新中街21号",
          "location": {
            "latitude": 23.1225,
            "longitude": 113.2672
          },
          "visit_duration": 60,
          "description": "始建于南汉时期的古寺，位于北京路商圈内，环境清幽",
          "category": "宗教寺庙",
          "rating": 4.2,
          "image_url": "https://example.com/dafosi.jpg",
          "ticket_price": 0
        },
        {
          "name": "珠江夜游(天字码头)",
          "address": "沿江中路200号",
          "location": {
            "latitude": 23.1142,
            "longitude": 113.2708
          },
          "visit_duration": 90,
          "description": "乘坐游船夜游珠江，欣赏广州塔、海心沙等夜景，是体验广州夜景的最佳方式",
          "category": "特色体验",
          "rating": 4.5,
          "image_url": "https://example.com/zhujiang.jpg",
          "ticket_price": 98
        }
      ],
      "meals": [
        {
          "type": "breakfast",
          "name": "点都德(北京路店)",
          "address": "北京路182号",
          "location": {
            "latitude": 23.1245,
            "longitude": 113.2695
          },
          "description": "知名早茶连锁，推荐红米肠、虾饺皇",
          "estimated_cost": 60
        },
        {
          "type": "lunch",
          "name": "大头虾越式风味餐厅",
          "address": "北京路238号",
          "location": {
            "latitude": 23.1228,
            "longitude": 113.2682
          },
          "description": "特色越南菜，推荐越南春卷、菠萝饭",
          "estimated_cost": 70
        },
        {
          "type": "dinner",
          "name": "广州酒家(天字码头店)",
          "address": "沿江中路208号",
          "location": {
            "latitude": 23.1145,
            "longitude": 113.2715
          },
          "description": "老字号粤菜，推荐文昌鸡、虾饺",
          "estimated_cost": 110
        }
      ]
    }
  ],
  "weather_info": [
    {
      "date": "2026-04-08",
      "day_weather": "阵雨",
      "night_weather": "多云",
      "day_temp": 27,
      "night_temp": 23,
      "wind_direction": "东南风",
      "wind_power": "1-3级"
    },
    {
      "date": "2026-04-09",
      "day_weather": "多云",
      "night_weather": "多云",
      "day_temp": 30,
      "night_temp": 23,
      "wind_direction": "南风",
      "wind_power": "1-3级"
    },
    {
      "date": "2026-04-10",
      "day_weather": "多云",
      "night_weather": "多云",
      "day_temp": 31,
      "night_temp": 23,
      "wind_direction": "北风",
      "wind_power": "1-3级"
    }
  ],
  "overall_suggestions": "**广州3天旅行实用建议：**\n\n1. **天气提示**：4月8日有阵雨，请随身携带雨具；后续两天多云，气温较高(27-31℃)，建议穿着轻便透气的衣物，注意防晒补水。\n\n2. **交通建议**：广州地铁网络发达，建议购买羊城通或使用手机扫码乘车。景点之间主要依靠地铁1号线、2号线、8号线，配合步行即可。\n\n3. **景点安排**：每天安排2-3个景点，考虑了地理位置的临近性，减少路途时间。第一天集中在越秀区，第二天在荔湾区，第三天在越秀区北京路商圈。\n\n4. **美食推荐**：广州是美食之都，建议尝试早茶(点都德、陶陶居)、粤菜(炳胜、广州酒家)、特色小吃(银记肠粉)等。\n\n5. **住宿建议**：选择西洲宾馆，经济实惠且交通相对便利。3天入住同一家酒店可避免搬运行李的麻烦。\n\n6. **珠江夜游**：建议提前在网上预订船票，选择19:00-20:00的班次，可以欣赏到最美的珠江夜景。\n\n7. **购物提示**：北京路步行街适合购买纪念品和特产，永庆坊有特色文创产品。\n\n8. **预算控制**：本行程以经济型消费为主，景点门票费用较低，餐饮选择中等价位餐厅。",
  "budget": {
    "total_attractions": 130,
    "total_hotels": 600,
    "total_meals": 685,
    "total_transportation": 100,
    "total": 1515
  }
}