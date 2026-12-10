/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-simple-questions",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Simple",
 "title": "Present Simple: don't / doesn't, Do you…? — Yes, I do.",
 "memo": {
  "rule": "Чтобы сказать «нет» или задать вопрос, в Present Simple нужен помощник: {p:do} — для I, you, we, they, {p:does} — для {b:he, she, it}. Сам глагол тогда *без -s*.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "{b:he, she, it}"
   ],
   "rows": [
    [
     "{g:+}",
     "I like pop music.\nЯ люблю поп-музыку.",
     "She like{o:s} pop music.\nОна любит поп-музыку."
    ],
    [
     "{r:−}",
     "I {r:don't} like pop music.\nЯ не люблю поп-музыку.",
     "She {r:doesn't} *like* pop music.\nОна не любит поп-музыку."
    ],
    [
     "{p:?}",
     "{p:Do} you like pop music?\nТы любишь поп-музыку?",
     "{p:Does} she *like* pop music?\nОна любит поп-музыку?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Краткие ответы",
    "head": [
     "",
     "I, you, we, they",
     "{b:he, she, it}"
    ],
    "rows": [
     [
      "{g:Да}",
      "Yes, I {g:do}.",
      "Yes, she {g:does}."
     ],
     [
      "{r:Нет}",
      "No, I {r:don't}.",
      "No, she {r:doesn't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She doesn't likes pop music.",
    "good": "She doesn't like pop music.",
    "why": "После *doesn't* глагол без -s."
   },
   {
    "bad": "Does your brother plays chess?",
    "good": "Does your brother play chess?",
    "why": "-s уже «забрал» *does*."
   },
   {
    "bad": "Do you like rap? — Yes, I like.",
    "good": "Do you like rap? — Yes, I do.",
    "why": "В кратком ответе — помощник из вопроса: *do*."
   }
  ],
  "remember": "{p:does} и {r:doesn't} забирают себе окончание -s, поэтому глагол после них *как в словаре*: Does she *play*? She doesn't *play*.",
  "note": "don't = do not, doesn't = does not. В разговоре почти всегда говорят коротко: don't, doesn't.",
  "examples": [
   {
    "en": "My brother doesn't like parties.",
    "ru": "Мой брат не любит вечеринки."
   },
   {
    "en": "Do you get on well with your neighbours? — Yes, we do.",
    "ru": "Вы ладите с соседями? — Да."
   },
   {
    "en": "Does Kate chat online a lot? — No, she doesn't.",
    "ru": "Кейт много переписывается онлайн? — Нет."
   },
   {
    "en": "We don't see our cousins very often.",
    "ru": "Мы нечасто видимся с двоюродными братьями и сёстрами."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Do или Does?",
   "say": "С какого слова начнётся вопрос? Разложи по столбикам.",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*.",
   "items": [
    {
     "cols": [
      "Do …?",
      "Does …?"
     ],
     "cards": [
      {
       "t": "you",
       "c": 0,
       "why": "*you* → Do you …?"
      },
      {
       "t": "your parents",
       "c": 0,
       "why": "your parents — «они» → *Do* your parents …?"
      },
      {
       "t": "they",
       "c": 0,
       "why": "*they* → Do they …?"
      },
      {
       "t": "Tom and Lucy",
       "c": 0,
       "why": "Tom and Lucy — их двое, «они» → *Do* Tom and Lucy …?"
      },
      {
       "t": "Kate",
       "c": 1,
       "why": "Kate — одна, «она» → *Does* Kate …?"
      },
      {
       "t": "your best friend",
       "c": 1,
       "why": "your best friend — один, «он/она» → *Does* your best friend …?"
      },
      {
       "t": "he",
       "c": 1,
       "why": "*he* → Does he …?"
      },
      {
       "t": "your dog",
       "c": 1,
       "why": "your dog — «оно» (it) → *Does* your dog …?"
      }
     ],
     "why": "Do — с I, you, we, they и «много»; Does — с he, she, it и «один».",
     "retry": {
      "cols": [
       "Do …?",
       "Does …?"
      ],
      "cards": [
       {
        "t": "we",
        "c": 0,
        "why": "*we* → Do we …?"
       },
       {
        "t": "your cousins",
        "c": 0,
        "why": "your cousins — «они» → *Do* your cousins …?"
       },
       {
        "t": "I",
        "c": 0,
        "why": "*I* → Do I …?"
       },
       {
        "t": "the boys",
        "c": 0,
        "why": "the boys — «они» → *Do* the boys …?"
       },
       {
        "t": "she",
        "c": 1,
        "why": "*she* → Does she …?"
       },
       {
        "t": "your teacher",
        "c": 1,
        "why": "your teacher — один, «он/она» → *Does* your teacher …?"
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it* → Does it …?"
       },
       {
        "t": "Mark",
        "c": 1,
        "why": "Mark — один, «он» → *Does* Mark …?"
       }
      ],
      "why": "Do — с I, you, we, they и «много»; Does — с he, she, it и «один»."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "don't или doesn't?",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*.",
   "items": [
    {
     "q": "My little brother ___ like loud music.",
     "opts": [
      {
       "t": "doesn't",
       "ok": true,
       "why": "brother — один, «он»: *doesn't* like."
      },
      {
       "t": "don't",
       "why": "don't — для I, you, we, they. brother — «он»: *doesn't* like."
      },
      {
       "t": "isn't",
       "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: *doesn't* like."
      }
     ],
     "retry": {
      "q": "Our neighbour ___ speak English.",
      "opts": [
       {
        "t": "doesn't",
        "ok": true,
        "why": "neighbour — один, «он/она»: *doesn't* speak."
       },
       {
        "t": "don't",
        "why": "don't — для I, you, we, they. neighbour — один: *doesn't* speak."
       },
       {
        "t": "isn't",
        "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: *doesn't* speak."
       }
      ]
     }
    },
    {
     "q": "My friends ___ live near me.",
     "opts": [
      {
       "t": "don't",
       "ok": true,
       "why": "friends — «они»: *don't* live."
      },
      {
       "t": "doesn't",
       "why": "doesn't — для he, she, it. friends — «они»: *don't* live."
      },
      {
       "t": "aren't",
       "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: *don't* live."
      }
     ],
     "retry": {
      "q": "We ___ watch TV in the morning.",
      "opts": [
       {
        "t": "don't",
        "ok": true,
        "why": "we → *don't* watch."
       },
       {
        "t": "doesn't",
        "why": "doesn't — для he, she, it. С we — *don't* watch."
       },
       {
        "t": "aren't",
        "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: *don't* watch."
       }
      ]
     }
    },
    {
     "q": "I ___ know your new classmate.",
     "opts": [
      {
       "t": "don't",
       "ok": true,
       "why": "I → *don't* know."
      },
      {
       "t": "doesn't",
       "why": "doesn't — для he, she, it. С I — *don't* know."
      },
      {
       "t": "am not",
       "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: I *don't* know."
      }
     ],
     "retry": {
      "q": "I ___ remember his name.",
      "opts": [
       {
        "t": "don't",
        "ok": true,
        "why": "I → *don't* remember."
       },
       {
        "t": "doesn't",
        "why": "doesn't — для he, she, it. С I — *don't* remember."
       },
       {
        "t": "am not",
        "why": "am / is / are не говорят «нет» вместо обычного глагола. С like, live, speak нужен помощник *don't / doesn't*. Правильно: I *don't* remember."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Найди к каждому вопросу подходящий ответ.",
   "hint": "Краткий ответ повторяет помощника из вопроса: Do …? — Yes, I *do*. / No, I *don't*. Does …? — Yes, she *does*. / No, she *doesn't*. Смотри, кто в вопросе: you → I, Kate → she, your parents → they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Do you like parties?",
       "r": "Yes, I do.",
       "why": "Спрашивают *you* — отвечаю про себя: Yes, *I do*."
      },
      {
       "l": "Does Kate live near you?",
       "r": "No, she doesn't.",
       "why": "Kate — «она», вопрос с Does → No, *she doesn't*."
      },
      {
       "l": "Do your parents work at weekends?",
       "r": "No, they don't.",
       "why": "parents — «они», вопрос с Do → No, *they don't*."
      },
      {
       "l": "Does your brother play the guitar?",
       "r": "Yes, he does.",
       "why": "brother — «он», вопрос с Does → Yes, *he does*."
      },
      {
       "l": "Does your cat sleep a lot?",
       "r": "Yes, it does.",
       "why": "cat — «оно» (it) → Yes, *it does*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Do you speak French?",
        "r": "No, I don't.",
        "why": "Спрашивают *you* — отвечаю про себя: No, *I don't*."
       },
       {
        "l": "Does Mark get on well with his sister?",
        "r": "Yes, he does.",
        "why": "Mark — «он», вопрос с Does → Yes, *he does*."
       },
       {
        "l": "Do your friends chat online?",
        "r": "Yes, they do.",
        "why": "friends — «они», вопрос с Do → Yes, *they do*."
       },
       {
        "l": "Does your mum work in a hospital?",
        "r": "No, she doesn't.",
        "why": "mum — «она», вопрос с Does → No, *she doesn't*."
       },
       {
        "l": "Does this bus go to the town centre?",
        "r": "Yes, it does.",
        "why": "bus — «он» по-русски, а по-английски *it* → Yes, it does."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши do, does, don't или doesn't",
   "say": "Одно слово в каждый пропуск.",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*. Краткий ответ повторяет помощника из вопроса: Do …? — Yes, I *do*. / No, I *don't*. Does …? — Yes, she *does*. / No, she *doesn't*.",
   "items": [
    {
     "q": "___ your sister like dancing? — Yes, she does.",
     "answers": [
      "Does"
     ],
     "why": "sister — «она» → вопрос с *Does*.",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "Do — для I, you, we, they. sister — «она»: *Does*."
      },
      {
       "a": [
        "Is"
       ],
       "why": "С обычным глаголом (like) вопрос строим с *Does*, а не с Is."
      }
     ],
     "retry": {
      "q": "___ your friends play computer games? — Yes, they do.",
      "answers": [
       "Do"
      ],
      "why": "friends — «они» → вопрос с *Do*.",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "Does — для he, she, it. friends — «они»: *Do*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "С обычным глаголом (play) вопрос строим с *Do*, а не с Are."
       }
      ]
     }
    },
    {
     "q": "Mark ___ eat fish. He hates it.",
     "answers": [
      "doesn't",
      "does not"
     ],
     "why": "Mark — «он» → *doesn't* eat.",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "don't — для I, you, we, they. Mark — «он»: *doesn't*."
      },
      {
       "a": [
        "isn't",
        "not",
        "is not"
       ],
       "why": "С обычным глаголом (eat) «не» — это *doesn't*."
      }
     ],
     "retry": {
      "q": "My parents ___ drink coffee. They prefer tea.",
      "answers": [
       "don't",
       "do not"
      ],
      "why": "parents — «они» → *don't* drink.",
      "wrong": [
       {
        "a": [
         "doesn't",
         "does not"
        ],
        "why": "doesn't — для he, she, it. parents — «они»: *don't*."
       },
       {
        "a": [
         "aren't",
         "not",
         "are not"
        ],
        "why": "С обычным глаголом (drink) «не» — это *don't*."
       }
      ]
     }
    },
    {
     "q": "— Do you walk to school? — No, I ___. I go by bus.",
     "answers": [
      "don't",
      "do not"
     ],
     "why": "Вопрос с Do, ответ про I → No, I *don't*.",
     "wrong": [
      {
       "a": [
        "doesn't",
        "does not"
       ],
       "why": "doesn't — для he, she, it. Про себя: No, I *don't*."
      },
      {
       "a": [
        "'m not",
        "am not",
        "not"
       ],
       "why": "Вопрос был с Do — и в ответе *don't*: No, I don't."
      }
     ],
     "retry": {
      "q": "— Does Emma have a pet? — Yes, she ___. She's got a parrot.",
      "answers": [
       "does"
      ],
      "why": "Вопрос с Does, ответ про she → Yes, she *does*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "do — для I, you, we, they. Emma — «она»: Yes, she *does*."
       },
       {
        "a": [
         "has",
         "is"
        ],
        "why": "В кратком ответе повторяем помощника из вопроса: Yes, she *does*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Знакомство в лагере",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*. Краткий ответ повторяет помощника из вопроса: Do …? — Yes, I *do*. / No, I *don't*. Does …? — Yes, she *does*. / No, she *doesn't*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Люси и Том познакомились в летнем лагере.",
     "lines": [
      {
       "who": 0,
       "t": "Hi! I'm Lucy. ___ you live near here?",
       "opts": [
        {
         "t": "Do",
         "ok": true,
         "why": "you → вопрос с *Do*."
        },
        {
         "t": "Does",
         "why": "Does — для he, she, it. С you — *Do*."
        },
        {
         "t": "Are",
         "why": "С обычным глаголом live вопрос строим с *Do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I live in Brighton.",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Вопрос был с Do, отвечаю про себя: No, I *don't*."
        },
        {
         "t": "doesn't",
         "why": "doesn't — для he, she, it. Про себя: *don't*."
        },
        {
         "t": "not",
         "why": "Одного not мало, нужен помощник: No, I *don't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool. ___ your brother come to this camp too?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "brother — «он» → *Does*."
        },
        {
         "t": "Do",
         "why": "Do — для I, you, we, they. brother — «он»: *Does*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he ___. He's in the blue team.",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Вопрос был с Does → Yes, he *does*."
        },
        {
         "t": "do",
         "why": "do — для I, you, we, they. he → *does*."
        },
        {
         "t": "is",
         "why": "Повторяем помощника из вопроса (Does): Yes, he *does*."
        }
       ]
      },
      {
       "who": 0,
       "t": "My best friend is here too, but she ___ like football.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "she → *doesn't* like."
        },
        {
         "t": "don't",
         "why": "don't — для I, you, we, they. she → *doesn't*."
        },
        {
         "t": "isn't",
         "why": "С обычным глаголом like «не» — это *doesn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's OK. We play volleyball too!"
      }
     ],
     "why": "you, I → do / don't; he, she → does / doesn't. Краткий ответ повторяет помощника.",
     "retry": {
      "names": [
       "Anna",
       "Max"
      ],
      "scene": "Анна и Макс знакомятся на дне рождения у одноклассника.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, I'm Anna. ___ you know Jack from school?",
        "opts": [
         {
          "t": "Do",
          "ok": true,
          "why": "you → вопрос с *Do*."
         },
         {
          "t": "Does",
          "why": "Does — для he, she, it. С you — *Do*."
         },
         {
          "t": "Are",
          "why": "С обычным глаголом know вопрос строим с *Do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. We're in the same class.",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Вопрос был с Do → Yes, I *do*."
         },
         {
          "t": "does",
          "why": "does — для he, she, it. Про себя: Yes, I *do*."
         },
         {
          "t": "am",
          "why": "Повторяем помощника из вопроса (Do): Yes, I *do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ he often have parties like this?",
        "opts": [
         {
          "t": "Does",
          "ok": true,
          "why": "he → *Does*."
         },
         {
          "t": "Do",
          "why": "Do — для I, you, we, they. he → *Does*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___. This is his first one!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Вопрос был с Does → No, he *doesn't*."
         },
         {
          "t": "don't",
          "why": "don't — для I, you, we, they. he → *doesn't*."
         },
         {
          "t": "isn't",
          "why": "Повторяем помощника из вопроса (Does): No, he *doesn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My parents ___ let me stay out late.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "parents — «они» → *don't* let."
         },
         {
          "t": "doesn't",
          "why": "doesn't — для he, she, it. parents — «они»: *don't*."
         },
         {
          "t": "aren't",
          "why": "С обычным глаголом let «не» — это *don't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Same here. See you at school!"
       }
      ],
      "why": "you, I, parents → do / don't; he → does / doesn't. Краткий ответ повторяет помощника."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи «нет»",
   "say": "Можно писать коротко (doesn't) или полностью (does not).",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*.",
   "items": [
    {
     "src": "Ben plays the piano.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "Ben doesn't play the piano.",
      "Ben does not play the piano."
     ],
     "why": "Ben — «он» → *doesn't*, а plays теряет -s: doesn't *play*.",
     "wrong": [
      {
       "a": [
        "Ben doesn't plays the piano.",
        "Ben does not plays the piano."
       ],
       "why": "После doesn't глагол без -s: doesn't *play*."
      },
      {
       "a": [
        "Ben don't play the piano.",
        "Ben do not play the piano."
       ],
       "why": "Ben — «он»: *doesn't*, а не don't."
      },
      {
       "a": [
        "Ben isn't play the piano.",
        "Ben is not play the piano."
       ],
       "why": "С обычным глаголом «не» — это *doesn't*: Ben doesn't play."
      }
     ],
     "retry": {
      "src": "Lucy speaks Spanish.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "Lucy doesn't speak Spanish.",
       "Lucy does not speak Spanish."
      ],
      "why": "Lucy — «она» → *doesn't*, а speaks теряет -s: doesn't *speak*.",
      "wrong": [
       {
        "a": [
         "Lucy doesn't speaks Spanish.",
         "Lucy does not speaks Spanish."
        ],
        "why": "После doesn't глагол без -s: doesn't *speak*."
       },
       {
        "a": [
         "Lucy don't speak Spanish.",
         "Lucy do not speak Spanish."
        ],
        "why": "Lucy — «она»: *doesn't*, а не don't."
       },
       {
        "a": [
         "Lucy isn't speak Spanish.",
         "Lucy is not speak Spanish."
        ],
        "why": "С обычным глаголом «не» — это *doesn't*: Lucy doesn't speak."
       }
      ]
     }
    },
    {
     "src": "My parents get up early on Sundays.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "My parents don't get up early on Sundays.",
      "My parents do not get up early on Sundays."
     ],
     "why": "parents — «они» → *don't* get up.",
     "wrong": [
      {
       "a": [
        "My parents doesn't get up early on Sundays.",
        "My parents does not get up early on Sundays."
       ],
       "why": "doesn't — для he, she, it. parents — «они»: *don't*."
      },
      {
       "a": [
        "My parents aren't get up early on Sundays.",
        "My parents are not get up early on Sundays."
       ],
       "why": "С обычным глаголом «не» — это *don't*."
      }
     ],
     "retry": {
      "src": "We visit our grandparents every week.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "We don't visit our grandparents every week.",
       "We do not visit our grandparents every week."
      ],
      "why": "we → *don't* visit.",
      "wrong": [
       {
        "a": [
         "We doesn't visit our grandparents every week.",
         "We does not visit our grandparents every week."
        ],
        "why": "doesn't — для he, she, it. С we — *don't*."
       },
       {
        "a": [
         "We aren't visit our grandparents every week.",
         "We are not visit our grandparents every week."
        ],
        "why": "С обычным глаголом «не» — это *don't*."
       }
      ]
     }
    },
    {
     "src": "Our cat likes visitors.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "Our cat doesn't like visitors.",
      "Our cat does not like visitors."
     ],
     "why": "cat — «оно» (it) → *doesn't*, а likes теряет -s: doesn't *like*.",
     "wrong": [
      {
       "a": [
        "Our cat doesn't likes visitors.",
        "Our cat does not likes visitors."
       ],
       "why": "После doesn't глагол без -s: doesn't *like*."
      },
      {
       "a": [
        "Our cat don't like visitors.",
        "Our cat do not like visitors."
       ],
       "why": "cat — it: *doesn't*, а не don't."
      }
     ],
     "retry": {
      "src": "My uncle lives in the city.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "My uncle doesn't live in the city.",
       "My uncle does not live in the city."
      ],
      "why": "uncle — «он» → *doesn't*, а lives теряет -s: doesn't *live*.",
      "wrong": [
       {
        "a": [
         "My uncle doesn't lives in the city.",
         "My uncle does not lives in the city."
        ],
        "why": "После doesn't глагол без -s: doesn't *live*."
       },
       {
        "a": [
         "My uncle don't live in the city.",
         "My uncle do not live in the city."
        ],
        "why": "uncle — «он»: *doesn't*, а не don't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*. Краткий ответ повторяет помощника из вопроса: Do …? — Yes, I *do*. / No, I *don't*. Does …? — Yes, she *does*. / No, she *doesn't*.",
   "items": [
    {
     "q": "В трёх вопросах в пропуске нужно Do, а в одном — Does. Какой лишний?",
     "why": "you, they, your friends → Do; your sister → Does.",
     "cards": [
      {
       "t": "___ your sister play tennis?",
       "ok": true,
       "why": "Лишний: sister — «она», поэтому *Does*. В остальных — Do."
      },
      {
       "t": "___ you like jazz?",
       "why": "you → Do."
      },
      {
       "t": "___ they live here?",
       "why": "they → Do."
      },
      {
       "t": "___ your friends text you?",
       "why": "friends — «они» → Do."
      }
     ],
     "retry": {
      "q": "В трёх предложениях в пропуске нужно don't, а в одном — doesn't. Какое лишнее?",
      "why": "we, I, my parents → don't; Tom → doesn't.",
      "cards": [
       {
        "t": "Tom ___ eat meat.",
        "ok": true,
        "why": "Лишнее: Tom — «он», поэтому *doesn't*. В остальных — don't."
       },
       {
        "t": "We ___ watch TV.",
        "why": "we → don't."
       },
       {
        "t": "I ___ know.",
        "why": "I → don't."
       },
       {
        "t": "My parents ___ work on Saturdays.",
        "why": "parents — «они» → don't."
       }
      ]
     }
    },
    {
     "q": "Три кратких ответа правильные, один — с ошибкой. Какой?",
     "why": "I, they → do / don't; he, she → does / doesn't.",
     "cards": [
      {
       "t": "Yes, he do.",
       "ok": true,
       "why": "Ошибка: с he — *does*: Yes, he does."
      },
      {
       "t": "Yes, I do.",
       "why": "Верно: I → do."
      },
      {
       "t": "No, she doesn't.",
       "why": "Верно: she → doesn't."
      },
      {
       "t": "Yes, they do.",
       "why": "Верно: they → do."
      }
     ],
     "retry": {
      "q": "Три кратких ответа правильные, один — с ошибкой. Какой?",
      "why": "I, we → do / don't; he, it → does / doesn't.",
      "cards": [
       {
        "t": "No, he don't.",
        "ok": true,
        "why": "Ошибка: с he — *doesn't*: No, he doesn't."
       },
       {
        "t": "No, I don't.",
        "why": "Верно: I → don't."
       },
       {
        "t": "Yes, it does.",
        "why": "Верно: it → does."
       },
       {
        "t": "No, we don't.",
        "why": "Верно: we → don't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*.",
   "items": [
    {
     "s": "Does your brother plays chess?",
     "bad": 3,
     "fix": [
      "play"
     ],
     "why": "После Does глагол без -s: Does your brother *play*?",
     "pick": {
      "0": "*Does* — верно: brother — «он». Ошибка дальше, в глаголе."
     },
     "retry": {
      "s": "Does Emma speaks French?",
      "bad": 2,
      "fix": [
       "speak"
      ],
      "why": "После Does глагол без -s: Does Emma *speak*?",
      "pick": {
       "0": "*Does* — верно: Emma — «она». Ошибка дальше, в глаголе."
      }
     }
    },
    {
     "s": "My best friend don't like horror films.",
     "bad": 3,
     "fix": [
      "doesn't",
      "does not"
     ],
     "why": "friend — один, «он/она» → *doesn't*.",
     "pick": {
      "4": "*like* — верно: после doesn't глагол без -s. Ошибка в помощнике."
     },
     "retry": {
      "s": "Kate don't eat meat.",
      "bad": 1,
      "fix": [
       "doesn't",
       "does not"
      ],
      "why": "Kate — «она» → *doesn't*.",
      "pick": {
       "2": "*eat* — верно: после doesn't глагол без -s. Ошибка в помощнике."
      }
     }
    },
    {
     "s": "Do your dad work in an office?",
     "bad": 0,
     "fix": [
      "Does"
     ],
     "why": "dad — «он» → *Does* your dad work…?",
     "pick": {
      "3": "*work* — верно: после Does глагол без -s. Ошибка в первом слове."
     },
     "retry": {
      "s": "Do your cousin live in Moscow?",
      "bad": 0,
      "fix": [
       "Does"
      ],
      "why": "cousin — один → *Does* your cousin live…?",
      "pick": {
       "3": "*live* — верно: после Does глагол без -s. Ошибка в первом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*. Краткий ответ повторяет помощника из вопроса: Do …? — Yes, I *do*. / No, I *don't*. Does …? — Yes, she *does*. / No, she *doesn't*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение или ответ?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "do / don't — с I, you, we, they; does / doesn't — с he, she, it, и глагол после них без -s.",
     "rows": [
      {
       "s": "Do your friends like rap?",
       "ok": true,
       "why": "friends — «они» → Do. Всё верно.",
       "brief": "friends → Do."
      },
      {
       "s": "She doesn't wants to go out.",
       "ok": false,
       "why": "После doesn't глагол без -s: She doesn't *want* to go out.",
       "brief": "Нужно want."
      },
      {
       "s": "Does he live next door? — Yes, he lives.",
       "ok": false,
       "why": "В кратком ответе — помощник из вопроса: Yes, he *does*.",
       "brief": "Нужно Yes, he does."
      },
      {
       "s": "We don't know the new boy.",
       "ok": true,
       "why": "we → don't. Всё верно.",
       "brief": "we → don't."
      },
      {
       "s": "Does your sister work at the café? — No, she doesn't.",
       "ok": true,
       "why": "Вопрос с Does — ответ No, she doesn't. Всё верно.",
       "brief": "Ответ верный."
      },
      {
       "s": "My dad doesn't drives to work.",
       "ok": false,
       "why": "После doesn't глагол без -s: My dad doesn't *drive* to work.",
       "brief": "Нужно drive."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение или ответ?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "do / don't — с I, you, we, they; does / doesn't — с he, she, it, и глагол после них без -s.",
      "rows": [
       {
        "s": "Does your teacher give a lot of homework?",
        "ok": true,
        "why": "teacher — один → Does, give без -s. Всё верно.",
        "brief": "teacher → Does."
       },
       {
        "s": "They doesn't go to our school.",
        "ok": false,
        "why": "they → *don't*: They don't go to our school.",
        "brief": "Нужно don't."
       },
       {
        "s": "Do you like dancing? — Yes, I like.",
        "ok": false,
        "why": "В кратком ответе — помощник из вопроса: Yes, I *do*.",
        "brief": "Нужно Yes, I do."
       },
       {
        "s": "I don't eat sweets.",
        "ok": true,
        "why": "I → don't. Всё верно.",
        "brief": "I → don't."
       },
       {
        "s": "Do your cousins live in Kazan? — Yes, they do.",
        "ok": true,
        "why": "Вопрос с Do — ответ Yes, they do. Всё верно.",
        "brief": "Ответ верный."
       },
       {
        "s": "Does Ben goes to the gym?",
        "ok": false,
        "why": "После Does глагол без -s: Does Ben *go* to the gym?",
        "brief": "Нужно go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*do / don't* — для I, you, we, they (и «много»); *does / doesn't* — для he, she, it (и одного: Kate, my dad). После does / doesn't глагол *без -s*.",
   "items": [
    {
     "ru": "Твой брат хорошо ладит с друзьями?",
     "words": [
      "Does",
      "your",
      "brother",
      "get",
      "on",
      "well",
      "with",
      "his",
      "friends"
     ],
     "answer": "Does your brother get on well with his friends?",
     "why": "brother — «он» → Does в начале, глагол get без -s.",
     "extra": [
      "gets"
     ],
     "extraWhy": {
      "gets": "После Does глагол без -s: *get*."
     },
     "wrong": [
      {
       "a": "Your brother does get on well with his friends?",
       "why": "В вопросе Does ставим *в начало*: Does your brother get on…?"
      }
     ],
     "retry": {
      "ru": "Родители разрешают тебе ходить на вечеринки?",
      "words": [
       "Do",
       "your",
       "parents",
       "let",
       "you",
       "go",
       "to",
       "parties"
      ],
      "answer": "Do your parents let you go to parties?",
      "why": "parents — «они» → Do в начале, глагол let без -s.",
      "extra": [
       "Does"
      ],
      "extraWhy": {
       "Does": "parents — «они», поэтому *Do*, а не Does."
      },
      "wrong": [
       {
        "a": "Your parents do let you go to parties?",
        "why": "В вопросе Do ставим *в начало*: Do your parents let you…?"
       }
      ]
     }
    },
    {
     "ru": "Кейт не любит шумные вечеринки.",
     "words": [
      "Kate",
      "doesn't",
      "like",
      "noisy",
      "parties"
     ],
     "answer": "Kate doesn't like noisy parties.",
     "why": "Kate — «она» → doesn't, а глагол like без -s.",
     "extra": [
      "likes"
     ],
     "extraWhy": {
      "likes": "После doesn't глагол без -s: *like*."
     },
     "retry": {
      "ru": "Мой папа не смотрит футбол.",
      "words": [
       "My",
       "dad",
       "doesn't",
       "watch",
       "football"
      ],
      "answer": "My dad doesn't watch football.",
      "why": "dad — «он» → doesn't, а глагол watch без -es.",
      "extra": [
       "watches"
      ],
      "extraWhy": {
       "watches": "После doesn't глагол без -es: *watch*."
      }
     }
    }
   ]
  }
 ]
};
