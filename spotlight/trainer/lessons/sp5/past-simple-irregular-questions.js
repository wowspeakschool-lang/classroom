/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-past-simple-irregular-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "Past Simple",
 "title": "Past Simple: didn't go, Did you see?",
 "memo": {
  "rule": "С неправильными глаголами отрицание и вопрос в прошлом строятся *так же, как с правильными*: через {r:didn't} и {p:Did}. А сам глагол после них — в *начальной форме*: went → didn't {b:go}.",
  "table": {
   "head": [
    "",
    "Как строим",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "2-я форма глагола\n(go → {o:went})",
     "We {o:went} to the cinema.\nМы ходили в кино."
    ],
    [
     "{r:−}",
     "{r:didn't} + начальная форма",
     "We {r:didn't} {b:go} to the cinema.\nМы не ходили в кино."
    ],
    [
     "{p:?}",
     "{p:Did} + кто + начальная форма",
     "{p:Did} you {b:go} to the cinema?\nВы ходили в кино?"
    ]
   ]
  },
  "tables": [
   {
    "title": "2-я форма — только в утверждении",
    "head": [
     "",
     "{g:+} утверждение",
     "после {r:didn't} / {p:Did}"
    ],
    "rows": [
     [
      "идти",
      "I {o:went}",
      "didn't {b:go}"
     ],
     [
      "видеть",
      "I {o:saw}",
      "didn't {b:see}"
     ],
     [
      "покупать",
      "I {o:bought}",
      "didn't {b:buy}"
     ],
     [
      "есть",
      "I {o:ate}",
      "didn't {b:eat}"
     ],
     [
      "встречать",
      "I {o:met}",
      "didn't {b:meet}"
     ],
     [
      "иметь",
      "I {o:had}",
      "didn't {b:have}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't saw the film.",
    "good": "I didn't see the film.",
    "why": "После didn't — начальная форма: *see*."
   },
   {
    "bad": "Did you went to the museum?",
    "good": "Did you go to the museum?",
    "why": "*Did* уже показывает прошлое — глагол не меняем."
   },
   {
    "bad": "You went to the park?",
    "good": "Did you go to the park?",
    "why": "Вопрос начинается с *Did*."
   }
  ],
  "note": "did not = didn't. Did одно для всех: I, you, he, she, it, we, they. Краткие ответы: Yes, I did. / No, I didn't.",
  "examples": [
   {
    "en": "I didn't see the new film.",
    "ru": "Я не видел новый фильм."
   },
   {
    "en": "Did you go to the theme park on Saturday?",
    "ru": "Ты ходил в парк развлечений в субботу?"
   },
   {
    "en": "Kate didn't buy a ticket.",
    "ru": "Кейт не купила билет."
   },
   {
    "en": "Did they eat popcorn at the cinema?",
    "ru": "Они ели попкорн в кино?"
   }
  ],
  "remember": "Прошлое показывает только одно слово: {o:went} *или* {r:didn't} / {p:Did}. Дважды прошлое не ставим: не «didn't went», а didn't {b:go}."
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая форма после didn't и Did?",
   "say": "Выбери, какая форма глагола нужна в пропуске.",
   "hint": "После *didn't* и в вопросе с *Did* глагол стоит в начальной форме — без -s, без -ed, не 2-я форма.",
   "items": [
    {
     "q": "We didn't ___ to the museum on Sunday.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "После *didn't* — начальная форма: *didn't go*."
      },
      {
       "t": "went",
       "why": "*went* — это уже прошлое. Но прошлое показывает *didn't*, поэтому глагол в начальной форме: *didn't go*."
      },
      {
       "t": "goes",
       "why": "*goes* — форма настоящего времени для he/she/it. После didn't — начальная форма: *go*."
      }
     ],
     "retry": {
      "q": "Tom didn't ___ his friends at the park.",
      "opts": [
       {
        "t": "meet",
        "ok": true,
        "why": "После *didn't* — начальная форма: *didn't meet*."
       },
       {
        "t": "met",
        "why": "*met* — это уже прошлое. Но прошлое показывает *didn't*, поэтому глагол в начальной форме: *didn't meet*."
       },
       {
        "t": "meets",
        "why": "*meets* — форма настоящего времени. После didn't — начальная форма: *meet*."
       }
      ]
     }
    },
    {
     "q": "Did you ___ the new cartoon?",
     "opts": [
      {
       "t": "see",
       "ok": true,
       "why": "В вопросе с *Did* — начальная форма: *Did you see…?*"
      },
      {
       "t": "saw",
       "why": "*saw* — прошлое, но прошлое в вопросе уже показывает *Did*. Нужна начальная форма: *see*."
      },
      {
       "t": "seen",
       "why": "*seen* — третья форма, она здесь не нужна. После Did — начальная форма: *see*."
      }
     ],
     "retry": {
      "q": "Did Ann ___ a new book at the bookshop?",
      "opts": [
       {
        "t": "buy",
        "ok": true,
        "why": "В вопросе с *Did* — начальная форма: *Did Ann buy…?*"
       },
       {
        "t": "bought",
        "why": "*bought* — прошлое, но прошлое в вопросе уже показывает *Did*. Нужна начальная форма: *buy*."
       },
       {
        "t": "buys",
        "why": "*buys* — форма настоящего времени. После Did — начальная форма: *buy*."
       }
      ]
     }
    },
    {
     "q": "___ your sister take photos at the theme park?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом начинается с *Did*: *Did your sister take…?*"
      },
      {
       "t": "Does",
       "why": "*Does* — вопрос о настоящем (обычно, всегда). А здесь прошлое — *Did*."
      },
      {
       "t": "Was",
       "why": "*Was* не ставят с обычным глаголом take. Вопрос о прошлом с take — *Did*."
      }
     ],
     "retry": {
      "q": "___ they eat pizza after the film?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "Вопрос о прошлом начинается с *Did*: *Did they eat…?*"
       },
       {
        "t": "Do",
        "why": "*Do* — вопрос о настоящем (обычно, всегда). А здесь прошлое — *Did*."
       },
       {
        "t": "Were",
        "why": "*Were* не ставят с обычным глаголом eat. Вопрос о прошлом с eat — *Did*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Где какая форма?",
   "say": "Разложи формы глагола: какая подходит в утверждение, а какая — после didn't / Did.",
   "hint": "2-я форма (went, saw…) — только в утверждении. После *didn't* и *Did* — начальная форма (go, see…).",
   "items": [
    {
     "cols": [
      "{g:+} Yesterday I …",
      "{r:−} I didn't … / {p:?} Did you …?"
     ],
     "why": "2-я форма — в утверждении; после didn't и Did — начальная форма.",
     "cards": [
      {
       "t": "went",
       "c": 0,
       "why": "*went* — 2-я форма go: Yesterday I went…"
      },
      {
       "t": "go",
       "c": 1,
       "why": "*go* — начальная форма: I didn't go / Did you go?"
      },
      {
       "t": "saw",
       "c": 0,
       "why": "*saw* — 2-я форма see: Yesterday I saw…"
      },
      {
       "t": "see",
       "c": 1,
       "why": "*see* — начальная форма: I didn't see / Did you see?"
      },
      {
       "t": "bought",
       "c": 0,
       "why": "*bought* — 2-я форма buy: Yesterday I bought…"
      },
      {
       "t": "buy",
       "c": 1,
       "why": "*buy* — начальная форма: I didn't buy / Did you buy?"
      },
      {
       "t": "ate",
       "c": 0,
       "why": "*ate* — 2-я форма eat: Yesterday I ate…"
      },
      {
       "t": "eat",
       "c": 1,
       "why": "*eat* — начальная форма: I didn't eat / Did you eat?"
      }
     ],
     "retry": {
      "cols": [
       "{g:+} Yesterday I …",
       "{r:−} I didn't … / {p:?} Did you …?"
      ],
      "why": "2-я форма — в утверждении; после didn't и Did — начальная форма.",
      "cards": [
       {
        "t": "met",
        "c": 0,
        "why": "*met* — 2-я форма meet: Yesterday I met…"
       },
       {
        "t": "meet",
        "c": 1,
        "why": "*meet* — начальная форма: I didn't meet / Did you meet?"
       },
       {
        "t": "took",
        "c": 0,
        "why": "*took* — 2-я форма take: Yesterday I took…"
       },
       {
        "t": "take",
        "c": 1,
        "why": "*take* — начальная форма: I didn't take / Did you take?"
       },
       {
        "t": "had",
        "c": 0,
        "why": "*had* — 2-я форма have: Yesterday I had…"
       },
       {
        "t": "have",
        "c": 1,
        "why": "*have* — начальная форма: I didn't have / Did you have?"
       },
       {
        "t": "made",
        "c": 0,
        "why": "*made* — 2-я форма make: Yesterday I made…"
       },
       {
        "t": "make",
        "c": 1,
        "why": "*make* — начальная форма: I didn't make / Did you make?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Скажи, чего не было",
   "say": "Впиши отрицание: didn't + глагол из скобок.",
   "hint": "Не было в прошлом → *didn't* + глагол в начальной форме. 2-ю форму здесь не используем.",
   "items": [
    {
     "q": "I ___ (go) to the cinema last weekend.",
     "answers": [
      "didn't go",
      "did not go"
     ],
     "why": "Отрицание в прошлом: *didn't + go* (начальная форма).",
     "wrong": [
      {
       "a": [
        "didn't went",
        "did not went"
       ],
       "why": "После didn't глагол не ставим в прошлое: не «didn't went», а *didn't go*."
      },
      {
       "a": [
        "don't go",
        "do not go",
        "doesn't go",
        "does not go"
       ],
       "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't go*."
      },
      {
       "a": [
        "not went",
        "not go"
       ],
       "why": "Одного not мало — нужен помощник *did*: *didn't go*."
      }
     ],
     "other": "Напиши два слова: *didn't* и глагол в начальной форме (go).",
     "retry": {
      "q": "Sam ___ (go) to the bookshop yesterday.",
      "answers": [
       "didn't go",
       "did not go"
      ],
      "why": "Отрицание в прошлом: *didn't + go* (начальная форма).",
      "wrong": [
       {
        "a": [
         "didn't went",
         "did not went"
        ],
        "why": "После didn't глагол не ставим в прошлое: не «didn't went», а *didn't go*."
       },
       {
        "a": [
         "don't go",
         "do not go",
         "doesn't go",
         "does not go"
        ],
        "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't go*."
       },
       {
        "a": [
         "not went",
         "not go"
        ],
        "why": "Одного not мало — нужен помощник *did*: *didn't go*."
       }
      ],
      "other": "Напиши два слова: *didn't* и глагол в начальной форме (go)."
     }
    },
    {
     "q": "My brother ___ (see) the film. He was ill.",
     "answers": [
      "didn't see",
      "did not see"
     ],
     "why": "Отрицание в прошлом: *didn't + see* (начальная форма).",
     "wrong": [
      {
       "a": [
        "didn't saw",
        "did not saw"
       ],
       "why": "После didn't глагол не ставим в прошлое: не «didn't saw», а *didn't see*."
      },
      {
       "a": [
        "don't see",
        "do not see",
        "doesn't see",
        "does not see"
       ],
       "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't see*."
      },
      {
       "a": [
        "not saw",
        "not see"
       ],
       "why": "Одного not мало — нужен помощник *did*: *didn't see*."
      }
     ],
     "other": "Напиши два слова: *didn't* и глагол в начальной форме (see).",
     "retry": {
      "q": "We ___ (see) the dinosaurs at the museum. It was closed.",
      "answers": [
       "didn't see",
       "did not see"
      ],
      "why": "Отрицание в прошлом: *didn't + see* (начальная форма).",
      "wrong": [
       {
        "a": [
         "didn't saw",
         "did not saw"
        ],
        "why": "После didn't глагол не ставим в прошлое: не «didn't saw», а *didn't see*."
       },
       {
        "a": [
         "don't see",
         "do not see",
         "doesn't see",
         "does not see"
        ],
        "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't see*."
       },
       {
        "a": [
         "not saw",
         "not see"
        ],
        "why": "Одного not мало — нужен помощник *did*: *didn't see*."
       }
      ],
      "other": "Напиши два слова: *didn't* и глагол в начальной форме (see)."
     }
    },
    {
     "q": "Ann ___ (buy) popcorn at the cinema.",
     "answers": [
      "didn't buy",
      "did not buy"
     ],
     "why": "Отрицание в прошлом: *didn't + buy* (начальная форма).",
     "wrong": [
      {
       "a": [
        "didn't bought",
        "did not bought"
       ],
       "why": "После didn't глагол не ставим в прошлое: не «didn't bought», а *didn't buy*."
      },
      {
       "a": [
        "don't buy",
        "do not buy",
        "doesn't buy",
        "does not buy"
       ],
       "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't buy*."
      },
      {
       "a": [
        "not bought",
        "not buy"
       ],
       "why": "Одного not мало — нужен помощник *did*: *didn't buy*."
      }
     ],
     "other": "Напиши два слова: *didn't* и глагол в начальной форме (buy).",
     "retry": {
      "q": "Dad ___ (buy) a newspaper at the newsagent's.",
      "answers": [
       "didn't buy",
       "did not buy"
      ],
      "why": "Отрицание в прошлом: *didn't + buy* (начальная форма).",
      "wrong": [
       {
        "a": [
         "didn't bought",
         "did not bought"
        ],
        "why": "После didn't глагол не ставим в прошлое: не «didn't bought», а *didn't buy*."
       },
       {
        "a": [
         "don't buy",
         "do not buy",
         "doesn't buy",
         "does not buy"
        ],
        "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't buy*."
       },
       {
        "a": [
         "not bought",
         "not buy"
        ],
        "why": "Одного not мало — нужен помощник *did*: *didn't buy*."
       }
      ],
      "other": "Напиши два слова: *didn't* и глагол в начальной форме (buy)."
     }
    },
    {
     "q": "They ___ (eat) their sandwiches in the park.",
     "answers": [
      "didn't eat",
      "did not eat"
     ],
     "why": "Отрицание в прошлом: *didn't + eat* (начальная форма).",
     "wrong": [
      {
       "a": [
        "didn't ate",
        "did not ate"
       ],
       "why": "После didn't глагол не ставим в прошлое: не «didn't ate», а *didn't eat*."
      },
      {
       "a": [
        "don't eat",
        "do not eat",
        "doesn't eat",
        "does not eat"
       ],
       "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't eat*."
      },
      {
       "a": [
        "not ate",
        "not eat"
       ],
       "why": "Одного not мало — нужен помощник *did*: *didn't eat*."
      }
     ],
     "other": "Напиши два слова: *didn't* и глагол в начальной форме (eat).",
     "retry": {
      "q": "The children ___ (have) lunch at school yesterday.",
      "answers": [
       "didn't have",
       "did not have"
      ],
      "why": "Отрицание в прошлом: *didn't + have* (начальная форма).",
      "wrong": [
       {
        "a": [
         "didn't had",
         "did not had"
        ],
        "why": "После didn't глагол не ставим в прошлое: не «didn't had», а *didn't have*."
       },
       {
        "a": [
         "don't have",
         "do not have",
         "doesn't have",
         "does not have"
        ],
        "why": "*don't / doesn't* — это настоящее время. Здесь прошлое, нужно *didn't have*."
       },
       {
        "a": [
         "not had",
         "not have"
        ],
        "why": "Одного not мало — нужен помощник *did*: *didn't have*."
       }
      ],
      "other": "Напиши два слова: *didn't* и глагол в начальной форме (have)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные?",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "Вопрос о прошлом — с *Did*, отрицание — с *didn't*. После них глагол в начальной форме.",
   "items": [
    {
     "names": [
      "Max",
      "Kate"
     ],
     "scene": "В понедельник Макс спрашивает Кейт про выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Kate! ___ you go to the cinema on Saturday?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о прошлом (on Saturday) — *Did you go…?*"
        },
        {
         "t": "Do",
         "why": "*Do* — вопрос о настоящем. Суббота уже прошла — *Did*."
        },
        {
         "t": "Were",
         "why": "С обычным глаголом go вопрос строят с *Did*, а не were."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I did. We saw a funny cartoon about a dragon."
      },
      {
       "who": 0,
       "t": "Cool! Did you ___ popcorn?",
       "opts": [
        {
         "t": "buy",
         "ok": true,
         "why": "После *Did* — начальная форма: *Did you buy…?*"
        },
        {
         "t": "bought",
         "why": "Прошлое уже показывает *Did*, поэтому глагол в начальной форме: *buy*."
        },
        {
         "t": "buys",
         "why": "*buys* — настоящее время. После Did — *buy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we ___ popcorn. We had ice cream.",
       "opts": [
        {
         "t": "didn't buy",
         "ok": true,
         "why": "Отрицание в прошлом: *didn't + buy*."
        },
        {
         "t": "didn't bought",
         "why": "После didn't глагол не ставим в прошлое: *didn't buy*."
        },
        {
         "t": "don't buy",
         "why": "*don't* — настоящее время. Это было в субботу — *didn't buy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you? Did you have a good weekend?"
      },
      {
       "who": 0,
       "t": "Not really. I had a cold, so I ___ out at all.",
       "opts": [
        {
         "t": "didn't go",
         "ok": true,
         "why": "Отрицание в прошлом: *didn't + go*."
        },
        {
         "t": "didn't went",
         "why": "После didn't — начальная форма: *didn't go*, а не went."
        },
        {
         "t": "not went",
         "why": "Одного not мало — нужен *did*: *didn't go*."
        }
       ]
      }
     ],
     "why": "Вопрос о прошлом — *Did + кто + глагол*, отрицание — *didn't + глагол*. Глагол в начальной форме.",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Люси спрашивает Бена, как он съездил в город.",
      "lines": [
       {
        "who": 0,
        "t": "Ben, ___ you go to the toy shop yesterday?",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Вопрос о прошлом (yesterday) — *did you go…?*"
         },
         {
          "t": "do",
          "why": "*do* — вопрос о настоящем. Вчера — это прошлое: *did*."
         },
         {
          "t": "were",
          "why": "С обычным глаголом go вопрос строят с *did*, а не were."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I did. I went with my mum."
       },
       {
        "who": 0,
        "t": "Did you ___ a new game?",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "После *Did* — начальная форма: *Did you get…?*"
         },
         {
          "t": "got",
          "why": "Прошлое уже показывает *Did*, поэтому глагол в начальной форме: *get*."
         },
         {
          "t": "gets",
          "why": "*gets* — настоящее время. После Did — *get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___ a game. I got a puzzle.",
        "opts": [
         {
          "t": "didn't get",
          "ok": true,
          "why": "Отрицание в прошлом: *didn't + get*."
         },
         {
          "t": "didn't got",
          "why": "После didn't глагол не ставим в прошлое: *didn't get*."
         },
         {
          "t": "don't get",
          "why": "*don't* — настоящее время. Это было вчера — *didn't get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What about you?"
       },
       {
        "who": 0,
        "t": "I stayed at home. I ___ anywhere.",
        "opts": [
         {
          "t": "didn't go",
          "ok": true,
          "why": "Отрицание в прошлом: *didn't + go*."
         },
         {
          "t": "didn't went",
          "why": "После didn't — начальная форма: *didn't go*, а не went."
         },
         {
          "t": "not went",
          "why": "Одного not мало — нужен *did*: *didn't go*."
         }
        ]
       }
      ],
      "why": "Вопрос о прошлом — *Did + кто + глагол*, отрицание — *didn't + глагол*. Глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение целиком так, как просят.",
   "hint": "Отрицание: *didn't* + начальная форма. Вопрос: *Did* + кто + начальная форма + ?",
   "items": [
    {
     "src": "Tom saw the new film.",
     "task": "Сделай отрицание.",
     "answers": [
      "Tom didn't see the new film.",
      "Tom did not see the new film."
     ],
     "why": "saw → *didn't see*: прошлое показывает didn't, глагол в начальной форме.",
     "wrong": [
      {
       "a": [
        "Tom didn't saw the new film.",
        "Tom did not saw the new film."
       ],
       "why": "После didn't — начальная форма: *see*, а не saw."
      },
      {
       "a": [
        "Tom doesn't see the new film.",
        "Tom does not see the new film."
       ],
       "why": "*doesn't* — настоящее время. Здесь прошлое: *didn't see*."
      }
     ],
     "other": "Нужно: Tom + *didn't* + see + the new film.",
     "retry": {
      "src": "Jane went to the theme park.",
      "task": "Сделай отрицание.",
      "answers": [
       "Jane didn't go to the theme park.",
       "Jane did not go to the theme park."
      ],
      "why": "went → *didn't go*: прошлое показывает didn't, глагол в начальной форме.",
      "wrong": [
       {
        "a": [
         "Jane didn't went to the theme park.",
         "Jane did not went to the theme park."
        ],
        "why": "После didn't — начальная форма: *go*, а не went."
       },
       {
        "a": [
         "Jane doesn't go to the theme park.",
         "Jane does not go to the theme park."
        ],
        "why": "*doesn't* — настоящее время. Здесь прошлое: *didn't go*."
       }
      ],
      "other": "Нужно: Jane + *didn't* + go + to the theme park."
     }
    },
    {
     "src": "They bought tickets for the show.",
     "task": "Сделай вопрос.",
     "answers": [
      "Did they buy tickets for the show?"
     ],
     "why": "Вопрос: *Did* + they + *buy* (начальная форма).",
     "wrong": [
      {
       "a": [
        "Did they bought tickets for the show?"
       ],
       "why": "После Did — начальная форма: *buy*, а не bought."
      },
      {
       "a": [
        "They bought tickets for the show?",
        "They did buy tickets for the show?"
       ],
       "why": "Вопрос начинается с *Did*: *Did they buy…?*"
      },
      {
       "a": [
        "Do they buy tickets for the show?"
       ],
       "why": "*Do* — вопрос о настоящем. Здесь прошлое: *Did*."
      }
     ],
     "other": "Начни с Did: *Did they buy tickets for the show?*",
     "retry": {
      "src": "You met Ann at the bookshop.",
      "task": "Сделай вопрос.",
      "answers": [
       "Did you meet Ann at the bookshop?"
      ],
      "why": "Вопрос: *Did* + you + *meet* (начальная форма).",
      "wrong": [
       {
        "a": [
         "Did you met Ann at the bookshop?"
        ],
        "why": "После Did — начальная форма: *meet*, а не met."
       },
       {
        "a": [
         "You met Ann at the bookshop?",
         "You did meet Ann at the bookshop?"
        ],
        "why": "Вопрос начинается с *Did*: *Did you meet…?*"
       },
       {
        "a": [
         "Do you meet Ann at the bookshop?"
        ],
        "why": "*Do* — вопрос о настоящем. Здесь прошлое: *Did*."
       }
      ],
      "other": "Начни с Did: *Did you meet Ann at the bookshop?*"
     }
    },
    {
     "src": "Your sister made a cake.",
     "task": "Сделай вопрос.",
     "answers": [
      "Did your sister make a cake?"
     ],
     "why": "Вопрос: *Did* + your sister + *make* (начальная форма).",
     "wrong": [
      {
       "a": [
        "Did your sister made a cake?"
       ],
       "why": "После Did — начальная форма: *make*, а не made."
      },
      {
       "a": [
        "Does your sister make a cake?"
       ],
       "why": "*Does* — вопрос о настоящем. Здесь прошлое: *Did*."
      },
      {
       "a": [
        "Your sister made a cake?"
       ],
       "why": "Вопрос начинается с *Did*: *Did your sister make…?*"
      }
     ],
     "other": "Начни с Did: *Did your sister make a cake?*",
     "retry": {
      "src": "Your friends had pizza after the film.",
      "task": "Сделай вопрос.",
      "answers": [
       "Did your friends have pizza after the film?"
      ],
      "why": "Вопрос: *Did* + your friends + *have* (начальная форма).",
      "wrong": [
       {
        "a": [
         "Did your friends had pizza after the film?"
        ],
        "why": "После Did — начальная форма: *have*, а не had."
       },
       {
        "a": [
         "Do your friends have pizza after the film?"
        ],
        "why": "*Do* — вопрос о настоящем. Здесь прошлое: *Did*."
       },
       {
        "a": [
         "Your friends had pizza after the film?"
        ],
        "why": "Вопрос начинается с *Did*: *Did your friends have…?*"
       }
      ],
      "other": "Начни с Did: *Did your friends have pizza after the film?*"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Проверь: есть ли did / didn't и стоит ли после них начальная форма глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We didn't see the dinosaurs at the museum.",
       "ok": true,
       "why": "Всё верно: *didn't + see*.",
       "brief": "didn't see — верно."
      },
      {
       "s": "Did you went to the cinema yesterday?",
       "ok": false,
       "why": "После Did — начальная форма: *Did you go to the cinema yesterday?*",
       "brief": "нужно go, а не went."
      },
      {
       "s": "My dad didn't buy a newspaper.",
       "ok": true,
       "why": "Всё верно: *didn't + buy*.",
       "brief": "didn't buy — верно."
      },
      {
       "s": "Kate didn't ate her sandwich.",
       "ok": false,
       "why": "После didn't — начальная форма: *Kate didn't eat her sandwich.*",
       "brief": "нужно eat, а не ate."
      },
      {
       "s": "Did they take photos at the theme park?",
       "ok": true,
       "why": "Всё верно: *Did + they + take*.",
       "brief": "Did … take — верно."
      },
      {
       "s": "Sam doesn't went to school on Monday.",
       "ok": false,
       "why": "Речь о прошлом, и после отрицания — начальная форма: *Sam didn't go to school on Monday.*",
       "brief": "нужно didn't go."
      }
     ],
     "why": "В отрицании и вопросе о прошлом — *didn't / Did* + начальная форма глагола.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I didn't meet my friends at the park.",
        "ok": true,
        "why": "Всё верно: *didn't + meet*.",
        "brief": "didn't meet — верно."
       },
       {
        "s": "Did Ann saw the new film?",
        "ok": false,
        "why": "После Did — начальная форма: *Did Ann see the new film?*",
        "brief": "нужно see, а не saw."
       },
       {
        "s": "We didn't have lunch at the café.",
        "ok": true,
        "why": "Всё верно: *didn't + have*.",
        "brief": "didn't have — верно."
       },
       {
        "s": "Tom didn't took his camera.",
        "ok": false,
        "why": "После didn't — начальная форма: *Tom didn't take his camera.*",
        "brief": "нужно take, а не took."
       },
       {
        "s": "Did your mum make a pie?",
        "ok": true,
        "why": "Всё верно: *Did + your mum + make*.",
        "brief": "Did … make — верно."
       },
       {
        "s": "They don't went to the toy shop yesterday.",
        "ok": false,
        "why": "Вчера — прошлое, и после отрицания — начальная форма: *They didn't go to the toy shop yesterday.*",
        "brief": "нужно didn't go."
       }
      ],
      "why": "В отрицании и вопросе о прошлом — *didn't / Did* + начальная форма глагола."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Ищи глагол после *didn't* или *Did*: он должен быть в начальной форме.",
   "items": [
    {
     "s": "I didn't saw Kate at the cinema.",
     "bad": 2,
     "fix": [
      "see"
     ],
     "opts": [
      "see",
      "seen",
      "sees"
     ],
     "why": "После didn't — начальная форма: *didn't see*.",
     "wrong": [
      {
       "a": [
        "seen"
       ],
       "why": "*seen* — третья форма, после didn't она не нужна: *see*."
      },
      {
       "a": [
        "sees"
       ],
       "why": "*sees* — настоящее время. После didn't — *see*."
      }
     ],
     "pick": {
      "1": "*didn't* стоит верно — это отрицание в прошлом. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We didn't went to the museum on Sunday.",
      "bad": 2,
      "fix": [
       "go"
      ],
      "opts": [
       "go",
       "gone",
       "goes"
      ],
      "why": "После didn't — начальная форма: *didn't go*.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "*gone* — третья форма, после didn't она не нужна: *go*."
       },
       {
        "a": [
         "goes"
        ],
        "why": "*goes* — настоящее время. После didn't — *go*."
       }
      ],
      "pick": {
       "1": "*didn't* стоит верно — это отрицание в прошлом. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Did you bought a present for Mum?",
     "bad": 2,
     "fix": [
      "buy"
     ],
     "opts": [
      "buy",
      "buys",
      "buying"
     ],
     "why": "После Did — начальная форма: *Did you buy…?*",
     "wrong": [
      {
       "a": [
        "buys"
       ],
       "why": "*buys* — настоящее время. После Did — *buy*."
      },
      {
       "a": [
        "buying"
       ],
       "why": "*buying* здесь не нужен. После Did — *buy*."
      }
     ],
     "pick": {
      "0": "*Did* стоит верно — с него начинается вопрос о прошлом. Ошибка в глаголе."
     },
     "retry": {
      "s": "Did Ben took his camera to the park?",
      "bad": 2,
      "fix": [
       "take"
      ],
      "opts": [
       "take",
       "takes",
       "taking"
      ],
      "why": "После Did — начальная форма: *Did Ben take…?*",
      "wrong": [
       {
        "a": [
         "takes"
        ],
        "why": "*takes* — настоящее время. После Did — *take*."
       },
       {
        "a": [
         "taking"
        ],
        "why": "*taking* здесь не нужен. После Did — *take*."
       }
      ],
      "pick": {
       "0": "*Did* стоит верно — с него начинается вопрос о прошлом. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Ann don't eat any popcorn yesterday.",
     "bad": 1,
     "fix": [
      "didn't"
     ],
     "opts": [
      "didn't",
      "doesn't",
      "wasn't"
     ],
     "why": "Yesterday — прошлое, поэтому *didn't eat*.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "*doesn't* — настоящее время. Yesterday — прошлое: *didn't*."
      },
      {
       "a": [
        "wasn't"
       ],
       "why": "С обычным глаголом eat отрицание строят с *didn't*, а не wasn't."
      }
     ],
     "pick": {
      "2": "*eat* стоит верно — после отрицания нужна начальная форма. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "My parents don't go to the theatre last Friday.",
      "bad": 2,
      "fix": [
       "didn't"
      ],
      "opts": [
       "didn't",
       "doesn't",
       "weren't"
      ],
      "why": "Last Friday — прошлое, поэтому *didn't go*.",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "*doesn't* — настоящее время. Last Friday — прошлое: *didn't*."
       },
       {
        "a": [
         "weren't"
        ],
        "why": "С обычным глаголом go отрицание строят с *didn't*, а не weren't."
       }
      ],
      "pick": {
       "3": "*go* стоит верно — после отрицания нужна начальная форма. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди начальную форму",
   "hint": "Смотри на слово сразу после *didn't* или после *Did + кто*. 2-ю форму (went, ate…) не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы в начальной форме, которые стоят после didn't или Did.",
     "text": "Last Saturday Ann went to the theme park. She didn't take her camera. Her brother didn't come with her. Did she ride the big wheel? Yes, and she ate candyfloss!",
     "ok": [
      10,
      16,
      21
     ],
     "notes": {
      "10": "*take* — после didn't, начальная форма.",
      "16": "*come* — после didn't, начальная форма.",
      "21": "*ride* — после Did she, начальная форма.",
      "3": "*went* — 2-я форма go, утверждение. Не после didn't.",
      "28": "*ate* — 2-я форма eat, утверждение. Не после didn't.",
      "9": "*didn't* — это помощник, а не сам глагол. Отметь слово после него.",
      "15": "*didn't* — это помощник, а не сам глагол. Отметь слово после него.",
      "19": "*Did* — это помощник. Отметь глагол после she."
     },
     "why": "didn't take, didn't come, Did she ride — начальная форма; went и ate — 2-я форма в утверждении.",
     "retry": {
      "task": "Нажми на все глаголы в начальной форме, которые стоят после didn't или Did.",
      "text": "Yesterday Tom went to the cinema. He didn't buy popcorn. His friends didn't come. Did he see the new cartoon? Yes, and he had a great time!",
      "ok": [
       8,
       13,
       16
      ],
      "notes": {
       "8": "*buy* — после didn't, начальная форма.",
       "13": "*come* — после didn't, начальная форма.",
       "16": "*see* — после Did he, начальная форма.",
       "2": "*went* — 2-я форма go, утверждение. Не после didn't.",
       "23": "*had* — 2-я форма have, утверждение. Не после didn't.",
       "7": "*didn't* — это помощник, а не сам глагол. Отметь слово после него.",
       "12": "*didn't* — это помощник, а не сам глагол. Отметь слово после него.",
       "14": "*Did* — это помощник. Отметь глагол после he."
      },
      "why": "didn't buy, didn't come, Did he see — начальная форма; went и had — 2-я форма в утверждении."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: *Did* + кто + глагол + остальное. Отрицание: кто + *didn't* + глагол + остальное.",
   "items": [
    {
     "ru": "Ты смотрел новый фильм?",
     "words": [
      "did",
      "you",
      "see",
      "the",
      "new",
      "film"
     ],
     "extra": [
      "saw"
     ],
     "answer": "Did you see the new film?",
     "why": "Вопрос о прошлом: *Did + you + see*.",
     "wrong": [
      {
       "a": "you did see the new film",
       "why": "Вопрос начинается с *Did*: *Did you see…?*"
      },
      {
       "a": "did see you the new film",
       "why": "После Did сначала идёт *кто* (you), потом глагол: *Did you see…?*"
      }
     ],
     "extraWhy": {
      "saw": "После Did — начальная форма *see*, а не saw."
     },
     "retry": {
      "ru": "Вы ходили в музей?",
      "words": [
       "did",
       "you",
       "go",
       "to",
       "the",
       "museum"
      ],
      "extra": [
       "went"
      ],
      "answer": "Did you go to the museum?",
      "why": "Вопрос о прошлом: *Did + you + go*.",
      "wrong": [
       {
        "a": "you did go to the museum",
        "why": "Вопрос начинается с *Did*: *Did you go…?*"
       },
       {
        "a": "did go you to the museum",
        "why": "После Did сначала идёт *кто* (you), потом глагол: *Did you go…?*"
       }
      ],
      "extraWhy": {
       "went": "После Did — начальная форма *go*, а не went."
      }
     }
    },
    {
     "ru": "Мы не купили попкорн.",
     "words": [
      "we",
      "didn't",
      "buy",
      "any",
      "popcorn"
     ],
     "extra": [
      "bought"
     ],
     "answer": "We didn't buy any popcorn.",
     "why": "Отрицание в прошлом: *We + didn't + buy*.",
     "wrong": [
      {
       "a": "didn't we buy any popcorn",
       "why": "Это вопрос, а нужно отрицание: сначала *we*, потом *didn't buy*."
      },
      {
       "a": "we buy didn't any popcorn",
       "why": "*didn't* стоит перед глаголом: *didn't buy*."
      }
     ],
     "extraWhy": {
      "bought": "После didn't — начальная форма *buy*, а не bought."
     },
     "retry": {
      "ru": "Кейт не встретила своих друзей.",
      "words": [
       "Kate",
       "didn't",
       "meet",
       "her",
       "friends"
      ],
      "extra": [
       "met"
      ],
      "answer": "Kate didn't meet her friends.",
      "why": "Отрицание в прошлом: *Kate + didn't + meet*.",
      "wrong": [
       {
        "a": "didn't Kate meet her friends",
        "why": "Это вопрос, а нужно отрицание: сначала *Kate*, потом *didn't meet*."
       },
       {
        "a": "Kate meet didn't her friends",
        "why": "*didn't* стоит перед глаголом: *didn't meet*."
       }
      ],
      "extraWhy": {
       "met": "После didn't — начальная форма *meet*, а не met."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь глагол после didn't / Did: в трёх предложениях он в начальной форме.",
   "items": [
    {
     "q": "Три предложения составлены верно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "We didn't go to the zoo.",
       "why": "Верно: *didn't + go*."
      },
      {
       "t": "Did you see the clowns?",
       "why": "Верно: *Did + you + see*."
      },
      {
       "t": "She didn't wrote a letter.",
       "ok": true,
       "why": "Ошибка: после didn't — начальная форма. Нужно *She didn't write a letter.*"
      },
      {
       "t": "Did Tom eat his lunch?",
       "why": "Верно: *Did + Tom + eat*."
      }
     ],
     "why": "После didn't и Did глагол всегда в начальной форме: didn't write, а не didn't wrote.",
     "retry": {
      "q": "Три предложения составлены верно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "I didn't buy a comic.",
        "why": "Верно: *didn't + buy*."
       },
       {
        "t": "Did they come to the party?",
        "why": "Верно: *Did + they + come*."
       },
       {
        "t": "Did Ann found her bag?",
        "ok": true,
        "why": "Ошибка: после Did — начальная форма. Нужно *Did Ann find her bag?*"
       },
       {
        "t": "He didn't drink his milk.",
        "why": "Верно: *didn't + drink*."
       }
      ],
      "why": "После didn't и Did глагол всегда в начальной форме: Did … find, а не Did … found."
     }
    }
   ]
  }
 ]
};
