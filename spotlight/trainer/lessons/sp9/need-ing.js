/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-need-ing",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "need + -ing: The windows need cleaning",
 "memo": {
  "rule": "Когда *с вещью* надо что-то сделать (помыть, покрасить, починить), после {p:need} ставим {o:-ing} или {o:to be + V3}. Когда *человек сам* должен что-то сделать — {b:need to + глагол}.",
  "table": {
   "head": [
    "Форма",
    "Кто делает",
    "Пример"
   ],
   "rows": [
    [
     "{b:need to}\n+ глагол",
     "*человек* сам",
     "I {b:need to clean} the windows.\nМне нужно помыть окна."
    ],
    [
     "{p:need}\n+ {o:-ing}",
     "*с вещью* надо что-то сделать",
     "The windows {p:need} {o:cleaning}.\nОкна нужно помыть."
    ],
    [
     "{p:need}\n{o:to be + V3}",
     "то же самое",
     "The windows {p:need} {o:to be cleaned}.\nОкна нужно помыть."
    ]
   ]
  },
  "tables": [
   {
    "title": "need, want, require + -ing",
    "head": [
     "Слово",
     "Как звучит",
     "Пример"
    ],
    "rows": [
     [
      "{p:need}",
      "обычное «нужно»",
      "The lawn needs {o:mowing}.\nГазон нужно подстричь."
     ],
     [
      "{p:want}",
      "разговорное, британское",
      "My car wants {o:washing}.\nМашину пора помыть."
     ],
     [
      "{p:require}",
      "официальное «требует»",
      "The roof requires {o:repairing}.\nКрыша требует ремонта."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The windows need to clean.",
    "good": "The windows need cleaning.",
    "why": "Окна сами себя не моют: *need -ing* или *need to be cleaned*."
   },
   {
    "bad": "I need tidying my room.",
    "good": "I need to tidy my room.",
    "why": "Делаю *я сам* — *need to + глагол*."
   },
   {
    "bad": "The grass needs being cut.",
    "good": "The grass needs cutting.",
    "why": "После need — просто *-ing* (или to be + V3)."
   }
  ],
  "remember": "Вещь + {p:need} {o:-ing} = вещь + {p:need} {o:to be + V3}: The car needs {o:washing} = The car needs {o:to be washed}.",
  "note": "*want + -ing* в смысле «требует» — разговорное, британское: My shoes want cleaning. Обычное «хотеть» — want to: I want to clean my shoes.",
  "examples": [
   {
    "en": "The grass is very long. It needs cutting.",
    "ru": "Трава очень длинная. Её нужно подстричь."
   },
   {
    "en": "Your shirt needs to be ironed.",
    "ru": "Твою рубашку нужно погладить."
   },
   {
    "en": "I need to do the washing-up before dinner.",
    "ru": "Мне нужно помыть посуду до ужина."
   },
   {
    "en": "This old fence wants painting.",
    "ru": "Этот старый забор пора покрасить."
   },
   {
    "en": "The house requires repairing after the storm.",
    "ru": "После бури дом требует ремонта."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Кто делает?",
   "hint": "С вещью надо что-то сделать — *need -ing*. Человек сам должен сделать — *need to + глагол*.",
   "items": [
    {
     "q": "The grass is very long. The lawn needs ___.",
     "opts": [
      {
       "t": "mowing",
       "ok": true,
       "why": "Газон сам себя не подстрижёт — с ним надо что-то сделать: *needs mowing*."
      },
      {
       "t": "to mow",
       "why": "*The lawn needs to mow* — как будто газон сам должен косить. С вещью надо что-то сделать — *needs mowing*."
      },
      {
       "t": "mow",
       "why": "После need нужна форма *-ing* (или to + глагол). Здесь газон надо подстричь — *mowing*."
      }
     ],
     "retry": {
      "q": "Look at this mess! The carpet needs ___.",
      "opts": [
       {
        "t": "hoovering",
        "ok": true,
        "why": "Ковёр сам себя не пропылесосит — с ним надо что-то сделать: *needs hoovering*."
       },
       {
        "t": "to hoover",
        "why": "*The carpet needs to hoover* — как будто ковёр сам должен пылесосить. С вещью — *needs hoovering*."
       },
       {
        "t": "hoover",
        "why": "После need нужна форма *-ing* (или to + глагол). Здесь ковёр надо пропылесосить — *hoovering*."
       }
      ]
     }
    },
    {
     "q": "Mum's coming home soon. I need ___ my room!",
     "opts": [
      {
       "t": "to tidy",
       "ok": true,
       "why": "Убираться буду *я сам* — *need to + глагол*: need to tidy."
      },
      {
       "t": "tidying",
       "why": "*I need tidying* — как будто меня самого надо прибрать. Делаю я сам — *need to tidy*."
      },
      {
       "t": "tidy",
       "why": "После need нужно *to*: *need to tidy*."
      }
     ],
     "retry": {
      "q": "It's very hot. We need ___ the plants every day.",
      "opts": [
       {
        "t": "to water",
        "ok": true,
        "why": "Поливать будем *мы сами* — *need to + глагол*: need to water."
       },
       {
        "t": "watering",
        "why": "*We need watering* — как будто нас самих надо поливать. Делаем мы — *need to water*."
       },
       {
        "t": "water",
        "why": "После need нужно *to*: *need to water*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Человек или вещь?",
   "hint": "Кто делает? Человек сам — *need to + глагол*. С вещью надо что-то сделать — *need -ing*.",
   "items": [
    {
     "cols": [
      "need to + глагол",
      "need + -ing"
     ],
     "cards": [
      {
       "t": "The fence needs … (paint).",
       "c": 1,
       "why": "С забором надо что-то сделать: needs *painting*."
      },
      {
       "t": "I need … (do) the ironing tonight.",
       "c": 0,
       "why": "Гладить буду я сам: need *to do*."
      },
      {
       "t": "The dog needs … (walk) twice a day.",
       "c": 1,
       "why": "С собакой надо гулять — делают с ней: needs *walking*."
      },
      {
       "t": "We need … (buy) a new sofa.",
       "c": 0,
       "why": "Покупать будем мы: need *to buy*."
      },
      {
       "t": "The kitchen floor needs … (wash).",
       "c": 1,
       "why": "Пол надо помыть: needs *washing*."
      },
      {
       "t": "Dad needs … (fix) the roof this weekend.",
       "c": 0,
       "why": "Чинить будет папа: needs *to fix*."
      }
     ],
     "why": "Делает человек — *need to + глагол*. С вещью (или животным) надо что-то сделать — *need -ing*.",
     "retry": {
      "cols": [
       "need to + глагол",
       "need + -ing"
      ],
      "cards": [
       {
        "t": "The windows need … (clean).",
        "c": 1,
        "why": "Окна надо помыть: need *cleaning*."
       },
       {
        "t": "Sam needs … (take out) the rubbish.",
        "c": 0,
        "why": "Выносить будет Сэм: needs *to take out*."
       },
       {
        "t": "My jacket needs … (repair).",
        "c": 1,
        "why": "Куртку надо починить: needs *repairing*."
       },
       {
        "t": "You need … (lay) the table for dinner.",
        "c": 0,
        "why": "Накрывать будешь ты: need *to lay*."
       },
       {
        "t": "The cat needs … (feed).",
        "c": 1,
        "why": "Кошку надо покормить: needs *feeding*."
       },
       {
        "t": "I need … (find) a new flat.",
        "c": 0,
        "why": "Искать буду я: need *to find*."
       }
      ],
      "why": "Делает человек — *need to + глагол*. С вещью (или животным) надо что-то сделать — *need -ing*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму",
   "hint": "С вещью надо что-то сделать: *need -ing* или *need to be + V3*. С *want* в этом значении — только *-ing*.",
   "items": [
    {
     "q": "My bike's brakes don't work. They need ___ (fix).",
     "answers": [
      "fixing",
      "to be fixed"
     ],
     "why": "Тормоза надо починить — с ними что-то делают: *need fixing* (или *need to be fixed*).",
     "wrong": [
      {
       "a": [
        "to fix"
       ],
       "why": "*They need to fix* — как будто тормоза сами должны чинить. Нужно *fixing* или *to be fixed*."
      },
      {
       "a": [
        "fix",
        "fixed",
        "be fixed"
       ],
       "why": "После need — *-ing* (fixing) или *to be + V3* (to be fixed)."
      }
     ],
     "other": "С тормозами надо что-то сделать — *-ing* или *to be + V3*.",
     "retry": {
      "q": "Your shirt is all creased. It needs ___ (iron).",
      "answers": [
       "ironing",
       "to be ironed"
      ],
      "why": "Рубашку надо погладить — с ней что-то делают: *needs ironing* (или *needs to be ironed*).",
      "wrong": [
       {
        "a": [
         "to iron"
        ],
        "why": "*It needs to iron* — как будто рубашка сама должна гладить. Нужно *ironing* или *to be ironed*."
       },
       {
        "a": [
         "iron",
         "ironed",
         "be ironed"
        ],
        "why": "После need — *-ing* (ironing) или *to be + V3* (to be ironed)."
       }
      ],
      "other": "С рубашкой надо что-то сделать — *-ing* или *to be + V3*."
     }
    },
    {
     "q": "This old car wants ___ (wash) — it's covered in mud!",
     "answers": [
      "washing"
     ],
     "why": "*want + -ing* — разговорное «пора, требует»: машину пора помыть — *wants washing*.",
     "wrong": [
      {
       "a": [
        "to wash"
       ],
       "why": "*wants to wash* — «хочет мыть». Машина сама ничего не хочет: *wants washing* — «её пора помыть»."
      },
      {
       "a": [
        "to be washed"
       ],
       "why": "С *want* в значении «требует» говорят только *-ing*: wants *washing*. «wants to be washed» звучит так, будто машина сама этого хочет."
      },
      {
       "a": [
        "wash",
        "washed"
       ],
       "why": "После want в этом значении — *-ing*: wants *washing*."
      }
     ],
     "other": "«Машину пора помыть» — want + *-ing*.",
     "retry": {
      "q": "These muddy boots want ___ (clean) before you come in.",
      "answers": [
       "cleaning"
      ],
      "why": "*want + -ing* — разговорное «пора, требует»: ботинки пора почистить — *want cleaning*.",
      "wrong": [
       {
        "a": [
         "to clean"
        ],
        "why": "*want to clean* — «хотят чистить». Ботинки сами ничего не хотят: *want cleaning* — «их пора почистить»."
       },
       {
        "a": [
         "to be cleaned"
        ],
        "why": "С *want* в значении «требует» говорят только *-ing*: want *cleaning*."
       },
       {
        "a": [
         "clean",
         "cleaned"
        ],
        "why": "После want в этом значении — *-ing*: want *cleaning*."
       }
      ],
      "other": "«Ботинки пора почистить» — want + *-ing*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый дом",
   "hint": "С вещью надо что-то сделать — *need -ing* / *need to be + V3*. Человек сам — *need to + глагол*.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Элла и Сэм осматривают старый дом, который купили их родители.",
     "lines": [
      {
       "who": 0,
       "t": "The house is lovely, but the walls need ___.",
       "opts": [
        {
         "t": "painting",
         "ok": true,
         "why": "Стены надо покрасить — с ними что-то делают: *need painting*."
        },
        {
         "t": "to paint",
         "why": "*The walls need to paint* — как будто стены сами должны красить. С вещью — *need painting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And look at the garden! The grass ___.",
       "opts": [
        {
         "t": "needs cutting",
         "ok": true,
         "why": "Траву надо подстричь — с ней что-то делают: *needs cutting*."
        },
        {
         "t": "needs to cut",
         "why": "*The grass needs to cut* — как будто трава сама должна косить. Нужно *needs cutting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, I'll do it. I ___ some exercise anyway!",
       "opts": [
        {
         "t": "need to get",
         "ok": true,
         "why": "Заниматься будет *сама Элла* — *need to + глагол*."
        },
        {
         "t": "need getting",
         "why": "*I need getting* — как будто с Эллой надо что-то сделать. Она сама — *need to get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! And the front door is very old. It ___.",
       "opts": [
        {
         "t": "needs to be replaced",
         "ok": true,
         "why": "Дверь надо заменить — с ней что-то делают: *needs to be replaced* (= needs replacing)."
        },
        {
         "t": "needs to replace",
         "why": "*It needs to replace* — как будто дверь сама должна что-то менять. Нужно *needs to be replaced*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Dad's car wants ___ after the long trip.",
       "opts": [
        {
         "t": "washing",
         "ok": true,
         "why": "*want + -ing* — «пора помыть»: *wants washing*."
        },
        {
         "t": "to wash",
         "why": "*wants to wash* — «хочет мыть». Машина ничего не хочет — её пора помыть: *wants washing*."
        }
       ]
      }
     ],
     "why": "С вещью — *need -ing*, *need to be + V3*, *want -ing*. Человек сам — *need to + глагол*.",
     "retry": {
      "names": [
       "Gran",
       "Max"
      ],
      "scene": "Макс приехал на выходные к бабушке в деревню и хочет помочь по хозяйству.",
      "lines": [
       {
        "who": 0,
        "t": "Max, the roof of the shed ___. It leaks when it rains.",
        "opts": [
         {
          "t": "needs repairing",
          "ok": true,
          "why": "Крышу надо починить — с ней что-то делают: *needs repairing*."
         },
         {
          "t": "needs to repair",
          "why": "*The roof needs to repair* — как будто крыша сама должна чинить. Нужно *needs repairing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Gran. But first I ___ some nails.",
        "opts": [
         {
          "t": "need to buy",
          "ok": true,
          "why": "Покупать будет *сам Макс* — *need to + глагол*."
         },
         {
          "t": "need buying",
          "why": "*I need buying* — как будто Макса надо купить. Он сам — *need to buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the hens ___ in the morning and evening.",
        "opts": [
         {
          "t": "need to be fed",
          "ok": true,
          "why": "Кур надо кормить — с ними что-то делают: *need to be fed* (= need feeding)."
         },
         {
          "t": "need to feed",
          "why": "*The hens need to feed* — как будто куры сами должны кормить. Нужно *need to be fed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No problem. What about the gate? It's making a terrible noise."
       },
       {
        "who": 0,
        "t": "Yes, it wants ___. There's some oil in the shed.",
        "opts": [
         {
          "t": "oiling",
          "ok": true,
          "why": "*want + -ing* — «пора смазать»: *wants oiling*."
         },
         {
          "t": "to oil",
          "why": "*wants to oil* — «хочет смазывать». Калитка ничего не хочет — её пора смазать: *wants oiling*."
         }
        ]
       }
      ],
      "why": "С вещью — *need -ing*, *need to be + V3*, *want -ing*. Человек сам — *need to + глагол*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*need -ing* = *need to be + V3*: The car needs washing = The car needs to be washed.",
   "items": [
    {
     "src": "The windows need to be cleaned.",
     "task": "Скажи то же самое с -ing: The windows need …",
     "answers": [
      "The windows need cleaning."
     ],
     "why": "*need to be cleaned* = *need cleaning*.",
     "wrong": [
      {
       "a": [
        "The windows need to clean."
       ],
       "why": "*need to clean* — как будто окна сами должны мыть. Нужно *need cleaning*."
      },
      {
       "a": [
        "The windows need being cleaned."
       ],
       "why": "*being* не нужно: просто *need cleaning*."
      }
     ],
     "other": "Начни так: The windows need … и поставь глагол в форму -ing.",
     "retry": {
      "src": "The carpets need to be hoovered.",
      "task": "Скажи то же самое с -ing: The carpets need …",
      "answers": [
       "The carpets need hoovering."
      ],
      "why": "*need to be hoovered* = *need hoovering*.",
      "wrong": [
       {
        "a": [
         "The carpets need to hoover."
        ],
        "why": "*need to hoover* — как будто ковры сами должны пылесосить. Нужно *need hoovering*."
       },
       {
        "a": [
         "The carpets need being hoovered."
        ],
        "why": "*being* не нужно: просто *need hoovering*."
       }
      ],
      "other": "Начни так: The carpets need … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "The roof needs repairing.",
     "task": "Скажи то же самое с to be: The roof needs …",
     "answers": [
      "The roof needs to be repaired."
     ],
     "why": "*needs repairing* = *needs to be repaired*: to be + V3.",
     "wrong": [
      {
       "a": [
        "The roof needs to repair."
       ],
       "why": "*needs to repair* — как будто крыша сама должна чинить. Нужно *to be repaired*."
      },
      {
       "a": [
        "The roof needs to be repair."
       ],
       "why": "После *to be* — V3: *repaired*."
      }
     ],
     "other": "Начни так: The roof needs to be … и поставь глагол в 3-ю форму.",
     "retry": {
      "src": "The fence needs painting.",
      "task": "Скажи то же самое с to be: The fence needs …",
      "answers": [
       "The fence needs to be painted."
      ],
      "why": "*needs painting* = *needs to be painted*: to be + V3.",
      "wrong": [
       {
        "a": [
         "The fence needs to paint."
        ],
        "why": "*needs to paint* — как будто забор сам должен красить. Нужно *to be painted*."
       },
       {
        "a": [
         "The fence needs to be paint."
        ],
        "why": "После *to be* — V3: *painted*."
       }
      ],
      "other": "Начни так: The fence needs to be … и поставь глагол в 3-ю форму."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Старый коттедж",
   "hint": "Ищи *need / want / require* + *-ing*: с вещью надо что-то сделать. *need to + глагол* — делает человек, это не отмечай.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают: *с вещью* нужно что-то сделать (форма -ing после need, want, require).",
     "text": "Our cottage is very old. The roof needs repairing and the windows need painting. I need to buy some paint tomorrow. The garden wants weeding too. Dad says we need to start this weekend!",
     "ok": [
      8,
      13,
      24
     ],
     "notes": {
      "17": "*I need to buy* — покупать буду я сам. Это не «с вещью надо что-то сделать».",
      "31": "*we need to start* — начнём мы сами. Это не «с вещью надо что-то сделать»."
     },
     "why": "needs *repairing*, need *painting*, wants *weeding* — с крышей, окнами и садом надо что-то сделать. need *to buy*, need *to start* — делают люди.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают: *с вещью* нужно что-то сделать (форма -ing после need, want, require).",
      "text": "Our flat is a mess after the party! The carpet needs hoovering and the dishes need washing. I need to call my friends for help. The old sofa requires cleaning too. We need to finish before Mum comes back.",
      "ok": [
       11,
       16,
       29
      ],
      "notes": {
       "20": "*I need to call* — звонить буду я сам. Это не «с вещью надо что-то сделать».",
       "34": "*we need to finish* — закончим мы сами. Это не «с вещью надо что-то сделать»."
      },
      "why": "needs *hoovering*, need *washing*, requires *cleaning* — с ковром, посудой и диваном надо что-то сделать. need *to call*, need *to finish* — делают люди."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*need -ing* — с вещью надо что-то сделать. *need to + глагол* — человек сам должен что-то сделать.",
   "items": [
    {
     "q": "В четырёх фразах что-то надо сделать *с вещью*. Какая фраза лишняя?",
     "cards": [
      {
       "t": "I need to wash my jeans.",
       "ok": true,
       "why": "*I need to wash* — мыть буду *я сам*: need to + глагол. Поэтому лишняя."
      },
      {
       "t": "The tap needs fixing.",
       "why": "С краном надо что-то сделать: needs *fixing*."
      },
      {
       "t": "My jeans need washing.",
       "why": "С джинсами надо что-то сделать: need *washing*."
      },
      {
       "t": "The walls need painting.",
       "why": "Со стенами надо что-то сделать: need *painting*."
      },
      {
       "t": "The bed needs making.",
       "why": "Кровать надо заправить: needs *making*."
      }
     ],
     "why": "*need -ing* — с вещью; *need to + глагол* — человек сам.",
     "retry": {
      "q": "В четырёх фразах человек *сам* должен что-то сделать. Какая фраза лишняя?",
      "cards": [
       {
        "t": "The plants need watering.",
        "ok": true,
        "why": "*need watering* — с цветами надо что-то сделать, а человек здесь сам ничего не делает. Поэтому лишняя."
       },
       {
        "t": "I need to water the plants.",
        "why": "Поливать буду я: need *to water*."
       },
       {
        "t": "We need to paint the fence.",
        "why": "Красить будем мы: need *to paint*."
       },
       {
        "t": "You need to make your bed.",
        "why": "Заправлять будешь ты: need *to make*."
       },
       {
        "t": "Kate needs to feed the cat.",
        "why": "Кормить будет Кейт: needs *to feed*."
       }
      ],
      "why": "*need to + глагол* — человек сам; *need -ing* — с вещью."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "С вещью надо что-то сделать: *need -ing* или *need to be + V3*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Эти старые окна нужно помыть до выходных.",
     "words": [
      "these",
      "old",
      "windows",
      "need",
      "cleaning",
      "before",
      "the",
      "weekend"
     ],
     "extra": [
      "to"
     ],
     "answer": "These old windows need cleaning before the weekend.",
     "why": "Окна сами себя не моют — с ними надо что-то сделать: *need cleaning*.",
     "extraWhy": {
      "to": "*need to cleaning* — так не говорят. С вещью — просто *need cleaning*."
     },
     "wrong": [
      {
       "a": "These old windows cleaning need before the weekend.",
       "why": "Сначала *need*, потом *cleaning*."
      }
     ],
     "other": "Начни с These old windows, потом need cleaning, а в конце — before the weekend.",
     "retry": {
      "ru": "Твой велосипед нужно починить до поездки.",
      "words": [
       "your",
       "bike",
       "needs",
       "repairing",
       "before",
       "the",
       "trip"
      ],
      "extra": [
       "to"
      ],
      "answer": "Your bike needs repairing before the trip.",
      "why": "Велосипед сам себя не починит — с ним надо что-то сделать: *needs repairing*.",
      "extraWhy": {
       "to": "*needs to repairing* — так не говорят. С вещью — просто *needs repairing*."
      },
      "wrong": [
       {
        "a": "Your bike repairing needs before the trip.",
        "why": "Сначала *needs*, потом *repairing*."
       }
      ],
      "other": "Начни с Your bike, потом needs repairing, а в конце — before the trip.",
      "alt": [
       "Before the trip, your bike needs repairing."
      ]
     },
     "alt": [
      "Before the weekend, these old windows need cleaning."
     ]
    },
    {
     "ru": "Все ковры в доме нужно пропылесосить.",
     "words": [
      "all",
      "the",
      "carpets",
      "in",
      "the",
      "house",
      "need",
      "to",
      "be",
      "hoovered"
     ],
     "extra": [
      "being"
     ],
     "answer": "All the carpets in the house need to be hoovered.",
     "why": "С коврами надо что-то сделать: *need to be + V3* — need to be hoovered.",
     "extraWhy": {
      "being": "*being* не нужно: *need to be hoovered* (или просто need hoovering)."
     },
     "wrong": [
      {
       "a": "All the carpets in the house to be need hoovered.",
       "why": "Сначала *need*, потом *to be* и V3."
      }
     ],
     "other": "Начни с All the carpets in the house, потом need to be hoovered.",
     "retry": {
      "ru": "Все рубашки в шкафу нужно погладить.",
      "words": [
       "all",
       "the",
       "shirts",
       "in",
       "the",
       "wardrobe",
       "need",
       "to",
       "be",
       "ironed"
      ],
      "extra": [
       "being"
      ],
      "answer": "All the shirts in the wardrobe need to be ironed.",
      "why": "С рубашками надо что-то сделать: *need to be + V3* — need to be ironed.",
      "extraWhy": {
       "being": "*being* не нужно: *need to be ironed* (или просто need ironing)."
      },
      "wrong": [
       {
        "a": "All the shirts in the wardrobe to be need ironed.",
        "why": "Сначала *need*, потом *to be* и V3."
       }
      ],
      "other": "Начни с All the shirts in the wardrobe, потом need to be ironed."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "С вещью: *need -ing*, *need to be + V3*, *want -ing*. Человек сам: *need to + глагол*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The bathroom needs cleaning.",
       "ok": true,
       "why": "Всё верно: с ванной надо что-то сделать — needs cleaning.",
       "brief": "С вещью — need -ing."
      },
      {
       "s": "The rubbish needs to take out.",
       "ok": false,
       "why": "Мусор сам себя не вынесет: needs *taking out* или needs *to be taken out*.",
       "brief": "С вещью — needs taking out."
      },
      {
       "s": "I need to clean my shoes.",
       "ok": true,
       "why": "Всё верно: чистить буду я сам — need to clean.",
       "brief": "Человек сам — need to."
      },
      {
       "s": "The car wants washing.",
       "ok": true,
       "why": "Всё верно: разговорное «машину пора помыть» — wants washing.",
       "brief": "want -ing — «пора»."
      },
      {
       "s": "We need painting the kitchen.",
       "ok": false,
       "why": "Красить будем мы сами: We need *to paint* the kitchen.",
       "brief": "Человек сам — need to paint."
      },
      {
       "s": "The old bridge requires repairing.",
       "ok": true,
       "why": "Всё верно: официальное «требует ремонта» — requires repairing.",
       "brief": "require -ing — «требует»."
      }
     ],
     "why": "С вещью — need -ing / need to be + V3 / want -ing / require -ing. Человек сам — need to + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The garden needs weeding.",
        "ok": true,
        "why": "Всё верно: с садом надо что-то сделать — needs weeding.",
        "brief": "С вещью — need -ing."
       },
       {
        "s": "My bike needs to repair.",
        "ok": false,
        "why": "Велосипед сам себя не чинит: needs *repairing* или needs *to be repaired*.",
        "brief": "С вещью — needs repairing."
       },
       {
        "s": "I need to do my homework.",
        "ok": true,
        "why": "Всё верно: делать буду я сам — need to do.",
        "brief": "Человек сам — need to."
       },
       {
        "s": "These trousers want ironing.",
        "ok": true,
        "why": "Всё верно: разговорное «брюки пора погладить» — want ironing.",
        "brief": "want -ing — «пора»."
       },
       {
        "s": "Tom needs feeding his dog.",
        "ok": false,
        "why": "Кормить будет сам Том: Tom needs *to feed* his dog.",
        "brief": "Человек сам — need to feed."
       },
       {
        "s": "The curtains need to be washed.",
        "ok": true,
        "why": "Всё верно: need to be washed = need washing.",
        "brief": "need to be + V3 — тоже можно."
       }
      ],
      "why": "С вещью — need -ing / need to be + V3 / want -ing. Человек сам — need to + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Кто делает? С вещью — *-ing* (или to be + V3). Человек сам — *to + глагол*.",
   "items": [
    {
     "s": "My trainers are really dirty. They need clean.",
     "bad": 7,
     "fix": [
      "cleaning",
      "to be cleaned"
     ],
     "why": "С кроссовками надо что-то сделать: need *cleaning* (или *to be cleaned*).",
     "wrong": [
      {
       "a": [
        "to clean"
       ],
       "why": "*They need to clean* — как будто кроссовки сами должны чистить. Нужно *cleaning*."
      }
     ],
     "pick": {
      "6": "*need* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "The kitchen tap is dripping. It needs fix.",
      "bad": 7,
      "fix": [
       "fixing",
       "to be fixed"
      ],
      "why": "С краном надо что-то сделать: needs *fixing* (или *to be fixed*).",
      "wrong": [
       {
        "a": [
         "to fix"
        ],
        "why": "*It needs to fix* — как будто кран сам должен чинить. Нужно *fixing*."
       }
      ],
      "pick": {
       "6": "*needs* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "It's late, and I still need tidying my room.",
     "bad": 6,
     "fix": [
      "to tidy"
     ],
     "why": "Убираться буду я сам — need *to tidy*.",
     "wrong": [
      {
       "a": [
        "tidy"
       ],
       "why": "После need, когда делает человек, нужно *to*: need *to tidy*."
      }
     ],
     "pick": {
      "5": "*need* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Our curtains are old, so we need buying new ones.",
      "bad": 7,
      "fix": [
       "to buy"
      ],
      "why": "Покупать будем мы сами — need *to buy*.",
      "wrong": [
       {
        "a": [
         "buy"
        ],
        "why": "После need, когда делает человек, нужно *to*: need *to buy*."
       }
      ],
      "pick": {
       "6": "*need* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ]
};
