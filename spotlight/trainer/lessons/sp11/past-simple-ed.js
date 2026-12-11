/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple-ed",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple",
 "title": "Past Simple: как пишется -ed (waved, cried, skipped)",
 "video": "10+/Places to go+Past Simple regular verbs.mp4",
 "memo": {
  "rule": "У правильных глаголов в Past Simple на конце {o:-ed}. Но сначала посмотри, *чем кончается глагол*: иногда пишем только {o:-d}, иногда y меняется на {o:i}, а иногда последняя буква {o:удваивается}.",
  "table": {
   "head": [
    "Глагол кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:ed}",
     "help → help{o:ed}\nпомог"
    ],
    [
     "-e",
     "+ {o:d}",
     "wave → wave{o:d}\nпомахал"
    ],
    [
     "согласная + y",
     "y → {o:ied}",
     "cry → cr{o:ied}\nзаплакал"
    ],
    [
     "гласная + y",
     "+ {o:ed},\ny остаётся",
     "stay → stay{o:ed}\nостался"
    ],
    [
     "одна гласная +\nодна согласная\n(ударный слог)",
     "согласную {o:удваиваем} + ed",
     "skip → ski{o:pped}\nпропустил"
    ],
    [
     "одна гласная + l",
     "l {o:удваиваем} + ed",
     "travel → trave{o:lled}\nпутешествовал"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My little sister cryed all night.",
    "good": "My little sister cried all night.",
    "why": "r + y — согласная перед y → *ied*."
   },
   {
    "bad": "We chated for hours.",
    "good": "We chatted for hours.",
    "why": "chat: одна гласная a + одна согласная t → *tt*."
   },
   {
    "bad": "My cousins staied with us.",
    "good": "My cousins stayed with us.",
    "why": "a + y — гласная перед y → просто *ed*."
   }
  ],
  "remember": "Удваиваем, только если в конце *одна* гласная + *одна* согласная: h*ug* → hu{o:gg}ed. Две гласные (sh*ou*t) или две согласные (he*lp*) — не удваиваем: shouted, helped.",
  "note": "Никогда не удваиваем w, x, y: showed, relaxed, enjoyed. Не удваиваем, если ударение на первом слоге: visit → visited, open → opened. Но l после одной гласной удваиваем всегда: travel → travelled, quarrel → quarrelled.",
  "examples": [
   {
    "en": "She waved goodbye to her friends at the station.",
    "ru": "Она помахала друзьям на прощание на вокзале."
   },
   {
    "en": "The baby cried when his mum left the room.",
    "ru": "Малыш заплакал, когда мама вышла из комнаты."
   },
   {
    "en": "My best friend hugged me and wished me luck.",
    "ru": "Лучшая подруга обняла меня и пожелала удачи."
   },
   {
    "en": "Grandad travelled a lot when he was young.",
    "ru": "В молодости дедушка много путешествовал."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Разложи по правилам",
   "say": "Как получится Past Simple? Разложи глаголы.",
   "hint": "-e → + d; согласная + y → ied; одна гласная + одна согласная → удвоить. Остальные — просто + ed.",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоить + ed"
     ],
     "why": "annoyed, visited — просто + ed; shared, apologised — на -e; worried, married — согласная + y; hugged, chatted — удвоение.",
     "cards": [
      {
       "t": "annoy",
       "c": 0,
       "why": "o + y — гласная перед y: *annoyed*."
      },
      {
       "t": "share",
       "c": 1,
       "why": "На -e: *shared*."
      },
      {
       "t": "worry",
       "c": 2,
       "why": "r + y: *worried*."
      },
      {
       "t": "hug",
       "c": 3,
       "why": "u + g: *hugged*."
      },
      {
       "t": "visit",
       "c": 0,
       "why": "Ударение на VI — не удваиваем: *visited*."
      },
      {
       "t": "apologise",
       "c": 1,
       "why": "На -e: *apologised*."
      },
      {
       "t": "marry",
       "c": 2,
       "why": "r + y: *married*."
      },
      {
       "t": "chat",
       "c": 3,
       "why": "a + t: *chatted*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоить + ed"
      ],
      "why": "enjoyed, helped — просто + ed; smiled, cared — на -e; relied, replied — согласная + y; nodded, planned — удвоение.",
      "cards": [
       {
        "t": "enjoy",
        "c": 0,
        "why": "o + y — гласная перед y: *enjoyed*."
       },
       {
        "t": "smile",
        "c": 1,
        "why": "На -e: *smiled*."
       },
       {
        "t": "rely",
        "c": 2,
        "why": "l + y: *relied*."
       },
       {
        "t": "nod",
        "c": 3,
        "why": "o + d: *nodded*."
       },
       {
        "t": "help",
        "c": 0,
        "why": "lp — две согласные, не удваиваем: *helped*."
       },
       {
        "t": "care",
        "c": 1,
        "why": "На -e: *cared*."
       },
       {
        "t": "reply",
        "c": 2,
        "why": "l + y: *replied*."
       },
       {
        "t": "plan",
        "c": 3,
        "why": "a + n: *planned*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "Посмотри на конец глагола: -e, -y, одна гласная + одна согласная?",
   "items": [
    {
     "q": "When I told her the news, my best friend ___ me.",
     "opts": [
      {
       "t": "hugged",
       "ok": true,
       "why": "hug: одна гласная u + одна согласная g → удваиваем: *hugged*."
      },
      {
       "t": "huged",
       "why": "В hug одна гласная + одна согласная — g удваиваем: *hugged*."
      },
      {
       "t": "hugd",
       "why": "Окончание пишем полностью, g удваиваем: *hugged*."
      }
     ],
     "retry": {
      "q": "Grandad ___ at me from across the room.",
      "opts": [
       {
        "t": "nodded",
        "ok": true,
        "why": "nod: одна гласная o + одна согласная d → удваиваем: *nodded*."
       },
       {
        "t": "noded",
        "why": "В nod одна гласная + одна согласная — d удваиваем: *nodded*."
       },
       {
        "t": "nodd",
        "why": "Окончание -ed пишем полностью: *nodded*."
       }
      ]
     }
    },
    {
     "q": "Mum ___ about me when I came home late.",
     "opts": [
      {
       "t": "worried",
       "ok": true,
       "why": "worry: согласная r + y → ied: *worried*."
      },
      {
       "t": "worryed",
       "why": "Перед y согласная (r) → y меняем на i: *worried*."
      },
      {
       "t": "worred",
       "why": "y не пропадает, а меняется на i: *worried*."
      }
     ],
     "retry": {
      "q": "Anna always ___ on her older sister for advice.",
      "opts": [
       {
        "t": "relied",
        "ok": true,
        "why": "rely: согласная l + y → ied: *relied*."
       },
       {
        "t": "relyed",
        "why": "Перед y согласная (l) → y меняем на i: *relied*."
       },
       {
        "t": "reled",
        "why": "y не пропадает, а меняется на i: *relied*."
       }
      ]
     }
    },
    {
     "q": "We ___ at my cousins' house for the whole summer.",
     "opts": [
      {
       "t": "stayed",
       "ok": true,
       "why": "stay: гласная a + y → y остаётся, + ed: *stayed*."
      },
      {
       "t": "staied",
       "why": "Перед y гласная (a) → y не меняем: *stayed*."
      },
      {
       "t": "stayd",
       "why": "Окончание пишем полностью: stay + *ed*."
      }
     ],
     "retry": {
      "q": "The twins always ___ each other's company.",
      "opts": [
       {
        "t": "enjoyed",
        "ok": true,
        "why": "enjoy: гласная o + y → y остаётся, + ed: *enjoyed*."
       },
       {
        "t": "enjoied",
        "why": "Перед y гласная (o) → y не меняем: *enjoyed*."
       },
       {
        "t": "enjoyd",
        "why": "Окончание пишем полностью: enjoy + *ed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple. Следи за написанием!",
   "hint": "-e → + d; согласная + y → ied; одна гласная + одна согласная или -l → удвоить.",
   "items": [
    {
     "q": "Tom and his brother ___ about whose turn it was to wash up. (quarrel)",
     "answers": [
      "quarrelled"
     ],
     "why": "quarrel кончается на гласную + l → l удваиваем: *quarrelled*.",
     "wrong": [
      {
       "a": [
        "quarreled"
       ],
       "why": "Так пишут в Америке. В британском английском (и в учебнике) l удваивают: *quarrelled*."
      },
      {
       "a": [
        "quarrel",
        "quarrels"
       ],
       "why": "Это уже было — нужен Past Simple: *quarrelled*."
      }
     ],
     "other": "quarrel + l + ed.",
     "retry": {
      "q": "My uncle ___ all over the world when he was young. (travel)",
      "answers": [
       "travelled"
      ],
      "why": "travel кончается на гласную + l → l удваиваем: *travelled*.",
      "wrong": [
       {
        "a": [
         "traveled"
        ],
        "why": "Так пишут в Америке. В британском английском (и в учебнике) l удваивают: *travelled*."
       },
       {
        "a": [
         "travel",
         "travels"
        ],
        "why": "Это было в молодости — нужен Past Simple: *travelled*."
       }
      ],
      "other": "travel + l + ed."
     }
    },
    {
     "q": "My cousin ___ his girlfriend last June. (marry)",
     "answers": [
      "married"
     ],
     "why": "marry: согласная r + y → ied: *married*.",
     "wrong": [
      {
       "a": [
        "marryed"
       ],
       "why": "Перед y согласная (r) → y меняем на i: *married*."
      },
      {
       "a": [
        "marry",
        "marries"
       ],
       "why": "Это было в прошлом июне: *married*."
      }
     ],
     "other": "marry: y → ied.",
     "retry": {
      "q": "Little Max ___ when his mum left the room. (cry)",
      "answers": [
       "cried"
      ],
      "why": "cry: согласная r + y → ied: *cried*.",
      "wrong": [
       {
        "a": [
         "cryed"
        ],
        "why": "Перед y согласная (r) → y меняем на i: *cried*."
       },
       {
        "a": [
         "cry",
         "cries"
        ],
        "why": "Это уже было: *cried*."
       }
      ],
      "other": "cry: y → ied."
     }
    },
    {
     "q": "She ___ goodbye to her friends at the station. (wave)",
     "answers": [
      "waved"
     ],
     "why": "wave кончается на -e → только + d: *waved*.",
     "wrong": [
      {
       "a": [
        "waveed"
       ],
       "why": "На -e добавляем только d: *waved*."
      },
      {
       "a": [
        "wave",
        "waves"
       ],
       "why": "Это уже было: *waved*."
      }
     ],
     "other": "wave + d.",
     "retry": {
      "q": "The kids ___ happily along the path to Granny's cottage. (skip)",
      "answers": [
       "skipped"
      ],
      "why": "skip: одна гласная i + одна согласная p → удваиваем: *skipped*.",
      "wrong": [
       {
        "a": [
         "skiped"
        ],
        "why": "В skip одна гласная + одна согласная — p удваиваем: *skipped*."
       },
       {
        "a": [
         "skip",
         "skips"
        ],
        "why": "Это уже было: *skipped*."
       }
      ],
      "other": "skip + p + ed."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мир после ссоры",
   "hint": "-e → + d; согласная + y → ied; гласная + y → + ed; одна гласная + одна согласная → удвоить; w не удваиваем.",
   "items": [
    {
     "names": [
      "Lucy",
      "Oliver"
     ],
     "scene": "Оливер рассказывает Люси, как помирился с сестрой.",
     "lines": [
      {
       "who": 0,
       "t": "You look happy today, Oliver!"
      },
      {
       "who": 1,
       "t": "I am! Yesterday my sister finally ___ to me.",
       "opts": [
        {
         "t": "apologised",
         "ok": true,
         "why": "apologise на -e → + d: *apologised*."
        },
        {
         "t": "apologiseed",
         "why": "На -e добавляем только d: *apologised*."
        },
        {
         "t": "apologissed",
         "why": "В apologise на конце -e — ничего не удваиваем: *apologised*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We ___ for hours after that.",
       "opts": [
        {
         "t": "chatted",
         "ok": true,
         "why": "chat: одна гласная + одна согласная → *chatted*."
        },
        {
         "t": "chated",
         "why": "В chat одна гласная + одна согласная — t удваиваем: *chatted*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What was the argument about?"
      },
      {
       "who": 1,
       "t": "She ___ my favourite T-shirt without asking.",
       "opts": [
        {
         "t": "borrowed",
         "ok": true,
         "why": "borrow кончается на w — w не удваиваем: *borrowed*."
        },
        {
         "t": "borrowwed",
         "why": "w никогда не удваиваем: *borrowed*."
        },
        {
         "t": "borrowd",
         "why": "Окончание пишем полностью: borrow + *ed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And then she ___ pizza on it!",
       "opts": [
        {
         "t": "dropped",
         "ok": true,
         "why": "drop: одна гласная + одна согласная → *dropped*."
        },
        {
         "t": "droped",
         "why": "В drop одна гласная + одна согласная — p удваиваем: *dropped*."
        }
       ]
      }
     ],
     "why": "apologised (на -e), chatted, dropped (удвоение), borrowed (w не удваиваем).",
     "retry": {
      "names": [
       "Harry",
       "Grace"
      ],
      "scene": "Грейс рассказывает Гарри, как к ним приезжала бабушка.",
      "lines": [
       {
        "who": 0,
        "t": "How was your weekend, Grace?"
       },
       {
        "who": 1,
        "t": "Great! My gran ___ all the way from Scotland to see us.",
        "opts": [
         {
          "t": "travelled",
          "ok": true,
          "why": "travel: гласная + l → l удваиваем: *travelled*."
         },
         {
          "t": "traveled",
          "why": "Так пишут в Америке. В британском английском — *travelled*."
         }
        ]
       },
       {
        "who": 1,
        "t": "We ___ a big family lunch for her.",
        "opts": [
         {
          "t": "planned",
          "ok": true,
          "why": "plan: одна гласная + одна согласная → *planned*."
         },
         {
          "t": "planed",
          "why": "В plan одна гласная + одна согласная — n удваиваем: *planned*."
         },
         {
          "t": "planied",
          "why": "y тут нет — просто удваиваем n: *planned*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did she like it?"
       },
       {
        "who": 1,
        "t": "She ___ every minute!",
        "opts": [
         {
          "t": "enjoyed",
          "ok": true,
          "why": "enjoy: гласная + y → *enjoyed*."
         },
         {
          "t": "enjoied",
          "why": "Перед y гласная (o) — y не меняем: *enjoyed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She even ___ when she saw our old family photos.",
        "opts": [
         {
          "t": "cried",
          "ok": true,
          "why": "cry: согласная + y → *cried*."
         },
         {
          "t": "cryed",
          "why": "Перед y согласная (r) — y меняем: *cried*."
         },
         {
          "t": "cride",
          "why": "Такой формы нет: cry → *cried*."
         }
        ]
       }
      ],
      "why": "travelled (-l), planned (удвоение), enjoyed (гласная + y), cried (согласная + y)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни, когда удваиваем согласную и когда меняем y на i.",
   "items": [
    {
     "q": "Четыре глагола образуют прошлое по одному правилу, один — по другому. Найди его.",
     "cards": [
      {
       "t": "hug → hugged",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "chat → chatted",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "nod → nodded",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "visit → visited",
       "ok": true,
       "why": "Лишнее: в visit ударение на *первом* слоге — t не удваиваем."
      },
      {
       "t": "grab → grabbed",
       "why": "Одна гласная + одна согласная → удвоение."
      }
     ],
     "why": "hugged, chatted, nodded, grabbed — удвоение. В visit ударение на первом слоге, поэтому visited.",
     "retry": {
      "q": "Четыре глагола образуют прошлое по одному правилу, один — по другому. Найди его.",
      "cards": [
       {
        "t": "carry → carried",
        "why": "Согласная + y → ied."
       },
       {
        "t": "worry → worried",
        "why": "Согласная + y → ied."
       },
       {
        "t": "marry → married",
        "why": "Согласная + y → ied."
       },
       {
        "t": "pray → prayed",
        "ok": true,
        "why": "Лишнее: перед y *гласная* (a) — y остаётся, просто + ed."
       },
       {
        "t": "reply → replied",
        "why": "Согласная + y → ied."
       }
      ],
      "why": "carried, worried, married, replied — согласная + y → ied. В pray перед y гласная, поэтому prayed."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о вчерашнем дне",
   "say": "Перепиши предложение целиком, начиная с *Yesterday*.",
   "hint": "Глагол — в Past Simple. Проверь написание окончания.",
   "items": [
    {
     "src": "My brother and I chat online.",
     "task": "Начни с *Yesterday*.",
     "answers": [
      "Yesterday my brother and I chatted online."
     ],
     "why": "chat: одна гласная + одна согласная → *chatted*.",
     "wrong": [
      {
       "a": [
        "Yesterday my brother and I chated online."
       ],
       "why": "В chat t удваиваем: *chatted*."
      },
      {
       "a": [
        "Yesterday my brother and I chat online."
       ],
       "why": "Yesterday — прошлое: *chatted*."
      }
     ],
     "other": "Yesterday + my brother and I + chatted + online.",
     "retry": {
      "src": "Our neighbours argue loudly.",
      "task": "Начни с *Yesterday*.",
      "answers": [
       "Yesterday our neighbours argued loudly."
      ],
      "why": "argue кончается на -e → + d: *argued*.",
      "wrong": [
       {
        "a": [
         "Yesterday our neighbours argueed loudly."
        ],
        "why": "На -e добавляем только d: *argued*."
       },
       {
        "a": [
         "Yesterday our neighbours argue loudly."
        ],
        "why": "Yesterday — прошлое: *argued*."
       }
      ],
      "other": "Yesterday + our neighbours + argued + loudly."
     }
    },
    {
     "src": "Mum worries about Grandad.",
     "task": "Начни с *Yesterday*.",
     "answers": [
      "Yesterday Mum worried about Grandad."
     ],
     "why": "worry: согласная + y → *worried*.",
     "wrong": [
      {
       "a": [
        "Yesterday Mum worryed about Grandad."
       ],
       "why": "Перед y согласная — y меняем: *worried*."
      },
      {
       "a": [
        "Yesterday Mum worries about Grandad.",
        "Yesterday Mum worry about Grandad."
       ],
       "why": "Yesterday — прошлое: *worried*."
      }
     ],
     "other": "Yesterday + Mum + worried + about Grandad.",
     "retry": {
      "src": "The children obey their grandmother.",
      "task": "Начни с *Yesterday*.",
      "answers": [
       "Yesterday the children obeyed their grandmother."
      ],
      "why": "obey: гласная + y → y остаётся: *obeyed*.",
      "wrong": [
       {
        "a": [
         "Yesterday the children obeied their grandmother."
        ],
        "why": "Перед y гласная (e) — y не меняем: *obeyed*."
       },
       {
        "a": [
         "Yesterday the children obey their grandmother."
        ],
        "why": "Yesterday — прошлое: *obeyed*."
       }
      ],
      "other": "Yesterday + the children + obeyed + their grandmother."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждый глагол на -ed: нужно ли удвоение? меняется ли y?",
   "items": [
    {
     "task": "Нажми на все глаголы, написанные *с ошибкой*.",
     "text": "Last Saturday my aunt planed a surprise party for my uncle. We all stayed quiet in the dark. When he opened the door, we jumpped out and shouted. He was so happy that he cryed.",
     "ok": [
      4,
      24,
      34
     ],
     "notes": {
      "13": "*stayed* — верно: гласная + y, просто + ed.",
      "20": "*opened* — верно: ударение на первом слоге, не удваиваем.",
      "27": "*shouted* — верно: две гласные (ou), не удваиваем."
     },
     "why": "Ошибки: planed → planned (удвоение), jumpped → jumped (две согласные mp — не удваиваем), cryed → cried (согласная + y). stayed, opened, shouted написаны верно.",
     "retry": {
      "task": "Нажми на все глаголы, написанные *с ошибкой*.",
      "text": "My grandparents marryed fifty years ago. They travelled a lot and visitted many countries. Grandad always carryed the bags, and Grandma planned every trip.",
      "ok": [
       2,
       11,
       16
      ],
      "notes": {
       "7": "*travelled* — верно: l удваивается.",
       "21": "*planned* — верно: одна гласная + одна согласная → удвоение."
      },
      "why": "Ошибки: marryed → married, carryed → carried (согласная + y), visitted → visited (ударение на первом слоге). travelled и planned написаны верно."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши его правильно.",
   "hint": "Ошибка в написании окончания: -d после -e, удвоение или -ied.",
   "items": [
    {
     "s": "At the wedding my cousin danceed with everyone.",
     "bad": 5,
     "fix": [
      "danced"
     ],
     "why": "dance кончается на -e → только + d: *danced*.",
     "wrong": [
      {
       "a": [
        "dancd"
       ],
       "why": "Не теряй e: dance + d → *danced*."
      }
     ],
     "pick": {
      "2": "wedding — верно: «свадьба»."
     },
     "retry": {
      "s": "My best friend smileed and said hello.",
      "bad": 3,
      "fix": [
       "smiled"
      ],
      "why": "smile кончается на -e → только + d: *smiled*.",
      "wrong": [
       {
        "a": [
         "smild"
        ],
        "why": "Не теряй e: smile + d → *smiled*."
       }
      ],
      "pick": {
       "5": "said — верно: say → said."
      }
     }
    },
    {
     "s": "We shoped for presents for Mum's birthday.",
     "bad": 1,
     "fix": [
      "shopped"
     ],
     "why": "shop: одна гласная + одна согласная → p удваиваем: *shopped*.",
     "wrong": [
      {
       "a": [
        "shopd"
       ],
       "why": "Окончание пишем полностью, p удваиваем: *shopped*."
      }
     ],
     "pick": {
      "3": "presents — верно."
     },
     "retry": {
      "s": "Dad stoped the car outside Granny's house.",
      "bad": 1,
      "fix": [
       "stopped"
      ],
      "why": "stop: одна гласная + одна согласная → p удваиваем: *stopped*.",
      "wrong": [
       {
        "a": [
         "stopd"
        ],
        "why": "Окончание пишем полностью, p удваиваем: *stopped*."
       }
      ],
      "pick": {
       "4": "outside — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь, верно ли написана форма Past Simple.",
   "hint": "Одна гласная + одна согласная → удвоить (если ударение на этом слоге); -l → удвоить; согласная + y → ied; гласная + y → ed.",
   "items": [
    {
     "q": "Верно ли написан глагол?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "hug → hugged",
       "ok": true,
       "why": "u + g → удвоение. Верно.",
       "brief": "hugged — верно."
      },
      {
       "s": "obey → obeied",
       "ok": false,
       "why": "Перед y гласная — y не меняем: *obeyed*.",
       "brief": "Нужно: obeyed."
      },
      {
       "s": "open → openned",
       "ok": false,
       "why": "Ударение на первом слоге (O-pen) — не удваиваем: *opened*.",
       "brief": "Нужно: opened."
      },
      {
       "s": "cancel → cancelled",
       "ok": true,
       "why": "-l удваиваем. Верно.",
       "brief": "cancelled — верно."
      },
      {
       "s": "reply → replied",
       "ok": true,
       "why": "l + y → ied. Верно.",
       "brief": "replied — верно."
      }
     ],
     "why": "hugged — удвоение; obeyed — гласная + y; opened — без удвоения; cancelled — -l; replied — согласная + y.",
     "retry": {
      "q": "Верно ли написан глагол?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "pray → prayed",
        "ok": true,
        "why": "Перед y гласная — просто + ed. Верно.",
        "brief": "prayed — верно."
       },
       {
        "s": "admire → admireed",
        "ok": false,
        "why": "На -e — только d: *admired*.",
        "brief": "Нужно: admired."
       },
       {
        "s": "grab → grabbed",
        "ok": true,
        "why": "a + b → удвоение. Верно.",
        "brief": "grabbed — верно."
       },
       {
        "s": "copy → copyed",
        "ok": false,
        "why": "p + y — согласная перед y: *copied*.",
        "brief": "Нужно: copied."
       },
       {
        "s": "fix → fixxed",
        "ok": false,
        "why": "x никогда не удваиваем: *fixed*.",
        "brief": "Нужно: fixed."
       }
      ],
      "why": "prayed — гласная + y; admired — на -e; grabbed — удвоение; copied — согласная + y; fixed — x не удваиваем."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какое правило?",
   "say": "Соедини глагол с правилом, по которому пишется его прошедшая форма.",
   "hint": "Смотри на последние буквы глагола.",
   "items": [
    {
     "pairs": [
      {
       "l": "wave",
       "r": "+ d",
       "why": "На -e: *waved*."
      },
      {
       "l": "reply",
       "r": "y → ied",
       "why": "Согласная + y: *replied*."
      },
      {
       "l": "chat",
       "r": "удвоить t + ed",
       "why": "Одна гласная + одна согласная: *chatted*."
      },
      {
       "l": "stay",
       "r": "+ ed, y остаётся",
       "why": "Гласная + y: *stayed*."
      },
      {
       "l": "quarrel",
       "r": "удвоить l + ed",
       "why": "-l удваиваем: *quarrelled*."
      },
      {
       "l": "show",
       "r": "+ ed, w не удваиваем",
       "why": "w не удваиваем: *showed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "share",
        "r": "+ d",
        "why": "На -e: *shared*."
       },
       {
        "l": "marry",
        "r": "y → ied",
        "why": "Согласная + y: *married*."
       },
       {
        "l": "nod",
        "r": "удвоить d + ed",
        "why": "Одна гласная + одна согласная: *nodded*."
       },
       {
        "l": "annoy",
        "r": "+ ed, y остаётся",
        "why": "Гласная + y: *annoyed*."
       },
       {
        "l": "travel",
        "r": "удвоить l + ed",
        "why": "-l удваиваем: *travelled*."
       },
       {
        "l": "relax",
        "r": "+ ed, x не удваиваем",
        "why": "x не удваиваем: *relaxed*."
       }
      ]
     }
    }
   ]
  }
 ]
};
