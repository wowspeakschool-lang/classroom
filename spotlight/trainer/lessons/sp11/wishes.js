/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-wishes",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish / If only: I wish I were…, I wish I had known",
 "memo": {
  "rule": "*I wish / If only* — «жаль, что…», «вот бы…». Хотим, чтобы было *иначе*. Время сдвигаем на шаг назад: про сейчас — {b:прошедшее}, про прошлое — {o:had + V3}.",
  "table": {
   "head": [
    "О чём",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "сейчас",
     "{b:Past Simple}",
     "I wish I {b:had} a car.\nЖаль, что у меня нет машины."
    ],
    [
     "сейчас,\nв процессе",
     "{b:Past Continuous}",
     "I wish it {b:wasn't raining}.\nЖаль, что идёт дождь."
    ],
    [
     "прошлое —\nсожаление",
     "{o:had + V3}\n(Past Perfect)",
     "If only I {o:had studied} harder!\nЕсли бы только я занимался усерднее!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Факт и желание — наоборот",
    "head": [
     "Факт",
     "Желание"
    ],
    "rows": [
     [
      "I {r:don't know} his number.\nЯ не знаю его номер.",
      "I wish I {g:knew} his number.\nЖаль, что я не знаю его номер."
     ],
     [
      "It{r:'s raining}.\nИдёт дождь.",
      "I wish it {g:wasn't raining}.\nВот бы дождь перестал."
     ],
     [
      "I {r:missed} the bus.\nЯ опоздал на автобус.",
      "If only I {g:hadn't missed} the bus!\nЕсли бы только я не опоздал на автобус!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish I have more free time.",
    "good": "I wish I had more free time.",
    "why": "Про сейчас — прошедшее: *had*."
   },
   {
    "bad": "I wish I didn't eat so much yesterday.",
    "good": "I wish I hadn't eaten so much yesterday.",
    "why": "Про прошлое — *had + V3*."
   },
   {
    "bad": "I wish you was here.",
    "good": "I wish you were here.",
    "why": "С you — только *were*."
   }
  ],
  "remember": "Факт и желание — *наоборот*: don't have → I wish I {b:had}; went → I wish I {o:hadn't gone}.",
  "note": "После wish / if only с I / he / she / it можно {b:were} вместо was: I wish I were taller. *If only…* — «если бы только…», строится так же, как I wish.",
  "examples": [
   {
    "en": "I wish I lived closer to school.",
    "ru": "Жаль, что я живу не ближе к школе."
   },
   {
    "en": "I wish I were taller.",
    "ru": "Вот бы мне быть повыше."
   },
   {
    "en": "I wish it wasn't snowing — I want to go out.",
    "ru": "Жаль, что идёт снег, — я хочу погулять."
   },
   {
    "en": "If only I had listened to my parents!",
    "ru": "Если бы только я послушал родителей!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Про сейчас — прошедшее (had, lived, wasn't raining). Про прошлое — had + V3.",
   "items": [
    {
     "q": "I wish I ___ a bigger room. Mine is tiny!",
     "opts": [
      {
       "t": "had",
       "ok": true,
       "why": "Жаль, что *сейчас* нет — I wish + прошедшее: *had*."
      },
      {
       "t": "have",
       "why": "После wish настоящее не ставят. Про сейчас — прошедшее: *had*."
      },
      {
       "t": "had had",
       "why": "*had had* — про прошлое. А комната маленькая сейчас — *had*."
      }
     ],
     "retry": {
      "q": "I wish we ___ closer to the sea.",
      "opts": [
       {
        "t": "lived",
        "ok": true,
        "why": "Жаль, что *сейчас* живём далеко — I wish + прошедшее: *lived*."
       },
       {
        "t": "live",
        "why": "После wish настоящее не ставят. Про сейчас — прошедшее: *lived*."
       },
       {
        "t": "had lived",
        "why": "*had lived* — про прошлое. А живём мы далеко сейчас — *lived*."
       }
      ]
     }
    },
    {
     "q": "I wish I ___ to bed so late last night. I'm so tired!",
     "opts": [
      {
       "t": "hadn't gone",
       "ok": true,
       "why": "Сожаление о прошлом (last night) — *hadn't gone*."
      },
      {
       "t": "didn't go",
       "why": "*didn't go* — так говорят о сейчас. Это было вчера — *hadn't gone*."
      },
      {
       "t": "don't go",
       "why": "После wish настоящее не ставят. Про прошлое — *hadn't gone*."
      }
     ],
     "retry": {
      "q": "If only I ___ my umbrella this morning! I'm soaking wet.",
      "opts": [
       {
        "t": "had taken",
        "ok": true,
        "why": "Сожаление о прошлом (this morning, уже прошло) — *had taken*."
       },
       {
        "t": "took",
        "why": "*took* — так говорят о сейчас. Утро уже прошло — *had taken*."
       },
       {
        "t": "take",
        "why": "После if only настоящее не ставят. Про прошлое — *had taken*."
       }
      ]
     }
    },
    {
     "q": "It's so noisy! I wish the neighbours ___ a party right now.",
     "opts": [
      {
       "t": "weren't having",
       "ok": true,
       "why": "Сейчас, в процессе — *weren't having*."
      },
      {
       "t": "hadn't had",
       "why": "*hadn't had* — про прошлое. А вечеринка идёт сейчас — *weren't having*."
      },
      {
       "t": "aren't having",
       "why": "После wish настоящее не ставят. Сейчас, в процессе — *weren't having*."
      }
     ],
     "retry": {
      "q": "I wish it ___ so hard now. I want to go out!",
      "opts": [
       {
        "t": "wasn't raining",
        "ok": true,
        "why": "Сейчас, в процессе — *wasn't raining*."
       },
       {
        "t": "hadn't rained",
        "why": "*hadn't rained* — про прошлое. А дождь идёт сейчас — *wasn't raining*."
       },
       {
        "t": "isn't raining",
        "why": "После wish настоящее не ставят. Сейчас, в процессе — *wasn't raining*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "hint": "Прошедшее после wish (had, knew, wasn't raining) — жаль, что *сейчас* так. had + V3 — жаль, что *тогда* так вышло.",
   "items": [
    {
     "cols": [
      "жаль, что сейчас…",
      "жаль, что тогда…"
     ],
     "why": "Past Simple / Continuous — про сейчас; had + V3 — про прошлое.",
     "cards": [
      {
       "t": "I wish I knew the answer.",
       "c": 0,
       "why": "*knew* — не знаю сейчас."
      },
      {
       "t": "I wish I were older.",
       "c": 0,
       "why": "*were* — я младше сейчас."
      },
      {
       "t": "I wish it wasn't snowing.",
       "c": 0,
       "why": "*wasn't snowing* — снег идёт сейчас."
      },
      {
       "t": "I wish I hadn't lost my keys.",
       "c": 1,
       "why": "*hadn't lost* — потерял раньше."
      },
      {
       "t": "If only we had left earlier!",
       "c": 1,
       "why": "*had left* — вышли поздно тогда."
      },
      {
       "t": "I wish I had listened to the teacher.",
       "c": 1,
       "why": "*had listened* — не слушал тогда."
      }
     ],
     "retry": {
      "cols": [
       "жаль, что сейчас…",
       "жаль, что тогда…"
      ],
      "why": "Past Simple / Continuous — про сейчас; had + V3 — про прошлое.",
      "cards": [
       {
        "t": "I wish I had a dog.",
        "c": 0,
        "why": "*had* — собаки нет сейчас."
       },
       {
        "t": "If only my brother wasn't playing that game!",
        "c": 0,
        "why": "*wasn't playing* — играет сейчас."
       },
       {
        "t": "I wish I could play the guitar.",
        "c": 0,
        "why": "*could* — не умею сейчас."
       },
       {
        "t": "I wish I hadn't eaten so much cake.",
        "c": 1,
        "why": "*hadn't eaten* — съел раньше."
       },
       {
        "t": "If only I had studied harder!",
        "c": 1,
        "why": "*had studied* — не занимался тогда."
       },
       {
        "t": "I wish we had gone to the concert.",
        "c": 1,
        "why": "*had gone* — не пошли тогда."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "Про сейчас — прошедшее (be → were / was). Про прошлое — had + V3, отрицание — hadn't + V3.",
   "items": [
    {
     "q": "I wish I ___ (know) the answer to this question.",
     "answers": [
      "knew"
     ],
     "why": "Не знаю *сейчас* — I wish + прошедшее: know — *knew*.",
     "wrong": [
      {
       "a": [
        "know",
        "knows"
       ],
       "why": "После wish настоящее не ставят. Про сейчас — *knew*."
      },
      {
       "a": [
        "had known"
       ],
       "why": "*had known* — про прошлое. А ответ нужен сейчас — *knew*."
      },
      {
       "a": [
        "knowed"
       ],
       "why": "know — неправильный глагол: know — *knew*."
      }
     ],
     "other": "I wish + Past Simple.",
     "retry": {
      "q": "I wish my best friend ___ (live) next door.",
      "answers": [
       "lived"
      ],
      "why": "Живёт далеко *сейчас* — I wish + прошедшее: *lived*.",
      "wrong": [
       {
        "a": [
         "live",
         "lives"
        ],
        "why": "После wish настоящее не ставят. Про сейчас — *lived*."
       },
       {
        "a": [
         "had lived"
        ],
        "why": "*had lived* — про прошлое. А живёт он далеко сейчас — *lived*."
       }
      ],
      "other": "I wish + Past Simple."
     }
    },
    {
     "q": "I wish I ___ (be) taller. Then I could join the basketball team.",
     "answers": [
      "were",
      "was"
     ],
     "why": "Про сейчас — прошедшее от be: *were* (можно was).",
     "wrong": [
      {
       "a": [
        "am",
        "be"
       ],
       "why": "После wish настоящее не ставят. Про сейчас — *were* (или was)."
      },
      {
       "a": [
        "had been"
       ],
       "why": "*had been* — про прошлое. А рост — сейчас: *were*."
      }
     ],
     "other": "I wish I were…",
     "retry": {
      "q": "If only it ___ (be) the weekend!",
      "answers": [
       "were",
       "was"
      ],
      "why": "Про сейчас — прошедшее от be: *were* (можно was).",
      "wrong": [
       {
        "a": [
         "is",
         "be"
        ],
        "why": "После if only настоящее не ставят. Про сейчас — *were* (или was)."
       },
       {
        "a": [
         "had been"
        ],
        "why": "*had been* — про прошлое. А хочется выходных сейчас — *were*."
       }
      ],
      "other": "If only it were…"
     }
    },
    {
     "q": "I wish I ___ (not / say) that to my sister yesterday.",
     "answers": [
      "hadn't said",
      "had not said"
     ],
     "why": "Сожаление о прошлом (yesterday) — *hadn't said*.",
     "wrong": [
      {
       "a": [
        "didn't say",
        "did not say"
       ],
       "why": "*didn't say* — так говорят о сейчас. Это было вчера — *hadn't said*."
      },
      {
       "a": [
        "hadn't say",
        "hadn't sayed"
       ],
       "why": "После hadn't — третья форма: say — said — *said*."
      },
      {
       "a": [
        "don't say"
       ],
       "why": "После wish настоящее не ставят. Про прошлое — *hadn't said*."
      }
     ],
     "other": "I wish + hadn't + V3.",
     "retry": {
      "q": "If only we ___ (book) the tickets earlier! Now they're sold out.",
      "answers": [
       "had booked",
       "'d booked"
      ],
      "why": "Сожаление о прошлом — *had booked*.",
      "wrong": [
       {
        "a": [
         "booked"
        ],
        "why": "*booked* — так говорят о сейчас. Это уже в прошлом — *had booked*."
       },
       {
        "a": [
         "book",
         "have booked"
        ],
        "why": "Про прошлое — *had + V3*: had booked."
       }
      ],
      "other": "If only + had + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Жаль, что…",
   "hint": "Про сейчас — прошедшее. Про прошлое — had + V3.",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Элла болела и пропустила школьную поездку в Лондон. Макс рассказывает ей, как всё прошло.",
     "lines": [
      {
       "who": 0,
       "t": "So how was the trip to London?"
      },
      {
       "who": 1,
       "t": "Amazing! I wish you ___ there with us.",
       "opts": [
        {
         "t": "had been",
         "ok": true,
         "why": "Поездка уже прошла — сожаление о прошлом: *had been*."
        },
        {
         "t": "were",
         "why": "*were* — про сейчас. А поездка уже закончилась — *had been*."
        },
        {
         "t": "are",
         "why": "После wish настоящее не ставят. Про прошлое — *had been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Me too. If only I ___ ill that week!",
       "opts": [
        {
         "t": "hadn't been",
         "ok": true,
         "why": "Сожаление о прошлом (that week) — *hadn't been*."
        },
        {
         "t": "wasn't",
         "why": "*wasn't* — про сейчас. А болела она тогда — *hadn't been*."
        },
        {
         "t": "am not",
         "why": "После if only настоящее не ставят. Про прошлое — *hadn't been*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Never mind. Look at these photos! Oh, I wish my phone ___ a better camera.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "Камера плохая *сейчас* — I wish + прошедшее: *had*."
        },
        {
         "t": "has",
         "why": "После wish настоящее не ставят. Про сейчас — *had*."
        },
        {
         "t": "had had",
         "why": "*had had* — про прошлое. А телефон такой сейчас — *had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "They're great anyway! I wish I ___ in London right now.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Про сейчас (right now) — *were*."
        },
        {
         "t": "had been",
         "why": "*had been* — про прошлое. А тут right now — *were*."
        },
        {
         "t": "am",
         "why": "После wish настоящее не ставят. Про сейчас — *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Next time we'll go together!"
      }
     ],
     "why": "Про сейчас — had, were; про прошлое — had been, hadn't been.",
     "retry": {
      "names": [
       "Tom",
       "Lucy"
      ],
      "scene": "Том не пошёл на концерт любимой группы. Люси рассказывает ему, как было здорово.",
      "lines": [
       {
        "who": 0,
        "t": "How was the concert last night?"
       },
       {
        "who": 1,
        "t": "Brilliant! I wish you ___ with us.",
        "opts": [
         {
          "t": "had come",
          "ok": true,
          "why": "Концерт уже прошёл — сожаление о прошлом: *had come*."
         },
         {
          "t": "came",
          "why": "*came* — так говорят о сейчас. Концерт был вчера — *had come*."
         },
         {
          "t": "come",
          "why": "После wish настоящее не ставят. Про прошлое — *had come*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. If only I ___ my ticket on time!",
        "opts": [
         {
          "t": "had bought",
          "ok": true,
          "why": "Сожаление о прошлом — *had bought*."
         },
         {
          "t": "bought",
          "why": "*bought* — так говорят о сейчас. Билет надо было купить тогда — *had bought*."
         },
         {
          "t": "buy",
          "why": "После if only настоящее не ставят. Про прошлое — *had bought*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're playing again in June. I wish June ___ so far away!",
        "opts": [
         {
          "t": "wasn't",
          "ok": true,
          "why": "Про сейчас — прошедшее: *wasn't* (можно weren't)."
         },
         {
          "t": "isn't",
          "why": "После wish настоящее не ставят. Про сейчас — *wasn't*."
         },
         {
          "t": "hadn't been",
          "why": "*hadn't been* — про прошлое. А июнь далеко сейчас — *wasn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too. I wish I ___ the tickets already!",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "Билетов нет *сейчас* — I wish + прошедшее: *had*."
         },
         {
          "t": "have",
          "why": "После wish настоящее не ставят. Про сейчас — *had*."
         },
         {
          "t": "had had",
          "why": "*had had* — про прошлое. А билетов нет сейчас — *had*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's buy them online tonight!"
       }
      ],
      "why": "Про прошлое — had come, had bought; про сейчас — wasn't, had."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Факт → желание",
   "hint": "Факт наоборот: don't have → had; can't → could; is raining → wasn't raining; didn't revise → had revised.",
   "items": [
    {
     "src": "I don't have a laptop.",
     "task": "Начни так: I wish …",
     "answers": [
      "I wish I had a laptop."
     ],
     "why": "Нет сейчас → *I wish I had*.",
     "wrong": [
      {
       "a": [
        "I wish I have a laptop.",
        "I wish I don't have a laptop."
       ],
       "why": "После wish настоящее не ставят: I wish I *had*."
      },
      {
       "a": [
        "I wish I didn't have a laptop."
       ],
       "why": "Факт наоборот: ноутбука нет → «вот бы *был*»: I wish I *had*."
      },
      {
       "a": [
        "I wish I had had a laptop."
       ],
       "why": "*had had* — про прошлое. А ноутбука нет сейчас: I wish I *had*."
      }
     ],
     "other": "I wish I had a laptop.",
     "retry": {
      "src": "I can't swim.",
      "task": "Начни так: I wish …",
      "answers": [
       "I wish I could swim."
      ],
      "why": "Не умею сейчас → *I wish I could*.",
      "wrong": [
       {
        "a": [
         "I wish I can swim."
        ],
        "why": "После wish настоящее не ставят: can → *could*."
       },
       {
        "a": [
         "I wish I couldn't swim."
        ],
        "why": "Факт наоборот: не умею → «вот бы *умел*»: I wish I *could*."
       },
       {
        "a": [
         "I wish I swam."
        ],
        "why": "«Уметь» — *could*: I wish I could swim."
       }
      ],
      "other": "I wish I could swim."
     }
    },
    {
     "src": "It's raining.",
     "task": "Начни так: I wish …",
     "answers": [
      "I wish it wasn't raining.",
      "I wish it weren't raining.",
      "I wish it was not raining.",
      "I wish it were not raining."
     ],
     "why": "Дождь идёт сейчас → *I wish it wasn't raining* (можно weren't).",
     "wrong": [
      {
       "a": [
        "I wish it isn't raining.",
        "I wish it is not raining."
       ],
       "why": "После wish настоящее не ставят: *wasn't* raining."
      },
      {
       "a": [
        "I wish it was raining.",
        "I wish it were raining."
       ],
       "why": "Факт наоборот: дождь идёт → «вот бы *не* шёл»: wasn't raining."
      },
      {
       "a": [
        "I wish it didn't rain."
       ],
       "why": "Дождь идёт сейчас, в процессе — *wasn't raining*."
      }
     ],
     "other": "I wish it wasn't raining.",
     "retry": {
      "src": "My brother is playing loud music.",
      "task": "Начни так: I wish …",
      "answers": [
       "I wish my brother wasn't playing loud music.",
       "I wish my brother weren't playing loud music.",
       "I wish my brother was not playing loud music.",
       "I wish my brother were not playing loud music."
      ],
      "why": "Играет сейчас → *I wish my brother wasn't playing* (можно weren't).",
      "wrong": [
       {
        "a": [
         "I wish my brother isn't playing loud music."
        ],
        "why": "После wish настоящее не ставят: *wasn't* playing."
       },
       {
        "a": [
         "I wish my brother was playing loud music."
        ],
        "why": "Факт наоборот: играет → «вот бы *не* играл»: wasn't playing."
       },
       {
        "a": [
         "I wish my brother didn't play loud music."
        ],
        "why": "Он играет сейчас, в процессе — *wasn't playing*."
       }
      ],
      "other": "I wish my brother wasn't playing loud music."
     }
    },
    {
     "src": "I didn't revise for the test.",
     "task": "Начни так: I wish …",
     "answers": [
      "I wish I had revised for the test.",
      "I wish I'd revised for the test."
     ],
     "why": "Не повторил тогда → *I wish I had revised*.",
     "wrong": [
      {
       "a": [
        "I wish I revised for the test."
       ],
       "why": "*revised* — так говорят о сейчас. Тест уже был — *had revised*."
      },
      {
       "a": [
        "I wish I hadn't revised for the test."
       ],
       "why": "Факт наоборот: не повторил → «вот бы *повторил*»: had revised."
      },
      {
       "a": [
        "I wish I have revised for the test."
       ],
       "why": "Про прошлое — *had* + V3: had revised."
      }
     ],
     "other": "I wish I had revised for the test.",
     "retry": {
      "src": "We missed the beginning of the film.",
      "task": "Начни так: I wish we …",
      "answers": [
       "I wish we hadn't missed the beginning of the film.",
       "I wish we had not missed the beginning of the film."
      ],
      "why": "Пропустили тогда → *I wish we hadn't missed*.",
      "wrong": [
       {
        "a": [
         "I wish we didn't miss the beginning of the film."
        ],
        "why": "*didn't miss* — так говорят о сейчас. Это уже было — *hadn't missed*."
       },
       {
        "a": [
         "I wish we had missed the beginning of the film."
        ],
        "why": "Факт наоборот: пропустили → «вот бы *не* пропустили»: hadn't missed."
       },
       {
        "a": [
         "I wish we haven't missed the beginning of the film."
        ],
        "why": "Про прошлое — *hadn't* + V3: hadn't missed."
       }
      ],
      "other": "I wish we hadn't missed the beginning of the film."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сожаление о прошлом",
   "hint": "Про прошлое после wish / if only — *had / hadn't* + V3. Про сейчас — had без V3, were, could.",
   "items": [
    {
     "task": "Нажми на *had / hadn't* после I wish / If only, которые говорят о *прошлом*.",
     "text": "I'm so tired today. I wish I had more energy. I wish I hadn't stayed up so late. If only I had gone to bed at ten! I wish I were in bed now.",
     "ok": [
      13,
      21
     ],
     "notes": {
      "7": "*had more energy* — had = «было бы», про сейчас. Это не прошлое.",
      "30": "*were in bed now* — про сейчас (now)."
     },
     "why": "Про прошлое: *hadn't stayed*, *had gone* — had + V3. had more energy и were in bed now — про сейчас.",
     "retry": {
      "task": "Нажми на *had / hadn't* после I wish / If only, которые говорят о *прошлом*.",
      "text": "My test was a disaster. I wish I had listened in class. If only I hadn't left my notes at school! I wish I had a second chance. I wish I could do it again.",
      "ok": [
       8,
       15
      ],
      "notes": {
       "24": "*had a second chance* — had = «был бы», про сейчас. Это не прошлое.",
       "31": "*could do it again* — про сейчас."
      },
      "why": "Про прошлое: *had listened*, *hadn't left* — had + V3. had a second chance и could do — про сейчас."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Факт и желание",
   "hint": "Подбери к факту желание «наоборот». Смотри и на смысл, и на время.",
   "items": [
    {
     "pairs": [
      {
       "l": "I don't have a scooter.",
       "r": "I wish I had a scooter.",
       "why": "Нет сейчас → wish + had."
      },
      {
       "l": "I failed my driving test.",
       "r": "I wish I had passed my driving test.",
       "why": "Провалил тогда → wish + had passed."
      },
      {
       "l": "My cousins live in Canada.",
       "r": "I wish my cousins lived nearer.",
       "why": "Живут далеко сейчас → wish + lived."
      },
      {
       "l": "I told Ann the secret.",
       "r": "I wish I hadn't told Ann the secret.",
       "why": "Рассказал тогда → wish + hadn't told."
      },
      {
       "l": "It's snowing.",
       "r": "I wish it wasn't snowing.",
       "why": "Идёт сейчас → wish + wasn't snowing."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I can't speak Spanish.",
        "r": "I wish I could speak Spanish.",
        "why": "Не умею сейчас → wish + could."
       },
       {
        "l": "We didn't take any photos.",
        "r": "I wish we had taken some photos.",
        "why": "Не сделали тогда → wish + had taken."
       },
       {
        "l": "My sister is shouting.",
        "r": "I wish my sister wasn't shouting.",
        "why": "Кричит сейчас → wish + wasn't shouting."
       },
       {
        "l": "I ate all the chocolate.",
        "r": "I wish I hadn't eaten all the chocolate.",
        "why": "Съел тогда → wish + hadn't eaten."
       },
       {
        "l": "I'm not on holiday.",
        "r": "I wish I were on holiday.",
        "why": "Не в отпуске сейчас → wish + were."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После wish: про сейчас — прошедшее; про прошлое — had + V3; с you — were.",
   "items": [
    {
     "s": "I wish I have a bigger room.",
     "bad": 3,
     "fix": [
      "had"
     ],
     "why": "Про сейчас — прошедшее: I wish I *had*.",
     "wrong": [
      {
       "a": [
        "has",
        "had had"
       ],
       "why": "Комната маленькая сейчас — *had*."
      }
     ],
     "pick": {
      "1": "*wish* — верно.",
      "5": "*bigger* — верно."
     },
     "retry": {
      "s": "I wish my sister lives with us.",
      "bad": 4,
      "fix": [
       "lived"
      ],
      "why": "Про сейчас — прошедшее: I wish my sister *lived*.",
      "wrong": [
       {
        "a": [
         "live",
         "living"
        ],
        "why": "После wish — прошедшее: *lived*."
       }
      ],
      "pick": {
       "1": "*wish* — верно.",
       "6": "*with us* — верно."
      }
     }
    },
    {
     "s": "I wish I hadn't ate so much last night.",
     "bad": 4,
     "fix": [
      "eaten"
     ],
     "why": "После hadn't — третья форма: eat — ate — *eaten*.",
     "wrong": [
      {
       "a": [
        "eat",
        "eated"
       ],
       "why": "После hadn't — третья форма: *eaten*."
      }
     ],
     "pick": {
      "3": "*hadn't* — верно: про прошлое had + V3.",
      "7": "*last night* — верно."
     },
     "retry": {
      "s": "If only I had went to bed earlier!",
      "bad": 4,
      "fix": [
       "gone"
      ],
      "why": "После had — третья форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "После had — третья форма: *gone*."
       }
      ],
      "pick": {
       "3": "*had* — верно: про прошлое had + V3.",
       "7": "*earlier* — верно."
      }
     }
    },
    {
     "s": "I wish you was here with me.",
     "bad": 3,
     "fix": [
      "were"
     ],
     "why": "С *you* — только *were*: I wish you were here.",
     "wrong": [
      {
       "a": [
        "are",
        "is"
       ],
       "why": "После wish настоящее не ставят: *were*."
      }
     ],
     "pick": {
      "1": "*wish* — верно.",
      "4": "*here* — верно."
     },
     "retry": {
      "s": "I wish my friends was coming to the party.",
      "bad": 4,
      "fix": [
       "were"
      ],
      "why": "my friends = they — только *were*: were coming.",
      "wrong": [
       {
        "a": [
         "are",
         "is"
        ],
        "why": "После wish настоящее не ставят: *were* coming."
       }
      ],
      "pick": {
       "1": "*wish* — верно.",
       "5": "*coming* — верно: в процессе, were + -ing."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Про сейчас — прошедшее (had, were, wasn't raining). Про прошлое — had + V3. После wish настоящее не ставят.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I wish I knew how to cook.",
       "ok": true,
       "why": "Про сейчас — knew. Всё верно.",
       "brief": "knew — верно."
      },
      {
       "s": "I wish I don't have so much homework.",
       "ok": false,
       "why": "После wish настоящее не ставят: I wish I *didn't have*…",
       "brief": "Нужно didn't have."
      },
      {
       "s": "If only I had listened to my mum!",
       "ok": true,
       "why": "Про прошлое — had listened. Всё верно.",
       "brief": "had + V3 — верно."
      },
      {
       "s": "I wish I didn't go to that party last week.",
       "ok": false,
       "why": "Про прошлое (last week) — *hadn't gone*.",
       "brief": "Нужно hadn't gone."
      },
      {
       "s": "I wish it wasn't so cold today.",
       "ok": true,
       "why": "Про сейчас — wasn't. Всё верно.",
       "brief": "wasn't — верно."
      },
      {
       "s": "I wish they was here.",
       "ok": false,
       "why": "С they — только *were*.",
       "brief": "Нужно were."
      }
     ],
     "why": "Сейчас — прошедшее; прошлое — had + V3; с you / we / they — were.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I wish I could drive.",
        "ok": true,
        "why": "Про сейчас — could. Всё верно.",
        "brief": "could — верно."
       },
       {
        "s": "I wish I live in a big city.",
        "ok": false,
        "why": "После wish настоящее не ставят: I wish I *lived*…",
        "brief": "Нужно lived."
       },
       {
        "s": "I wish we hadn't argued yesterday.",
        "ok": true,
        "why": "Про прошлое — hadn't argued. Всё верно.",
        "brief": "hadn't + V3 — верно."
       },
       {
        "s": "If only I studied harder last year!",
        "ok": false,
        "why": "Про прошлое (last year) — *had studied*.",
        "brief": "Нужно had studied."
       },
       {
        "s": "I wish my brother wasn't playing that game now.",
        "ok": true,
        "why": "Сейчас, в процессе — wasn't playing. Всё верно.",
        "brief": "wasn't playing — верно."
       },
       {
        "s": "I wish you was my teacher.",
        "ok": false,
        "why": "С you — только *were*.",
        "brief": "Нужно were."
       }
      ],
      "why": "Сейчас — прошедшее; прошлое — had + V3; с you / we / they — were."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "had + V3 после wish — про прошлое. Прошедшее без had (knew, were, wasn't…) — про сейчас.",
   "items": [
    {
     "q": "Четыре желания — про сейчас. Одно — про прошлое. Найди его.",
     "cards": [
      {
       "t": "I wish I knew the answer.",
       "why": "Про сейчас: knew — не знаю сейчас."
      },
      {
       "t": "I wish I were on the beach.",
       "why": "Про сейчас: were — я не на пляже сейчас."
      },
      {
       "t": "I wish I had called her.",
       "ok": true,
       "why": "Лишнее: had called — had + V3, сожаление о прошлом."
      },
      {
       "t": "If only it wasn't raining!",
       "why": "Про сейчас: wasn't raining — дождь идёт сейчас."
      },
      {
       "t": "I wish I had a phone.",
       "why": "Про сейчас: had (без V3) — телефона нет сейчас."
      }
     ],
     "why": "Про сейчас — прошедшее (knew, were, wasn't raining, had); про прошлое — had + V3 (had called).",
     "retry": {
      "q": "Четыре желания — про прошлое. Одно — про сейчас. Найди его.",
      "cards": [
       {
        "t": "I wish I had studied harder.",
        "why": "Про прошлое: had studied — had + V3."
       },
       {
        "t": "If only we hadn't missed the train!",
        "why": "Про прошлое: hadn't missed — had + V3."
       },
       {
        "t": "I wish I lived in London.",
        "ok": true,
        "why": "Лишнее: lived — про сейчас, живу не в Лондоне сейчас."
       },
       {
        "t": "I wish you had told me.",
        "why": "Про прошлое: had told — had + V3."
       },
       {
        "t": "I wish I hadn't said that.",
        "why": "Про прошлое: hadn't said — had + V3."
       }
      ],
      "why": "Про прошлое — had + V3; про сейчас — прошедшее без had (lived)."
     }
    }
   ]
  }
 ]
};
