/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-adverbs-of-frequency",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: always 100% … never 0%",
 "memo": {
  "rule": "always, usually, often, sometimes, never отвечают на вопрос «как часто?». Ставим их *перед глаголом*, но *после* am / is / are и после can, will, have, don't.",
  "table": {
   "head": [
    "Слово",
    "Как часто",
    "Перевод"
   ],
   "rows": [
    [
     "{g:always}",
     "100%",
     "всегда"
    ],
    [
     "{g:usually}",
     "75%",
     "обычно"
    ],
    [
     "{g:often}",
     "50%",
     "часто"
    ],
    [
     "{g:sometimes}",
     "25%",
     "иногда"
    ],
    [
     "{r:never}",
     "0%",
     "никогда"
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
      "{g:often} + глагол",
      "They {g:never} go out on Mondays.\nПо понедельникам они никуда не ходят."
     ],
     [
      "am / is / are",
      "{b:is} + {g:always}",
      "She {b:is} {g:always} late.\nОна всегда опаздывает."
     ],
     [
      "can, will, have, don't",
      "{b:can} + {g:never} + глагол",
      "I {b:can} {g:never} find my keys.\nЯ никогда не могу найти ключи."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I go always to bed late.",
    "good": "I always go to bed late.",
    "why": "Перед обычным глаголом: *always go*."
   },
   {
    "bad": "He never is late.",
    "good": "He is never late.",
    "why": "После *is*: is never."
   },
   {
    "bad": "I never can find my keys.",
    "good": "I can never find my keys.",
    "why": "После *can*: can never."
   }
  ],
  "remember": "Наречие — *перед глаголом*, но *после* am / is / are, can, will, have, don't.",
  "note": "*never* уже значит «не»: I never argue — без don't.",
  "examples": [
   {
    "en": "They never go out on Mondays.",
    "ru": "По понедельникам они никуда не ходят."
   },
   {
    "en": "My sister is always ready to help.",
    "ru": "Сестра всегда готова помочь."
   },
   {
    "en": "I can always count on my best friend.",
    "ru": "Я всегда могу положиться на лучшего друга."
   },
   {
    "en": "We don't often argue.",
    "ru": "Мы нечасто ссоримся."
   },
   {
    "en": "Grandma has never missed my birthday.",
    "ru": "Бабушка ни разу не пропустила мой день рождения."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Как часто?",
   "say": "Соедини процент и наречие.",
   "hint": "always 100% · usually 75% · often 50% · sometimes 25% · never 0%.",
   "items": [
    {
     "pairs": [
      {
       "l": "100%",
       "r": "always",
       "why": "always — всегда."
      },
      {
       "l": "75%",
       "r": "usually",
       "why": "usually — обычно."
      },
      {
       "l": "50%",
       "r": "often",
       "why": "often — часто."
      },
      {
       "l": "25%",
       "r": "sometimes",
       "why": "sometimes — иногда."
      },
      {
       "l": "0%",
       "r": "never",
       "why": "never — никогда."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "всегда",
        "r": "always",
        "why": "always — 100%."
       },
       {
        "l": "обычно",
        "r": "usually",
        "why": "usually — 75%."
       },
       {
        "l": "часто",
        "r": "often",
        "why": "often — 50%."
       },
       {
        "l": "иногда",
        "r": "sometimes",
        "why": "sometimes — 25%."
       },
       {
        "l": "никогда",
        "r": "never",
        "why": "never — 0%."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Где наречие?",
   "say": "Выбери правильный вариант.",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "q": "Выбери предложение без ошибки.",
     "opts": [
      {
       "t": "My brother always helps me.",
       "ok": true,
       "why": "Перед обычным глаголом: кто + always + глагол. *always helps*."
      },
      {
       "t": "My brother helps always me.",
       "why": "Наречие не ставим после обычного глагола: *always helps*."
      },
      {
       "t": "My brother always help me.",
       "why": "my brother — он (he): нужен -s, *helps*."
      }
     ],
     "retry": {
      "q": "Выбери предложение без ошибки.",
      "opts": [
       {
        "t": "Lucy usually calls me after school.",
        "ok": true,
        "why": "Перед обычным глаголом: кто + always + глагол. *usually calls*."
       },
       {
        "t": "Lucy calls usually me after school.",
        "why": "Наречие не ставим после обычного глагола: *usually calls*."
       },
       {
        "t": "Lucy usually call me after school.",
        "why": "Lucy — она (she): нужен -s, *calls*."
       }
      ]
     }
    },
    {
     "q": "Our neighbours ___ friendly.",
     "opts": [
      {
       "t": "are always",
       "ok": true,
       "why": "После am / is / are: She is always late. → *are always*."
      },
      {
       "t": "always are",
       "why": "С am / is / are наречие стоит *после*: are always."
      },
      {
       "t": "always",
       "why": "Не хватает are: Our neighbours *are always* friendly."
      }
     ],
     "retry": {
      "q": "My best friend ___ late.",
      "opts": [
       {
        "t": "is never",
        "ok": true,
        "why": "После am / is / are: She is always late. → *is never*."
       },
       {
        "t": "never is",
        "why": "С am / is / are наречие стоит *после*: is never."
       },
       {
        "t": "never",
        "why": "Не хватает is: My best friend *is never* late."
       }
      ]
     }
    },
    {
     "q": "I ___ my cousin's birthday!",
     "opts": [
      {
       "t": "can never remember",
       "ok": true,
       "why": "После can, will, have: I can never remember. → *can never remember*."
      },
      {
       "t": "never can remember",
       "why": "После *can*: can never remember."
      },
      {
       "t": "can remember never",
       "why": "Наречие — перед смысловым глаголом: can never *remember*."
      }
     ],
     "retry": {
      "q": "You ___ your dad for help.",
      "opts": [
       {
        "t": "can always ask",
        "ok": true,
        "why": "После can, will, have: I can never remember. → *can always ask*."
       },
       {
        "t": "always can ask",
        "why": "После *can*: can always ask."
       },
       {
        "t": "can ask always",
        "why": "Наречие — перед смысловым глаголом: can always *ask*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Составь предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "ru": "Мой брат часто опаздывает.",
     "words": [
      "my",
      "brother",
      "is",
      "often",
      "late"
     ],
     "answer": "My brother is often late.",
     "why": "После am / is / are: She is always late. → *is often*.",
     "extra": [
      "never"
     ],
     "extraWhy": {
      "never": "never — «никогда», а нужно «часто» — *often*."
     },
     "retry": {
      "ru": "Мы обычно ужинаем вместе.",
      "words": [
       "we",
       "usually",
       "have",
       "dinner",
       "together"
      ],
      "answer": "We usually have dinner together.",
      "why": "Перед обычным глаголом: кто + always + глагол. *usually have*.",
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "have — обычный глагол, are не нужен."
      },
      "alt": [
       "Usually we have dinner together."
      ]
     }
    },
    {
     "ru": "Я никогда не забуду тот день.",
     "words": [
      "I",
      "will",
      "never",
      "forget",
      "that",
      "day"
     ],
     "answer": "I will never forget that day.",
     "why": "После can, will, have: I can never remember. → *will never forget*.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "never уже значит «не»: don't не нужен."
     },
     "retry": {
      "ru": "Ты всегда можешь мне позвонить.",
      "words": [
       "you",
       "can",
       "always",
       "call",
       "me"
      ],
      "answer": "You can always call me.",
      "why": "После can, will, have: I can never remember. → *can always call*.",
      "extra": [
       "never"
      ],
      "extraWhy": {
       "never": "never — «никогда», а нужно «всегда» — *always*."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Лучшая подруга",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember). always 100% · usually 75% · often 50% · sometimes 25% · never 0%.",
   "items": [
    {
     "names": [
      "Sam",
      "Ella"
     ],
     "scene": "Сэм расспрашивает Эллу о её лучшей подруге Мие.",
     "lines": [
      {
       "who": 0,
       "t": "What's your best friend like?"
      },
      {
       "who": 1,
       "t": "Mia? She's great. She ___ on time.",
       "opts": [
        {
         "t": "is always",
         "ok": true,
         "why": "После am / is / are: She is always late. → *is always*."
        },
        {
         "t": "always is",
         "why": "С is наречие стоит *после*: is always."
        },
        {
         "t": "always",
         "why": "Не хватает is: She *is always* on time."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you two ever argue?"
      },
      {
       "who": 1,
       "t": "We ___ argue — maybe once a month.",
       "opts": [
        {
         "t": "sometimes",
         "ok": true,
         "why": "Раз в месяц — это *sometimes*, «иногда»."
        },
        {
         "t": "never",
         "why": "never — «никогда», а вы ссоритесь раз в месяц: *sometimes*."
        },
        {
         "t": "always",
         "why": "always — «всегда», а раз в месяц — это *sometimes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What do you do together?"
      },
      {
       "who": 1,
       "t": "We ___ to the cinema on Saturdays.",
       "opts": [
        {
         "t": "usually go",
         "ok": true,
         "why": "Перед обычным глаголом: кто + always + глагол. *usually go*."
        },
        {
         "t": "go usually",
         "why": "Наречие — перед обычным глаголом: *usually go*."
        },
        {
         "t": "usually goes",
         "why": "we — без -s: *usually go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sounds like a great friendship!"
      },
      {
       "who": 1,
       "t": "It is. I ___ tell her my secrets.",
       "opts": [
        {
         "t": "can always",
         "ok": true,
         "why": "После can, will, have: I can never remember. → *can always*."
        },
        {
         "t": "always can",
         "why": "После *can*: can always."
        },
        {
         "t": "can never",
         "why": "Дружба отличная — значит, *всегда* могу: can always."
        }
       ]
      }
     ],
     "why": "is always, sometimes, usually go, can always.",
     "retry": {
      "names": [
       "Tom",
       "Grace"
      ],
      "scene": "Том и Грейс говорят о дедушке Грейс.",
      "lines": [
       {
        "who": 0,
        "t": "Your grandad is so funny!"
       },
       {
        "who": 1,
        "t": "Yes, he ___ jokes at dinner.",
        "opts": [
         {
          "t": "always tells",
          "ok": true,
          "why": "Перед обычным глаголом: кто + always + глагол. *always tells*."
         },
         {
          "t": "tells always",
          "why": "Наречие — перед обычным глаголом: *always tells*."
         },
         {
          "t": "always tell",
          "why": "he — нужен -s: *always tells*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is he ever grumpy?"
       },
       {
        "who": 1,
        "t": "No, he ___ grumpy!",
        "opts": [
         {
          "t": "is never",
          "ok": true,
          "why": "После am / is / are: She is always late. → *is never*."
         },
         {
          "t": "never is",
          "why": "С is наречие стоит *после*: is never."
         },
         {
          "t": "never",
          "why": "Не хватает is: he *is never* grumpy."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does he help you with homework?"
       },
       {
        "who": 1,
        "t": "He ___ help me with maths — he's brilliant at it.",
        "opts": [
         {
          "t": "can always",
          "ok": true,
          "why": "После can, will, have: I can never remember. → *can always*."
         },
         {
          "t": "always can",
          "why": "После *can*: can always."
         },
         {
          "t": "can never",
          "why": "Он отлично знает математику — значит, *всегда* может помочь: can always."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you!"
       }
      ],
      "why": "always tells, is never, can always."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Перед или после?",
   "say": "Куда встаёт always / often / never относительно этого слова: перед ним или после?",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "cols": [
      "Наречие ПЕРЕД ним",
      "Наречие ПОСЛЕ него"
     ],
     "cards": [
      {
       "t": "go",
       "c": 0,
       "why": "Обычный глагол: always go."
      },
      {
       "t": "argue",
       "c": 0,
       "why": "Обычный глагол: often argue."
      },
      {
       "t": "help",
       "c": 0,
       "why": "Обычный глагол: always help."
      },
      {
       "t": "forget",
       "c": 0,
       "why": "Обычный глагол: never forget."
      },
      {
       "t": "is",
       "c": 1,
       "why": "После is: is always."
      },
      {
       "t": "are",
       "c": 1,
       "why": "После are: are often."
      },
      {
       "t": "can",
       "c": 1,
       "why": "После can: can never."
      },
      {
       "t": "will",
       "c": 1,
       "why": "После will: will always."
      }
     ],
     "why": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
     "retry": {
      "cols": [
       "Наречие ПЕРЕД ним",
       "Наречие ПОСЛЕ него"
      ],
      "cards": [
       {
        "t": "call",
        "c": 0,
        "why": "Обычный глагол: often call."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "Обычный глагол: usually visit."
       },
       {
        "t": "share",
        "c": 0,
        "why": "Обычный глагол: always share."
       },
       {
        "t": "trust",
        "c": 0,
        "why": "Обычный глагол: always trust."
       },
       {
        "t": "am",
        "c": 1,
        "why": "После am: am never."
       },
       {
        "t": "was",
        "c": 1,
        "why": "После was: was always."
       },
       {
        "t": "must",
        "c": 1,
        "why": "После must: must always."
       },
       {
        "t": "doesn't",
        "c": 1,
        "why": "После doesn't: doesn't often."
       }
      ],
      "why": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши слова из скобок в правильном порядке и в правильной форме.",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "q": "My dad ___ (always / cook) dinner on Sundays.",
     "answers": [
      "always cooks"
     ],
     "why": "Перед обычным глаголом: кто + always + глагол. Dad — he: *always cooks*.",
     "wrong": [
      {
       "a": [
        "cooks always"
       ],
       "why": "Наречие — *перед* обычным глаголом: always cooks."
      },
      {
       "a": [
        "always cook"
       ],
       "why": "my dad — он (he): нужен -s, *always cooks*."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "q": "My aunt ___ (often / visit) us in the summer.",
      "answers": [
       "often visits"
      ],
      "why": "Перед обычным глаголом: кто + always + глагол. my aunt — she: *often visits*.",
      "wrong": [
       {
        "a": [
         "visits often"
        ],
        "why": "Наречие — *перед* обычным глаголом: often visits."
       },
       {
        "a": [
         "often visit"
        ],
        "why": "my aunt — она (she): нужен -s, *often visits*."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    },
    {
     "q": "My little brother ___ (never / be) quiet.",
     "answers": [
      "is never"
     ],
     "why": "После am / is / are: She is always late. → *is never*.",
     "wrong": [
      {
       "a": [
        "never is"
       ],
       "why": "С is наречие стоит *после*: is never."
      },
      {
       "a": [
        "never be"
       ],
       "why": "Нужна форма is: my brother *is never* quiet."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "q": "My parents ___ (usually / be) tired after work.",
      "answers": [
       "are usually"
      ],
      "why": "После am / is / are: She is always late. → *are usually*.",
      "wrong": [
       {
        "a": [
         "usually are"
        ],
        "why": "С are наречие стоит *после*: are usually."
       },
       {
        "a": [
         "is usually"
        ],
        "why": "my parents — они (they): *are usually*."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    },
    {
     "q": "You ___ (always / can / trust) Kate.",
     "answers": [
      "can always trust"
     ],
     "why": "После can, will, have: I can never remember. → *can always trust*.",
     "wrong": [
      {
       "a": [
        "always can trust"
       ],
       "why": "После *can*: can always trust."
      },
      {
       "a": [
        "can trust always"
       ],
       "why": "Наречие — перед смысловым глаголом: can always *trust*."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "q": "I ___ (never / will / forget) your kindness.",
      "answers": [
       "will never forget"
      ],
      "why": "После will: *will never forget*.",
      "wrong": [
       {
        "a": [
         "never will forget"
        ],
        "why": "После *will*: will never forget."
       },
       {
        "a": [
         "will forget never"
        ],
        "why": "Наречие — перед смысловым глаголом: will never *forget*."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Не на месте",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "task": "Нажми на все наречия, которые стоят не на своём месте.",
     "text": "My cousin Jack is a great guy. He always is cheerful, and he never complains. He helps often his mum in the garden. We sometimes play chess, and I never can beat him!",
     "ok": [
      8,
      17,
      29
     ],
     "notes": {
      "8": "Не на месте: после is — *is always cheerful*.",
      "17": "Не на месте: перед глаголом — *often helps*.",
      "29": "Не на месте: после can — *can never beat*.",
      "13": "Верно: перед обычным глаголом — never complains.",
      "24": "Верно: перед обычным глаголом — sometimes play."
     },
     "why": "Правильно: is always cheerful, often helps, can never beat. never complains и sometimes play стоят верно.",
     "retry": {
      "task": "Нажми на все наречия, которые стоят не на своём месте.",
      "text": "My grandparents usually are very busy. Grandma often bakes cakes for the neighbours. Grandad goes always fishing on Sundays, and he never will miss a match on TV.",
      "ok": [
       2,
       15,
       21
      ],
      "notes": {
       "2": "Не на месте: после are — *are usually busy*.",
       "15": "Не на месте: перед глаголом — *always goes*.",
       "21": "Не на месте: после will — *will never miss*.",
       "7": "Верно: перед обычным глаголом — often bakes."
      },
      "why": "Правильно: are usually busy, always goes, will never miss. often bakes стоит верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь наречие",
   "say": "Вставь наречие из скобок на его место. Остальное не меняй.",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "src": "My best friend tells me the truth. (always)",
     "task": "Перепиши с always.",
     "answers": [
      "My best friend always tells me the truth."
     ],
     "why": "Перед обычным глаголом: кто + always + глагол. *always tells*.",
     "wrong": [
      {
       "a": [
        "My best friend tells always me the truth.",
        "My best friend tells me always the truth."
       ],
       "why": "Наречие — *перед* обычным глаголом: always tells."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "src": "My uncle forgets my name. (often)",
      "task": "Перепиши с often.",
      "answers": [
       "My uncle often forgets my name."
      ],
      "why": "Перед обычным глаголом: кто + always + глагол. *often forgets*.",
      "wrong": [
       {
        "a": [
         "My uncle forgets often my name."
        ],
        "why": "Наречие — *перед* обычным глаголом: often forgets."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    },
    {
     "src": "My sister is in a good mood. (usually)",
     "task": "Перепиши с usually.",
     "answers": [
      "My sister is usually in a good mood."
     ],
     "why": "После am / is / are: She is always late. → *is usually*.",
     "wrong": [
      {
       "a": [
        "My sister usually is in a good mood."
       ],
       "why": "С is наречие стоит *после*: is usually."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "src": "Our teacher is late. (never)",
      "task": "Перепиши с never.",
      "answers": [
       "Our teacher is never late."
      ],
      "why": "После am / is / are: She is always late. → *is never*.",
      "wrong": [
       {
        "a": [
         "Our teacher never is late."
        ],
        "why": "С is наречие стоит *после*: is never."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    },
    {
     "src": "I can count on my friends. (always)",
     "task": "Перепиши с always.",
     "answers": [
      "I can always count on my friends."
     ],
     "why": "После can, will, have: I can never remember. → *can always count*.",
     "wrong": [
      {
       "a": [
        "I always can count on my friends."
       ],
       "why": "После *can*: can always count."
      }
     ],
     "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will.",
     "retry": {
      "src": "We will forget this holiday. (never)",
      "task": "Перепиши с never.",
      "answers": [
       "We will never forget this holiday."
      ],
      "why": "После will: *will never forget*.",
      "wrong": [
       {
        "a": [
         "We never will forget this holiday."
        ],
        "why": "После *will*: will never forget."
       }
      ],
      "other": "Наречие — перед обычным глаголом, но после am / is / are, can, will."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Наречие стоит верно, но в каждом предложении есть одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "Наречие между he / she и глаголом не отменяет -s: she always goes.",
   "items": [
    {
     "s": "My brother often forget his keys.",
     "bad": 3,
     "fix": [
      "forgets"
     ],
     "why": "my brother — он (he): *often forgets*.",
     "pick": {
      "2": "often стоит верно — перед глаголом. Ошибка в глаголе."
     },
     "retry": {
      "s": "Our dog always sleep on my bed.",
      "bad": 3,
      "fix": [
       "sleeps"
      ],
      "why": "our dog — оно (it): *always sleeps*.",
      "pick": {
       "2": "always стоит верно — перед глаголом. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "My sister never watch horror films.",
     "bad": 3,
     "fix": [
      "watches"
     ],
     "why": "my sister — она (she); после -ch → *never watches*.",
     "wrong": [
      {
       "a": [
        "watchs"
       ],
       "why": "После -ch пишем -es: *watches*."
      }
     ],
     "pick": {
      "2": "never стоит верно — перед глаголом. Ошибка в глаголе."
     },
     "retry": {
      "s": "Grandad usually fix my bike.",
      "bad": 2,
      "fix": [
       "fixes"
      ],
      "why": "Grandad — он (he); после -x → *usually fixes*.",
      "wrong": [
       {
        "a": [
         "fixs"
        ],
        "why": "После -x пишем -es: *fixes*."
       }
      ],
      "pick": {
       "1": "usually стоит верно — перед глаголом. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь, на месте ли наречие.",
   "hint": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
   "items": [
    {
     "q": "Предложение составлено правильно?",
     "rows": [
      {
       "s": "My mum always is busy.",
       "ok": false,
       "why": "После is: *My mum is always busy*.",
       "brief": "Нужно: is always."
      },
      {
       "s": "We usually have pizza on Fridays.",
       "ok": true,
       "why": "Перед обычным глаголом: usually have. Верно.",
       "brief": "Верно."
      },
      {
       "s": "I can never find my phone.",
       "ok": true,
       "why": "После can: can never find. Верно.",
       "brief": "Верно."
      },
      {
       "s": "He goes often to the park.",
       "ok": false,
       "why": "Перед обычным глаголом: *He often goes*.",
       "brief": "Нужно: often goes."
      },
      {
       "s": "They are sometimes late.",
       "ok": true,
       "why": "После are: are sometimes. Верно.",
       "brief": "Верно."
      },
      {
       "s": "I never will tell anyone your secret.",
       "ok": false,
       "why": "После will: *I will never tell*.",
       "brief": "Нужно: will never."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember).",
     "retry": {
      "q": "Предложение составлено правильно?",
      "rows": [
       {
        "s": "My friends are always kind to me.",
        "ok": true,
        "why": "После are: are always. Верно.",
        "brief": "Верно."
       },
       {
        "s": "She sometimes forgets her homework.",
        "ok": true,
        "why": "Перед обычным глаголом: sometimes forgets. Верно.",
        "brief": "Верно."
       },
       {
        "s": "I always can count on my sister.",
        "ok": false,
        "why": "После can: *I can always count*.",
        "brief": "Нужно: can always."
       },
       {
        "s": "Our cat is never hungry.",
        "ok": true,
        "why": "После is: is never. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Dad cooks usually dinner.",
        "ok": false,
        "why": "Перед обычным глаголом: *Dad usually cooks*.",
        "brief": "Нужно: usually cooks."
       },
       {
        "s": "We will always be friends.",
        "ok": true,
        "why": "После will: will always be. Верно.",
        "brief": "Верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Наречие — *перед* обычным глаголом (I always help), но *после* am / is / are (she is always late) и после can, will, have, don't (I can never remember)."
     }
    }
   ]
  }
 ]
};
