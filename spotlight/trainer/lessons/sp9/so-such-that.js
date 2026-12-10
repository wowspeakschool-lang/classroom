/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-so-such-that",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Clauses of result",
 "title": "so … that, such … that, as a result: говорим о результате",
 "memo": {
  "rule": "Говорим о *результате*: «такой…, что…», «поэтому», «в результате».",
  "table": {
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "{b:so}\n… {b:that}",
     "so + прил. / нареч. + that\nso + many / much / few / little + сущ. + that",
     "The film was {b:so} boring {b:that} I fell asleep.\nФильм был такой скучный, что я уснул."
    ],
    [
     "{o:such}\n… {o:that}",
     "such (a / an) + (прил.) + сущ. + that\nsuch a lot of + сущ. + that",
     "It was {o:such} a slow laptop {o:that} I gave up.\nНоутбук был такой медленный, что я сдался."
    ],
    [
     "{p:so}\n… {p:a}",
     "so + прил. + a + сущ. + that\n(книжный вариант)",
     "It's {p:so} popular {p:a} museum that it's always full.\nЭто такой популярный музей, что там всегда полно людей."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как ещё сказать «поэтому, в результате»",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{g:so}\n(через запятую)",
      "It rained, {g:so} we stayed in.\nШёл дождь, поэтому мы сидели дома."
     ],
     [
      "{g:as a result}\n{g:as a consequence}\n(с нового предложения)",
      "{g:As a result}, we lost all our files.\nВ результате мы потеряли все файлы."
     ],
     [
      "{g:therefore}\n{g:consequently}\n(официально)",
      "{g:Therefore}, millions use it.\nПоэтому им пользуются миллионы."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It was such slow that I gave up.",
    "good": "It was so slow that I gave up.",
    "why": "Существительного нет — *so … that*."
   },
   {
    "bad": "He's so a good player that he always wins.",
    "good": "He's such a good player that he always wins.",
    "why": "Дальше a + прил. + сущ. — *such … that*."
   },
   {
    "bad": "There were so much people that we couldn't move.",
    "good": "There were so many people that we couldn't move.",
    "why": "people — их можно посчитать: *so many*."
   }
  ],
  "remember": "«Такой…, что…»: существительного нет — {b:so … that}, есть — {o:such … that}. «Поэтому, в результате» — {g:so, as a result, therefore}.",
  "note": "*as a consequence*, *consequently*, *therefore* звучат официально — для эссе и писем. Можно и внутри предложения: *and as a result*, … В начале предложения после них — запятая. *because* — «потому что» (причина), это не результат.",
  "examples": [
   {
    "en": "The video was so funny that we watched it five times.",
    "ru": "Видео было такое смешное, что мы посмотрели его пять раз."
   },
   {
    "en": "There were so many people that we couldn't get in.",
    "ru": "Там было столько людей, что мы не смогли войти."
   },
   {
    "en": "It was such an exciting match that nobody left early.",
    "ru": "Это был такой захватывающий матч, что никто не ушёл раньше."
   },
   {
    "en": "The Wi-Fi was down. As a result, we couldn't do the online test.",
    "ru": "Wi-Fi не работал. В результате мы не смогли написать онлайн-тест."
   },
   {
    "en": "The app is free and easy to use. Therefore, it is very popular.",
    "ru": "Приложение бесплатное и простое. Поэтому оно очень популярно."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Нет существительного — *so … that*. Есть существительное — *such (a / an) … that*. «Поэтому, в результате» — so, as a result, therefore.",
   "items": [
    {
     "q": "The video was ___ funny that we watched it five times.",
     "opts": [
      {
       "t": "so",
       "ok": true,
       "why": "После пропуска только *funny*, существительного нет: *so funny that*."
      },
      {
       "t": "such",
       "why": "*such* — перед существительным. Здесь его нет: *so funny that*."
      },
      {
       "t": "such a",
       "why": "*such a* — перед одной штукой. Здесь существительного нет: *so funny that*."
      }
     ],
     "retry": {
      "q": "My phone battery dies ___ quickly that I charge it twice a day.",
      "opts": [
       {
        "t": "so",
        "ok": true,
        "why": "После пропуска только *quickly*, существительного нет: *so quickly that*."
       },
       {
        "t": "such",
        "why": "*such* — перед существительным. Здесь его нет: *so quickly that*."
       },
       {
        "t": "such a",
        "why": "*such a* — перед одной штукой. Здесь существительного нет: *so quickly that*."
       }
      ]
     }
    },
    {
     "q": "It was ___ boring lesson that half the class fell asleep.",
     "opts": [
      {
       "t": "such a",
       "ok": true,
       "why": "Дальше прил. + одна штука (lesson): *such a boring lesson that*."
      },
      {
       "t": "so",
       "why": "*so* не ставят перед прил. + сущ. Нужно *such a boring lesson*."
      },
      {
       "t": "such",
       "why": "lesson — одна штука, нужен *a*: such a boring lesson."
      }
     ],
     "retry": {
      "q": "They are ___ noisy neighbours that we can't sleep at night.",
      "opts": [
       {
        "t": "such",
        "ok": true,
        "why": "Дальше прил. + сущ. во мн. ч. (neighbours), без a: *such noisy neighbours that*."
       },
       {
        "t": "so",
        "why": "*so* не ставят перед прил. + сущ. Нужно *such noisy neighbours*."
       },
       {
        "t": "such a",
        "why": "neighbours — много, a не нужен: such noisy neighbours."
       }
      ]
     }
    },
    {
     "q": "I forgot my password. ___, I couldn't log in.",
     "opts": [
      {
       "t": "As a result",
       "ok": true,
       "why": "Не смог войти — результат того, что забыл пароль: *As a result*."
      },
      {
       "t": "Because",
       "why": "*because* — «потому что» (причина). А здесь дальше результат: *As a result*."
      },
      {
       "t": "So that",
       "why": "*so that* — «чтобы» (цель). А здесь результат: *As a result*."
      }
     ],
     "retry": {
      "q": "The new phone was very expensive. ___, not many people bought it.",
      "opts": [
       {
        "t": "Therefore",
        "ok": true,
        "why": "Мало кто купил — результат высокой цены: *Therefore*."
       },
       {
        "t": "Because",
        "why": "*because* — «потому что» (причина). А здесь дальше результат: *Therefore*."
       },
       {
        "t": "So that",
        "why": "*so that* — «чтобы» (цель). А здесь результат: *Therefore*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "so или such?",
   "say": "Какая пара слов нужна в каждом предложении? Разложи по столбикам.",
   "hint": "Смотри, что идёт после первого пропуска. Прил. / нареч. или many / much / little — *so*. Существительное (с a / an или без) и a lot of — *such*.",
   "items": [
    {
     "cols": [
      "so … that",
      "such … that"
     ],
     "why": "so — перед прил. / нареч. и many / much / few / little; such — перед сущ. и a lot of.",
     "cards": [
      {
       "t": "The test was … difficult … nobody passed.",
       "c": 0,
       "why": "Дальше прил. без сущ.: *so difficult that*."
      },
      {
       "t": "It was … a difficult test … nobody passed.",
       "c": 1,
       "why": "Дальше a + прил. + сущ.: *such a difficult test that*."
      },
      {
       "t": "There were … many people … we couldn't get in.",
       "c": 0,
       "why": "Перед many — *so*: so many people that."
      },
      {
       "t": "We had … a lot of homework … I didn't go out.",
       "c": 1,
       "why": "*such a lot of*: such a lot of homework that."
      },
      {
       "t": "He speaks … fast … I can't understand him.",
       "c": 0,
       "why": "Дальше наречие: *so fast that*."
      },
      {
       "t": "They are … good friends … they share everything.",
       "c": 1,
       "why": "Дальше прил. + сущ. во мн. ч.: *such good friends that*."
      }
     ],
     "retry": {
      "cols": [
       "so … that",
       "such … that"
      ],
      "why": "so — перед прил. / нареч. и many / much / few / little; such — перед сущ. и a lot of.",
      "cards": [
       {
        "t": "The box was … heavy … I couldn't lift it.",
        "c": 0,
        "why": "Дальше прил. без сущ.: *so heavy that*."
       },
       {
        "t": "It was … a heavy box … I couldn't lift it.",
        "c": 1,
        "why": "Дальше a + прил. + сущ.: *such a heavy box that*."
       },
       {
        "t": "I had … little time … I took a taxi.",
        "c": 0,
        "why": "Перед little — *so*: so little time that."
       },
       {
        "t": "There was … a lot of snow … the school closed.",
        "c": 1,
        "why": "*such a lot of*: such a lot of snow that."
       },
       {
        "t": "She sings … beautifully … everyone stops to listen.",
        "c": 0,
        "why": "Дальше наречие: *so beautifully that*."
       },
       {
        "t": "It was … lovely weather … we went to the beach.",
        "c": 1,
        "why": "Дальше прил. + неисчисляемое сущ.: *such lovely weather that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши so, such, such a или such an",
   "hint": "Нет существительного или many / much / few / little — *so*. Одна штука — *such a / an*. Много штук, неисчисляемое или a lot of — *such*.",
   "items": [
    {
     "q": "The robot was ___ heavy that two people had to carry it.",
     "answers": [
      "so"
     ],
     "why": "Дальше прил. без сущ.: *so heavy that*.",
     "wrong": [
      {
       "a": [
        "such",
        "such a"
       ],
       "why": "*such* — перед существительным. Здесь его нет: *so heavy*."
      }
     ],
     "other": "Существительного нет — *so*.",
     "retry": {
      "q": "Our teacher explained it ___ clearly that everyone understood.",
      "answers": [
       "so"
      ],
      "why": "Дальше наречие: *so clearly that*.",
      "wrong": [
       {
        "a": [
         "such",
         "such a"
        ],
        "why": "*such* — перед существительным. Здесь его нет: *so clearly*."
       }
      ],
      "other": "Существительного нет — *so*."
     }
    },
    {
     "q": "It was ___ exciting match that nobody left early.",
     "answers": [
      "such an"
     ],
     "why": "Дальше прил. + одна штука, *exciting* начинается с гласного звука: *such an exciting match that*.",
     "wrong": [
      {
       "a": [
        "such a"
       ],
       "why": "*exciting* начинается с гласного звука — нужно *an*."
      },
      {
       "a": [
        "so",
        "so an"
       ],
       "why": "Дальше прил. + сущ. — нужно *such an*."
      },
      {
       "a": [
        "such"
       ],
       "why": "match — одна штука, нужен артикль: such an exciting match."
      }
     ],
     "other": "Дальше прил. + одна штука — *such a / an*.",
     "retry": {
      "q": "Grandpa told us ___ funny story that we all laughed.",
      "answers": [
       "such a"
      ],
      "why": "Дальше прил. + одна штука: *such a funny story that*.",
      "wrong": [
       {
        "a": [
         "such an"
        ],
        "why": "*funny* начинается с согласного звука — нужно *a*."
       },
       {
        "a": [
         "so",
         "so a"
        ],
        "why": "Дальше прил. + сущ. — нужно *such a*."
       },
       {
        "a": [
         "such"
        ],
        "why": "story — одна штука, нужен артикль: such a funny story."
       }
      ],
      "other": "Дальше прил. + одна штука — *such a / an*."
     }
    },
    {
     "q": "There was ___ little time that we didn't finish the project.",
     "answers": [
      "so"
     ],
     "why": "Перед little — *so*: so little time that.",
     "wrong": [
      {
       "a": [
        "such",
        "such a"
       ],
       "why": "С many / much / few / little — только *so*."
      }
     ],
     "other": "Перед little — *so*.",
     "retry": {
      "q": "There was ___ a lot of traffic that we missed the start of the film.",
      "answers": [
       "such"
      ],
      "why": "*such a lot of*: such a lot of traffic that.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "Говорят *such a lot of* или *so much*, а не so a lot of."
       }
      ],
      "other": "Устойчивое выражение — *such a lot of*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "so, as a result, as a consequence, consequently, therefore — «поэтому, в результате». because — причина; to, in order to, so that — цель.",
   "items": [
    {
     "q": "Какое слово НЕ вводит результат?",
     "cards": [
      {
       "t": "because",
       "ok": true,
       "why": "*because* — «потому что»: вводит причину, а не результат."
      },
      {
       "t": "therefore",
       "why": "*therefore* — «поэтому»: вводит результат."
      },
      {
       "t": "as a result",
       "why": "*as a result* — «в результате»: вводит результат."
      },
      {
       "t": "consequently",
       "why": "*consequently* — «следовательно, поэтому»: вводит результат."
      },
      {
       "t": "so",
       "why": "*…, so …* — «поэтому»: вводит результат."
      }
     ],
     "retry": {
      "q": "Какое выражение говорит о цели, а не о результате?",
      "cards": [
       {
        "t": "in order to",
        "ok": true,
        "why": "*in order to* — «чтобы»: это цель, а не результат."
       },
       {
        "t": "as a result",
        "why": "*as a result* — «в результате»: вводит результат."
       },
       {
        "t": "as a consequence",
        "why": "*as a consequence* — «вследствие этого»: вводит результат."
       },
       {
        "t": "therefore",
        "why": "*therefore* — «поэтому»: вводит результат."
       },
       {
        "t": "consequently",
        "why": "*consequently* — «следовательно, поэтому»: вводит результат."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения так, как сказано в задании. Слово very уходит.",
   "hint": "very + прил. → *so* + прил. + *that*. a very + прил. + сущ. → *such a* + прил. + сущ. + *that*. Результат отдельно — *As a result*, …",
   "items": [
    {
     "src": "The Wi-Fi was very slow. I couldn't watch the video.",
     "task": "Соедини с помощью *so … that*.",
     "answers": [
      "The Wi-Fi was so slow that I couldn't watch the video.",
      "The Wi-Fi was so slow that I could not watch the video."
     ],
     "why": "Существительного нет: *so slow that*.",
     "wrong": [
      {
       "a": [
        "The Wi-Fi was such slow that I couldn't watch the video."
       ],
       "why": "Существительного нет — *so*, а не such."
      },
      {
       "a": [
        "The Wi-Fi was so slow I couldn't watch the video."
       ],
       "why": "В задании нужно *so … that*: не пропускай *that*."
      },
      {
       "a": [
        "The Wi-Fi was so very slow that I couldn't watch the video."
       ],
       "why": "*very* уходит: so slow that."
      }
     ],
     "other": "Схема: The Wi-Fi was so slow that I couldn't watch the video.",
     "retry": {
      "src": "The game was very exciting. We forgot about dinner.",
      "task": "Соедини с помощью *so … that*.",
      "answers": [
       "The game was so exciting that we forgot about dinner."
      ],
      "why": "Существительного нет: *so exciting that*.",
      "wrong": [
       {
        "a": [
         "The game was such exciting that we forgot about dinner."
        ],
        "why": "Существительного нет — *so*, а не such."
       },
       {
        "a": [
         "The game was so exciting we forgot about dinner."
        ],
        "why": "В задании нужно *so … that*: не пропускай *that*."
       },
       {
        "a": [
         "The game was so very exciting that we forgot about dinner."
        ],
        "why": "*very* уходит: so exciting that."
       }
      ],
      "other": "Схема: The game was so exciting that we forgot about dinner."
     }
    },
    {
     "src": "It was a very good film. I watched it twice.",
     "task": "Соедини с помощью *such … that*.",
     "answers": [
      "It was such a good film that I watched it twice."
     ],
     "why": "Дальше a + прил. + сущ.: *such a good film that*.",
     "wrong": [
      {
       "a": [
        "It was so good film that I watched it twice.",
        "It was so a good film that I watched it twice."
       ],
       "why": "Перед a + прил. + сущ. — *such a*: such a good film."
      },
      {
       "a": [
        "It was a such good film that I watched it twice."
       ],
       "why": "Сначала *such*, потом *a*: such a good film."
      },
      {
       "a": [
        "It was such good film that I watched it twice."
       ],
       "why": "film — одна штука, нужен *a*: such a good film."
      }
     ],
     "other": "Схема: It was such a good film that I watched it twice.",
     "retry": {
      "src": "They were very kind people. Everyone liked them.",
      "task": "Соедини с помощью *such … that*.",
      "answers": [
       "They were such kind people that everyone liked them."
      ],
      "why": "Дальше прил. + сущ. во мн. ч.: *such kind people that* (без a).",
      "wrong": [
       {
        "a": [
         "They were so kind people that everyone liked them."
        ],
        "why": "Перед прил. + сущ. — *such*: such kind people."
       },
       {
        "a": [
         "They were such a kind people that everyone liked them."
        ],
        "why": "people — много, *a* не нужен: such kind people."
       }
      ],
      "other": "Схема: They were such kind people that everyone liked them."
     }
    },
    {
     "src": "My phone fell into the sea. I lost all my photos.",
     "task": "Свяжи с помощью *As a result*.",
     "answers": [
      "My phone fell into the sea. As a result, I lost all my photos.",
      "My phone fell into the sea and, as a result, I lost all my photos."
     ],
     "why": "Потерял фото — результат: *As a result*, I lost…",
     "wrong": [
      {
       "a": [
        "My phone fell into the sea. Because I lost all my photos.",
        "My phone fell into the sea because I lost all my photos."
       ],
       "why": "*because* — причина. Здесь результат: *As a result*."
      }
     ],
     "other": "Схема: My phone fell into the sea. As a result, I lost all my photos.",
     "retry": {
      "src": "The printer ran out of ink. We couldn't print our project.",
      "task": "Свяжи с помощью *As a result*.",
      "answers": [
       "The printer ran out of ink. As a result, we couldn't print our project.",
       "The printer ran out of ink and, as a result, we couldn't print our project.",
       "The printer ran out of ink. As a result, we could not print our project."
      ],
      "why": "Не смогли распечатать — результат: *As a result*, we couldn't…",
      "wrong": [
       {
        "a": [
         "The printer ran out of ink. Because we couldn't print our project.",
         "The printer ran out of ink because we couldn't print our project."
        ],
        "why": "*because* — причина. Здесь результат: *As a result*."
       }
      ],
      "other": "Схема: The printer ran out of ink. As a result, we couldn't print our project."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый ноутбук",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "so + прил. + that; such a + прил. + сущ. + that; результат отдельным предложением — As a result.",
   "items": [
    {
     "names": [
      "Jack",
      "Emily"
     ],
     "scene": "Джек хвастается Эмили новым ноутбуком.",
     "lines": [
      {
       "who": 0,
       "t": "My old laptop was ___ slow that I couldn't do my homework.",
       "opts": [
        {
         "t": "so",
         "ok": true,
         "why": "Дальше прил. без сущ.: *so slow that*."
        },
        {
         "t": "such",
         "why": "*such* — перед существительным. Здесь его нет: *so slow that*."
        },
        {
         "t": "such a",
         "why": "Здесь нет существительного: *so slow that*."
        }
       ]
      },
      {
       "who": 1,
       "t": "So did you get a new one?"
      },
      {
       "who": 0,
       "t": "Yes! It's ___ fast computer that everything opens in a second.",
       "opts": [
        {
         "t": "such a",
         "ok": true,
         "why": "Дальше прил. + одна штука: *such a fast computer that*."
        },
        {
         "t": "so",
         "why": "Перед прил. + сущ. — *such a*: such a fast computer."
        },
        {
         "t": "such",
         "why": "computer — одна штука, нужен *a*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! Our laptop got a virus last week. ___, we lost all our files.",
       "opts": [
        {
         "t": "As a result",
         "ok": true,
         "why": "Потеряли файлы — результат вируса: *As a result*."
        },
        {
         "t": "Because",
         "why": "*because* — причина. А здесь результат: *As a result*."
        },
        {
         "t": "So that",
         "why": "*so that* — «чтобы» (цель). А здесь результат: *As a result*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! You should always back up your files."
      }
     ],
     "why": "so slow that — без сущ.; such a fast computer that — с сущ.; As a result — результат отдельным предложением.",
     "retry": {
      "names": [
       "Lucy",
       "Mark"
      ],
      "scene": "Люси рассказывает Марку о выставке технологий.",
      "lines": [
       {
        "who": 0,
        "t": "The tech fair was ___ interesting that I stayed all day!",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Дальше прил. без сущ.: *so interesting that*."
         },
         {
          "t": "such",
          "why": "*such* — перед существительным. Здесь его нет: *so interesting that*."
         },
         {
          "t": "such an",
          "why": "Здесь нет существительного: *so interesting that*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I wanted to go, but I had ___ a lot of homework that I stayed at home.",
        "opts": [
         {
          "t": "such",
          "ok": true,
          "why": "Устойчивое выражение — *such a lot of … that*."
         },
         {
          "t": "so",
          "why": "Говорят *such a lot of* или *so much*, а не so a lot of."
         },
         {
          "t": "so much",
          "why": "*so much* уже значит «так много» — дальше a lot of не нужно. Здесь *such a lot of*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Shame! They showed ___ amazing robot that everyone took photos of it.",
        "opts": [
         {
          "t": "such an",
          "ok": true,
          "why": "Дальше прил. + одна штука, *amazing* — с гласного звука: *such an amazing robot that*."
         },
         {
          "t": "so",
          "why": "Перед прил. + сущ. — *such an*."
         },
         {
          "t": "such a",
          "why": "*amazing* начинается с гласного звука — нужно *an*."
         }
        ]
       },
       {
        "who": 1,
        "t": "The queues were really long, ___ maybe it's good that I didn't go!",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "*…, so …* — «поэтому»: вывод-результат."
         },
         {
          "t": "because",
          "why": "*because* — причина. А здесь вывод-результат: *so*."
         },
         {
          "t": "so that",
          "why": "*so that* — «чтобы» (цель). А здесь результат: *so*."
         }
        ]
       }
      ],
      "why": "so interesting that — без сущ.; such a lot of / such an amazing robot that — с сущ.; …, so … — «поэтому»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Планшеты в школе",
   "hint": "Ищи слова «поэтому, следовательно»: so, therefore, consequently. *because* — «потому что», это причина.",
   "items": [
    {
     "text": "Our school wanted new tablets, but they were very expensive, so the school saved money for two years. Now we do our homework online. Therefore, our bags are much lighter. Some parents were unhappy because we spend more time on screens. Consequently, the school made a rule: no tablets after 8 pm.",
     "ok": [
      10,
      24,
      41
     ],
     "notes": {
      "34": "*because* — «потому что»: это причина, а не результат."
     },
     "task": "Нажми на все слова, которые вводят результат («поэтому, следовательно»).",
     "why": "Результат вводят *so*, *Therefore*, *Consequently*. *because* вводит причину.",
     "retry": {
      "text": "Last night there was a big storm, so the electricity went off. My laptop battery was dead. Consequently, I couldn't finish my essay. I'm worried because it's due today. Therefore, I'm going to ask my teacher for one more day.",
      "ok": [
       7,
       17,
       29
      ],
      "notes": {
       "25": "*because* — «потому что»: это причина, а не результат."
      },
      "task": "Нажми на все слова, которые вводят результат («поэтому, следовательно»).",
      "why": "Результат вводят *so*, *Consequently*, *Therefore*. *because* вводит причину."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь слово перед прилагательным или существительным: so — без существительного и перед many / much; such — перед сущ. People — many, homework — much.",
   "items": [
    {
     "s": "It was such cold that we stayed at home.",
     "bad": 2,
     "pick": {
      "4": "*that* на месте: so … that. Ошибка раньше."
     },
     "fix": [
      "so"
     ],
     "why": "Дальше прил. без сущ.: *so cold that*.",
     "wrong": [
      {
       "a": [
        "such a"
       ],
       "why": "Здесь нет существительного — *so*."
      }
     ],
     "retry": {
      "s": "He ran such fast that he won the race.",
      "bad": 2,
      "pick": {
       "4": "*that* на месте: so … that. Ошибка раньше."
      },
      "fix": [
       "so"
      ],
      "why": "Дальше наречие без сущ.: *so fast that*.",
      "wrong": [
       {
        "a": [
         "such a"
        ],
        "why": "Здесь нет существительного — *so*."
       }
      ]
     }
    },
    {
     "s": "It was so a good idea that everyone agreed.",
     "bad": 2,
     "pick": {
      "3": "*a* на месте: idea — одна штука. Ошибка раньше."
     },
     "fix": [
      "such"
     ],
     "why": "Дальше a + прил. + сущ.: *such a good idea that*.",
     "wrong": [
      {
       "a": [
        "very"
       ],
       "why": "*very* не сочетается с that. «Такая…, что…» — *such a good idea that*."
      }
     ],
     "retry": {
      "s": "She has so a nice voice that she sings in a band.",
      "bad": 2,
      "pick": {
       "3": "*a* на месте: voice — одна штука. Ошибка раньше."
      },
      "fix": [
       "such"
      ],
      "why": "Дальше a + прил. + сущ.: *such a nice voice that*.",
      "wrong": [
       {
        "a": [
         "very"
        ],
        "why": "*very* не сочетается с that. «Такой…, что…» — *such a nice voice that*."
       }
      ]
     }
    },
    {
     "s": "There were so much people that we couldn't move.",
     "bad": 3,
     "pick": {
      "2": "*so* на месте: so + many + сущ. Ошибка дальше."
     },
     "fix": [
      "many"
     ],
     "why": "people можно посчитать — *so many people*.",
     "wrong": [
      {
       "a": [
        "a lot of",
        "lots of"
       ],
       "why": "После *so* — many: so many people (или such a lot of people)."
      }
     ],
     "retry": {
      "s": "I had so many homework that I stayed up late.",
      "bad": 3,
      "pick": {
       "2": "*so* на месте: so + much + сущ. Ошибка дальше."
      },
      "fix": [
       "much"
      ],
      "why": "homework — неисчисляемое: *so much homework*.",
      "wrong": [
       {
        "a": [
         "a lot of",
         "lots of"
        ],
        "why": "После *so* — much: so much homework (или such a lot of homework)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "so + прил. + that; such (a) + прил. + сущ. + that; «поэтому» — so, as a result, therefore.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The music was so loud that I couldn't hear you.",
       "ok": true,
       "why": "Всё верно: прил. без сущ. — *so loud that*.",
       "brief": "so + прил. + that."
      },
      {
       "s": "It was so a hot day that we went to the beach.",
       "ok": false,
       "why": "Дальше a + прил. + сущ. — *such a hot day that*.",
       "brief": "such a hot day that."
      },
      {
       "s": "The app is free. Therefore, millions of people use it.",
       "ok": true,
       "why": "Всё верно: *Therefore* — «поэтому», вводит результат.",
       "brief": "Therefore — результат."
      },
      {
       "s": "There was such a lot of snow that the school was closed.",
       "ok": true,
       "why": "Всё верно: *such a lot of* + сущ. + that.",
       "brief": "such a lot of … that."
      },
      {
       "s": "I was so tired so I went to bed early.",
       "ok": false,
       "why": "«Такой уставший, что…» — *so tired that*.",
       "brief": "so tired that."
      }
     ],
     "why": "so + прил. / нареч. + that; such (a / an) + прил. + сущ. + that; результат отдельно — so, as a result, therefore.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "It was such a beautiful day that we had a picnic.",
        "ok": true,
        "why": "Всё верно: a + прил. + сущ. — *such a beautiful day that*.",
        "brief": "such a + прил. + сущ. + that."
       },
       {
        "s": "The film was such long that I fell asleep.",
        "ok": false,
        "why": "Существительного нет — *so long that*.",
        "brief": "so long that."
       },
       {
        "s": "My phone was broken. As a result, I couldn't call you.",
        "ok": true,
        "why": "Всё верно: *As a result* вводит результат.",
        "brief": "As a result — результат."
       },
       {
        "s": "There were so many questions that we didn't finish the test.",
        "ok": true,
        "why": "Всё верно: *so many* + сущ. + that.",
        "brief": "so many … that."
       },
       {
        "s": "She is so a clever girl that she always wins.",
        "ok": false,
        "why": "Дальше a + прил. + сущ. — *such a clever girl that*.",
        "brief": "such a clever girl that."
       }
      ],
      "why": "so + прил. / нареч. + that; such (a / an) + прил. + сущ. + that; результат отдельно — so, as a result, therefore."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "so + прил. + that + результат; such a / an + прил. + сущ. + that + результат.",
   "items": [
    {
     "ru": "Ноутбук был такой медленный, что я сдался.",
     "words": [
      "the",
      "laptop",
      "was",
      "so",
      "slow",
      "that",
      "I",
      "gave",
      "up"
     ],
     "extra": [
      "such"
     ],
     "answer": "The laptop was so slow that I gave up.",
     "why": "Существительного после so нет: *so slow that*.",
     "extraWhy": {
      "such": "*such* — перед существительным. Здесь *so slow*."
     },
     "wrong": [
      {
       "a": "The laptop was slow so that I gave up.",
       "why": "*so* стоит перед прилагательным: so slow that."
      }
     ],
     "other": "Начни с The laptop was so slow that…",
     "retry": {
      "ru": "Тест был такой лёгкий, что все его сдали.",
      "words": [
       "the",
       "test",
       "was",
       "so",
       "easy",
       "that",
       "everyone",
       "passed",
       "it"
      ],
      "extra": [
       "such"
      ],
      "answer": "The test was so easy that everyone passed it.",
      "why": "Существительного после so нет: *so easy that*.",
      "extraWhy": {
       "such": "*such* — перед существительным. Здесь *so easy*."
      },
      "wrong": [
       {
        "a": "The test was easy so that everyone passed it.",
        "why": "*so* стоит перед прилагательным: so easy that."
       }
      ],
      "other": "Начни с The test was so easy that…"
     }
    },
    {
     "ru": "Это была такая интересная книга, что я не мог остановиться.",
     "words": [
      "it",
      "was",
      "such",
      "an",
      "interesting",
      "book",
      "that",
      "I",
      "couldn't",
      "stop"
     ],
     "extra": [
      "so"
     ],
     "answer": "It was such an interesting book that I couldn't stop.",
     "why": "Дальше an + прил. + сущ.: *such an interesting book that*.",
     "extraWhy": {
      "so": "*so* не ставят перед an + прил. + сущ. Нужно *such an*."
     },
     "wrong": [
      {
       "a": "It was an such interesting book that I couldn't stop.",
       "why": "Сначала *such*, потом *an*: such an interesting book."
      }
     ],
     "other": "Начни с It was such an interesting book that…",
     "retry": {
      "ru": "У нас было столько домашки, что мы не пошли гулять.",
      "words": [
       "we",
       "had",
       "such",
       "a",
       "lot",
       "of",
       "homework",
       "that",
       "we",
       "didn't",
       "go",
       "out"
      ],
      "extra": [
       "so"
      ],
      "answer": "We had such a lot of homework that we didn't go out.",
      "why": "*such a lot of* + сущ. + that.",
      "extraWhy": {
       "so": "Говорят *such a lot of*, а не so a lot of."
      },
      "wrong": [
       {
        "a": "We had a such lot of homework that we didn't go out.",
        "why": "Выражение целиком: *such a lot of*."
       }
      ],
      "other": "Начни с We had such a lot of homework that…"
     }
    }
   ]
  }
 ]
};
