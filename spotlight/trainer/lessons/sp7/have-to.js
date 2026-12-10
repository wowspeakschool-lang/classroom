/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-have-to",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "have to",
 "title": "have to / don't have to: приходится и не нужно",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*have to* — «приходится, нужно»: так сложились обстоятельства. *don't have to* — «не нужно, не обязательно»: можно сделать, а можно и нет.",
  "table": {
   "head": [
    "",
    "I, you, we, they",
    "he, she, it"
   ],
   "rows": [
    [
     "{g:+}",
     "I {g:have to} walk.\nМне приходится идти пешком.",
     "She {o:has to} walk.\nЕй приходится идти пешком."
    ],
    [
     "{r:−}",
     "We {r:don't have to} pay.\nНам не нужно платить.",
     "He {o:doesn't have to} pay.\nЕму не нужно платить."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай: «не нужно» и «нельзя»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:don't have to}\nне нужно",
      "You {p:don't have to} come.\nМожешь не приходить — как хочешь."
     ],
     [
      "{r:mustn't}\nнельзя",
      "You {r:mustn't} come.\nПриходить запрещено."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My dad have to work on Saturdays.",
    "good": "My dad has to work on Saturdays.",
    "why": "Один человек (he) — *has to*."
   },
   {
    "bad": "She doesn't has to get up early.",
    "good": "She doesn't have to get up early.",
    "why": "После doesn't — всегда *have*."
   },
   {
    "bad": "We haven't to pay.",
    "good": "We don't have to pay.",
    "why": "Отрицание — через *don't / doesn't*."
   }
  ],
  "remember": "he, she, it — {o:has} to и {o:doesn't} have to. Остальные — have to и don't have to.",
  "examples": [
   {
    "en": "The bus isn't running, so we have to walk to school.",
    "ru": "Автобус не ходит, поэтому нам приходится идти в школу пешком."
   },
   {
    "en": "My brother has to get up at six.",
    "ru": "Моему брату приходится вставать в шесть."
   },
   {
    "en": "You don't have to bring anything — we've got gloves.",
    "ru": "Тебе не нужно ничего приносить — у нас есть перчатки."
   },
   {
    "en": "Lucy doesn't have to cook today.",
    "ru": "Люси сегодня не нужно готовить."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "have to или has to?",
   "say": "Разложи карточки: какое слово встанет на место пропуска.",
   "hint": "Один человек или he, she, it — *has to*. I, you, we, they и несколько людей — *have to*.",
   "items": [
    {
     "cols": [
      "*have to*",
      "*has to*"
     ],
     "why": "С I, you, we, they и с несколькими людьми — *have to*. С he, she, it и с одним человеком (my dad, Lucy) — *has to*.",
     "cards": [
      {
       "t": "We … walk to school.",
       "c": 0,
       "why": "*we* — have to."
      },
      {
       "t": "The volunteers … start at eight.",
       "c": 0,
       "why": "Волонтёров много (they) — have to."
      },
      {
       "t": "I … feed the hens.",
       "c": 0,
       "why": "*I* — have to."
      },
      {
       "t": "My mum … work late.",
       "c": 1,
       "why": "Мама — один человек (she) — has to."
      },
      {
       "t": "Our teacher … check the bins.",
       "c": 1,
       "why": "Учитель — один человек (he/she) — has to."
      },
      {
       "t": "The zookeeper … clean the cages.",
       "c": 1,
       "why": "Смотритель — один человек (he/she) — has to."
      }
     ],
     "retry": {
      "cols": [
       "*have to*",
       "*has to*"
      ],
      "why": "С I, you, we, they и с несколькими людьми — *have to*. С he, she, it и с одним человеком (my dad, Lucy) — *has to*.",
      "cards": [
       {
        "t": "You … take the bus.",
        "c": 0,
        "why": "*you* — have to."
       },
       {
        "t": "My grandparents … save water.",
        "c": 0,
        "why": "Бабушка и дедушка — они (they) — have to."
       },
       {
        "t": "They … carry the bags.",
        "c": 0,
        "why": "*they* — have to."
       },
       {
        "t": "Jack … walk his dog.",
        "c": 1,
        "why": "Джек — один человек (he) — has to."
       },
       {
        "t": "The farmer … get up early.",
        "c": 1,
        "why": "Фермер — один человек (he/she) — has to."
       },
       {
        "t": "She … help her dad.",
        "c": 1,
        "why": "*she* — has to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери по смыслу",
   "say": "Прочитай, что случилось, и выбери подходящий вариант.",
   "hint": "Нужно из-за обстоятельств — *have / has to*. Не нужно — *don't / doesn't have to*. Смотри и на то, кто делает.",
   "items": [
    {
     "q": "The bus isn't running today, so Mark ___ walk to school.",
     "opts": [
      {
       "t": "has to",
       "ok": true,
       "why": "Автобуса нет — Марку *приходится* идти пешком. Марк — один человек: has to."
      },
      {
       "t": "have to",
       "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
      },
      {
       "t": "doesn't have to",
       "why": "Автобуса нет — значит, идти пешком как раз *нужно*: has to."
      }
     ],
     "retry": {
      "q": "The lift is broken, so Grandma ___ use the stairs.",
      "opts": [
       {
        "t": "has to",
        "ok": true,
        "why": "Лифт сломан — бабушке *приходится* идти по лестнице. Бабушка — одна: has to."
       },
       {
        "t": "have to",
        "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
       },
       {
        "t": "doesn't have to",
        "why": "Лифт сломан — значит, по лестнице как раз *нужно*: has to."
       }
      ]
     }
    },
    {
     "q": "It's Saturday! We ___ get up early.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Суббота — вставать рано *не нужно*. *We* — don't have to."
      },
      {
       "t": "doesn't have to",
       "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
      },
      {
       "t": "have to",
       "why": "В субботу в школу не идём — вставать рано не нужно: don't have to."
      }
     ],
     "retry": {
      "q": "The eco-camp is free. You ___ pay for it.",
      "opts": [
       {
        "t": "don't have to",
        "ok": true,
        "why": "Лагерь бесплатный — платить *не нужно*. *You* — don't have to."
       },
       {
        "t": "doesn't have to",
        "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
       },
       {
        "t": "have to",
        "why": "Лагерь бесплатный — платить как раз не нужно: don't have to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Суббота в приюте для животных",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Нужно — *have / has to*, не нужно — *don't / doesn't have to*. he, she, it — has / doesn't.",
   "items": [
    {
     "names": [
      "Max",
      "Ella"
     ],
     "scene": "Макс зовёт Эллу в субботу помогать в приюте для животных.",
     "lines": [
      {
       "who": 0,
       "t": "I'm helping at the animal shelter on Saturday. Do you want to come?"
      },
      {
       "who": 1,
       "t": "Yes! But I haven't got any gloves."
      },
      {
       "who": 0,
       "t": "That's OK. You ___ bring anything. They give you gloves there.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Перчатки дадут — приносить ничего *не нужно*: don't have to."
        },
        {
         "t": "doesn't have to",
         "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Приносить свои вещи не запрещено — просто не нужно: don't have to."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. Is it far?"
      },
      {
       "who": 0,
       "t": "Quite far. There's no train, so we ___ take two buses.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Поезда нет — *приходится* ехать на автобусах. *We* — have to."
        },
        {
         "t": "has to",
         "why": "С I, you, we, they и с несколькими людьми — *have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My little brother wants to come too. He's only eight."
      },
      {
       "who": 0,
       "t": "No problem, but he ___ stay with an adult. That's the rule.",
       "opts": [
        {
         "t": "has to",
         "ok": true,
         "why": "Это обязательно, и речь об одном человеке (he): has to."
        },
        {
         "t": "have to",
         "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
        },
        {
         "t": "doesn't have to",
         "why": "Макс говорит but … That's the rule — значит, это как раз нужно: has to."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! My dad ___ work on Saturday, so he can come with us.",
       "opts": [
        {
         "t": "doesn't have to",
         "ok": true,
         "why": "Папа свободен — работать ему *не нужно*. Папа — один (he): doesn't have to."
        },
        {
         "t": "don't have to",
         "why": "С he, she, it и с одним человеком — *doesn't have to*."
        },
        {
         "t": "has to",
         "why": "Если бы папе нужно было работать, он не смог бы поехать. Здесь «не нужно»: doesn't have to."
        }
       ]
      }
     ],
     "why": "Нужно — *have / has to*, не нужно — *don't / doesn't have to*. С he, she, it — has / doesn't.",
     "retry": {
      "names": [
       "Kate",
       "Tom"
      ],
      "scene": "Кейт зовёт Тома в воскресенье сажать деревья в парке.",
      "lines": [
       {
        "who": 0,
        "t": "We're planting trees in the park on Sunday. Do you want to help?"
       },
       {
        "who": 1,
        "t": "Sure! But I haven't got a spade."
       },
       {
        "who": 0,
        "t": "Don't worry. You ___ bring one. The park gives us spades.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Лопаты дадут — приносить *не нужно*: don't have to."
         },
         {
          "t": "doesn't have to",
          "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». Приносить свою лопату не запрещено — просто не нужно: don't have to."
         }
        ]
       },
       {
        "who": 1,
        "t": "What time does it start?"
       },
       {
        "who": 0,
        "t": "At nine. The trees are big, so we ___ start early.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Деревья большие — *приходится* начинать рано. *We* — have to."
         },
         {
          "t": "has to",
          "why": "С I, you, we, they и с несколькими людьми — *have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can my sister come? She's only seven."
       },
       {
        "who": 0,
        "t": "Yes, but she ___ stay with you all the time.",
        "opts": [
         {
          "t": "has to",
          "ok": true,
          "why": "Это обязательно, и речь об одном человеке (she): has to."
         },
         {
          "t": "have to",
          "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
         },
         {
          "t": "doesn't have to",
          "why": "Кейт говорит Yes, but … — значит, это условие, его нужно выполнить: has to."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. My mum ___ go to work on Sunday, so she can drive us.",
        "opts": [
         {
          "t": "doesn't have to",
          "ok": true,
          "why": "Мама свободна — на работу ей *не нужно*. Мама — одна (she): doesn't have to."
         },
         {
          "t": "don't have to",
          "why": "С he, she, it и с одним человеком — *doesn't have to*."
         },
         {
          "t": "has to",
          "why": "Если бы маме нужно было на работу, она не смогла бы их отвезти. Здесь «не нужно»: doesn't have to."
         }
        ]
       }
      ],
      "why": "Нужно — *have / has to*, не нужно — *don't / doesn't have to*. С he, she, it — has / doesn't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь have to в нужную форму",
   "say": "Слово в скобках подскажет, нужно утверждение или отрицание.",
   "hint": "he, she, it и один человек — *has to / doesn't have to*. Остальные — *have to / don't have to*.",
   "items": [
    {
     "q": "My dad's car is broken, so he ___ (have to) cycle to work.",
     "answers": [
      "has to"
     ],
     "why": "*he* — has to.",
     "wrong": [
      {
       "a": [
        "have to"
       ],
       "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
      }
     ],
     "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to.",
     "retry": {
      "q": "Our village shop is closed, so Mum ___ (have to) drive to town.",
      "answers": [
       "has to"
      ],
      "why": "Мама — одна (she) — has to.",
      "wrong": [
       {
        "a": [
         "have to"
        ],
        "why": "С he, she, it и с одним человеком (my dad, Lucy) — *has to*."
       }
      ],
      "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to."
     }
    },
    {
     "q": "It's a nature camp, so we ___ (not have to) wear a uniform.",
     "answers": [
      "don't have to",
      "do not have to"
     ],
     "why": "*we* — don't have to.",
     "wrong": [
      {
       "a": [
        "doesn't have to",
        "does not have to"
       ],
       "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
      },
      {
       "a": [
        "haven't to",
        "have not to"
       ],
       "why": "Отрицание делаем через *don't*: don't have to."
      }
     ],
     "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to.",
     "retry": {
      "q": "There's a recycling bin in every classroom, so you ___ (not have to) go outside with your rubbish.",
      "answers": [
       "don't have to",
       "do not have to"
      ],
      "why": "*you* — don't have to.",
      "wrong": [
       {
        "a": [
         "doesn't have to",
         "does not have to"
        ],
        "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
       },
       {
        "a": [
         "haven't to",
         "have not to"
        ],
        "why": "Отрицание делаем через *don't*: don't have to."
       }
      ],
      "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to."
     }
    },
    {
     "q": "It hasn't rained for weeks, so my grandparents ___ (have to) water the garden every day.",
     "answers": [
      "have to"
     ],
     "why": "Бабушка и дедушка — они (they) — have to.",
     "wrong": [
      {
       "a": [
        "has to"
       ],
       "why": "С I, you, we, they и с несколькими людьми — *have to*."
      }
     ],
     "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to.",
     "retry": {
      "q": "The river is dirty, so the volunteers ___ (have to) clean it every month.",
      "answers": [
       "have to"
      ],
      "why": "Волонтёров много (they) — have to.",
      "wrong": [
       {
        "a": [
         "has to"
        ],
        "why": "С I, you, we, they и с несколькими людьми — *have to*."
       }
      ],
      "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to."
     }
    },
    {
     "q": "Sam's mum works at home, so Sam ___ (not have to) cook dinner.",
     "answers": [
      "doesn't have to",
      "does not have to"
     ],
     "why": "Сэм — один (he) — doesn't have to.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "С he, she, it и с одним человеком — *doesn't have to*."
      },
      {
       "a": [
        "doesn't has to",
        "does not has to"
       ],
       "why": "После doesn't — всегда *have*: doesn't have to."
      }
     ],
     "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to.",
     "retry": {
      "q": "Emily lives next to the school, so she ___ (not have to) take the bus.",
      "answers": [
       "doesn't have to",
       "does not have to"
      ],
      "why": "*she* — doesn't have to.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "С he, she, it и с одним человеком — *doesn't have to*."
       },
       {
        "a": [
         "doesn't has to",
         "does not has to"
        ],
        "why": "После doesn't — всегда *have*: doesn't have to."
       }
      ],
      "other": "Поставь have to в нужную форму: have to / has to / don't have to / doesn't have to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "he, she, it и один человек — *doesn't*. I, you, we, they и несколько людей — *don't*.",
   "items": [
    {
     "q": "В каком предложении нужно doesn't have to, а не don't have to?",
     "cards": [
      {
       "t": "My sister … pay.",
       "ok": true,
       "why": "Сестра — одна (she): *doesn't* have to. В остальных — don't."
      },
      {
       "t": "We … pay.",
       "why": "*we* — don't have to."
      },
      {
       "t": "I … pay.",
       "why": "*I* — don't have to."
      },
      {
       "t": "The children … pay.",
       "why": "Детей много (they) — don't have to."
      },
      {
       "t": "You … pay.",
       "why": "*you* — don't have to."
      }
     ],
     "why": "doesn't — только с he, she, it: My sister doesn't have to pay.",
     "retry": {
      "q": "В каком предложении нужно doesn't have to, а не don't have to?",
      "cards": [
       {
        "t": "Our teacher … come.",
        "ok": true,
        "why": "Учитель — один человек (he/she): *doesn't* have to. В остальных — don't."
       },
       {
        "t": "They … come.",
        "why": "*they* — don't have to."
       },
       {
        "t": "You … come.",
        "why": "*you* — don't have to."
       },
       {
        "t": "My friends … come.",
        "why": "Друзей несколько (they) — don't have to."
       },
       {
        "t": "We … come.",
        "why": "*we* — don't have to."
       }
      ],
      "why": "doesn't — только с he, she, it: Our teacher doesn't have to come."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание",
   "say": "Напиши всё предложение целиком.",
   "hint": "Отрицание — *don't / doesn't have to*. После doesn't — have, не has.",
   "items": [
    {
     "src": "I have to tidy my room today.",
     "task": "Сделай отрицание: «мне не нужно…».",
     "answers": [
      "I don't have to tidy my room today.",
      "I do not have to tidy my room today."
     ],
     "why": "*I* — don't have to.",
     "wrong": [
      {
       "a": [
        "I doesn't have to tidy my room today."
       ],
       "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
      },
      {
       "a": [
        "I haven't to tidy my room today."
       ],
       "why": "Отрицание — через *don't*: I don't have to."
      }
     ],
     "other": "Начни так: I don't have to …",
     "retry": {
      "src": "We have to buy new batteries.",
      "task": "Сделай отрицание: «нам не нужно…».",
      "answers": [
       "We don't have to buy new batteries.",
       "We do not have to buy new batteries."
      ],
      "why": "*we* — don't have to.",
      "wrong": [
       {
        "a": [
         "We doesn't have to buy new batteries."
        ],
        "why": "С I, you, we, they и с несколькими людьми — *don't have to*."
       },
       {
        "a": [
         "We haven't to buy new batteries."
        ],
        "why": "Отрицание — через *don't*: We don't have to."
       }
      ],
      "other": "Начни так: We don't have to …"
     }
    },
    {
     "src": "Sam has to feed the cat.",
     "task": "Сделай отрицание: «Сэму не нужно…».",
     "answers": [
      "Sam doesn't have to feed the cat.",
      "Sam does not have to feed the cat."
     ],
     "why": "Сэм — один (he): doesn't have to. После doesn't — *have*.",
     "wrong": [
      {
       "a": [
        "Sam doesn't has to feed the cat.",
        "Sam does not has to feed the cat."
       ],
       "why": "После doesn't — всегда *have*: doesn't have to."
      },
      {
       "a": [
        "Sam don't have to feed the cat."
       ],
       "why": "С he, she, it и с одним человеком — *doesn't have to*."
      },
      {
       "a": [
        "Sam hasn't to feed the cat."
       ],
       "why": "Отрицание — через *doesn't*: Sam doesn't have to."
      }
     ],
     "other": "Начни так: Sam doesn't have to …",
     "retry": {
      "src": "Anna has to water the plants.",
      "task": "Сделай отрицание: «Анне не нужно…».",
      "answers": [
       "Anna doesn't have to water the plants.",
       "Anna does not have to water the plants."
      ],
      "why": "Анна — одна (she): doesn't have to. После doesn't — *have*.",
      "wrong": [
       {
        "a": [
         "Anna doesn't has to water the plants.",
         "Anna does not has to water the plants."
        ],
        "why": "После doesn't — всегда *have*: doesn't have to."
       },
       {
        "a": [
         "Anna don't have to water the plants."
        ],
        "why": "С he, she, it и с одним человеком — *doesn't have to*."
       },
       {
        "a": [
         "Anna hasn't to water the plants."
        ],
        "why": "Отрицание — через *doesn't*: Anna doesn't have to."
       }
      ],
      "other": "Начни так: Anna doesn't have to …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли перевод?",
   "hint": "*have to* — приходится, нужно. *don't have to* — не нужно (можно и не делать). *mustn't* — нельзя.",
   "items": [
    {
     "q": "Правильно ли переведено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "*He has to walk to school.* — Ему приходится ходить в школу пешком.",
       "ok": true,
       "why": "Верно: *has to* — приходится.",
       "brief": "has to — приходится."
      },
      {
       "s": "*You don't have to come.* — Тебе нельзя приходить.",
       "ok": false,
       "why": "*don't have to* — «не нужно»: Тебе не обязательно приходить. «Нельзя» — это mustn't.",
       "brief": "don't have to — не нужно."
      },
      {
       "s": "*We don't have to buy tickets.* — Билеты покупать не нужно.",
       "ok": true,
       "why": "Верно: *don't have to* — не нужно.",
       "brief": "don't have to — не нужно."
      },
      {
       "s": "*You mustn't touch the snake.* — Змею трогать не обязательно.",
       "ok": false,
       "why": "*mustn't* — «нельзя»: Змею трогать нельзя. «Не обязательно» — это don't have to.",
       "brief": "mustn't — нельзя."
      },
      {
       "s": "*She has to help her mum.* — Ей нужно помогать маме.",
       "ok": true,
       "why": "Верно: *has to* — нужно.",
       "brief": "has to — нужно."
      }
     ],
     "why": "*have to* — нужно, *don't have to* — не нужно, *mustn't* — нельзя.",
     "retry": {
      "q": "Правильно ли переведено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "*I have to wear glasses.* — Мне приходится носить очки.",
        "ok": true,
        "why": "Верно: *have to* — приходится.",
        "brief": "have to — приходится."
       },
       {
        "s": "*She doesn't have to cook.* — Ей нельзя готовить.",
        "ok": false,
        "why": "*doesn't have to* — «не нужно»: Ей не нужно готовить. «Нельзя» — это mustn't.",
        "brief": "doesn't have to — не нужно."
       },
       {
        "s": "*They don't have to wait.* — Им не нужно ждать.",
        "ok": true,
        "why": "Верно: *don't have to* — не нужно.",
        "brief": "don't have to — не нужно."
       },
       {
        "s": "*You mustn't swim here.* — Здесь плавать не обязательно.",
        "ok": false,
        "why": "*mustn't* — «нельзя»: Здесь плавать нельзя. «Не обязательно» — это don't have to.",
        "brief": "mustn't — нельзя."
       },
       {
        "s": "*We have to save water.* — Нам приходится экономить воду.",
        "ok": true,
        "why": "Верно: *have to* — приходится.",
        "brief": "have to — приходится."
       }
      ],
      "why": "*have to* — нужно, *don't have to* — не нужно, *mustn't* — нельзя."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "he, she, it — *has to / doesn't have to*. Остальные — *have to / don't have to*. После doesn't — have.",
   "items": [
    {
     "task": "Олли рассказывает о жизни на ферме. В тексте две ошибки — нажми на два неверных слова.",
     "text": "I live on a farm, so I have to get up at six. My brother has to feed the hens. My little sister don't have to help, because she's only four. On Sundays Dad doesn't has to work.",
     "ok": [
      23,
      35
     ],
     "notes": {
      "7": "*I have to* — верно: с I — have to.",
      "15": "*My brother has to* — верно: брат один (he) — has to."
     },
     "why": "Ошибки: *my sister don't* → my sister *doesn't* have to (она одна — she); *doesn't has* → doesn't *have* to.",
     "retry": {
      "task": "Мия рассказывает о своей семье. В тексте две ошибки — нажми на два неверных слова.",
      "text": "We live far from the town, so we have to drive to the shops. My mum have to work in town. My grandad doesn't has to work, because he's retired. My cousins don't have to go to school today.",
      "ok": [
       16,
       24
      ],
      "notes": {
       "8": "*we have to* — верно: с we — have to.",
       "32": "*My cousins don't have to* — верно: их несколько (they) — don't."
      },
      "why": "Ошибки: *my mum have* → my mum *has* to (она одна — she); *doesn't has* → doesn't *have* to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "he, she, it — *doesn't have to*. После doesn't глагол have без -s.",
   "items": [
    {
     "ru": "Моему брату не нужно вставать рано в субботу.",
     "words": [
      "my",
      "brother",
      "doesn't",
      "have",
      "to",
      "get",
      "up",
      "early",
      "on",
      "Saturday"
     ],
     "extra": [
      "don't"
     ],
     "answer": "My brother doesn't have to get up early on Saturday.",
     "alt": [
      "On Saturday my brother doesn't have to get up early."
     ],
     "why": "Брат — один (he): *doesn't have to*.",
     "extraWhy": {
      "don't": "С he, she, it и с одним человеком — *doesn't have to*."
     },
     "other": "Начни с My brother doesn't …",
     "retry": {
      "ru": "Моей сестре не нужно носить форму в школе.",
      "words": [
       "my",
       "sister",
       "doesn't",
       "have",
       "to",
       "wear",
       "a",
       "uniform",
       "at",
       "school"
      ],
      "extra": [
       "don't"
      ],
      "answer": "My sister doesn't have to wear a uniform at school.",
      "alt": [
       "At school my sister doesn't have to wear a uniform."
      ],
      "why": "Сестра — одна (she): *doesn't have to*.",
      "extraWhy": {
       "don't": "С he, she, it и с одним человеком — *doesn't have to*."
      },
      "other": "Начни с My sister doesn't …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Проверь, кто делает: he, she, it — *has / doesn't*. И помни: после doesn't — have.",
   "items": [
    {
     "s": "My dad have to work on Saturdays.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "Папа — один (he): *has* to.",
     "retry": {
      "s": "Lucy have to walk her dog every morning.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "Люси — одна (she): *has* to."
     }
    },
    {
     "s": "Ben doesn't has to clean the cage today.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После doesn't — всегда *have*: doesn't have to.",
     "pick": {
      "1": "*doesn't* — верно: Бен один (he). Ошибка в следующем слове."
     },
     "retry": {
      "s": "Our teacher doesn't has to come to school tomorrow.",
      "bad": 3,
      "fix": [
       "have"
      ],
      "why": "После doesn't — всегда *have*: doesn't have to."
     }
    },
    {
     "s": "The shop is very close, so we doesn't have to drive.",
     "bad": 7,
     "fix": [
      "don't",
      "do not"
     ],
     "why": "*we* — don't have to.",
     "wrong": [
      {
       "a": [
        "haven't"
       ],
       "why": "Отрицание — через *don't*: we don't have to."
      }
     ],
     "retry": {
      "s": "We've got lots of food, so you doesn't have to go shopping.",
      "bad": 7,
      "fix": [
       "don't",
       "do not"
      ],
      "why": "*you* — don't have to.",
      "wrong": [
       {
        "a": [
         "haven't"
        ],
        "why": "Отрицание — через *don't*: you don't have to."
       }
      ]
     }
    }
   ]
  }
 ]
};
