/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-adverbs-of-frequency",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Adverbs of frequency",
 "title": "Always, usually, never: куда ставить",
 "memo": {
  "rule": "Наречия частоты отвечают на вопрос «как часто?». Ставим их *перед обычным глаголом*, но *после* am / is / are и после have / has / can / must.",
  "tables": [
   {
    "title": "Шкала: как часто?",
    "head": [
     "Наречие",
     "%",
     "По-русски"
    ],
    "rows": [
     [
      "{o:always}",
      "100%",
      "всегда, каждый раз"
     ],
     [
      "{o:usually}",
      "75%",
      "обычно"
     ],
     [
      "{o:often}",
      "50%",
      "часто"
     ],
     [
      "{o:sometimes}",
      "25%",
      "иногда"
     ],
     [
      "{o:never}",
      "0%",
      "никогда, ни разу"
     ]
    ]
   },
   {
    "title": "Куда ставить",
    "head": [
     "",
     "Место",
     "Пример"
    ],
    "rows": [
     [
      "Обычный глагол",
      "*перед* глаголом",
      "We {o:always} {b:decorate} the tree.\nМы всегда наряжаем ёлку."
     ],
     [
      "am / is / are",
      "*после* них",
      "She {b:is} {o:often} late.\nОна часто опаздывает."
     ],
     [
      "have / has",
      "*после* них",
      "He {b:has} {o:never} {b:travelled} abroad.\nОн никогда не был за границей."
     ],
     [
      "can / must",
      "*после* них",
      "You {b:can} {o:always} {b:call} me.\nТы всегда можешь мне позвонить."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She always is late.",
    "good": "She is always late.",
    "why": "С am / is / are наречие идёт *после* них."
   },
   {
    "bad": "We decorate always the tree.",
    "good": "We always decorate the tree.",
    "why": "С обычным глаголом наречие стоит *перед* ним."
   },
   {
    "bad": "He has travelled never abroad.",
    "good": "He has never travelled abroad.",
    "why": "Наречие — между has и вторым глаголом."
   }
  ],
  "remember": "Наречие частоты *не меняет* глагол: he {o:always} make{o:s}, they {o:never} make. А с *never* не нужно второе «не»: We never forget (не *don't never*).",
  "examples": [
   {
    "en": "We always have a big family dinner on New Year's Eve.",
    "ru": "Под Новый год у нас всегда большой семейный ужин."
   },
   {
    "en": "My little brother is often scared of fireworks.",
    "ru": "Мой младший брат часто боится фейерверков."
   },
   {
    "en": "Grandpa has never been to a carnival.",
    "ru": "Дедушка никогда не был на карнавале."
   },
   {
    "en": "You can always find good food at the festival.",
    "ru": "На фестивале всегда можно найти вкусную еду."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Как часто?",
   "say": "Соедини наречие с его частотой.",
   "hint": "Вспомни шкалу: от 100% (каждый раз) до 0% (ни разу). Между ними — обычно, часто, иногда.",
   "items": [
    {
     "pairs": [
      {
       "l": "always",
       "r": "100%",
       "why": "*always* — всегда, каждый раз: 100%."
      },
      {
       "l": "usually",
       "r": "75%",
       "why": "*usually* — обычно, почти всегда: 75%."
      },
      {
       "l": "often",
       "r": "50%",
       "why": "*often* — часто: около 50%."
      },
      {
       "l": "sometimes",
       "r": "25%",
       "why": "*sometimes* — иногда: около 25%."
      },
      {
       "l": "never",
       "r": "0%",
       "why": "*never* — никогда, ни разу: 0%."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "каждый год, без исключений",
        "r": "always",
        "why": "Каждый раз без исключений — 100%: *always*."
       },
       {
        "l": "почти всегда, но не каждый раз",
        "r": "usually",
        "why": "Почти всегда — 75%: *usually*."
       },
       {
        "l": "примерно в половине случаев",
        "r": "often",
        "why": "Примерно половина случаев — 50%: *often*."
       },
       {
        "l": "время от времени",
        "r": "sometimes",
        "why": "Время от времени — 25%: *sometimes*."
       },
       {
        "l": "ни разу",
        "r": "never",
        "why": "Ни разу — 0%: *never*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Где стоит наречие?",
   "say": "Выбери предложение, в котором наречие стоит на своём месте.",
   "hint": "Обычный глагол — наречие перед ним. am / is / are, have / has, can / must — наречие после них.",
   "items": [
    {
     "opts": [
      {
       "t": "My grandma is always busy before Christmas.",
       "why": "Верно: с *is* наречие идёт после него — *is always busy*.",
       "ok": true
      },
      {
       "t": "My grandma always is busy before Christmas.",
       "why": "С *is* наречие ставим *после* него: *is always busy*."
      },
      {
       "t": "My grandma is busy always before Christmas.",
       "why": "Наречие не ставят после прилагательного. Его место — сразу после *is*: *is always busy*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "Our street is never quiet on Bonfire Night.",
        "why": "Верно: с *is* наречие идёт после него — *is never quiet*.",
        "ok": true
       },
       {
        "t": "Our street never is quiet on Bonfire Night.",
        "why": "С *is* наречие ставим *после* него: *is never quiet*."
       },
       {
        "t": "Our street is quiet never on Bonfire Night.",
        "why": "Наречие не ставят после прилагательного. Его место — сразу после *is*: *is never quiet*."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "We always watch the fireworks from the bridge.",
       "why": "Верно: *watch* — обычный глагол, наречие стоит перед ним.",
       "ok": true
      },
      {
       "t": "We watch always the fireworks from the bridge.",
       "why": "С обычным глаголом наречие стоит *перед* ним: *always watch*."
      },
      {
       "t": "We watch the fireworks always from the bridge.",
       "why": "*always* не ставят в середину после дополнения. Место — перед глаголом: *always watch*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "Tom never wears a costume at Halloween.",
        "why": "Верно: *wears* — обычный глагол, наречие стоит перед ним.",
        "ok": true
       },
       {
        "t": "Tom wears never a costume at Halloween.",
        "why": "С обычным глаголом наречие стоит *перед* ним: *never wears*."
       },
       {
        "t": "Tom wears a costume never at Halloween.",
        "why": "*never* не ставят после дополнения. Место — перед глаголом: *never wears*."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "Kate has never seen a real carnival.",
       "why": "Верно: наречие стоит между *has* и *seen*.",
       "ok": true
      },
      {
       "t": "Kate has seen never a real carnival.",
       "why": "Наречие ставим сразу после *has*, а не после *seen*: *has never seen*."
      },
      {
       "t": "Never Kate has seen a real carnival.",
       "why": "В обычном предложении *never* не ставят в начало. Место — после *has*: *has never seen*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "My little brother can never sit still at parties.",
        "why": "Верно: наречие стоит после *can*, перед *sit*.",
        "ok": true
       },
       {
        "t": "My little brother can sit never still at parties.",
        "why": "Наречие ставим сразу после *can*, перед глаголом: *can never sit*."
       },
       {
        "t": "My little brother can sit still never at parties.",
        "why": "*never* не ставят в конец фразы. Место — после *can*: *can never sit*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Наречие + глагол",
   "say": "Впиши слова из скобок в правильном порядке. Глагол поставь в нужную форму.",
   "hint": "Обычный глагол — наречие перед ним (he/she — глагол с -s). am / is / are, have / has, can / must — наречие после них.",
   "items": [
    {
     "q": "On New Year's Eve my dad ___ up until midnight. (always / stay)",
     "answers": [
      "always stays"
     ],
     "why": "Обычный глагол — наречие перед ним; *my dad* — он, поэтому *stays*.",
     "wrong": [
      {
       "a": [
        "stays always"
       ],
       "why": "Наречие стоит *перед* обычным глаголом: *always stays*."
      },
      {
       "a": [
        "always stay"
       ],
       "why": "*my dad* — он: глагол с *-s* — *always stays*. Наречие форму глагола не меняет."
      }
     ],
     "other": "Сначала наречие, потом глагол с -s: always stays.",
     "retry": {
      "q": "My aunt ___ us paper lanterns from China. (often / send)",
      "answers": [
       "often sends"
      ],
      "why": "Обычный глагол — наречие перед ним; *my aunt* — она, поэтому *sends*.",
      "wrong": [
       {
        "a": [
         "sends often"
        ],
        "why": "Наречие стоит *перед* обычным глаголом: *often sends*."
       },
       {
        "a": [
         "often send"
        ],
        "why": "*my aunt* — она: глагол с *-s* — *often sends*. Наречие форму глагола не меняет."
       }
      ],
      "other": "Сначала наречие, потом глагол с -s: often sends."
     }
    },
    {
     "q": "My cousins ___ late for family dinners. (never / be)",
     "answers": [
      "are never"
     ],
     "why": "*my cousins* — они: *are*. С am / is / are наречие стоит после них: *are never*.",
     "wrong": [
      {
       "a": [
        "never are"
       ],
       "why": "С am / is / are наречие ставим *после* них: *are never*."
      },
      {
       "a": [
        "is never"
       ],
       "why": "*my cousins* — их много: *are*, а не *is*."
      }
     ],
     "other": "Сначала форма be (they — are), потом наречие.",
     "retry": {
      "q": "The town square ___ full of people during the festival. (always / be)",
      "answers": [
       "is always"
      ],
      "why": "*the town square* — одна площадь: *is*. С am / is / are наречие стоит после них: *is always*.",
      "wrong": [
       {
        "a": [
         "always is"
        ],
        "why": "С am / is / are наречие ставим *после* них: *is always*."
       },
       {
        "a": [
         "are always"
        ],
        "why": "*the town square* — одна площадь (it): *is*, а не *are*."
       }
      ],
      "other": "Сначала форма be (it — is), потом наречие."
     }
    },
    {
     "q": "My grandparents ___ to a costume party. (have / never / be)",
     "answers": [
      "have never been"
     ],
     "why": "Наречие стоит между *have* и вторым глаголом: *have never been*.",
     "wrong": [
      {
       "a": [
        "have been never"
       ],
       "why": "Наречие ставим сразу после *have*, а не после *been*: *have never been*."
      },
      {
       "a": [
        "never have been"
       ],
       "why": "*never* ставим после *have*: *have never been*."
      }
     ],
     "other": "Порядок: have — наречие — been.",
     "retry": {
      "q": "Kate ___ such a big parade! (has / never / see)",
      "answers": [
       "has never seen"
      ],
      "why": "Наречие стоит между *has* и вторым глаголом: *has never seen*.",
      "wrong": [
       {
        "a": [
         "has seen never"
        ],
        "why": "Наречие ставим сразу после *has*, а не после *seen*: *has never seen*."
       },
       {
        "a": [
         "never has seen"
        ],
        "why": "*never* ставим после *has*: *has never seen*."
       }
      ],
      "other": "Порядок: has — наречие — seen."
     }
    },
    {
     "q": "During the festival you ___ street musicians in the square. (can / always / hear)",
     "answers": [
      "can always hear"
     ],
     "why": "С *can* наречие стоит после него, перед глаголом: *can always hear*.",
     "wrong": [
      {
       "a": [
        "can hear always"
       ],
       "why": "Наречие ставим сразу после *can*, перед глаголом: *can always hear*."
      },
      {
       "a": [
        "always can hear"
       ],
       "why": "*always* ставим после *can*: *can always hear*."
      }
     ],
     "other": "Порядок: can — наречие — глагол.",
     "retry": {
      "q": "In the theatre we ___ our phones during the show. (must / never / use)",
      "answers": [
       "must never use"
      ],
      "why": "С *must* наречие стоит после него, перед глаголом: *must never use*.",
      "wrong": [
       {
        "a": [
         "must use never"
        ],
        "why": "Наречие ставим сразу после *must*, перед глаголом: *must never use*."
       },
       {
        "a": [
         "never must use"
        ],
        "why": "*never* ставим после *must*: *must never use*."
       }
      ],
      "other": "Порядок: must — наречие — глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Куда поставить наречие?",
   "say": "Подумай, где в предложении должно стоять наречие из скобок. Разложи предложения по столбикам.",
   "hint": "Найди в предложении am / is / are, have / has, can / must. Если их нет — наречие идёт перед обычным глаголом.",
   "items": [
    {
     "cols": [
      "Перед глаголом",
      "После am / is / are",
      "После have / has / can / must"
     ],
     "why": "Обычный глагол — наречие перед ним. am / is / are — после них. have / has, can / must — после них, перед вторым глаголом.",
     "cards": [
      {
       "t": "My dad makes pancakes on Sundays. (usually)",
       "c": 0,
       "why": "*makes* — обычный глагол: My dad *usually makes* pancakes."
      },
      {
       "t": "The streets are crowded on carnival day. (always)",
       "c": 1,
       "why": "Есть *are*: The streets *are always* crowded."
      },
      {
       "t": "I have seen a real parade. (never)",
       "c": 2,
       "why": "Есть *have*: I *have never seen* a real parade."
      },
      {
       "t": "We celebrate Thanksgiving. (never)",
       "c": 0,
       "why": "*celebrate* — обычный глагол: We *never celebrate* Thanksgiving."
      },
      {
       "t": "My birthday party is boring. (never)",
       "c": 1,
       "why": "Есть *is*: My birthday party *is never* boring."
      },
      {
       "t": "You can hear music in the streets. (often)",
       "c": 2,
       "why": "Есть *can*: You *can often hear* music."
      }
     ],
     "retry": {
      "cols": [
       "Перед глаголом",
       "После am / is / are",
       "После have / has / can / must"
      ],
      "why": "Обычный глагол — наречие перед ним. am / is / are — после них. have / has, can / must — после них, перед вторым глаголом.",
      "cards": [
       {
        "t": "My sister bakes a cake for Mum's birthday. (always)",
        "c": 0,
        "why": "*bakes* — обычный глагол: My sister *always bakes* a cake."
       },
       {
        "t": "Fireworks are noisy. (always)",
        "c": 1,
        "why": "Есть *are*: Fireworks *are always* noisy."
       },
       {
        "t": "Grandpa has missed a family dinner. (never)",
        "c": 2,
        "why": "Есть *has*: Grandpa *has never missed* a family dinner."
       },
       {
        "t": "We go to the Halloween parade. (sometimes)",
        "c": 0,
        "why": "*go* — обычный глагол: We *sometimes go* to the parade."
       },
       {
        "t": "The town square is empty on New Year's Eve. (never)",
        "c": 1,
        "why": "Есть *is*: The town square *is never* empty."
       },
       {
        "t": "We must wear costumes to the party. (always)",
        "c": 2,
        "why": "Есть *must*: We *must always wear* costumes."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Перепиши предложение целиком, добавив наречие из скобок.",
   "hint": "Ищи am / is / are, have / has, can — наречие после них. Нет таких слов — наречие перед обычным глаголом.",
   "items": [
    {
     "src": "Uncle Ben is late for family parties. (always)",
     "task": "Вставь always.",
     "answers": [
      "Uncle Ben is always late for family parties."
     ],
     "why": "Есть *is* — наречие после него: *is always late*.",
     "wrong": [
      {
       "a": [
        "Uncle Ben always is late for family parties."
       ],
       "why": "С *is* наречие ставим *после* него: *is always*."
      }
     ],
     "other": "Найди is и поставь always сразу после него.",
     "retry": {
      "src": "The guests are happy with Mum's cooking. (always)",
      "task": "Вставь always.",
      "answers": [
       "The guests are always happy with Mum's cooking."
      ],
      "why": "Есть *are* — наречие после него: *are always happy*.",
      "wrong": [
       {
        "a": [
         "The guests always are happy with Mum's cooking."
        ],
        "why": "С *are* наречие ставим *после* него: *are always*."
       }
      ],
      "other": "Найди are и поставь always сразу после него."
     }
    },
    {
     "src": "We give presents on Christmas Eve. (always)",
     "task": "Вставь always.",
     "answers": [
      "We always give presents on Christmas Eve."
     ],
     "why": "*give* — обычный глагол: наречие перед ним — *always give*.",
     "wrong": [
      {
       "a": [
        "We give always presents on Christmas Eve."
       ],
       "why": "С обычным глаголом наречие ставим *перед* ним: *always give*."
      }
     ],
     "other": "Поставь always прямо перед give.",
     "retry": {
      "src": "My parents dance at weddings. (never)",
      "task": "Вставь never.",
      "answers": [
       "My parents never dance at weddings."
      ],
      "why": "*dance* — обычный глагол: наречие перед ним — *never dance*.",
      "wrong": [
       {
        "a": [
         "My parents dance never at weddings."
        ],
        "why": "С обычным глаголом наречие ставим *перед* ним: *never dance*."
       },
       {
        "a": [
         "My parents don't never dance at weddings.",
         "My parents never don't dance at weddings."
        ],
        "why": "*never* уже значит «не» — *don't* не нужно: *never dance*."
       }
      ],
      "other": "Поставь never прямо перед dance."
     }
    },
    {
     "src": "My grandparents have been to a costume party. (never)",
     "task": "Вставь never.",
     "answers": [
      "My grandparents have never been to a costume party."
     ],
     "why": "Есть *have* — наречие после него, перед *been*: *have never been*.",
     "wrong": [
      {
       "a": [
        "My grandparents have been never to a costume party."
       ],
       "why": "Наречие ставим сразу после *have*: *have never been*."
      },
      {
       "a": [
        "My grandparents never have been to a costume party."
       ],
       "why": "*never* ставим после *have*: *have never been*."
      }
     ],
     "other": "Поставь never между have и been.",
     "retry": {
      "src": "You can find a free table at this café on Saturdays. (never)",
      "task": "Вставь never.",
      "answers": [
       "You can never find a free table at this café on Saturdays.",
       "You can never find a free table at this cafe on Saturdays."
      ],
      "why": "Есть *can* — наречие после него, перед *find*: *can never find*.",
      "wrong": [
       {
        "a": [
         "You can find never a free table at this café on Saturdays.",
         "You can find never a free table at this cafe on Saturdays."
        ],
        "why": "Наречие ставим сразу после *can*: *can never find*."
       },
       {
        "a": [
         "You never can find a free table at this café on Saturdays.",
         "You never can find a free table at this cafe on Saturdays."
        ],
        "why": "*never* ставим после *can*: *can never find*."
       }
      ],
      "other": "Поставь never между can и find."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дни рождения в семье",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Обычный глагол — наречие перед ним. am / is / are, can — наречие после них. И проверь форму: we have, she is, they are.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек рассказывают друг другу, как их семьи празднуют дни рождения.",
     "lines": [
      {
       "who": 0,
       "t": "How do you celebrate birthdays in your family, Jack?"
      },
      {
       "who": 1,
       "t": "We ___ a big party at home.",
       "opts": [
        {
         "t": "always have",
         "why": "*have* — обычный глагол: наречие перед ним — *always have*.",
         "ok": true
        },
        {
         "t": "have always",
         "why": "С обычным глаголом наречие ставим *перед* ним: *always have*."
        },
        {
         "t": "always has",
         "why": "*we* — мы: *have*, а не *has*. Наречие форму не меняет."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Who makes the cake?"
      },
      {
       "who": 1,
       "t": "My mum. Her chocolate cake ___ amazing!",
       "opts": [
        {
         "t": "is always",
         "why": "С *is* наречие идёт после него: *is always amazing*.",
         "ok": true
        },
        {
         "t": "always is",
         "why": "С *is* наречие ставим *после* него: *is always*."
        },
        {
         "t": "are always",
         "why": "*her cake* — один торт (it): *is*, а не *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I ___ a party — just a quiet dinner with my parents.",
       "opts": [
        {
         "t": "never have",
         "why": "*have* — обычный глагол: наречие перед ним — *never have*.",
         "ok": true
        },
        {
         "t": "have never",
         "why": "Здесь *have* — обычный глагол «иметь, устраивать», поэтому наречие стоит *перед* ним: *never have*."
        },
        {
         "t": "don't never have",
         "why": "*never* уже значит «не» — *don't* лишнее: *never have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then come to my party this year! My parents ___ happy to see my friends.",
       "opts": [
        {
         "t": "are always",
         "why": "*my parents* — они: *are*; наречие после него — *are always*.",
         "ok": true
        },
        {
         "t": "always are",
         "why": "С *are* наречие ставим *после* него: *are always*."
        },
        {
         "t": "is always",
         "why": "*my parents* — их двое: *are*, а не *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks, Jack! I'd love to come."
      }
     ],
     "why": "Обычный глагол (have a party) — наречие перед ним. am / is / are — наречие после них. *never* уже значит «не».",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси и Макс обсуждают, как их семьи встречают Новый год.",
      "lines": [
       {
        "who": 0,
        "t": "What do you do on New Year's Eve, Max?"
       },
       {
        "who": 1,
        "t": "We ___ the fireworks in the town square.",
        "opts": [
         {
          "t": "usually watch",
          "why": "*watch* — обычный глагол: наречие перед ним — *usually watch*.",
          "ok": true
         },
         {
          "t": "watch usually",
          "why": "С обычным глаголом наречие ставим *перед* ним: *usually watch*."
         },
         {
          "t": "usually watches",
          "why": "*we* — мы: *watch*, без *-s*. Наречие форму не меняет."
         }
        ]
       },
       {
        "who": 0,
        "t": "Isn't it cold?"
       },
       {
        "who": 1,
        "t": "Yes, but it ___ exciting!",
        "opts": [
         {
          "t": "is always",
          "why": "С *is* наречие идёт после него: *is always exciting*.",
          "ok": true
         },
         {
          "t": "always is",
          "why": "С *is* наречие ставим *после* него: *is always*."
         },
         {
          "t": "are always",
          "why": "*it* — *is*, а не *are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "We stay at home. My little sister ___ awake at midnight!",
        "opts": [
         {
          "t": "is never",
          "why": "*my sister* — она: *is*; наречие после него — *is never awake*.",
          "ok": true
         },
         {
          "t": "never is",
          "why": "С *is* наречие ставим *после* него: *is never*."
         },
         {
          "t": "isn't never",
          "why": "*never* уже значит «не» — второе отрицание не нужно: *is never*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha! My brother ___ asleep before the fireworks too.",
        "opts": [
         {
          "t": "often falls",
          "why": "*falls* — обычный глагол: наречие перед ним; *my brother* — он, поэтому *falls*.",
          "ok": true
         },
         {
          "t": "falls often",
          "why": "С обычным глаголом наречие ставим *перед* ним: *often falls*."
         },
         {
          "t": "often fall",
          "why": "*my brother* — он: нужен глагол с *-s* — *often falls*."
         }
        ]
       }
      ],
      "why": "Обычный глагол (watch, fall) — наречие перед ним. am / is / are — наречие после них. *never* уже значит «не»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В каждом предложении одна ошибка. Найди её и исправь.",
   "hint": "Проверь, подходит ли наречие по смыслу (как часто?), и правильная ли форма глагола после he / she / it или с they.",
   "items": [
    {
     "s": "My brother always forget my birthday.",
     "bad": 3,
     "fix": [
      "forgets"
     ],
     "why": "*my brother* — он: глагол с *-s* — *forgets*. Наречие форму глагола не меняет.",
     "pick": {
      "2": "*always* стоит правильно — перед обычным глаголом. Ошибка в глаголе."
     },
     "wrong": [
      {
       "a": [
        "forgot"
       ],
       "why": "Говорим о привычке — Present Simple: *forgets*."
      }
     ],
     "retry": {
      "s": "Grandma never miss our school concerts.",
      "bad": 2,
      "fix": [
       "misses"
      ],
      "why": "*Grandma* — она: глагол с *-s* — *misses* (после -ss — *-es*).",
      "pick": {
       "1": "*never* стоит правильно — перед обычным глаголом. Ошибка в глаголе."
      },
      "wrong": [
       {
        "a": [
         "missis",
         "miss's"
        ],
        "why": "После *-ss* добавляем *-es*: *misses*."
       }
      ]
     }
    },
    {
     "s": "Ben hates loud noise, so he always watches the fireworks from the front row.",
     "bad": 6,
     "fix": [
      "never"
     ],
     "why": "Бен не любит шум — значит, он *никогда* не смотрит салют из первого ряда: *never*.",
     "pick": {
      "1": "*hates* — верно: он не любит шум. Противоречие в наречии частоты."
     },
     "opts": [
      "never",
      "usually",
      "often"
     ],
     "wrong": [
      {
       "a": [
        "usually",
        "often"
       ],
       "why": "Тот, кто не выносит шум, не сядет у самого салюта даже иногда: нужно *never* — 0%."
      }
     ],
     "retry": {
      "s": "Anna is a great cook, so her guests are always hungry.",
      "bad": 9,
      "fix": [
       "never"
      ],
      "why": "Анна прекрасно готовит — значит, гости у неё *никогда* не уходят голодными: *never*.",
      "pick": {
       "3": "*great* — верно: она прекрасно готовит. Противоречие в наречии частоты."
      },
      "opts": [
       "never",
       "usually",
       "often"
      ],
      "wrong": [
       {
        "a": [
         "usually",
         "often"
        ],
        "why": "У прекрасного повара гости не бывают голодными — 0%: *never*."
       }
      ]
     }
    },
    {
     "s": "My parents always is busy in December.",
     "bad": 3,
     "fix": [
      "are"
     ],
     "why": "*my parents* — они: *are*. Наречие — после него: *are always*.",
     "pick": {
      "2": "Слово *always* верное. Но после него — форма be, которая не подходит к *my parents*. Исправь её."
     },
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с *I*. *my parents* — они: *are*."
      }
     ],
     "retry": {
      "s": "Our town square are always beautiful at Christmas.",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "*our town square* — одна площадь (it): *is*.",
      "pick": {
       "4": "*always* стоит правильно — после be. Ошибка в форме be."
      },
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с *I*. Площадь — it: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Не на своём месте",
   "hint": "Проверь каждое наречие: стоит ли оно перед обычным глаголом или после am / is / are, have / has?",
   "items": [
    {
     "task": "Нажми на все наречия частоты, которые стоят НЕ на своём месте.",
     "text": "At Halloween my family always has fun. My sister always is scared of the masks, but I am never scared. Mum makes usually pumpkin soup, and Dad has never carved a pumpkin.",
     "ok": [
      9,
      22
     ],
     "notes": {
      "4": "*always has* — верно: обычный глагол, наречие перед ним.",
      "18": "*am never* — верно: с am наречие после него.",
      "28": "*has never carved* — верно: наречие между has и вторым глаголом."
     },
     "why": "Ошибки: *always is* → *is always* (после is), *makes usually* → *usually makes* (перед обычным глаголом).",
     "retry": {
      "task": "Нажми на все наречия частоты, которые стоят НЕ на своём месте.",
      "text": "On New Year's Eve we usually stay at home. My grandparents come always to dinner, and Grandma is always happy to see us. Dad has never missed the midnight fireworks, but my baby brother sleeps usually through them!",
      "ok": [
       12,
       35
      ],
      "notes": {
       "5": "*usually stay* — верно: обычный глагол, наречие перед ним.",
       "18": "*is always* — верно: с is наречие после него.",
       "25": "*has never missed* — верно: наречие между has и вторым глаголом."
      },
      "why": "Ошибки: *come always* → *always come*, *sleeps usually* → *usually sleeps* (перед обычным глаголом)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Шкала: always 100%, usually 75%, often 50%, sometimes 25%, never 0%. Место: перед обычным глаголом, после am / is / are, have / has, can.",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Шкала: always 100% — usually 75% — often 50% — sometimes 25% — never 0%. Место — перед обычным глаголом, после be, have / has, can.",
     "rows": [
      {
       "s": "*often* — это чаще, чем *usually*.",
       "ok": false,
       "why": "Наоборот: *usually* — 75%, *often* — 50%. «Обычно» чаще, чем «часто».",
       "brief": "usually (75%) > often (50%)."
      },
      {
       "s": "В предложении «He has never been to a carnival» наречие стоит правильно.",
       "ok": true,
       "why": "Да: наречие стоит между *has* и *been*.",
       "brief": "has + never + been — верно."
      },
      {
       "s": "*sometimes* — примерно 25%.",
       "ok": true,
       "why": "Да, *sometimes* — «иногда», около 25%.",
       "brief": "sometimes ≈ 25%."
      },
      {
       "s": "В предложении «They never are late» наречие стоит правильно.",
       "ok": false,
       "why": "С *are* наречие идёт после него: *They are never late*.",
       "brief": "Правильно: are never."
      },
      {
       "s": "*always* — это 100%, каждый раз.",
       "ok": true,
       "why": "Да, *always* — всегда, без исключений.",
       "brief": "always = 100%."
      }
     ],
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Шкала: always 100% — usually 75% — often 50% — sometimes 25% — never 0%. Место — перед обычным глаголом, после be, have / has, can.",
      "rows": [
       {
        "s": "*usually* — это 75%: почти всегда.",
        "ok": true,
        "why": "Да, *usually* — «обычно», около 75%.",
        "brief": "usually ≈ 75%."
       },
       {
        "s": "*never* — это 0%.",
        "ok": true,
        "why": "Да, *never* — «никогда», ни разу.",
        "brief": "never = 0%."
       },
       {
        "s": "В предложении «We celebrate always his birthday» наречие стоит правильно.",
        "ok": false,
        "why": "С обычным глаголом наречие ставим перед ним: *We always celebrate his birthday*.",
        "brief": "Правильно: always celebrate."
       },
       {
        "s": "*sometimes* — это чаще, чем *often*.",
        "ok": false,
        "why": "Наоборот: *often* — 50%, *sometimes* — 25%.",
        "brief": "often (50%) > sometimes (25%)."
       },
       {
        "s": "В предложении «You can always call me» наречие стоит правильно.",
        "ok": true,
        "why": "Да: с *can* наречие идёт после него, перед глаголом.",
        "brief": "can + always + call — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Наречие — перед обычным глаголом или после am / is / are. *never* уже значит «не».",
   "items": [
    {
     "ru": "Мы никогда не забываем про день рождения бабушки.",
     "words": [
      "we",
      "never",
      "forget",
      "Grandma's",
      "birthday"
     ],
     "answer": "We never forget Grandma's birthday.",
     "why": "*forget* — обычный глагол: наречие перед ним. *never* уже значит «не».",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "*never* уже значит «не» — второе отрицание по-английски не нужно."
     },
     "wrong": [
      {
       "a": "We forget never Grandma's birthday.",
       "why": "Наречие ставим *перед* обычным глаголом: *never forget*."
      }
     ],
     "retry": {
      "ru": "Папа никогда не танцует на свадьбах.",
      "words": [
       "Dad",
       "never",
       "dances",
       "at",
       "weddings"
      ],
      "answer": "Dad never dances at weddings.",
      "why": "*dances* — обычный глагол: наречие перед ним. *never* уже значит «не».",
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "*never* уже значит «не» — второе отрицание по-английски не нужно."
      },
      "wrong": [
       {
        "a": "Dad dances never at weddings.",
        "why": "Наречие ставим *перед* обычным глаголом: *never dances*."
       }
      ]
     }
    },
    {
     "ru": "Моя сестра всегда счастлива на Рождество.",
     "words": [
      "my",
      "sister",
      "is",
      "always",
      "happy",
      "at",
      "Christmas"
     ],
     "answer": "My sister is always happy at Christmas.",
     "why": "С *is* наречие идёт после него: *is always happy*.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "*my sister* — она: *is*, а не *are*."
     },
     "alt": [
      "At Christmas my sister is always happy."
     ],
     "wrong": [
      {
       "a": "My sister always is happy at Christmas.",
       "why": "С *is* наречие ставим *после* него: *is always*."
      }
     ],
     "retry": {
      "ru": "Мои двоюродные братья всегда опаздывают на семейные праздники.",
      "words": [
       "my",
       "cousins",
       "are",
       "always",
       "late",
       "for",
       "family",
       "celebrations"
      ],
      "answer": "My cousins are always late for family celebrations.",
      "why": "С *are* наречие идёт после него: *are always late*.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*my cousins* — их несколько: *are*, а не *is*."
      },
      "wrong": [
       {
        "a": "My cousins always are late for family celebrations.",
        "why": "С *are* наречие ставим *после* него: *are always*."
       }
      ]
     }
    }
   ]
  }
 ]
};
