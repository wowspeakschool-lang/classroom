/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-uses",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple",
 "title": "Past Simple: значения — I got up, had breakfast and left",
 "memo": {
  "rule": "Past Simple (V2 / -ed) — о прошлом, которое *закончилось* и с настоящим не связано. Три главных случая — в таблице.",
  "table": {
   "title": "Когда нужен Past Simple",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Закончилось, время названо или понятно\n{p:last summer, ago, in 2019}",
     "We {b:flew} to Rome {p:last summer}.\nПрошлым летом мы летали в Рим."
    ],
    [
     "Привычка, повторялось в прошлом\n{p:often, always, every summer}",
     "As a child, I {p:often} {b:stayed} at my gran's.\nВ детстве я часто гостил у бабушки."
    ],
    [
     "Цепочка: одно за другим\n{p:first, then, after that}",
     "She {b:woke up}, {b:packed} her bag and {b:left}.\nОна проснулась, собрала сумку и ушла."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как строится",
    "head": [
     "Глагол",
     "Past Simple — одна форма для всех"
    ],
    "rows": [
     [
      "правильный",
      "visit → visit{o:ed}\nstay → stay{o:ed}\ntravel → travel{o:led}"
     ],
     [
      "неправильный",
      "go → {b:went}, fly → {b:flew}\ntake → {b:took}, buy → {b:bought}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We have visited Paris last year.",
    "good": "We visited Paris last year.",
    "why": "Время названо (last year) — только Past Simple."
   },
   {
    "bad": "When I was little, I go to the beach every day.",
    "good": "When I was little, I went to the beach every day.",
    "why": "Привычка в прошлом — тоже Past Simple."
   },
   {
    "bad": "Yesterday I get up, had breakfast and left.",
    "good": "Yesterday I got up, had breakfast and left.",
    "why": "В цепочке *все* глаголы — в Past Simple."
   }
  ],
  "remember": "Действие закончилось, и связи с «сейчас» нет — {b:V2 / -ed}. Это и одно действие, и привычка в прошлом, и цепочка действий.",
  "note": "Время может быть не названо, но понятно: I bought this hat in Mexico (= когда был в Мексике). Неправильные глаголы — по таблице Irregular Verbs в конце учебника.",
  "examples": [
   {
    "en": "Last August we went camping in Scotland.",
    "ru": "В августе прошлого года мы ходили в поход в Шотландии."
   },
   {
    "en": "When I was ten, we often spent our holidays by the sea.",
    "ru": "Когда мне было десять, мы часто проводили каникулы на море."
   },
   {
    "en": "The plane landed, we collected our luggage and took a taxi to the hotel.",
    "ru": "Самолёт приземлился, мы забрали багаж и поехали на такси в отель."
   },
   {
    "en": "I bought this hat in Mexico.",
    "ru": "Я купил эту шляпу в Мексике."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Время названо или понятно, действие закончилось — Past Simple (V2 / -ed).",
   "items": [
    {
     "q": "We ___ to Greece last summer.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "Время названо (*last summer*), поездка закончилась — Past Simple: *went*."
      },
      {
       "t": "have gone",
       "why": "Present Perfect не сочетается с *last summer*. Время названо — *went*."
      },
      {
       "t": "go",
       "why": "*go* — настоящее время, «ездим обычно». А речь о прошлом лете: *went*."
      }
     ],
     "retry": {
      "q": "My parents ___ their first holiday abroad in 2010.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "Время названо (*in 2010*) — Past Simple: *had*."
       },
       {
        "t": "have had",
        "why": "С *in 2010* Present Perfect не используют. Нужно *had*."
       },
       {
        "t": "have",
        "why": "*have* — настоящее время. А это было в 2010 году: *had*."
       }
      ]
     }
    },
    {
     "q": "When I was a child, I ___ every summer at my grandparents' farm.",
     "opts": [
      {
       "t": "spent",
       "ok": true,
       "why": "Привычка в прошлом (*every summer*, *when I was a child*) — Past Simple: *spent*."
      },
      {
       "t": "spend",
       "why": "*spend* — так бывает сейчас. А речь о детстве: *spent*."
      },
      {
       "t": "have spent",
       "why": "Детство закончилось, связи с «сейчас» нет — не Present Perfect, а *spent*."
      }
     ],
     "retry": {
      "q": "Before he got a car, Dad always ___ to work by bike.",
      "opts": [
       {
        "t": "went",
        "ok": true,
        "why": "Привычка в прошлом (*always*, до покупки машины) — Past Simple: *went*."
       },
       {
        "t": "goes",
        "why": "*goes* — так бывает сейчас. А это было раньше, теперь у папы машина: *went*."
       },
       {
        "t": "has gone",
        "why": "Привычка закончилась — не Present Perfect, а *went*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой случай?",
   "say": "Разложи предложения: одно законченное действие, привычка в прошлом или цепочка действий.",
   "hint": "Ищи подсказки: last…, ago, in… — одно действие; often, always, every… — привычка; несколько глаголов подряд — цепочка.",
   "items": [
    {
     "cols": [
      "Одно действие",
      "Привычка",
      "Цепочка"
     ],
     "why": "Все три случая — Past Simple. Различаются подсказками: время (last, ago), частота (often, every), несколько действий подряд.",
     "cards": [
      {
       "t": "We flew to Spain two years ago.",
       "c": 0,
       "why": "*two years ago* — одно законченное действие."
      },
      {
       "t": "I lost my passport at the airport last week.",
       "c": 0,
       "why": "*last week* — одно законченное действие."
      },
      {
       "t": "As kids, we often played on the beach all day.",
       "c": 1,
       "why": "*often* — повторялось в детстве: привычка."
      },
      {
       "t": "Every winter my family went skiing in the Alps.",
       "c": 1,
       "why": "*every winter* — повторялось: привычка."
      },
      {
       "t": "He unpacked, had a shower and went to bed.",
       "c": 2,
       "why": "Три действия одно за другим — цепочка."
      },
      {
       "t": "We bought tickets, got on the train and found our seats.",
       "c": 2,
       "why": "Действия идут одно за другим — цепочка."
      }
     ],
     "retry": {
      "cols": [
       "Одно действие",
       "Привычка",
       "Цепочка"
      ],
      "why": "Все три случая — Past Simple. Различаются подсказками: время (last, ago), частота (often, every), несколько действий подряд.",
      "cards": [
       {
        "t": "My aunt visited Egypt in 2018.",
        "c": 0,
        "why": "*in 2018* — одно законченное действие."
       },
       {
        "t": "Our flight left an hour late yesterday.",
        "c": 0,
        "why": "*yesterday* — одно законченное действие."
       },
       {
        "t": "When I was small, I always got seasick on boats.",
        "c": 1,
        "why": "*always*, *when I was small* — повторялось: привычка."
       },
       {
        "t": "Every Sunday we had a picnic in the park.",
        "c": 1,
        "why": "*every Sunday* — повторялось: привычка."
       },
       {
        "t": "She checked in, took the lift and went to her room.",
        "c": 2,
        "why": "Действия идут одно за другим — цепочка."
       },
       {
        "t": "We landed, picked up a car and drove to the coast.",
        "c": 2,
        "why": "Три действия одно за другим — цепочка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "Правильный глагол + -ed (с правилами написания), неправильный — вторая форма из таблицы.",
   "items": [
    {
     "q": "Last July we ___ (travel) around Italy by train.",
     "answers": [
      "travelled",
      "traveled"
     ],
     "why": "*last July* — Past Simple. travel → *travelled* (в британском варианте l удваивается).",
     "wrong": [
      {
       "a": [
        "travel",
        "have travelled",
        "have traveled"
       ],
       "why": "Время названо (*last July*) — нужен Past Simple: *travelled*."
      }
     ],
     "other": "Нужен Past Simple от travel.",
     "retry": {
      "q": "Two years ago my brother ___ (stay) in a youth hostel in Berlin.",
      "answers": [
       "stayed"
      ],
      "why": "*two years ago* — Past Simple. stay → *stayed* (гласная + y — просто -ed).",
      "wrong": [
       {
        "a": [
         "staied",
         "stayd"
        ],
        "why": "Перед y гласная (a), поэтому просто -ed: *stayed*."
       },
       {
        "a": [
         "stay",
         "has stayed"
        ],
        "why": "Время названо (*two years ago*) — нужен Past Simple: *stayed*."
       }
      ],
      "other": "Нужен Past Simple от stay."
     }
    },
    {
     "q": "The taxi came, we ___ (put) our bags in the boot and set off.",
     "answers": [
      "put"
     ],
     "why": "Цепочка действий — Past Simple. put — *put* — put: форма не меняется.",
     "wrong": [
      {
       "a": [
        "putted",
        "puted"
       ],
       "why": "put — неправильный глагол: *put* — put — put."
      },
      {
       "a": [
        "puts",
        "are putting"
       ],
       "why": "Действия идут одно за другим в прошлом — Past Simple: *put*."
      }
     ],
     "other": "Нужен Past Simple от put.",
     "retry": {
      "q": "I woke up early, ___ (eat) a quick breakfast and ran to the bus stop.",
      "answers": [
       "ate"
      ],
      "why": "Цепочка действий — Past Simple. eat — *ate* — eaten.",
      "wrong": [
       {
        "a": [
         "eated",
         "eaten"
        ],
        "why": "eat — неправильный глагол. Вторая форма — *ate* (eaten — третья)."
       },
       {
        "a": [
         "eat",
         "eats"
        ],
        "why": "Действия идут одно за другим в прошлом — Past Simple: *ate*."
       }
      ],
      "other": "Нужен Past Simple от eat."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли каникулы?",
   "hint": "Рассказ о прошлых каникулах — Past Simple: и одно действие, и цепочка, и «каждый день».",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт и Лео встретились в первый день после летних каникул.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Leo! How was your summer?"
      },
      {
       "who": 1,
       "t": "Amazing! We ___ to Croatia in July.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "Поездка закончилась, время названо (*in July*) — *went*."
        },
        {
         "t": "have gone",
         "why": "С *in July* Present Perfect не ставят: время названо — *went*."
        },
        {
         "t": "go",
         "why": "*go* — так бывает обычно. А это было прошлым летом: *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! What did you do there?"
      },
      {
       "who": 1,
       "t": "We ___ in the sea every morning and explored old towns in the afternoon.",
       "opts": [
        {
         "t": "swam",
         "ok": true,
         "why": "*every morning* на каникулах — повторялось в прошлом: Past Simple *swam*."
        },
        {
         "t": "swim",
         "why": "*swim* — настоящее время. А каникулы уже прошли: *swam*."
        },
        {
         "t": "swimmed",
         "why": "swim — неправильный глагол: swim — *swam* — swum."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how did you get back?"
      },
      {
       "who": 1,
       "t": "Oh, it was a long day! We ___ the ferry, then took a bus and finally caught a plane.",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "Цепочка действий одно за другим — Past Simple: *got*."
        },
        {
         "t": "were getting",
         "why": "Здесь действия идут одно за другим, а не длятся в какой-то момент — *got*."
        },
        {
         "t": "have got",
         "why": "Это закончилось и связи с «сейчас» нет — *got*."
        }
       ]
      }
     ],
     "why": "Лео рассказывает о закончившихся каникулах: поездка (in July), то, что повторялось (every morning), и цепочка действий — всё в Past Simple.",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Макс спрашивает Эллу про её школьную поездку в Лондон.",
      "lines": [
       {
        "who": 0,
        "t": "Ella, how was the school trip to London?"
       },
       {
        "who": 1,
        "t": "Great! We ___ the Tower of London on the first day.",
        "opts": [
         {
          "t": "visited",
          "ok": true,
          "why": "Одно законченное действие, время понятно (*on the first day*) — *visited*."
         },
         {
          "t": "have visited",
          "why": "Время названо (*on the first day*) — Present Perfect нельзя: *visited*."
         },
         {
          "t": "visit",
          "why": "*visit* — настоящее время. А поездка уже была: *visited*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where did you have lunch?"
       },
       {
        "who": 1,
        "t": "We always ___ sandwiches in a park near the hotel.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "*always* во время поездки — повторялось в прошлом: *had*."
         },
         {
          "t": "have",
          "why": "*have* — так бывает сейчас. А поездка закончилась: *had*."
         },
         {
          "t": "haved",
          "why": "have — неправильный глагол: have — *had* — had."
         }
        ]
       },
       {
        "who": 1,
        "t": "On the last day we packed our bags, ___ goodbye to London and got on the coach.",
        "opts": [
         {
          "t": "said",
          "ok": true,
          "why": "Цепочка действий одно за другим — Past Simple: *said*."
         },
         {
          "t": "sayed",
          "why": "say — неправильный глагол: say — *said* — said."
         },
         {
          "t": "were saying",
          "why": "Здесь действия идут одно за другим — Past Simple: *said*."
         }
        ]
       }
      ],
      "why": "Элла рассказывает о закончившейся поездке: одно действие, привычка во время поездки и цепочка — всё в Past Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Цепочка действий: все глаголы в Past Simple, между ними запятая и and.",
   "items": [
    {
     "ru": "Мы приехали в отель, оставили сумки и пошли на пляж.",
     "words": [
      "we",
      "arrived",
      "at",
      "the",
      "hotel,",
      "left",
      "our",
      "bags",
      "and",
      "went",
      "to",
      "the",
      "beach"
     ],
     "answer": "We arrived at the hotel, left our bags and went to the beach.",
     "why": "Три действия одно за другим — все в Past Simple: *arrived, left, went*.",
     "extra": [
      "go"
     ],
     "extraWhy": {
      "go": "В цепочке все глаголы в Past Simple: *went*, а не go."
     },
     "other": "Начни с We arrived at the hotel, потом left our bags and went…",
     "retry": {
      "ru": "Папа взял фотоаппарат, вышел из дома и сел в машину.",
      "words": [
       "Dad",
       "took",
       "his",
       "camera,",
       "left",
       "the",
       "house",
       "and",
       "got",
       "into",
       "the",
       "car"
      ],
      "answer": "Dad took his camera, left the house and got into the car.",
      "why": "Три действия одно за другим — все в Past Simple: *took, left, got*.",
      "extra": [
       "leaves"
      ],
      "extraWhy": {
       "leaves": "В цепочке все глаголы в Past Simple: *left*, а не leaves."
      },
      "other": "Начни с Dad took his camera, потом left the house and got…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Время названо, привычка в прошлом или цепочка — нужен Past Simple. Проверь и форму глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We have stayed in a lovely hotel last week.",
       "ok": false,
       "why": "Время названо (*last week*) — нужен Past Simple: *We stayed…*",
       "brief": "С last week — только stayed."
      },
      {
       "s": "When I was younger, I often went fishing with my dad.",
       "ok": true,
       "why": "Привычка в прошлом — Past Simple *went*. Всё верно.",
       "brief": "Привычка в прошлом — went."
      },
      {
       "s": "She opened the window, looked out and saw the sea.",
       "ok": true,
       "why": "Цепочка действий — все глаголы в Past Simple. Верно.",
       "brief": "Цепочка — все в Past Simple."
      },
      {
       "s": "In 2015 my parents buy a small house by the sea.",
       "ok": false,
       "why": "*In 2015* — прошлое: *bought*, а не buy.",
       "brief": "Нужно bought."
      },
      {
       "s": "Every summer we camped in the mountains.",
       "ok": true,
       "why": "Повторялось каждое лето в прошлом — Past Simple *camped*. Верно.",
       "brief": "Привычка — camped."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Законченное действие с названным временем, привычка в прошлом и цепочка — всё Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I have lost my suitcase at the airport yesterday.",
        "ok": false,
        "why": "Время названо (*yesterday*) — нужен Past Simple: *I lost…*",
        "brief": "С yesterday — только lost."
       },
       {
        "s": "As a child, Tom always spent his holidays at his uncle's.",
        "ok": true,
        "why": "Привычка в прошлом — Past Simple *spent*. Верно.",
        "brief": "Привычка — spent."
       },
       {
        "s": "We got off the bus, walked to the lake and had a swim.",
        "ok": true,
        "why": "Цепочка действий — все в Past Simple. Верно.",
        "brief": "Цепочка — все в Past Simple."
       },
       {
        "s": "Two years ago we fly to Turkey.",
        "ok": false,
        "why": "*Two years ago* — прошлое: *flew*, а не fly.",
        "brief": "Нужно flew."
       },
       {
        "s": "Shakespeare wrote many plays.",
        "ok": true,
        "why": "Шекспира давно нет, время понятно и так — Past Simple *wrote*. Верно.",
        "brief": "Время понятно — wrote."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Законченное действие (время названо или понятно), привычка в прошлом и цепочка — всё Past Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Так было раньше",
   "say": "Сейчас всё иначе. Расскажи, как было раньше, — перепиши предложение в Past Simple с подсказкой из скобок.",
   "hint": "Привычка в прошлом — тоже Past Simple: when I was little + V2 / -ed.",
   "items": [
    {
     "src": "Now we go abroad every summer. (when I was little — go to the seaside every summer)",
     "task": "Начни так: When I was little, we …",
     "answers": [
      "When I was little, we went to the seaside every summer."
     ],
     "why": "Привычка в прошлом — Past Simple: *we went to the seaside every summer*.",
     "wrong": [
      {
       "a": [
        "When I was little, we go to the seaside every summer."
       ],
       "why": "Речь о детстве — нужен Past Simple: *went*."
      },
      {
       "a": [
        "When I was little, we have gone to the seaside every summer."
       ],
       "why": "Детство закончилось — не Present Perfect, а *went*."
      }
     ],
     "other": "Нужно: When I was little, we went to the seaside every summer.",
     "retry": {
      "src": "Now my sister flies everywhere. (when she was younger — travel by train)",
      "task": "Начни так: When she was younger, my sister …",
      "answers": [
       "When she was younger, my sister travelled by train.",
       "When she was younger, my sister traveled by train."
      ],
      "why": "Привычка в прошлом — Past Simple: *my sister travelled by train*.",
      "wrong": [
       {
        "a": [
         "When she was younger, my sister travels by train."
        ],
        "why": "Речь о прошлом — нужен Past Simple: *travelled*."
       },
       {
        "a": [
         "When she was younger, my sister travel by train."
        ],
        "why": "Нужна форма прошедшего времени: *travelled*."
       }
      ],
      "other": "Нужно: When she was younger, my sister travelled by train."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Simple",
   "hint": "Past Simple — один глагол в форме V2 / -ed, без have / has перед ним.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "I have just found an old photo. It shows our trip to Wales in 2016. We rented a cottage, walked a lot and often had picnics. Now we usually go to France.",
     "ok": [
      16,
      19,
      24
     ],
     "notes": {
      "1": "have — часть Present Perfect (*have found*): связь с «сейчас».",
      "3": "found здесь — после have: это Present Perfect, а не Past Simple.",
      "8": "shows — Present Simple: фото показывает *сейчас*.",
      "16": "rented — Past Simple: поездка в 2016 году.",
      "19": "walked — Past Simple: цепочка действий в поездке.",
      "24": "had — Past Simple: повторялось (*often*).",
      "29": "go — Present Simple: так бывает сейчас (*now, usually*)."
     },
     "why": "Поездка 2016 года закончилась: *rented, walked, had* — Past Simple. *have found* — Present Perfect, *shows, go* — настоящее время.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Mum has just shown me her old diary. In 1998 she visited Paris. She stayed with a friend and went to a museum every day. She still loves museums.",
      "ok": [
       11,
       14,
       19
      ],
      "notes": {
       "1": "has — часть Present Perfect (*has shown*): связь с «сейчас».",
       "3": "shown здесь — после has: это Present Perfect, а не Past Simple.",
       "11": "visited — Past Simple: время названо (*in 1998*).",
       "14": "stayed — Past Simple: что было тогда в Париже.",
       "19": "went — Past Simple: повторялось (*every day*).",
       "27": "loves — Present Simple: мама любит музеи *сейчас*."
      },
      "why": "Поездка 1998 года закончилась: *visited, stayed, went* — Past Simple. *has shown* — Present Perfect, *loves* — настоящее время."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь, в Past Simple ли глагол, и правильно ли он образован.",
   "items": [
    {
     "s": "Last summer we travel around Scotland by car.",
     "bad": 3,
     "fix": [
      "travelled",
      "traveled"
     ],
     "why": "*Last summer* — прошлое: *travelled*.",
     "wrong": [
      {
       "a": [
        "travels",
        "have travelled"
       ],
       "why": "Время названо (*last summer*) — нужен Past Simple: *travelled*."
      }
     ],
     "pick": {
      "0": "*Last summer* — подсказка, что нужен Past Simple. Ошибка в глаголе.",
      "2": "*we* — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "When I was a child, I swim in the lake every day.",
      "bad": 6,
      "fix": [
       "swam"
      ],
      "why": "Привычка в прошлом: swim — *swam* — swum.",
      "wrong": [
       {
        "a": [
         "swimmed",
         "swum"
        ],
        "why": "swim — неправильный глагол. Вторая форма — *swam*."
       },
       {
        "a": [
         "swims"
        ],
        "why": "Речь о детстве — Past Simple: *swam*."
       }
      ],
      "pick": {
       "2": "*was* — верно: when I was a child. Ошибка в другом глаголе."
      }
     }
    },
    {
     "s": "She got up, has a shower and went out.",
     "bad": 3,
     "fix": [
      "had"
     ],
     "why": "Цепочка действий — все глаголы в Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "haved",
        "have"
       ],
       "why": "have — неправильный глагол: have — *had* — had."
      }
     ],
     "pick": {
      "1": "*got* — верно: Past Simple. Ошибка в другом глаголе.",
      "7": "*went* — верно: Past Simple. Ошибка в другом глаголе."
     },
     "retry": {
      "s": "We paid the bill, leave the café and walked home.",
      "bad": 4,
      "fix": [
       "left"
      ],
      "why": "Цепочка действий — все глаголы в Past Simple: leave — *left*.",
      "wrong": [
       {
        "a": [
         "leaved",
         "leaves"
        ],
        "why": "leave — неправильный глагол: leave — *left* — left."
       }
      ],
      "pick": {
       "1": "*paid* — верно: Past Simple. Ошибка в другом глаголе.",
       "8": "*walked* — верно: Past Simple. Ошибка в другом глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Past Simple — действие закончилось, с «сейчас» не связано. Present Perfect — результат виден сейчас.",
   "items": [
    {
     "q": "В четырёх предложениях действие закончилось и с настоящим не связано (Past Simple). Какое предложение лишнее?",
     "cards": [
      {
       "t": "We went to Paris in 2019.",
       "why": "Подходит: время названо, поездка закончилась."
      },
      {
       "t": "As a child, I often visited my aunt.",
       "why": "Подходит: привычка в прошлом."
      },
      {
       "t": "He paid, took the keys and left.",
       "why": "Подходит: цепочка действий в прошлом."
      },
      {
       "t": "Columbus sailed to America.",
       "why": "Подходит: давно в прошлом, время понятно."
      },
      {
       "t": "Oh no! I've lost my passport!",
       "ok": true,
       "why": "Это Present Perfect: паспорта нет *сейчас*, важен результат. Лишнее."
      }
     ],
     "why": "Past Simple — законченное прошлое без связи с «сейчас». *I've lost my passport* — результат сейчас, это Present Perfect.",
     "retry": {
      "q": "В четырёх предложениях действие закончилось и с настоящим не связано (Past Simple). Какое предложение лишнее?",
      "cards": [
       {
        "t": "They flew to Egypt last spring.",
        "why": "Подходит: время названо, поездка закончилась."
       },
       {
        "t": "Every summer we stayed in a tent.",
        "why": "Подходит: привычка в прошлом."
       },
       {
        "t": "She locked the door and ran to the bus.",
        "why": "Подходит: цепочка действий в прошлом."
       },
       {
        "t": "My grandad built this boat in 1990.",
        "why": "Подходит: время названо."
       },
       {
        "t": "Look! Someone has taken my towel!",
        "ok": true,
        "why": "Это Present Perfect: полотенца нет *сейчас*, важен результат. Лишнее."
       }
      ],
      "why": "Past Simple — законченное прошлое без связи с «сейчас». *has taken* — результат сейчас, это Present Perfect."
     }
    }
   ]
  }
 ]
};
