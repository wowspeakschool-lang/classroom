/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-articles-the-zero",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: the hotel we stayed at / at school, on Monday",
 "video": "10+/Zero article vs the.mp4",
 "memo": {
  "rule": "*the* — когда понятно, *какой именно* предмет: о нём уже говорили или его уточнили. {r:Без артикля} — имена, спорт и игры, дни, месяцы, праздники, цвета, напитки, приёмы пищи, языки, а ещё *school, hospital, church, bed*, когда туда идут *по назначению*.",
  "table": {
   "title": "the — понятно, какой именно",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Уже\nговорили",
     "We stayed in {b:a} hotel. {g:The} hotel had a pool.\nМы жили в отеле. В отеле был бассейн."
    ],
    [
     "Уточнили,\nкакой",
     "{g:The} room we booked was tiny.\nНомер, который мы забронировали, был крошечным."
    ]
   ]
  },
  "tables": [
   {
    "title": "Без артикля",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Имена, спорт,\nигры",
      "Tom plays tennis and chess.\nТом играет в теннис и шахматы."
     ],
     [
      "Дни, месяцы,\nпраздники",
      "on Monday, in July, at Christmas\nв понедельник, в июле, на Рождество"
     ],
     [
      "Цвета, языки",
      "Blue is my favourite colour.\nI speak French.\nСиний — мой любимый цвет. Я говорю по-французски."
     ],
     [
      "Еда, напитки,\nприёмы пищи",
      "We have breakfast at eight.\nI don't drink coffee.\nМы завтракаем в восемь. Я не пью кофе."
     ]
    ]
   },
   {
    "title": "По назначению или по другому делу?",
    "head": [
     "",
     "{r:без артикля}",
     "{g:the}"
    ],
    "rows": [
     [
      "school",
      "go to school\n(учиться)",
      "go to {g:the} school\n(на собрание)"
     ],
     [
      "hospital",
      "be in hospital\n(лечиться)",
      "go to {g:the} hospital\n(навестить)"
     ],
     [
      "church",
      "go to church\n(на службу)",
      "visit {g:the} church\n(посмотреть)"
     ],
     [
      "bed",
      "go to bed\n(спать)",
      "sit on {g:the} bed\n(сидеть)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We bought a map. A map was old.",
    "good": "We bought a map. The map was old.",
    "why": "Во второй раз — *the*."
   },
   {
    "bad": "Let's play the volleyball!",
    "good": "Let's play volleyball!",
    "why": "Спорт — без артикля."
   },
   {
    "bad": "I go to the bed at ten.",
    "good": "I go to bed at ten.",
    "why": "Идём спать — по назначению, без артикля."
   }
  ],
  "remember": "Первый раз — {b:a}, второй раз — {g:the}. Спорт, дни, месяцы, праздники, языки, еда и напитки — {r:без артикля}.",
  "note": "По назначению без артикля также *college, university, prison, court*: My brother is *at university* (учится в университете).",
  "examples": [
   {
    "en": "We stayed in a small hotel. The hotel was next to the beach.",
    "ru": "Мы жили в маленьком отеле. Отель был рядом с пляжем."
   },
   {
    "en": "On Sunday we had lunch in a café and played volleyball.",
    "ru": "В воскресенье мы пообедали в кафе и поиграли в волейбол."
   },
   {
    "en": "Mark broke his leg skiing and spent a week in hospital.",
    "ru": "Марк сломал ногу на лыжах и неделю пролежал в больнице."
   },
   {
    "en": "In August we went to Spain, but I don't speak Spanish.",
    "ru": "В августе мы ездили в Испанию, но я не говорю по-испански."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "the, a или без артикля?",
   "say": "Выбери, что нужно поставить в пропуск.",
   "hint": "Уже говорили или уточнили, какой именно → *the*. Спорт, дни, приёмы пищи, школа по назначению → без артикля.",
   "items": [
    {
     "q": "We stayed in a small hotel near the beach. ___ hotel had a lovely pool.",
     "opts": [
      {
       "t": "The",
       "ok": true,
       "why": "Об отеле уже сказали (a small hotel) → во второй раз *the*."
      },
      {
       "t": "A",
       "why": "Отель уже упомянули, теперь понятно, какой именно → *The hotel*."
      },
      {
       "t": "без артикля",
       "why": "Перед одним отелем без артикля нельзя. О нём уже говорили → *The hotel*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "I bought a guidebook at the airport. ___ guidebook was really useful.",
      "opts": [
       {
        "t": "The",
        "ok": true,
        "why": "О путеводителе уже сказали (a guidebook) → во второй раз *the*."
       },
       {
        "t": "A",
        "why": "Путеводитель уже упомянули, теперь понятно, какой именно → *The guidebook*."
       },
       {
        "t": "без артикля",
        "why": "Перед одним путеводителем без артикля нельзя. О нём уже говорили → *The guidebook*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "Mum, can I play ___ tennis with Jake this afternoon?",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Спорт — без артикля: *play tennis*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Перед видом спорта артикль не ставят: *play tennis*."
      },
      {
       "t": "a",
       "why": "Перед видом спорта артикль не ставят: *play tennis*."
      }
     ],
     "retry": {
      "q": "We often play ___ chess in the evenings.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Игры — без артикля: *play chess*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Перед названием игры артикль не ставят: *play chess*."
       },
       {
        "t": "a",
        "why": "Перед названием игры артикль не ставят: *play chess*."
       }
      ]
     }
    },
    {
     "q": "Tom has got a cold, so he isn't at ___ school today.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Том не пришёл учиться, а школа здесь — по назначению: *at school*, без артикля.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "*at the school* — «в здании школы» по другому делу. Здесь речь об учёбе → *at school*."
      },
      {
       "t": "a",
       "why": "*a school* — «какая-то школа». Здесь речь об учёбе → *at school*, без артикля."
      }
     ],
     "retry": {
      "q": "I'm so tired. It's time to go to ___ bed!",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Идём спать — по назначению: *go to bed*, без артикля.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "*go to the bed* — подойти к кровати по другому делу. Спать — *go to bed*."
       },
       {
        "t": "a",
        "why": "*a bed* — «какая-то кровать». Спать — *go to bed*, без артикля."
       }
      ]
     }
    },
    {
     "q": "Do you remember ___ pizza we had in Naples? It was the best!",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Не пицца вообще, а та самая, которую мы ели в Неаполе → *the pizza*."
      },
      {
       "t": "без артикля",
       "why": "Пиццу уточнили (we had in Naples) — понятно, какую именно → *the pizza*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "*a pizza* — «какая-то пицца». А здесь та самая, из Неаполя → *the pizza*."
      }
     ],
     "retry": {
      "q": "___ coffee they gave us on the plane was awful.",
      "opts": [
       {
        "t": "The",
        "ok": true,
        "why": "Не кофе вообще, а тот, что дали в самолёте → *The coffee*."
       },
       {
        "t": "без артикля",
        "why": "Кофе уточнили (they gave us on the plane) — понятно, какой именно → *The coffee*.",
        "fill": ""
       },
       {
        "t": "A",
        "why": "*a coffee* — «чашка какого-то кофе». А здесь тот самый, из самолёта → *The coffee*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спрятался the?",
   "hint": "Если о предмете уже сказали (a kayak), во второй раз нужен *the*. Дни и приёмы пищи — без артикля.",
   "items": [
    {
     "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
     "text": "On Saturday Dad bought a kayak and a tent. He thinks kayak is too heavy, but tent is perfect. After lunch we tested kayak on a lake near our town, and Mum put up tent in our garden.",
     "ok": [
      11,
      16,
      23,
      34
     ],
     "notes": {
      "1": "День недели — без артикля: *on Saturday*.",
      "20": "Приём пищи — без артикля: *after lunch*."
     },
     "why": "Каяк и палатку уже упомянули (a kayak and a tent) → дальше *the kayak*, *the tent*. Дни недели и приёмы пищи — без артикля.",
     "retry": {
      "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
      "text": "On Friday Lily got a camera and a scarf for her birthday. She loves camera, but scarf is too long. At dinner she took photos with camera, and her brother tried on scarf.",
      "ok": [
       14,
       16,
       26,
       32
      ],
      "notes": {
       "1": "День недели — без артикля: *on Friday*.",
       "21": "Приём пищи — без артикля: *at dinner*."
      },
      "why": "Фотоаппарат и шарф уже упомянули (a camera and a scarf) → дальше *the camera*, *the scarf*. Дни недели и приёмы пищи — без артикля."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "По назначению или нет?",
   "say": "Впиши слово из скобок — с the или без него.",
   "hint": "Учиться, лечиться, молиться, спать — по назначению → *без артикля*. Пришли по другому делу (навестить, поговорить, посмотреть) → *the*.",
   "items": [
    {
     "q": "Grandma broke her leg and spent two weeks in ___ (hospital).",
     "answers": [
      "hospital"
     ],
     "why": "Бабушка там лечилась — по назначению → *in hospital*.",
     "wrong": [
      {
       "a": [
        "the hospital",
        "a hospital"
       ],
       "why": "Бабушка лечилась — это назначение больницы → без артикля: *in hospital*."
      }
     ],
     "other": "Впиши hospital — подумай, нужен ли артикль.",
     "retry": {
      "q": "My brother is eighteen. He's at ___ (university) in Edinburgh.",
      "answers": [
       "university"
      ],
      "why": "Брат там учится — по назначению → *at university*.",
      "wrong": [
       {
        "a": [
         "the university",
         "a university"
        ],
        "why": "Брат учится — это назначение университета → без артикля: *at university*."
       }
      ],
      "other": "Впиши university — подумай, нужен ли артикль."
     }
    },
    {
     "q": "After school we went to ___ (hospital) to visit Grandma.",
     "answers": [
      "the hospital"
     ],
     "why": "Мы не лечились, а навещали бабушку → *the hospital*.",
     "wrong": [
      {
       "a": [
        "hospital"
       ],
       "why": "Мы пришли не лечиться, а навестить бабушку — не по назначению → *the hospital*."
      },
      {
       "a": [
        "a hospital"
       ],
       "why": "Понятно, какая больница — та, где лежит бабушка → *the hospital*."
      }
     ],
     "other": "Впиши hospital — подумай, зачем туда пошли.",
     "retry": {
      "q": "Mum went to ___ (school) to talk to my teacher.",
      "answers": [
       "the school"
      ],
      "why": "Мама не учится, а пришла поговорить с учителем → *the school*.",
      "wrong": [
       {
        "a": [
         "school"
        ],
        "why": "Мама пришла не учиться, а поговорить с учителем — не по назначению → *the school*."
       },
       {
        "a": [
         "a school"
        ],
        "why": "Понятно, какая школа — та, где я учусь → *the school*."
       }
      ],
      "other": "Впиши school — подумай, зачем туда пошли."
     }
    },
    {
     "q": "On Sundays my grandparents go to ___ (church).",
     "answers": [
      "church"
     ],
     "why": "Ходят на службу — по назначению → *go to church*.",
     "wrong": [
      {
       "a": [
        "the church",
        "a church"
       ],
       "why": "Бабушка с дедушкой ходят на службу — это назначение церкви → без артикля: *go to church*."
      }
     ],
     "other": "Впиши church — подумай, нужен ли артикль.",
     "retry": {
      "q": "I was so tired after the flight that I went to ___ (bed) at eight.",
      "answers": [
       "bed"
      ],
      "why": "Лёг спать — по назначению → *went to bed*.",
      "wrong": [
       {
        "a": [
         "the bed",
         "a bed"
        ],
        "why": "Я пошёл спать — это назначение кровати → без артикля: *went to bed*."
       }
      ],
      "other": "Впиши bed — подумай, нужен ли артикль."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли каникулы?",
   "hint": "Первый раз — *a*, второй — *the*. Приёмы пищи, языки, спорт — без артикля («—»). Больница, где лечатся, — тоже без артикля.",
   "items": [
    {
     "names": [
      "Sophie",
      "Max"
     ],
     "scene": "Софи расспрашивает Макса, как он съездил в Италию.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Max! How was your holiday in Italy?"
      },
      {
       "who": 1,
       "t": "Great! We rented ___ villa near Florence.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "О вилле говорим впервые → *a villa*."
        },
        {
         "t": "the",
         "why": "Софи ещё ничего не знает об этой вилле — говорим впервые → *a villa*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Was ___ villa nice?",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "О вилле уже сказали → во второй раз *the villa*."
        },
        {
         "t": "a",
         "why": "Виллу уже упомянули — понятно, какую именно → *the villa*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Amazing! It had a pool, and every day after ___ breakfast we swam in it.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Приём пищи — без артикля: *after breakfast*."
        },
        {
         "t": "the",
         "why": "Перед приёмом пищи артикль не ставят: *after breakfast*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you learn any ___?",
       "opts": [
        {
         "t": "Italian",
         "ok": true,
         "why": "Язык — без артикля: *any Italian*."
        },
        {
         "t": "the Italian",
         "why": "Перед названием языка артикль не ставят: *any Italian*."
        }
       ]
      },
      {
       "who": 1,
       "t": "A bit. But on the last day my sister fell off her bike and spent a night in ___ hospital.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Сестра там лечилась — по назначению: *in hospital*."
        },
        {
         "t": "the",
         "why": "Сестра лечилась — это назначение больницы → *in hospital*, без артикля."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Is she OK now?"
      },
      {
       "who": 1,
       "t": "Yes, she's fine, thanks."
      }
     ],
     "why": "a villa → the villa: сначала впервые, потом уже знакомая. after breakfast, Italian, in hospital — без артикля.",
     "retry": {
      "names": [
       "Emma",
       "Leo"
      ],
      "scene": "Эмма расспрашивает Лео, как он отдохнул во Франции.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Leo! Where did you stay in France?"
       },
       {
        "who": 1,
        "t": "At ___ campsite in the south.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "О кемпинге говорим впервые → *a campsite*."
         },
         {
          "t": "the",
          "why": "Эмма ещё ничего не знает об этом кемпинге — говорим впервые → *a campsite*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was ___ campsite near the sea?",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "О кемпинге уже сказали → во второй раз *the campsite*."
         },
         {
          "t": "a",
          "why": "Кемпинг уже упомянули — понятно, какой именно → *the campsite*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! We swam every morning before ___ breakfast.",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "Приём пищи — без артикля: *before breakfast*."
         },
         {
          "t": "the",
          "why": "Перед приёмом пищи артикль не ставят: *before breakfast*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you speak ___ there?",
        "opts": [
         {
          "t": "French",
          "ok": true,
          "why": "Язык — без артикля: *speak French*."
         },
         {
          "t": "the French",
          "why": "Перед названием языка артикль не ставят: *speak French*."
         }
        ]
       },
       {
        "who": 1,
        "t": "A little. And in the evenings we played ___ with some French kids.",
        "opts": [
         {
          "t": "basketball",
          "ok": true,
          "why": "Спорт — без артикля: *played basketball*."
         },
         {
          "t": "the basketball",
          "why": "Перед видом спорта артикль не ставят: *played basketball*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds great!"
       }
      ],
      "why": "a campsite → the campsite: сначала впервые, потом уже знакомый. breakfast, French, basketball — без артикля."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С the или без?",
   "say": "Разложи сочетания по столбикам. В скобках — что происходит.",
   "hint": "Уточнили, какой именно, или пришли по другому делу → *the*. Спорт, месяцы, праздники, место по назначению → без артикля.",
   "items": [
    {
     "cols": [
      "С the",
      "Без артикля"
     ],
     "cards": [
      {
       "t": "go to ___ hospital (навестить друга)",
       "c": 0,
       "why": "Пришли не лечиться, а навестить → *the hospital*."
      },
      {
       "t": "___ book I bought yesterday",
       "c": 0,
       "why": "Уточнили, какая книга (I bought yesterday) → *the book*."
      },
      {
       "t": "___ hotel we stayed at",
       "c": 0,
       "why": "Уточнили, какой отель (we stayed at) → *the hotel*."
      },
      {
       "t": "be in ___ hospital (лечиться)",
       "c": 1,
       "why": "Лечиться — по назначению → *in hospital*."
      },
      {
       "t": "play ___ basketball",
       "c": 1,
       "why": "Спорт — без артикля: *play basketball*."
      },
      {
       "t": "in ___ June",
       "c": 1,
       "why": "Месяц — без артикля: *in June*."
      }
     ],
     "why": "Понятно, какой именно, или не по назначению → *the*. Спорт, месяцы, место по назначению → без артикля.",
     "retry": {
      "cols": [
       "С the",
       "Без артикля"
      ],
      "cards": [
       {
        "t": "go to ___ school (на собрание)",
        "c": 0,
        "why": "Пришли не учиться, а на собрание → *the school*."
       },
       {
        "t": "___ photos you sent me",
        "c": 0,
        "why": "Уточнили, какие фото (you sent me) → *the photos*."
       },
       {
        "t": "___ café we found on the first day",
        "c": 0,
        "why": "Уточнили, какое кафе (we found on the first day) → *the café*."
       },
       {
        "t": "go to ___ bed (спать)",
        "c": 1,
        "why": "Спать — по назначению → *go to bed*."
       },
       {
        "t": "at ___ Christmas",
        "c": 1,
        "why": "Праздник — без артикля: *at Christmas*."
       },
       {
        "t": "drink ___ orange juice",
        "c": 1,
        "why": "Напиток вообще — без артикля: *drink orange juice*."
       }
      ],
      "why": "Понятно, какой именно, или не по назначению → *the*. Праздники, напитки, место по назначению → без артикля."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Когда о предмете уже сказали или уточнили, какой именно, нужен *the*.",
   "items": [
    {
     "s": "We bought a map at the station, but a map was out of date.",
     "bad": 8,
     "fix": [
      "the"
     ],
     "why": "О карте уже сказали (a map) → во второй раз *the*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Карту уже упомянули — нужно *the*, а не a/an."
      }
     ],
     "pick": {
      "2": "*a* перед первым map — верно: о карте говорим впервые."
     },
     "retry": {
      "s": "I ordered a pizza and a salad. A pizza was delicious.",
      "bad": 7,
      "fix": [
       "The"
      ],
      "why": "О пицце уже сказали (a pizza) → во второй раз *The*.",
      "wrong": [
       {
        "a": [
         "An"
        ],
        "why": "Пиццу уже упомянули — нужно *The*, а не a/an."
       }
      ],
      "pick": {
       "2": "*a* перед первым pizza — верно: о пицце говорим впервые."
      }
     }
    },
    {
     "s": "Look! That's a hotel we stayed in last year.",
     "bad": 2,
     "fix": [
      "the"
     ],
     "why": "Понятно, какой именно отель — тот, где мы жили → *the hotel*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Отель уточнили (we stayed in last year) → нужно *the*."
      }
     ],
     "pick": {
      "7": "*last year* — без артикля, это верно. Ошибка — перед hotel."
     },
     "retry": {
      "s": "Where's a camera I gave you on Monday?",
      "bad": 1,
      "fix": [
       "the"
      ],
      "why": "Понятно, какой именно фотоаппарат — тот, что я тебе дал → *the camera*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Фотоаппарат уточнили (I gave you) → нужно *the*."
       }
      ],
      "pick": {
       "6": "*on Monday* — день недели без артикля, это верно. Ошибка — перед camera."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Дни, месяцы, праздники, языки, спорт, еда и напитки — без артикля.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "in the July",
       "ok": true,
       "why": "Месяц — без артикля: *in July*. Эта карточка лишняя."
      },
      {
       "t": "on Monday",
       "why": "День недели без артикля — верно."
      },
      {
       "t": "at Christmas",
       "why": "Праздник без артикля — верно."
      },
      {
       "t": "play chess",
       "why": "Игра без артикля — верно."
      },
      {
       "t": "speak Spanish",
       "why": "Язык без артикля — верно."
      }
     ],
     "why": "Дни, праздники, игры, языки, месяцы — все без артикля, поэтому *in the July* неверно.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "play the hockey",
        "ok": true,
        "why": "Спорт — без артикля: *play hockey*. Эта карточка лишняя."
       },
       {
        "t": "have dinner",
        "why": "Приём пищи без артикля — верно."
       },
       {
        "t": "drink tea",
        "why": "Напиток без артикля — верно."
       },
       {
        "t": "go to bed",
        "why": "Спать — по назначению, без артикля — верно."
       },
       {
        "t": "learn English",
        "why": "Язык без артикля — верно."
       }
      ],
      "why": "Приёмы пищи, напитки, языки, bed по назначению, спорт — все без артикля, поэтому *play the hockey* неверно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Составь предложение по подсказке. Подумай, нужен ли артикль.",
   "hint": "Во второй раз — *the*. Лечиться в больнице, учиться в университете — без артикля.",
   "items": [
    {
     "src": "We rented a car in Spain.",
     "task": "Скажи, что эта машина была очень старой: car / be / very old.",
     "answers": [
      "The car was very old."
     ],
     "why": "О машине уже сказали (a car) → *The car*.",
     "wrong": [
      {
       "a": [
        "A car was very old."
       ],
       "why": "Машину уже упомянули — понятно, какую именно → *The car*."
      },
      {
       "a": [
        "Car was very old."
       ],
       "why": "Перед одной машиной без артикля нельзя. О ней уже говорили → *The car*."
      }
     ],
     "other": "The car was …",
     "retry": {
      "src": "I bought a hat at the market.",
      "task": "Скажи, что эта шляпа была слишком большой: hat / be / too big.",
      "answers": [
       "The hat was too big."
      ],
      "why": "О шляпе уже сказали (a hat) → *The hat*.",
      "wrong": [
       {
        "a": [
         "A hat was too big."
        ],
        "why": "Шляпу уже упомянули — понятно, какую именно → *The hat*."
       },
       {
        "a": [
         "Hat was too big."
        ],
        "why": "Перед одной шляпой без артикля нельзя. О ней уже говорили → *The hat*."
       }
      ],
      "other": "The hat was …"
     }
    },
    {
     "src": "Ann's grandma is ill and is staying in a ward with other patients.",
     "task": "Скажи короче: Ann's grandma / be / in … hospital.",
     "answers": [
      "Ann's grandma is in hospital."
     ],
     "why": "Бабушка лечится — по назначению → *in hospital*.",
     "wrong": [
      {
       "a": [
        "Ann's grandma is in the hospital.",
        "Ann's grandma is in a hospital."
       ],
       "why": "Бабушка лечится — это назначение больницы → без артикля: *in hospital*."
      }
     ],
     "other": "Ann's grandma is in …",
     "retry": {
      "src": "Jack studies history at a university in Leeds.",
      "task": "Скажи короче: Jack / be / at … university.",
      "answers": [
       "Jack is at university.",
       "Jack is at university in Leeds."
      ],
      "why": "Джек там учится — по назначению → *at university*.",
      "wrong": [
       {
        "a": [
         "Jack is at the university.",
         "Jack is at a university.",
         "Jack is at the university in Leeds."
        ],
        "why": "Джек учится — это назначение университета → без артикля: *at university*."
       }
      ],
      "other": "Jack is at …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Спроси себя: уже говорили или уточнили (→ the)? Спорт, язык, кровать для сна (→ без артикля)?",
   "items": [
    {
     "q": "Правильно ли употреблён артикль?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We always have lunch at one o'clock.",
       "ok": true,
       "why": "Всё верно: приём пищи — без артикля, *have lunch*.",
       "brief": "Приём пищи — без артикля."
      },
      {
       "s": "My brother can speak the Chinese.",
       "ok": false,
       "why": "Язык — без артикля: *speak Chinese*.",
       "brief": "Язык — без артикля."
      },
      {
       "s": "I found a wallet on the beach. The wallet was full of money.",
       "ok": true,
       "why": "Всё верно: кошелёк уже упомянули → *The wallet*.",
       "brief": "Во второй раз — the."
      },
      {
       "s": "Kate's dad works at the hospital as a nurse.",
       "ok": true,
       "why": "Всё верно: папа там работает, а не лечится → *the hospital*.",
       "brief": "Работает, а не лечится — the."
      },
      {
       "s": "Let's play the volleyball after school.",
       "ok": false,
       "why": "Спорт — без артикля: *play volleyball*.",
       "brief": "Спорт — без артикля."
      },
      {
       "s": "I was tired, so I went to the bed early.",
       "ok": false,
       "why": "Пошёл спать — по назначению: *went to bed*.",
       "brief": "Спать — go to bed."
      }
     ],
     "why": "Уже говорили или не по назначению → *the*. Языки, спорт, приёмы пищи, bed для сна → без артикля.",
     "retry": {
      "q": "Правильно ли употреблён артикль?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "On Saturday we went to a concert.",
        "ok": true,
        "why": "Всё верно: день недели — без артикля, *on Saturday*.",
        "brief": "День — без артикля."
       },
       {
        "s": "My favourite colour is the green.",
        "ok": false,
        "why": "Цвет — без артикля: *is green*.",
        "brief": "Цвет — без артикля."
       },
       {
        "s": "Mum went to the school to meet my teacher.",
        "ok": true,
        "why": "Всё верно: мама пришла не учиться → *the school*.",
        "brief": "Не по назначению — the."
       },
       {
        "s": "I don't drink the coffee.",
        "ok": false,
        "why": "Напиток вообще — без артикля: *I don't drink coffee*.",
        "brief": "Напиток — без артикля."
       },
       {
        "s": "We bought a new tent. The tent is orange.",
        "ok": true,
        "why": "Всё верно: палатку уже упомянули → *The tent*.",
        "brief": "Во второй раз — the."
       },
       {
        "s": "At the Christmas we visit our grandparents.",
        "ok": false,
        "why": "Праздник — без артикля: *At Christmas*.",
        "brief": "Праздник — без артикля."
       }
      ],
      "why": "Уже говорили или не по назначению → *the*. Цвета, напитки, праздники → без артикля."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Церковь по назначению, месяцы и праздники — без артикля.",
   "items": [
    {
     "ru": "Мы ходим в церковь по воскресеньям.",
     "words": [
      "We",
      "go",
      "to",
      "church",
      "on",
      "Sundays"
     ],
     "extra": [
      "the"
     ],
     "answer": "We go to church on Sundays.",
     "alt": [
      "On Sundays we go to church."
     ],
     "why": "Церковь по назначению и дни недели — без артикля.",
     "extraWhy": {
      "the": "Ходим на службу — по назначению, и дни недели — без артикля."
     },
     "wrong": [],
     "retry": {
      "ru": "Я ложусь спать после ужина.",
      "words": [
       "I",
       "go",
       "to",
       "bed",
       "after",
       "dinner"
      ],
      "extra": [
       "the"
      ],
      "answer": "I go to bed after dinner.",
      "alt": [
       "After dinner I go to bed."
      ],
      "why": "Кровать для сна и приёмы пищи — без артикля.",
      "extraWhy": {
       "the": "Идём спать — по назначению, а приём пищи — без артикля."
      },
      "wrong": []
     }
    },
    {
     "ru": "В июле мы ездили в Испанию.",
     "words": [
      "In",
      "July",
      "we",
      "went",
      "to",
      "Spain"
     ],
     "extra": [
      "the"
     ],
     "answer": "In July we went to Spain.",
     "alt": [
      "We went to Spain in July."
     ],
     "why": "Месяцы — без артикля: *in July*.",
     "extraWhy": {
      "the": "Месяц и страна — без артикля."
     },
     "wrong": [],
     "retry": {
      "ru": "На Рождество мы катаемся на лыжах.",
      "words": [
       "At",
       "Christmas",
       "we",
       "go",
       "skiing"
      ],
      "extra": [
       "the"
      ],
      "answer": "At Christmas we go skiing.",
      "alt": [
       "We go skiing at Christmas."
      ],
      "why": "Праздники — без артикля: *at Christmas*.",
      "extraWhy": {
       "the": "Праздник — без артикля: *at Christmas*."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
