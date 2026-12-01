/**
 * F-14 Jester / Iceman 环形菜单数据（交互式手册组件的数据源）。
 *
 * 结构说明与维护方式见仓库根目录的 JESTER_MENU.md。修改后请运行：
 *   node tools/validate-jester-menu.mjs
 *
 * 本文件可由旧版 Vue 原型的数据重新生成：
 *   node tools/convert-jester-menu-data.mjs [menu_data.js] [输出文件]
 */
window.JesterMenuData = {
  "schema": 2,
  "categories": [
    {
      "name": "radar",
      "icon": {
        "x": 6,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#d4c618"
    },
    {
      "name": "radio",
      "icon": {
        "x": 326,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#00acc3"
    },
    {
      "name": "weapons",
      "icon": {
        "x": 262,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#fd9201"
    },
    {
      "name": "defensive",
      "icon": {
        "x": 198,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#49c601"
    },
    {
      "name": "utility",
      "icon": {
        "x": 70,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#3e8df0"
    },
    {
      "name": "",
      "icon": {
        "x": 70,
        "y": 7,
        "w": 50,
        "h": 50
      },
      "color": "#d8d8d8"
    }
  ],
  "labels": {
    "cn": {
      "mainMenu": "主菜单",
      "press": "按下",
      "back": "返回",
      "home": "主菜单",
      "language": "语言",
      "ai": "AI 机组成员",
      "jester": "Jester",
      "iceman": "Iceman",
      "pathRoot": "主菜单",
      "hint": "点击扇区选择 · 右键或退格键返回 · 数字键 1–8 快速选择",
      "canvasLabel": "Jester 与 Iceman 环形指令菜单"
    },
    "en": {
      "mainMenu": "Main Menu",
      "press": "PRESS",
      "back": "Back",
      "home": "Main menu",
      "language": "Language",
      "ai": "AI crew member",
      "jester": "Jester",
      "iceman": "Iceman",
      "pathRoot": "Main Menu",
      "hint": "Click a sector to select · right-click or Backspace to go back · keys 1–8",
      "canvasLabel": "Jester and Iceman radial command menu"
    },
    "category": {
      "RADAR": "雷达",
      "RADIO": "无线电",
      "UTILITY": "通用",
      "DEFENSIVE": "防御",
      "NAVIGATION": "导航",
      "WEAPONS": "武器"
    }
  },
  "states": {
    "a2g": {
      "weaponActive": "MK-82",
      "aimMode": "CPT/PLT",
      "pair": "SGL",
      "fuze": "N/T",
      "quantity": "STEP",
      "timer": "",
      "distance": ""
    }
  },
  "menus": {
    "jester": [
      {
        "name": "AN/ARC-182",
        "category": "RADIO",
        "children": [
          {
            "name": "USE GUARD 243.000",
            "a": "使用救生频率 243.000",
            "category": "RADIO"
          },
          {
            "name": "USE MANUAL 124.000",
            "a": "使用手动频率 124.000",
            "category": "RADIO"
          },
          {
            "name": [
              "USE CHANNEL",
              "CH1",
              "124.000"
            ],
            "a": [
              "使用预设波道",
              "波道1",
              "124.000"
            ],
            "category": "RADIO"
          },
          {
            "name": "TUNE MANUAL",
            "a": "手动调谐频率",
            "category": "RADIO"
          },
          {
            "name": "SELECT CHANNEL",
            "a": "选择预设波道",
            "category": "RADIO",
            "children": [
              {
                "name": [
                  "PREV",
                  "CHHANNEL"
                ],
                "a": "上一波道",
                "category": "RADIO"
              },
              {
                "name": [
                  "NEXT",
                  "CHHANNEL"
                ],
                "a": "下一波道",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "1-5"
                ],
                "a": "波道1-5",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "6-10"
                ],
                "a": "波道6-10",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "11-15"
                ],
                "a": "波道11-15",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "16-20"
                ],
                "a": "波道16-20",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "21-25"
                ],
                "a": "波道21-25",
                "category": "RADIO"
              },
              {
                "name": [
                  "CHANNELS",
                  "36-30"
                ],
                "a": "波道36-30",
                "category": "RADIO"
              }
            ]
          },
          {
            "name": "SELECT MODE",
            "a": "选择模式",
            "category": "RADIO",
            "children": [
              {
                "name": [
                  "MODE",
                  "OFF"
                ],
                "a": [
                  "模式",
                  "OFF"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "MODE",
                  "TR"
                ],
                "a": [
                  "模式",
                  "收发"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "MODE",
                  "TG/G"
                ],
                "a": [
                  "模式",
                  "收发/救生"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "MODE",
                  "DF"
                ],
                "a": [
                  "模式",
                  "测向"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "MODE",
                  "TEST"
                ],
                "a": [
                  "模式",
                  "检测"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "MODULATION",
                  "MAN FM"
                ],
                "a": [
                  "调制",
                  "调频"
                ],
                "category": "RADIO"
              }
            ]
          },
          {
            "name": "TUNE ATC",
            "a": "调谐至空管",
            "category": "RADIO"
          },
          {
            "name": "TUNE TAC",
            "a": "调谐至战斗频率",
            "category": "RADIO",
            "children": [
              {
                "name": [
                  "ARCO 1-1",
                  "KC-135MPRS"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "OVERLORD 1-1",
                  "E-2D"
                ],
                "category": "RADIO"
              }
            ]
          }
        ]
      },
      {
        "name": [
          "BEYOND VISUAL",
          "RANGE"
        ],
        "a": "超视距",
        "category": "RADAR",
        "children": [
          {
            "name": "STT LOCK",
            "a": "单目标跟踪锁定",
            "category": "RADAR",
            "children": [
              {
                "name": "TARGET AHEAD",
                "a": "前方的目标",
                "category": "RADAR"
              },
              {
                "name": "ENEMY TARGET AHEAD",
                "a": "前方的敌机",
                "category": "RADAR"
              },
              {
                "name": "FRIENDLY TARGET AHEAD",
                "a": "前方的友机",
                "category": "RADAR"
              },
              {
                "name": "CHOOSE SPECIFIC TARGET",
                "a": "选择特定目标",
                "category": "RADAR",
                "children": [
                  {
                    "name": [
                      "REL.AZ: -18 DEG",
                      "DISTANCE: 30 NM"
                    ],
                    "a": [
                      "相对方位：-18 度",
                      "距离：30 海里"
                    ],
                    "category": "RADAR"
                  },
                  {
                    "name": [
                      "REL.AZ: 16 DEG",
                      "DISTANCE: 32 NM"
                    ],
                    "a": [
                      "相对方位：16 度",
                      "距离：32 海里"
                    ],
                    "category": "RADIO"
                  }
                ]
              },
              {
                "name": "FIRST TWS TARGET",
                "a": "第一个 TWS 目标",
                "category": "RADAR"
              },
              {
                "name": "TWS TARGET NUMBER",
                "a": "TWS 目标序号",
                "category": "RADAR"
              }
            ]
          },
          {
            "name": "SCAN ELEVATION",
            "a": "扫描仰角",
            "category": "RADAR",
            "children": [
              {
                "name": "SCAN UP OR DOWN",
                "a": "向上或下方扫描",
                "category": "RADAR",
                "children": [
                  {
                    "name": "AUTO EL AND AZ",
                    "a": "自动仰角和方位角",
                    "category": "RADAR"
                  },
                  {
                    "name": "LOW",
                    "a": "低",
                    "category": "RADAR"
                  },
                  {
                    "name": [
                      "LOW",
                      "MIDDLE"
                    ],
                    "a": "中低",
                    "category": "RADAR"
                  },
                  {
                    "name": "MIDDLE",
                    "a": "中",
                    "category": "RADAR"
                  },
                  {
                    "name": [
                      "HIGH",
                      "MIDDILE"
                    ],
                    "a": "中高",
                    "category": "RADAR"
                  },
                  {
                    "name": "HIGH",
                    "a": "高",
                    "category": "RADAR"
                  }
                ]
              },
              {
                "name": "SCAN ALTITUDE AT DISTANCE",
                "a": "指定距离上扫描的高度",
                "category": "RADAR"
              }
            ]
          },
          {
            "name": "SCAN AZIMUTH",
            "a": "扫描方位角",
            "category": "RADAR",
            "children": [
              {
                "name": [
                  "AUTO",
                  "ELEVATION AND AZIMUTH"
                ],
                "a": [
                  "自动",
                  "仰角和方位角"
                ],
                "category": "RADAR"
              },
              {
                "name": "LEFT",
                "a": "左",
                "category": "RADAR"
              },
              {
                "name": [
                  "LEFT",
                  "CENTER"
                ],
                "a": [
                  "左",
                  "中"
                ],
                "category": "RADAR"
              },
              {
                "name": "CENTER",
                "a": "中间",
                "category": "RADAR"
              },
              {
                "name": [
                  "RIGHT",
                  "CENTER"
                ],
                "a": [
                  "右",
                  "中"
                ],
                "category": "RADAR"
              },
              {
                "name": "RIGHT",
                "a": "右",
                "category": "RADAR"
              }
            ]
          },
          {
            "name": "TID RANGE",
            "a": "TID 显示距离",
            "category": "RADAR",
            "children": [
              {
                "name": "AUTO",
                "a": "自动",
                "category": "RADAR"
              },
              {
                "name": "25 NM",
                "a": "25 海里",
                "category": "RADAR"
              },
              {
                "name": "50 NM",
                "a": "50 海里",
                "category": "RADAR"
              },
              {
                "name": "100 NM",
                "a": "100 海里",
                "category": "RADAR"
              },
              {
                "name": "200 NM",
                "a": "200 海里",
                "category": "RADAR"
              },
              {
                "name": "400 NM",
                "a": "400 海里",
                "category": "RADAR"
              }
            ]
          },
          {
            "name": "RADAR SETTING",
            "a": "雷达设置",
            "category": "RADAR",
            "children": [
              {
                "name": "AUTO",
                "a": "自动",
                "category": "RADAR"
              },
              {
                "name": [
                  "TRACK WHILE SCAN",
                  "AUTO"
                ],
                "a": [
                  "边扫描边跟踪",
                  "自动"
                ],
                "category": "RADAR"
              },
              {
                "name": [
                  "TRACK WHILE SCAN",
                  "MANUAL"
                ],
                "a": [
                  "边扫描边跟踪",
                  "手动"
                ],
                "category": "RADAR"
              },
              {
                "name": "RANGE WHILE SEARCH",
                "a": "边搜索边测距",
                "category": "RADAR"
              },
              {
                "name": "TARGET SIZE SWITCH",
                "a": "目标大小开关",
                "category": "RADAR",
                "children": [
                  {
                    "name": "NORMAL",
                    "a": "正常大小",
                    "category": "RADAR"
                  },
                  {
                    "name": "LARGE",
                    "a": "大",
                    "category": "RADAR"
                  },
                  {
                    "name": "SMALL",
                    "a": "小",
                    "category": "RADAR"
                  }
                ]
              },
              {
                "name": "TARGET ASPECT SWITCH",
                "a": "目标态势开关",
                "category": "RADAR",
                "children": [
                  {
                    "name": "BEAM",
                    "a": "侧对",
                    "category": "RADAR"
                  },
                  {
                    "name": "NOSE",
                    "a": "迎头",
                    "category": "RADAR"
                  },
                  {
                    "name": "TAIL",
                    "a": "尾追",
                    "category": "RADAR"
                  }
                ]
              }
            ]
          },
          {
            "name": "TID GROUND STABILIZE",
            "a": "TID 相对地面稳定",
            "category": "RADAR",
            "children": [
              {
                "name": "15 S",
                "a": "15 秒",
                "category": "RADAR"
              },
              {
                "name": "30 S",
                "a": "30 秒",
                "category": "RADAR"
              },
              {
                "name": "60 S",
                "a": "60 秒",
                "category": "RADAR"
              },
              {
                "name": "120 S",
                "a": "120 秒",
                "category": "RADAR"
              },
              {
                "name": "INDEFINITE",
                "a": "无限",
                "category": "RADAR"
              }
            ]
          },
          {
            "name": "GO SILENT",
            "a": "雷达静默",
            "category": "RADAR"
          }
        ]
      },
      {
        "name": [
          "WITHIN VISUAL",
          "RANGE"
        ],
        "a": "视距内",
        "category": "RADAR",
        "children": [
          {
            "name": "JETTISON DROP TANKS",
            "a": "抛弃副油箱",
            "category": "UTILITY"
          }
        ]
      },
      {
        "name": "AIR TO GROUND",
        "a": "空对地",
        "category": "WEAPONS",
        "remark": "a2g | aimMode, pair, fuze, quantity, weaponActive",
        "children": [
          {
            "name": "SELECT ORDNANCE",
            "a": "选择挂载",
            "category": "WEAPONS",
            "children": [
              {
                "name": [
                  "GBU-16",
                  "X2"
                ],
                "a": [
                  "计算机目标"
                ],
                "category": "WEAPONS"
              },
              {
                "name": [
                  "GBU-24",
                  "X2"
                ],
                "a": [
                  "计算机目标"
                ],
                "category": "WEAPONS"
              }
            ]
          },
          {
            "name": "SET BOMB DELIVERY MODE",
            "a": "设定航弹投放模式",
            "category": "WEAPONS",
            "children": [
              {
                "name": [
                  "CMP/TGT"
                ],
                "a": [
                  "计算机目标"
                ],
                "category": "WEAPONS"
              },
              {
                "name": "CMP/PLT",
                "a": "计算机引导",
                "category": "WEAPONS"
              },
              {
                "name": "CMP/IP",
                "a": "计算机起始点",
                "category": "WEAPONS"
              },
              {
                "name": "MAN",
                "a": "手动",
                "category": "WEAPONS"
              }
            ]
          },
          {
            "name": "SET PAIRS",
            "a": "设定成对投放",
            "category": "WEAPONS"
          },
          {
            "name": "SET MECHANICAL FUZE",
            "a": "设定机械引信",
            "category": "WEAPONS",
            "children": [
              {
                "name": [
                  "NOSE",
                  "TAIL"
                ],
                "a": [
                  "头部",
                  "尾部"
                ],
                "category": "WEAPONS"
              },
              {
                "name": "NOSE",
                "a": "头部",
                "category": "WEAPONS"
              },
              {
                "name": "SAFE",
                "a": "安全",
                "category": "WEAPONS"
              }
            ]
          },
          {
            "name": "RIPPLE SETTINGS",
            "a": "连发设定",
            "category": "WEAPONS",
            "children": [
              {
                "name": "SET RIPPLE QUANTITY",
                "a": "设定连发数量",
                "category": "WEAPONS"
              },
              {
                "name": "SET RIPPLE TIMER",
                "a": "设定连发时间间隔",
                "category": "WEAPONS"
              },
              {
                "name": "SET RIPPLE DISTANCE",
                "a": "设定连发命中点间距",
                "category": "WEAPONS"
              }
            ]
          },
          {
            "name": "JETTISON SELECTED",
            "a": "抛弃选定的挂载",
            "category": "WEAPONS"
          },
          {
            "name": "SELECT STATIONS",
            "a": "选择挂点",
            "category": "WEAPONS",
            "children": [
              {
                "name": "STATIONS 1B,8B",
                "a": "挂点 1B,8B",
                "category": "WEAPONS"
              },
              {
                "name": "STATIONS 2,7",
                "a": "挂点 2,7",
                "category": "WEAPONS"
              },
              {
                "name": "STATIONS 3,4,5,6",
                "a": "挂点 3,4,5,6",
                "category": "WEAPONS"
              },
              {
                "name": "STATIONS 3,6",
                "a": "挂点 3,6",
                "category": "WEAPONS"
              },
              {
                "name": "STATIONS 4,5",
                "a": "挂点 4,5",
                "category": "WEAPONS"
              }
            ]
          },
          {
            "name": "USE LANTIRN",
            "a": "使用蓝盾",
            "category": "WEAPONS",
            "children": [
              {
                "name": "HEAD CONTROL",
                "a": "使用头部控制",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "QEYEBALLS",
                    "a": "Q 肉眼指向",
                    "category": "UTILITY"
                  },
                  {
                    "name": [
                      "DIRECT HEAD",
                      "CONTROL"
                    ],
                    "a": [
                      "直接使用头部",
                      "控制"
                    ],
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "SET Q MODE",
                "a": "设置 Q 模式",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "QHUD",
                    "a": "QHUD",
                    "category": "UTILITY"
                  },
                  {
                    "name": "QSNO",
                    "a": "Q 雪犁",
                    "category": "UTILITY"
                  },
                  {
                    "name": "QWP",
                    "a": "Q 航路点",
                    "category": "UTILITY",
                    "children": [
                      {
                        "name": "QWP1",
                        "a": "Q 1号航路点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QWP2",
                        "a": "Q 2号航路点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QWP3",
                        "a": "Q 3号航路点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QFP",
                        "a": "Q 固定点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QIP",
                        "a": "Q 起始点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QST",
                        "a": "Q 水面/地面目标点",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QHB",
                        "a": "Q 基地",
                        "category": "UTILITY"
                      },
                      {
                        "name": "QDP",
                        "a": "Q 防御点",
                        "category": "UTILITY"
                      }
                    ]
                  },
                  {
                    "name": "QDES",
                    "a": "Q 指定点",
                    "category": "UTILITY"
                  },
                  {
                    "name": [
                      "QMAP",
                      "MARKER"
                    ],
                    "a": [
                      "Q 地图",
                      "标记点"
                    ],
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": [
                  "GROUND STABILIZE",
                  "AREA"
                ],
                "a": [
                  "相对地面稳定",
                  "区域跟踪"
                ],
                "category": "UTILITY"
              },
              {
                "name": "SEARCH FOR TARGETS",
                "a": "搜索目标",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "ANY",
                    "a": "任何目标",
                    "category": "UTILITY"
                  },
                  {
                    "name": "ANY(ACTIVE)",
                    "a": "任何目标(激活的)",
                    "category": "UTILITY"
                  },
                  {
                    "name": "AIRCRAFT(ALL)",
                    "a": "航空器(所有)",
                    "category": "UTILITY"
                  },
                  {
                    "name": "AIRCRAFT(ACTIVE)",
                    "a": "航空器(激活的)",
                    "category": "UTILITY"
                  },
                  {
                    "name": "SAM(ACTIVE)",
                    "a": "地对空车辆(激活的)",
                    "category": "UTILITY"
                  },
                  {
                    "name": "ARMORED(ACTIVE)",
                    "a": "装甲目标(激活的)",
                    "category": "UTILITY"
                  },
                  {
                    "name": [
                      "ANY GROUND",
                      "VEHICLE"
                    ],
                    "a": [
                      "任何",
                      "地面车辆"
                    ],
                    "category": "UTILITY"
                  },
                  {
                    "name": "SHIPS",
                    "a": "舰船",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "NEXT TARGET",
                "a": "下一个目标",
                "category": "UTILITY"
              },
              {
                "name": "PREVIOUS TARGET",
                "a": "上一个目标",
                "category": "UTILITY"
              },
              {
                "name": "NEXT PAGE",
                "a": "下一页",
                "category": "UTILITY",
                "children": [
                  {
                    "name": [
                      "LASER",
                      "ALWAYS ON"
                    ],
                    "a": [
                      "激光",
                      "始终照射"
                    ],
                    "category": "UTILITY"
                  },
                  {
                    "name": [
                      "SET LASER",
                      "CODE"
                    ],
                    "a": [
                      "设置",
                      "激光编码"
                    ],
                    "category": "UTILITY"
                  },
                  {
                    "name": "DESIGNATE",
                    "a": "指定",
                    "category": "UTILITY"
                  },
                  {
                    "name": "UNDESIGNATE",
                    "a": "取消指定",
                    "category": "UTILITY"
                  },
                  {
                    "name": [
                      "DISABLE",
                      "AUTO-DESIGNATE"
                    ],
                    "a": [
                      "取消",
                      "自动指定"
                    ],
                    "category": "UTILITY"
                  },
                  {
                    "name": "SET BHOT",
                    "a": "设置黑热",
                    "category": "UTILITY"
                  },
                  {
                    "name": "RESET",
                    "a": "复位",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "AIR TO GROUND",
                "a": "空对地",
                "category": "WEAPONS"
              }
            ]
          }
        ]
      },
      {
        "name": "NAVIGATION",
        "a": "导航",
        "category": "UTILITY",
        "children": [
          {
            "name": [
              "SELECT DESTINATION",
              "STEER POINT"
            ],
            "a": [
              "选择目标",
              "转向点"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": [
                  "WPT 1"
                ],
                "a": [
                  "航路点 1"
                ]
              },
              {
                "name": [
                  "WPT 2"
                ],
                "a": [
                  "航路点 2"
                ]
              },
              {
                "name": [
                  "WPT 3"
                ],
                "a": [
                  "航路点 3"
                ]
              },
              {
                "name": [
                  "FIXED POINT"
                ],
                "a": "固定点"
              },
              {
                "name": [
                  "INITIAL POINT"
                ],
                "a": "起始点"
              },
              {
                "name": [
                  "SURFACE TARGET"
                ],
                "a": "地面/水面目标点"
              },
              {
                "name": [
                  "HOME BASE"
                ],
                "a": "基地"
              },
              {
                "name": [
                  "MAN"
                ],
                "a": "手动"
              }
            ]
          },
          {
            "name": [
              "RESTORE MISSION",
              "STEER POINT"
            ],
            "a": [
              "恢复任务",
              "转向点"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": "WPT 1",
                "a": "航路点 1"
              },
              {
                "name": "WPT 2",
                "a": "航路点 2"
              },
              {
                "name": "WPT 3",
                "a": "航路点 3"
              },
              {
                "name": "FIXED POINT",
                "a": "固定点"
              },
              {
                "name": "INITIAL POINT",
                "a": "起始点"
              },
              {
                "name": "SURFACE TARGET",
                "a": "地面/水面目标点"
              },
              {
                "name": "HOME BASE",
                "a": "基地"
              },
              {
                "name": "MORE STEERPOINTS",
                "a": "更多转向点",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "DEFENSE POINT",
                    "a": "防御点"
                  },
                  {
                    "name": "HOSTILE AREA",
                    "a": "敌区"
                  }
                ]
              }
            ]
          },
          {
            "name": [
              "MANUAL ENTER",
              "STEER POINT"
            ],
            "a": [
              "手动输入",
              "转向点"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": "WPT 1",
                "a": "航路点 1"
              },
              {
                "name": "WPT 2",
                "a": "航路点 2"
              },
              {
                "name": "WPT 3",
                "a": "航路点 3"
              },
              {
                "name": "FIXED POINT",
                "a": "固定点"
              },
              {
                "name": "INITIAL POINT",
                "a": "起始点"
              },
              {
                "name": "SURFACE TARGET",
                "a": "地面/水面目标点"
              },
              {
                "name": "HOME BASE",
                "a": "基地"
              },
              {
                "name": "MORE STEERPOINTS",
                "a": "更多转向点",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "DEFENSE POINT",
                    "a": "防御点"
                  },
                  {
                    "name": "HOSTILE AREA",
                    "a": "敌区"
                  }
                ]
              }
            ]
          },
          {
            "name": [
              "STEER POINT",
              "FROM MAP"
            ],
            "a": [
              "从地图读取",
              "转向点"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": "WPT 1",
                "a": "航路点 1"
              },
              {
                "name": "WPT 2",
                "a": "航路点 2"
              },
              {
                "name": "WPT 3",
                "a": "航路点 3"
              },
              {
                "name": "FIXED POINT",
                "a": "固定点"
              },
              {
                "name": "INITIAL POINT",
                "a": "起始点"
              },
              {
                "name": "SURFACE TARGET",
                "a": "地面/水面目标点"
              },
              {
                "name": "HOME BASE",
                "a": "基地"
              },
              {
                "name": "MORE STEERPOINTS",
                "a": "更多转向点",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "DEFENSE POINT",
                    "a": "防御点"
                  },
                  {
                    "name": "HOSTILE AREA",
                    "a": "敌区"
                  }
                ]
              }
            ]
          },
          {
            "name": "TACAN",
            "a": "塔康",
            "category": "RADIO",
            "children": [
              {
                "name": "SELECT MODE",
                "a": "选择模式",
                "category": "RADIO",
                "children": [
                  {
                    "name": [
                      "MODE",
                      "OFF"
                    ],
                    "a": [
                      "模式",
                      "关闭"
                    ]
                  },
                  {
                    "name": [
                      "MODE",
                      "REC"
                    ],
                    "a": [
                      "模式",
                      "接收"
                    ]
                  },
                  {
                    "name": [
                      "MODE",
                      "T/R"
                    ],
                    "a": [
                      "模式",
                      "收发"
                    ]
                  },
                  {
                    "name": [
                      "MODE",
                      "A/A"
                    ],
                    "a": [
                      "模式",
                      "空空"
                    ]
                  },
                  {
                    "name": [
                      "MODE",
                      "BCN"
                    ],
                    "a": [
                      "模式",
                      "信标"
                    ]
                  }
                ]
              },
              {
                "name": "SELECT CHANNEL",
                "a": "选择波道",
                "category": "RADIO"
              },
              {
                "name": [
                  "TUNE",
                  "GROUND",
                  "STATION"
                ],
                "a": [
                  "调谐至",
                  "地面台"
                ],
                "category": "RADIO"
              },
              {
                "name": [
                  "TUNE",
                  "TAC"
                ],
                "a": [
                  "调谐至",
                  "战斗波道"
                ],
                "category": "RADIO"
              }
            ]
          },
          {
            "name": "NAVIGATION GRID",
            "a": "导航网格",
            "category": "UTILITY",
            "children": [
              {
                "name": "ENABLE NAVGRID",
                "a": "启用导航网格",
                "category": "UTILITY"
              },
              {
                "name": [
                  "MANUAL ENTER",
                  "NAVGRID REF"
                ],
                "a": [
                  "手动输入",
                  "导航网格参考点"
                ],
                "category": "UTILITY"
              },
              {
                "name": [
                  "NAVGRID REF",
                  "FROM MAP"
                ],
                "a": [
                  "从地图读取",
                  "导航网格参考点"
                ]
              },
              {
                "name": "GRID HEADING RELATIVE",
                "a": "网格相对航向",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "+180 DEGREES",
                    "a": "+180 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "+30 DEGREES",
                    "a": "+30 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "+90 DEGREES",
                    "a": "+90 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "+120 DEGREES",
                    "a": "+120 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "+180 DEGREES",
                    "a": "+180 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "-120 DEGREES",
                    "a": "-120 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "-90 DEGREES",
                    "a": "-90 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "-30 DEGREES",
                    "a": "-30 度",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "GRID HEADING ABSOLUTE",
                "a": "网格绝对航向",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "0 DEGREES",
                    "a": "0 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "45 DEGREES",
                    "a": "45 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "90 DEGREES",
                    "a": "90 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "135 DEGREES",
                    "a": "135 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "180 DEGREES",
                    "a": "180 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "225 DEGREES",
                    "a": "225 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "270 DEGREES",
                    "a": "270 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "315 DEGREES",
                    "a": "315 度",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "GRID COVERAGE",
                "a": "网格覆盖范围",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "30 DEGREES",
                    "a": "30 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "60 DEGREES",
                    "a": "60 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "90 DEGREES",
                    "a": "90 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "120 DEGREES",
                    "a": "120 度",
                    "category": "UTILITY"
                  },
                  {
                    "name": "180 DEGREES",
                    "a": "180 度",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "GRID SECTORS",
                "a": "网格扇区",
                "category": "UTILITY",
                "children": [
                  {
                    "name": "1 SECTORS",
                    "a": "1 扇区",
                    "category": "UTILITY"
                  },
                  {
                    "name": "2 SECTORS",
                    "a": "2 扇区",
                    "category": "UTILITY"
                  },
                  {
                    "name": "3 SECTORS",
                    "a": "3 扇区",
                    "category": "UTILITY"
                  },
                  {
                    "name": "4 SECTORS",
                    "a": "4 扇区",
                    "category": "UTILITY"
                  },
                  {
                    "name": "5 SECTORS",
                    "a": "5 扇区",
                    "category": "UTILITY"
                  },
                  {
                    "name": "6 SECTORS",
                    "a": "6 扇区",
                    "category": "UTILITY"
                  }
                ]
              },
              {
                "name": "CENTER AIRCRAFT",
                "a": "飞机置中",
                "category": "UTILITY"
              }
            ]
          }
        ]
      },
      {
        "name": "CMS & RWR",
        "a": "电子对抗 & 雷达警告",
        "category": "DEFENSIVE",
        "children": [
          {
            "name": [
              "CMS MODE",
              "(FENCED IN)"
            ],
            "a": [
              "对抗措施 模式",
              "(进入战区)"
            ],
            "category": "DEFENSIVE",
            "children": [
              {
                "name": [
                  "AUTO (C)",
                  "MAN (F)"
                ],
                "a": [
                  "自动（箔条）",
                  "手动（红外干扰弹）"
                ]
              },
              {
                "name": [
                  "MAN (C,F)",
                  "(DEFAULT)"
                ],
                "a": [
                  "手动（箔条，红外干扰弹）",
                  "（默认）"
                ]
              },
              {
                "name": "OFF",
                "a": "关闭"
              }
            ]
          },
          {
            "name": "FLARE MODE",
            "a": "红外干扰弹模式",
            "category": "DEFENSIVE",
            "children": [
              {
                "name": [
                  "FLARE",
                  "PILOT"
                ],
                "a": [
                  "红外干扰弹",
                  "飞行员控制"
                ]
              },
              {
                "name": [
                  "FLARE",
                  "NORMAL"
                ],
                "a": [
                  "红外干扰弹",
                  "正常"
                ]
              },
              {
                "name": [
                  "FLARE",
                  "MULTI"
                ],
                "a": [
                  "红外干扰弹",
                  "齐射"
                ]
              }
            ]
          },
          {
            "name": [
              "SET CHAFF",
              "PROGRAM"
            ],
            "a": [
              "设定箔条",
              "程序"
            ],
            "category": "DEFENSIVE",
            "children": [
              {
                "name": [
                  "B:RAND * RAND",
                  "S:1 * 2 SEC"
                ],
                "a": [
                  "连投：随机 * 随机",
                  "齐射轮数：1 * 2 秒间隔"
                ]
              },
              {
                "name": [
                  "B:RAND * RAND",
                  "S:4 * 6 SEC"
                ],
                "a": [
                  "连投：随机 * 随机",
                  "齐射轮数：4 * 6 秒间隔"
                ]
              },
              {
                "name": [
                  "B:RAND * RAND",
                  "S:8 * 6 SEC"
                ],
                "a": [
                  "连投：随机 * 随机",
                  "齐射轮数：8 * 6 秒间隔"
                ]
              },
              {
                "name": [
                  "B:2 * 0.12 SEC",
                  "S:4 * 4 SEC"
                ],
                "a": [
                  "连投：2 * 0.12 秒间隔",
                  "齐射轮数：8 * 4 秒间隔"
                ]
              },
              {
                "name": [
                  "B:2 * 0.12 SEC",
                  "S:8 * 4 SEC"
                ],
                "a": [
                  "连投：2 * 0.12 秒间隔",
                  "齐射轮数：8 * 4 秒间隔"
                ]
              },
              {
                "name": [
                  "B:4 * 0.12 SEC",
                  "S:4 * 4 SEC"
                ],
                "a": [
                  "连投：4 * 0.12 秒间隔",
                  "齐射轮数：4 * 4 秒间隔"
                ]
              },
              {
                "name": [
                  "B:4 * 0.12 SEC",
                  "S:8 * 4 SEC"
                ],
                "a": [
                  "连投：4 * 0.12 秒间隔",
                  "齐射轮数：8 * 4 秒间隔"
                ]
              },
              {
                "name": [
                  "B:RAND * 1 SEC",
                  "S:8 * 2 SEC"
                ],
                "a": [
                  "连投：随机 * 1 秒间隔",
                  "齐射轮数：8 * 2 秒间隔"
                ]
              }
            ]
          },
          {
            "name": [
              "SET FLARE",
              "PROGRAM"
            ],
            "a": [
              "设定红外干扰弹",
              "程序"
            ],
            "category": "DEFENSIVE",
            "children": [
              {
                "name": "S:2 * 2 SEC",
                "a": "齐射轮数：2 * 2 秒间隔"
              },
              {
                "name": "S:4 * 2 SEC",
                "a": "齐射轮数：4 * 2 秒间隔"
              },
              {
                "name": "S10 * 2 SEC",
                "a": "齐射轮数：10 * 2 秒间隔"
              },
              {
                "name": "S:4 * 6 SEC",
                "a": "齐射轮数：4 * 6 秒间隔"
              },
              {
                "name": "S:8 * 6 SEC",
                "a": "齐射轮数：8 * 6 秒间隔"
              },
              {
                "name": "S:10 * 6 SEC",
                "a": "齐射轮数：10 * 6 秒间隔"
              },
              {
                "name": "S:6 * 10 SEC",
                "a": "齐射轮数：6 * 10 秒间隔"
              },
              {
                "name": "S:10 * 10 SEC",
                "a": "齐射轮数：10 * 10 秒间隔"
              }
            ]
          },
          {
            "name": [
              "CMS CONTROL",
              "ORDER"
            ],
            "a": [
              "对抗措施控制",
              "命令"
            ],
            "category": "DEFENSIVE",
            "children": [
              {
                "name": "CHAFF: PROGRAM",
                "a": "箔条：程序"
              },
              {
                "name": "CHAFF: SINGLE",
                "a": "箔条：单发"
              },
              {
                "name": "CHAFF: TIGHT",
                "a": "箔条：密集"
              },
              {
                "name": "FLARE: PROGRAM",
                "a": "红外干扰弹：程序"
              },
              {
                "name": "FLARE: SINGLE",
                "a": "红外干扰弹：单发"
              },
              {
                "name": "FLARE: TIGHT",
                "a": "红外干扰弹：密集"
              }
            ]
          },
          {
            "name": [
              "RWR DISPLAY",
              "TYPE"
            ],
            "a": [
              "RWR 显示",
              "类型"
            ],
            "category": "DEFENSIVE",
            "children": [
              {
                "name": "NORMAL",
                "a": "正常"
              },
              {
                "name": [
                  "AIRBORNE",
                  "INTERCEPTOR"
                ],
                "a": [
                  "机载截击雷达"
                ]
              },
              {
                "name": "AAA",
                "a": "高射炮"
              },
              {
                "name": "UNKNOWN",
                "a": "不明"
              },
              {
                "name": "FRIENDLY",
                "a": "友机"
              }
            ]
          },
          {
            "name": [
              "SET JAMMER",
              "XMIT"
            ],
            "a": [
              "设定干扰机",
              "发射"
            ],
            "category": "DEFENSIVE"
          }
        ]
      },
      {
        "name": "DATA LINK",
        "a": "数据链路",
        "category": "RADIO",
        "children": [
          {
            "name": "SET MODE",
            "a": "设定模式",
            "category": "RADIO",
            "children": [
              {
                "name": "TACTICAL DATALINK SYSTEM",
                "a": "战术数据链路系统",
                "category": "RADIO"
              },
              {
                "name": "FIGHTER-TO-FIGHTER",
                "a": "战机间",
                "category": "RADIO"
              },
              {
                "name": "OFF",
                "a": "关闭",
                "category": "RADIO"
              }
            ]
          },
          {
            "name": "SET FREQUENCY PRESET",
            "a": "设定预设频率",
            "category": "RADIO",
            "children": [
              {
                "name": [
                  "300.00MHZ",
                  "(AI F2F)"
                ],
                "a": [
                  "300.00MHZ",
                  "(AI 战机间使用)"
                ],
                "category": "RADIO"
              },
              {
                "name": "300.10MHZ",
                "a": "300.10MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.20MHZ",
                "a": "300.20MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.30MHZ",
                "a": "300.30MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.40MHZ",
                "a": "300.40MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.50MHZ",
                "a": "300.50MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.60MHZ",
                "a": "300.60MHZ",
                "category": "RADIO"
              },
              {
                "name": "300.70MHZ",
                "a": "300.70MHZ",
                "category": "RADIO"
              }
            ]
          },
          {
            "name": "SET HOST",
            "a": "设定主机",
            "category": "RADIO",
            "children": [
              {
                "name": [
                  "OVERLORD 1-1",
                  "E-2D",
                  "ATDS"
                ],
                "a": [
                  "OVERLORD 1-1",
                  "E-2D",
                  "空中战术数据系统"
                ]
              },
              {
                "name": [
                  "OVERLORD 1-1",
                  "E-3A",
                  "ATDS"
                ],
                "a": [
                  "OVERLORD 1-1",
                  "E-3A",
                  "空中战术数据系统"
                ]
              },
              {
                "name": [
                  "CVN-73",
                  "CVN-73\"George.Washington\"",
                  "NTDS"
                ],
                "a": [
                  "CVN-73",
                  "CVN-73\"乔治.华盛顿\"",
                  "海军战术数据系统"
                ]
              }
            ]
          }
        ]
      },
      {
        "name": "CREW CONTRACT",
        "a": "机组协议",
        "category": "UTILITY",
        "children": [
          {
            "name": "SET INACTIVE",
            "a": "停用 Jester",
            "category": "UTILITY"
          },
          {
            "name": "SET NO TALKING",
            "a": "禁言 Jester",
            "category": "UTILITY"
          },
          {
            "name": "SET EJECT BOTH",
            "a": "设定为一起弹射",
            "category": "UTILITY"
          },
          {
            "name": [
              "DISABLE LANDING",
              "CALLOUTS"
            ],
            "a": [
              "禁用着陆",
              "标注"
            ],
            "category": "UTILITY"
          }
        ]
      }
    ],
    "iceman": [
      {
        "name": [
          "SET HEADING",
          "RELATIVE"
        ],
        "a": [
          "设置",
          "相对航向"
        ],
        "children": [
          {
            "name": [
              "RIGHT",
              "5 DEGREES"
            ],
            "a": [
              "向右",
              "5 度"
            ]
          },
          {
            "name": [
              "RIGHT",
              "10 DEGREES"
            ],
            "a": [
              "向右",
              "10 度"
            ]
          },
          {
            "name": [
              "RIGHT",
              "30 DEGREES"
            ],
            "a": [
              "向右",
              "30 度"
            ]
          },
          {
            "name": [
              "RIGHT",
              "45 DEGREES"
            ],
            "a": [
              "向右",
              "45 度"
            ]
          },
          {
            "name": [
              "LEFT",
              "45 DEGREES"
            ],
            "a": [
              "向左",
              "45 度"
            ]
          },
          {
            "name": [
              "LEFT",
              "30 DEGREES"
            ],
            "a": [
              "向左",
              "30 度"
            ]
          },
          {
            "name": [
              "LEFT",
              "10 DEGREES"
            ],
            "a": [
              "向左",
              "10 度"
            ]
          },
          {
            "name": [
              "LEFT",
              "5 DEGREES"
            ],
            "a": [
              "向左",
              "5 度"
            ]
          }
        ]
      },
      {
        "name": [
          "SET HEADING",
          "ABSOLUTE"
        ],
        "a": [
          "设置",
          "绝对航向"
        ],
        "children": [
          {
            "name": "NORTH",
            "a": "北"
          },
          {
            "name": "NORTH EAST",
            "a": "东北"
          },
          {
            "name": "EAST",
            "a": "东"
          },
          {
            "name": "SOUTH EAST",
            "a": "东南"
          },
          {
            "name": "SOUTH",
            "a": "南"
          },
          {
            "name": "SOUTH WEST",
            "a": "西南"
          },
          {
            "name": "WEST",
            "a": "西"
          },
          {
            "name": "NORTH WEST",
            "a": "西北"
          }
        ]
      },
      {
        "name": "SET SPEED",
        "a": "设置空速",
        "children": [
          {
            "name": "-200 IAKTS",
            "a": "-200 节指示空速"
          },
          {
            "name": "-100 IAKTS",
            "a": "-100 节指示空速"
          },
          {
            "name": "-50 IAKTS",
            "a": "-50 节指示空速"
          },
          {
            "name": "+50 IAKTS",
            "a": "+50 节指示空速"
          },
          {
            "name": "+100 IAKTS",
            "a": "+100 节指示空速"
          },
          {
            "name": "+200 IAKTS",
            "a": "+200 节指示空速"
          }
        ]
      },
      {
        "name": [
          "SET ANGELS",
          "RELATIVE"
        ],
        "a": [
          "设置",
          "相对高度"
        ],
        "children": [
          {
            "name": "DESCEND 10000",
            "a": "下降 10000"
          },
          {
            "name": "DESCEND 5000",
            "a": "下降 5000"
          },
          {
            "name": "DESCEND 1000",
            "a": "下降 1000"
          },
          {
            "name": "DESCEND 500",
            "a": "下降 500"
          },
          {
            "name": "CLIMB 500",
            "a": "爬升 500"
          },
          {
            "name": "CLIMB 1000",
            "a": "爬升 1000"
          },
          {
            "name": "CLIMB 5000",
            "a": "爬升 5000"
          },
          {
            "name": "CLIMB 10000",
            "a": "爬升 10000"
          }
        ]
      },
      {
        "name": [
          "SET ANGELS",
          "ABSOLUTE"
        ],
        "a": [
          "设置",
          "绝对高度"
        ],
        "children": [
          {
            "name": "ANGELS 1",
            "a": "1000 英尺"
          },
          {
            "name": "ANGELS 5",
            "a": "5000 英尺"
          },
          {
            "name": "ANGELS 10",
            "a": "10000 英尺"
          },
          {
            "name": "ANGELS 15",
            "a": "15000 英尺"
          },
          {
            "name": "ANGELS 20",
            "a": "20000 英尺"
          },
          {
            "name": "ANGELS 25",
            "a": "25000 英尺"
          },
          {
            "name": "ANGELS 30",
            "a": "30000 英尺"
          },
          {
            "name": "ANGELS 35",
            "a": "35000 英尺"
          }
        ]
      },
      {
        "name": [
          "FLY TO POINT",
          "ORBIT POINT"
        ],
        "a": [
          "飞向航路点",
          "盘旋点"
        ],
        "children": [
          {
            "name": [
              "FLY TO DESTINATION",
              "STEER POINT"
            ],
            "a": [
              "飞向",
              "目标"
            ]
          },
          {
            "name": [
              "FLY TO MAP",
              "MAKER"
            ],
            "a": [
              "飞向",
              "地图标记点"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": [
                  "BULLSEYE",
                  "NNW 15NM",
                  "20 SEC AGO"
                ],
                "a": [
                  "靶眼",
                  "西北偏北 距离15海里",
                  "20 秒前建立"
                ]
              }
            ]
          },
          {
            "name": [
              "ORBIT DESTINATION",
              "STEER POINT"
            ],
            "a": [
              "在目标",
              "盘旋"
            ],
            "children": [
              {
                "name": [
                  "45 DEGREE ROLL",
                  "5 NM DIAMETER",
                  "400 TAKTS"
                ],
                "a": [
                  "坡度45度",
                  "盘旋直径5海里",
                  "400节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "45 DEGREE ROLL",
                  "7 NM DIAMETER",
                  "480 TAKTS"
                ],
                "a": [
                  "坡度45度",
                  "盘旋直径7海里",
                  "480节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "45 DEGREE ROLL",
                  "10 NM DIAMETER",
                  "600 TAKTS"
                ],
                "a": [
                  "坡度45度",
                  "盘旋直径10海里",
                  "600节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "30 DEGREE ROLL",
                  "7 NM DIAMETER",
                  "360 TAKTS"
                ],
                "a": [
                  "坡度30度",
                  "盘旋直径7海里",
                  "360节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "30 DEGREE ROLL",
                  "10 NM DIAMETER",
                  "450 TAKTS"
                ],
                "a": [
                  "坡度30度",
                  "盘旋直径10海里",
                  "450节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "30 DEGREE ROLL",
                  "15 NM DIAMETER",
                  "550 TAKTS"
                ],
                "a": [
                  "坡度30度",
                  "盘旋直径15海里",
                  "550节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "30 DEGREE ROLL",
                  "20 NM DIAMETER",
                  "620 TAKTS"
                ],
                "a": [
                  "坡度30度",
                  "盘旋直径20海里",
                  "620节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              },
              {
                "name": [
                  "30 DEGREE ROLL",
                  "25 NM DIAMETER",
                  "620 TAKTS"
                ],
                "a": [
                  "坡度30度",
                  "盘旋直径25海里",
                  "620节真空速"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              }
            ]
          },
          {
            "name": [
              "ORBIT MAP",
              "MAKER"
            ],
            "a": [
              "在地图标记点",
              "盘旋"
            ],
            "category": "UTILITY",
            "children": [
              {
                "name": [
                  "BULLSEYE",
                  "N 16NM",
                  "1 MIN AGO"
                ],
                "a": [
                  "靶眼",
                  "北 距离16海里",
                  "1 分钟前建立"
                ],
                "children": [
                  {
                    "name": "LEFT HAND TURN",
                    "a": "左转盘旋"
                  },
                  {
                    "name": "RIGHT HAND TURN",
                    "a": "右转盘旋"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "name": "HOLD CURRENT",
        "a": "保持当前"
      },
      {
        "name": "_blank"
      }
    ]
  }
};
