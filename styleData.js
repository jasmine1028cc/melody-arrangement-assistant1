window.STYLE_DATA = [
  {
    id: "epic",
    name: "辉煌史诗风格",
    description: "大编制、铜管、弦乐齐奏、定音鼓、强烈 V - I 解决和宏大终止。",
    keywords: ["铜管主题", "弦乐齐奏", "定音鼓", "宏大终止"],
    harmonySchemes: [
      {
        name: "方案 A：明亮凯旋型",
        roman: ["I", "IV", "V", "I", "vi", "IV", "V", "I"],
        chordsMajor: ["C", "F", "G", "C", "Am", "F", "G", "C"],
        chordsMinor: ["Am", "F", "G", "Am", "F", "Dm", "E", "Am"],
        color: "明亮、稳定、终止感强，适合把简单旋律放大成开阔主题。",
        reason: "IV 到 V 再回 I 的方向很清楚，铜管和定音鼓可以在 V - I 处加强解决。"
      },
      {
        name: "方案 B：英雄转折型",
        roman: ["I", "V", "vi", "IV", "ii", "IV", "V", "I"],
        chordsMajor: ["C", "G", "Am", "F", "Dm", "F", "G", "C"],
        chordsMinor: ["Am", "Em", "F", "Dm", "Bm7b5", "Dm", "E", "Am"],
        color: "先明亮后转入柔和，再推回宏大终止，适合做段落递进。",
        reason: "vi 或小调借用色彩能带来情绪转折，最后仍可用强烈属到主完成史诗感。"
      }
    ],
    orchestration: {
      melody: [
        "圆号：角色是宽广、英雄感主旋律。适合中高音区，力度 mf 到 ff。适合和第一小提琴八度叠加，高潮时可与小号一起加强主题。",
        "第一小提琴：角色是明亮旋律高八度。适合中高音区，力度 mf 到 ff。开头可齐奏主题，高潮可八度叠加圆号。",
        "小号：角色是高潮强化。适合高音区，力度 f 到 ff。不建议一开始加入，适合终止式或最后一遍主题。"
      ],
      harmony: [
        "中提琴：角色是中声部填充。适合中音区，力度 mp 到 f，可写长音、内声部和声或简单节奏型。",
        "大提琴：角色是和声低声部与副旋律。适合中低音区，力度 mf 到 f，可在旋律空隙回应。",
        "长号：角色是厚重和声支撑。适合中低音区，力度 f 到 ff，只在高潮处进入，避免全程过厚。"
      ],
      bass: [
        "低音提琴：角色是根音和低音线。适合低音区，力度 mf 到 ff，常与大提琴或大号形成低频基础。",
        "大号：角色是关键强拍的重量。适合低音区，力度 f 到 ff，只在高潮、强拍或终止式加入。"
      ],
      counter: [
        "木管组：角色是乐句回应。适合中高音区，力度 mp 到 mf，可用短句连接主题空隙。",
        "大提琴副旋律：角色是中低音回答。适合中音区，力度 mf，可在第二遍主题中增加叙事感。"
      ],
      ornament: [
        "长笛：角色是快速上行装饰。适合高音区，力度 mf 到 f，用于连接乐句或推向高潮。",
        "竖琴：角色是转场扫弦。适合中高音区，力度 mp 到 mf，用于和声变化或段落进入。"
      ],
      percussion: [
        "定音鼓：角色是属到主解决推动。力度 f 到 ff，适合 V - I 或 iv - V - i 等关键点。",
        "大鼓、钹：角色是高潮和结尾强调。力度 f 到 ff，不宜每小节使用。"
      ]
    },
    arrangementLayers: {
      opening: "先用弦乐和圆号建立主题，低音提琴支撑根音。",
      middle: "加入木管装饰和弦乐分解音型，让节奏推进更明显。",
      climax: "加入小号、长号、定音鼓和钹，主旋律可做八度叠加。",
      ending: "用强烈 V - I 解决收束，铜管保持长音，钹只在最后出现。"
    },
    references: [
      ["Star Wars Main Title", "John Williams", "铜管主题、强烈主属解决、弦乐快速推动、定音鼓和钹加强高潮。"],
      ["The Planets: Mars", "Gustav Holst", "强烈节奏型、低音持续推进、铜管和打击乐制造压迫感。"],
      ["Also sprach Zarathustra", "Richard Strauss", "宏大开头、铜管与管风琴色彩、低音到高音的空间展开。"],
      ["Gladiator: The Battle", "Hans Zimmer", "打击乐推动、大编制弦乐、铜管加强史诗感。"]
    ]
  },
  {
    id: "sadFilm",
    name: "悲伤电影抒情风格",
    description: "小调、下行低音、大提琴主旋律、弦乐长音、钢琴稀疏分解和弦。",
    keywords: ["小调", "大提琴", "弦乐长音", "留白"],
    harmonySchemes: [
      {
        name: "方案 A：下行回忆型",
        roman: ["i", "VI", "III", "VII", "i", "iv", "V", "i"],
        chordsMajor: ["Am", "F", "C", "G", "Am", "Dm", "E", "Am"],
        chordsMinor: ["Am", "F", "C", "G", "Am", "Dm", "E", "Am"],
        color: "温暖但悲伤，像回忆慢慢展开。",
        reason: "VI 和 III 保留柔和色彩，V 回 i 能制造电影式叹息感。"
      },
      {
        name: "方案 B：克制终止型",
        roman: ["i", "iv", "VII", "III", "VI", "iv", "V", "i"],
        chordsMajor: ["Am", "Dm", "G", "C", "F", "Dm", "E", "Am"],
        chordsMinor: ["Am", "Dm", "G", "C", "F", "Dm", "E", "Am"],
        color: "更内向、更叙事，适合慢速弦乐长线条。",
        reason: "iv 和 V 的组合带来古典式悲伤终止，适合大提琴和钢琴留白。"
      }
    ],
    orchestration: {
      melody: [
        "大提琴：角色是主旋律叙事者。适合中低音区，力度 p 到 mf，连弓演奏最能表现温暖和悲伤。",
        "单簧管：角色是柔和旋律变奏。适合中音区，力度 p 到 mp，可在第二遍接替大提琴。",
        "英国管：角色是孤独色彩。适合中音区，力度 p 到 mp，适合过渡段或副旋律。"
      ],
      harmony: [
        "中提琴：角色是内声部延留。适合中音区，力度 p 到 mp，演奏长音或缓慢移动。",
        "小提琴弱奏：角色是高音铺底。适合高音区，力度 p，不要突出主旋律。",
        "弦乐群：角色是电影感背景。适合 p 到 mf，使用连弓和慢速和声变化。"
      ],
      bass: [
        "低音提琴：角色是持续低音或下行低音线。适合低音区，力度 p 到 mp。",
        "大提琴低声部：角色是柔和低频支撑。可与低音提琴八度叠加，但力度不要太强。"
      ],
      counter: [
        "英国管短句：角色是叹息式回应。适合中音区，力度 p。",
        "大提琴副声部：角色是旋律空隙补充。适合中低音区，力度 mp。"
      ],
      ornament: [
        "钢琴：角色是高音稀疏分解和弦。适合中高音区，力度 p 到 mp，音不要太密。",
        "竖琴：角色是句尾点缀。适合高音区，力度 p。",
        "长笛：角色是轻微回应。适合高音区，力度 p，避免过亮。"
      ],
      percussion: [
        "低频脉冲：角色是很轻的心跳感。力度 p，只在需要紧张推进时使用。",
        "无强打击乐：保持空间感，避免破坏悲伤抒情气质。"
      ]
    },
    arrangementLayers: {
      opening: "大提琴演奏主旋律，钢琴只用少量分解和弦。",
      middle: "中提琴和小提琴加入长音，低音可做缓慢下行。",
      climax: "弦乐群加宽音区，但力度保持克制，不用太多铜管。",
      ending: "钢琴留下尾音，大提琴回到低音区，保持未说完的余韵。"
    },
    references: [
      ["Schindler's List Theme", "John Williams", "独奏小提琴的悲伤旋律、弦乐铺底、克制的动态。"],
      ["Cinema Paradiso: Love Theme", "Ennio Morricone", "抒情旋律、温暖弦乐、缓慢和声推进。"],
      ["One Summer's Day", "Joe Hisaishi", "钢琴分解和弦、简洁旋律、温柔弦乐进入。"],
      ["On the Nature of Daylight", "Max Richter", "弦乐长线条、和声延留、缓慢情绪堆叠。"]
    ]
  },
  {
    id: "spaceMinimal",
    name: "太空极简主义风格",
    description: "管风琴、钢琴重复音型、持续低音、缓慢动态推进，营造宇宙感。",
    keywords: ["管风琴", "重复音型", "持续低音", "缓慢推进"],
    harmonySchemes: [
      {
        name: "方案 A：持续低音色彩型",
        roman: ["i pedal", "VI/pedal", "iv/pedal", "V/pedal", "i", "VI", "iv", "V"],
        chordsMajor: ["Am/C", "F/C", "Dm/C", "G/C", "Am", "F", "Dm", "E"],
        chordsMinor: ["Am", "F/A", "Dm/A", "E/A", "Am", "F", "Dm", "E"],
        color: "低音几乎不动，上方和声慢慢变色，形成漂浮感。",
        reason: "持续音会削弱传统终止感，适合极简重复和空间型动态推进。"
      },
      {
        name: "方案 B：缓慢引力型",
        roman: ["i", "VI", "iv", "V", "i", "VII", "VI", "V"],
        chordsMajor: ["Am", "F", "Dm", "E", "Am", "G", "F", "E"],
        chordsMinor: ["Am", "F", "Dm", "E", "Am", "G", "F", "E"],
        color: "缓慢下沉再回到属和弦，像有引力牵引。",
        reason: "少换和弦可以让钢琴重复音型和管风琴长音成为核心。"
      }
    ],
    orchestration: {
      melody: [
        "管风琴：角色是长音旋律或持续和声。适合中低到中高音区，力度 mp 到 ff，可从克制逐渐推开。",
        "钢琴：角色是重复音型。适合中高音区，力度 p 到 mf，可用八分或十六分重复制造时间流动。",
        "高音弦乐：角色是空间扩张。适合高音区，力度 p 渐强到 f，可慢慢叠加长音。"
      ],
      harmony: [
        "合成器 Pad：角色是宽阔持续和声。适合全音区背景，力度 p 到 mf，保持柔软。",
        "弦乐：角色是动态推进。适合中高音区，从 p 慢慢 crescendo 到 f 或 ff。",
        "管风琴低声部：角色是和声地平线。适合低音区，保持持续音。"
      ],
      bass: [
        "低音提琴：角色是持续主音或属音。适合低音区，力度 p 到 mf。",
        "管风琴踏板音：角色是深沉空间感。适合极低音区，力度 mp 到 f，避免频繁移动。"
      ],
      counter: [
        "钢琴高音回声：角色是短小回应。适合高音区，力度 p 到 mp。",
        "弦乐泛音：角色是远处光感。适合高音区，力度 p。"
      ],
      ornament: [
        "钢琴重复音型：角色是核心运动。适合中高音区，力度稳定，保持机械但有呼吸。",
        "轻微电子音色：角色是背景纹理。适合 p 到 mp，放在后景。",
        "高音弦乐泛音：角色是空灵装饰。适合 p，少量使用。"
      ],
      percussion: [
        "低频脉冲：角色是缓慢心跳。力度 p 到 mf，间隔要宽。",
        "电子低鼓：角色是段落进入提示。只在高潮前后出现。"
      ]
    },
    arrangementLayers: {
      opening: "先建立持续低音和钢琴重复音型，不要急着换和弦。",
      middle: "管风琴或合成器 Pad 加入长和声，弦乐从 p 慢慢推进。",
      climax: "扩大音区，让管风琴、高音弦乐和低音踏板同时存在。",
      ending: "逐步抽掉重复音型，只留下持续低音或高音泛音。"
    },
    references: [
      ["Interstellar: Cornfield Chase", "Hans Zimmer", "钢琴重复音型、管风琴色彩、持续低音、逐渐推进的动态。"],
      ["Metamorphosis One", "Philip Glass", "极简重复音型、缓慢和声变化、持续运动感。"],
      ["Music for 18 Musicians", "Steve Reich", "重复织体、层次叠加、节奏相位感。"],
      ["Atmospheres", "Gyorgy Ligeti", "音群、静态和声、宇宙空间感。"]
    ]
  },
  {
    id: "classical",
    name: "古典交响风格",
    description: "功能和声清晰，主属关系明确，弦乐四部写作，木管呼应，铜管加强高潮。",
    keywords: ["功能和声", "主属关系", "弦乐四部", "木管问答"],
    harmonySchemes: [
      {
        name: "方案 A：正格终止型",
        roman: ["I", "IV", "V", "I", "ii", "V", "I", "V-I"],
        chordsMajor: ["C", "F", "G", "C", "Dm", "G", "C", "G-C"],
        chordsMinor: ["Am", "Dm", "E", "Am", "Bm7b5", "E", "Am", "E-Am"],
        color: "句法清楚，像标准乐段问答。",
        reason: "主、下属、属、主关系明确，适合古典式主题陈述。"
      },
      {
        name: "方案 B：属功能扩展型",
        roman: ["I", "vi", "IV", "V", "I6", "ii6", "V7", "I"],
        chordsMajor: ["C", "Am", "F", "G", "C/E", "Dm/F", "G7", "C"],
        chordsMinor: ["Am", "F", "Dm", "E", "Am/C", "Bm7b5/D", "E7", "Am"],
        color: "更有古典内声部流动，适合弦乐四部写作。",
        reason: "转位和七和弦让低音线更顺，木管可以做问答式装饰。"
      }
    ],
    orchestration: {
      melody: [
        "第一小提琴：角色是主要旋律。适合中高音区，力度 mp 到 f，可清楚呈示主题。",
        "长笛/双簧管：角色是重复或回应旋律。适合高音或中高音区，力度 p 到 mf。",
        "圆号：角色是宏大段落加强主题。适合中音区，力度 mf 到 f，高潮处进入。"
      ],
      harmony: [
        "第二小提琴：角色是分解和弦或节奏型。适合中高音区，力度 mp 到 mf。",
        "中提琴：角色是中声部。适合中音区，力度 mp 到 mf，填充和声。",
        "大提琴：角色是低声部和根音，也可演奏旋律片段。适合中低音区，力度 mp 到 f。"
      ],
      bass: [
        "低音提琴：角色是强化低音。适合低音区，常和大提琴八度叠加。",
        "巴松：角色是让低声部更清楚。适合低音区，力度 mp 到 mf，可与低音弦乐结合。"
      ],
      counter: [
        "木管组：角色是问答式呼应。适合中高音区，力度 p 到 mf。",
        "中提琴经过句：角色是内声部流动。适合中音区，力度 mp。"
      ],
      ornament: [
        "弦乐拨弦：角色是轻巧节奏。适合 p 到 mp，用于伴奏变化。",
        "弦乐震音：角色是高潮前推动。适合 mf 到 f，短时间使用。"
      ],
      percussion: [
        "定音鼓：角色是终止式强调。力度 mf 到 f，只在结构点使用。",
        "铜管合奏：角色是高潮加厚。力度 f，不要破坏古典透明度。"
      ]
    },
    arrangementLayers: {
      opening: "第一小提琴呈示主题，低音弦乐保持清楚根音。",
      middle: "木管做问答，第二小提琴和中提琴补充分解或内声部。",
      climax: "圆号和少量铜管加强主题，定音鼓强调终止点。",
      ending: "用清楚的 V - I 或 V7 - I 收束，保持结构完整。"
    },
    references: [
      ["Symphony No. 40, I", "Mozart", "清晰主题发展、弦乐主导、功能和声明确。"],
      ["Symphony No. 5, I", "Beethoven", "动机发展、强弱对比、铜管在结构高潮中的运用。"],
      ["Symphony No. 5, II", "Tchaikovsky", "圆号旋律、弦乐铺底、浪漫主义和声色彩。"],
      ["Symphony No. 3, III", "Brahms", "内声部流动、柔和管弦乐色彩、古典结构中的抒情表达。"]
    ]
  },
  {
    id: "popBallad",
    name: "流行抒情风格",
    description: "常用 I - V - vi - IV 与 vi - IV - I - V，钢琴/吉他分解和弦，旋律突出。",
    keywords: ["钢琴分解", "吉他", "副歌加厚", "旋律突出"],
    harmonySchemes: [
      {
        name: "方案 A：经典副歌循环",
        roman: ["I", "V", "vi", "IV", "I", "V", "IV", "I"],
        chordsMajor: ["C", "G", "Am", "F", "C", "G", "F", "C"],
        chordsMinor: ["Am", "Em", "F", "Dm", "Am", "Em", "Dm", "Am"],
        color: "亲切、顺耳，适合让旋律像人声一样突出。",
        reason: "I - V - vi - IV 有明亮开头和情绪转折，适合主歌到副歌展开。"
      },
      {
        name: "方案 B：温暖叙事循环",
        roman: ["vi", "IV", "I", "V", "vi", "IV", "V", "I"],
        chordsMajor: ["Am", "F", "C", "G", "Am", "F", "G", "C"],
        chordsMinor: ["Am", "F", "C", "G", "Am", "F", "E", "Am"],
        color: "更柔软、更像叙事型抒情歌。",
        reason: "从 vi 开始能降低亮度，适合先克制再进入温暖副歌。"
      }
    ],
    orchestration: {
      melody: [
        "钢琴右手：角色是旋律或旋律片段。适合中高音区，力度 mp 到 mf，可在间奏使用。",
        "人声模拟音色/小提琴/单簧管：角色是突出主旋律。适合中音区，力度 mp 到 f。",
        "吉他：角色是轻柔弹唱感。适合中音区，力度 mp。"
      ],
      harmony: [
        "钢琴左手：角色是根音加分解和弦。适合中低音区，力度 p 到 mf。",
        "吉他：角色是扫弦或分解和弦。适合中音区，力度 mp 到 mf。",
        "弦乐 Pad：角色是副歌铺底。适合中高音区，力度 p 到 f。"
      ],
      bass: [
        "电贝司：角色是根音和简单低音走向。适合低音区，力度 mp 到 mf。",
        "大提琴：角色是更电影感的低音替代。适合低音区，力度 p 到 mf。"
      ],
      counter: [
        "弦乐副旋律：角色是第二遍情绪线。适合中高音区，力度 mp。",
        "单簧管短句：角色是柔和回应。适合中音区，力度 p 到 mp。"
      ],
      ornament: [
        "钢琴高音装饰音：角色是乐句空隙点缀。适合高音区，力度 p。",
        "吉他泛音：角色是清亮装饰。适合高音区，力度 p 到 mp。"
      ],
      percussion: [
        "沙锤/鼓刷：角色是轻柔律动。力度 p 到 mp。",
        "轻鼓组：角色是后半段推进。力度 mp 到 mf，副歌再进入。"
      ]
    },
    arrangementLayers: {
      opening: "主歌保持简单，以钢琴或吉他分解和弦托住旋律。",
      middle: "加入电贝司和轻打击乐，让律动更稳定。",
      climax: "副歌加入弦乐 Pad、完整低音和更宽的钢琴音区。",
      ending: "减少鼓和低音，只保留钢琴或吉他完成最后一句。"
    },
    references: [
      ["Someone Like You", "Adele", "钢琴分解和弦、旋律突出、情绪逐渐推进。"],
      ["Fix You", "Coldplay", "简单和声、层次逐渐增加、后段情绪爆发。"],
      ["All Too Well", "Taylor Swift", "叙事型旋律、吉他/钢琴铺底、流行和声循环。"],
      ["Perfect", "Ed Sheeran", "抒情旋律、吉他分解和弦、温暖和声色彩。"]
    ]
  },
  {
    id: "softJazz",
    name: "爵士温柔风格",
    description: "七和弦、九和弦、ii - V - I、经过和弦、钢琴铺底、低音行进。",
    keywords: ["七和弦", "九和弦", "ii-V-I", "walking bass"],
    harmonySchemes: [
      {
        name: "方案 A：温柔 ii - V - I",
        roman: ["Imaj7", "vi7", "ii7", "V7", "iii7", "VI7", "ii7", "V7"],
        chordsMajor: ["Cmaj7", "Am7", "Dm7", "G7", "Em7", "A7", "Dm7", "G7"],
        chordsMinor: ["Am9", "Dm9", "Bm7b5", "E7", "Cmaj7", "Fmaj7", "Bm7b5", "E7"],
        color: "柔和、松弛，有轻微摇摆和城市夜晚感。",
        reason: "ii - V 让和声自然流动，七九和弦能让简单旋律更成熟。"
      },
      {
        name: "方案 B：持续低音爵士色彩",
        roman: ["Imaj9", "I6", "ivm6", "bVII9", "iii7", "VI7", "ii7", "V7"],
        chordsMajor: ["Cmaj9", "C6", "Fm6", "Bb9", "Em7", "A7", "Dm7", "G7"],
        chordsMinor: ["Am9", "Am6", "Dm9", "G13", "Cmaj7", "Fmaj7", "Bm7b5", "E7"],
        color: "更朦胧，带一点借用和弦色彩。",
        reason: "经过和弦和借用小调色彩适合钢琴铺底与萨克斯短句。"
      }
    ],
    orchestration: {
      melody: [
        "萨克斯：角色是温柔、松弛的主旋律。适合中音区，力度 mp 到 mf，可带轻微滑音感。",
        "钢琴：角色是即兴感旋律。适合中高音区，力度 mp，可加入少量装饰音。",
        "单簧管：角色是柔和复古色彩。适合中音区，力度 p 到 mp。"
      ],
      harmony: [
        "钢琴：角色是七、九、十三和弦铺底。适合中音区，力度 p 到 mf，注意留空间。",
        "吉他：角色是轻柔切分和弦。适合中音区，力度 p 到 mp。",
        "弦乐：角色是少量高级感。适合高音区，力度 p，不要太厚。"
      ],
      bass: [
        "低音提琴拨弦：角色是 walking bass 或简单根音进行。适合低音区，力度 mp。",
        "柔和电贝司：角色是现代低频支撑。适合低音区，力度 p 到 mp。"
      ],
      counter: [
        "萨克斯短句：角色是乐句间回应。适合中音区，力度 mp。",
        "单簧管回答：角色是复古呼应。适合中音区，力度 p 到 mp。"
      ],
      ornament: [
        "钢琴经过和弦：角色是连接主要和弦。适合中音区，力度 p 到 mp。",
        "吉他小切分：角色是轻微律动。适合中音区，力度 p。"
      ],
      percussion: [
        "鼓刷：角色是轻柔节奏。力度 p 到 mp，保持松弛。",
        "Ride 镲弱奏：角色是摇摆脉冲。力度 p，不要盖过旋律。"
      ]
    },
    arrangementLayers: {
      opening: "钢琴先给出温柔和弦，低音提琴只走简单根音。",
      middle: "萨克斯或单簧管进入主旋律，鼓刷轻轻建立律动。",
      climax: "加入经过和弦和更活跃的低音，但整体不要太密。",
      ending: "用 ii - V - I 或延伸和弦收尾，留下柔和余音。"
    },
    references: [
      ["Peace Piece", "Bill Evans", "温柔钢琴和声、持续低音、即兴旋律线。"],
      ["Blue in Green", "Miles Davis", "爵士和声色彩、慢速氛围、柔和旋律。"],
      ["In a Sentimental Mood", "Duke Ellington", "优雅旋律、爵士和弦、温柔管乐色彩。"],
      ["My Funny Valentine", "Chet Baker", "柔和小号音色、慢速爵士织体、抒情处理。"]
    ]
  },
  {
    id: "darkSuspense",
    name: "暗黑悬疑风格",
    description: "小二度、减和弦、持续低音、半音进行、低音弦乐、低木管、弱奏打击乐。",
    keywords: ["小二度", "减和弦", "半音", "持续低音"],
    harmonySchemes: [
      {
        name: "方案 A：半音压迫型",
        roman: ["i", "bII", "i", "vii°", "i", "iv", "bII", "V"],
        chordsMajor: ["Am", "Bb", "Am", "G#dim", "Am", "Dm", "Bb", "E"],
        chordsMinor: ["Am", "Bb", "Am", "G#dim", "Am", "Dm", "Bb", "E"],
        color: "阴暗、逼近、带不稳定的半音压迫感。",
        reason: "bII 与减和弦能制造悬疑，持续低音让紧张感不释放。"
      },
      {
        name: "方案 B：持续低音恐惧型",
        roman: ["i pedal", "dim/pedal", "bVI/pedal", "V/pedal", "i", "bII", "V", "i"],
        chordsMajor: ["Am", "Bdim/A", "F/A", "E/A", "Am", "Bb", "E", "Am"],
        chordsMinor: ["Am", "Bdim/A", "F/A", "E/A", "Am", "Bb", "E", "Am"],
        color: "低音不动，上方和弦扭曲，适合弱奏悬疑。",
        reason: "固定低音会形成心理压力，半音变化可让简单旋律变得不安。"
      }
    ],
    orchestration: {
      melody: [
        "低音单簧管：角色是阴暗神秘旋律。适合低到中音区，力度 p 到 mf。",
        "巴松：角色是低沉压迫主题。适合低音区，力度 p 到 mf。",
        "中低音弦乐：角色是紧张主题。适合中低音区，可用弱奏、连弓或震音。"
      ],
      harmony: [
        "中提琴、大提琴：角色是弱奏震音、长音、半音进行。适合中低音区，力度 p 到 mp。",
        "低音弦乐：角色是持续低音。适合低音区，力度 p 到 mf。",
        "铜管弱奏：角色是压迫背景。适合低中音区，力度 p 到 mp，避免明亮。"
      ],
      bass: [
        "低音提琴：角色是持续低音、半音下行、突然重音。适合极低音区，力度 p 到 f。",
        "大号：角色是关键恐惧点。适合低音区，只在重要瞬间加入。"
      ],
      counter: [
        "低木管短句：角色是阴影回应。适合低音区，力度 p。",
        "中提琴半音线：角色是心理紧张。适合中音区，力度 p 到 mp。"
      ],
      ornament: [
        "弦乐震音：角色是持续紧张。适合中高或中低音区，力度 p 到 mf。",
        "钢片琴或钟琴低力度：角色是诡异点光。适合高音区，力度 p。"
      ],
      percussion: [
        "低音鼓：角色是远处冲击。力度 p 到 f，少量使用。",
        "锣、刮奏类音效：角色是特殊恐惧色彩。只在转折或结尾使用。"
      ]
    },
    arrangementLayers: {
      opening: "用低音弦乐持续音和低木管弱奏建立紧张。",
      middle: "加入半音移动、减和弦和短促副旋律。",
      climax: "突然加厚低音和弱奏铜管，可用打击乐制造冲击。",
      ending: "不要完全解决，可停在属和弦或持续低音上。"
    },
    references: [
      ["Psycho: Prelude", "Bernard Herrmann", "尖锐弦乐、半音进行、强烈紧张感。"],
      ["Jaws Theme", "John Williams", "小二度动机、持续重复、低音区压迫感。"],
      ["Threnody for the Victims of Hiroshima", "Krzysztof Penderecki", "弦乐音群、特殊演奏法、强烈不安感。"],
      ["Hand Covers Bruise", "Trent Reznor & Atticus Ross", "电子音色、冷色氛围、持续音和简洁动机。"]
    ]
  },
  {
    id: "fairyDream",
    name: "梦幻童话风格",
    description: "竖琴、长笛、钟琴、高音弦乐、色彩和弦，明亮但柔和。",
    keywords: ["竖琴", "长笛", "钟琴", "透明配器"],
    harmonySchemes: [
      {
        name: "方案 A：明亮透明型",
        roman: ["I", "add6", "IVmaj7", "V", "vi", "ii", "V", "I"],
        chordsMajor: ["C", "C6", "Fmaj7", "G", "Am", "Dm", "G", "C"],
        chordsMinor: ["Am", "Am6", "Fmaj7", "G", "C", "Dm", "E", "Am"],
        color: "明亮、柔和、像童话场景慢慢展开。",
        reason: "add6 和 maj7 色彩轻盈，适合竖琴和高音木管。"
      },
      {
        name: "方案 B：圆舞梦境型",
        roman: ["I", "iii", "IV", "V", "I6", "IVmaj7", "ii", "V"],
        chordsMajor: ["C", "Em", "F", "G", "C/E", "Fmaj7", "Dm", "G"],
        chordsMinor: ["Am", "C", "F", "G", "Am/C", "Fmaj7", "Dm", "E"],
        color: "更流动，适合三拍子或轻盈分解和弦。",
        reason: "iii 和 I6 让低音线柔和移动，适合梦幻但不厚重的管弦乐。"
      }
    ],
    orchestration: {
      melody: [
        "长笛：角色是轻盈明亮旋律。适合高音区，力度 p 到 mf。",
        "双簧管：角色是温柔童话感旋律。适合中高音区，力度 p 到 mp。",
        "小提琴高音区：角色是梦幻抒情旋律。适合高音区，力度 p 到 mf。"
      ],
      harmony: [
        "竖琴：角色是分解和弦和扫弦。适合中高音区，力度 p 到 mp。",
        "高音弦乐：角色是柔和长音。适合高音区，力度 p 到 mf。",
        "钢琴高音区：角色是清澈和声点缀。适合高音区，力度 p。"
      ],
      bass: [
        "大提琴：角色是轻柔根音支撑。适合中低音区，力度 p 到 mp。",
        "低音提琴：角色是少量低频基础。适合低音区，力度 p，不能太重。"
      ],
      counter: [
        "长笛短装饰：角色是乐句尾回应。适合高音区，力度 p 到 mp。",
        "小提琴高音副旋律：角色是第二层梦幻线条。适合高音区，力度 p。"
      ],
      ornament: [
        "钟琴：角色是童话闪光点。适合高音区，力度 p 到 mp，少量点缀。",
        "颤音琴：角色是柔和闪光感。适合中高音区，力度 p。",
        "竖琴扫弦：角色是转场光泽。适合中高音区，力度 mp。"
      ],
      percussion: [
        "三角铁：角色是轻微闪光。力度 p，少量使用。",
        "轻柔铃类音色：角色是童话氛围。力度 p 到 mp。"
      ]
    },
    arrangementLayers: {
      opening: "长笛或双簧管轻轻呈示旋律，竖琴做分解和弦。",
      middle: "高音弦乐加入长音，钟琴在句尾点缀。",
      climax: "扩大高音区，增加竖琴扫弦和小提琴高音副旋律。",
      ending: "留下钟琴或钢琴高音尾音，低音保持轻薄。"
    },
    references: [
      ["The Nutcracker: Dance of the Sugar Plum Fairy", "Tchaikovsky", "钟琴音色、轻盈节奏、童话般的高音区色彩。"],
      ["Merry-Go-Round of Life", "Joe Hisaishi", "圆舞曲节奏、温暖和声、梦幻旋律。"],
      ["Clair de Lune", "Debussy", "色彩和声、柔和音区、流动织体。"],
      ["Mother Goose Suite", "Ravel", "精致配器、童话氛围、透明的管弦乐色彩。"]
    ]
  }
];
