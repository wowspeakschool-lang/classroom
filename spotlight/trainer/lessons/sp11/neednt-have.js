/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-neednt-have",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "need/needn't",
 "title": "needn't have done и didn't have to",
 "memo": {
  "rule": "Сделали, а оказалось — зря: {r:needn't have} + {o:V3}. Делать не пришлось: {b:didn't have to} + V (сама фраза не говорит, сделали ли; обычно — нет).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:Сделали},\nно зря",
     "{r:needn't have} + {o:V3}\n(для всех: I, she, they)",
     "She {r:needn't have} {o:taken} a taxi.\nЕй не нужно было брать такси (а она взяла)."
    ],
    [
     "Не пришлось",
     "{b:didn't have to} + V\n(глагол как в словаре)",
     "She {b:didn't have to} *take* a taxi: Dad drove her.\nЕй не пришлось брать такси: папа её подвёз."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You needn't have bring a present.",
    "good": "You needn't have brought a present.",
    "why": "После needn't have — *третья форма*: brought."
   },
   {
    "bad": "You needn't to have worried.",
    "good": "You needn't have worried.",
    "why": "Без *to*: needn't have."
   },
   {
    "bad": "We needn't have waited, so we went straight in.",
    "good": "We didn't have to wait, so we went straight in.",
    "why": "Не ждали — значит, *didn't have to*."
   }
  ],
  "remember": "{r:needn't have} + {o:V3} = сделал, но *зря*. {b:didn't have to} + V = делать *не пришлось*.",
  "note": "Третья форма: buy → {o:bought}, bring → {o:brought}, take → {o:taken}, go → {o:gone}, make → {o:made}. О настоящем и будущем — просто needn't + V: You needn't come tomorrow.",
  "examples": [
   {
    "en": "You needn't have cooked so much food. We weren't hungry.",
    "ru": "Не нужно было готовить столько еды. Мы не были голодны."
   },
   {
    "en": "I needn't have taken my umbrella. It didn't rain.",
    "ru": "Зря я взял зонт. Дождя не было."
   },
   {
    "en": "We didn't have to buy a sofa: the flat was furnished.",
    "ru": "Нам не пришлось покупать диван: квартира была с мебелью."
   },
   {
    "en": "She didn't have to wait long. The bus came at once.",
    "ru": "Ей не пришлось долго ждать. Автобус пришёл сразу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Сделали, но зря — *needn't have* + третья форма. Делать не пришлось — *didn't have to* + глагол как в словаре.",
   "items": [
    {
     "q": "Thank you for the flowers, but you really ___ bought them!",
     "opts": [
      {
       "t": "needn't have",
       "ok": true,
       "why": "Цветы уже купили, хотя не стоило: *needn't have* + V3 (bought)."
      },
      {
       "t": "needn't",
       "why": "needn't + V — о настоящем и будущем. Цветы уже куплены: needn't *have* bought."
      },
      {
       "t": "needn't to have",
       "why": "Без to: needn't have bought."
      }
     ],
     "retry": {
      "q": "You ___ brought your own towel. The hotel gives towels to all the guests.",
      "opts": [
       {
        "t": "needn't have",
        "ok": true,
        "why": "Полотенце уже привезли, а оно не понадобилось: *needn't have* + V3 (brought)."
       },
       {
        "t": "needn't",
        "why": "needn't + V — о настоящем и будущем. Полотенце уже привезли: needn't *have* brought."
       },
       {
        "t": "needn't to have",
        "why": "Без to: needn't have brought."
       }
      ]
     }
    },
    {
     "q": "We ___ gone to the supermarket. Mum had already bought everything.",
     "opts": [
      {
       "t": "needn't have",
       "ok": true,
       "why": "В магазин сходили зря: *needn't have* + V3 (gone)."
      },
      {
       "t": "didn't have to",
       "why": "После didn't have to — глагол как в словаре: didn't have to *go*. А здесь gone — третья форма, значит, needn't have."
      },
      {
       "t": "mustn't have",
       "why": "mustn't — «нельзя», смысл совсем другой. Сходили зря — needn't have gone."
      }
     ],
     "retry": {
      "q": "I ___ taken my umbrella. It didn't rain all day.",
      "opts": [
       {
        "t": "needn't have",
        "ok": true,
        "why": "Зонт взял, а он не понадобился: *needn't have* + V3 (taken)."
       },
       {
        "t": "didn't have to",
        "why": "После didn't have to — глагол как в словаре: didn't have to *take*. А здесь taken — третья форма, значит, needn't have."
       },
       {
        "t": "mustn't have",
        "why": "mustn't — «нельзя», смысл совсем другой. Взял зря — needn't have taken."
       }
      ]
     }
    },
    {
     "q": "There were no lessons on Monday, so Tom ___ get up early. He slept till ten.",
     "opts": [
      {
       "t": "didn't have to",
       "ok": true,
       "why": "Том рано не вставал — спал до десяти. Нужды не было, и он не вставал: *didn't have to* + V."
      },
      {
       "t": "needn't have",
       "why": "needn't have + V3 — «сделал, но зря». А Том рано не вставал, и после пропуска get, а не третья форма: didn't have to get up."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «нельзя». Вставать рано ему не запрещали — просто не было нужды: didn't have to."
      }
     ],
     "retry": {
      "q": "The lift was working, so we ___ carry the boxes up the stairs.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "Лифт работал — коробки по лестнице не несли. Нужды не было: *didn't have to* + V."
       },
       {
        "t": "needn't have",
        "why": "needn't have + V3 — «сделали, но зря». А коробки по лестнице не несли, и после пропуска carry, а не третья форма: didn't have to carry."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «нельзя». Нести коробки не запрещали — просто не было нужды: didn't have to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай фразу и реши, верен ли вывод после стрелки.",
   "hint": "*needn't have* + V3 — дело сделали, но зря. *didn't have to* — делать не пришлось.",
   "items": [
    {
     "q": "Верен ли вывод?",
     "rows": [
      {
       "s": "You needn't have bought a new lamp. → Лампу купили.",
       "ok": true,
       "why": "needn't have bought — купили, но зря. Лампу купили.",
       "brief": "Да, купили — но зря."
      },
      {
       "s": "We didn't have to pay for the tickets: they were free. → Мы заплатили за билеты.",
       "ok": false,
       "why": "Билеты были бесплатные — платить не пришлось: didn't have to. Мы не платили.",
       "brief": "Нет, не платили."
      },
      {
       "s": "She needn't have cleaned the windows. → Окна помыли.",
       "ok": true,
       "why": "needn't have cleaned — помыла, хотя было не нужно.",
       "brief": "Да, помыла — но зря."
      },
      {
       "s": "I needn't have come so early. → Я пришёл поздно.",
       "ok": false,
       "why": "needn't have come so early — пришёл рано, и зря. Значит, я пришёл рано, а не поздно.",
       "brief": "Нет, пришёл рано."
      },
      {
       "s": "They didn't have to wait for the bus: Dad picked them up. → Автобус они не ждали.",
       "ok": true,
       "why": "Папа их забрал — ждать автобус не пришлось: didn't have to wait.",
       "brief": "Да, не ждали."
      },
      {
       "s": "He needn't have worried about the test. → Он не волновался.",
       "ok": false,
       "why": "needn't have worried — волновался, но зря. Значит, он волновался.",
       "brief": "Нет, волновался — зря."
      }
     ],
     "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось.",
     "retry": {
      "q": "Верен ли вывод?",
      "rows": [
       {
        "s": "We needn't have taken sandwiches. → Бутерброды взяли.",
        "ok": true,
        "why": "needn't have taken — взяли, но зря.",
        "brief": "Да, взяли — но зря."
       },
       {
        "s": "She didn't have to work on Saturday: the office was closed. → Она работала в субботу.",
        "ok": false,
        "why": "Офис был закрыт — работать не пришлось: didn't have to. Она не работала.",
        "brief": "Нет, не работала."
       },
       {
        "s": "He needn't have repaired the old bike. → Велосипед починили.",
        "ok": true,
        "why": "needn't have repaired — починил, хотя было не нужно.",
        "brief": "Да, починил — но зря."
       },
       {
        "s": "I needn't have stayed up so late. → Я лёг спать рано.",
        "ok": false,
        "why": "needn't have stayed up so late — засиделся допоздна, и зря. Значит, лёг поздно.",
        "brief": "Нет, лёг поздно."
       },
       {
        "s": "They didn't have to cook: Grandma brought dinner. → Им не пришлось готовить.",
        "ok": true,
        "why": "Бабушка принесла ужин — готовить не пришлось: didn't have to cook.",
        "brief": "Да, не пришлось."
       },
       {
        "s": "You needn't have phoned the plumber. → Сантехнику не звонили.",
        "ok": false,
        "why": "needn't have phoned — позвонили, но зря. Значит, звонили.",
        "brief": "Нет, звонили — зря."
       }
      ],
      "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Сделали зря",
   "say": "Впиши needn't have + глагол из скобок в третьей форме. Need not have тоже засчитаем.",
   "hint": "*needn't have* + третья форма: buy → bought, bring → brought, take → taken.",
   "items": [
    {
     "q": "Look at all these bags! You ___ (buy) so much food. The fridge was already full.",
     "answers": [
      "needn't have bought",
      "need not have bought"
     ],
     "why": "Еду купили, а холодильник и так полный: *needn't have bought*.",
     "wrong": [
      {
       "a": [
        "needn't have buy",
        "needn't have buyed",
        "needn't have buying"
       ],
       "why": "После needn't have — третья форма: buy → *bought*."
      },
      {
       "a": [
        "needn't buy",
        "need not buy"
       ],
       "why": "needn't + V — о настоящем и будущем. Здесь дело уже сделано: needn't *have* bought."
      },
      {
       "a": [
        "didn't have to buy",
        "did not have to buy"
       ],
       "why": "По заданию нужна форма needn't have + V3: она прямо говорит, что сделали зря."
      },
      {
       "a": [
        "needn't to have bought"
       ],
       "why": "Без to: needn't have bought."
      }
     ],
     "other": "Нужно: needn't have bought.",
     "retry": {
      "q": "Thanks for the cake, but you ___ (make) it. We've got lots of food already!",
      "answers": [
       "needn't have made",
       "need not have made"
      ],
      "why": "Торт испекли, а еды и так много: *needn't have made*.",
      "wrong": [
       {
        "a": [
         "needn't have make",
         "needn't have maked",
         "needn't have making"
        ],
        "why": "После needn't have — третья форма: make → *made*."
       },
       {
        "a": [
         "needn't make",
         "need not make"
        ],
        "why": "needn't + V — о настоящем и будущем. Здесь дело уже сделано: needn't *have* made."
       },
       {
        "a": [
         "didn't have to make",
         "did not have to make"
        ],
        "why": "По заданию нужна форма needn't have + V3: она прямо говорит, что сделали зря."
       },
       {
        "a": [
         "needn't to have made"
        ],
        "why": "Без to: needn't have made."
       }
      ],
      "other": "Нужно: needn't have made."
     }
    },
    {
     "q": "Our new flat had furniture, so we ___ (bring) our old sofa. Now we've got two!",
     "answers": [
      "needn't have brought",
      "need not have brought"
     ],
     "why": "Диван привезли, а он не понадобился: *needn't have brought*.",
     "wrong": [
      {
       "a": [
        "needn't have bring",
        "needn't have bringed",
        "needn't have brang"
       ],
       "why": "После needn't have — третья форма: bring → *brought*."
      },
      {
       "a": [
        "needn't bring",
        "need not bring"
       ],
       "why": "needn't + V — о настоящем и будущем. Здесь дело уже сделано: needn't *have* brought."
      },
      {
       "a": [
        "didn't have to bring",
        "did not have to bring"
       ],
       "why": "По заданию нужна форма needn't have + V3: она прямо говорит, что сделали зря."
      },
      {
       "a": [
        "needn't to have brought"
       ],
       "why": "Без to: needn't have brought."
      }
     ],
     "other": "Нужно: needn't have brought.",
     "retry": {
      "q": "I ___ (take) my winter coat on holiday. It was warm all week, and the coat stayed in my suitcase.",
      "answers": [
       "needn't have taken",
       "need not have taken"
      ],
      "why": "Пальто взял, а оно пролежало в чемодане: *needn't have taken*.",
      "wrong": [
       {
        "a": [
         "needn't have take",
         "needn't have took",
         "needn't have taked"
        ],
        "why": "После needn't have — третья форма: take → *taken*."
       },
       {
        "a": [
         "needn't take",
         "need not take"
        ],
        "why": "needn't + V — о настоящем и будущем. Здесь дело уже сделано: needn't *have* taken."
       },
       {
        "a": [
         "didn't have to take",
         "did not have to take"
        ],
        "why": "По заданию нужна форма needn't have + V3: она прямо говорит, что сделали зря."
       },
       {
        "a": [
         "needn't to have taken"
        ],
        "why": "Без to: needn't have taken."
       }
      ],
      "other": "Нужно: needn't have taken."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери комментарий",
   "say": "Соедини ситуацию и подходящий комментарий.",
   "hint": "Сделали, но зря — *needn't have* + V3. Делать не пришлось — *didn't have to* + V.",
   "items": [
    {
     "pairs": [
      {
       "l": "I took a taxi, but the station was just round the corner.",
       "r": "You needn't have taken a taxi.",
       "why": "Такси взял, а вокзал рядом — зря: *needn't have taken*."
      },
      {
       "l": "Our neighbour lent us his ladder.",
       "r": "So we didn't have to buy one.",
       "why": "Сосед дал лестницу — покупать не пришлось: *didn't have to buy*."
      },
      {
       "l": "I cooked dinner, but everyone had already eaten.",
       "r": "You needn't have cooked.",
       "why": "Ужин приготовил, а все уже поели — зря: *needn't have cooked*."
      },
      {
       "l": "The meeting was cancelled, so I stayed at home.",
       "r": "So you didn't have to go.",
       "why": "Встречу отменили — идти не пришлось: *didn't have to go*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I painted the fence, but the new owners are going to pull it down.",
        "r": "You needn't have painted it.",
        "why": "Забор покрасил, а его снесут — зря: *needn't have painted*."
       },
       {
        "l": "My cousin fixed our leaking tap for free.",
        "r": "So you didn't have to call a plumber.",
        "why": "Кузен починил кран — звать сантехника не пришлось: *didn't have to call*."
       },
       {
        "l": "I wrote a long letter, but they wanted only a short email.",
        "r": "You needn't have written so much.",
        "why": "Длинное письмо написал, а нужно было короткое — зря: *needn't have written*."
       },
       {
        "l": "The shop delivered our new fridge.",
        "r": "So we didn't have to carry it home.",
        "why": "Магазин привёз холодильник — нести его не пришлось: *didn't have to carry*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Переезд закончен",
   "hint": "Сделали, но зря — *needn't have* + V3 (hired, made). Делать не пришлось — *didn't have to* + V (buy, hire).",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек весь день перевозили вещи в новую квартиру. Вечером они обсуждают, что было лишним.",
     "lines": [
      {
       "who": 0,
       "t": "Phew! Everything is in the new flat at last."
      },
      {
       "who": 1,
       "t": "Yes, but we ___ hired such a big van. Half of it was empty!",
       "opts": [
        {
         "t": "needn't have",
         "ok": true,
         "why": "Фургон уже взяли, а он был полупустой: *needn't have* + V3 (hired)."
        },
        {
         "t": "didn't have to",
         "why": "После didn't have to — глагол как в словаре (hire), а здесь hired. Взяли зря — needn't have hired."
        },
        {
         "t": "needn't",
         "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* hired."
        }
       ]
      },
      {
       "who": 0,
       "t": "True. And the old owners left their curtains, so we ___ buy new ones.",
       "opts": [
        {
         "t": "didn't have to",
         "ok": true,
         "why": "Шторы оставили — покупать новые не пришлось: *didn't have to* + V."
        },
        {
         "t": "needn't have",
         "why": "needn't have + V3 — «купили, но зря». Но шторы не покупали, и после пропуска buy, а не bought: didn't have to buy."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «нельзя». Покупать не запрещали — просто не было нужды: didn't have to."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. Oh, and I spent two hours wrapping all the plates in newspaper."
      },
      {
       "who": 0,
       "t": "Oh, Jack, you ___ done that! I bought lots of bubble wrap.",
       "opts": [
        {
         "t": "needn't have",
         "ok": true,
         "why": "Тарелки уже завернул, а была пупырчатая плёнка — зря: *needn't have* + V3 (done)."
        },
        {
         "t": "didn't have to",
         "why": "После didn't have to — глагол как в словаре (do), а здесь done. Сделал зря — needn't have done."
        },
        {
         "t": "needn't to have",
         "why": "Без to: needn't have done."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, at least nothing broke!"
      }
     ],
     "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось.",
     "retry": {
      "names": [
       "Sophie",
       "Daniel"
      ],
      "scene": "Софи и Дэниел устроили праздник для соседей на своей улице. Теперь они вспоминают, как всё прошло.",
      "lines": [
       {
        "who": 0,
        "t": "The street party was great, wasn't it?"
       },
       {
        "who": 1,
        "t": "It was! But we ___ made so many sandwiches. Look, there are dozens left!",
        "opts": [
         {
          "t": "needn't have",
          "ok": true,
          "why": "Бутерброды сделали, а их осталось много — зря: *needn't have* + V3 (made)."
         },
         {
          "t": "didn't have to",
          "why": "После didn't have to — глагол как в словаре (make), а здесь made. Сделали зря — needn't have made."
         },
         {
          "t": "needn't",
          "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* made."
         }
        ]
       },
       {
        "who": 0,
        "t": "Never mind. And Mr Brown brought his garden chairs, so we ___ hire any.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "Мистер Браун принёс стулья — брать напрокат не пришлось: *didn't have to* + V."
         },
         {
          "t": "needn't have",
          "why": "needn't have + V3 — «сделали, но зря». Но стулья напрокат не брали, и после пропуска hire, а не hired: didn't have to hire."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «нельзя». Брать стулья напрокат не запрещали — просто не было нужды: didn't have to."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, that was kind of him. By the way, I phoned everyone to remind them about the party."
       },
       {
        "who": 0,
        "t": "You ___ phoned them. I put a note through every door!",
        "opts": [
         {
          "t": "needn't have",
          "ok": true,
          "why": "Всех обзвонил, а записки уже были — зря: *needn't have* + V3 (phoned)."
         },
         {
          "t": "didn't have to",
          "why": "После didn't have to — глагол как в словаре (phone), а здесь phoned. Позвонил зря — needn't have phoned."
         },
         {
          "t": "needn't to have",
          "why": "Без to: needn't have phoned."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha! No wonder everyone came."
       }
      ],
      "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сделали или нет?",
   "say": "Разложи фразы по столбикам.",
   "hint": "*needn't have* + V3 — сделали, но зря. *didn't have to* + V — делать не пришлось.",
   "items": [
    {
     "cols": [
      "Сделали, но зря",
      "Не делали: не было нужды"
     ],
     "cards": [
      {
       "t": "We needn't have booked a table. The café was empty.",
       "c": 0,
       "why": "needn't have booked — столик заказали, а кафе было пустым."
      },
      {
       "t": "She needn't have brought a map. Tom knew the way.",
       "c": 0,
       "why": "needn't have brought — карту взяла, а Том знал дорогу."
      },
      {
       "t": "I needn't have learnt all those dates. They weren't in the test.",
       "c": 0,
       "why": "needn't have learnt — даты выучил, а их не было в тесте."
      },
      {
       "t": "We didn't have to queue. Dad had bought the tickets online.",
       "c": 1,
       "why": "didn't have to queue — в очереди не стояли: билеты уже были."
      },
      {
       "t": "He didn't have to cook. His neighbours invited him to dinner.",
       "c": 1,
       "why": "didn't have to cook — не готовил: соседи позвали на ужин."
      },
      {
       "t": "They didn't have to walk. A friend gave them a lift.",
       "c": 1,
       "why": "didn't have to walk — пешком не шли: их подвезли."
      }
     ],
     "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось.",
     "retry": {
      "cols": [
       "Сделали, но зря",
       "Не делали: не было нужды"
      ],
      "cards": [
       {
        "t": "You needn't have ironed my shirt. I'm not going out.",
        "c": 0,
        "why": "needn't have ironed — рубашку погладили, а она не нужна."
       },
       {
        "t": "We needn't have left so early. The train was late.",
        "c": 0,
        "why": "needn't have left — вышли рано, а поезд опоздал."
       },
       {
        "t": "He needn't have paid for parking. It's free on Sundays.",
        "c": 0,
        "why": "needn't have paid — заплатил, а в воскресенье бесплатно."
       },
       {
        "t": "I didn't have to take the bus. My sister drove me.",
        "c": 1,
        "why": "didn't have to take — на автобусе не ехал: сестра подвезла."
       },
       {
        "t": "She didn't have to buy a dress. She borrowed one from Kate.",
        "c": 1,
        "why": "didn't have to buy — платье не покупала: взяла у Кейт."
       },
       {
        "t": "We didn't have to clean up. The hotel staff did it.",
        "c": 1,
        "why": "didn't have to clean up — не убирали: убрал персонал."
       }
      ],
      "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "say": "Перепиши с needn't have + третья форма. Need not have тоже засчитаем.",
   "hint": "«Было не нужно, но сделал» = *needn't have* + третья форма глагола.",
   "items": [
    {
     "src": "It wasn't necessary for you to paint the kitchen, but you did.",
     "task": "Скажи короче: You …",
     "answers": [
      "You needn't have painted the kitchen.",
      "You need not have painted the kitchen."
     ],
     "why": "Покрасил, хотя было не нужно → *needn't have painted*.",
     "wrong": [
      {
       "a": [
        "You didn't have to paint the kitchen.",
        "You did not have to paint the kitchen."
       ],
       "why": "didn't have to не говорит, что дело сделали. А здесь сделали, хоть и зря: needn't have painted."
      },
      {
       "a": [
        "You needn't paint the kitchen."
       ],
       "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* painted."
      },
      {
       "a": [
        "You needn't have paint the kitchen."
       ],
       "why": "После needn't have — третья форма: painted."
      }
     ],
     "other": "Нужно: You needn't have painted the kitchen.",
     "retry": {
      "src": "It wasn't necessary for Mark to buy a new phone, but he bought one.",
      "task": "Скажи короче: Mark …",
      "answers": [
       "Mark needn't have bought a new phone.",
       "Mark need not have bought a new phone."
      ],
      "why": "Купил, хотя было не нужно → *needn't have bought*.",
      "wrong": [
       {
        "a": [
         "Mark didn't have to buy a new phone.",
         "Mark did not have to buy a new phone."
        ],
        "why": "didn't have to не говорит, что дело сделали. А здесь сделали, хоть и зря: needn't have bought."
       },
       {
        "a": [
         "Mark needn't buy a new phone."
        ],
        "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* bought."
       },
       {
        "a": [
         "Mark needn't have buy a new phone."
        ],
        "why": "После needn't have — третья форма: bought."
       }
      ],
      "other": "Нужно: Mark needn't have bought a new phone."
     }
    },
    {
     "src": "It wasn't necessary for us to get up so early, but we did.",
     "task": "Скажи короче: We …",
     "answers": [
      "We needn't have got up so early.",
      "We need not have got up so early."
     ],
     "why": "Встали рано, хотя было не нужно → *needn't have got up*.",
     "wrong": [
      {
       "a": [
        "We didn't have to get up so early.",
        "We did not have to get up so early."
       ],
       "why": "didn't have to не говорит, что дело сделали. А здесь сделали, хоть и зря: needn't have got up."
      },
      {
       "a": [
        "We needn't get up so early."
       ],
       "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* got up."
      },
      {
       "a": [
        "We needn't have get up so early."
       ],
       "why": "После needn't have — третья форма: got up."
      }
     ],
     "other": "Нужно: We needn't have got up so early.",
     "retry": {
      "src": "It wasn't necessary for Anna to wash the car, but she washed it.",
      "task": "Скажи короче: Anna …",
      "answers": [
       "Anna needn't have washed the car.",
       "Anna need not have washed the car."
      ],
      "why": "Помыла, хотя было не нужно → *needn't have washed*.",
      "wrong": [
       {
        "a": [
         "Anna didn't have to wash the car.",
         "Anna did not have to wash the car."
        ],
        "why": "didn't have to не говорит, что дело сделали. А здесь сделали, хоть и зря: needn't have washed."
       },
       {
        "a": [
         "Anna needn't wash the car."
        ],
        "why": "needn't + V — о настоящем и будущем. О прошлом: needn't *have* washed."
       },
       {
        "a": [
         "Anna needn't have wash the car."
        ],
        "why": "После needn't have — третья форма: washed."
       }
      ],
      "other": "Нужно: Anna needn't have washed the car."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*needn't have* + V3 — дело сделали (зря). *didn't have to* — делать не пришлось.",
   "items": [
    {
     "q": "В четырёх фразах дело сделали, хотя было не нужно. В одной — не делали. Найди её.",
     "cards": [
      {
       "t": "We needn't have hurried.",
       "why": "Подходит: needn't have hurried — спешили, но зря."
      },
      {
       "t": "She needn't have phoned.",
       "why": "Подходит: needn't have phoned — позвонила, но зря."
      },
      {
       "t": "I needn't have worried.",
       "why": "Подходит: needn't have worried — волновался, но зря."
      },
      {
       "t": "He didn't have to wait, so he went straight in.",
       "ok": true,
       "why": "Лишнее: didn't have to wait — ждать не пришлось, он сразу вошёл. Здесь дело *не* делали."
      },
      {
       "t": "They needn't have taken a taxi.",
       "why": "Подходит: needn't have taken — взяли такси, но зря."
      }
     ],
     "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось.",
     "retry": {
      "q": "В четырёх фразах дело сделали, хотя было не нужно. В одной — не делали. Найди её.",
      "cards": [
       {
        "t": "You needn't have shouted.",
        "why": "Подходит: needn't have shouted — кричал, но зря."
       },
       {
        "t": "We needn't have packed so much.",
        "why": "Подходит: needn't have packed — набрали вещей, но зря."
       },
       {
        "t": "Kate didn't have to pay, because her ticket was free.",
        "ok": true,
        "why": "Лишнее: didn't have to pay — платить не пришлось, билет был бесплатный. Здесь дело *не* делали."
       },
       {
        "t": "He needn't have bought a ticket.",
        "why": "Подходит: needn't have bought — купил билет, но зря."
       },
       {
        "t": "I needn't have run.",
        "why": "Подходит: needn't have run — бежал, но зря."
       }
      ],
      "why": "needn't have + V3 — сделали, но зря; didn't have to + V — делать не пришлось."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После *needn't have* — третья форма глагола. После *didn't have to* — глагол как в словаре.",
   "items": [
    {
     "s": "You needn't have bring a cake. We've got two already.",
     "bad": 3,
     "fix": [
      "brought"
     ],
     "why": "После needn't have — третья форма: bring → *brought*.",
     "wrong": [
      {
       "a": [
        "bringed",
        "brung"
       ],
       "why": "У bring неправильная третья форма: *brought*."
      },
      {
       "a": [
        "bringing"
       ],
       "why": "После needn't have — третья форма, не -ing: brought."
      }
     ],
     "pick": {
      "1": "needn't — верно: «не нужно было».",
      "2": "have — верно: needn't *have* + V3."
     },
     "retry": {
      "s": "We needn't have take the car. The shop was really close.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После needn't have — третья форма: take → *taken*.",
      "wrong": [
       {
        "a": [
         "took"
        ],
        "why": "took — вторая форма. После needn't have — третья: *taken*."
       },
       {
        "a": [
         "taked"
        ],
        "why": "У take неправильная третья форма: *taken*."
       }
      ],
      "pick": {
       "1": "needn't — верно: «не нужно было».",
       "2": "have — верно: needn't *have* + V3."
      }
     }
    },
    {
     "s": "We didn't have to paid for the concert. It was free.",
     "bad": 4,
     "fix": [
      "pay"
     ],
     "why": "После didn't have to — глагол как в словаре: *pay*.",
     "wrong": [
      {
       "a": [
        "paying"
       ],
       "why": "После to — глагол без -ing: *pay*."
      },
      {
       "a": [
        "payed"
       ],
       "why": "После didn't have to — глагол как в словаре, без окончаний: *pay*."
      }
     ],
     "pick": {
      "1": "didn't — верно: didn't have to.",
      "3": "to — верно: didn't have *to* + глагол."
     },
     "retry": {
      "s": "She didn't have to bought a dress. Her sister lent her one.",
      "bad": 4,
      "fix": [
       "buy"
      ],
      "why": "После didn't have to — глагол как в словаре: *buy*.",
      "wrong": [
       {
        "a": [
         "buying"
        ],
        "why": "После to — глагол без -ing: *buy*."
       },
       {
        "a": [
         "buys"
        ],
        "why": "После didn't have to — глагол как в словаре, без -s: *buy*."
       }
      ],
      "pick": {
       "1": "didn't — верно: didn't have to.",
       "3": "to — верно: didn't have *to* + глагол."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что было зря?",
   "hint": "Ищи глаголы после *needn't have*: это то, что сделали, хотя было не нужно.",
   "items": [
    {
     "task": "Нажми на все действия, которые сделали зря.",
     "text": "What a day! I needn't have left home so early, because the shop opened at ten. I didn't have to pay for the bus: a friend gave me a lift. And I needn't have bought a new charger. My old one was in my bag all the time!",
     "ok": [
      6,
      34
     ],
     "notes": {
      "6": "needn't have left — вышел рано, а магазин открылся в десять. Зря.",
      "20": "didn't have to pay — платить за автобус не пришлось: его подвезли. Это не «зря».",
      "34": "needn't have bought — купил зарядку, а старая была в сумке. Зря."
     },
     "why": "Сделали зря — глагол после *needn't have*. После *didn't have to* — то, что делать не пришлось.",
     "retry": {
      "task": "Нажми на все действия, которые сделали зря.",
      "text": "Our trip to the lake was fun, but I needn't have packed three jumpers: it was hot! We didn't have to cook, because there was a café by the lake. And Mum needn't have worried about us at all.",
      "ok": [
       11,
       34
      ],
      "notes": {
       "11": "needn't have packed — взял три свитера, а было жарко. Зря.",
       "21": "didn't have to cook — готовить не пришлось: было кафе. Это не «зря».",
       "34": "needn't have worried — мама волновалась, хотя было не нужно. Зря."
      },
      "why": "Сделали зря — глагол после *needn't have*. После *didn't have to* — то, что делать не пришлось."
     }
    }
   ]
  }
 ]
};
