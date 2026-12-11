/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-adverbs-of-frequency",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: always, usually, often, sometimes, never",
 "video": "10+/10+/Daily Activities. Adverbs of Frequency in Pr.S/Adverbs of frequency+Daily activities.mp4",
 "memo": {
  "rule": "*Как часто?* — always, usually, often, sometimes, never. Ставим их *перед* обычным глаголом, но *после* am / is / are.",
  "table": {
   "title": "Шкала: от «всегда» до «никогда»",
   "head": [
    "Слово",
    "Как часто",
    "Пример"
   ],
   "rows": [
    [
     "{g:always}",
     "100%\nвсегда",
     "Jo {g:always} walks to school.\nДжо всегда ходит в школу пешком."
    ],
    [
     "{g:usually}",
     "75%\nобычно",
     "I {g:usually} get up at seven.\nЯ обычно встаю в семь."
    ],
    [
     "{o:often}",
     "50%\nчасто",
     "We {o:often} go to the cinema.\nМы часто ходим в кино."
    ],
    [
     "{o:sometimes}",
     "25%\nиногда",
     "Dad {o:sometimes} cooks dinner.\nПапа иногда готовит ужин."
    ],
    [
     "{r:never}",
     "0%\nникогда",
     "Tom {r:never} eats fast food.\nТом никогда не ест фастфуд."
    ]
   ]
  },
  "tables": [
   {
    "title": "Куда ставить",
    "head": [
     "",
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "Обычный глагол",
      "кто + {p:как часто}\n+ {b:глагол}",
      "She {p:often} {b:plays} tennis.\nОна часто играет в теннис."
     ],
     [
      "am / is / are",
      "кто + {b:am / is / are}\n+ {p:как часто}",
      "He {b:is} {p:never} late.\nОн никогда не опаздывает."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She plays often tennis.",
    "good": "She often plays tennis.",
    "why": "Наречие — *перед* обычным глаголом."
   },
   {
    "bad": "He never is late.",
    "good": "He is never late.",
    "why": "С am / is / are — *после* них."
   },
   {
    "bad": "I don't never go out on Mondays.",
    "good": "I never go out on Mondays.",
    "why": "*never* уже значит «не»: второе «не» не нужно."
   }
  ],
  "remember": "*never* = «никогда не». I *never* watch horror films — Я никогда *не* смотрю ужастики. Никакого don't!",
  "examples": [
   {
    "en": "My brother always plays computer games after school.",
    "ru": "Мой брат всегда играет в компьютерные игры после школы."
   },
   {
    "en": "Sarah is usually very cheerful.",
    "ru": "Сара обычно очень весёлая."
   },
   {
    "en": "We often go to the cinema at the weekend.",
    "ru": "Мы часто ходим в кино по выходным."
   },
   {
    "en": "They never go out on Mondays.",
    "ru": "Они никогда не выходят из дома по понедельникам."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как часто?",
   "say": "Посмотри на проценты в скобках и выбери подходящее слово.",
   "hint": "Шкала: *always* 100% · *usually* 75% · *often* 50% · *sometimes* 25% · *never* 0%.",
   "items": [
    {
     "q": "(100%) Mark ___ walks his dog before breakfast.",
     "opts": [
      {
       "t": "always",
       "ok": true,
       "why": "100% — *always*, «всегда»."
      },
      {
       "t": "usually",
       "why": "*usually* — «обычно», примерно 75%. Для 100% нужно *always*."
      },
      {
       "t": "never",
       "why": "*never* — 0%, «никогда». А здесь 100%: *always*."
      }
     ],
     "retry": {
      "q": "(100%) Anna ___ texts her best friend before bed.",
      "opts": [
       {
        "t": "always",
        "ok": true,
        "why": "100% — *always*, «всегда»."
       },
       {
        "t": "often",
        "why": "*often* — «часто», примерно 50%. Для 100% нужно *always*."
       },
       {
        "t": "sometimes",
        "why": "*sometimes* — «иногда», примерно 25%. Для 100% нужно *always*."
       }
      ]
     }
    },
    {
     "q": "(25%) We ___ go rollerblading in the park.",
     "opts": [
      {
       "t": "sometimes",
       "ok": true,
       "why": "25% — *sometimes*, «иногда»."
      },
      {
       "t": "often",
       "why": "*often* — «часто», это около 50%. 25% — *sometimes*."
      },
      {
       "t": "usually",
       "why": "*usually* — «обычно», около 75%. 25% — *sometimes*."
      }
     ],
     "retry": {
      "q": "(25%) My dad ___ cooks dinner on Sundays.",
      "opts": [
       {
        "t": "sometimes",
        "ok": true,
        "why": "25% — *sometimes*, «иногда»."
       },
       {
        "t": "usually",
        "why": "*usually* — «обычно», около 75%. 25% — *sometimes*."
       },
       {
        "t": "always",
        "why": "*always* — 100%, «всегда». 25% — *sometimes*."
       }
      ]
     }
    },
    {
     "q": "(0%) Tom ___ plays computer games on school nights.",
     "opts": [
      {
       "t": "never",
       "ok": true,
       "why": "0% — *never*, «никогда»."
      },
      {
       "t": "sometimes",
       "why": "*sometimes* — «иногда», 25%. А здесь 0%: *never*."
      },
      {
       "t": "doesn't never",
       "why": "*never* уже значит «никогда не». Второе «не» (doesn't) — ошибка: Tom *never plays*."
      }
     ],
     "retry": {
      "q": "(0%) Emma ___ eats fast food.",
      "opts": [
       {
        "t": "never",
        "ok": true,
        "why": "0% — *never*, «никогда»."
       },
       {
        "t": "often",
        "why": "*often* — «часто», 50%. А здесь 0%: *never*."
       },
       {
        "t": "doesn't never",
        "why": "*never* уже значит «никогда не». Второе «не» (doesn't) — ошибка: Emma *never eats*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как часто они ходят в спортзал?",
   "say": "Слева — факты, справа — вывод. Подбери пару по частоте.",
   "hint": "Шкала: *always* 100% · *usually* 75% · *often* 50% · *sometimes* 25% · *never* 0%. «Каждый день» — 100%, «совсем не» — 0%.",
   "items": [
    {
     "pairs": [
      {
       "l": "Tom goes to the gym seven days a week.",
       "r": "He always goes to the gym.",
       "why": "Каждый день без исключений — 100%: *always*."
      },
      {
       "l": "Nick goes to the gym five or six days a week.",
       "r": "He usually goes to the gym.",
       "why": "Почти каждый день — около 75%: *usually*."
      },
      {
       "l": "Paul goes to the gym three or four days a week.",
       "r": "He often goes to the gym.",
       "why": "Примерно через день — около 50%: *often*."
      },
      {
       "l": "Alex goes to the gym once or twice a month.",
       "r": "He sometimes goes to the gym.",
       "why": "Время от времени — около 25%: *sometimes*."
      },
      {
       "l": "Dan doesn't like sport and doesn't go to the gym at all.",
       "r": "He never goes to the gym.",
       "why": "Совсем не ходит — 0%: *never*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia goes swimming every day.",
        "r": "She always goes swimming.",
        "why": "Каждый день — 100%: *always*."
       },
       {
        "l": "Zoe goes swimming on most days.",
        "r": "She usually goes swimming.",
        "why": "Почти каждый день — около 75%: *usually*."
       },
       {
        "l": "Kate goes swimming about three times a week.",
        "r": "She often goes swimming.",
        "why": "Примерно через день — около 50%: *often*."
       },
       {
        "l": "Lucy goes swimming now and then.",
        "r": "She sometimes goes swimming.",
        "why": "Время от времени — около 25%: *sometimes*."
       },
       {
        "l": "Ann hates water and doesn't go swimming at all.",
        "r": "She never goes swimming.",
        "why": "Совсем не ходит — 0%: *never*."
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
   "hint": "Наречие частоты — *перед* обычным глаголом, но *после* am / is / are.",
   "items": [
    {
     "ru": "Мой брат обычно играет в компьютерные игры после школы.",
     "words": [
      "my",
      "brother",
      "usually",
      "plays",
      "computer",
      "games",
      "after",
      "school"
     ],
     "extra": [
      "play"
     ],
     "answer": "My brother usually plays computer games after school.",
     "alt": [
      "Usually my brother plays computer games after school.",
      "After school my brother usually plays computer games."
     ],
     "why": "*usually* стоит перед обычным глаголом *plays*.",
     "extraWhy": {
      "play": "my brother — это he, поэтому *plays* с -s, а не play."
     },
     "wrong": [
      {
       "a": "My brother plays usually computer games after school.",
       "why": "Наречие не ставим после обычного глагола: *usually plays*."
      }
     ],
     "other": "Порядок: кто + как часто + глагол + остальное.",
     "retry": {
      "ru": "Мои друзья часто ходят в кино по выходным.",
      "words": [
       "my",
       "friends",
       "often",
       "go",
       "to",
       "the",
       "cinema",
       "at",
       "the",
       "weekend"
      ],
      "extra": [
       "goes"
      ],
      "answer": "My friends often go to the cinema at the weekend.",
      "alt": [
       "At the weekend my friends often go to the cinema."
      ],
      "why": "*often* стоит перед обычным глаголом *go*.",
      "extraWhy": {
       "goes": "*goes* — для he / she / it. My friends — это they: *go*."
      },
      "wrong": [
       {
        "a": "My friends go often to the cinema at the weekend.",
        "why": "Наречие не ставим после обычного глагола: *often go*."
       }
      ],
      "other": "Порядок: кто + как часто + глагол + остальное."
     }
    },
    {
     "ru": "Джек никогда не опаздывает в школу.",
     "words": [
      "Jack",
      "is",
      "never",
      "late",
      "for",
      "school"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "Jack is never late for school.",
     "why": "Здесь есть *is* — наречие стоит после него: *is never*.",
     "extraWhy": {
      "doesn't": "*never* уже значит «никогда не» — doesn't не нужен."
     },
     "wrong": [
      {
       "a": "Jack never is late for school.",
       "why": "С is наречие стоит *после*: Jack *is never* late."
      }
     ],
     "other": "Порядок: кто + am / is / are + как часто + остальное.",
     "retry": {
      "ru": "Моя сестра утром всегда в хорошем настроении.",
      "words": [
       "my",
       "sister",
       "is",
       "always",
       "in",
       "a",
       "good",
       "mood",
       "in",
       "the",
       "morning"
      ],
      "extra": [
       "be"
      ],
      "answer": "My sister is always in a good mood in the morning.",
      "alt": [
       "In the morning my sister is always in a good mood."
      ],
      "why": "Здесь есть *is* — наречие стоит после него: *is always*.",
      "extraWhy": {
       "be": "*be* — начальная форма. My sister — это she: *is*."
      },
      "wrong": [
       {
        "a": "My sister always is in a good mood in the morning.",
        "why": "С is наречие стоит *после*: *is always*."
       }
      ],
      "other": "Порядок: кто + am / is / are + как часто + остальное."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли стоит наречие?",
   "say": "Ребята пишут о себе в школьном блоге. Проверь каждое предложение.",
   "hint": "Обычный глагол — наречие *перед* ним. am / is / are — наречие *после*.",
   "items": [
    {
     "q": "Наречие частоты стоит на своём месте?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I always am late for my piano lessons.",
       "ok": false,
       "why": "С am наречие ставим *после*: I *am always* late.",
       "brief": "Нужно: I am always late."
      },
      {
       "s": "My cousin often visits us at the weekend.",
       "ok": true,
       "why": "visits — обычный глагол, *often* стоит перед ним — верно.",
       "brief": "often перед visits — верно."
      },
      {
       "s": "We go sometimes hiking in the mountains.",
       "ok": false,
       "why": "Наречие ставим *перед* обычным глаголом: We *sometimes go* hiking.",
       "brief": "Нужно: We sometimes go."
      },
      {
       "s": "Our teacher is usually very patient.",
       "ok": true,
       "why": "*usually* после is — верно.",
       "brief": "is usually — верно."
      },
      {
       "s": "Lisa never wears jeans to school.",
       "ok": true,
       "why": "*never* перед обычным глаголом wears — верно.",
       "brief": "never wears — верно."
      },
      {
       "s": "They play never football in winter.",
       "ok": false,
       "why": "Наречие ставим *перед* обычным глаголом: They *never play* football.",
       "brief": "Нужно: They never play."
      }
     ],
     "why": "Перед обычным глаголом: often visits, never wears. После am / is / are: is usually, am always.",
     "retry": {
      "q": "Наречие частоты стоит на своём месте?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My grandma always is happy to see me.",
        "ok": false,
        "why": "С is наречие ставим *после*: My grandma *is always* happy.",
        "brief": "Нужно: is always."
       },
       {
        "s": "Peter usually walks to school.",
        "ok": true,
        "why": "*usually* перед обычным глаголом walks — верно.",
        "brief": "usually walks — верно."
       },
       {
        "s": "I check often my messages in the morning.",
        "ok": false,
        "why": "Наречие ставим *перед* обычным глаголом: I *often check* my messages.",
        "brief": "Нужно: I often check."
       },
       {
        "s": "Jane is never bored at the weekend.",
        "ok": true,
        "why": "*never* после is — верно.",
        "brief": "is never — верно."
       },
       {
        "s": "We sometimes knit scarves for our family.",
        "ok": true,
        "why": "*sometimes* перед обычным глаголом knit — верно.",
        "brief": "sometimes knit — верно."
       },
       {
        "s": "My parents watch never horror films.",
        "ok": false,
        "why": "Наречие ставим *перед* обычным глаголом: My parents *never watch*.",
        "brief": "Нужно: never watch."
       }
      ],
      "why": "Перед обычным глаголом: usually walks, sometimes knit. После am / is / are: is never, is always."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши наречие",
   "say": "Посмотри на проценты и впиши одно слово.",
   "hint": "Шкала: *always* 100% · *usually* 75% · *often* 50% · *sometimes* 25% · *never* 0%.",
   "items": [
    {
     "q": "(75%) On Saturdays I ___ get up at ten.",
     "answers": [
      "usually"
     ],
     "why": "75% — *usually*, «обычно».",
     "wrong": [
      {
       "a": [
        "often"
       ],
       "why": "*often* — около 50%. 75% — *usually*."
      },
      {
       "a": [
        "always"
       ],
       "why": "*always* — 100%. 75% — *usually*."
      },
      {
       "a": [
        "sometimes"
       ],
       "why": "*sometimes* — около 25%. 75% — *usually*."
      }
     ],
     "other": "Нужно одно слово со шкалы: always, usually, often, sometimes, never.",
     "retry": {
      "q": "(75%) My mum ___ drinks coffee in the morning.",
      "answers": [
       "usually"
      ],
      "why": "75% — *usually*, «обычно».",
      "wrong": [
       {
        "a": [
         "often"
        ],
        "why": "*often* — около 50%. 75% — *usually*."
       },
       {
        "a": [
         "always"
        ],
        "why": "*always* — 100%. 75% — *usually*."
       },
       {
        "a": [
         "sometimes"
        ],
        "why": "*sometimes* — около 25%. 75% — *usually*."
       }
      ],
      "other": "Нужно одно слово со шкалы: always, usually, often, sometimes, never."
     }
    },
    {
     "q": "(50%) Chris ___ helps his grandparents in the garden.",
     "answers": [
      "often"
     ],
     "why": "50% — *often*, «часто».",
     "wrong": [
      {
       "a": [
        "usually"
       ],
       "why": "*usually* — около 75%. 50% — *often*."
      },
      {
       "a": [
        "sometimes"
       ],
       "why": "*sometimes* — около 25%. 50% — *often*."
      },
      {
       "a": [
        "always"
       ],
       "why": "*always* — 100%. 50% — *often*."
      }
     ],
     "other": "Нужно одно слово со шкалы: always, usually, often, sometimes, never.",
     "retry": {
      "q": "(50%) We ___ chat online in the evening.",
      "answers": [
       "often"
      ],
      "why": "50% — *often*, «часто».",
      "wrong": [
       {
        "a": [
         "usually"
        ],
        "why": "*usually* — около 75%. 50% — *often*."
       },
       {
        "a": [
         "sometimes"
        ],
        "why": "*sometimes* — около 25%. 50% — *often*."
       },
       {
        "a": [
         "always"
        ],
        "why": "*always* — 100%. 50% — *often*."
       }
      ],
      "other": "Нужно одно слово со шкалы: always, usually, often, sometimes, never."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Анкета для школьного журнала",
   "hint": "Подумай, *как часто* (по смыслу ответа), и проверь место: перед обычным глаголом, после am / is / are.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт заполняет с Беном анкету для школьного журнала о свободном времени.",
     "lines": [
      {
       "who": 0,
       "t": "So, Ben, how often do you play computer games?"
      },
      {
       "who": 1,
       "t": "Every day after school. I ___ play for an hour.",
       "opts": [
        {
         "t": "always",
         "ok": true,
         "why": "Каждый день — 100%: *always*."
        },
        {
         "t": "never",
         "why": "*never* — 0%. Но Бен играет каждый день: *always*."
        },
        {
         "t": "sometimes",
         "why": "*sometimes* — «иногда», 25%. Каждый день — *always*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about sport?"
      },
      {
       "who": 1,
       "t": "Football. We ___ on Saturdays, but when it rains, we stay at home.",
       "opts": [
        {
         "t": "usually play",
         "ok": true,
         "why": "Почти всегда, но не всегда — *usually* (75%), и стоит перед глаголом."
        },
        {
         "t": "play usually",
         "why": "Наречие ставим *перед* обычным глаголом: *usually play*."
        },
        {
         "t": "always play",
         "why": "В дождь они дома — значит, не 100%. Нужно *usually*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you like reading?"
      },
      {
       "who": 1,
       "t": "Not really. I ___ bored when I read!",
       "opts": [
        {
         "t": "am always",
         "ok": true,
         "why": "С am наречие стоит *после*: I *am always* bored."
        },
        {
         "t": "always am",
         "why": "Наречие ставим *после* am: *am always*."
        },
        {
         "t": "always",
         "why": "Без am нельзя: bored — «скучающий», нужно *I am always bored*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! And how often are you late for school?"
      },
      {
       "who": 1,
       "t": "Me? I ___ late!",
       "opts": [
        {
         "t": "am never",
         "ok": true,
         "why": "С am наречие стоит после: *am never*. never уже значит «не»."
        },
        {
         "t": "never am",
         "why": "Наречие ставим *после* am: *am never*."
        },
        {
         "t": "am not never",
         "why": "*never* уже значит «никогда не» — not лишнее: *am never*."
        }
       ]
      }
     ],
     "why": "Смысл: каждый день — always, почти всегда — usually, 0% — never. Место: перед обычным глаголом, после am / is / are.",
     "retry": {
      "names": [
       "Anna",
       "Leo"
      ],
      "scene": "Анна берёт у Лео интервью для школьной газеты о его хобби.",
      "lines": [
       {
        "who": 0,
        "t": "Leo, you love music, right?"
       },
       {
        "who": 1,
        "t": "Yes! I ___ the guitar every evening, no matter what.",
        "opts": [
         {
          "t": "always play",
          "ok": true,
          "why": "Каждый вечер без исключений — *always*, и стоит перед глаголом."
         },
         {
          "t": "play always",
          "why": "Наречие ставим *перед* обычным глаголом: *always play*."
         },
         {
          "t": "sometimes play",
          "why": "*sometimes* — «иногда». А Лео играет каждый вечер: *always*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you play in a band?"
       },
       {
        "who": 1,
        "t": "Yes, we ___ on Fridays — but not every Friday.",
        "opts": [
         {
          "t": "usually practise",
          "ok": true,
          "why": "Почти всегда, но не всегда — *usually*, и стоит перед глаголом."
         },
         {
          "t": "practise usually",
          "why": "Наречие ставим *перед* обычным глаголом: *usually practise*."
         },
         {
          "t": "never practise",
          "why": "*never* — 0%. А они репетируют почти каждую пятницу: *usually*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are you nervous before concerts?"
       },
       {
        "who": 1,
        "t": "No, I ___ nervous. I love it!",
        "opts": [
         {
          "t": "am never",
          "ok": true,
          "why": "С am наречие стоит после: *am never*."
         },
         {
          "t": "never am",
          "why": "Наречие ставим *после* am: *am never*."
         },
         {
          "t": "am not never",
          "why": "*never* уже значит «никогда не» — not лишнее: *am never*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And after concerts?"
       },
       {
        "who": 1,
        "t": "I ___ tired, but happy!",
        "opts": [
         {
          "t": "am always",
          "ok": true,
          "why": "С am наречие стоит *после*: *am always*."
         },
         {
          "t": "always am",
          "why": "Наречие ставим *после* am: *am always*."
         },
         {
          "t": "always",
          "why": "Без am нельзя: tired — «уставший», нужно *I am always tired*."
         }
        ]
       }
      ],
      "why": "Смысл: каждый вечер — always, почти всегда — usually, 0% — never. Место: перед обычным глаголом, после am / is / are."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Куда встанет наречие?",
   "say": "Наречие в скобках встанет перед глаголом или после am / is / are? Разложи предложения.",
   "hint": "Ищи в предложении am / is / are. Есть — наречие после них. Нет — перед обычным глаголом.",
   "items": [
    {
     "cols": [
      "Перед глаголом (she often plays)",
      "После am / is / are (she is often)"
     ],
     "why": "Если есть am / is / are — наречие после них. Если нет — перед обычным глаголом.",
     "cards": [
      {
       "t": "My dad cooks dinner on Sundays. (always)",
       "c": 0,
       "why": "cooks — обычный глагол: My dad *always cooks*."
      },
      {
       "t": "Our cat is hungry in the morning. (always)",
       "c": 1,
       "why": "Есть is: Our cat *is always* hungry."
      },
      {
       "t": "We go rollerblading in the park. (sometimes)",
       "c": 0,
       "why": "go — обычный глагол: We *sometimes go*."
      },
      {
       "t": "I am tired after PE lessons. (often)",
       "c": 1,
       "why": "Есть am: I *am often* tired."
      },
      {
       "t": "Mike forgets his keys. (often)",
       "c": 0,
       "why": "forgets — обычный глагол: Mike *often forgets*."
      },
      {
       "t": "My friends are ready to help. (usually)",
       "c": 1,
       "why": "Есть are: My friends *are usually* ready to help."
      }
     ],
     "retry": {
      "cols": [
       "Перед глаголом (she often plays)",
       "После am / is / are (she is often)"
      ],
      "why": "Если есть am / is / are — наречие после них. Если нет — перед обычным глаголом.",
      "cards": [
       {
        "t": "My aunt bakes cakes for our birthdays. (always)",
        "c": 0,
        "why": "bakes — обычный глагол: My aunt *always bakes*."
       },
       {
        "t": "The library is quiet in the afternoon. (usually)",
        "c": 1,
        "why": "Есть is: The library *is usually* quiet."
       },
       {
        "t": "I chat with my friends online. (often)",
        "c": 0,
        "why": "chat — обычный глагол: I *often chat*."
       },
       {
        "t": "We are busy on Mondays. (always)",
        "c": 1,
        "why": "Есть are: We *are always* busy."
       },
       {
        "t": "Jim borrows my bike. (sometimes)",
        "c": 0,
        "why": "borrows — обычный глагол: Jim *sometimes borrows*."
       },
       {
        "t": "I am bored at my cousin's parties. (never)",
        "c": 1,
        "why": "Есть am: I *am never* bored."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди наречия не на своём месте",
   "hint": "Проверь каждое наречие: перед обычным глаголом? после am / is / are?",
   "items": [
    {
     "task": "Нажми на все наречия частоты, которые стоят НЕ на своём месте.",
     "text": "My best friend Lucy is always cheerful. She often helps me with my homework. She plays usually tennis on Sundays. We sometimes go to the cinema together. Lucy is late never!",
     "ok": [
      16,
      30
     ],
     "notes": {
      "5": "Здесь всё верно: *is always* — после is.",
      "8": "Верно: *often* перед обычным глаголом helps.",
      "16": "Ошибка: наречие перед обычным глаголом — She *usually plays* tennis.",
      "21": "Верно: *sometimes* перед обычным глаголом go.",
      "30": "Ошибка: с is наречие сразу после него — Lucy *is never* late!"
     },
     "why": "Наречие частоты: перед обычным глаголом (often helps), но после am / is / are (is always).",
     "retry": {
      "task": "Нажми на все наречия частоты, которые стоят НЕ на своём месте.",
      "text": "My cousin Dan usually is busy at the weekend. He always plays football on Saturdays. On Sundays he visits often his grandma. He is never bored. He sometimes knits scarves!",
      "ok": [
       3,
       19
      ],
      "notes": {
       "3": "Ошибка: с is наречие *после* него — Dan *is usually* busy.",
       "10": "Верно: *always* перед обычным глаголом plays.",
       "19": "Ошибка: наречие перед обычным глаголом — he *often visits* his grandma.",
       "24": "Верно: *is never* — после is.",
       "27": "Верно: *sometimes* перед обычным глаголом knits."
      },
      "why": "Наречие частоты: перед обычным глаголом (always plays), но после am / is / are (is never)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Перепиши предложение целиком, поставив наречие из скобок на место.",
   "hint": "Найди глагол. Обычный глагол — наречие перед ним; am / is / are — после.",
   "items": [
    {
     "src": "Sam plays the guitar in the evenings. (often)",
     "task": "Перепиши, поставив *often* на место.",
     "answers": [
      "Sam often plays the guitar in the evenings."
     ],
     "why": "plays — обычный глагол, *often* встаёт перед ним.",
     "wrong": [
      {
       "a": [
        "Sam plays often the guitar in the evenings.",
        "Sam plays the guitar often in the evenings."
       ],
       "why": "Наречие ставим *перед* обычным глаголом: Sam *often plays*."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are.",
     "retry": {
      "src": "My grandparents go for a walk after lunch. (usually)",
      "task": "Перепиши, поставив *usually* на место.",
      "answers": [
       "My grandparents usually go for a walk after lunch.",
       "Usually my grandparents go for a walk after lunch."
      ],
      "why": "go — обычный глагол, *usually* встаёт перед ним.",
      "wrong": [
       {
        "a": [
         "My grandparents go usually for a walk after lunch.",
         "My grandparents go for a walk usually after lunch."
        ],
        "why": "Наречие ставим *перед* обычным глаголом: *usually go*."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are."
     }
    },
    {
     "src": "Our English teacher is in a good mood. (always)",
     "task": "Перепиши, поставив *always* на место.",
     "answers": [
      "Our English teacher is always in a good mood."
     ],
     "why": "Есть is — *always* встаёт после него.",
     "wrong": [
      {
       "a": [
        "Our English teacher always is in a good mood."
       ],
       "why": "С is наречие ставим *после*: *is always*."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are.",
     "retry": {
      "src": "My little brother is noisy in the morning. (never)",
      "task": "Перепиши, поставив *never* на место.",
      "answers": [
       "My little brother is never noisy in the morning."
      ],
      "why": "Есть is — *never* встаёт после него.",
      "wrong": [
       {
        "a": [
         "My little brother never is noisy in the morning."
        ],
        "why": "С is наречие ставим *после*: *is never*."
       },
       {
        "a": [
         "My little brother isn't never noisy in the morning.",
         "My little brother is not never noisy in the morning."
        ],
        "why": "*never* уже значит «никогда не» — not лишнее: *is never*."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Перед обычным глаголом, после am / is / are.",
   "items": [
    {
     "q": "В четырёх предложениях наречие стоит правильно, в одном — нет. Найди его.",
     "cards": [
      {
       "t": "Tom always tells the truth.",
       "why": "Верно: *always* перед обычным глаголом tells."
      },
      {
       "t": "Mary is usually honest with her friends.",
       "why": "Верно: *is usually* — после is."
      },
      {
       "t": "We often hang out at the shopping centre.",
       "why": "Верно: *often* перед обычным глаголом hang out."
      },
      {
       "t": "My brother is never selfish.",
       "why": "Верно: *is never* — после is."
      },
      {
       "t": "Jenny shares sometimes her sweets with me.",
       "ok": true,
       "why": "Ошибка: наречие перед обычным глаголом — Jenny *sometimes shares* her sweets."
      }
     ],
     "why": "Наречие частоты: перед обычным глаголом (always tells), после am / is / are (is usually).",
     "retry": {
      "q": "В четырёх предложениях наречие стоит правильно, в одном — нет. Найди его.",
      "cards": [
       {
        "t": "My friends are always loyal.",
        "why": "Верно: *are always* — после are."
       },
       {
        "t": "Ann often borrows my clothes.",
        "why": "Верно: *often* перед обычным глаголом borrows."
       },
       {
        "t": "I usually am patient with my little sister.",
        "ok": true,
        "why": "Ошибка: с am наречие стоит *после* — I *am usually* patient."
       },
       {
        "t": "Joe never shouts at people.",
        "why": "Верно: *never* перед обычным глаголом shouts."
       },
       {
        "t": "We sometimes argue, but we make up quickly.",
        "why": "Верно: *sometimes* перед обычным глаголом argue."
       }
      ],
      "why": "Наречие частоты: перед обычным глаголом (often borrows), после am / is / are (are always)."
     }
    }
   ]
  }
 ]
};
