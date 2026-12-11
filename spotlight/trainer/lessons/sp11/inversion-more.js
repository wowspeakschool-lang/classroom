/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-inversion-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Inversion",
 "title": "Инверсия: So angry was he…, There goes the bus!, said Bill",
 "memo": {
  "rule": "Ещё три случая, когда {o:кто} встаёт *после* глагола: после *So + прилагательное* в начале, после *Here / There* и после цитаты («…», said Bill). Но после Here / There и цитаты с {p:he, she, it, they} порядок обычный.",
  "table": {
   "head": [
    "Случай",
    "Пример"
   ],
   "rows": [
    [
     "{b:So} + прил. + {b:was} + кто\n+ that…",
     "{b:So} angry {b:was} {o:he} that he couldn't speak.\nОн так разозлился, что не мог говорить."
    ],
    [
     "{b:Such} + {b:was} + кто\n+ that…",
     "{b:Such} {b:was} {o:the noise} that we couldn't sleep.\nШум был такой, что мы не могли уснуть."
    ],
    [
     "{g:Here / There}\n+ глагол + кто",
     "{g:There} goes {o:the bus}!\nВон уходит автобус!\n{g:Here} comes {o:our taxi}!\nА вот и наше такси!"
    ],
    [
     "«…» + {g:said} + кто",
     "\"Welcome aboard,\" {g:said} {o:the captain}.\n«Добро пожаловать на борт», — сказал капитан."
    ]
   ]
  },
  "tables": [
   {
    "title": "Но с he, she, it, they — порядок обычный",
    "head": [
     "",
     "Существительное → местоимение"
    ],
    "rows": [
     [
      "{g:There / Here}",
      "There goes the bus! → There {p:it} goes!\nHere are your keys. → Here {p:they} are."
     ],
     [
      "после цитаты",
      "\"Let's go,\" said Bill. → \"Let's go,\" {p:he} said."
     ],
     [
      "{b:So} … в начале",
      "переставляем *всегда*, даже с he:\nSo tired {b:was} {p:he} that…"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "There goes it!",
    "good": "There it goes!",
    "why": "С it, they, he… после Here / There — *обычный порядок*."
   },
   {
    "bad": "\"I'm tired,\" said she.",
    "good": "\"I'm tired,\" she said.",
    "why": "После цитаты с he / she — *she said*."
   },
   {
    "bad": "So tired we were that we fell asleep.",
    "good": "So tired were we that we fell asleep.",
    "why": "После So + прилагательное — сначала *глагол*, потом кто."
   }
  ],
  "remember": "Существительное можно переставить: There goes {o:the bus}, said {o:Bill}. Местоимение — нет: There {p:it} goes, {p:he} said.",
  "note": "После цитаты с существительным верны оба порядка: \"Hi,\" said Bill = \"Hi,\" Bill said. После Here / There глагол в Present Simple: Here comes…, There goes…",
  "examples": [
   {
    "en": "So angry was he that he left without a word.",
    "ru": "Он так разозлился, что ушёл, не сказав ни слова."
   },
   {
    "en": "There goes the last bus!",
    "ru": "Вон уходит последний автобус!"
   },
   {
    "en": "Where are the tickets? — Here they are.",
    "ru": "Где билеты? — Вот они."
   },
   {
    "en": "\"We're landing in ten minutes,\" said the pilot.",
    "ru": "«Мы садимся через десять минут», — сказал пилот."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "q": "Look! There ___! We've missed it!",
     "opts": [
      {
       "t": "goes the bus",
       "ok": true,
       "why": "После There с существительным — *There goes the bus*."
      },
      {
       "t": "goes it",
       "why": "С it порядок обычный: There *it goes*. А тут нужно the bus → *goes the bus*."
      },
      {
       "t": "is going the bus",
       "why": "После Here / There — Present Simple: There *goes* the bus."
      }
     ],
     "retry": {
      "q": "Here ___! Let's get in.",
      "opts": [
       {
        "t": "comes our taxi",
        "ok": true,
        "why": "После Here с существительным — *Here comes our taxi*."
       },
       {
        "t": "comes it",
        "why": "С it порядок обычный: Here *it comes*. А тут нужно our taxi → *comes our taxi*."
       },
       {
        "t": "is coming our taxi",
        "why": "После Here / There — Present Simple: Here *comes* our taxi."
       }
      ]
     }
    },
    {
     "q": "— Where are my glasses? — Oh, here ___!",
     "opts": [
      {
       "t": "they are",
       "ok": true,
       "why": "they — местоимение → обычный порядок: Here *they are*."
      },
      {
       "t": "are they",
       "why": "С местоимением после Here не переставляем: Here *they are*."
      },
      {
       "t": "it is",
       "why": "glasses («очки») — по-английски они, мн. ч. → Here *they are*."
      }
     ],
     "retry": {
      "q": "\"Don't forget your passport,\" ___.",
      "opts": [
       {
        "t": "she said",
        "ok": true,
        "why": "she — местоимение → обычный порядок: *she said*."
       },
       {
        "t": "said she",
        "why": "С he / she после цитаты не переставляем: *she said*."
       },
       {
        "t": "said her",
        "why": "her — не «она» в роли «кто». Нужно *she said*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно переставить?",
   "say": "Кого можно поставить после глагола?",
   "hint": "Существительное (the bus, Bill) — можно поставить после глагола. Местоимение (it, he, they) — только перед глаголом.",
   "items": [
    {
     "cols": [
      "можно: There goes …, said …",
      "только: There … goes, … said"
     ],
     "why": "Существительные — the bus, the guide, our teacher — можно переставить. it, she, they — нет.",
     "cards": [
      {
       "t": "the bus",
       "c": 0,
       "why": "Существительное → можно: *There goes the bus*."
      },
      {
       "t": "the guide",
       "c": 0,
       "why": "Существительное → можно: \"Follow me,\" *said the guide*."
      },
      {
       "t": "our teacher",
       "c": 0,
       "why": "Существительное → можно: *Here comes our teacher*."
      },
      {
       "t": "it",
       "c": 1,
       "why": "Местоимение → только *There it goes*."
      },
      {
       "t": "she",
       "c": 1,
       "why": "Местоимение → только \"…,\" *she said*."
      },
      {
       "t": "they",
       "c": 1,
       "why": "Местоимение → только *Here they are*."
      }
     ],
     "retry": {
      "cols": [
       "можно: There goes …, said …",
       "только: There … goes, … said"
      ],
      "why": "Существительные — the train, the pilot, Grandma — можно переставить. he, we, you — нет.",
      "cards": [
       {
        "t": "the train",
        "c": 0,
        "why": "Существительное → можно: *There goes the train*."
       },
       {
        "t": "the pilot",
        "c": 0,
        "why": "Существительное → можно: \"Welcome,\" *said the pilot*."
       },
       {
        "t": "Grandma",
        "c": 0,
        "why": "Имя, существительное → можно: *Here comes Grandma*."
       },
       {
        "t": "he",
        "c": 1,
        "why": "Местоимение → только \"…,\" *he said*."
       },
       {
        "t": "we",
        "c": 1,
        "why": "Местоимение → только *Here we are*."
       },
       {
        "t": "you",
        "c": 1,
        "why": "Местоимение → только *Here you are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши одно слово: was, were, is…",
   "hint": "So + прилагательное в начале → глагол (was, were) + кто + that…: So angry was he that… Such + was + существительное + that…",
   "items": [
    {
     "q": "So beautiful ___ the view that we stopped the car to take photos.",
     "answers": [
      "was"
     ],
     "why": "Прошлое (stopped), the view — он → So beautiful *was* the view.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Это было в прошлом (stopped) → *was*."
      },
      {
       "a": [
        "were"
       ],
       "why": "the view — один, он → *was*."
      },
      {
       "a": [
        "did"
       ],
       "why": "После beautiful нужен be: So beautiful *was* the view."
      }
     ],
     "other": "Нужно: was.",
     "retry": {
      "q": "So tired ___ we after the long flight that we went straight to bed.",
      "answers": [
       "were"
      ],
      "why": "Прошлое, we → So tired *were* we.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "we → *were*."
       },
       {
        "a": [
         "are"
        ],
        "why": "Это было в прошлом (went) → *were*."
       },
       {
        "a": [
         "did"
        ],
        "why": "После tired нужен be: So tired *were* we."
       }
      ],
      "other": "Нужно: were."
     }
    },
    {
     "q": "Such ___ the noise from the street that nobody could sleep.",
     "answers": [
      "was"
     ],
     "why": "Прошлое (could), the noise — он → Such *was* the noise.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "the noise — один, он → *was*."
      },
      {
       "a": [
        "is"
       ],
       "why": "Это было в прошлом (could) → *was*."
      }
     ],
     "other": "Нужно: was.",
     "retry": {
      "q": "So strong ___ the wind that the ferry couldn't sail.",
      "answers": [
       "was"
      ],
      "why": "Прошлое (couldn't), the wind — он → So strong *was* the wind.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "the wind — один, он → *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "Это было в прошлом (couldn't) → *was*."
       },
       {
        "a": [
         "did"
        ],
        "why": "После strong нужен be: So strong *was* the wind."
       }
      ],
      "other": "Нужно: was."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На вокзале",
   "hint": "После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Бен и Кейт опаздывают на поезд.",
     "lines": [
      {
       "who": 0,
       "t": "Hurry up! Oh no, look — there ___!",
       "opts": [
        {
         "t": "goes our train",
         "ok": true,
         "why": "Существительное после There → *there goes our train*."
        },
        {
         "t": "goes it",
         "why": "С it порядок обычный: there *it goes*. А тут our train → *goes our train*."
        },
        {
         "t": "is going our train",
         "why": "После Here / There — Present Simple: there *goes* our train."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. Here ___ another one! Let's take it.",
       "opts": [
        {
         "t": "comes",
         "ok": true,
         "why": "another one — он → Here *comes* another one."
        },
        {
         "t": "is coming",
         "why": "После Here / There — Present Simple: Here *comes*."
        },
        {
         "t": "come",
         "why": "another one — он, значит, с -s: Here *comes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Have you got the tickets?"
      },
      {
       "who": 1,
       "t": "Yes, here ___.",
       "opts": [
        {
         "t": "they are",
         "ok": true,
         "why": "they — местоимение → обычный порядок: here *they are*."
        },
        {
         "t": "are they",
         "why": "С местоимением после Here не переставляем: here *they are*."
        },
        {
         "t": "it is",
         "why": "tickets — их много, они → here *they are*."
        }
       ]
      }
     ],
     "why": "there goes our train (существительное), here comes another one, here they are (местоимение).",
     "retry": {
      "names": [
       "Ben",
       "Kate"
      ],
      "scene": "Бен и Кейт ждут экскурсию у гостиницы.",
      "lines": [
       {
        "who": 1,
        "t": "Where's our guide? Oh, here ___!",
        "opts": [
         {
          "t": "she comes",
          "ok": true,
          "why": "she — местоимение → обычный порядок: here *she comes*."
         },
         {
          "t": "comes she",
          "why": "С местоимением после Here не переставляем: here *she comes*."
         },
         {
          "t": "she is coming",
          "why": "После Here / There — Present Simple: here she *comes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. And look — here ___ our bus.",
        "opts": [
         {
          "t": "comes",
          "ok": true,
          "why": "our bus — он → here *comes* our bus."
         },
         {
          "t": "is coming",
          "why": "После Here / There — Present Simple: here *comes*."
         },
         {
          "t": "come",
          "why": "our bus — он, значит, с -s: here *comes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But where are our bags?"
       },
       {
        "who": 0,
        "t": "Don't worry, there ___ — next to the door.",
        "opts": [
         {
          "t": "they are",
          "ok": true,
          "why": "they — местоимение → обычный порядок: there *they are*."
         },
         {
          "t": "are they",
          "why": "С местоимением после There не переставляем: there *they are*."
         },
         {
          "t": "it is",
          "why": "bags — их много, они → there *they are*."
         }
        ]
       }
      ],
      "why": "here she comes (местоимение), here comes our bus (существительное), there they are."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай",
   "say": "Перепиши, как сказано.",
   "hint": "После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "src": "\"The museum is closed,\" the guide said.",
     "task": "Переставь слова после цитаты: \"The museum is closed,\" said …",
     "answers": [
      "\"The museum is closed,\" said the guide."
     ],
     "why": "the guide — существительное, можно переставить: *said the guide*.",
     "wrong": [
      {
       "a": [
        "\"The museum is closed,\" the guide said."
       ],
       "why": "Это исходный порядок. По заданию переставь: *said the guide*."
      },
      {
       "a": [
        "\"The museum is closed,\" said guide."
       ],
       "why": "Не теряй the: said *the guide*."
      }
     ],
     "other": "Нужно: \"The museum is closed,\" said the guide.",
     "retry": {
      "src": "\"Fasten your seat belts,\" the pilot said.",
      "task": "Переставь слова после цитаты: \"Fasten your seat belts,\" said …",
      "answers": [
       "\"Fasten your seat belts,\" said the pilot."
      ],
      "why": "the pilot — существительное, можно переставить: *said the pilot*.",
      "wrong": [
       {
        "a": [
         "\"Fasten your seat belts,\" the pilot said."
        ],
        "why": "Это исходный порядок. По заданию переставь: *said the pilot*."
       },
       {
        "a": [
         "\"Fasten your seat belts,\" said pilot."
        ],
        "why": "Не теряй the: said *the pilot*."
       }
      ],
      "other": "Нужно: \"Fasten your seat belts,\" said the pilot."
     }
    },
    {
     "src": "\"We're lost,\" said Tom.",
     "task": "Замени Tom на he: \"We're lost,\" …",
     "answers": [
      "\"We're lost,\" he said.",
      "\"We are lost,\" he said."
     ],
     "why": "he — местоимение → обычный порядок: *he said*.",
     "wrong": [
      {
       "a": [
        "\"We're lost,\" said he.",
        "\"We are lost,\" said he."
       ],
       "why": "С he не переставляем: *he said*."
      }
     ],
     "other": "Нужно: \"We're lost,\" he said.",
     "retry": {
      "src": "There goes the ferry!",
      "task": "Замени the ferry на it: There …",
      "answers": [
       "There it goes!"
      ],
      "why": "it — местоимение → обычный порядок: *There it goes!*",
      "wrong": [
       {
        "a": [
         "There goes it!"
        ],
        "why": "С it не переставляем: There *it goes*."
       },
       {
        "a": [
         "There it is going!"
        ],
        "why": "После There — Present Simple: There it *goes*."
       }
      ],
      "other": "Нужно: There it goes!"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "So + прилагательное в начале → глагол (was, were) + кто + that…: So angry was he that… Such + was + существительное + that… После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "There goes the last bus!",
       "ok": true,
       "why": "Существительное после There → *There goes the bus*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Here comes it!",
       "ok": false,
       "why": "С it порядок обычный: *Here it comes!*",
       "brief": "Нужно Here it comes."
      },
      {
       "s": "\"Good morning,\" said the teacher.",
       "ok": true,
       "why": "Существительное после цитаты можно переставить. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "\"I'm cold,\" said she.",
       "ok": false,
       "why": "С she — обычный порядок: *she said*.",
       "brief": "Нужно she said."
      },
      {
       "s": "So cold was the water that nobody swam.",
       "ok": true,
       "why": "So + прил. → *was the water*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Существительное можно переставить после Here / There и цитаты, местоимение — нет. После So + прил. — переставляем всегда.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Here are your keys.",
        "ok": true,
        "why": "Существительное после Here → *Here are your keys*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "There they go!",
        "ok": true,
        "why": "they — местоимение, порядок обычный. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "\"Let's go,\" said he.",
        "ok": false,
        "why": "С he — обычный порядок: *he said*.",
        "brief": "Нужно he said."
       },
       {
        "s": "So hungry we were that we ate everything.",
        "ok": false,
        "why": "После So + прил. — сначала глагол: *So hungry were we*.",
        "brief": "Нужно were we."
       },
       {
        "s": "Such was the crowd that we couldn't see the stage.",
        "ok": true,
        "why": "Such → *was the crowd*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Существительное можно переставить после Here / There и цитаты, местоимение — нет. После So + прил. — переставляем всегда."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Так …, что",
   "say": "Соедини начало и конец по смыслу.",
   "hint": "So + прилагательное в начале → глагол (was, were) + кто + that…: So angry was he that… Such + was + существительное + that…",
   "items": [
    {
     "pairs": [
      {
       "l": "So heavy was my suitcase",
       "r": "that I couldn't lift it.",
       "why": "Чемодан был такой тяжёлый, что я не мог его поднять."
      },
      {
       "l": "So delicious was the food",
       "r": "that we ordered more.",
       "why": "Еда была такая вкусная, что мы заказали ещё."
      },
      {
       "l": "Such was the heat",
       "r": "that we stayed in the hotel all day.",
       "why": "Жара была такая, что мы весь день сидели в гостинице."
      },
      {
       "l": "So fast was the boat",
       "r": "that we got to the island in ten minutes.",
       "why": "Лодка была такая быстрая, что мы доплыли за десять минут."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "So loud was the music",
        "r": "that we couldn't hear each other.",
        "why": "Музыка была такая громкая, что мы не слышали друг друга."
       },
       {
        "l": "So small was our room",
        "r": "that we could hardly move.",
        "why": "Номер был такой маленький, что мы едва могли повернуться."
       },
       {
        "l": "Such was the traffic",
        "r": "that we missed our flight.",
        "why": "Пробки были такие, что мы опоздали на рейс."
       },
       {
        "l": "So cheap were the tickets",
        "r": "that we bought four.",
        "why": "Билеты были такие дешёвые, что мы купили четыре."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто после глагола?",
   "hint": "После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "task": "Нажми на все имена, которые стоят ПОСЛЕ глагола.",
     "text": "\"Look, here comes Grandma!\" shouted Lily. \"And there she goes again,\" Mum laughed. \"Here we are at last!\" said Grandma.",
     "ok": [
      3,
      5,
      19
     ],
     "notes": {
      "8": "she — местоимение, стоит перед глаголом: there she goes.",
      "11": "Mum laughed — Mum перед глаголом. После цитаты так тоже можно.",
      "14": "we — местоимение, стоит перед глаголом: here we are."
     },
     "why": "После глагола: here comes Grandma, shouted Lily, said Grandma. Местоимения she, we — перед глаголом.",
     "retry": {
      "task": "Нажми на все имена, которые стоят ПОСЛЕ глагола.",
      "text": "\"Here comes Dad with the ice cream!\" cried Sam. \"And there he goes back to the car,\" Anna said. \"Here it is, your ice cream!\" said Dad.",
      "ok": [
       2,
       8,
       26
      ],
      "notes": {
       "11": "he — местоимение, стоит перед глаголом: there he goes.",
       "17": "Anna said — Anna перед глаголом. После цитаты так тоже можно.",
       "20": "it — местоимение, стоит перед глаголом: here it is."
      },
      "why": "После глагола: here comes Dad, cried Sam, said Dad. Местоимения he, it — перед глаголом."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "So + прилагательное в начале → глагол (was, were) + кто + that…: So angry was he that… Such + was + существительное + that… После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "s": "So tired was we that we fell asleep on the train.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "we → So tired *were* we.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Это было в прошлом (fell asleep) → *were*."
      }
     ],
     "pick": {
      "0": "*So* в начале — верно, дальше глагол + кто. Ошибка в глаголе."
     },
     "retry": {
      "s": "Such were the heat that we stayed indoors.",
      "bad": 1,
      "fix": [
       "was"
      ],
      "why": "the heat — он → Such *was* the heat.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Это было в прошлом (stayed) → *was*."
       }
      ],
      "pick": {
       "0": "*Such* в начале — верно, дальше глагол + кто. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Look! Here come the bus!",
     "bad": 2,
     "fix": [
      "comes"
     ],
     "why": "the bus — он → Here *comes* the bus.",
     "wrong": [
      {
       "a": [
        "is coming"
       ],
       "why": "После Here / There — Present Simple: Here *comes*."
      }
     ],
     "pick": {
      "1": "*Here* — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Quick! There go our train!",
      "bad": 2,
      "fix": [
       "goes"
      ],
      "why": "our train — он → There *goes* our train.",
      "wrong": [
       {
        "a": [
         "is going"
        ],
        "why": "После Here / There — Present Simple: There *goes*."
       }
      ],
      "pick": {
       "1": "*There* — верно. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "So + прилагательное в начале → глагол (was, were) + кто + that…: So angry was he that… Such + was + существительное + that… После Here / There и после цитаты существительное можно поставить после глагола: There goes the bus, said Bill. Местоимение (he, she, it, they) — нет: There it goes, he said.",
   "items": [
    {
     "q": "Три предложения верны. Где ошибка?",
     "cards": [
      {
       "t": "\"See you,\" said he.",
       "ok": true,
       "why": "Ошибка: с he порядок обычный — \"See you,\" *he said*."
      },
      {
       "t": "There it goes!",
       "why": "Верно: it — местоимение, порядок обычный."
      },
      {
       "t": "Here comes the teacher.",
       "why": "Верно: существительное после Here → *Here comes the teacher*."
      },
      {
       "t": "\"See you,\" said Bill.",
       "why": "Верно: имя после цитаты можно переставить."
      }
     ],
     "why": "Существительное можно переставить, местоимение — нет.",
     "retry": {
      "q": "Три предложения верны. Где ошибка?",
      "cards": [
       {
        "t": "Here comes it!",
        "ok": true,
        "why": "Ошибка: с it порядок обычный — *Here it comes!*"
       },
       {
        "t": "Here they are.",
        "why": "Верно: they — местоимение, порядок обычный."
       },
       {
        "t": "So angry was he that he left.",
        "why": "Верно: после So + прил. переставляем всегда — *was he*."
       },
       {
        "t": "There goes the plane!",
        "why": "Верно: существительное после There → *There goes the plane*."
       }
      ],
      "why": "Существительное можно переставить, местоимение — нет. После So + прил. — всегда."
     }
    }
   ]
  }
 ]
};
