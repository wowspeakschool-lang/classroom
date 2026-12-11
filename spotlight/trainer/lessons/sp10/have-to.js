/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-have-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "have to",
 "title": "have to и don't have to — нужно и не нужно",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*have to* — «{g:приходится, нужно}»: так сложились обстоятельства или так решил кто-то другой. *don't have to* — «{b:не обязательно, не нужно}».",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:have to}\n{g:has to}\nприходится",
     "Our dog is ill, so we {g:have to} take it to the vet.\nСобака заболела — придётся везти её к ветеринару."
    ],
    [
     "{b:don't have to}\n{b:doesn't have to}\nне обязательно",
     "It's Saturday. I {b:don't have to} get up early.\nСуббота. Мне не нужно рано вставать."
    ]
   ]
  },
  "tables": [
   {
    "title": "he, she, it",
    "head": [
     "Кто",
     "Нужно",
     "Не нужно"
    ],
    "rows": [
     [
      "I, you,\nwe, they",
      "{g:have} to",
      "{b:don't} have to"
     ],
     [
      "he, she, it",
      "{o:has} to",
      "{b:doesn't} {g:have} to"
     ]
    ]
   },
   {
    "title": "Не путай!",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:don't have to}\nне обязательно",
      "You {b:don't have to} bring food. We've got sandwiches.\nЕду можно не брать: у нас есть бутерброды."
     ],
     [
      "{r:mustn't}\nнельзя",
      "You {r:mustn't} feed the animals.\nКормить животных нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have to walk the dog.",
    "good": "She has to walk the dog.",
    "why": "he, she, it — has to."
   },
   {
    "bad": "He doesn't has to come.",
    "good": "He doesn't have to come.",
    "why": "После doesn't — have, а не has."
   },
   {
    "bad": "You haven't to pay.",
    "good": "You don't have to pay.",
    "why": "«Не нужно» — через don't / doesn't."
   }
  ],
  "remember": "{b:don't have to} — «можно не делать». Это не запрет! «Нельзя» — {r:mustn't}.",
  "note": "must — обычно когда решил сам говорящий: I must study harder. have to — когда так велят обстоятельства или правила: I have to wear a uniform at school.",
  "examples": [
   {
    "en": "It's raining, so we have to stay inside.",
    "ru": "Идёт дождь, поэтому нам приходится сидеть дома."
   },
   {
    "en": "My sister has to feed the cat every morning.",
    "ru": "Моей сестре нужно каждое утро кормить кошку."
   },
   {
    "en": "You don't have to bring a tent. We've got one.",
    "ru": "Палатку брать не нужно. У нас есть."
   },
   {
    "en": "He doesn't have to wear a uniform at his new school.",
    "ru": "В новой школе ему не нужно носить форму."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "q": "Our cat is ill, so we ___ take her to the vet.",
     "opts": [
      {
       "t": "have to",
       "ok": true,
       "why": "Обстоятельства (кошка заболела) — приходится: *we have to*."
      },
      {
       "t": "has to",
       "why": "we — они / мы: *have to*, а не has to."
      },
      {
       "t": "don't have to",
       "why": "*don't have to* — «не нужно». А больную кошку везти к ветеринару как раз нужно: *have to*."
      }
     ],
     "retry": {
      "q": "The road is closed, so we ___ go the long way.",
      "opts": [
       {
        "t": "have to",
        "ok": true,
        "why": "Обстоятельства (дорога закрыта) — приходится: *we have to*."
       },
       {
        "t": "has to",
        "why": "we — они / мы: *have to*, а не has to."
       },
       {
        "t": "don't have to",
        "why": "*don't have to* — «не нужно». А объезжать как раз приходится: *have to*."
       }
      ]
     }
    },
    {
     "q": "My brother ___ feed the fish every day.",
     "opts": [
      {
       "t": "has to",
       "ok": true,
       "why": "Брат — он: *has to*."
      },
      {
       "t": "have to",
       "why": "My brother — он / она: *has to*, а не have to."
      },
      {
       "t": "has",
       "why": "Без to не обойтись: «ему приходится» — *has to* feed."
      }
     ],
     "retry": {
      "q": "Lily ___ walk her dog twice a day.",
      "opts": [
       {
        "t": "has to",
        "ok": true,
        "why": "Лили — она: *has to*."
       },
       {
        "t": "have to",
        "why": "Lily — он / она: *has to*, а не have to."
       },
       {
        "t": "has",
        "why": "Без to не обойтись: «ей приходится» — *has to* walk."
       }
      ]
     }
    },
    {
     "q": "Tomorrow is a holiday, so we ___ go to school.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Праздник — в школу не нужно: *don't have to*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
      },
      {
       "t": "haven't to",
       "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
      }
     ],
     "retry": {
      "q": "The museum is free. You ___ pay.",
      "opts": [
       {
        "t": "don't have to",
        "ok": true,
        "why": "Вход бесплатный — платить не нужно: *don't have to*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
       },
       {
        "t": "haven't to",
        "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have to или don't have to",
   "say": "Впиши have to, has to, don't have to или doesn't have to.",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "q": "Tom's bike is broken, so he ___ walk to school.",
     "answers": [
      "has to"
     ],
     "why": "Велосипед сломан — приходится идти пешком; he — *has to*.",
     "wrong": [
      {
       "a": [
        "have to"
       ],
       "why": "he — он / она: *has to*, а не have to."
      },
      {
       "a": [
        "doesn't have to",
        "does not have to"
       ],
       "why": "*doesn't have to* — «не нужно». А без велосипеда ему как раз приходится идти пешком: *has to*."
      }
     ],
     "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to.",
     "retry": {
      "q": "My parents work far away, so they ___ get up at six.",
      "answers": [
       "have to"
      ],
      "why": "Работа далеко — приходится рано вставать; they — *have to*.",
      "wrong": [
       {
        "a": [
         "has to"
        ],
        "why": "they — они / мы: *have to*, а не has to."
       },
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "*don't have to* — «не нужно». А им как раз приходится рано вставать: *have to*."
       }
      ],
      "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to."
     }
    },
    {
     "q": "You ___ bring water. There's a café near the lake.",
     "answers": [
      "don't have to",
      "do not have to"
     ],
     "why": "Кафе рядом — воду брать не нужно: *don't have to*.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
      },
      {
       "a": [
        "haven't to"
       ],
       "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
      },
      {
       "a": [
        "have to"
       ],
       "why": "*have to* — «нужно». А раз есть кафе, не нужно: *don't have to*."
      }
     ],
     "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to.",
     "retry": {
      "q": "We ___ hurry. The film starts at eight.",
      "answers": [
       "don't have to",
       "do not have to"
      ],
      "why": "Времени много — торопиться не нужно: *don't have to*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
       },
       {
        "a": [
         "haven't to"
        ],
        "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
       },
       {
        "a": [
         "have to"
        ],
        "why": "*have to* — «нужно». А фильм нескоро — не нужно: *don't have to*."
       }
      ],
      "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to."
     }
    },
    {
     "q": "Anna is lucky. She ___ wear a uniform at her school.",
     "answers": [
      "doesn't have to",
      "does not have to"
     ],
     "why": "Повезло — форму носить не нужно; she — *doesn't have to*.",
     "wrong": [
      {
       "a": [
        "don't have to"
       ],
       "why": "she — она: *doesn't have to*."
      },
      {
       "a": [
        "doesn't has to"
       ],
       "why": "После doesn't — *have*, а не has: *doesn't have to*."
      },
      {
       "a": [
        "has to"
       ],
       "why": "*has to* — «приходится». А ей повезло — не нужно: *doesn't have to*."
      }
     ],
     "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to.",
     "retry": {
      "q": "Sam ___ cook tonight. His mum is making dinner.",
      "answers": [
       "doesn't have to",
       "does not have to"
      ],
      "why": "Ужин готовит мама — Сэму не нужно; he — *doesn't have to*.",
      "wrong": [
       {
        "a": [
         "don't have to"
        ],
        "why": "he — он: *doesn't have to*."
       },
       {
        "a": [
         "doesn't has to"
        ],
        "why": "После doesn't — *have*, а не has: *doesn't have to*."
       },
       {
        "a": [
         "has to"
        ],
        "why": "*has to* — «приходится». А ужин готовит мама — не нужно: *doesn't have to*."
       }
      ],
      "other": "I / you / we / they — have to, don't have to; he / she / it — has to, doesn't have to."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужно, не нужно или нельзя?",
   "say": "Как сказать это по-английски? Разложи фразы по столбикам.",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "cols": [
      "have to — приходится, нужно",
      "don't have to — не обязательно",
      "mustn't — нельзя"
     ],
     "cards": [
      {
       "t": "Из-за дождя нам приходится сидеть дома.",
       "c": 0,
       "why": "Приходится: We *have to* stay inside because of the rain."
      },
      {
       "t": "В субботу мне не нужно рано вставать.",
       "c": 1,
       "why": "Не нужно: I *don't have to* get up early on Saturday."
      },
      {
       "t": "В музее нельзя трогать экспонаты.",
       "c": 2,
       "why": "Нельзя: You *mustn't* touch the exhibits in the museum."
      },
      {
       "t": "Брату приходится каждый день гулять с собакой.",
       "c": 0,
       "why": "Приходится: My brother *has to* walk the dog every day."
      },
      {
       "t": "Билеты покупать не нужно — вход бесплатный.",
       "c": 1,
       "why": "Не нужно: You *don't have to* buy tickets — it's free."
      },
      {
       "t": "В зоопарке нельзя кормить животных.",
       "c": 2,
       "why": "Нельзя: You *mustn't* feed the animals at the zoo."
      }
     ],
     "why": "«Приходится, нужно» — *have to*. «Не нужно, не обязательно» — *don't have to*. «Нельзя» — *mustn't*.",
     "retry": {
      "cols": [
       "have to — приходится, нужно",
       "don't have to — не обязательно",
       "mustn't — нельзя"
      ],
      "cards": [
       {
        "t": "Лифт сломан, нам приходится идти пешком.",
        "c": 0,
        "why": "Приходится: The lift is broken, so we *have to* walk."
       },
       {
        "t": "Палатку брать не нужно — у нас есть.",
        "c": 1,
        "why": "Не нужно: You *don't have to* bring a tent."
       },
       {
        "t": "Нельзя разводить костры в лесу.",
        "c": 2,
        "why": "Нельзя: You *mustn't* light fires in the forest."
       },
       {
        "t": "Маме приходится работать по субботам.",
        "c": 0,
        "why": "Приходится: Mum *has to* work on Saturdays."
       },
       {
        "t": "Тебе не обязательно мне помогать.",
        "c": 1,
        "why": "Не обязательно: You *don't have to* help me."
       },
       {
        "t": "Нельзя оставлять мусор на пляже.",
        "c": 2,
        "why": "Нельзя: You *mustn't* leave litter on the beach."
       }
      ],
      "why": "«Приходится, нужно» — *have to*. «Не нужно, не обязательно» — *don't have to*. «Нельзя» — *mustn't*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День в приюте для животных",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "names": [
      "Amy",
      "Dan"
     ],
     "scene": "Эми зовёт Дэна помочь в приюте для животных в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Are you coming to the animal shelter on Saturday?"
      },
      {
       "who": 1,
       "t": "I'd love to, but I ___ look after my little sister.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Обстоятельства — приходится: *I have to*."
        },
        {
         "t": "has to",
         "why": "I — они / мы: *have to*, а не has to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Bring her! Kids are welcome. You ___ leave her at home.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Не нужно оставлять дома: *don't have to*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Do we need to bring anything?"
      },
      {
       "who": 0,
       "t": "No, you ___ bring anything. The shelter gives us everything.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Брать ничего не нужно: *don't have to*."
        },
        {
         "t": "haven't to",
         "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what time do we start?"
      },
      {
       "who": 0,
       "t": "Early, I'm afraid. My mum ___ drive us there at eight. She starts work at nine.",
       "opts": [
        {
         "t": "has to",
         "ok": true,
         "why": "Мама — она, и так велят обстоятельства: *has to*."
        },
        {
         "t": "have to",
         "why": "My mum — он / она: *has to*, а не have to."
        }
       ]
      }
     ],
     "why": "Приходится — *have to / has to*; не нужно — *don't have to*; нельзя — mustn't.",
     "retry": {
      "names": [
       "Ryan",
       "Zoe"
      ],
      "scene": "Райан и Зоя собираются в поход с ночёвкой.",
      "lines": [
       {
        "who": 0,
        "t": "I can't come on Friday evening. I ___ help my dad in the garden.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Обстоятельства — приходится: *I have to*."
         },
         {
          "t": "has to",
          "why": "I — они / мы: *have to*, а не has to."
         }
        ]
       },
       {
        "who": 1,
        "t": "No problem. You ___ come on Friday. Join us on Saturday!",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Не обязательно приходить в пятницу: *don't have to*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! Should I bring a tent?"
       },
       {
        "who": 1,
        "t": "No, you ___ bring a tent. We've got a big one.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Палатку брать не нужно: *don't have to*."
         },
         {
          "t": "haven't to",
          "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. And how do we get there?"
       },
       {
        "who": 1,
        "t": "By bus. My brother ___ come with us because we're under sixteen.",
        "opts": [
         {
          "t": "has to",
          "ok": true,
          "why": "Брат — он, и так велят правила: *has to*."
         },
         {
          "t": "have to",
          "why": "My brother — он / она: *has to*, а не have to."
         }
        ]
       }
      ],
      "why": "Приходится — *have to / has to*; не нужно — *don't have to*; нельзя — mustn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с have to",
   "say": "Перепиши предложение с have to, has to, don't have to или doesn't have to.",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "src": "It isn't necessary for you to bring a sleeping bag.",
     "task": "Начни так: You …",
     "answers": [
      "You don't have to bring a sleeping bag.",
      "You do not have to bring a sleeping bag."
     ],
     "why": "Не нужно — *You don't have to bring* a sleeping bag.",
     "wrong": [
      {
       "a": [
        "You mustn't bring a sleeping bag."
       ],
       "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
      },
      {
       "a": [
        "You haven't to bring a sleeping bag."
       ],
       "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
      }
     ],
     "other": "Нужно — have to / has to; не нужно — don't / doesn't have to.",
     "retry": {
      "src": "It isn't necessary for us to buy tickets.",
      "task": "Начни так: We …",
      "answers": [
       "We don't have to buy tickets.",
       "We do not have to buy tickets."
      ],
      "why": "Не нужно — *We don't have to buy* tickets.",
      "wrong": [
       {
        "a": [
         "We mustn't buy tickets."
        ],
        "why": "*mustn't* — «нельзя», это запрет. А тут просто не нужно: *don't have to*."
       },
       {
        "a": [
         "We haven't to buy tickets."
        ],
        "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
       }
      ],
      "other": "Нужно — have to / has to; не нужно — don't / doesn't have to."
     }
    },
    {
     "src": "Kate needs to clean her rabbit's cage every week.",
     "task": "Начни так: Kate …",
     "answers": [
      "Kate has to clean her rabbit's cage every week."
     ],
     "why": "Нужно, Кейт — она: *Kate has to clean*…",
     "wrong": [
      {
       "a": [
        "Kate have to clean her rabbit's cage every week."
       ],
       "why": "Kate — он / она: *has to*, а не have to."
      },
      {
       "a": [
        "Kate has to cleans her rabbit's cage every week."
       ],
       "why": "После has to — глагол без -s: *clean*."
      }
     ],
     "other": "Нужно — have to / has to; не нужно — don't / doesn't have to.",
     "retry": {
      "src": "Mark needs to take his dog for a walk every evening.",
      "task": "Начни так: Mark …",
      "answers": [
       "Mark has to take his dog for a walk every evening."
      ],
      "why": "Нужно, Марк — он: *Mark has to take*…",
      "wrong": [
       {
        "a": [
         "Mark have to take his dog for a walk every evening."
        ],
        "why": "Mark — он / она: *has to*, а не have to."
       },
       {
        "a": [
         "Mark has to takes his dog for a walk every evening."
        ],
        "why": "После has to — глагол без -s: *take*."
       }
      ],
      "other": "Нужно — have to / has to; не нужно — don't / doesn't have to."
     }
    },
    {
     "src": "It isn't necessary for Max to cook tonight.",
     "task": "Начни так: Max …",
     "answers": [
      "Max doesn't have to cook tonight.",
      "Max does not have to cook tonight."
     ],
     "why": "Не нужно, Макс — он: *Max doesn't have to cook* tonight.",
     "wrong": [
      {
       "a": [
        "Max doesn't has to cook tonight."
       ],
       "why": "После doesn't — *have*, а не has: *doesn't have to*."
      },
      {
       "a": [
        "Max don't have to cook tonight."
       ],
       "why": "Max — он: *doesn't have to*."
      }
     ],
     "other": "Нужно — have to / has to; не нужно — don't / doesn't have to.",
     "retry": {
      "src": "It isn't necessary for Emma to get up early tomorrow.",
      "task": "Начни так: Emma …",
      "answers": [
       "Emma doesn't have to get up early tomorrow.",
       "Emma does not have to get up early tomorrow."
      ],
      "why": "Не нужно, Эмма — она: *Emma doesn't have to get up* early tomorrow.",
      "wrong": [
       {
        "a": [
         "Emma doesn't has to get up early tomorrow."
        ],
        "why": "После doesn't — *have*, а не has: *doesn't have to*."
       },
       {
        "a": [
         "Emma don't have to get up early tomorrow."
        ],
        "why": "Emma — она: *doesn't have to*."
       }
      ],
      "other": "Нужно — have to / has to; не нужно — don't / doesn't have to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно несколько слов).",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "s": "My sister have to feed the cat every morning.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "My sister — он / она: *has to*, а не have to.",
     "pick": {
      "3": "to — верно: has to. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Our teacher have to check fifty tests tonight.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Our teacher — он / она: *has to*, а не have to.",
      "pick": {
       "3": "to — верно: has to. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "He doesn't has to wear a tie.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После doesn't — *have*, а не has: *doesn't have to*.",
     "pick": {
      "1": "doesn't — верно: он. Ошибка в слове после него."
     },
     "retry": {
      "s": "She doesn't has to walk to school.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После doesn't — *have*, а не has: *doesn't have to*.",
      "pick": {
       "1": "doesn't — верно: она. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "The tickets are free! You mustn't pay for them.",
     "bad": 5,
     "fix": [
      "don't have to",
      "do not have to"
     ],
     "why": "Бесплатно — платить не нужно: *don't have to*. mustn't значило бы «нельзя платить».",
     "wrong": [
      {
       "a": [
        "haven't to"
       ],
       "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
      }
     ],
     "pick": {
      "3": "free — верно: билеты бесплатные. Ошибка в другом слове."
     },
     "retry": {
      "s": "We have lots of food. You mustn't bring any.",
      "bad": 6,
      "fix": [
       "don't have to",
       "do not have to"
      ],
      "why": "Еды много — приносить не нужно: *don't have to*. mustn't значило бы «нельзя приносить».",
      "wrong": [
       {
        "a": [
         "haven't to"
        ],
        "why": "*haven't to* — так не говорят. «Не нужно» — через don't / doesn't: *don't have to*."
       }
      ],
      "pick": {
       "2": "lots of food — верно. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли передан смысл?",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "q": "Верно ли переведено каждое предложение?",
     "rows": [
      {
       "s": "We have to stay inside because of the storm. — Из-за грозы нам приходится сидеть дома.",
       "ok": true,
       "why": "have to — «приходится». Верно.",
       "brief": "have to — «приходится»."
      },
      {
       "s": "She doesn't have to cook. — Ей нельзя готовить.",
       "ok": false,
       "why": "doesn't have to — «не нужно»: «Ей *не нужно* готовить». «Нельзя» — mustn't.",
       "brief": "doesn't have to — «не нужно»."
      },
      {
       "s": "He has to walk to school. — Ему приходится ходить в школу пешком.",
       "ok": true,
       "why": "has to — «приходится». Верно.",
       "brief": "has to — «приходится»."
      },
      {
       "s": "You don't have to pay. — Платить не нужно.",
       "ok": true,
       "why": "don't have to — «не нужно». Верно.",
       "brief": "don't have to — «не нужно»."
      },
      {
       "s": "You mustn't pay. — Платить не обязательно.",
       "ok": false,
       "why": "mustn't — «нельзя»: «Платить *нельзя*». «Не обязательно» — don't have to.",
       "brief": "mustn't — «нельзя»."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*have to* — «приходится»; *don't have to* — «не нужно»; *mustn't* — «нельзя».",
     "retry": {
      "q": "Верно ли переведено каждое предложение?",
      "rows": [
       {
        "s": "I have to wear glasses. — Мне приходится носить очки.",
        "ok": true,
        "why": "have to — «приходится». Верно.",
        "brief": "have to — «приходится»."
       },
       {
        "s": "You don't have to come. — Тебе нельзя приходить.",
        "ok": false,
        "why": "don't have to — «не нужно»: «Тебе *не обязательно* приходить». «Нельзя» — mustn't.",
        "brief": "don't have to — «не обязательно»."
       },
       {
        "s": "My dad has to work at weekends. — Папе приходится работать по выходным.",
        "ok": true,
        "why": "has to — «приходится». Верно.",
        "brief": "has to — «приходится»."
       },
       {
        "s": "We don't have to wear a uniform. — Нам не нужно носить форму.",
        "ok": true,
        "why": "don't have to — «не нужно». Верно.",
        "brief": "don't have to — «не нужно»."
       },
       {
        "s": "You mustn't run here. — Здесь можно не бегать.",
        "ok": false,
        "why": "mustn't — «нельзя»: «Здесь *нельзя* бегать».",
        "brief": "mustn't — «нельзя»."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*have to* — «приходится»; *don't have to* — «не нужно»; *mustn't* — «нельзя»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "ru": "Нам не нужно покупать билеты.",
     "words": [
      "we",
      "don't",
      "have",
      "to",
      "buy",
      "tickets"
     ],
     "answer": "We don't have to buy tickets.",
     "why": "Не нужно — *We don't have to buy* tickets.",
     "extra": [
      "mustn't"
     ],
     "extraWhy": {
      "mustn't": "mustn't — «нельзя». А тут «не нужно»: don't have to."
     },
     "other": "Кто + *have to / has to / don't (doesn't) have to* + глагол.",
     "retry": {
      "ru": "Тебе не нужно брать зонт.",
      "words": [
       "you",
       "don't",
       "have",
       "to",
       "take",
       "an",
       "umbrella"
      ],
      "answer": "You don't have to take an umbrella.",
      "why": "Не нужно — *You don't have to take* an umbrella.",
      "extra": [
       "mustn't"
      ],
      "extraWhy": {
       "mustn't": "mustn't — «нельзя». А тут «не нужно»: don't have to."
      },
      "other": "Кто + *have to / has to / don't (doesn't) have to* + глагол."
     }
    },
    {
     "ru": "Моему брату приходится вставать в шесть.",
     "words": [
      "My",
      "brother",
      "has",
      "to",
      "get",
      "up",
      "at",
      "six"
     ],
     "answer": "My brother has to get up at six.",
     "why": "Брат — он: *has to get up*.",
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "Брат — он: has to, а не have to."
     },
     "other": "Кто + *have to / has to / don't (doesn't) have to* + глагол.",
     "retry": {
      "ru": "Моей маме приходится много работать.",
      "words": [
       "My",
       "mum",
       "has",
       "to",
       "work",
       "a",
       "lot"
      ],
      "answer": "My mum has to work a lot.",
      "why": "Мама — она: *has to work*.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "Мама — она: has to, а не have to."
      },
      "other": "Кто + *have to / has to / don't (doesn't) have to* + глагол."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Подбери к началу подходящий по смыслу конец.",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "The lift is broken, so",
       "r": "we have to use the stairs.",
       "why": "Лифт сломан — приходится идти по лестнице."
      },
      {
       "l": "It's Sunday tomorrow, so",
       "r": "I don't have to get up early.",
       "why": "Завтра воскресенье — рано вставать не нужно."
      },
      {
       "l": "Dad's car is at the garage, so",
       "r": "he has to take the bus.",
       "why": "Машина в ремонте — папе приходится ездить на автобусе."
      },
      {
       "l": "The concert is free, so",
       "r": "you don't have to buy a ticket.",
       "why": "Концерт бесплатный — билет покупать не нужно."
      },
      {
       "l": "Our dog is very old, so",
       "r": "we have to walk him slowly.",
       "why": "Собака старая — гулять с ней приходится медленно."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's raining heavily, so",
        "r": "we have to stay inside.",
        "why": "Сильный дождь — приходится сидеть дома."
       },
       {
        "l": "The test is cancelled, so",
        "r": "we don't have to study tonight.",
        "why": "Контрольную отменили — сегодня заниматься не нужно."
       },
       {
        "l": "Mum is ill, so",
        "r": "Dad has to cook dinner.",
        "why": "Мама болеет — папе приходится готовить ужин."
       },
       {
        "l": "Kate lives next to the school, so",
        "r": "she doesn't have to take the bus.",
        "why": "Кейт живёт рядом со школой — на автобусе ездить не нужно."
       },
       {
        "l": "The shop is closed, so",
        "r": "we have to go to another one.",
        "why": "Магазин закрыт — приходится идти в другой."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*have to / has to* — «приходится, нужно» (так велят обстоятельства). *don't / doesn't have to* — «не обязательно». he, she, it — *has to*, но *doesn't have to*. «Нельзя» — это mustn't.",
   "items": [
    {
     "q": "Четыре предложения значат «не нужно, не обязательно». Одно — нет. Найди его.",
     "cards": [
      {
       "t": "You don't have to bring food.",
       "why": "Подходит: «Еду приносить не нужно»."
      },
      {
       "t": "She doesn't have to wear a uniform.",
       "why": "Подходит: «Ей не нужно носить форму»."
      },
      {
       "t": "You mustn't touch the snake.",
       "why": "Лишнее: mustn't — «нельзя трогать змею». Это запрет, а не «не обязательно».",
       "ok": true
      },
      {
       "t": "We don't have to hurry.",
       "why": "Подходит: «Нам не нужно торопиться»."
      },
      {
       "t": "He doesn't have to cook tonight.",
       "why": "Подходит: «Ему не нужно сегодня готовить»."
      }
     ],
     "why": "«Не обязательно» — *don't / doesn't have to*; *mustn't* — запрет.",
     "retry": {
      "q": "Четыре предложения значат «приходится, нужно». Одно — нет. Найди его.",
      "cards": [
       {
        "t": "We have to stay at home.",
        "why": "Подходит: «Нам приходится сидеть дома»."
       },
       {
        "t": "My sister has to feed the cat.",
        "why": "Подходит: «Сестре нужно кормить кошку»."
       },
       {
        "t": "You don't have to bring a tent.",
        "why": "Лишнее: don't have to — «палатку брать не нужно». Это «не обязательно», а не «приходится».",
        "ok": true
       },
       {
        "t": "Tom has to walk to school.",
        "why": "Подходит: «Тому приходится ходить в школу пешком»."
       },
       {
        "t": "They have to get up at six.",
        "why": "Подходит: «Им приходится вставать в шесть»."
       }
      ],
      "why": "«Приходится» — *have to / has to*; «не нужно» — *don't have to*."
     }
    }
   ]
  }
 ]
};
