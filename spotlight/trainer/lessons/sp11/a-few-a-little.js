/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-a-few-a-little",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "a few/a little",
 "title": "a few / a little и few / little: хватает или почти нет?",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "{g:a few} / {g:a little} — *немного, но хватает*. {r:few} / {r:little} без a — *мало, почти нет*. С тем, что можно посчитать, — {b:few}, с тем, что нельзя, — {o:little}.",
  "table": {
   "head": [
    "",
    "Можно посчитать",
    "Нельзя посчитать"
   ],
   "rows": [
    [
     "{g:немного}\nхватает",
     "{g:a} {b:few} nights\nнесколько ночей",
     "{g:a} {o:little} money\nнемного денег"
    ],
    [
     "{r:мало}\nпочти нет",
     "{b:few} buses\nмало автобусов",
     "{o:little} information\nмало информации"
    ]
   ]
  },
  "tables": [
   {
    "title": "Одна буква a — другой смысл",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:a few}",
      "We had {g:a few} hours, so we saw the old town.\nУ нас было несколько часов, и мы посмотрели старый город."
     ],
     [
      "{r:few}",
      "{r:Few} buses go to the village, so we walked.\nВ деревню ходит мало автобусов, и мы пошли пешком."
     ],
     [
      "{g:a little}",
      "I've got {g:a little} cash. Let's buy a map.\nУ меня есть немного наличных. Давай купим карту."
     ],
     [
      "{r:little}",
      "There's {r:little} information online. We know nothing!\nВ интернете почти нет информации. Мы ничего не знаем!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Can you give me a few information?",
    "good": "Can you give me a little information?",
    "why": "information по-английски не считается → *a little*."
   },
   {
    "bad": "We stayed there for a little days.",
    "good": "We stayed there for a few days.",
    "why": "days можно посчитать → *a few*."
   },
   {
    "bad": "Hurry up! We have a little time.",
    "good": "Hurry up! We have little time.",
    "why": "Времени почти нет, надо спешить → *little* без a."
   }
  ],
  "remember": "С {g:a} — хорошо, *хватает*. Без a — плохо, *почти нет*.",
  "note": "Не считаются по-английски: luggage — багаж, information, advice — советы, money, traffic. С ними — только (a) little, не (a) few.",
  "examples": [
   {
    "en": "We spent a few nights in a small hotel by the sea.",
    "ru": "Мы провели несколько ночей в маленькой гостинице у моря."
   },
   {
    "en": "Could you give me a little advice about the trip?",
    "ru": "Можешь дать мне пару советов насчёт поездки?"
   },
   {
    "en": "Few people speak English in this village.",
    "ru": "В этой деревне мало кто говорит по-английски."
   },
   {
    "en": "There's little water left. Let's buy some more.",
    "ru": "Воды почти не осталось. Давай купим ещё."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a few или a little?",
   "hint": "a few — с тем, что можно посчитать (nights, tickets). a little — с тем, что нельзя (money, luggage).",
   "items": [
    {
     "cols": [
      "a few",
      "a little"
     ],
     "why": "a few suitcases / nights / sights; a little luggage / information / advice.",
     "cards": [
      {
       "t": "suitcases",
       "c": 0,
       "why": "Чемоданы можно посчитать → *a few* suitcases."
      },
      {
       "t": "nights",
       "c": 0,
       "why": "Ночи можно посчитать → *a few* nights."
      },
      {
       "t": "sights",
       "c": 0,
       "why": "Достопримечательности можно посчитать → *a few* sights."
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "luggage («багаж») по-английски не считается → *a little* luggage."
      },
      {
       "t": "information",
       "c": 1,
       "why": "information по-английски не считается → *a little* information."
      },
      {
       "t": "advice",
       "c": 1,
       "why": "advice («советы») по-английски не считается → *a little* advice."
      }
     ],
     "retry": {
      "cols": [
       "a few",
       "a little"
      ],
      "why": "a few flights / guidebooks / museums; a little cash / fresh air / traffic.",
      "cards": [
       {
        "t": "flights",
        "c": 0,
        "why": "Рейсы можно посчитать → *a few* flights."
       },
       {
        "t": "guidebooks",
        "c": 0,
        "why": "Путеводители можно посчитать → *a few* guidebooks."
       },
       {
        "t": "museums",
        "c": 0,
        "why": "Музеи можно посчитать → *a few* museums."
       },
       {
        "t": "cash",
        "c": 1,
        "why": "cash («наличные») не посчитать → *a little* cash."
       },
       {
        "t": "fresh air",
        "c": 1,
        "why": "Воздух не посчитать → *a little* fresh air."
       },
       {
        "t": "traffic",
        "c": 1,
        "why": "traffic («движение, машины на дороге») по-английски не считается → *a little* traffic."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "a few / a little — немного, но хватает. few / little без a — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "Our hotel was near the beach, and we had ___ free time every evening, so we went for a walk.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "Время не посчитать, и его хватало на прогулку → *a little*."
      },
      {
       "t": "a few",
       "why": "a few — с тем, что можно посчитать. time — нельзя → *a little*."
      },
      {
       "t": "little",
       "why": "little — «почти нет». А времени хватало на прогулку → *a little*."
      }
     ],
     "retry": {
      "q": "Hurry up! We have ___ time before the plane takes off.",
      "opts": [
       {
        "t": "little",
        "ok": true,
        "why": "Времени почти нет, надо спешить (Hurry up!) → *little*."
       },
       {
        "t": "a little",
        "why": "a little — «немного, но хватает». А тут надо спешить → *little*."
       },
       {
        "t": "few",
        "why": "few — с тем, что можно посчитать. time — нельзя → *little*."
       }
      ]
     }
    },
    {
     "q": "___ people in the village spoke English, so it was hard to ask the way.",
     "opts": [
      {
       "t": "Few",
       "ok": true,
       "why": "Почти никто не говорил по-английски, поэтому было трудно → *Few*."
      },
      {
       "t": "A few",
       "why": "A few — «несколько, хватает». Но дорогу спросить было трудно, значит, почти никто → *Few*."
      },
      {
       "t": "Little",
       "why": "little — с тем, что не посчитать. people можно посчитать → *Few*."
      }
     ],
     "retry": {
      "q": "There was ___ information about the hotel online, so we didn't know what to expect.",
      "opts": [
       {
        "t": "little",
        "ok": true,
        "why": "Информации почти не было (мы не знали, чего ждать) → *little*."
       },
       {
        "t": "a little",
        "why": "a little — «немного, но хватает». А тут ничего не знали → *little*."
       },
       {
        "t": "few",
        "why": "few — с тем, что можно посчитать. information — нельзя → *little*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Хватает или почти нет?",
   "say": "Соедини начало и конец. Смотри, есть ли a.",
   "hint": "С a — немного, но хватает. Без a — почти нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "We have a little money left,",
       "r": "so let's buy some postcards.",
       "why": "a little — немного, но хватает: купим открытки."
      },
      {
       "l": "We have little money left,",
       "r": "so we can't eat out tonight.",
       "why": "little — денег почти нет: в кафе не пойдём."
      },
      {
       "l": "A few people on the tour spoke Spanish,",
       "r": "so they helped us talk to the driver.",
       "why": "A few — несколько человек знали испанский и помогли."
      },
      {
       "l": "Few people on the tour spoke Spanish,",
       "r": "so nobody could talk to the driver.",
       "why": "Few — почти никто не знал испанского."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's a little room in my suitcase,",
        "r": "so I can take your jacket.",
        "why": "a little room — немного места есть: куртка влезет."
       },
       {
        "l": "There's little room in my suitcase,",
        "r": "so I can't take any more clothes.",
        "why": "little room — места почти нет: больше ничего не влезет."
       },
       {
        "l": "I made a few friends at the campsite,",
        "r": "so I wasn't bored at all.",
        "why": "a few — несколько друзей появилось: не скучал."
       },
       {
        "l": "I made few friends at the campsite,",
        "r": "so I felt quite lonely.",
        "why": "few — друзей почти не было: было одиноко."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few, a little, few или little",
   "say": "Впиши одно из четырёх: a few, a little, few, little.",
   "hint": "a few / a little — немного, но хватает. few / little без a — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "Don't worry — the museum is close, and we have ___ minutes before it closes.",
     "answers": [
      "a few"
     ],
     "why": "Минуты можно посчитать, и их хватает (Don't worry) → *a few*.",
     "wrong": [
      {
       "a": [
        "few"
       ],
       "why": "few — «почти нет». А тут «не волнуйся», время есть → *a few*."
      },
      {
       "a": [
        "a little",
        "little"
       ],
       "why": "little — с тем, что не посчитать. minutes можно посчитать → *a few*."
      }
     ],
     "other": "Нужно: a few.",
     "retry": {
      "q": "Could you give me ___ advice about hotels in Rome? You've been there twice.",
      "answers": [
       "a little"
      ],
      "why": "advice по-английски не считается, просят немного → *a little*.",
      "wrong": [
       {
        "a": [
         "little"
        ],
        "why": "little — «почти нет». А тут просят немного советов → *a little*."
       },
       {
        "a": [
         "a few",
         "few"
        ],
        "why": "few — с тем, что можно посчитать. advice — нельзя → *a little*."
       }
      ],
      "other": "Нужно: a little."
     }
    },
    {
     "q": "The weather was terrible, so ___ tourists came to the festival and the streets were almost empty.",
     "answers": [
      "few"
     ],
     "why": "Туристов почти не было (улицы пустые) → *few*. tourists можно посчитать.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "a few — «несколько, хватает». А улицы почти пустые → *few*."
      },
      {
       "a": [
        "little",
        "a little"
       ],
       "why": "little — с тем, что не посчитать. tourists можно посчитать → *few*."
      }
     ],
     "other": "Нужно: few.",
     "retry": {
      "q": "There's ___ water left in the bottle, and the next shop is ten kilometres away!",
      "answers": [
       "little"
      ],
      "why": "Воды почти нет, а магазин далеко → *little*. water не посчитать.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "a little — «немного, но хватает». А тут тревога: воды почти нет → *little*."
       },
       {
        "a": [
         "few",
         "a few"
        ],
        "why": "few — с тем, что можно посчитать. water — нельзя → *little*."
       }
      ],
      "other": "Нужно: little."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кейт и Бен в поездке",
   "hint": "a few / a little — немного, но хватает. few / little без a — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен в аэропорту. Их рейс задерживается.",
     "lines": [
      {
       "who": 0,
       "t": "Bad news — our flight is delayed by ___ hours.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Часы можно посчитать: задержка на несколько часов → *a few*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что не посчитать. hours можно → *a few*."
        },
        {
         "t": "few",
         "why": "few — «почти нет». А рейс задержали на несколько часов → *a few*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Well, I've got ___ money. Let's get something to eat.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Денег немного, но на еду хватает → *a little*."
        },
        {
         "t": "a few",
         "why": "a few — с тем, что можно посчитать. money — нельзя → *a little*."
        },
        {
         "t": "little",
         "why": "little — «почти нет». А Бен предлагает поесть, значит, деньги есть → *a little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. But there are ___ cafés here — only one, and it's full.",
       "opts": [
        {
         "t": "few",
         "ok": true,
         "why": "Кафе почти нет — всего одно → *few*."
        },
        {
         "t": "a few",
         "why": "a few — «несколько». А кафе всего одно → *few*."
        },
        {
         "t": "little",
         "why": "little — с тем, что не посчитать. cafés можно посчитать → *few*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then let's buy ___ sandwiches in the shop and sit by the window.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Бутерброды можно посчитать, купим несколько → *a few*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что не посчитать. sandwiches можно → *a few*."
        },
        {
         "t": "few",
         "why": "few — «почти нет». А Бен предлагает купить несколько → *a few*."
        }
       ]
      }
     ],
     "why": "a few hours, a little money (хватает), few cafés (почти нет), a few sandwiches.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Кейт и Бен приехали в маленький городок у моря.",
      "lines": [
       {
        "who": 0,
        "t": "This town is so quiet! There are ___ tourists here — almost nobody!",
        "opts": [
         {
          "t": "few",
          "ok": true,
          "why": "Туристов почти нет, городок тихий → *few*."
         },
         {
          "t": "a few",
          "why": "a few — «несколько, хватает». А тут подчёркивают тишину: туристов почти нет → *few*."
         },
         {
          "t": "little",
          "why": "little — с тем, что не посчитать. tourists можно посчитать → *few*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I like it. Let's stay here for ___ days.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Дни можно посчитать: останемся на несколько дней → *a few*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что не посчитать. days можно → *a few*."
         },
         {
          "t": "few",
          "why": "few — «почти нет». А Бен хочет остаться на несколько дней → *a few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, but we've got ___ cash, and there's no bank here!",
        "opts": [
         {
          "t": "little",
          "ok": true,
          "why": "Наличных почти нет, а банка нет → *little*."
         },
         {
          "t": "a little",
          "why": "a little — «немного, но хватает». А тут проблема: денег почти нет → *little*."
         },
         {
          "t": "few",
          "why": "few — с тем, что можно посчитать. cash — нельзя → *little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. I've got ___ euros, and we can pay by card.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Евро можно посчитать, их немного, но хватает → *a few*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что не посчитать. euros можно посчитать → *a few*."
         },
         {
          "t": "few",
          "why": "few — «почти нет». А Бен говорит «не волнуйся» → *a few*."
         }
        ]
       }
      ],
      "why": "few tourists (почти нет), a few days, little cash (почти нет), a few euros (хватает)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано.",
   "hint": "not many = few, not much = little — «мало, почти нет». С тем, что посчитать нельзя, — little.",
   "items": [
    {
     "src": "There isn't much information about the trip on the website.",
     "task": "То же самое с little: There is …",
     "answers": [
      "There is little information about the trip on the website.",
      "There's little information about the trip on the website."
     ],
     "why": "not much = «мало» → *There is little information* about the trip on the website.",
     "wrong": [
      {
       "a": [
        "There is a little information about the trip on the website.",
        "There's a little information about the trip on the website."
       ],
       "why": "a little — «немного, хватает». not much — «мало» → *little* без a."
      },
      {
       "a": [
        "There is few information about the trip on the website.",
        "There's few information about the trip on the website."
       ],
       "why": "information не посчитать → *little*, не few."
      }
     ],
     "other": "Нужно: There is little information about the trip on the website.",
     "retry": {
      "src": "Not many people stayed at the hotel in winter.",
      "task": "То же самое с few: … people stayed …",
      "answers": [
       "Few people stayed at the hotel in winter."
      ],
      "why": "not many = «мало» → *Few people* stayed at the hotel in winter.",
      "wrong": [
       {
        "a": [
         "A few people stayed at the hotel in winter."
        ],
        "why": "a few — «несколько, хватает». not many — «мало» → *Few* без a."
       },
       {
        "a": [
         "Little people stayed at the hotel in winter."
        ],
        "why": "people можно посчитать → *Few*, не little."
       }
      ],
      "other": "Нужно: Few people stayed at the hotel in winter."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «почти нет»?",
   "hint": "few / little без a — «мало, почти нет». С a — «немного, хватает».",
   "items": [
    {
     "task": "Нажми на все few и little, которые значат «мало, почти нет».",
     "text": "Our campsite was far from the town. Few buses went there, so we walked everywhere. Luckily, we had a few bikes and a little food in the tent. But there was little water, so we bought it every day.",
     "ok": [
      7,
      31
     ],
     "notes": {
      "19": "a few bikes — с a: «несколько», велосипеды были.",
      "23": "a little food — с a: «немного», еда была."
     },
     "why": "Few buses, little water — без a: почти нет. a few bikes, a little food — с a: хватает.",
     "retry": {
      "task": "Нажми на все few и little, которые значат «мало, почти нет».",
      "text": "The village was beautiful but quiet. There was little information about it online. We met a few local people, and they gave us a little advice. Few tourists ever come here.",
      "ok": [
       8,
       26
      ],
      "notes": {
       "16": "a few local people — с a: «несколько человек».",
       "24": "a little advice — с a: «немного советов»."
      },
      "why": "little information, Few tourists — без a: почти нет. a few people, a little advice — с a: хватает."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "a few / a little — немного, но хватает. few / little без a — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We spent a few nights in a tent by the lake.",
       "ok": true,
       "why": "nights можно посчитать → *a few* nights. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Could you give me a few information about the tour?",
       "ok": false,
       "why": "information не посчитать → *a little* information.",
       "brief": "Нужно a little."
      },
      {
       "s": "There's a little time before the train, so let's have a coffee.",
       "ok": true,
       "why": "Времени немного, но хватает → *a little*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "The town was boring because there were a few things to do.",
       "ok": false,
       "why": "Скучно — значит, дел почти нет → *few* без a.",
       "brief": "Нужно few."
      },
      {
       "s": "She bought a little souvenirs for her friends.",
       "ok": false,
       "why": "souvenirs можно посчитать → *a few* souvenirs.",
       "brief": "Нужно a few."
      }
     ],
     "why": "a few / few — то, что можно посчитать; a little / little — нельзя. С a — хватает, без a — почти нет.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "I took a few photos of the old bridge.",
        "ok": true,
        "why": "photos можно посчитать → *a few* photos. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We only have a few luggage — just one small bag.",
        "ok": false,
        "why": "luggage по-английски не считается → *a little* luggage.",
        "brief": "Нужно a little."
       },
       {
        "s": "Few people know about this beach, so it's never crowded.",
        "ok": true,
        "why": "Почти никто не знает → *Few*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I was lonely at the camp because I had a few friends there.",
        "ok": false,
        "why": "Одиноко — значит, друзей почти не было → *few* без a.",
        "brief": "Нужно few."
       },
       {
        "s": "Put little sun cream on — it's very hot today.",
        "ok": false,
        "why": "Просят намазать немного крема → *a little* sun cream.",
        "brief": "Нужно a little."
       }
      ],
      "why": "a few / few — то, что можно посчитать; a little / little — нельзя. С a — хватает, без a — почти нет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "a few — с тем, что можно посчитать. a little — с тем, что нельзя.",
   "items": [
    {
     "s": "We stayed in Paris for a little days and saw all the main sights.",
     "bad": 6,
     "fix": [
      "few"
     ],
     "why": "days можно посчитать → a *few* days.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "a many не говорят. Нужно a *few* days."
      }
     ],
     "pick": {
      "5": "*a* — верно: дней немного, но всё успели. Ошибка в следующем слове."
     },
     "retry": {
      "s": "There was a few snow in the mountains, so we could go skiing.",
      "bad": 3,
      "fix": [
       "little"
      ],
      "why": "snow («снег») не посчитать → a *little* snow.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "a much не говорят. Нужно a *little* snow."
       }
      ],
      "pick": {
       "2": "*a* — верно: снега немного, но хватило на лыжи. Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "a little — с тем, что нельзя посчитать. a few — с тем, что можно.",
   "items": [
    {
     "q": "С тремя словами говорят *a little*. С каким — нет?",
     "cards": [
      {
       "t": "tickets",
       "ok": true,
       "why": "Лишнее: tickets («билеты») можно посчитать → *a few* tickets."
      },
      {
       "t": "luggage",
       "why": "Подходит: a little luggage — немного багажа."
      },
      {
       "t": "advice",
       "why": "Подходит: a little advice — немного советов."
      },
      {
       "t": "information",
       "why": "Подходит: a little information — немного информации."
      }
     ],
     "why": "a little luggage / advice / information. tickets можно посчитать — a few.",
     "retry": {
      "q": "С тремя словами говорят *a few*. С каким — нет?",
      "cards": [
       {
        "t": "money",
        "ok": true,
        "why": "Лишнее: money не посчитать (не скажешь «две деньги») → *a little* money."
       },
       {
        "t": "nights",
        "why": "Подходит: a few nights — несколько ночей."
       },
       {
        "t": "suitcases",
        "why": "Подходит: a few suitcases — несколько чемоданов."
       },
       {
        "t": "sights",
        "why": "Подходит: a few sights — несколько достопримечательностей."
       }
      ],
      "why": "a few nights / suitcases / sights. money не посчитать — a little."
     }
    }
   ]
  }
 ]
};
