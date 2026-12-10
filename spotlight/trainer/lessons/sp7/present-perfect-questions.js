/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-perfect-questions",
 "grade": 7,
 "group": "10+",
 "module": "Module 6 · Having fun",
 "topic": "Present Perfect",
 "title": "Present Perfect: haven't, Have you…? Yes, I have.",
 "video": "10+/Present Perfect vs Past Simple+films.mp4",
 "memo": {
  "rule": "В отрицании и вопросе Present Perfect всё делают *have / has*: в отрицании после них *not*, в вопросе они встают *первыми*. Глагол остаётся в форме *V3*.",
  "table": {
   "head": [
    "",
    "I / you / we / they",
    "he / she / it"
   ],
   "rows": [
    [
     "{r:−}",
     "I {r:haven't} packed.\nЯ не собрал вещи.",
     "She {r:hasn't} packed.\nОна не собрала вещи."
    ],
    [
     "{p:?}",
     "{p:Have} you packed?\nТы собрал вещи?",
     "{p:Has} she packed?\nОна собрала вещи?"
    ],
    [
     "{g:Да}",
     "Yes, I {g:have}.",
     "Yes, she {g:has}."
    ],
    [
     "{r:Нет}",
     "No, I {r:haven't}.",
     "No, she {r:hasn't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос с вопросительным словом",
    "head": [
     "Слово",
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "{p:What}\n{p:Where}\n{p:Who}",
      "слово + have / has + кто + V3",
      "{p:Where} *have* you put my camera?\nКуда ты положил мой фотоаппарат?"
     ],
     [
      "{p:How many}",
      "слово + have / has + кто + V3",
      "{p:How many} photos *has* Tom taken?\nСколько фотографий сделал Том?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Have you finish?",
    "good": "Have you finished?",
    "why": "В вопросе глагол тоже в форме V3."
   },
   {
    "bad": "She hasn't went to the lake.",
    "good": "She hasn't gone to the lake.",
    "why": "После hasn't — V3: go — went — *gone*."
   },
   {
    "bad": "Have you seen my keys? — Yes, I did.",
    "good": "Have you seen my keys? — Yes, I have.",
    "why": "На вопрос с Have отвечаем *have*, а не did."
   }
  ],
  "remember": "Краткий ответ — тем же словом, что в вопросе: *Have* you…? — Yes, I *have*. / No, I *haven't*. *Has* he…? — Yes, he *has*. / No, he *hasn't*. V3 в кратком ответе не повторяем.",
  "note": "haven't = have not, hasn't = has not. В разговоре почти всегда говорят коротко.",
  "examples": [
   {
    "en": "I haven't seen the new film.",
    "ru": "Я не видел новый фильм."
   },
   {
    "en": "Tom hasn't tidied his room.",
    "ru": "Том не убрал свою комнату."
   },
   {
    "en": "Have you packed your bag? — Yes, I have.",
    "ru": "Ты собрал сумку? — Да."
   },
   {
    "en": "Has Kate phoned? — No, she hasn't.",
    "ru": "Кейт звонила? — Нет."
   },
   {
    "en": "Where have you put my camera?",
    "ru": "Куда ты положил мой фотоаппарат?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "I / you / we / they — have / haven't, he / she / it — has / hasn't. Глагол — в форме V3.",
   "items": [
    {
     "q": "Kate ___ her room. It's a mess!",
     "opts": [
      {
       "t": "hasn't tidied",
       "ok": true,
       "why": "Kate — она (she): *hasn't* + V3 tidied."
      },
      {
       "t": "haven't tidied",
       "why": "Kate — она (she), поэтому *hasn't*."
      },
      {
       "t": "hasn't tidy",
       "why": "После hasn't нужна V3: tidy → *tidied*."
      }
     ],
     "retry": {
      "q": "The boys ___ their tent yet.",
      "opts": [
       {
        "t": "haven't put up",
        "ok": true,
        "why": "The boys — они (they): *haven't* + V3 put up."
       },
       {
        "t": "hasn't put up",
        "why": "The boys — они (they), поэтому *haven't*."
       },
       {
        "t": "don't put up",
        "why": "Это Present Simple. Здесь Present Perfect: they *haven't* put up."
       }
      ]
     }
    },
    {
     "q": "___ you seen my sunglasses?",
     "opts": [
      {
       "t": "Have",
       "ok": true,
       "why": "С you — *Have*: Have you seen…?"
      },
      {
       "t": "Has",
       "why": "*Has* — только для he / she / it. С you — *Have*."
      },
      {
       "t": "Did",
       "why": "После Did нужна начальная форма (Did you see…?). С V3 seen — *Have*."
      }
     ],
     "retry": {
      "q": "___ Tom found his phone?",
      "opts": [
       {
        "t": "Has",
        "ok": true,
        "why": "Tom — он (he), поэтому *Has*: Has Tom found…?"
       },
       {
        "t": "Have",
        "why": "*Have* — для I / you / we / they. С Tom (he) — *Has*."
       },
       {
        "t": "Is",
        "why": "Present Perfect строится с have / has, а не с is: *Has* Tom found…?"
       }
      ]
     }
    },
    {
     "q": "Have your parents booked the tickets? — Yes, they ___.",
     "opts": [
      {
       "t": "have",
       "ok": true,
       "why": "Вопрос с Have — ответ тем же словом: Yes, they *have*."
      },
      {
       "t": "did",
       "why": "did — ответ на вопрос с Did. На вопрос с Have — Yes, they *have*."
      },
      {
       "t": "has",
       "why": "they — *have*, а не has."
      }
     ],
     "retry": {
      "q": "Has the film started? — No, it ___.",
      "opts": [
       {
        "t": "hasn't",
        "ok": true,
        "why": "Вопрос с Has — ответ тем же словом: No, it *hasn't*."
       },
       {
        "t": "doesn't",
        "why": "doesn't — ответ на вопрос с Does. На вопрос с Has — No, it *hasn't*."
       },
       {
        "t": "haven't",
        "why": "it — *hasn't*, а не haven't."
       }
      ]
     }
    },
    {
     "q": "We ___ the new roller coaster. Is it scary?",
     "opts": [
      {
       "t": "haven't tried",
       "ok": true,
       "why": "We — *haven't* + V3 tried."
      },
      {
       "t": "haven't try",
       "why": "После haven't нужна V3: try → *tried*."
      },
      {
       "t": "hasn't tried",
       "why": "*hasn't* — только для he / she / it. С we — *haven't*."
      }
     ],
     "retry": {
      "q": "I ___ my homework. Can you help me?",
      "opts": [
       {
        "t": "haven't done",
        "ok": true,
        "why": "I — *haven't* + V3 done."
       },
       {
        "t": "haven't did",
        "why": "*did* — V2. После haven't нужна V3: *done*."
       },
       {
        "t": "hasn't done",
        "why": "*hasn't* — только для he / she / it. С I — *haven't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини вопрос и краткий ответ",
   "hint": "Краткий ответ — тем же словом, что в вопросе: Have…? — Yes, I have / No, I haven't. Has…? — Yes, he has / No, he hasn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Have I missed the start of the film?",
       "r": "Yes, you have.",
       "why": "Вопрос про *I* — ответ про *you*: Yes, you have."
      },
      {
       "l": "Has Kate packed her bag?",
       "r": "No, she hasn't.",
       "why": "Kate — she, вопрос с Has: No, she hasn't."
      },
      {
       "l": "Have your parents booked the tickets?",
       "r": "Yes, they have.",
       "why": "Parents — they, вопрос с Have: Yes, they have."
      },
      {
       "l": "Has Tom tried rock climbing?",
       "r": "No, he hasn't.",
       "why": "Tom — he, вопрос с Has: No, he hasn't."
      },
      {
       "l": "Has the roller coaster stopped?",
       "r": "Yes, it has.",
       "why": "The roller coaster — it, вопрос с Has: Yes, it has."
      },
      {
       "l": "Have you and Ann finished?",
       "r": "No, we haven't.",
       "why": "You and Ann — мы (we): No, we haven't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Have I won?",
        "r": "Yes, you have.",
        "why": "Вопрос про *I* — ответ про *you*: Yes, you have."
       },
       {
        "l": "Has Mum made dinner?",
        "r": "No, she hasn't.",
        "why": "Mum — she, вопрос с Has: No, she hasn't."
       },
       {
        "l": "Have the boys arrived?",
        "r": "Yes, they have.",
        "why": "The boys — they, вопрос с Have: Yes, they have."
       },
       {
        "l": "Has Dad found his keys?",
        "r": "No, he hasn't.",
        "why": "Dad — he, вопрос с Has: No, he hasn't."
       },
       {
        "l": "Has the bus left?",
        "r": "Yes, it has.",
        "why": "The bus — it, вопрос с Has: Yes, it has."
       },
       {
        "l": "Have you and Jack had lunch?",
        "r": "No, we haven't.",
        "why": "You and Jack — мы (we): No, we haven't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок из лагеря",
   "hint": "Вопрос: Have / Has + кто + V3. Ответ — тем же словом: Yes, I have / No, I haven't.",
   "items": [
    {
     "names": [
      "Mum",
      "Ben"
     ],
     "scene": "Бен второй день в летнем лагере. Мама звонит узнать, как дела.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ben! ___ you made any friends?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "С you — *Have*: Have you made…?"
        },
        {
         "t": "Did",
         "why": "После Did — начальная форма (Did you make…?). С V3 made — *Have*."
        },
        {
         "t": "Has",
         "why": "*Has* — для he / she / it. С you — *Have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___! Two boys from my tent.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Вопрос с Have — ответ: Yes, I *have*."
        },
        {
         "t": "did",
         "why": "Вопрос был с Have, а не с Did. Ответ: Yes, I *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And have you tried canoeing?"
      },
      {
       "who": 1,
       "t": "No, I ___. We're going tomorrow.",
       "opts": [
        {
         "t": "haven't",
         "ok": true,
         "why": "Вопрос с have — ответ: No, I *haven't*."
        },
        {
         "t": "haven't tried",
         "why": "В кратком ответе V3 не повторяем: No, I *haven't*."
        },
        {
         "t": "don't",
         "why": "don't — ответ на вопрос с Do. На вопрос с have — No, I *haven't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And ___ your friend Jack phoned his parents?",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Jack — он (he): *has* Jack phoned…?"
        },
        {
         "t": "have",
         "why": "your friend Jack — один человек (he), поэтому *has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. He's lost his phone!",
       "opts": [
        {
         "t": "hasn't",
         "ok": true,
         "why": "Вопрос с has — ответ: No, he *hasn't*."
        },
        {
         "t": "haven't",
         "why": "he — *hasn't*, а не haven't."
        }
       ]
      }
     ],
     "why": "Вопрос: Have / Has + кто + V3. Краткий ответ — тем же словом: have / haven't, has / hasn't.",
     "retry": {
      "names": [
       "Lucy",
       "Mark"
      ],
      "scene": "Люси и Марк собираются в аквапарк.",
      "lines": [
       {
        "who": 0,
        "t": "Mark, ___ you packed your swimming things?",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "С you — *have*: have you packed…?"
         },
         {
          "t": "has",
          "why": "*has* — для he / she / it. С you — *have*."
         },
         {
          "t": "do",
          "why": "После do — начальная форма (do you pack). С V3 packed — *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. But I can't find my towel.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Вопрос с have — ответ: Yes, I *have*."
         },
         {
          "t": "have packed",
          "why": "В кратком ответе V3 не повторяем: Yes, I *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your sister taken it?",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "your sister — она (she): *Has* your sister taken…?"
         },
         {
          "t": "Have",
          "why": "your sister — одна (she), поэтому *Has*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's at school.",
        "opts": [
         {
          "t": "hasn't",
          "ok": true,
          "why": "Вопрос с Has — ответ: No, she *hasn't*."
         },
         {
          "t": "didn't",
          "why": "didn't — ответ на вопрос с Did. На вопрос с Has — No, she *hasn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, Mark! It's on your chair!"
       }
      ],
      "why": "Вопрос: Have / Has + кто + V3. Краткий ответ — тем же словом: have / haven't, has / hasn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание или вопрос",
   "hint": "Отрицание: haven't / hasn't + V3. Вопрос: Have / Has + кто + V3? Глагол не меняется — он и так V3.",
   "items": [
    {
     "src": "I've packed my bag.",
     "task": "Сделай *отрицание*.",
     "answers": [
      "I haven't packed my bag.",
      "I have not packed my bag."
     ],
     "why": "I + *haven't* + V3 packed.",
     "wrong": [
      {
       "a": [
        "I don't packed my bag.",
        "I didn't packed my bag.",
        "I didn't pack my bag."
       ],
       "why": "В Present Perfect отрицание с *haven't*: I haven't packed."
      },
      {
       "a": [
        "I hasn't packed my bag."
       ],
       "why": "С I — *haven't*, а не hasn't."
      }
     ],
     "other": "Поставь not после have: I haven't packed my bag.",
     "retry": {
      "src": "We've seen the new film.",
      "task": "Сделай *отрицание*.",
      "answers": [
       "We haven't seen the new film.",
       "We have not seen the new film."
      ],
      "why": "We + *haven't* + V3 seen.",
      "wrong": [
       {
        "a": [
         "We don't seen the new film.",
         "We didn't see the new film."
        ],
        "why": "В Present Perfect отрицание с *haven't*: We haven't seen."
       },
       {
        "a": [
         "We haven't saw the new film."
        ],
        "why": "*saw* — V2. После haven't нужна V3: seen."
       }
      ],
      "other": "Поставь not после have: We haven't seen the new film."
     }
    },
    {
     "src": "Dad has fixed my bike.",
     "task": "Сделай *отрицание*.",
     "answers": [
      "Dad hasn't fixed my bike.",
      "Dad has not fixed my bike."
     ],
     "why": "Dad (he) + *hasn't* + V3 fixed.",
     "wrong": [
      {
       "a": [
        "Dad haven't fixed my bike."
       ],
       "why": "Dad — он (he), поэтому *hasn't*."
      },
      {
       "a": [
        "Dad doesn't fixed my bike.",
        "Dad didn't fix my bike."
       ],
       "why": "В Present Perfect отрицание с *hasn't*: Dad hasn't fixed."
      }
     ],
     "other": "Поставь not после has: Dad hasn't fixed my bike.",
     "retry": {
      "src": "Ann has read this book.",
      "task": "Сделай *отрицание*.",
      "answers": [
       "Ann hasn't read this book.",
       "Ann has not read this book."
      ],
      "why": "Ann (she) + *hasn't* + V3 read.",
      "wrong": [
       {
        "a": [
         "Ann haven't read this book."
        ],
        "why": "Ann — она (she), поэтому *hasn't*."
       },
       {
        "a": [
         "Ann doesn't read this book.",
         "Ann didn't read this book."
        ],
        "why": "В Present Perfect отрицание с *hasn't*: Ann hasn't read."
       }
      ],
      "other": "Поставь not после has: Ann hasn't read this book."
     }
    },
    {
     "src": "You have finished your project.",
     "task": "Сделай *вопрос*.",
     "answers": [
      "Have you finished your project?"
     ],
     "why": "*Have* встаёт первым: Have you finished…?",
     "wrong": [
      {
       "a": [
        "Did you finish your project?",
        "Do you finished your project?"
       ],
       "why": "В Present Perfect вопрос с *Have*: Have you finished…?"
      },
      {
       "a": [
        "Have you finish your project?"
       ],
       "why": "Глагол остаётся в форме V3: finished."
      },
      {
       "a": [
        "You have finished your project?"
       ],
       "why": "В вопросе *Have* ставим первым: Have you finished…?"
      }
     ],
     "other": "Начни с Have you …",
     "retry": {
      "src": "They have bought the tickets.",
      "task": "Сделай *вопрос*.",
      "answers": [
       "Have they bought the tickets?"
      ],
      "why": "*Have* встаёт первым: Have they bought…?",
      "wrong": [
       {
        "a": [
         "Did they buy the tickets?",
         "Do they bought the tickets?"
        ],
        "why": "В Present Perfect вопрос с *Have*: Have they bought…?"
       },
       {
        "a": [
         "Have they buy the tickets?"
        ],
        "why": "Глагол остаётся в форме V3: bought."
       },
       {
        "a": [
         "They have bought the tickets?"
        ],
        "why": "В вопросе *Have* ставим первым."
       }
      ],
      "other": "Начни с Have they …"
     }
    },
    {
     "src": "Kate has tried kayaking.",
     "task": "Сделай *вопрос*.",
     "answers": [
      "Has Kate tried kayaking?"
     ],
     "why": "*Has* встаёт первым: Has Kate tried…?",
     "wrong": [
      {
       "a": [
        "Have Kate tried kayaking?"
       ],
       "why": "Kate — она (she), поэтому *Has*."
      },
      {
       "a": [
        "Did Kate try kayaking?",
        "Does Kate tried kayaking?"
       ],
       "why": "В Present Perfect вопрос с *Has*: Has Kate tried…?"
      },
      {
       "a": [
        "Has Kate try kayaking?"
       ],
       "why": "Глагол остаётся в форме V3: tried."
      }
     ],
     "other": "Начни с Has Kate …",
     "retry": {
      "src": "The bus has left.",
      "task": "Сделай *вопрос*.",
      "answers": [
       "Has the bus left?"
      ],
      "why": "*Has* встаёт первым: Has the bus left?",
      "wrong": [
       {
        "a": [
         "Have the bus left?"
        ],
        "why": "The bus — оно (it), поэтому *Has*."
       },
       {
        "a": [
         "Did the bus leave?",
         "Does the bus left?"
        ],
        "why": "В Present Perfect вопрос с *Has*: Has the bus left?"
       },
       {
        "a": [
         "Has the bus leave?"
        ],
        "why": "Глагол остаётся в форме V3: left."
       }
      ],
      "other": "Начни с Has the bus …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Краткий ответ — тем же словом, что в вопросе: Have…? — Yes, I have / No, I haven't. Has…? — Yes, he has / No, he hasn't.",
   "items": [
    {
     "q": "Вопрос: «Have you ever been to a water park?» Какой ответ НЕ подходит?",
     "cards": [
      {
       "t": "Yes, I have.",
       "why": "Подходит: вопрос с Have — ответ с have."
      },
      {
       "t": "No, I haven't.",
       "why": "Подходит: вопрос с Have — ответ с haven't."
      },
      {
       "t": "Yes, I did.",
       "ok": true,
       "why": "Лишнее: *did* — ответ на вопрос с Did. На вопрос с Have — Yes, I *have*."
      },
      {
       "t": "No, never.",
       "why": "Подходит: «Нет, никогда» — тоже нормальный короткий ответ."
      }
     ],
     "why": "На вопрос с Have отвечают have / haven't.",
     "retry": {
      "q": "Вопрос: «Has your brother finished school?» Какой ответ НЕ подходит?",
      "cards": [
       {
        "t": "Yes, he has.",
        "why": "Подходит: вопрос с Has — ответ с has."
       },
       {
        "t": "No, he hasn't.",
        "why": "Подходит: вопрос с Has — ответ с hasn't."
       },
       {
        "t": "No, he doesn't.",
        "ok": true,
        "why": "Лишнее: *doesn't* — ответ на вопрос с Does. На вопрос с Has — No, he *hasn't*."
       },
       {
        "t": "Not yet.",
        "why": "Подходит: «Ещё нет» — нормальный короткий ответ."
       }
      ],
      "why": "На вопрос с Has отвечают has / hasn't."
     }
    },
    {
     "q": "В каком вопросе ошибка?",
     "cards": [
      {
       "t": "Has she called you?",
       "why": "Верно: she — Has, V3 called."
      },
      {
       "t": "Have they arrived?",
       "why": "Верно: they — Have, V3 arrived."
      },
      {
       "t": "Has you finished?",
       "ok": true,
       "why": "Ошибка: с you — *Have*: Have you finished?"
      },
      {
       "t": "Have we won?",
       "why": "Верно: we — Have, V3 won."
      }
     ],
     "why": "I / you / we / they — Have, he / she / it — Has.",
     "retry": {
      "q": "В каком вопросе ошибка?",
      "cards": [
       {
        "t": "Have you seen Tom?",
        "why": "Верно: you — Have, V3 seen."
       },
       {
        "t": "Has it stopped raining?",
        "why": "Верно: it — Has, V3 stopped."
       },
       {
        "t": "Have your friends left?",
        "why": "Верно: friends — they — Have, V3 left."
       },
       {
        "t": "Have he written the email?",
        "ok": true,
        "why": "Ошибка: с he — *Has*: Has he written the email?"
       }
      ],
      "why": "I / you / we / they — Have, he / she / it — Has."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Поставь глагол в отрицание или вопрос Present Perfect. Можно писать коротко (hasn't) или полностью (has not).",
   "hint": "haven't / hasn't + V3. В вопросе Have / Has — в начале.",
   "items": [
    {
     "q": "Kate ___ (not / finish) her project.",
     "answers": [
      "hasn't finished",
      "has not finished"
     ],
     "why": "Kate (she) + *hasn't* + V3 finished.",
     "wrong": [
      {
       "a": [
        "haven't finished",
        "have not finished"
       ],
       "why": "Kate — она (she), поэтому *hasn't*."
      },
      {
       "a": [
        "hasn't finish",
        "doesn't finish",
        "didn't finish"
       ],
       "why": "Нужно hasn't + V3: *finished*."
      }
     ],
     "other": "hasn't + V3 глагола finish.",
     "retry": {
      "q": "My grandparents ___ (not / visit) us this summer.",
      "answers": [
       "haven't visited",
       "have not visited"
      ],
      "why": "My grandparents (they) + *haven't* + V3 visited.",
      "wrong": [
       {
        "a": [
         "hasn't visited",
         "has not visited"
        ],
        "why": "My grandparents — они (they), поэтому *haven't*."
       },
       {
        "a": [
         "haven't visit",
         "don't visit",
         "didn't visit"
        ],
        "why": "Нужно haven't + V3: *visited*."
       }
      ],
      "other": "haven't + V3 глагола visit."
     }
    },
    {
     "q": "I ___ (not / see) Jack today.",
     "answers": [
      "haven't seen",
      "have not seen"
     ],
     "why": "I + *haven't* + V3 seen.",
     "wrong": [
      {
       "a": [
        "haven't saw",
        "have not saw"
       ],
       "why": "*saw* — V2. После haven't нужна V3: *seen*."
      },
      {
       "a": [
        "hasn't seen",
        "has not seen"
       ],
       "why": "С I — *haven't*."
      },
      {
       "a": [
        "don't see",
        "didn't see"
       ],
       "why": "Нужен Present Perfect: I haven't seen."
      }
     ],
     "other": "haven't + V3 глагола see.",
     "retry": {
      "q": "We ___ (not / eat) anything since breakfast.",
      "answers": [
       "haven't eaten",
       "have not eaten"
      ],
      "why": "We + *haven't* + V3 eaten.",
      "wrong": [
       {
        "a": [
         "haven't ate",
         "have not ate"
        ],
        "why": "*ate* — V2. После haven't нужна V3: *eaten*."
       },
       {
        "a": [
         "hasn't eaten",
         "has not eaten"
        ],
        "why": "С we — *haven't*."
       },
       {
        "a": [
         "don't eat",
         "didn't eat"
        ],
        "why": "Нужен Present Perfect: we haven't eaten."
       }
      ],
      "other": "haven't + V3 глагола eat."
     }
    },
    {
     "q": "___ Tom found his phone? (have)",
     "answers": [
      "Has"
     ],
     "why": "Tom — он (he), поэтому *Has*.",
     "wrong": [
      {
       "a": [
        "Have"
       ],
       "why": "*Have* — для I / you / we / they. С Tom — *Has*."
      },
      {
       "a": [
        "Did",
        "Does",
        "Is"
       ],
       "why": "Перед V3 found в вопросе Present Perfect — *Has*."
      }
     ],
     "other": "Has или Have? Tom — он.",
     "retry": {
      "q": "___ the children gone to bed? (have)",
      "answers": [
       "Have"
      ],
      "why": "The children — они (they), поэтому *Have*.",
      "wrong": [
       {
        "a": [
         "Has"
        ],
        "why": "*Has* — для he / she / it. The children — они, нужно *Have*."
       },
       {
        "a": [
         "Did",
         "Do",
         "Are"
        ],
        "why": "Перед V3 gone в вопросе Present Perfect — *Have*."
       }
      ],
      "other": "Has или Have? The children — они."
     }
    },
    {
     "q": "Where have you ___ (put) my camera?",
     "answers": [
      "put"
     ],
     "why": "put — put — *put*: V3 такая же, как начальная форма.",
     "wrong": [
      {
       "a": [
        "putted",
        "puted"
       ],
       "why": "put — неправильный глагол, все три формы одинаковые: put."
      }
     ],
     "other": "V3 глагола put.",
     "retry": {
      "q": "How many photos has Kate ___ (take)?",
      "answers": [
       "taken"
      ],
      "why": "take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "took",
         "taked"
        ],
        "why": "После has — V3: take — took — *taken*."
       },
       {
        "a": [
         "take"
        ],
        "why": "После has — V3, а не начальная форма: taken."
       }
      ],
      "other": "V3 глагола take."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в сообщении",
   "hint": "Проверь каждое have / has (he / she / it — has) и каждый глагол после них (только V3). И краткие ответы — тем же словом.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "Hi Mum! We haven't went canoeing yet because it's raining. Has you sent my trainers? Ben hasn't call his parents, he's lost his phone. Have you seen my blog? It's great!",
     "ok": [
      4,
      10,
      17
     ],
     "notes": {
      "3": "*haven't* — верно: we haven't.",
      "4": "Ошибка: *went* — V2. После haven't нужна V3: haven't *gone*.",
      "10": "Ошибка: с you — *Have*: Have you sent…?",
      "16": "*hasn't* — верно: Ben (he) hasn't.",
      "17": "Ошибка: после hasn't нужна V3: hasn't *called*.",
      "24": "*Have* — верно: Have you…?",
      "26": "*seen* — верно: V3 от see."
     },
     "why": "Отрицание и вопрос: have / has (he / she / it — has) + V3.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Hi Sam! I haven't wrote to you because we're very busy at the camp. Have your sister arrived? Our team hasn't win a game, but we have make lots of friends.",
      "ok": [
       4,
       14,
       21,
       27
      ],
      "notes": {
       "3": "*haven't* — верно: I haven't.",
       "4": "Ошибка: *wrote* — V2. После haven't нужна V3: haven't *written*.",
       "14": "Ошибка: your sister — она (she), поэтому *Has*: Has your sister arrived?",
       "20": "*hasn't* — верно: our team (it) hasn't.",
       "21": "Ошибка: после hasn't нужна V3: hasn't *won*.",
       "26": "*have* — верно: we have.",
       "27": "Ошибка: после have нужна V3: have *made*."
      },
      "why": "Отрицание и вопрос: have / has (he / she / it — has) + V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Have / Has + кто + V3 + остальное? С вопросительным словом: слово + have / has + кто + V3.",
   "items": [
    {
     "ru": "Твой брат нашёл свой телефон?",
     "words": [
      "has",
      "your",
      "brother",
      "found",
      "his",
      "phone"
     ],
     "extra": [
      "did"
     ],
     "answer": "Has your brother found his phone?",
     "why": "*Has* + your brother + V3 found + his phone?",
     "extraWhy": {
      "did": "Лишнее слово *did*: в Present Perfect вопрос с Has, а V3 found с did не ставится."
     },
     "wrong": [
      {
       "a": "your brother has found his phone",
       "why": "Так получилось утверждение. В вопросе *Has* — первым."
      }
     ],
     "other": "Начни с Has your brother …",
     "retry": {
      "ru": "Твои друзья купили билеты?",
      "words": [
       "have",
       "your",
       "friends",
       "bought",
       "the",
       "tickets"
      ],
      "extra": [
       "did"
      ],
      "answer": "Have your friends bought the tickets?",
      "why": "*Have* + your friends + V3 bought + the tickets?",
      "extraWhy": {
       "did": "Лишнее слово *did*: в Present Perfect вопрос с Have, а V3 bought с did не ставится."
      },
      "wrong": [
       {
        "a": "your friends have bought the tickets",
        "why": "Так получилось утверждение. В вопросе *Have* — первым."
       }
      ],
      "other": "Начни с Have your friends …"
     }
    },
    {
     "ru": "Что ты сделал с моим велосипедом?",
     "words": [
      "what",
      "have",
      "you",
      "done",
      "with",
      "my",
      "bike"
     ],
     "extra": [
      "has"
     ],
     "answer": "What have you done with my bike?",
     "why": "What + *have* + you + V3 done + with my bike?",
     "extraWhy": {
      "has": "Лишнее слово *has*: с you — have."
     },
     "wrong": [
      {
       "a": "what you have done with my bike",
       "why": "В вопросе have ставим перед you: What *have you* done…?"
      }
     ],
     "other": "Начни с What have you …",
     "retry": {
      "ru": "Куда Кейт положила мои ключи?",
      "words": [
       "where",
       "has",
       "Kate",
       "put",
       "my",
       "keys"
      ],
      "extra": [
       "have"
      ],
      "answer": "Where has Kate put my keys?",
      "why": "Where + *has* + Kate + V3 put + my keys?",
      "extraWhy": {
       "have": "Лишнее слово *have*: Kate — она (she), нужно has."
      },
      "wrong": [
       {
        "a": "where Kate has put my keys",
        "why": "В вопросе has ставим перед Kate: Where *has Kate* put…?"
       }
      ],
      "other": "Начни с Where has Kate …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "he / she / it — hasn't / Has, остальные — haven't / Have. Глагол — V3. Краткий ответ — тем же словом, что в вопросе.",
   "items": [
    {
     "s": "She haven't seen the film.",
     "bad": 1,
     "fix": [
      "hasn't",
      "has not"
     ],
     "why": "She — *hasn't*: She hasn't seen the film.",
     "wrong": [
      {
       "a": [
        "doesn't",
        "didn't"
       ],
       "why": "*seen* — V3, нужен Present Perfect: She *hasn't* seen."
      }
     ],
     "pick": {
      "2": "*seen* — правильная V3. Ошибка в другом слове."
     },
     "retry": {
      "s": "My friends hasn't arrived.",
      "bad": 2,
      "fix": [
       "haven't",
       "have not"
      ],
      "why": "My friends — они (they): *haven't* arrived.",
      "wrong": [
       {
        "a": [
         "don't",
         "didn't"
        ],
        "why": "*arrived* — V3, нужен Present Perfect: My friends *haven't* arrived."
       }
      ],
      "pick": {
       "3": "*arrived* — правильная V3. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Have you buy the tickets?",
     "bad": 2,
     "fix": [
      "bought"
     ],
     "why": "В вопросе глагол — V3: buy — bought — *bought*.",
     "wrong": [
      {
       "a": [
        "buyed",
        "buying"
       ],
       "why": "buy — неправильный глагол: V3 *bought*."
      }
     ],
     "pick": {
      "0": "*Have* стоит верно: с you — Have. Ошибка в глаголе."
     },
     "retry": {
      "s": "Has Ann wrote her story?",
      "bad": 2,
      "fix": [
       "written"
      ],
      "why": "В вопросе глагол — V3: write — wrote — *written*.",
      "wrong": [
       {
        "a": [
         "write",
         "writed"
        ],
        "why": "write — неправильный глагол: V3 *written*."
       }
      ],
      "pick": {
       "0": "*Has* стоит верно: Ann — has. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Have you seen my phone? — No, I didn't.",
     "bad": 8,
     "fix": [
      "haven't",
      "have not"
     ],
     "why": "Вопрос с Have — ответ тем же словом: No, I *haven't*.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "don't — ответ на вопрос с Do. На вопрос с Have — *haven't*."
      }
     ],
     "pick": {
      "0": "*Have* в вопросе стоит верно. Ошибка в ответе."
     },
     "retry": {
      "s": "Has Tom tidied his room? — Yes, he does.",
      "bad": 8,
      "fix": [
       "has"
      ],
      "why": "Вопрос с Has — ответ тем же словом: Yes, he *has*.",
      "wrong": [
       {
        "a": [
         "did",
         "is"
        ],
        "why": "На вопрос с Has отвечаем *has*: Yes, he has."
       }
      ],
      "pick": {
       "0": "*Has* в вопросе стоит верно. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Проверь have / has, форму V3 и краткий ответ.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We haven't finished our project.",
       "ok": true,
       "why": "Всё верно: we — haven't, finish — *finished*.",
       "brief": "haven't + finished."
      },
      {
       "s": "Has your dad fixed the car? — Yes, he has.",
       "ok": true,
       "why": "Всё верно: вопрос с Has — ответ с has.",
       "brief": "Has…? — Yes, he has."
      },
      {
       "s": "Have you see my bag?",
       "ok": false,
       "why": "Глагол — в форме V3: Have you *seen* my bag?",
       "brief": "Нужно: seen."
      },
      {
       "s": "Tom haven't packed his rucksack.",
       "ok": false,
       "why": "Tom — он (he): Tom *hasn't* packed.",
       "brief": "Нужно: hasn't."
      },
      {
       "s": "Have they left? — No, they haven't left.",
       "ok": false,
       "why": "В кратком ответе V3 не повторяем: No, they *haven't*.",
       "brief": "Коротко: No, they haven't."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My sister hasn't tidied her room.",
        "ok": true,
        "why": "Всё верно: sister — hasn't, tidy — *tidied*.",
        "brief": "hasn't + tidied."
       },
       {
        "s": "Has you found your keys?",
        "ok": false,
        "why": "С you — *Have*: Have you found your keys?",
        "brief": "Нужно: Have you."
       },
       {
        "s": "Have the boys gone to the lake? — Yes, they have.",
        "ok": true,
        "why": "Всё верно: вопрос с Have — ответ с have.",
        "brief": "Have…? — Yes, they have."
       },
       {
        "s": "I haven't took any photos today.",
        "ok": false,
        "why": "*took* — V2. После haven't нужна V3: I haven't *taken*.",
        "brief": "Нужно: taken."
       },
       {
        "s": "Where have you been?",
        "ok": true,
        "why": "Всё верно: Where + have + you + V3 been.",
        "brief": "Where have you been?"
       }
      ]
     }
    }
   ]
  }
 ]
};
