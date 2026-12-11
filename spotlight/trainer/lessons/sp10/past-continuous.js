/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Continuous",
 "title": "Past Continuous: I was reading at 6 o'clock",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Continuous (was / were + V-ing) — действие *шло* в какой-то момент прошлого: «вчера в шесть я как раз читал». Им же рисуют фон рассказа.",
  "table": {
   "title": "Как строится",
   "head": [
    "Кто",
    "Форма и пример"
   ],
   "rows": [
    [
     "I, he, she, it",
     "{b:was} + глагол{o:-ing}\nI {b:was} read{o:ing}.\nЯ читал."
    ],
    [
     "you, we, they",
     "{b:were} + глагол{o:-ing}\nThey {b:were} swimm{o:ing}.\nОни плавали."
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда нужен",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Шло в момент прошлого\n{p:at 6 o'clock yesterday, all morning}",
      "{p:At 6 o'clock yesterday} I {b:was packing} my suitcase.\nВчера в 6 часов я как раз собирал чемодан."
     ],
     [
      "Фон рассказа: погода, обстановка",
      "The sun {b:was shining} and the birds {b:were singing}.\nСветило солнце, пели птицы."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We was lying on the beach at noon.",
    "good": "We were lying on the beach at noon.",
    "why": "we — *were*."
   },
   {
    "bad": "At 8 pm I was swim in the pool.",
    "good": "At 8 pm I was swimming in the pool.",
    "why": "После was / were — глагол с *-ing*."
   },
   {
    "bad": "The kids were siting by the fire.",
    "good": "The kids were sitting by the fire.",
    "why": "sit → si*tt*ing: короткий слог — согласная удваивается."
   }
  ],
  "remember": "Действие *было в процессе* в тот момент — {b:was / were} + V{o:-ing}. Закончилось ли оно потом — неважно.",
  "note": "Правописание -ing: write → writing, swim → swimming, lie → lying. Подсказки: at 5 o'clock yesterday, all day / night / morning, at that time.",
  "examples": [
   {
    "en": "At ten o'clock last night we were flying over the Alps.",
    "ru": "Вчера в десять вечера мы как раз летели над Альпами."
   },
   {
    "en": "Dad was driving all morning.",
    "ru": "Папа всё утро был за рулём."
   },
   {
    "en": "It was a hot day. People were sunbathing and children were building sandcastles.",
    "ru": "Был жаркий день. Люди загорали, дети строили замки из песка."
   },
   {
    "en": "A cold wind was blowing from the sea.",
    "ru": "С моря дул холодный ветер."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "was или were?",
   "hint": "I, he, she, it — was; you, we, they — were. Потом глагол с -ing.",
   "items": [
    {
     "q": "At 7 o'clock yesterday morning we ___ for the airport.",
     "opts": [
      {
       "t": "were leaving",
       "ok": true,
       "why": "*we* — were, и действие шло в 7 утра: *were leaving*."
      },
      {
       "t": "was leaving",
       "why": "С *we* — *were*, а не was."
      },
      {
       "t": "were leave",
       "why": "После were — глагол с -ing: *were leaving*."
      }
     ],
     "retry": {
      "q": "At midnight my little brother ___ in the back of the car.",
      "opts": [
       {
        "t": "was sleeping",
        "ok": true,
        "why": "*my brother* — он: was. Действие шло в полночь: *was sleeping*."
       },
       {
        "t": "were sleeping",
        "why": "*my brother* — он один: *was*."
       },
       {
        "t": "was sleep",
        "why": "После was — глагол с -ing: *was sleeping*."
       }
      ]
     }
    },
    {
     "q": "It was a lovely evening. A warm breeze ___ from the sea.",
     "opts": [
      {
       "t": "was blowing",
       "ok": true,
       "why": "Фон рассказа: ветерок дул в тот вечер — *was blowing*."
      },
      {
       "t": "were blowing",
       "why": "*a breeze* — один: *was*."
      },
      {
       "t": "blowing",
       "why": "Без was не обойтись: *was blowing*."
      }
     ],
     "retry": {
      "q": "The streets were busy. Tourists ___ photos of the old castle.",
      "opts": [
       {
        "t": "were taking",
        "ok": true,
        "why": "Фон рассказа: туристы фотографировали в тот момент — *were taking*."
       },
       {
        "t": "was taking",
        "why": "*tourists* — они: *were*."
       },
       {
        "t": "were take",
        "why": "После were — глагол с -ing: *were taking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Continuous. Сокращения не нужны: was / were + V-ing.",
   "hint": "was / were + глагол с -ing. Не забудь про правописание: swim — swimming, write — writing.",
   "items": [
    {
     "q": "At 3 pm yesterday I ___ (swim) in the hotel pool.",
     "answers": [
      "was swimming"
     ],
     "why": "Действие шло в 3 часа дня: *was swimming* (m удваивается).",
     "wrong": [
      {
       "a": [
        "was swiming"
       ],
       "why": "swim → swi*mm*ing: m удваивается."
      },
      {
       "a": [
        "were swimming"
       ],
       "why": "С *I* — *was*."
      },
      {
       "a": [
        "swam",
        "was swim"
       ],
       "why": "Действие шло в тот момент — was + V-ing: *was swimming*."
      }
     ],
     "other": "Нужно was / were + swimming.",
     "retry": {
      "q": "At this time last Sunday Mum ___ (write) postcards to her friends.",
      "answers": [
       "was writing"
      ],
      "why": "Действие шло в тот момент: *was writing* (e выпадает).",
      "wrong": [
       {
        "a": [
         "was writeing"
        ],
        "why": "write → writ*ing*: немая e перед -ing выпадает."
       },
       {
        "a": [
         "were writing"
        ],
        "why": "*Mum* — она: *was*."
       },
       {
        "a": [
         "wrote",
         "was write"
        ],
        "why": "Действие шло в тот момент — was + V-ing: *was writing*."
       }
      ],
      "other": "Нужно was / were + writing."
     }
    },
    {
     "q": "It was a perfect day. Little boats ___ (sail) across the bay.",
     "answers": [
      "were sailing"
     ],
     "why": "Фон рассказа, *boats* — их много: *were sailing*.",
     "wrong": [
      {
       "a": [
        "was sailing"
       ],
       "why": "*boats* — их много: *were*."
      },
      {
       "a": [
        "sailed",
        "were sail"
       ],
       "why": "Это фон рассказа — was / were + V-ing: *were sailing*."
      }
     ],
     "other": "Нужно were + sailing.",
     "retry": {
      "q": "It was a cold night. Snow ___ (fall) on the little village.",
      "answers": [
       "was falling"
      ],
      "why": "Фон рассказа, *snow* — оно: *was falling*.",
      "wrong": [
       {
        "a": [
         "were falling"
        ],
        "why": "*snow* — одно: *was*."
       },
       {
        "a": [
         "fell",
         "was fall"
        ],
        "why": "Это фон рассказа — was / were + V-ing: *was falling*."
       }
      ],
      "other": "Нужно was + falling."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Картина на пляже",
   "say": "Собери описание: соедини начало и конец предложения.",
   "hint": "Смотри и на смысл, и на форму: один — was, много — were.",
   "items": [
    {
     "pairs": [
      {
       "l": "The sun",
       "r": "was shining brightly.",
       "why": "Солнце — одно (was), и оно светит."
      },
      {
       "l": "The waves",
       "r": "were crashing on the rocks.",
       "why": "Волны — их много (were), бились о скалы."
      },
      {
       "l": "Two fishermen",
       "r": "were mending their nets.",
       "why": "Рыбаки — их двое (were), чинили сети."
      },
      {
       "l": "My little brother",
       "r": "was building a sandcastle.",
       "why": "Брат — один (was), строил замок из песка."
      },
      {
       "l": "Seagulls",
       "r": "were flying over the boats.",
       "why": "Чайки — их много (were), летали над лодками."
      },
      {
       "l": "A cold wind",
       "r": "was blowing from the sea.",
       "why": "Ветер — один (was), дул с моря."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The rain",
        "r": "was falling all night.",
        "why": "Дождь — один (was), шёл всю ночь."
       },
       {
        "l": "Our tents",
        "r": "were shaking in the wind.",
        "why": "Палатки — их много (were), тряслись на ветру."
       },
       {
        "l": "Dad",
        "r": "was trying to light a fire.",
        "why": "Папа — один (was), пытался развести костёр."
       },
       {
        "l": "My sisters",
        "r": "were singing camp songs.",
        "why": "Сёстры — их много (were), пели песни."
       },
       {
        "l": "Two owls",
        "r": "were hooting in the trees.",
        "why": "Совы — их две (were), ухали на деревьях."
       },
       {
        "l": "The moon",
        "r": "was hiding behind the clouds.",
        "why": "Луна — одна (was), пряталась за тучами."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Continuous",
   "hint": "Past Continuous — was / were и сразу глагол с -ing. Если после was / were идёт прилагательное или существительное — это просто «был».",
   "items": [
    {
     "task": "Нажми на все was / were, которые входят в Past Continuous (за ними идёт глагол с -ing).",
     "text": "It was a warm evening. The sun was setting and some children were playing on the beach. I was tired, so I was sitting in a café. A waiter was cleaning the tables.",
     "ok": [
      7,
      12,
      22,
      29
     ],
     "notes": {
      "1": "Здесь was — «был»: It was a warm evening. За ним нет глагола с -ing.",
      "7": "was setting — Past Continuous: солнце садилось.",
      "12": "were playing — Past Continuous: дети играли.",
      "18": "Здесь was — «был»: I was tired (устал). За ним нет глагола с -ing.",
      "22": "was sitting — Past Continuous: я сидел.",
      "29": "was cleaning — Past Continuous: официант протирал столы."
     },
     "why": "Past Continuous — это was / were + V-ing: *was setting, were playing, was sitting, was cleaning*. *It was a warm evening* и *I was tired* — просто «был, была».",
     "retry": {
      "task": "Нажми на все was / were, которые входят в Past Continuous (за ними идёт глагол с -ing).",
      "text": "It was cold and foggy. Two old men were fishing from the bridge and a dog was barking somewhere. We were hungry, so we were looking for a restaurant.",
      "ok": [
       8,
       16,
       24
      ],
      "notes": {
       "1": "Здесь was — «было»: It was cold and foggy. За ним нет глагола с -ing.",
       "16": "was barking — Past Continuous: собака лаяла.",
       "8": "were fishing — Past Continuous: старики рыбачили.",
       "20": "Здесь were — «были»: We were hungry. За ним нет глагола с -ing.",
       "24": "were looking — Past Continuous: мы искали ресторан."
      },
      "why": "Past Continuous — это was / were + V-ing: *were fishing, was barking, were looking*. *It was cold* и *We were hungry* — просто «было, были»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Когда погас свет",
   "hint": "Что делали в тот момент — was / were + V-ing. I, he, she, it — was; you, we, they — were.",
   "items": [
    {
     "names": [
      "Mia",
      "Sam"
     ],
     "scene": "Вчера в 8 вечера во всём отеле погас свет. Утром Мия и Сэм рассказывают друг другу, кто что в тот момент делал.",
     "lines": [
      {
       "who": 0,
       "t": "What a night! At 8 o'clock I ___ a shower.",
       "opts": [
        {
         "t": "was having",
         "ok": true,
         "why": "В 8 часов действие шло: *was having* a shower."
        },
        {
         "t": "were having",
         "why": "С *I* — *was*."
        },
        {
         "t": "was have",
         "why": "После was — глагол с -ing: *was having*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! My parents ___ dinner in the restaurant.",
       "opts": [
        {
         "t": "were having",
         "ok": true,
         "why": "*my parents* — они: were. Ужин шёл в тот момент: *were having*."
        },
        {
         "t": "was having",
         "why": "*my parents* — их двое: *were*."
        },
        {
         "t": "having",
         "why": "Без were не обойтись: *were having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And you?"
      },
      {
       "who": 1,
       "t": "I ___ on the balcony and looking at the stars. It was beautiful!",
       "opts": [
        {
         "t": "was sitting",
         "ok": true,
         "why": "Действие шло в тот момент: *was sitting* (t удваивается)."
        },
        {
         "t": "was siting",
         "why": "sit → si*tt*ing: t удваивается."
        },
        {
         "t": "were sitting",
         "why": "С *I* — *was*."
        }
       ]
      }
     ],
     "why": "Все говорят о том, что *шло* в 8 часов вечера: was / were + V-ing.",
     "retry": {
      "names": [
       "Ben",
       "Lily"
      ],
      "scene": "Бен звонил Лили вчера в 5 часов, но она не ответила. Теперь они выясняют почему.",
      "lines": [
       {
        "who": 0,
        "t": "I called you at 5 yesterday. Where were you?"
       },
       {
        "who": 1,
        "t": "Sorry! At 5 I ___ in the lake with my cousins.",
        "opts": [
         {
          "t": "was swimming",
          "ok": true,
          "why": "В 5 часов действие шло: *was swimming*."
         },
         {
          "t": "was swiming",
          "why": "swim → swi*mm*ing: m удваивается."
         },
         {
          "t": "swimming",
          "why": "Без was не обойтись: *was swimming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your parents? I called them too!"
       },
       {
        "who": 1,
        "t": "They ___ in the garden, so they didn't hear the phone.",
        "opts": [
         {
          "t": "were working",
          "ok": true,
          "why": "*they* — were. Действие шло в тот момент: *were working*."
         },
         {
          "t": "was working",
          "why": "С *they* — *were*."
         },
         {
          "t": "were work",
          "why": "После were — глагол с -ing: *were working*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my phone ___ in my bag on the beach!",
        "opts": [
         {
          "t": "was lying",
          "ok": true,
          "why": "*my phone* — он: was. Телефон в тот момент лежал в сумке: *was lying*."
         },
         {
          "t": "was lieing",
          "why": "lie → l*y*ing: ie меняется на y."
         },
         {
          "t": "were lying",
          "why": "*my phone* — один: *was*."
         }
        ]
       }
      ],
      "why": "Друзья говорят о том, что *шло* вчера в 5 часов: was / were + V-ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "was или were?",
   "say": "Разложи начала предложений: с чем нужно was + V-ing, а с чем were + V-ing.",
   "hint": "Один человек или предмет — was. Несколько — were. Everybody — это «каждый», значит was.",
   "items": [
    {
     "cols": [
      "was + V-ing",
      "were + V-ing"
     ],
     "why": "Один (he, she, it, everybody) — was; много (they, we, you) — were.",
     "cards": [
      {
       "t": "My best friend …",
       "c": 0,
       "why": "Друг один — *was*."
      },
      {
       "t": "Everybody on the bus …",
       "c": 0,
       "why": "*everybody* — «каждый»: *was*."
      },
      {
       "t": "The wind …",
       "c": 0,
       "why": "Ветер — он: *was*."
      },
      {
       "t": "Tom and his sister …",
       "c": 1,
       "why": "Двое — *were*."
      },
      {
       "t": "Two tourists …",
       "c": 1,
       "why": "Двое — *were*."
      },
      {
       "t": "You and your family …",
       "c": 1,
       "why": "Вы с семьёй — *were*."
      }
     ],
     "retry": {
      "cols": [
       "was + V-ing",
       "were + V-ing"
      ],
      "why": "Один (he, she, it, everybody) — was; много (they, we, you) — were.",
      "cards": [
       {
        "t": "Our guide …",
        "c": 0,
        "why": "Гид один — *was*."
       },
       {
        "t": "Everyone in the hotel …",
        "c": 0,
        "why": "*everyone* — «каждый»: *was*."
       },
       {
        "t": "The rain …",
        "c": 0,
        "why": "Дождь — он: *was*."
       },
       {
        "t": "My parents …",
        "c": 1,
        "why": "Родители — они: *were*."
       },
       {
        "t": "Some kids …",
        "c": 1,
        "why": "Дети — их несколько: *were*."
       },
       {
        "t": "Anna and I …",
        "c": 1,
        "why": "Анна и я — мы: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Что делали в тот момент?",
   "say": "Прочитай, когда действие началось и закончилось. Скажи, что человек делал в указанный момент — в Past Continuous.",
   "hint": "Начал раньше, закончил позже — значит, в тот момент действие шло: was / were + V-ing.",
   "items": [
    {
     "src": "Ann started reading at 4 o'clock. She stopped at 6. (at 5 o'clock)",
     "task": "Начни так: At 5 o'clock Ann …",
     "answers": [
      "At 5 o'clock Ann was reading.",
      "At five o'clock Ann was reading."
     ],
     "why": "В 5 часов чтение шло (началось в 4, кончилось в 6): *Ann was reading*.",
     "wrong": [
      {
       "a": [
        "At 5 o'clock Ann read.",
        "At 5 o'clock Ann reads."
       ],
       "why": "В 5 часов действие было в процессе: *was reading*."
      },
      {
       "a": [
        "At 5 o'clock Ann were reading."
       ],
       "why": "*Ann* — она: *was*."
      }
     ],
     "other": "Нужно: At 5 o'clock Ann was reading.",
     "retry": {
      "src": "The boys started playing volleyball at 10 am. They stopped at 12. (at 11 o'clock)",
      "task": "Начни так: At 11 o'clock the boys …",
      "answers": [
       "At 11 o'clock the boys were playing volleyball.",
       "At eleven o'clock the boys were playing volleyball."
      ],
      "why": "В 11 часов игра шла (началась в 10, кончилась в 12): *the boys were playing volleyball*.",
      "wrong": [
       {
        "a": [
         "At 11 o'clock the boys played volleyball."
        ],
        "why": "В 11 часов действие было в процессе: *were playing*."
       },
       {
        "a": [
         "At 11 o'clock the boys was playing volleyball."
        ],
        "why": "*the boys* — они: *were*."
       }
      ],
      "other": "Нужно: At 11 o'clock the boys were playing volleyball."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Проверь три вещи: was или were, есть ли -ing, правильно ли написан глагол с -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "At noon we were lying on the beach.",
       "ok": true,
       "why": "we — were, lie → lying. Верно.",
       "brief": "were lying — верно."
      },
      {
       "s": "The children was playing in the sea.",
       "ok": false,
       "why": "*the children* — их много: *were playing*.",
       "brief": "Нужно were."
      },
      {
       "s": "Dad was driving all morning.",
       "ok": true,
       "why": "Dad — was, и всё утро шло действие. Верно.",
       "brief": "was driving — верно."
      },
      {
       "s": "At 6 pm I was make a sandwich.",
       "ok": false,
       "why": "После was — глагол с -ing: *was making*.",
       "brief": "Нужно making."
      },
      {
       "s": "Some people were swiming in the lake.",
       "ok": false,
       "why": "swim → swi*mm*ing: m удваивается.",
       "brief": "Нужно swimming."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Continuous: was (один) / were (много) + глагол с -ing, написанный по правилам.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "At 9 pm they were watching the fireworks.",
        "ok": true,
        "why": "they — were + watching. Верно.",
        "brief": "were watching — верно."
       },
       {
        "s": "My cousin were waiting for me at the station.",
        "ok": false,
        "why": "*my cousin* — один: *was waiting*.",
        "brief": "Нужно was."
       },
       {
        "s": "It was raining all night.",
        "ok": true,
        "why": "it — was + raining. Верно.",
        "brief": "was raining — верно."
       },
       {
        "s": "At 10 am we were run along the beach.",
        "ok": false,
        "why": "После were — глагол с -ing: *were running*.",
        "brief": "Нужно running."
       },
       {
        "s": "Two girls were writeing postcards.",
        "ok": false,
        "why": "write → writ*ing*: e выпадает.",
        "brief": "Нужно writing."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Continuous: was (один) / were (много) + глагол с -ing, написанный по правилам."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Когда (at…) + кто + was / were + V-ing + остальное.",
   "items": [
    {
     "ru": "В полночь мы сидели у костра.",
     "words": [
      "at",
      "midnight",
      "we",
      "were",
      "sitting",
      "around",
      "the",
      "campfire"
     ],
     "answer": "At midnight we were sitting around the campfire.",
     "alt": [
      "We were sitting around the campfire at midnight."
     ],
     "why": "В полночь действие шло: *we were sitting*.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "С *we* — *were*, а не was."
     },
     "other": "Начни с At midnight we were sitting…",
     "retry": {
      "ru": "Вчера в 4 часа моя сестра каталась на лодке.",
      "words": [
       "at",
       "4",
       "o'clock",
       "yesterday",
       "my",
       "sister",
       "was",
       "sailing",
       "a",
       "boat"
      ],
      "answer": "At 4 o'clock yesterday my sister was sailing a boat.",
      "alt": [
       "My sister was sailing a boat at 4 o'clock yesterday.",
       "Yesterday at 4 o'clock my sister was sailing a boat."
      ],
      "why": "В тот момент действие шло: *my sister was sailing*.",
      "extra": [
       "were"
      ],
      "extraWhy": {
       "were": "*my sister* — одна: *was*, а не were."
      },
      "other": "Начни с At 4 o'clock yesterday my sister was…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь was / were и глагол с -ing.",
   "items": [
    {
     "s": "The birds was singing in the trees.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "*the birds* — их много: *were singing*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Это прошлое: *were*."
      }
     ],
     "retry": {
      "s": "My uncle were fishing on the river.",
      "bad": 2,
      "fix": [
       "was"
      ],
      "why": "*my uncle* — один: *was fishing*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Это прошлое: *was*."
       }
      ],
      "pick": {
       "3": "*fishing* — верно. Ошибка в was / were."
      }
     },
     "pick": {
      "3": "*singing* — верно. Ошибка в was / were."
     }
    },
    {
     "s": "At 8 am the children were swiming in the pool.",
     "bad": 6,
     "fix": [
      "swimming"
     ],
     "why": "swim → swi*mm*ing: m удваивается.",
     "wrong": [
      {
       "a": [
        "swim",
        "swam"
       ],
       "why": "После were — глагол с -ing: *swimming*."
      }
     ],
     "retry": {
      "s": "At noon Kate was lieing in a hammock.",
      "bad": 4,
      "fix": [
       "lying"
      ],
      "why": "lie → l*y*ing: ie меняется на y.",
      "wrong": [
       {
        "a": [
         "lie",
         "lay"
        ],
        "why": "После was — глагол с -ing: *lying*."
       }
      ],
      "pick": {
       "3": "*was* — верно: Kate. Ошибка в глаголе."
      }
     },
     "pick": {
      "5": "*were* — верно: children. Ошибка в глаголе."
     }
    }
   ]
  }
 ]
};
