/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-simple-vs-continuous",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple или Present Continuous: всегда или временно, расписание или план",
 "memo": {
  "rule": "Present Simple — то, что есть *всегда*, бывает *обычно*, и *расписание*. Present Continuous — то, что *временно*, *в эти дни*, и наши *договорённости* на будущее.",
  "table": {
   "head": [
    "",
    "Present Simple",
    "Present Continuous"
   ],
   "rows": [
    [
     "*Где живу, работаю*",
     "Maria {b:lives} in Milan.\nМария живёт в Милане (всегда).",
     "She{o:'s working} as a waitress this summer.\nЭтим летом она работает официанткой (временно)."
    ],
    [
     "*Как обычно*",
     "Tom {b:catches} the train to work.\nТом обычно ездит на работу поездом.",
     "Tom {o:is riding} a bike to work these days.\nВ эти дни Том ездит на велосипеде."
    ],
    [
     "*Будущее*",
     "The train {b:leaves} at 9.\nПоезд отходит в 9 (расписание).",
     "We{o:'re leaving} on Monday.\nМы уезжаем в понедельник (решили)."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I'm living in Tula. I was born here.",
    "good": "I live in Tula. I was born here.",
    "why": "Живу всегда, постоянно — *Present Simple*."
   },
   {
    "bad": "The museum is opening at 10 every day.",
    "good": "The museum opens at 10 every day.",
    "why": "Расписание — *Present Simple*."
   },
   {
    "bad": "I meet Kate at the café tonight.",
    "good": "I'm meeting Kate at the café tonight.",
    "why": "Договорились — *Present Continuous*."
   }
  ],
  "remember": "Подсказки: {b:usually, always, every day}, расписание → *Simple*. {o:now, these days, this week, this month}, договорились → *Continuous*.",
  "note": "Расписание — поезда, автобусы, самолёты, фильмы, уроки: The bus leaves at 8.15. The film starts at 7.",
  "examples": [
   {
    "en": "My dad usually drives to work, but this week he's taking the bus.",
    "ru": "Папа обычно ездит на работу на машине, но на этой неделе ездит на автобусе."
   },
   {
    "en": "We're leaving for St Petersburg on Monday.",
    "ru": "В понедельник мы уезжаем в Санкт-Петербург."
   },
   {
    "en": "Our train leaves at 8.40.",
    "ru": "Наш поезд отходит в 8.40."
   },
   {
    "en": "Olga lives in Kazan, but she's staying with us this month.",
    "ru": "Ольга живёт в Казани, но в этом месяце гостит у нас."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Simple или Continuous — почему?",
   "hint": "Present Simple — всегда, обычно, по расписанию. Present Continuous — временно, в эти дни, договорились на будущее.",
   "items": [
    {
     "cols": [
      "Всегда, обычно, расписание",
      "Временно, в эти дни, договорились"
     ],
     "why": "lives, usually catches, leaves at 9 — всегда, обычно, расписание. this summer, these days, on Monday (решили) — временно или договорились.",
     "cards": [
      {
       "t": "Maria lives in Milan.",
       "c": 0,
       "why": "*lives* — Мария живёт там постоянно."
      },
      {
       "t": "Tom usually catches the train to work.",
       "c": 0,
       "why": "*usually catches* — так бывает обычно."
      },
      {
       "t": "The train leaves at 9.",
       "c": 0,
       "why": "*leaves at 9* — время по расписанию."
      },
      {
       "t": "She's working as a waitress this summer.",
       "c": 1,
       "why": "*this summer* — работа только на лето: временно."
      },
      {
       "t": "Tom is riding a bike to work these days.",
       "c": 1,
       "why": "*these days* — так в эти дни, а не всегда."
      },
      {
       "t": "We're leaving on Monday.",
       "c": 1,
       "why": "*We're leaving on Monday* — мы так решили: договорённость."
      }
     ],
     "retry": {
      "cols": [
       "Всегда, обычно, расписание",
       "Временно, в эти дни, договорились"
      ],
      "why": "works, always has, starts at 7 — всегда, обычно, расписание. this week, these days, tonight (договорились) — временно или договорённость.",
      "cards": [
       {
        "t": "My uncle works in a hospital.",
        "c": 0,
        "why": "*works* — это его постоянная работа."
       },
       {
        "t": "Ann always has porridge for breakfast.",
        "c": 0,
        "why": "*always has* — так бывает всегда, обычно."
       },
       {
        "t": "The film starts at 7.",
        "c": 0,
        "why": "*starts at 7* — время по расписанию кинотеатра."
       },
       {
        "t": "Dad is working from home this week.",
        "c": 1,
        "why": "*this week* — только на этой неделе: временно."
       },
       {
        "t": "My sister is learning to drive these days.",
        "c": 1,
        "why": "*these days* — так в эти дни: временно."
       },
       {
        "t": "I'm meeting Kate tonight.",
        "c": 1,
        "why": "*I'm meeting Kate tonight* — уже договорились."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Всегда или временно?",
   "hint": "Постоянно и обычно — Present Simple. Временно (this summer, this week) — Present Continuous.",
   "items": [
    {
     "q": "Maria ___ in Milan, but this summer she's working in London.",
     "opts": [
      {
       "t": "lives",
       "ok": true,
       "why": "Мария живёт в Милане постоянно: *lives*. А в Лондоне она только этим летом."
      },
      {
       "t": "is living",
       "why": "Милан — её постоянный дом, поэтому Present Simple: *lives*. Временно — только работа в Лондоне."
      },
      {
       "t": "live",
       "why": "Maria — она (she), в Present Simple нужно -s: *lives*."
      }
     ],
     "retry": {
      "q": "My dad usually ___ to work, but this week he's taking the bus.",
      "opts": [
       {
        "t": "drives",
        "ok": true,
        "why": "*usually* — так бывает обычно: *drives*. А автобус — только на этой неделе."
       },
       {
        "t": "is driving",
        "why": "*usually* — обычно, поэтому Present Simple: *drives*."
       },
       {
        "t": "drive",
        "why": "my dad — он (he), в Present Simple нужно -s: *drives*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поездка в Санкт-Петербург",
   "hint": "Расписание (поезд, концерт) — Present Simple. Наши планы и то, что временно, — Present Continuous.",
   "items": [
    {
     "names": [
      "Lisa",
      "Mark"
     ],
     "scene": "Лиза и Марк завтра едут на экскурсию.",
     "lines": [
      {
       "who": 0,
       "t": "Are you ready? We ___ for St Petersburg tomorrow!",
       "opts": [
        {
         "t": "are leaving",
         "ok": true,
         "why": "Поездка решена — договорённость: *We are leaving*."
        },
        {
         "t": "is leaving",
         "why": "С we нужно are: *We are leaving*."
        },
        {
         "t": "leaving",
         "why": "Без are нельзя: *We are leaving*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! What time is the train?"
      },
      {
       "who": 0,
       "t": "It ___ at 8.40, so let's meet at the station at eight.",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "Время поезда — по расписанию: *It leaves at 8.40*."
        },
        {
         "t": "is leaving",
         "why": "Поезд ходит по расписанию — для этого Present Simple: *leaves*."
        },
        {
         "t": "leave",
         "why": "it — один поезд, нужно -s: *leaves*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. My dad ___ us to the station — he's got the car today.",
       "opts": [
        {
         "t": "is driving",
         "ok": true,
         "why": "Папа уже решил отвезти их завтра: *is driving*."
        },
        {
         "t": "drives",
         "why": "drives — так бывает обычно. А это договорённость на завтра: *is driving*."
        },
        {
         "t": "drive",
         "why": "my dad — он, и это договорённость: *is driving*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Is your brother coming too?"
      },
      {
       "who": 1,
       "t": "No, he ___ for his exams these days.",
       "opts": [
        {
         "t": "is studying",
         "ok": true,
         "why": "*these days* — временно, в эти дни: *is studying*."
        },
        {
         "t": "studies",
         "why": "*these days* — это временно, поэтому Present Continuous: *is studying*."
        },
        {
         "t": "is studing",
         "why": "У study перед -ing y остаётся: *studying*."
        }
       ]
      }
     ],
     "why": "Договорённости: we are leaving, my dad is driving us. Расписание: the train leaves at 8.40. Временно: he is studying these days.",
     "retry": {
      "names": [
       "Ben",
       "Kate"
      ],
      "scene": "Бен приглашает Кейт на концерт.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Kate! I ___ to the concert in the park on Friday. Do you want to come?",
        "opts": [
         {
          "t": "am going",
          "ok": true,
          "why": "Бен уже решил идти на концерт: договорённость — *I am going*."
         },
         {
          "t": "go",
          "why": "I go — так бывает обычно. А это план на пятницу: *I am going*."
         },
         {
          "t": "is going",
          "why": "С I нужно am: *I am going*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'd love to! What time is it?"
       },
       {
        "who": 0,
        "t": "It ___ at seven and finishes at ten.",
        "opts": [
         {
          "t": "starts",
          "ok": true,
          "why": "Начало концерта — по программе: *It starts at seven*, как и finishes."
         },
         {
          "t": "is starting",
          "why": "Время по программе — Present Simple, как и finishes: *starts*."
         },
         {
          "t": "start",
          "why": "it — один концерт, нужно -s: *starts*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! My parents ___ in Moscow this week, so I'll ask Grandma.",
        "opts": [
         {
          "t": "are working",
          "ok": true,
          "why": "*this week* — временно: *are working*."
         },
         {
          "t": "work",
          "why": "*this week* — это временно, поэтому Present Continuous: *are working*."
         },
         {
          "t": "is working",
          "why": "my parents — они (they), поэтому *are working*."
         }
        ]
       }
      ],
      "why": "Договорённость: I am going on Friday. Расписание: it starts at seven. Временно: my parents are working in Moscow this week."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "Сначала найди подсказку: usually, every day — Present Simple; these days, this week — Present Continuous.",
   "items": [
    {
     "q": "These days my brother ___ (get) up at six because he's training for a race.",
     "answers": [
      "is getting",
      "'s getting"
     ],
     "why": "*These days* — временно, пока он готовится к забегу: *is getting* up.",
     "wrong": [
      {
       "a": [
        "gets"
       ],
       "why": "*These days* — это временно, а не всегда: *is getting*."
      },
      {
       "a": [
        "is geting"
       ],
       "why": "У get перед -ing t удваивается: *getting*."
      },
      {
       "a": [
        "are getting"
       ],
       "why": "my brother — он, поэтому *is getting*."
      }
     ],
     "other": "Нужно два слова: is + get с -ing.",
     "retry": {
      "q": "Mum usually ___ (cook) dinner, but this week Dad is cooking because Mum is ill.",
      "answers": [
       "cooks"
      ],
      "why": "*usually* — так бывает обычно: Mum *cooks*. А Dad is cooking — только на этой неделе.",
      "wrong": [
       {
        "a": [
         "is cooking",
         "'s cooking"
        ],
        "why": "*usually* — обычно, поэтому Present Simple: *cooks*."
       },
       {
        "a": [
         "cook"
        ],
        "why": "Mum — она, в Present Simple нужно -s: *cooks*."
       }
      ],
      "other": "Нужно одно слово: cook с окончанием -s."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "hint": "Смотри, кто делает (he — is, they — are) и о чём речь: всегда, временно, расписание, договорились.",
   "items": [
    {
     "pairs": [
      {
       "l": "The film",
       "r": "starts at 7.30, so don't be late.",
       "why": "Время сеанса — расписание: *starts*."
      },
      {
       "l": "I can't come tonight —",
       "r": "I'm meeting my cousin.",
       "why": "Договорились встретиться: *I'm meeting*."
      },
      {
       "l": "My grandparents",
       "r": "live in a small village.",
       "why": "Живут там всегда: *live* (они — без -s)."
      },
      {
       "l": "This month Dad",
       "r": "is working in Sochi.",
       "why": "*This month* — временно: Dad *is working*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The bus",
        "r": "leaves at 8.15 every morning.",
        "why": "Расписание: The bus *leaves*."
       },
       {
        "l": "We can't come to the party —",
        "r": "we're visiting Grandma that evening.",
        "why": "Договорились: *we're visiting*."
       },
       {
        "l": "My grandparents",
        "r": "live by the sea.",
        "why": "Живут там всегда: *live* (они — без -s)."
       },
       {
        "l": "These days my sister",
        "r": "is learning to drive.",
        "why": "*These days* — временно: my sister *is learning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что временно?",
   "hint": "Временно — то, что идёт в этот период: this month, this week, these days. Всегда и обычно — usually, где живёт и работает.",
   "items": [
    {
     "task": "Нажми на глаголы, которые рассказывают о *временной* ситуации (в эти дни), а не о том, что бывает всегда или обычно.",
     "text": "My aunt Olga lives in Kazan and works at a bank. But this month she's staying with us because she's doing a course in our town. She usually drinks coffee, but these days she's drinking green tea!",
     "ok": [
      15,
      20,
      34
     ],
     "notes": {
      "3": "*lives* — Ольга живёт в Казани постоянно. Это не временно.",
      "7": "*works* — это её постоянная работа. Это не временно.",
      "28": "*usually drinks* — так бывает обычно. Это не временно."
     },
     "why": "Временно: she's staying (this month), she's doing a course, she's drinking green tea (these days). Всегда и обычно: lives, works, usually drinks.",
     "retry": {
      "task": "Нажми на глаголы, которые рассказывают о *временной* ситуации (в эти дни), а не о том, что бывает всегда или обычно.",
      "text": "My friend Pavel goes to a music school and plays the violin. This week he's practising every evening for a big concert. He usually walks to school, but these days his dad is driving him.",
      "ok": [
       15,
       33
      ],
      "notes": {
       "3": "*goes* — Павел ходит в музыкальную школу постоянно. Это не временно.",
       "9": "*plays the violin* — это всегда так. Не временно.",
       "24": "*usually walks* — так бывает обычно. Это не временно."
      },
      "why": "Временно: he's practising (this week), his dad is driving him (these days). Всегда и обычно: goes, plays, usually walks."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Расписание — Present Simple (leaves, starts). Временно, в эти дни — am / is / are + -ing.",
   "items": [
    {
     "ru": "Поезд в Москву отходит в девять.",
     "words": [
      "The",
      "train",
      "to",
      "Moscow",
      "leaves",
      "at",
      "nine."
     ],
     "extra": [
      "leaving"
     ],
     "answer": "The train to Moscow leaves at nine.",
     "why": "Время поезда — расписание: *leaves*.",
     "extraWhy": {
      "leaving": "Расписание — Present Simple: *leaves*. И без is слово leaving здесь не встанет."
     },
     "wrong": [
      {
       "a": "The train leaves to Moscow at nine.",
       "why": "«Поезд в Москву» — the train to Moscow, вместе: *The train to Moscow leaves at nine*."
      }
     ],
     "other": "Начни с The train to Moscow …",
     "retry": {
      "ru": "В эти дни Ольга ездит в школу на автобусе.",
      "words": [
       "These",
       "days",
       "Olga",
       "is",
       "taking",
       "the",
       "bus",
       "to",
       "school."
      ],
      "extra": [
       "takes"
      ],
      "answer": "These days Olga is taking the bus to school.",
      "alt": [
       "Olga is taking the bus to school these days."
      ],
      "why": "*These days* — временно: Olga *is taking* the bus.",
      "extraWhy": {
       "takes": "*These days* — временно, нужно is taking, а не takes."
      },
      "wrong": [
       {
        "a": "These days Olga taking is the bus to school.",
        "why": "Сначала is, потом глагол с -ing: *is taking*."
       }
      ],
      "other": "Начни с These days Olga is …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Всегда, обычно, расписание — Simple. Временно, в эти дни, договорились — Continuous.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Всегда / обычно / расписание — Present Simple; временно / договорились — Present Continuous.",
     "rows": [
      {
       "s": "My uncle lives in Samara.",
       "ok": true,
       "why": "Живёт там постоянно: lives. Всё верно.",
       "brief": "Постоянно — lives."
      },
      {
       "s": "The lesson is starting at 9 every morning.",
       "ok": false,
       "why": "Каждое утро по расписанию: The lesson *starts* at 9.",
       "brief": "Нужно starts."
      },
      {
       "s": "I'm staying with my aunt this week.",
       "ok": true,
       "why": "*this week* — временно: I'm staying. Всё верно.",
       "brief": "Временно — I'm staying."
      },
      {
       "s": "Dan goes to bed very late this week — he's got exams.",
       "ok": false,
       "why": "*this week* — временно, пока экзамены: Dan *is going* to bed late.",
       "brief": "Нужно is going."
      },
      {
       "s": "We're having a party on Saturday.",
       "ok": true,
       "why": "Договорились: we're having. Всё верно.",
       "brief": "Договорённость — we're having."
      },
      {
       "s": "My mum is working in a school. She's a teacher.",
       "ok": false,
       "why": "Это её постоянная работа: My mum *works* in a school.",
       "brief": "Нужно works."
      }
     ],
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Всегда / обычно / расписание — Present Simple; временно / договорились — Present Continuous.",
      "rows": [
       {
        "s": "The plane takes off at 6.30.",
        "ok": true,
        "why": "Время рейса — расписание: takes off. Всё верно.",
        "brief": "Расписание — takes off."
       },
       {
        "s": "My cousins are living in Canada. They were born there.",
        "ok": false,
        "why": "Живут там постоянно, там родились: My cousins *live* in Canada.",
        "brief": "Нужно live."
       },
       {
        "s": "Dad is working late this week.",
        "ok": true,
        "why": "*this week* — временно: is working. Всё верно.",
        "brief": "Временно — is working."
       },
       {
        "s": "I play tennis with Ben tomorrow at five — we've booked a court.",
        "ok": false,
        "why": "Договорились и забронировали корт: *I'm playing* tennis with Ben tomorrow.",
        "brief": "Нужно I'm playing."
       },
       {
        "s": "Kate usually walks to school.",
        "ok": true,
        "why": "*usually* — обычно: walks. Всё верно.",
        "brief": "Обычно — walks."
       },
       {
        "s": "This month we learn to swim.",
        "ok": false,
        "why": "*This month* — временно: we *are learning* to swim.",
        "brief": "Нужно are learning."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Найди подсказку: this week, these days — временно, нужен Present Continuous.",
   "items": [
    {
     "s": "This week Mum works from home because our car is broken.",
     "bad": 3,
     "fix": [
      "is working",
      "'s working"
     ],
     "why": "*This week* — временно: Mum *is working* from home.",
     "wrong": [
      {
       "a": [
        "working"
       ],
       "why": "Одного -ing мало, нужен ещё is: *is working*."
      },
      {
       "a": [
        "are working"
       ],
       "why": "Mum — она, поэтому *is working*."
      }
     ],
     "retry": {
      "s": "These days my brother walks to school because his bike is broken.",
      "bad": 4,
      "fix": [
       "is walking",
       "'s walking"
      ],
      "why": "*These days* — временно, пока велосипед сломан: my brother *is walking*.",
      "wrong": [
       {
        "a": [
         "walking"
        ],
        "why": "Одного -ing мало, нужен ещё is: *is walking*."
       },
       {
        "a": [
         "are walking"
        ],
        "why": "my brother — он, поэтому *is walking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Обычно — а сейчас по-другому",
   "hint": "Постоянное и обычное — Present Simple (he lives, she walks). Временное — am / is / are + -ing.",
   "items": [
    {
     "src": "Anna usually walks to school. (this week / take the bus)",
     "task": "Скажи, что на этой неделе Анна ездит в школу на автобусе. Начни: This week Anna …",
     "answers": [
      "This week Anna is taking the bus to school.",
      "This week Anna's taking the bus to school.",
      "This week Anna is taking the bus."
     ],
     "why": "*This week* — временно: Anna *is taking* the bus.",
     "wrong": [
      {
       "a": [
        "This week Anna takes the bus to school.",
        "This week Anna takes the bus."
       ],
       "why": "*This week* — временно, нужно *is taking*."
      },
      {
       "a": [
        "This week Anna is takeing the bus to school.",
        "This week Anna is take the bus to school."
       ],
       "why": "У take e выпадает: *is taking*."
      }
     ],
     "other": "Нужно: This week Anna is taking the bus to school.",
     "retry": {
      "src": "My uncle is staying in a hotel this week. (live in Kazan — постоянно)",
      "task": "Скажи, где дядя живёт постоянно. Начни: My uncle …",
      "answers": [
       "My uncle lives in Kazan."
      ],
      "why": "Живёт там постоянно — Present Simple: My uncle *lives* in Kazan.",
      "wrong": [
       {
        "a": [
         "My uncle is living in Kazan."
        ],
        "why": "Это постоянное место жительства — Present Simple: *lives*."
       },
       {
        "a": [
         "My uncle live in Kazan."
        ],
        "why": "my uncle — он, нужно -s: *lives*."
       }
      ],
      "other": "Нужно: My uncle lives in Kazan."
     }
    }
   ]
  }
 ]
};
