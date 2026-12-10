/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-have-got-has-got",
 "grade": 2,
 "group": "7-9",
 "module": "Module 1 · My Home!",
 "topic": "have got",
 "title": "Has got, hasn't got: какой он?",
 "video": "7+/Have got+3rd person+toys and appearance.mp4",
 "memo": {
  "rule": "*have got / has got* — «у меня есть», «у неё есть». Смотри, *кто* это.",
  "table": {
   "head": [
    "",
    "{g:Есть}",
    "{r:Нет}"
   ],
   "rows": [
    [
     "I, you,\nwe, they",
     "I{o:'ve got} a dog.\nУ меня есть собака.",
     "I {o:haven't got} a dog.\nУ меня нет собаки."
    ],
    [
     "he, she\n(один)",
     "She{b:'s got} blue eyes.\nУ неё голубые глаза.",
     "He {b:hasn't got} a nose.\nУ него нет носа."
    ]
   ]
  },
  "tables": [
   {
    "title": "Полностью и коротко — одно и то же",
    "head": [
     "Полностью",
     "Коротко",
     "По-русски"
    ],
    "rows": [
     [
      "I {o:have} got",
      "I{o:'ve} got",
      "у меня есть"
     ],
     [
      "she {b:has} got",
      "she{b:'s} got",
      "у неё есть"
     ],
     [
      "I {o:have} {r:not} got",
      "I {o:have}{r:n't} got",
      "у меня нет"
     ],
     [
      "he {b:has} {r:not} got",
      "he {b:has}{r:n't} got",
      "у него нет"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have got blue eyes.",
    "good": "She has got blue eyes.",
    "why": "Она одна — *has*."
   },
   {
    "bad": "I hasn't got a ball.",
    "good": "I haven't got a ball.",
    "why": "С *I* — всегда *have*."
   },
   {
    "bad": "She's got a dark hair.",
    "good": "She's got dark hair.",
    "why": "*hair* — без a."
   }
  ],
  "remember": "*Один* (he, she, Lulu, мишка, кукла) — {b:has got}.\nI, you, we, they и *двое* (Larry and Lulu) — {o:have got}.",
  "note": "*eyes* (глаза) — тоже без a, как hair: I've got blue eyes. — У меня голубые глаза.",
  "examples": [
   {
    "en": "My doll has got blue eyes.",
    "ru": "У моей куклы голубые глаза."
   },
   {
    "en": "He's got dark hair.",
    "ru": "У него тёмные волосы."
   },
   {
    "en": "Teddy hasn't got a nose!",
    "ru": "У мишки нет носа!"
   },
   {
    "en": "I haven't got a dog.",
    "ru": "У меня нет собаки."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Have got или has got?",
   "say": "Разложи слова по столбикам.",
   "hint": "*have got* — с I, you, we, they. *has got* — с he, she и с одним человеком, игрушкой или зверьком.",
   "items": [
    {
     "cols": [
      "*have got*",
      "*has got*"
     ],
     "why": "I, you, we, they и двое или больше — *have got*. Один человек, игрушка или зверёк — *has got*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — *have got*: I have got (I've got)."
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу одна — это *she*: Lulu has got."
      },
      {
       "t": "we",
       "c": 0,
       "why": "С *we* — *have got*: we have got (we've got)."
      },
      {
       "t": "my teddy",
       "c": 1,
       "why": "Мишка один — *has got*: My teddy has got."
      },
      {
       "t": "they",
       "c": 0,
       "why": "С *they* — *have got*: they have got (they've got)."
      },
      {
       "t": "Chuckles",
       "c": 1,
       "why": "Чаклз один — это *he*: Chuckles has got."
      },
      {
       "t": "you",
       "c": 0,
       "why": "С *you* — *have got*: you have got (you've got)."
      },
      {
       "t": "Mum",
       "c": 1,
       "why": "Мама одна — это *she*: Mum has got."
      }
     ],
     "retry": {
      "cols": [
       "*have got*",
       "*has got*"
      ],
      "why": "I, you, we, they и двое или больше — *have got*. Один человек, игрушка или зверёк — *has got*.",
      "cards": [
       {
        "t": "she",
        "c": 1,
        "why": "*she* — она одна: she has got (she's got)."
       },
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — *have got*: I have got (I've got)."
       },
       {
        "t": "Larry",
        "c": 1,
        "why": "Ларри один — это *he*: Larry has got."
       },
       {
        "t": "Larry and Lulu",
        "c": 0,
        "why": "Ларри и Лулу — их двое, это *they*: Larry and Lulu have got."
       },
       {
        "t": "my doll",
        "c": 1,
        "why": "Кукла одна — *has got*: My doll has got."
       },
       {
        "t": "we",
        "c": 0,
        "why": "С *we* — *have got*: we have got (we've got)."
       },
       {
        "t": "he",
        "c": 1,
        "why": "*he* — он один: he has got (he's got)."
       },
       {
        "t": "you",
        "c": 0,
        "why": "С *you* — *have got*: you have got (you've got)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри, кто стоит перед *has* или *have*: один (he, she) — *has*; I, you, we, they — *have*.",
   "items": [
    {
     "task": "Нажми на все *has* и *have*, которые стоят неправильно.",
     "text": "This is my ballerina. She have got blue eyes and dark hair. My clown has got a big red nose. I has got a teddy bear too.",
     "ok": [
      5,
      21
     ],
     "notes": {
      "5": "*She* — одна, нужно *has got*: She has got blue eyes.",
      "14": "Клоун один — *has got* стоит правильно.",
      "21": "С *I* — всегда *have got*: I have got a teddy bear."
     },
     "why": "He, she, один человек или игрушка — *has got*. I, you, we, they — *have got*.",
     "retry": {
      "task": "Нажми на все *has* и *have*, которые стоят неправильно.",
      "text": "Look at Teddy. He have got two big eyes. He has got a small black nose. Larry and Lulu has got a teddy too.",
      "ok": [
       4,
       19
      ],
      "notes": {
       "4": "*He* — один, нужно *has got*: He has got two big eyes.",
       "10": "*He* — один, *has got* стоит правильно.",
       "19": "Ларри и Лулу — их двое (*they*), нужно *have got*: Larry and Lulu have got a teddy."
      },
      "why": "He, she, один человек или игрушка — *has got*. I, you, we, they — *have got*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Полностью и коротко",
   "say": "Соедини полную форму с короткой.",
   "hint": "*have* → *'ve*, *has* → *'s*. *not* прилипает к слову: have not → *haven't*, has not → *hasn't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "she has got",
       "r": "she's got",
       "why": "has → *'s*: she's got."
      },
      {
       "l": "we have got",
       "r": "we've got",
       "why": "have → *'ve*: we've got."
      },
      {
       "l": "he has not got",
       "r": "he hasn't got",
       "why": "has not → *hasn't*: he hasn't got."
      },
      {
       "l": "they have not got",
       "r": "they haven't got",
       "why": "have not → *haven't*: they haven't got."
      },
      {
       "l": "I have got",
       "r": "I've got",
       "why": "have → *'ve*: I've got."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "he has got",
        "r": "he's got",
        "why": "has → *'s*: he's got."
       },
       {
        "l": "you have got",
        "r": "you've got",
        "why": "have → *'ve*: you've got."
       },
       {
        "l": "she has not got",
        "r": "she hasn't got",
        "why": "has not → *hasn't*: she hasn't got."
       },
       {
        "l": "I have not got",
        "r": "I haven't got",
        "why": "have not → *haven't*: I haven't got."
       },
       {
        "l": "they have got",
        "r": "they've got",
        "why": "have → *'ve*: they've got."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Рисуем игрушку",
   "say": "Выбери слова для каждого пропуска.",
   "hint": "Один (he, she) — *has got* / *hasn't got*. I, you, we, they — *have got* / *haven't got*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Nanny Shine"
     ],
     "scene": "Лулу рисует свою куклу и показывает рисунок Nanny Shine.",
     "lines": [
      {
       "who": 0,
       "t": "This is my doll. She ___ blue eyes.",
       "opts": [
        {
         "t": "has got",
         "ok": true,
         "why": "Кукла одна — *she*, поэтому *has got*: She has got blue eyes."
        },
        {
         "t": "have got",
         "why": "*have got* — для I, you, we, they. Кукла одна (*she*) — *has got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She's lovely! But she ___ a nose!",
       "opts": [
        {
         "t": "hasn't got",
         "ok": true,
         "why": "Кукла одна — *she*, а носа нет: she *hasn't got* a nose."
        },
        {
         "t": "haven't got",
         "why": "*haven't got* — для I, you, we, they. Кукла одна (*she*) — *hasn't got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! I ___ a black pencil!",
       "opts": [
        {
         "t": "haven't got",
         "ok": true,
         "why": "С *I* — *haven't got*: I haven't got a black pencil."
        },
        {
         "t": "hasn't got",
         "why": "*hasn't got* — для he, she. С *I* — *haven't got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ask Larry. He ___ a black pencil.",
       "opts": [
        {
         "t": "has got",
         "ok": true,
         "why": "Ларри один — *he*, поэтому *has got*: He has got a black pencil."
        },
        {
         "t": "have got",
         "why": "*have got* — для I, you, we, they. С *he* — *has got*."
        }
       ]
      }
     ],
     "why": "He, she — *has got* / *hasn't got*. I, you, we, they — *have got* / *haven't got*.",
     "retry": {
      "names": [
       "Larry",
       "Grandpa"
      ],
      "scene": "Ларри рисует игрушечного солдатика и показывает рисунок дедушке.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, this is my toy soldier. He ___ a red hat.",
        "opts": [
         {
          "t": "has got",
          "ok": true,
          "why": "Солдатик один — *he*, поэтому *has got*: He has got a red hat."
         },
         {
          "t": "have got",
          "why": "*have got* — для I, you, we, they. Солдатик один (*he*) — *has got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He's great! But he ___ a mouth!",
        "opts": [
         {
          "t": "hasn't got",
          "ok": true,
          "why": "Солдатик один — *he*, а рта нет: he *hasn't got* a mouth."
         },
         {
          "t": "haven't got",
          "why": "*haven't got* — для I, you, we, they. С *he* — *hasn't got*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! I ___ a red pencil!",
        "opts": [
         {
          "t": "haven't got",
          "ok": true,
          "why": "С *I* — *haven't got*: I haven't got a red pencil."
         },
         {
          "t": "hasn't got",
          "why": "*hasn't got* — для he, she. С *I* — *haven't got*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ask Grandma. She ___ a red pencil.",
        "opts": [
         {
          "t": "has got",
          "ok": true,
          "why": "Бабушка одна — *she*, поэтому *has got*: She has got a red pencil."
         },
         {
          "t": "have got",
          "why": "*have got* — для I, you, we, they. С *she* — *has got*."
         }
        ]
       }
      ],
      "why": "He, she — *has got* / *hasn't got*. I, you, we, they — *have got* / *haven't got*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь: кто стоит первым — один (*has*) или I, you, we, they (*have*)? И помни: hair и eyes — без a.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My doll has got blue eyes.",
       "ok": true,
       "why": "Кукла одна — *has got*, и eyes без a. Всё верно.",
       "brief": "Кукла одна — *has got*."
      },
      {
       "s": "Chuckles have got big ears.",
       "ok": false,
       "why": "Чаклз один (*he*) — нужно *has got*: Chuckles has got big ears.",
       "brief": "Чаклз один — *has got*."
      },
      {
       "s": "We haven't got a dog.",
       "ok": true,
       "why": "С *we* — *haven't got*. Всё верно.",
       "brief": "С *we* — *haven't got*."
      },
      {
       "s": "She's got a dark hair.",
       "ok": false,
       "why": "*hair* — без a: She's got dark hair.",
       "brief": "*hair* — без a."
      },
      {
       "s": "My clown hasn't got a hat.",
       "ok": true,
       "why": "Клоун один — *hasn't got*. Всё верно.",
       "brief": "Клоун один — *hasn't got*."
      },
      {
       "s": "I hasn't got a ball.",
       "ok": false,
       "why": "С *I* — *haven't got*: I haven't got a ball.",
       "brief": "С *I* — *haven't got*."
      }
     ],
     "why": "Один (he, she) — *has got* / *hasn't got*; I, you, we, they — *have got* / *haven't got*. hair — без a.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My teddy has got a small black nose.",
        "ok": true,
        "why": "Мишка один — *has got*, нос один — a nose. Всё верно.",
        "brief": "Мишка один — *has got*."
       },
       {
        "s": "Lulu have got green eyes.",
        "ok": false,
        "why": "Лулу одна (*she*) — нужно *has got*: Lulu has got green eyes.",
        "brief": "Лулу одна — *has got*."
       },
       {
        "s": "They haven't got a cat.",
        "ok": true,
        "why": "С *they* — *haven't got*. Всё верно.",
        "brief": "С *they* — *haven't got*."
       },
       {
        "s": "He's got dark hair.",
        "ok": true,
        "why": "*He's got* = he has got, и hair без a. Всё верно.",
        "brief": "hair — без a, всё верно."
       },
       {
        "s": "I've got a blue eyes.",
        "ok": false,
        "why": "Глаз два — *eyes*, без a: I've got blue eyes.",
        "brief": "eyes — без a."
       },
       {
        "s": "Larry hasn't got a dog.",
        "ok": true,
        "why": "Ларри один — *hasn't got*. Всё верно.",
        "brief": "Ларри один — *hasn't got*."
       }
      ],
      "why": "Один (he, she) — *has got* / *hasn't got*; I, you, we, they — *have got* / *haven't got*. hair и eyes — без a."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*have got* — с I, you, we, they. *has got* — с he, she и с одним человеком, игрушкой или зверьком. Нет — *haven't* / *hasn't*.",
   "items": [
    {
     "s": "Lulu haven't got a cat.",
     "bad": 1,
     "fix": [
      "hasn't"
     ],
     "opts": [
      "hasn't",
      "isn't"
     ],
     "why": "Лулу одна (*she*) — *hasn't got*: Lulu hasn't got a cat.",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — это «не» от is: Lulu isn't sad — «Лулу не грустная». А «у неё нет» — *hasn't got*."
      }
     ],
     "retry": {
      "s": "Chuckles haven't got a ball.",
      "bad": 1,
      "fix": [
       "hasn't"
      ],
      "opts": [
       "hasn't",
       "isn't"
      ],
      "why": "Чаклз один (*he*) — *hasn't got*: Chuckles hasn't got a ball.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это «не» от is: Chuckles isn't sad — «Чаклз не грустный». А «у него нет» — *hasn't got*."
       }
      ]
     }
    },
    {
     "s": "My ballerina have got green eyes.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "opts": [
      "has",
      "is"
     ],
     "why": "Балерина одна (*she*) — *has got*: My ballerina has got green eyes.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is got* так не говорят. «У неё есть» — *has got*."
      }
     ],
     "retry": {
      "s": "Larry have got a red ball.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "opts": [
       "has",
       "is"
      ],
      "why": "Ларри один (*he*) — *has got*: Larry has got a red ball.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is got* так не говорят. «У него есть» — *has got*."
       }
      ]
     }
    },
    {
     "s": "I hasn't got a teddy bear.",
     "bad": 1,
     "fix": [
      "haven't"
     ],
     "opts": [
      "haven't",
      "aren't"
     ],
     "why": "С *I* — *haven't got*: I haven't got a teddy bear.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "*aren't* — это «не» от are, и с I так не говорят. «У меня нет» — *haven't got*."
      }
     ],
     "retry": {
      "s": "We hasn't got a garden.",
      "bad": 1,
      "fix": [
       "haven't"
      ],
      "opts": [
       "haven't",
       "aren't"
      ],
      "why": "С *we* — *haven't got*: We haven't got a garden.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't got* так не говорят. «У нас нет» — *haven't got*."
       }
      ]
     }
    }
   ]
  }
 ]
};
