/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-adverbs-of-frequency-aux",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Adverbs of frequency",
 "title": "Adverbs of frequency: has never been, can always help",
 "memo": {
  "rule": "Если перед глаголом стоит «помощник» — *have / has, can, will, must, should, don't / doesn't* — наречие частоты встаёт *между* ним и глаголом.",
  "table": {
   "head": [
    "Помощник",
    "Порядок",
    "Пример"
   ],
   "rows": [
    [
     "have / has",
     "{b:has} + {p:never}\n+ been, seen…",
     "She {b:has} {p:never} been to London.\nОна никогда не была в Лондоне."
    ],
    [
     "can",
     "{b:can} + {p:always}\n+ глагол",
     "You {b:can} {p:always} call me.\nТы всегда можешь мне позвонить."
    ],
    [
     "will",
     "{b:will} + {p:never}\n+ глагол",
     "I {b:will} {p:never} forget this day.\nЯ никогда не забуду этот день."
    ],
    [
     "must / should",
     "{b:should} + {p:always}\n+ глагол",
     "You {b:should} {p:always} tell the truth.\nВсегда нужно говорить правду."
    ],
    [
     "don't / doesn't",
     "{b:doesn't} + {p:often}\n+ глагол",
     "Dad {b:doesn't} {p:often} cook.\nПапа нечасто готовит."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Ann never has been to Paris.",
    "good": "Ann has never been to Paris.",
    "why": "Наречие — *после* has, перед been."
   },
   {
    "bad": "We always can count on Grandma.",
    "good": "We can always count on Grandma.",
    "why": "Наречие — *после* can."
   },
   {
    "bad": "Tom doesn't usually goes out.",
    "good": "Tom doesn't usually go out.",
    "why": "После doesn't глагол *без -s*, даже если между ними наречие."
   }
  ],
  "remember": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
  "note": "С am / is / are — то же самое: наречие после них (He {b:is} {p:always} late).",
  "examples": [
   {
    "en": "My grandparents have never been abroad.",
    "ru": "Мои бабушка и дедушка никогда не были за границей."
   },
   {
    "en": "You can always rely on your family.",
    "ru": "На свою семью всегда можно положиться."
   },
   {
    "en": "Good friends will never let you down.",
    "ru": "Настоящие друзья никогда не подведут."
   },
   {
    "en": "My dad doesn't often get angry.",
    "ru": "Папа редко сердится."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Где стоит наречие?",
   "say": "Выбери предложение, в котором наречие частоты стоит на своём месте.",
   "hint": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
   "items": [
    {
     "q": "Какое предложение составлено правильно?",
     "opts": [
      {
       "t": "My grandparents have never been abroad.",
       "ok": true,
       "why": "*never* стоит между have и been — верно."
      },
      {
       "t": "My grandparents never have been abroad.",
       "why": "Наречие ставим *после* помощника have: *have never been*."
      },
      {
       "t": "My grandparents have been never abroad.",
       "why": "Наречие не ставим после глагола been: *have never been*."
      }
     ],
     "retry": {
      "q": "Какое предложение составлено правильно?",
      "opts": [
       {
        "t": "Our coach has always believed in us.",
        "ok": true,
        "why": "*always* стоит между has и believed — верно."
       },
       {
        "t": "Our coach always has believed in us.",
        "why": "Наречие ставим *после* помощника has: *has always believed*."
       },
       {
        "t": "Our coach has believed always in us.",
        "why": "Наречие не ставим после глагола believed: *has always believed*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение составлено правильно?",
     "opts": [
      {
       "t": "You can always ask me for help.",
       "ok": true,
       "why": "*always* стоит между can и ask — верно."
      },
      {
       "t": "You always can ask me for help.",
       "why": "Наречие ставим *после* can: *can always ask*."
      },
      {
       "t": "You can ask always me for help.",
       "why": "Наречие не ставим после глагола ask: *can always ask*."
      }
     ],
     "retry": {
      "q": "Какое предложение составлено правильно?",
      "opts": [
       {
        "t": "I will always remember our holiday in Wales.",
        "ok": true,
        "why": "*always* стоит между will и remember — верно."
       },
       {
        "t": "I always will remember our holiday in Wales.",
        "why": "Наречие ставим *после* will: *will always remember*."
       },
       {
        "t": "I will remember always our holiday in Wales.",
        "why": "Наречие не ставим после глагола remember: *will always remember*."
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
   "hint": "Кто + помощник + наречие + глагол + остальное.",
   "items": [
    {
     "ru": "Моя сестра никогда не была в Шотландии.",
     "words": [
      "my",
      "sister",
      "has",
      "never",
      "been",
      "to",
      "Scotland"
     ],
     "extra": [
      "have"
     ],
     "answer": "My sister has never been to Scotland.",
     "why": "Помощник *has* → *never* → been.",
     "extraWhy": {
      "have": "my sister — это she, поэтому *has*, а не have."
     },
     "wrong": [
      {
       "a": "My sister never has been to Scotland.",
       "why": "Наречие ставим *после* has: *has never been*."
      }
     ],
     "other": "Кто + has + never + been + остальное.",
     "retry": {
      "ru": "Мой брат никогда не пробовал суши.",
      "words": [
       "my",
       "brother",
       "has",
       "never",
       "tried",
       "sushi"
      ],
      "extra": [
       "have"
      ],
      "answer": "My brother has never tried sushi.",
      "why": "Помощник *has* → *never* → tried.",
      "extraWhy": {
       "have": "my brother — это he, поэтому *has*, а не have."
      },
      "wrong": [
       {
        "a": "My brother never has tried sushi.",
        "why": "Наречие ставим *после* has: *has never tried*."
       }
      ],
      "other": "Кто + has + never + tried + остальное."
     }
    },
    {
     "ru": "Твои друзья всегда могут на тебя положиться.",
     "words": [
      "your",
      "friends",
      "can",
      "always",
      "rely",
      "on",
      "you"
     ],
     "extra": [
      "to"
     ],
     "answer": "Your friends can always rely on you.",
     "why": "*can* → *always* → rely.",
     "extraWhy": {
      "to": "После can глагол идёт *без to*: can always rely."
     },
     "wrong": [
      {
       "a": "Your friends always can rely on you.",
       "why": "Наречие ставим *после* can: *can always rely*."
      }
     ],
     "other": "Кто + can + always + глагол + остальное.",
     "retry": {
      "ru": "Тебе всегда следует быть вежливым со старшими.",
      "words": [
       "you",
       "should",
       "always",
       "be",
       "polite",
       "to",
       "older",
       "people"
      ],
      "extra": [
       "must"
      ],
      "answer": "You should always be polite to older people.",
      "why": "*should* → *always* → be.",
      "extraWhy": {
       "must": "Помощник нужен один. «Следует» — это *should*."
      },
      "wrong": [
       {
        "a": "You always should be polite to older people.",
        "why": "Наречие ставим *после* should: *should always be*."
       }
      ],
      "other": "Кто + should + always + be + остальное."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь, где стоит наречие частоты.",
   "hint": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
   "items": [
    {
     "q": "Наречие частоты стоит на своём месте?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Mike has never been to a rock concert.",
       "ok": true,
       "why": "*has never been* — наречие после has. Верно.",
       "brief": "has never been — верно."
      },
      {
       "s": "You always should wear a helmet when you cycle.",
       "ok": false,
       "why": "Наречие ставим *после* should: You *should always wear* a helmet.",
       "brief": "Нужно: should always wear."
      },
      {
       "s": "Sally doesn't usually wear jeans to school.",
       "ok": true,
       "why": "*doesn't usually wear* — наречие после doesn't, глагол без -s. Верно.",
       "brief": "doesn't usually wear — верно."
      },
      {
       "s": "I will never forget my first day at this school.",
       "ok": true,
       "why": "*will never forget* — наречие после will. Верно.",
       "brief": "will never forget — верно."
      },
      {
       "s": "My parents never have argued in front of me.",
       "ok": false,
       "why": "Наречие ставим *после* have: My parents *have never argued*.",
       "brief": "Нужно: have never argued."
      }
     ],
     "why": "Помощник (has, will, should, doesn't) → наречие → глагол.",
     "retry": {
      "q": "Наречие частоты стоит на своём месте?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Jenny has always loved animals.",
        "ok": true,
        "why": "*has always loved* — наречие после has. Верно.",
        "brief": "has always loved — верно."
       },
       {
        "s": "You never must tell anyone my secret!",
        "ok": false,
        "why": "Наречие ставим *после* must: You *must never tell* anyone.",
        "brief": "Нужно: must never tell."
       },
       {
        "s": "My dad doesn't often cook.",
        "ok": true,
        "why": "*doesn't often cook* — наречие после doesn't. Верно.",
        "brief": "doesn't often cook — верно."
       },
       {
        "s": "I will always help you.",
        "ok": true,
        "why": "*will always help* — наречие после will. Верно.",
        "brief": "will always help — верно."
       },
       {
        "s": "They often have visited their grandparents.",
        "ok": false,
        "why": "Наречие ставим *после* have: They *have often visited*.",
        "brief": "Нужно: have often visited."
       }
      ],
      "why": "Помощник (has, must, doesn't, will) → наречие → глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Расставь два слова",
   "say": "Впиши оба слова из скобок в правильном порядке.",
   "hint": "Сначала помощник (has, can, will), потом наречие.",
   "items": [
    {
     "q": "Lily ___ (never / has) seen snow.",
     "answers": [
      "has never"
     ],
     "why": "Помощник *has* → наречие *never*: has never seen.",
     "wrong": [
      {
       "a": [
        "never has"
       ],
       "why": "Наречие ставим *после* has: *has never*."
      }
     ],
     "other": "Впиши оба слова из скобок в правильном порядке.",
     "retry": {
      "q": "My best friend ___ (always / has) been there for me.",
      "answers": [
       "has always"
      ],
      "why": "Помощник *has* → наречие *always*: has always been.",
      "wrong": [
       {
        "a": [
         "always has"
        ],
        "why": "Наречие ставим *после* has: *has always*."
       }
      ],
      "other": "Впиши оба слова из скобок в правильном порядке."
     }
    },
    {
     "q": "You ___ (always / can) talk to me about your problems.",
     "answers": [
      "can always"
     ],
     "why": "*can* → *always* → talk.",
     "wrong": [
      {
       "a": [
        "always can"
       ],
       "why": "Наречие ставим *после* can: *can always*."
      }
     ],
     "other": "Впиши оба слова из скобок в правильном порядке.",
     "retry": {
      "q": "We ___ (never / will) forget your kindness.",
      "answers": [
       "will never"
      ],
      "why": "*will* → *never* → forget.",
      "wrong": [
       {
        "a": [
         "never will"
        ],
        "why": "Наречие ставим *после* will: *will never*."
       }
      ],
      "other": "Впиши оба слова из скобок в правильном порядке."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью с дедушкой",
   "hint": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
   "items": [
    {
     "names": [
      "Jess",
      "Grandad"
     ],
     "scene": "Джесс расспрашивает дедушку о его жизни для школьного проекта «Моя семья».",
     "lines": [
      {
       "who": 0,
       "t": "Grandad, do you like travelling?"
      },
      {
       "who": 1,
       "t": "Not really. I ___ on a plane!",
       "opts": [
        {
         "t": "have never been",
         "ok": true,
         "why": "*have never been* — наречие между have и been."
        },
        {
         "t": "never have been",
         "why": "Наречие ставим *после* have: *have never been*."
        },
        {
         "t": "have been never",
         "why": "Наречие не ставим после been: *have never been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Why not?"
      },
      {
       "who": 1,
       "t": "I'm scared of flying. But I ___ trains — they're great!",
       "opts": [
        {
         "t": "have always loved",
         "ok": true,
         "why": "*have always loved* — наречие между have и loved."
        },
        {
         "t": "always have loved",
         "why": "Наречие ставим *после* have: *have always loved*."
        },
        {
         "t": "have loved always",
         "why": "Наречие не ставим после loved: *have always loved*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Grandma?"
      },
      {
       "who": 1,
       "t": "She's braver than me. She ___ something fun to do.",
       "opts": [
        {
         "t": "can always find",
         "ok": true,
         "why": "*can always find* — наречие между can и find."
        },
        {
         "t": "always can find",
         "why": "Наречие ставим *после* can: *can always find*."
        },
        {
         "t": "can find always",
         "why": "Наречие не ставим после find: *can always find*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What's the secret of a happy family?"
      },
      {
       "who": 1,
       "t": "You ___ listen to each other.",
       "opts": [
        {
         "t": "should always",
         "ok": true,
         "why": "*should always listen* — наречие после should."
        },
        {
         "t": "always should",
         "why": "Наречие ставим *после* should: *should always*."
        },
        {
         "t": "should to always",
         "why": "После should *to* не ставим: should always listen."
        }
       ]
      }
     ],
     "why": "Помощник (have, can, should) → наречие → глагол.",
     "retry": {
      "names": [
       "Tom",
       "Mum"
      ],
      "scene": "Том зовёт в гости нового друга Алекса и обсуждает с мамой ужин.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, my new friend Alex is coming to dinner tomorrow."
       },
       {
        "who": 1,
        "t": "Lovely! Is there anything he doesn't eat?"
       },
       {
        "who": 0,
        "t": "Well, he ___ fish. He hates it!",
        "opts": [
         {
          "t": "has never liked",
          "ok": true,
          "why": "*has never liked* — наречие между has и liked."
         },
         {
          "t": "never has liked",
          "why": "Наречие ставим *после* has: *has never liked*."
         },
         {
          "t": "has liked never",
          "why": "Наречие не ставим после liked: *has never liked*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, no fish. Pizza, then?"
       },
       {
        "who": 0,
        "t": "Yes! He ___ say no to pizza!",
        "opts": [
         {
          "t": "will never",
          "ok": true,
          "why": "*will never say* — наречие после will."
         },
         {
          "t": "never will",
          "why": "Наречие ставим *после* will: *will never*."
         },
         {
          "t": "won't never",
          "why": "*never* уже значит «никогда не» — второе «не» лишнее: вместо won't нужно *will never*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And for dessert?"
       },
       {
        "who": 0,
        "t": "Ice cream! You ___ go wrong with ice cream.",
        "opts": [
         {
          "t": "can never",
          "ok": true,
          "why": "*can never go wrong* — «никогда не прогадаешь». Наречие после can."
         },
         {
          "t": "never can",
          "why": "Наречие ставим *после* can: *can never*."
         },
         {
          "t": "can't never",
          "why": "*never* уже значит «никогда не» — второе «не» лишнее: вместо can't нужно *can never*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine. But remember, you ___ polite at the table!",
        "opts": [
         {
          "t": "must always be",
          "ok": true,
          "why": "*must always be* — наречие между must и be."
         },
         {
          "t": "always must be",
          "why": "Наречие ставим *после* must: *must always be*."
         },
         {
          "t": "must always to be",
          "why": "После must *to* не ставим: must always be."
         }
        ]
       }
      ],
      "why": "Помощник (has, will, can, must) → наречие → глагол. never уже значит «не»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Куда встанет наречие?",
   "say": "Есть в предложении помощник или нет? Разложи предложения.",
   "hint": "Ищи have / has, can, will, should перед глаголом. Есть — наречие после него. Нет — перед глаголом.",
   "items": [
    {
     "cols": [
      "Перед глаголом (I always help)",
      "После помощника (I can always help)"
     ],
     "why": "Есть помощник — наречие после него. Нет — перед обычным глаголом.",
     "cards": [
      {
       "t": "Ben helps his mum in the kitchen. (always)",
       "c": 0,
       "why": "Помощника нет: Ben *always helps*."
      },
      {
       "t": "Ben has helped me with maths. (always)",
       "c": 1,
       "why": "Есть has: Ben *has always helped* me."
      },
      {
       "t": "We go camping in August. (usually)",
       "c": 0,
       "why": "Помощника нет: We *usually go* camping."
      },
      {
       "t": "You can call me after six. (always)",
       "c": 1,
       "why": "Есть can: You *can always call* me."
      },
      {
       "t": "My aunt will forget my birthday. (never)",
       "c": 1,
       "why": "Есть will: My aunt *will never forget*."
      },
      {
       "t": "My uncle eats breakfast. (never)",
       "c": 0,
       "why": "Помощника нет: My uncle *never eats* breakfast."
      }
     ],
     "retry": {
      "cols": [
       "Перед глаголом (I always help)",
       "После помощника (I can always help)"
      ],
      "why": "Есть помощник — наречие после него. Нет — перед обычным глаголом.",
      "cards": [
       {
        "t": "Lucy reads before bed. (usually)",
        "c": 0,
        "why": "Помощника нет: Lucy *usually reads*."
       },
       {
        "t": "Lucy has loved books. (always)",
        "c": 1,
        "why": "Есть has: Lucy *has always loved* books."
       },
       {
        "t": "I should check my spelling. (always)",
        "c": 1,
        "why": "Есть should: I *should always check*."
       },
       {
        "t": "My cousins visit us at Christmas. (often)",
        "c": 0,
        "why": "Помощника нет: My cousins *often visit* us."
       },
       {
        "t": "Our teacher has given us homework at the weekend. (never)",
        "c": 1,
        "why": "Есть has: Our teacher *has never given* us homework."
       },
       {
        "t": "Dad walks the dog. (sometimes)",
        "c": 0,
        "why": "Помощника нет: Dad *sometimes walks* the dog."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Наречия здесь стоят правильно — ошибка в другом слове.",
   "hint": "После doesn't — глагол без -s. После have / has — третья форма (been, seen, eaten).",
   "items": [
    {
     "s": "Tom doesn't usually goes to bed late.",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "После *doesn't* глагол без -s: doesn't usually *go*.",
     "wrong": [
      {
       "a": [
        "goed",
        "went"
       ],
       "why": "После doesn't — начальная форма: *go*."
      }
     ],
     "pick": {
      "2": "Наречие после doesn't стоит правильно.",
      "1": "doesn't — верно: Tom — это he."
     },
     "retry": {
      "s": "My sister doesn't often watches TV.",
      "bad": 4,
      "fix": [
       "watch"
      ],
      "why": "После *doesn't* глагол без -es: doesn't often *watch*.",
      "wrong": [
       {
        "a": [
         "watchs",
         "watched"
        ],
        "why": "После doesn't — начальная форма: *watch*."
       }
      ],
      "pick": {
       "3": "Наречие после doesn't стоит правильно.",
       "2": "doesn't — верно: my sister — это she."
      }
     }
    },
    {
     "s": "I have never saw such a funny film.",
     "bad": 3,
     "fix": [
      "seen"
     ],
     "why": "После *have* — третья форма: see — saw — *seen*.",
     "wrong": [
      {
       "a": [
        "see",
        "seed"
       ],
       "why": "После have нужна третья форма: *seen*."
      }
     ],
     "pick": {
      "2": "Наречие после have стоит правильно.",
      "1": "have — верно: с I."
     },
     "retry": {
      "s": "We have never ate sushi.",
      "bad": 3,
      "fix": [
       "eaten"
      ],
      "why": "После *have* — третья форма: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "eat",
         "eated"
        ],
        "why": "После have нужна третья форма: *eaten*."
       }
      ],
      "pick": {
       "2": "Наречие после have стоит правильно.",
       "1": "have — верно: с we."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Куда вставить наречие?",
   "hint": "Есть помощник (have, can, will, should, is) — наречие после него. Нет — после того, кто делает (перед глаголом).",
   "items": [
    {
     "task": "Мысленно вставь *always* в каждое предложение. Нажми на слово, ПОСЛЕ которого оно встанет.",
     "text": "You can call me. My mum has loved jazz. I will help my friends. My dad drives to work. We should listen to our parents.",
     "ok": [
      1,
      6,
      10,
      15,
      20
     ],
     "notes": {
      "1": "Верно: You can *always* call me.",
      "6": "Верно: My mum has *always* loved jazz.",
      "10": "Верно: I will *always* help my friends.",
      "15": "Верно: помощника нет, *always* перед глаголом — My dad always drives to work.",
      "20": "Верно: We should *always* listen to our parents.",
      "2": "После call — нет: наречие стоит *перед* глаголом, после can.",
      "7": "После loved — нет: наречие *между* has и loved.",
      "11": "После help — нет: наречие *между* will и help.",
      "16": "После drives — нет: без помощника наречие *перед* глаголом.",
      "21": "После listen — нет: наречие *между* should и listen."
     },
     "why": "Помощник → always → глагол. Без помощника — always прямо перед глаголом.",
     "retry": {
      "task": "Мысленно вставь *never* в каждое предложение. Нажми на слово, ПОСЛЕ которого оно встанет.",
      "text": "I have been to Scotland. My cat eats vegetables. Kate can sleep on a plane. We will forget this trip! Ben is late.",
      "ok": [
       1,
       6,
       10,
       16,
       21
      ],
      "notes": {
       "1": "Верно: I have *never* been to Scotland.",
       "6": "Верно: помощника нет — My cat *never* eats vegetables.",
       "10": "Верно: Kate can *never* sleep on a plane.",
       "16": "Верно: We will *never* forget this trip!",
       "21": "Верно: Ben is *never* late.",
       "2": "После been — нет: наречие *между* have и been.",
       "7": "После eats — нет: без помощника наречие *перед* глаголом.",
       "11": "После sleep — нет: наречие *между* can и sleep.",
       "17": "После forget — нет: наречие *между* will и forget."
      },
      "why": "Помощник (have, can, will, is) → never → глагол. Без помощника — never прямо перед глаголом."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Перепиши предложение целиком. Сокращения (I've) тоже засчитаем.",
   "hint": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
   "items": [
    {
     "src": "I have been to a music festival. (never)",
     "task": "Перепиши, поставив *never* на место.",
     "answers": [
      "I have never been to a music festival.",
      "I've never been to a music festival."
     ],
     "why": "*have* → *never* → been.",
     "wrong": [
      {
       "a": [
        "I never have been to a music festival.",
        "I have been never to a music festival.",
        "I've been never to a music festival."
       ],
       "why": "Наречие ставим *между* have и been: *have never been*."
      }
     ],
     "other": "Помощник → наречие → глагол.",
     "retry": {
      "src": "My grandparents have lived in this village. (always)",
      "task": "Перепиши, поставив *always* на место.",
      "answers": [
       "My grandparents have always lived in this village."
      ],
      "why": "*have* → *always* → lived.",
      "wrong": [
       {
        "a": [
         "My grandparents always have lived in this village.",
         "My grandparents have lived always in this village."
        ],
        "why": "Наречие ставим *между* have и lived: *have always lived*."
       }
      ],
      "other": "Помощник → наречие → глагол."
     }
    },
    {
     "src": "You can rely on your family. (always)",
     "task": "Перепиши, поставив *always* на место.",
     "answers": [
      "You can always rely on your family."
     ],
     "why": "*can* → *always* → rely.",
     "wrong": [
      {
       "a": [
        "You always can rely on your family.",
        "You can rely always on your family."
       ],
       "why": "Наречие ставим *между* can и rely: *can always rely*."
      }
     ],
     "other": "Помощник → наречие → глагол.",
     "retry": {
      "src": "Good friends will let you down. (never)",
      "task": "Перепиши, поставив *never* на место.",
      "answers": [
       "Good friends will never let you down."
      ],
      "why": "*will* → *never* → let.",
      "wrong": [
       {
        "a": [
         "Good friends never will let you down."
        ],
        "why": "Наречие ставим *после* will: *will never let*."
       },
       {
        "a": [
         "Good friends won't never let you down.",
         "Good friends will not never let you down."
        ],
        "why": "*never* уже значит «никогда не» — not лишнее: *will never*."
       }
      ],
      "other": "Помощник → наречие → глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Помощник → наречие → глагол: has *never* been, can *always* help, doesn't *often* cook.",
   "items": [
    {
     "q": "В четырёх предложениях наречие стоит правильно, в одном — нет. Найди его.",
     "cards": [
      {
       "t": "Sue has always been a loyal friend.",
       "why": "Верно: *has always been*."
      },
      {
       "t": "You can always borrow my bike.",
       "why": "Верно: *can always borrow*."
      },
      {
       "t": "I will never tell your secret.",
       "why": "Верно: *will never tell*."
      },
      {
       "t": "Kevin never has lied to me.",
       "ok": true,
       "why": "Ошибка: наречие после has — Kevin *has never lied* to me."
      },
      {
       "t": "My dad doesn't often get angry.",
       "why": "Верно: *doesn't often get*."
      }
     ],
     "why": "Помощник → наречие → глагол: has always been, can always borrow, will never tell.",
     "retry": {
      "q": "В четырёх предложениях наречие стоит правильно, в одном — нет. Найди его.",
      "cards": [
       {
        "t": "My brother has never been to the dentist.",
        "why": "Верно: *has never been*."
       },
       {
        "t": "You must always wear a seat belt.",
        "why": "Верно: *must always wear*."
       },
       {
        "t": "Tina always can make me laugh.",
        "ok": true,
        "why": "Ошибка: наречие после can — Tina *can always make* me laugh."
       },
       {
        "t": "We will always be best friends.",
        "why": "Верно: *will always be*."
       },
       {
        "t": "Our neighbours don't often have parties.",
        "why": "Верно: *don't often have*."
       }
      ],
      "why": "Помощник → наречие → глагол: has never been, must always wear, will always be."
     }
    }
   ]
  }
 ]
};
