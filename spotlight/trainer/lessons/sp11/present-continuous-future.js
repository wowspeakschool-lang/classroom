/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-continuous-future",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Continuous",
 "title": "Present Continuous о будущем: I'm meeting Tom tonight",
 "video": "10+/10+/Your schedule + Present Continuous for future meaning/Your schedule + Present Continuous for future meaning.mp4",
 "memo": {
  "rule": "Present Continuous бывает и о *будущем* — когда мы уже *договорились*: известно, когда, где, с кем. По-русски так же: «Завтра я встречаюсь с Томом».",
  "table": {
   "head": [
    "",
    "Пример",
    "Как понять"
   ],
   "rows": [
    [
     "*Сейчас*",
     "We{b:'re having} dinner {g:now}.\nМы сейчас ужинаем.",
     "{g:now, at the moment}, Look!\nили слова времени нет"
    ],
    [
     "*Будущее*\n(уже договорились)",
     "We{b:'re having} dinner with Gran {p:on Sunday}.\nВ воскресенье мы ужинаем с бабушкой.",
     "есть *когда*:\n{p:tonight, tomorrow, on Sunday, next week}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Признаки договорённости",
    "head": [
     "Признак",
     "Пример"
    ],
    "rows": [
     [
      "Известно *когда* и *где*",
      "Dad{b:'s picking} us up {p:at the station at six}.\nПапа встречает нас на вокзале в шесть."
     ],
     [
      "Договорились *с кем-то*",
      "I{b:'m meeting} Kate {p:after school}.\nПосле уроков я встречаюсь с Кейт."
     ],
     [
      "Всё готово:\nбилеты, запись",
      "We{b:'re flying} to Rome {p:next Friday}. We've got the tickets.\nВ следующую пятницу мы летим в Рим. Билеты уже есть."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet my cousins at the station tonight.",
    "good": "I'm meeting my cousins at the station tonight.",
    "why": "Договорились заранее — {b:am / is / are} + V-ing."
   },
   {
    "bad": "We having a family barbecue on Sunday.",
    "good": "We're having a family barbecue on Sunday.",
    "why": "Без *are* нельзя."
   },
   {
    "bad": "Tomorrow Kate is visit her gran.",
    "good": "Tomorrow Kate is visiting her gran.",
    "why": "После *is* — глагол с -ing."
   }
  ],
  "remember": "Форма та же, что «сейчас»: {b:am / is / are} + V-ing. О будущем говорит слово времени: {p:tonight, tomorrow, on Friday, next week}.",
  "note": "Вопрос о чужих планах: What {b:are} you {b:doing} {p:on Saturday}? — Что ты делаешь в субботу?",
  "examples": [
   {
    "en": "I'm meeting my best friend at the shopping centre on Saturday.",
    "ru": "В субботу я встречаюсь с лучшей подругой в торговом центре."
   },
   {
    "en": "My cousin is getting married next month.",
    "ru": "Мой двоюродный брат женится в следующем месяце."
   },
   {
    "en": "We're visiting our grandparents in Wales this weekend.",
    "ru": "В эти выходные мы едем к бабушке и дедушке в Уэльс."
   },
   {
    "en": "What are you doing tomorrow evening?",
    "ru": "Что ты делаешь завтра вечером?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Договорились!",
   "hint": "Уже договорились, известно когда — am / is / are + V-ing, как и о «сейчас». Слово времени (tomorrow, on Sunday, tonight) показывает, что речь о будущем.",
   "items": [
    {
     "q": "I can't come to your place tomorrow — I ___ my grandparents.",
     "opts": [
      {
       "t": "am visiting",
       "why": "Договорились заранее, tomorrow — *am visiting*.",
       "ok": true
      },
      {
       "t": "visit",
       "why": "О том, о чём уже договорились, говорят в Present Continuous: *am visiting*."
      },
      {
       "t": "visiting",
       "why": "Без am нельзя: *am visiting*."
      }
     ],
     "retry": {
      "q": "Sorry, Mum can't help you on Saturday. She ___ her old school friends for lunch.",
      "opts": [
       {
        "t": "is meeting",
        "why": "Встреча уже назначена на субботу: *is meeting*.",
        "ok": true
       },
       {
        "t": "meets",
        "why": "Договорённость на субботу — Present Continuous: *is meeting*."
       },
       {
        "t": "are meeting",
        "why": "She — одна: *is meeting*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — о будущем?",
     "opts": [
      {
       "t": "We're having a party on Saturday.",
       "why": "on Saturday — в субботу: это договорённость, будущее.",
       "ok": true
      },
      {
       "t": "We're having a party — come in!",
       "why": "come in! — вечеринка идёт прямо сейчас."
      },
      {
       "t": "We're having fun at the party right now.",
       "why": "right now — прямо сейчас, это не будущее."
      }
     ],
     "retry": {
      "q": "Какое предложение — о будущем?",
      "opts": [
       {
        "t": "My aunt is arriving from Canada next Tuesday.",
        "why": "next Tuesday — в следующий вторник: будущее.",
        "ok": true
       },
       {
        "t": "Look, my aunt is arriving — open the door!",
        "why": "Look! — тётя приезжает прямо сейчас."
       },
       {
        "t": "My aunt is talking on the phone at the moment.",
        "why": "at the moment — сейчас, не будущее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что будет потом?",
   "hint": "Слова tomorrow, tonight, on Sunday, next weekend — о будущем. Right now, at the moment — о том, что идёт сейчас.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые говорят о будущем.",
     "text": "Right now I'm packing my bag. Tomorrow morning we are flying to Edinburgh. My cousin is meeting us at the airport. At the moment Mum is looking for the tickets. On Sunday we are having a big family dinner.",
     "ok": [
      10,
      16,
      34
     ],
     "notes": {
      "3": "Right now — пакую сумку сейчас.",
      "26": "At the moment — мама ищет билеты сейчас."
     },
     "why": "О будущем: *flying* (tomorrow morning), *meeting* (кузен встретит нас завтра в аэропорту), *having* (on Sunday). packing и looking — сейчас.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые говорят о будущем.",
      "text": "Dad is cooking pasta right now. Tonight we are going to the cinema with my aunt. My sister is doing her homework at the moment. Next weekend she is taking her driving test. On Monday my grandparents are coming to stay with us.",
      "ok": [
       9,
       29,
       38
      ],
      "notes": {
       "2": "right now — готовит сейчас.",
       "19": "at the moment — делает уроки сейчас."
      },
      "why": "О будущем: *going* (tonight), *taking* (next weekend), *coming* (on Monday). cooking и doing — сейчас."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous — это уже договорённость.",
   "hint": "am / is / are + V-ing. В вопросе am / is / are стоит перед тем, кто делает: Are you…? Is he…?",
   "items": [
    {
     "q": "My cousin ___ (get) married next month — we're all invited!",
     "answers": [
      "is getting",
      "'s getting"
     ],
     "why": "next month, все приглашены — свадьба уже назначена: *is getting*. t удваивается.",
     "wrong": [
      {
       "a": [
        "gets"
       ],
       "why": "Свадьба уже назначена — Present Continuous: *is getting*."
      },
      {
       "a": [
        "is geting"
       ],
       "why": "get: t удваивается — *getting*."
      },
      {
       "a": [
        "getting"
       ],
       "why": "Не хватает is: *is getting*."
      },
      {
       "a": [
        "are getting"
       ],
       "why": "My cousin — один: *is getting*."
      }
     ],
     "other": "Нужно is + getting.",
     "retry": {
      "q": "My parents ___ (celebrate) their wedding anniversary at a restaurant on Friday.",
      "answers": [
       "are celebrating"
      ],
      "why": "on Friday, столик в ресторане — договорённость: *are celebrating*. Немое -e выпадает.",
      "wrong": [
       {
        "a": [
         "celebrate"
        ],
        "why": "Договорились на пятницу — Present Continuous: *are celebrating*."
       },
       {
        "a": [
         "are celebrateing"
        ],
        "why": "Немое -e выпадает: *celebrating*."
       },
       {
        "a": [
         "is celebrating"
        ],
        "why": "My parents — двое: *are celebrating*."
       },
       {
        "a": [
         "celebrating"
        ],
        "why": "Не хватает are: *are celebrating*."
       }
      ],
      "other": "Нужно are + celebrating."
     }
    },
    {
     "q": "I ___ (have) a guitar lesson at four o'clock tomorrow.",
     "answers": [
      "am having",
      "'m having"
     ],
     "why": "at four o'clock tomorrow — урок назначен: *am having*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Урок назначен на завтра — Present Continuous: *am having*."
      },
      {
       "a": [
        "am haveing"
       ],
       "why": "Немое -e выпадает: *having*."
      },
      {
       "a": [
        "is having",
        "are having"
       ],
       "why": "С I — *am*: am having."
      },
      {
       "a": [
        "having"
       ],
       "why": "Не хватает am: *am having*."
      }
     ],
     "other": "Нужно am + having.",
     "retry": {
      "q": "We ___ (fly) to Madrid next Saturday — Dad has already bought the tickets.",
      "answers": [
       "are flying",
       "'re flying"
      ],
      "why": "Билеты куплены, next Saturday — договорённость: *are flying*.",
      "wrong": [
       {
        "a": [
         "fly"
        ],
        "why": "Билеты уже куплены — Present Continuous: *are flying*."
       },
       {
        "a": [
         "is flying",
         "am flying"
        ],
        "why": "С we — *are*: are flying."
       },
       {
        "a": [
         "flying"
        ],
        "why": "Не хватает are: *are flying*."
       },
       {
        "a": [
         "are fliing",
         "are flieing"
        ],
        "why": "fly + ing — просто добавь -ing: *flying*."
       }
      ],
      "other": "Нужно are + flying."
     }
    },
    {
     "q": "What ___ (you / do) on Saturday evening?",
     "answers": [
      "are you doing"
     ],
     "why": "Спрашиваем о планах на субботу: *are you doing*. В вопросе are — перед you.",
     "wrong": [
      {
       "a": [
        "do you do"
       ],
       "why": "*What do you do?* — «Чем ты занимаешься (обычно, по жизни)?». А спрашиваем о планах на эту субботу: *are you doing*."
      },
      {
       "a": [
        "you are doing"
       ],
       "why": "В вопросе are ставим перед you: *are you doing*."
      },
      {
       "a": [
        "are you do"
       ],
       "why": "После are — глагол с -ing: *are you doing*."
      }
     ],
     "other": "Нужно are you doing.",
     "retry": {
      "q": "Where ___ (your brother / stay) in London next week?",
      "answers": [
       "is your brother staying"
      ],
      "why": "Спрашиваем о договорённости на next week: *is your brother staying*. is — перед your brother.",
      "wrong": [
       {
        "a": [
         "does your brother stay"
        ],
        "why": "Спрашиваем не о привычке, а о планах на следующую неделю: *is your brother staying*."
       },
       {
        "a": [
         "your brother is staying"
        ],
        "why": "В вопросе is ставим перед your brother: *is your brother staying*."
       },
       {
        "a": [
         "is your brother stay"
        ],
        "why": "После is — глагол с -ing: *staying*."
       }
      ],
      "other": "Нужно is your brother staying."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или потом?",
   "say": "Разложи предложения: действие идёт сейчас или это договорённость на будущее?",
   "hint": "Look!, Listen!, right now, at the moment — сейчас. tomorrow, tonight, on Sunday, next weekend — будущее.",
   "items": [
    {
     "cols": [
      "сейчас",
      "в будущем (договорились)"
     ],
     "cards": [
      {
       "t": "Shh! I'm talking to Grandma on the phone.",
       "c": 0,
       "why": "Shh! — разговариваю прямо сейчас."
      },
      {
       "t": "Look! The guests are arriving.",
       "c": 0,
       "why": "Look! — гости приходят прямо сейчас."
      },
      {
       "t": "Dad is making breakfast at the moment.",
       "c": 0,
       "why": "at the moment — сейчас."
      },
      {
       "t": "We're having a family picnic on Sunday.",
       "c": 1,
       "why": "on Sunday — договорились на воскресенье."
      },
      {
       "t": "My sister is getting her new glasses tomorrow.",
       "c": 1,
       "why": "tomorrow — завтра, уже договорились."
      },
      {
       "t": "I'm meeting Ann at the café after school tomorrow.",
       "c": 1,
       "why": "after school tomorrow — встреча назначена."
      }
     ],
     "why": "Форма одна — am / is / are + V-ing. Сейчас это или будущее, показывают слова: Look!, at the moment или tomorrow, on Sunday.",
     "retry": {
      "cols": [
       "сейчас",
       "в будущем (договорились)"
      ],
      "cards": [
       {
        "t": "Quick! The bus is leaving!",
        "c": 0,
        "why": "Quick! — автобус уходит прямо сейчас."
       },
       {
        "t": "Listen! Grandpa is telling a funny story.",
        "c": 0,
        "why": "Listen! — рассказывает сейчас."
       },
       {
        "t": "My cousins are playing in the garden right now.",
        "c": 0,
        "why": "right now — сейчас."
       },
       {
        "t": "Uncle Bill is visiting us next weekend.",
        "c": 1,
        "why": "next weekend — уже договорились."
       },
       {
        "t": "We're going to the theatre on Friday evening.",
        "c": 1,
        "why": "on Friday evening — будущее, билеты есть."
       },
       {
        "t": "Mum is picking me up after my dance class tonight.",
        "c": 1,
        "why": "tonight — сегодня вечером, договорились."
       }
      ],
      "why": "Форма одна — am / is / are + V-ing. Сейчас это или будущее, показывают слова: Quick!, right now или next weekend, tonight."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свободен в субботу?",
   "hint": "О том, о чём уже договорились, — am / is / are + V-ing. Present Simple (we celebrate, I play) говорит о привычном, а не о планах.",
   "items": [
    {
     "names": [
      "Sophie",
      "Nick"
     ],
     "scene": "Софи хочет позвать Ника в кино.",
     "lines": [
      {
       "who": 0,
       "t": "Nick, are you free on Saturday? There's a new film at the cinema."
      },
      {
       "who": 1,
       "t": "Sorry, I can't. We ___ my aunt's 50th birthday.",
       "opts": [
        {
         "t": "are celebrating",
         "ok": true,
         "why": "Праздник уже назначен на субботу: *are celebrating*."
        },
        {
         "t": "celebrate",
         "why": "Это договорённость на эту субботу — Present Continuous: *are celebrating*."
        },
        {
         "t": "is celebrating",
         "why": "С we — *are*: are celebrating."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about Sunday?"
      },
      {
       "who": 1,
       "t": "On Sunday morning I ___ in a football match.",
       "opts": [
        {
         "t": "am playing",
         "ok": true,
         "why": "Матч в это воскресенье уже назначен: *am playing*."
        },
        {
         "t": "play",
         "why": "Речь о матче в это воскресенье, о нём договорились: *am playing*."
        },
        {
         "t": "playing",
         "why": "Без am нельзя: *am playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And in the afternoon?"
      },
      {
       "who": 1,
       "t": "I'm free then! But my cousin ___ with us this weekend. Can he come too?",
       "opts": [
        {
         "t": "is staying",
         "ok": true,
         "why": "Кузен гостит у нас в эти выходные — это уже решено: *is staying*."
        },
        {
         "t": "stays",
         "why": "Кузен гостит только в эти выходные, это договорённость: *is staying*."
        },
        {
         "t": "are staying",
         "why": "my cousin — один: *is staying*."
        }
       ]
      }
     ],
     "why": "Договорились заранее (on Saturday, on Sunday morning, this weekend) — am / is / are + V-ing.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Люси и Том договариваются о встрече.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, what ___ you doing tomorrow evening?",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Спрашиваем о планах: *What are you doing…?*"
         },
         {
          "t": "do",
          "why": "*What do you doing* — так нельзя: с doing нужно are. *What are you doing tomorrow evening?*"
         },
         {
          "t": "is",
          "why": "С you — *are*: What are you doing?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Nothing special. Why?"
       },
       {
        "who": 0,
        "t": "I ___ a small party at home. Do you want to come?",
        "opts": [
         {
          "t": "am having",
          "ok": true,
          "why": "Вечеринка уже решена на завтра: *am having*."
         },
         {
          "t": "have",
          "why": "Это план на завтра, уже договорились: *am having*."
         },
         {
          "t": "is having",
          "why": "С I — *am*: am having."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! But I ___ my grandad in hospital at six. Is eight OK?",
        "opts": [
         {
          "t": "am visiting",
          "ok": true,
          "why": "Визит в шесть уже назначен: *am visiting*."
         },
         {
          "t": "visit",
          "why": "Визит уже назначен на завтра в шесть: *am visiting*."
         },
         {
          "t": "visiting",
          "why": "Без am нельзя: *am visiting*."
         }
        ]
       }
      ],
      "why": "О договорённостях и планах на завтра — am / is / are + V-ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение о том, о чём уже договорились. Сокращения (I'm, we're) тоже засчитаем.",
   "hint": "Кто + am / is / are + глагол с -ing + остальное + когда (on Saturday, tonight).",
   "items": [
    {
     "src": "Mum and Dad / have / dinner with friends / on Saturday",
     "task": "Начни так: Mum and Dad …",
     "answers": [
      "Mum and Dad are having dinner with friends on Saturday."
     ],
     "why": "Договорились на субботу: *Mum and Dad are having dinner…*",
     "wrong": [
      {
       "a": [
        "Mum and Dad have dinner with friends on Saturday."
       ],
       "why": "Это договорённость на субботу: *are having*."
      },
      {
       "a": [
        "Mum and Dad is having dinner with friends on Saturday."
       ],
       "why": "Mum and Dad — двое: *are having*."
      },
      {
       "a": [
        "Mum and Dad having dinner with friends on Saturday."
       ],
       "why": "Не хватает are: *are having*."
      }
     ],
     "other": "Mum and Dad + are + having + dinner with friends + on Saturday.",
     "retry": {
      "src": "my brother / start / his new job / next Monday",
      "task": "Начни так: My brother …",
      "answers": [
       "My brother is starting his new job next Monday.",
       "My brother's starting his new job next Monday."
      ],
      "why": "Всё решено, next Monday: *My brother is starting…*",
      "wrong": [
       {
        "a": [
         "My brother starts his new job next Monday."
        ],
        "why": "Это договорённость: *is starting*."
       },
       {
        "a": [
         "My brother starting his new job next Monday."
        ],
        "why": "Не хватает is: *is starting*."
       },
       {
        "a": [
         "My brother are starting his new job next Monday."
        ],
        "why": "My brother — один: *is starting*."
       }
      ],
      "other": "My brother + is + starting + his new job + next Monday."
     }
    },
    {
     "src": "I / meet / my cousins / at the station / at seven tonight",
     "task": "Начни так: I …",
     "answers": [
      "I am meeting my cousins at the station at seven tonight.",
      "I'm meeting my cousins at the station at seven tonight."
     ],
     "why": "Время и место известны: *I am meeting…*",
     "wrong": [
      {
       "a": [
        "I meet my cousins at the station at seven tonight."
       ],
       "why": "Время и место уже известны — договорённость: *am meeting*."
      },
      {
       "a": [
        "I is meeting my cousins at the station at seven tonight.",
        "I are meeting my cousins at the station at seven tonight."
       ],
       "why": "С I — *am*."
      },
      {
       "a": [
        "I meeting my cousins at the station at seven tonight."
       ],
       "why": "Не хватает am: *I am meeting…*"
      }
     ],
     "other": "I + am + meeting + my cousins + at the station + at seven tonight.",
     "retry": {
      "src": "we / visit / Grandma / on Sunday afternoon",
      "task": "Начни так: We …",
      "answers": [
       "We are visiting Grandma on Sunday afternoon.",
       "We're visiting Grandma on Sunday afternoon."
      ],
      "why": "Договорились на воскресенье: *We are visiting…*",
      "wrong": [
       {
        "a": [
         "We visit Grandma on Sunday afternoon."
        ],
        "why": "Это договорённость на воскресенье: *are visiting*."
       },
       {
        "a": [
         "We is visiting Grandma on Sunday afternoon."
        ],
        "why": "С we — *are*."
       },
       {
        "a": [
         "We visiting Grandma on Sunday afternoon."
        ],
        "why": "Не хватает are: *We are visiting…*"
       }
      ],
      "other": "We + are + visiting + Grandma + on Sunday afternoon."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Подбери ответ к каждому вопросу о планах.",
   "hint": "Смотри на вопросительное слово: What — что делаешь, When — когда, Who — с кем / кто, Where — где.",
   "items": [
    {
     "pairs": [
      {
       "l": "What are you doing tonight?",
       "r": "I'm having dinner at Lily's.",
       "why": "What — что делаешь: ужинаю у Лили."
      },
      {
       "l": "When is your cousin arriving?",
       "r": "At six o'clock tomorrow.",
       "why": "When — когда: завтра в шесть."
      },
      {
       "l": "Who are you meeting after school?",
       "r": "My best friend, Sam.",
       "why": "Who — с кем: с Сэмом."
      },
      {
       "l": "Where are you spending the holidays?",
       "r": "At my grandparents' house in Wales.",
       "why": "Where — где: у бабушки с дедушкой в Уэльсе."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What are you doing on Saturday?",
        "r": "I'm helping Dad in the garden.",
        "why": "What — что делаешь: помогаю папе."
       },
       {
        "l": "When are your parents coming back?",
        "r": "Next Tuesday.",
        "why": "When — когда: в следующий вторник."
       },
       {
        "l": "Who is picking you up tonight?",
        "r": "My uncle.",
        "why": "Who — кто: дядя."
       },
       {
        "l": "Where are you having the party?",
        "r": "At a café near the park.",
        "why": "Where — где: в кафе у парка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "Кто + am / is / are + глагол с -ing + с кем / где + когда.",
   "items": [
    {
     "ru": "Завтра вечером мы ужинаем с бабушкой и дедушкой.",
     "words": [
      "we",
      "are",
      "having",
      "dinner",
      "with",
      "our",
      "grandparents",
      "tomorrow",
      "evening"
     ],
     "answer": "We are having dinner with our grandparents tomorrow evening.",
     "why": "Договорились на завтра: *We are having dinner…*",
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "После are нужен глагол с -ing: *having*."
     },
     "alt": [
      "Tomorrow evening we are having dinner with our grandparents.",
      "We are having dinner tomorrow evening with our grandparents."
     ],
     "retry": {
      "ru": "В субботу я встречаюсь с двоюродной сестрой в торговом центре.",
      "words": [
       "I",
       "am",
       "meeting",
       "my",
       "cousin",
       "at",
       "the",
       "shopping",
       "centre",
       "on",
       "Saturday"
      ],
      "answer": "I am meeting my cousin at the shopping centre on Saturday.",
      "why": "Договорились на субботу: *I am meeting…*",
      "extra": [
       "meet"
      ],
      "extraWhy": {
       "meet": "После am нужен глагол с -ing: *meeting*."
      },
      "alt": [
       "On Saturday I am meeting my cousin at the shopping centre.",
       "I am meeting my cousin on Saturday at the shopping centre."
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "О договорённости — am / is / are + V-ing. Проверь, есть ли am / is / are и есть ли -ing.",
   "items": [
    {
     "s": "We visit my aunt in Bristol next weekend — Dad has booked the hotel.",
     "bad": 1,
     "fix": [
      "are visiting"
     ],
     "why": "Гостиница забронирована — договорённость: *are visiting*.",
     "wrong": [
      {
       "a": [
        "visiting"
       ],
       "why": "Нужны обе части: *are visiting*."
      },
      {
       "a": [
        "is visiting"
       ],
       "why": "С we — *are*."
      }
     ],
     "pick": {
      "6": "*next weekend* — подсказка: речь о будущем.",
      "10": "*Dad has booked* — это верно: папа уже забронировал."
     },
     "retry": {
      "s": "Mum takes me to the dentist at three tomorrow.",
      "bad": 1,
      "fix": [
       "is taking"
      ],
      "why": "Приём у зубного назначен на завтра: *is taking*.",
      "wrong": [
       {
        "a": [
         "taking"
        ],
        "why": "Нужны обе части: *is taking*."
       },
       {
        "a": [
         "is takeing"
        ],
        "why": "Немое -e выпадает: *taking*."
       }
      ],
      "pick": {
       "8": "*tomorrow* — подсказка: речь о будущем."
      }
     }
    },
    {
     "s": "I'm meet Josh at the cinema tonight.",
     "bad": 1,
     "fix": [
      "meeting"
     ],
     "why": "После I'm — глагол с -ing: *meeting*.",
     "wrong": [
      {
       "a": [
        "meets",
        "meet"
       ],
       "why": "После I'm (= I am) нужен глагол с -ing: *meeting*."
      }
     ],
     "pick": {
      "0": "*I'm* — верно: am уже есть, не хватает -ing у глагола."
     },
     "retry": {
      "s": "Grandpa is come to stay with us next week.",
      "bad": 2,
      "fix": [
       "coming"
      ],
      "why": "После is — глагол с -ing: *coming*.",
      "wrong": [
       {
        "a": [
         "comeing"
        ],
        "why": "Немое -e выпадает: *coming*."
       },
       {
        "a": [
         "comes"
        ],
        "why": "После is нужен глагол с -ing: *coming*."
       }
      ],
      "pick": {
       "1": "*is* — верно: не хватает -ing у глагола."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Планы на неделю",
   "say": "Прочитай сообщение и реши, верно ли утверждение.",
   "hint": "Слова on Monday, on Saturday, on Friday — о будущем. Right now — о том, что идёт сейчас.",
   "items": [
    {
     "q": "*Ella:* «Busy week! On Monday I'm going to the dentist. On Wednesday Mum and I are buying a dress for my cousin's wedding. The wedding is on Saturday, and my whole family is travelling to York for it. Right now I'm doing my homework.» Верно ли это?",
     "rows": [
      {
       "s": "Ella is writing about her plans for the week.",
       "ok": true,
       "why": "On Monday, on Wednesday, on Saturday — это планы на неделю.",
       "brief": "Да: планы."
      },
      {
       "s": "Ella is at the dentist right now.",
       "ok": false,
       "why": "К зубному — *on Monday*. Right now она делает уроки.",
       "brief": "Нет: сейчас уроки."
      },
      {
       "s": "Ella and her mum have plans to go shopping.",
       "ok": true,
       "why": "On Wednesday Mum and I are buying a dress.",
       "brief": "Да: в среду."
      },
      {
       "s": "Ella's family lives in York.",
       "ok": false,
       "why": "Они едут в Йорк на свадьбу: *is travelling to York for it*.",
       "brief": "Нет: едут на свадьбу."
      },
      {
       "s": "At the moment Ella is busy with her homework.",
       "ok": true,
       "why": "Right now I'm doing my homework.",
       "brief": "Да: делает уроки."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Present Continuous + on Monday, on Saturday — договорённость на будущее; + right now — то, что идёт сейчас.",
     "retry": {
      "q": "*Jack:* «Big news! My grandparents are coming from Ireland on Friday. They're staying with us for two weeks. On Saturday we're having a barbecue for all our relatives. Right now Dad is cleaning the garden.» Верно ли это?",
      "rows": [
       {
        "s": "Jack's grandparents are at his house now.",
        "ok": false,
        "why": "Они приезжают *on Friday* — это будущее.",
        "brief": "Нет: приедут в пятницу."
       },
       {
        "s": "The grandparents' visit is already planned.",
        "ok": true,
        "why": "are coming … on Friday — договорённость.",
        "brief": "Да: всё решено."
       },
       {
        "s": "The family barbecue is on Saturday.",
        "ok": true,
        "why": "On Saturday we're having a barbecue.",
        "brief": "Да: в субботу."
       },
       {
        "s": "Dad is cleaning the garden at the moment.",
        "ok": true,
        "why": "Right now Dad is cleaning the garden.",
        "brief": "Да: прямо сейчас."
       },
       {
        "s": "Jack's grandparents live with his family.",
        "ok": false,
        "why": "Они гостят только две недели: *for two weeks*.",
        "brief": "Нет: в гостях."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Present Continuous + on Friday, on Saturday — договорённость на будущее; + right now — сейчас."
     }
    }
   ]
  }
 ]
};
