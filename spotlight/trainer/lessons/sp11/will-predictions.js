/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-will-predictions",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future Simple (will)",
 "title": "will: предсказания и решения в момент речи",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*will* + глагол — когда *предсказываешь* (думаешь, что так будет, но точно не знаешь) и когда *решаешь прямо сейчас*, в момент разговора.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Мнение\n{p:I think}\n{p:I believe}\n{p:I expect}\n{p:I imagine}",
     "{p:I think} Gran {b:will} love the flowers.\nДумаю, бабушке понравятся цветы."
    ],
    [
     "Уверенность\n{p:I'm sure}",
     "{p:I'm sure} you{b:'ll} get on well.\nУверена, вы поладите."
    ],
    [
     "Догадка\n{p:probably}\n{p:perhaps}",
     "They{b:'ll} {p:probably} come late.\nОни, наверное, придут поздно."
    ],
    [
     "Решение\nпрямо сейчас",
     "The baby's crying. I{b:'ll} go.\nМалыш плачет. Я подойду.\n(не планировал(а) заранее)"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I think they get married next year.",
    "good": "I think they'll get married next year.",
    "why": "Предсказание о будущем — *will* + глагол."
   },
   {
    "bad": "She'll be probably late.",
    "good": "She'll probably be late.",
    "why": "*probably* — между will и глаголом."
   },
   {
    "bad": "Someone's at the door. I get it.",
    "good": "Someone's at the door. I'll get it.",
    "why": "Решил(а) прямо сейчас — *I'll*."
   }
  ],
  "remember": "Решил(а) *прямо сейчас*, а не заранее — {b:I'll} + глагол: I{b:'ll} get it. I{b:'ll} call him.",
  "note": "probably — после will: He'll probably call. Perhaps — в начале: Perhaps he'll call. После will — глагол без to, без -s и без -ing.",
  "examples": [
   {
    "en": "I expect my cousins will stay with us in the summer.",
    "ru": "Думаю, летом у нас погостят двоюродные братья."
   },
   {
    "en": "I imagine Grandad will tell his old stories again.",
    "ru": "Думаю, дедушка опять будет рассказывать свои старые истории."
   },
   {
    "en": "Perhaps Kate will make up with her sister.",
    "ru": "Возможно, Кейт помирится с сестрой."
   },
   {
    "en": "You look tired. I'll make you a cup of tea.",
    "ru": "Ты выглядишь усталой. Я сделаю тебе чаю."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Предсказание или решение?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Предсказание — мнение или догадка о будущем (I think, I'm sure, probably…). Решение в момент речи — что-то случилось, и ты сразу решаешь, что сделаешь.",
   "items": [
    {
     "cols": [
      "Предсказание",
      "Решение в момент речи"
     ],
     "why": "I think / I'm sure / probably + will — предсказание. I'll + глагол в ответ на то, что случилось сейчас, — решение в момент речи.",
     "cards": [
      {
       "t": "I think Jack will be a great dad.",
       "c": 0,
       "why": "*I think… will be* — мнение о будущем."
      },
      {
       "t": "Your bag looks heavy. I'll carry it.",
       "c": 1,
       "why": "Увидел(а) тяжёлую сумку — и сразу решил(а): *I'll carry*."
      },
      {
       "t": "My sister will probably call tonight.",
       "c": 0,
       "why": "*will probably call* — догадка о будущем."
      },
      {
       "t": "The baby's crying. I'll pick her up.",
       "c": 1,
       "why": "Малыш заплакал — решение прямо сейчас: *I'll pick her up*."
      },
      {
       "t": "I'm sure Grandma will enjoy the party.",
       "c": 0,
       "why": "*I'm sure… will enjoy* — уверенное предсказание."
      },
      {
       "t": "We've run out of milk. I'll get some.",
       "c": 1,
       "why": "Молоко кончилось — сразу решаешь: *I'll get some*."
      }
     ],
     "retry": {
      "cols": [
       "Предсказание",
       "Решение в момент речи"
      ],
      "why": "I believe / I expect / perhaps + will — предсказание. I'll + глагол в ответ на то, что случилось сейчас, — решение в момент речи.",
      "cards": [
       {
        "t": "I believe they'll stay friends for life.",
        "c": 0,
        "why": "*I believe… they'll stay* — мнение о будущем."
       },
       {
        "t": "Oh, it's Tom on the phone. I'll answer it.",
        "c": 1,
        "why": "Звонит Том — решаешь прямо сейчас: *I'll answer*."
       },
       {
        "t": "Perhaps my parents will buy a bigger house.",
        "c": 0,
        "why": "*Perhaps… will buy* — догадка."
       },
       {
        "t": "Your glass is empty. I'll get you some juice.",
        "c": 1,
        "why": "Увидел(а) пустой стакан — сразу решил(а): *I'll get*."
       },
       {
        "t": "I expect Uncle Bob will be late again.",
        "c": 0,
        "why": "*I expect… will be* — предсказание."
       },
       {
        "t": "It's getting dark. I'll turn on the lights.",
        "c": 1,
        "why": "Темнеет — решение прямо сейчас: *I'll turn on*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Мнение о будущем и решение прямо сейчас — *will* + глагол. *probably* стоит между will и глаголом.",
   "items": [
    {
     "q": "Don't worry about meeting my parents. I'm sure they ___ you.",
     "opts": [
      {
       "t": "will like",
       "ok": true,
       "why": "Уверенное предсказание: *I'm sure they will like you*."
      },
      {
       "t": "like",
       "why": "*they like* — о том, что бывает вообще. Знакомство впереди — *will like*."
      },
      {
       "t": "are liking",
       "why": "like обычно не ставят в форму -ing, и это прогноз: *will like*."
      }
     ],
     "retry": {
      "q": "Ben is so kind and patient. I think he ___ a great teacher one day.",
      "opts": [
       {
        "t": "will be",
        "ok": true,
        "why": "Мнение о будущем (one day): *I think he will be…*"
       },
       {
        "t": "is",
        "why": "*is* — о том, что сейчас. А «когда-нибудь» — это будущее: *will be*."
       },
       {
        "t": "will is",
        "why": "После will — начальная форма *be*: will be."
       }
      ]
     }
    },
    {
     "q": "I can't open this jar! — Give it to me. ___ it.",
     "opts": [
      {
       "t": "I'll open",
       "ok": true,
       "why": "Решение в момент речи: друг не может открыть банку — *I'll open it*."
      },
      {
       "t": "I open",
       "why": "*I open* — о том, что бывает обычно. Решаешь прямо сейчас — *I'll open*."
      },
      {
       "t": "I opened",
       "why": "*I opened* — о прошлом. Ты только собираешься открыть: *I'll open*."
      }
     ],
     "retry": {
      "q": "There's someone at the door! — OK, ___ it.",
      "opts": [
       {
        "t": "I'll get",
        "ok": true,
        "why": "Решение в момент речи: позвонили в дверь — *I'll get it*."
       },
       {
        "t": "I get",
        "why": "*I get* — о том, что бывает обычно. Решаешь прямо сейчас — *I'll get*."
       },
       {
        "t": "I got",
        "why": "*I got* — о прошлом. Ты только собираешься открыть: *I'll get it*."
       }
      ]
     }
    },
    {
     "q": "My brother never remembers dates. He ___ forget my birthday again.",
     "opts": [
      {
       "t": "will probably",
       "ok": true,
       "why": "Догадка о будущем: *will probably forget* — probably между will и глаголом."
      },
      {
       "t": "probably",
       "why": "Без will это не о будущем: *will probably forget*."
      },
      {
       "t": "will probably to",
       "why": "После will — глагол без to: *will probably forget*."
      }
     ],
     "retry": {
      "q": "The roads are very busy today. Our relatives ___ arrive late.",
      "opts": [
       {
        "t": "will probably",
        "ok": true,
        "why": "Догадка о будущем: *will probably arrive* — probably между will и глаголом."
       },
       {
        "t": "probably",
        "why": "Без will это не о будущем: *will probably arrive*."
       },
       {
        "t": "will probably to",
        "why": "После will — глагол без to: *will probably arrive*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова-сигналы",
   "hint": "Ищи слова мнения и догадки: *think, believe, expect, imagine, sure, probably, perhaps*. Само will отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на слова, которые показывают, что это мнение или догадка о будущем.",
     "text": "Emma: I think my brother will love his new school. I'm sure he'll make friends quickly. Perhaps he'll even join the football team.",
     "ok": [
      2,
      11,
      16
     ],
     "notes": {
      "2": "think — «думаю»: мнение о будущем.",
      "11": "sure — «уверена»: уверенное предсказание.",
      "16": "Perhaps — «возможно»: догадка.",
      "5": "will — сама форма будущего. Отметить нужно слово мнения рядом.",
      "12": "he'll — сама форма будущего. Отметить нужно слово мнения.",
      "17": "he'll — сама форма будущего. Отметить нужно слово догадки.",
      "10": "I'm — часть фразы I'm sure; отметить нужно sure."
     },
     "why": "Слова *think, sure, perhaps* показывают, что Эмма предсказывает будущее, а не знает точно.",
     "retry": {
      "task": "Нажми на слова, которые показывают, что это мнение или догадка о будущем.",
      "text": "Gran: I expect the whole family will come to our anniversary party. Your uncle will probably bring his guitar. I imagine it'll be a lovely evening.",
      "ok": [
       2,
       15,
       20
      ],
      "notes": {
       "2": "expect — «думаю, ожидаю»: мнение о будущем.",
       "15": "probably — «наверное»: догадка.",
       "20": "imagine — «думаю, полагаю»: мнение о будущем.",
       "6": "will — сама форма будущего. Отметить нужно слово мнения.",
       "14": "will — сама форма будущего. Отметить нужно слово догадки рядом.",
       "21": "it'll — сама форма будущего. Отметить нужно слово мнения."
      },
      "why": "Слова *expect, probably, imagine* показывают, что бабушка предсказывает будущее."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму 'll тоже засчитаем.",
   "hint": "Мнение о будущем и решение прямо сейчас — *will* + глагол в начальной форме.",
   "items": [
    {
     "q": "I believe you and Leo ___ (be) best friends for ever.",
     "answers": [
      "will be"
     ],
     "why": "Мнение о будущем: *I believe… will be*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*are* — о том, что сейчас. Здесь мнение о будущем — *will be*."
      },
      {
       "a": [
        "will are",
        "will to be",
        "will being"
       ],
       "why": "После will — начальная форма без to: *will be*."
      }
     ],
     "other": "Нужно will + be.",
     "retry": {
      "q": "I expect my grandparents ___ (visit) us at Christmas.",
      "answers": [
       "will visit"
      ],
      "why": "Предположение о будущем: *I expect… will visit*.",
      "wrong": [
       {
        "a": [
         "visit"
        ],
        "why": "Без will это о том, что бывает обычно. Предположение о будущем — *will visit*."
       },
       {
        "a": [
         "will visits",
         "will to visit",
         "will visiting"
        ],
        "why": "После will — глагол без -s, без to и без -ing: *will visit*."
       },
       {
        "a": [
         "are visiting"
        ],
        "why": "*are visiting* — когда уже договорились. Здесь ты только предполагаешь: *will visit*."
       }
      ],
      "other": "Нужно will + visit."
     }
    },
    {
     "q": "Your hands are full. I ___ (open) the door for you.",
     "answers": [
      "'ll open",
      "will open"
     ],
     "why": "Решение в момент речи: увидел(а), что руки заняты, — *I'll open*.",
     "wrong": [
      {
       "a": [
        "open"
       ],
       "why": "*I open* — о том, что бывает обычно. Решаешь прямо сейчас — *I'll open*."
      },
      {
       "a": [
        "am opening",
        "'m opening"
       ],
       "why": "Так говорят, если уже открываешь. А ты только что решил(а): *I'll open*."
      },
      {
       "a": [
        "'ll opens",
        "will opens",
        "'ll to open",
        "will to open"
       ],
       "why": "После will — глагол без -s и без to: *'ll open*."
      }
     ],
     "other": "Нужно 'll (will) + open.",
     "retry": {
      "q": "I'm cold. I ___ (put) on my jumper.",
      "answers": [
       "'ll put",
       "will put"
      ],
      "why": "Решение в момент речи: замёрз(ла) — *I'll put on*.",
      "wrong": [
       {
        "a": [
         "put"
        ],
        "why": "*I put* — привычка или прошлое. Решаешь прямо сейчас — *I'll put*."
       },
       {
        "a": [
         "am putting",
         "'m putting"
        ],
        "why": "Так говорят, если уже надеваешь. А ты только что решил(а): *I'll put*."
       },
       {
        "a": [
         "'ll puts",
         "will puts",
         "'ll to put",
         "will to put"
        ],
        "why": "После will — глагол без -s и без to: *'ll put*."
       }
      ],
      "other": "Нужно 'll (will) + put."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подарок родителям",
   "hint": "Решаешь прямо сейчас — *I'll* + глагол. Мнение или уверенность о будущем — *I think / I'm sure* + will. probably — между will и глаголом.",
   "items": [
    {
     "names": [
      "Mia",
      "Dan"
     ],
     "scene": "Мия и Дэн готовят подарок к годовщине свадьбы родителей.",
     "lines": [
      {
       "who": 0,
       "t": "Mum and Dad's anniversary is on Saturday. What can we give them?"
      },
      {
       "who": 1,
       "t": "Let's make a photo album. I think ___ it.",
       "opts": [
        {
         "t": "they'll love",
         "ok": true,
         "why": "Мнение о будущем: *I think they'll love it*."
        },
        {
         "t": "they love",
         "why": "*they love* — о том, что вообще. Подарок ещё впереди — *they'll love*."
        },
        {
         "t": "they're loving",
         "why": "love обычно не ставят в -ing, и это прогноз: *they'll love*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great idea! But we haven't got any glue."
      },
      {
       "who": 1,
       "t": "No problem. ___ some after school.",
       "opts": [
        {
         "t": "I'll buy",
         "ok": true,
         "why": "Дэн решает прямо сейчас: *I'll buy some*."
        },
        {
         "t": "I buy",
         "why": "*I buy* — о том, что бывает обычно. Решение сейчас — *I'll buy*."
        },
        {
         "t": "I bought",
         "why": "*I bought* — о прошлом. Дэн только собирается купить: *I'll buy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And old photos? Shall we ask Gran?"
      },
      {
       "who": 1,
       "t": "Yes! ___ have lots of them.",
       "opts": [
        {
         "t": "She'll probably",
         "ok": true,
         "why": "Догадка: *She'll probably have* — probably между 'll и глаголом."
        },
        {
         "t": "She'll be probably",
         "why": "be тут лишнее, а probably ставят между will и глаголом: *She'll probably have*."
        },
        {
         "t": "She probably",
         "why": "Без will это не о будущем, да и she have так не говорят: *She'll probably have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I'm sure ___ a wonderful present!",
       "opts": [
        {
         "t": "it'll be",
         "ok": true,
         "why": "Уверенное предсказание: *I'm sure it'll be…*"
        },
        {
         "t": "it's",
         "why": "*it's* — о том, что сейчас. Подарок ещё не готов: *it'll be*."
        },
        {
         "t": "it'll is",
         "why": "После 'll — начальная форма *be*: it'll be."
        }
       ]
      }
     ],
     "why": "they'll love, she'll probably have, it'll be — предсказания; I'll buy — решение в момент речи.",
     "retry": {
      "names": [
       "Josh",
       "Amy"
      ],
      "scene": "Джош и Эми собираются на свадьбу двоюродной сестры.",
      "lines": [
       {
        "who": 1,
        "t": "Our cousin's wedding is tomorrow! Are you excited?"
       },
       {
        "who": 0,
        "t": "Yes! I'm sure ___ a beautiful day.",
        "opts": [
         {
          "t": "it'll be",
          "ok": true,
          "why": "Уверенное предсказание: *I'm sure it'll be…*"
         },
         {
          "t": "it's",
          "why": "*it's* — о том, что сейчас. Свадьба завтра: *it'll be*."
         },
         {
          "t": "it'll being",
          "why": "После 'll — без -ing: *it'll be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no, my dress needs ironing!"
       },
       {
        "who": 0,
        "t": "Give it to me. ___ it for you.",
        "opts": [
         {
          "t": "I'll iron",
          "ok": true,
          "why": "Джош решает прямо сейчас: *I'll iron it*."
         },
         {
          "t": "I iron",
          "why": "*I iron* — о том, что бывает обычно. Решение сейчас — *I'll iron*."
         },
         {
          "t": "I ironed",
          "why": "*I ironed* — о прошлом. Джош только собирается погладить: *I'll iron*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! Do you think Aunt Sue will cry?"
       },
       {
        "who": 0,
        "t": "___ cry all day!",
        "opts": [
         {
          "t": "She'll probably",
          "ok": true,
          "why": "Догадка: *She'll probably cry* — probably между 'll и глаголом."
         },
         {
          "t": "She'll be probably",
          "why": "be тут лишнее, а probably ставят между will и глаголом: *She'll probably cry*."
         },
         {
          "t": "She probably",
          "why": "Без will это не о будущем, да и she cry так не говорят: *She'll probably cry*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! And I think ___ all night!",
        "opts": [
         {
          "t": "we'll dance",
          "ok": true,
          "why": "Мнение о будущем: *I think we'll dance…*"
         },
         {
          "t": "we dance",
          "why": "*we dance* — о том, что бывает обычно. Свадьба завтра — *we'll dance*."
         },
         {
          "t": "we'll dancing",
          "why": "После 'll — без -ing: *we'll dance*."
         }
        ]
       }
      ],
      "why": "it'll be, she'll probably cry, we'll dance — предсказания; I'll iron — решение в момент речи."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Реши прямо сейчас",
   "say": "Подбери к каждой фразе подходящий ответ.",
   "hint": "Что-то случилось — и ты сразу решаешь, что сделаешь: *I'll* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "I can't reach the top shelf.",
       "r": "I'll get it for you.",
       "why": "Не дотянуться до полки — сразу решаешь помочь: *I'll get it*."
      },
      {
       "l": "My little brother is bored.",
       "r": "I'll play a game with him.",
       "why": "Брату скучно — решаешь поиграть: *I'll play*."
      },
      {
       "l": "Mum's got a terrible headache.",
       "r": "I'll make dinner tonight.",
       "why": "Маме плохо — решаешь приготовить ужин: *I'll make*."
      },
      {
       "l": "Dad's car won't start.",
       "r": "I'll phone the garage.",
       "why": "Машина не заводится — решаешь позвонить в автосервис: *I'll phone*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "This box is really heavy.",
        "r": "I'll help you carry it.",
        "why": "Коробка тяжёлая — сразу решаешь помочь: *I'll help*."
       },
       {
        "l": "The cat is hungry.",
        "r": "I'll feed her.",
        "why": "Кошка голодная — решаешь покормить: *I'll feed*."
       },
       {
        "l": "I don't know the way to Aunt Mary's.",
        "r": "I'll show you on the map.",
        "why": "Друг не знает дорогу — решаешь показать: *I'll show*."
       },
       {
        "l": "There's no bread for breakfast.",
        "r": "I'll go to the shop.",
        "why": "Хлеба нет — решаешь сходить в магазин: *I'll go*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Сделай так, как сказано в задании.",
   "hint": "probably — между will и глаголом. Решение в момент речи — *I'll* + глагол.",
   "items": [
    {
     "src": "My sister will get married next year. (probably)",
     "task": "Вставь *probably* на правильное место.",
     "answers": [
      "My sister will probably get married next year.",
      "My sister probably will get married next year."
     ],
     "why": "*probably* ставят между will и глаголом: will probably get married.",
     "wrong": [
      {
       "a": [
        "My sister will get married probably next year.",
        "My sister will get probably married next year."
       ],
       "why": "*probably* — сразу после will, перед глаголом: will *probably* get married."
      },
      {
       "a": [
        "My sister probably gets married next year.",
        "My sister probably get married next year."
       ],
       "why": "Без will это не прогноз о будущем. Нужно *will probably get married*."
      }
     ],
     "other": "Схема: My sister will probably get married next year.",
     "retry": {
      "src": "Our grandparents will move to the seaside. (probably)",
      "task": "Вставь *probably* на правильное место.",
      "answers": [
       "Our grandparents will probably move to the seaside.",
       "Our grandparents probably will move to the seaside."
      ],
      "why": "*probably* ставят между will и глаголом: will probably move.",
      "wrong": [
       {
        "a": [
         "Our grandparents will move probably to the seaside."
        ],
        "why": "*probably* — сразу после will, перед глаголом: will *probably* move."
       },
       {
        "a": [
         "Our grandparents probably move to the seaside.",
         "Our grandparents probably moves to the seaside."
        ],
        "why": "Без will это не прогноз о будущем. Нужно *will probably move*."
       }
      ],
      "other": "Схема: Our grandparents will probably move to the seaside."
     }
    },
    {
     "src": "Shop assistant: Which card would you like for your grandmother? (Ты выбираешь прямо сейчас: the one with roses.)",
     "task": "Ответь с *I'll take…*",
     "answers": [
      "I'll take the one with roses.",
      "I will take the one with roses.",
      "I'll take the one with roses, please.",
      "I will take the one with roses, please."
     ],
     "why": "Решение в момент речи: выбрал(а) открытку прямо в магазине — *I'll take*.",
     "wrong": [
      {
       "a": [
        "I take the one with roses.",
        "I take the one with roses, please."
       ],
       "why": "*I take* — о том, что бывает обычно. Решаешь сейчас — *I'll take*."
      },
      {
       "a": [
        "I'll to take the one with roses.",
        "I'll taking the one with roses.",
        "I'll takes the one with roses."
       ],
       "why": "После 'll — глагол в начальной форме: *I'll take*."
      }
     ],
     "other": "Схема: I'll take the one with roses.",
     "retry": {
      "src": "Waiter: What would you like to drink? (Ты решаешь прямо сейчас: an orange juice.)",
      "task": "Ответь с *I'll have…*",
      "answers": [
       "I'll have an orange juice.",
       "I will have an orange juice.",
       "I'll have an orange juice, please.",
       "I will have an orange juice, please."
      ],
      "why": "Решение в момент речи: выбрал(а) напиток прямо в кафе — *I'll have*.",
      "wrong": [
       {
        "a": [
         "I have an orange juice.",
         "I have an orange juice, please."
        ],
        "why": "*I have* — о том, что бывает обычно. Решаешь сейчас — *I'll have*."
       },
       {
        "a": [
         "I'll to have an orange juice.",
         "I'll having an orange juice.",
         "I'll has an orange juice."
        ],
        "why": "После 'll — глагол в начальной форме: *I'll have*."
       }
      ],
      "other": "Схема: I'll have an orange juice."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Предсказание — мнение или догадка о будущем. Решение в момент речи — реакция на то, что происходит прямо сейчас.",
   "items": [
    {
     "q": "Четыре фразы — предсказания, одна — решение в момент речи. Найди её.",
     "cards": [
      {
       "t": "I think Max will forgive his brother.",
       "why": "Предсказание: *I think… will forgive*."
      },
      {
       "t": "They'll probably get on well.",
       "why": "Предсказание: *will probably get on* — догадка."
      },
      {
       "t": "I imagine Dad will be angry.",
       "why": "Предсказание: *I imagine… will be*."
      },
      {
       "t": "You're shivering! I'll close the window.",
       "ok": true,
       "why": "Это решение прямо сейчас: увидел(а), что друг дрожит, — *I'll close*. Остальные — предсказания."
      },
      {
       "t": "I expect Jane will phone soon.",
       "why": "Предсказание: *I expect… will phone*."
      }
     ],
     "why": "I think / I imagine / I expect / probably + will — предсказания. I'll + глагол в ответ на ситуацию — решение в момент речи.",
     "retry": {
      "q": "Четыре фразы — предсказания, одна — решение в момент речи. Найди её.",
      "cards": [
       {
        "t": "I believe she'll be a caring mother.",
        "why": "Предсказание: *I believe she'll be*."
       },
       {
        "t": "Perhaps the twins will become doctors like their mum.",
        "why": "Предсказание: *Perhaps… will become* — догадка."
       },
       {
        "t": "I'm sure you'll like my new friend.",
        "why": "Предсказание: *I'm sure you'll like*."
       },
       {
        "t": "You've cut your finger! I'll get a plaster.",
        "ok": true,
        "why": "Это решение прямо сейчас: увидел(а) порез — *I'll get a plaster*. Остальные — предсказания."
       },
       {
        "t": "My aunt will probably bring a cake.",
        "why": "Предсказание: *will probably bring* — догадка."
       }
      ],
      "why": "I believe / perhaps / I'm sure / probably + will — предсказания. I'll + глагол в ответ на ситуацию — решение в момент речи."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will — начальная форма глагола. Решение в момент речи — *I'll*, а не просто I.",
   "items": [
    {
     "s": "I'm sure your parents will understands you.",
     "bad": 5,
     "fix": [
      "understand"
     ],
     "why": "После will -s не ставят: will *understand*.",
     "wrong": [
      {
       "a": [
        "understanding",
        "understood"
       ],
       "why": "После will — начальная форма: *understand*."
      }
     ],
     "pick": {
      "1": "*sure* на месте: это уверенное предсказание.",
      "4": "*will* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "I think Lily will invites all her cousins.",
      "bad": 4,
      "fix": [
       "invite"
      ],
      "why": "После will -s не ставят: will *invite*.",
      "wrong": [
       {
        "a": [
         "inviting",
         "invited"
        ],
        "why": "После will — начальная форма: *invite*."
       }
      ],
      "pick": {
       "1": "*think* на месте: это мнение о будущем.",
       "3": "*will* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "You look hungry. I make you a sandwich.",
     "bad": 3,
     "fix": [
      "I'll",
      "I will"
     ],
     "why": "Решение в момент речи: *I'll make* you a sandwich.",
     "wrong": [
      {
       "a": [
        "I'm"
       ],
       "why": "*I'm make* — так не говорят. Решение сейчас — *I'll*."
      }
     ],
     "pick": {
      "4": "*make* на месте — не хватает will перед ним: I'll make.",
      "1": "*look* на месте: ты выглядишь голодным прямо сейчас."
     },
     "retry": {
      "s": "The baby's crying. I go and check on her.",
      "bad": 3,
      "fix": [
       "I'll",
       "I will"
      ],
      "why": "Решение в момент речи: *I'll go* and check on her.",
      "wrong": [
       {
        "a": [
         "I'm"
        ],
        "why": "*I'm go* — так не говорят. Решение сейчас — *I'll*."
       }
      ],
      "pick": {
       "4": "*go* на месте — не хватает will перед ним: I'll go.",
       "2": "*crying* на месте: малыш плачет прямо сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I think / I'm sure + кто + will + глагол. probably — между will и глаголом.",
   "items": [
    {
     "ru": "Я думаю, они завтра помирятся.",
     "words": [
      "I",
      "think",
      "they'll",
      "make",
      "up",
      "tomorrow"
     ],
     "extra": [
      "makes"
     ],
     "answer": "I think they'll make up tomorrow.",
     "alt": [
      "I think tomorrow they'll make up."
     ],
     "why": "Мнение о будущем: *I think they'll make up…*",
     "extraWhy": {
      "makes": "После 'll -s не ставят: they'll *make* up."
     },
     "wrong": [
      {
       "a": "They'll make up I think tomorrow.",
       "why": "Начни с мнения: *I think they'll make up…*"
      }
     ],
     "other": "Начни с I think they'll…",
     "retry": {
      "ru": "Я уверена, что бабушка испечёт свой знаменитый пирог.",
      "words": [
       "I'm",
       "sure",
       "Gran",
       "will",
       "bake",
       "her",
       "famous",
       "pie"
      ],
      "extra": [
       "bakes"
      ],
      "answer": "I'm sure Gran will bake her famous pie.",
      "why": "Уверенное предсказание: *I'm sure Gran will bake…*",
      "extraWhy": {
       "bakes": "После will -s не ставят: will *bake*."
      },
      "wrong": [
       {
        "a": "Gran will bake I'm sure her famous pie.",
        "why": "Начни с мнения: *I'm sure Gran will bake…*"
       }
      ],
      "other": "Начни с I'm sure Gran will…"
     }
    },
    {
     "ru": "Мой брат, наверное, опять опоздает.",
     "words": [
      "my",
      "brother",
      "will",
      "probably",
      "be",
      "late",
      "again"
     ],
     "extra": [
      "is"
     ],
     "answer": "My brother will probably be late again.",
     "alt": [
      "My brother probably will be late again."
     ],
     "why": "Догадка: *will probably be* — probably между will и глаголом.",
     "extraWhy": {
      "is": "После will — начальная форма *be*, is не нужен."
     },
     "wrong": [
      {
       "a": "My brother will be probably late again.",
       "why": "*probably* — между will и глаголом: will *probably be*."
      }
     ],
     "other": "Схема: My brother will probably be late again.",
     "retry": {
      "ru": "Мои родители, наверное, разрешат мне пойти.",
      "words": [
       "my",
       "parents",
       "will",
       "probably",
       "let",
       "me",
       "go"
      ],
      "extra": [
       "lets"
      ],
      "answer": "My parents will probably let me go.",
      "alt": [
       "My parents probably will let me go."
      ],
      "why": "Догадка: *will probably let* — probably между will и глаголом.",
      "extraWhy": {
       "lets": "После will -s не ставят: will *let*."
      },
      "wrong": [
       {
        "a": "My parents will let me probably go.",
        "why": "*probably* — между will и глаголом: will *probably let*."
       }
      ],
      "other": "Схема: My parents will probably let me go."
     }
    }
   ]
  }
 ]
};
