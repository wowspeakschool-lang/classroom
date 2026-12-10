/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-must-have-to",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "must/mustn't",
 "title": "must, mustn't, have to, don't have to: «надо», «нельзя», «не нужно»",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "Что нужно, а что нельзя. {g:must} — обязательно, должен (правило, закон или «я сам считаю, что надо»). {g:have to} — приходится, так сложились обстоятельства. {r:mustn't} — нельзя! {b:don't have to} — не нужно, можно не делать.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}",
     "обязательно,\nдолжен",
     "You {g:must} wear a seat belt.\nНужно пристёгиваться."
    ],
    [
     "{g:have to}\n{g:has to}",
     "приходится\n(обстоятельства)",
     "I {g:have to} walk. My bike is broken.\nПриходится идти пешком: велосипед сломан."
    ],
    [
     "{r:mustn't}",
     "нельзя!",
     "You {r:mustn't} feed the animals.\nЗверей кормить нельзя."
    ],
    [
     "{b:don't have to}\n{b:doesn't have to}",
     "не нужно,\nне обязательно",
     "You {b:don't have to} pay. It's free.\nПлатить не нужно. Это бесплатно."
    ]
   ]
  },
  "tables": [
   {
    "title": "mustn't или don't have to?",
    "head": [
     "{r:mustn't} — нельзя",
     "{b:don't have to} — можно не делать"
    ],
    "rows": [
     [
      "You {r:mustn't} swim here. It's dangerous.\nЗдесь нельзя купаться. Это опасно.",
      "You {b:don't have to} swim. You can just sunbathe.\nКупаться не обязательно. Можно просто загорать."
     ],
     [
      "Dogs {r:mustn't} go on the beach.\nСобакам на пляж нельзя.",
      "She {b:doesn't have to} walk the dog today.\nЕй сегодня не нужно гулять с собакой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to wear a helmet.",
    "good": "You must wear a helmet.",
    "why": "После must — глагол без to."
   },
   {
    "bad": "She have to feed the cat.",
    "good": "She has to feed the cat.",
    "why": "he, she, it — *has* to."
   },
   {
    "bad": "It's free, so you mustn't pay.",
    "good": "It's free, so you don't have to pay.",
    "why": "«Не нужно» — *don't have to*. mustn't — «нельзя»."
   }
  ],
  "remember": "{r:mustn't} — «нельзя», а {b:don't have to} — «не надо, можно не делать». Это совсем разные вещи!",
  "note": "must не меняется: he must. have to меняется: he *has* to, he *doesn't* have to. После must и have to — глагол в начальной форме.",
  "examples": [
   {
    "en": "You mustn't talk loudly in the library.",
    "ru": "В библиотеке нельзя громко разговаривать."
   },
   {
    "en": "The vet says we have to give our dog some medicine.",
    "ru": "Ветеринар говорит, что нам нужно давать собаке лекарство."
   },
   {
    "en": "You must keep your dog on a lead in the park.",
    "ru": "В парке собаку нужно держать на поводке."
   },
   {
    "en": "You don't have to bring food. There's a café.",
    "ru": "Еду брать не нужно. Там есть кафе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Что из этого следует?",
   "say": "Прочитай надпись или ситуацию и реши, что из неё следует.",
   "hint": "required, rule, «так сложилось» — *must / have to*. not allowed, Don't…!, No… — *mustn't*. free, not necessary — *don't have to*.",
   "items": [
    {
     "cols": [
      "Значит, must / have to",
      "Значит, mustn't",
      "Значит, don't have to"
     ],
     "cards": [
      {
       "t": "Seat belts are required.",
       "c": 0,
       "why": "required — «обязательно»: you must wear a seat belt."
      },
      {
       "t": "Swimming is not allowed.",
       "c": 1,
       "why": "not allowed — «запрещено»: you mustn't swim."
      },
      {
       "t": "Entry is free.",
       "c": 2,
       "why": "free — «бесплатно»: you don't have to pay."
      },
      {
       "t": "My bike is broken.",
       "c": 0,
       "why": "Так сложились обстоятельства: I have to walk."
      },
      {
       "t": "Don't feed the animals!",
       "c": 1,
       "why": "Запрет: you mustn't feed the animals."
      },
      {
       "t": "Booking is not necessary.",
       "c": 2,
       "why": "not necessary — «не нужно»: you don't have to book."
      }
     ],
     "why": "Обязательно — must / have to; нельзя — mustn't; не нужно — don't have to.",
     "retry": {
      "cols": [
       "Значит, must / have to",
       "Значит, mustn't",
       "Значит, don't have to"
      ],
      "cards": [
       {
        "t": "Dogs on leads only.",
        "c": 0,
        "why": "Только на поводке: you must keep your dog on a lead."
       },
       {
        "t": "No cycling.",
        "c": 1,
        "why": "Запрет: you mustn't ride a bike here."
       },
       {
        "t": "The tour is free for children.",
        "c": 2,
        "why": "free — «бесплатно»: children don't have to pay."
       },
       {
        "t": "The lift is out of order.",
        "c": 0,
        "why": "Так сложились обстоятельства: we have to take the stairs."
       },
       {
        "t": "Do not touch the paintings.",
        "c": 1,
        "why": "Запрет: you mustn't touch the paintings."
       },
       {
        "t": "Tickets are not needed.",
        "c": 2,
        "why": "not needed — «не нужны»: you don't have to buy tickets."
       }
      ],
      "why": "Обязательно — must / have to; нельзя — mustn't; не нужно — don't have to."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "*mustn't* — нельзя. *don't / doesn't have to* — не нужно. he, she, it — *has to*. После must — без to.",
   "items": [
    {
     "q": "It's a free museum. You ___ pay to go in.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Музей бесплатный — платить *не нужно*: don't have to."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «нельзя». Платить никто не запрещает, просто не нужно: don't have to."
      },
      {
       "t": "doesn't have to",
       "why": "С you — *don't* have to."
      }
     ],
     "retry": {
      "q": "Tomorrow is Sunday, so I ___ get up early.",
      "opts": [
       {
        "t": "don't have to",
        "ok": true,
        "why": "В воскресенье вставать рано *не нужно*: don't have to."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «нельзя». Вставать рано никто не запрещает, просто не нужно: don't have to."
       },
       {
        "t": "doesn't have to",
        "why": "С I — *don't* have to."
       }
      ]
     }
    },
    {
     "q": "This is a nature reserve. You ___ pick the flowers.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "В заповеднике рвать цветы *нельзя*: mustn't."
      },
      {
       "t": "don't have to",
       "why": "don't have to — «не обязательно». А здесь запрет: mustn't."
      },
      {
       "t": "must",
       "why": "Наоборот: must — «обязательно». А рвать цветы нельзя: mustn't."
      }
     ],
     "retry": {
      "q": "Be careful! You ___ touch the wires.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Трогать провода *нельзя*, это опасно: mustn't."
       },
       {
        "t": "don't have to",
        "why": "don't have to — «не обязательно». А здесь запрет: mustn't."
       },
       {
        "t": "must",
        "why": "Наоборот: must — «обязательно». А трогать провода нельзя: mustn't."
       }
      ]
     }
    },
    {
     "q": "My sister ___ wear glasses because she can't see well.",
     "opts": [
      {
       "t": "has to",
       "ok": true,
       "why": "Так сложились обстоятельства (плохо видит), и she — *has to*."
      },
      {
       "t": "have to",
       "why": "С she — *has* to."
      },
      {
       "t": "must to",
       "why": "После must — без to. Здесь лучше has to: так сложились обстоятельства."
      }
     ],
     "retry": {
      "q": "Our dog is ill, so Dad ___ take him to the vet.",
      "opts": [
       {
        "t": "has to",
        "ok": true,
        "why": "Так сложились обстоятельства (собака заболела), и Dad (he) — *has to*."
       },
       {
        "t": "have to",
        "why": "С Dad (he) — *has* to."
       },
       {
        "t": "must to",
        "why": "После must — без to. Здесь лучше has to: так сложились обстоятельства."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила приюта",
   "hint": "Обязательно — *must*. Нельзя — *mustn't*. Не нужно — *don't have to*. Приходится из-за обстоятельств — *have to*.",
   "items": [
    {
     "names": [
      "Tom",
      "Mr Davis"
     ],
     "scene": "Том пришёл помогать в приют для животных. Мистер Дэвис объясняет правила.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! I'm here to help with the animals. What are the rules?"
      },
      {
       "who": 1,
       "t": "First, you ___ wash your hands before and after you touch the animals.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Это правило: руки мыть *обязательно* — must."
        },
        {
         "t": "mustn't",
         "why": "Наоборот: mustn't — «нельзя». А мыть руки нужно: must."
        },
        {
         "t": "must to",
         "why": "После must — без to: must wash."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Can I give the dogs some biscuits?"
      },
      {
       "who": 1,
       "t": "No, you ___ feed them. They're on a special diet.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Кормить собак *нельзя* — mustn't."
        },
        {
         "t": "don't have to",
         "why": "don't have to — «не обязательно». А здесь запрет: mustn't."
        },
        {
         "t": "haven't to",
         "why": "Так не говорят. Запрет — mustn't."
        }
       ]
      },
      {
       "who": 0,
       "t": "I see. And do I need to clean the cages?"
      },
      {
       "who": 1,
       "t": "No, you ___ do that. Our staff clean them every morning.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Чистить клетки *не нужно* — don't have to."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «нельзя». А Тому просто не нужно: don't have to."
        },
        {
         "t": "doesn't have to",
         "why": "С you — *don't* have to."
        }
       ]
      },
      {
       "who": 1,
       "t": "But our vet is ill today, so I ___ give the cats their medicine myself. You can help me!",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Так сложились обстоятельства (ветеринар заболел): I *have to*."
        },
        {
         "t": "has to",
         "why": "С I — *have* to."
        },
        {
         "t": "having to",
         "why": "Нужна форма have to: I have to give."
        }
       ]
      }
     ],
     "why": "must — обязательно; mustn't — нельзя; don't have to — не нужно; have to — приходится.",
     "retry": {
      "names": [
       "Lucy",
       "Mrs Hill"
      ],
      "scene": "Люси впервые пришла в конюшню. Миссис Хилл рассказывает правила.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Mrs Hill! Can I ride a horse today?"
       },
       {
        "who": 1,
        "t": "Yes, but you ___ wear a helmet. It's the rule.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Это правило: шлем *обязательно* — must."
         },
         {
          "t": "mustn't",
          "why": "Наоборот: mustn't — «нельзя». А шлем нужен: must."
         },
         {
          "t": "must to",
          "why": "После must — без to: must wear."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. Can I walk behind the horses?"
       },
       {
        "who": 1,
        "t": "No, you ___ do that. They might kick you.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Ходить сзади лошадей *нельзя* — mustn't."
         },
         {
          "t": "don't have to",
          "why": "don't have to — «не обязательно». А здесь запрет: mustn't."
         },
         {
          "t": "haven't to",
          "why": "Так не говорят. Запрет — mustn't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do I need my own riding boots?"
       },
       {
        "who": 1,
        "t": "No, you ___ bring them. We've got boots for everyone.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Свои сапоги приносить *не нужно* — don't have to."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «нельзя». А Люси просто не нужно: don't have to."
         },
         {
          "t": "doesn't have to",
          "why": "С you — *don't* have to."
         }
        ]
       },
       {
        "who": 1,
        "t": "And our stable boy is ill today, so I ___ clean the stables myself.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Так сложились обстоятельства (конюх заболел): I *have to*."
         },
         {
          "t": "has to",
          "why": "С I — *have* to."
         },
         {
          "t": "having to",
          "why": "Нужна форма have to: I have to clean."
         }
        ]
       }
      ],
      "why": "must — обязательно; mustn't — нельзя; don't have to — не нужно; have to — приходится."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "mustn't или don't have to?",
   "say": "Впиши mustn't, don't have to или doesn't have to.",
   "hint": "Опасно, запрещено — *mustn't*. Можно не делать, не нужно — *don't have to*; he, she, it — *doesn't have to*.",
   "items": [
    {
     "q": "You ___ leave food in your tent. Bears can smell it.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Это опасно — *нельзя*: mustn't.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "do not have to",
        "doesn't have to"
       ],
       "why": "don't have to — «не обязательно». А это опасно, значит нельзя: mustn't."
      }
     ],
     "other": "Запрет: mustn't.",
     "retry": {
      "q": "You ___ swim in this river. The current is very strong.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Это опасно — *нельзя*: mustn't.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "do not have to",
         "doesn't have to"
        ],
        "why": "don't have to — «не обязательно». А это опасно, значит нельзя: mustn't."
       }
      ],
      "other": "Запрет: mustn't."
     }
    },
    {
     "q": "Ben ___ walk the dog today. His brother has already done it.",
     "answers": [
      "doesn't have to",
      "does not have to"
     ],
     "why": "Бену *не нужно* — брат уже погулял; he — doesn't have to.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "mustn't — «нельзя». А Бену просто не нужно: doesn't have to."
      },
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "Ben — he, значит *doesn't* have to."
      }
     ],
     "other": "Не нужно: doesn't have to.",
     "retry": {
      "q": "Mum ___ cook tonight. We're going to a restaurant.",
      "answers": [
       "doesn't have to",
       "does not have to"
      ],
      "why": "Маме *не нужно* готовить; she — doesn't have to.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "mustn't — «нельзя». А маме просто не нужно: doesn't have to."
       },
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "Mum — she, значит *doesn't* have to."
       }
      ],
      "other": "Не нужно: doesn't have to."
     }
    },
    {
     "q": "You ___ come with us if you're tired. You can stay at home.",
     "answers": [
      "don't have to",
      "do not have to"
     ],
     "why": "Можно остаться дома — значит, идти *не обязательно*: don't have to.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "mustn't — «нельзя». А тут просто можно не идти: don't have to."
      },
      {
       "a": [
        "doesn't have to",
        "does not have to"
       ],
       "why": "С you — *don't* have to."
      }
     ],
     "other": "Не нужно: don't have to.",
     "retry": {
      "q": "We ___ take a taxi. The station is only five minutes away.",
      "answers": [
       "don't have to",
       "do not have to"
      ],
      "why": "Вокзал рядом — такси брать *не нужно*: don't have to.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "mustn't — «нельзя». А такси просто не нужно: don't have to."
       },
       {
        "a": [
         "doesn't have to",
         "does not have to"
        ],
        "why": "С we — *don't* have to."
       }
      ],
      "other": "Не нужно: don't have to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "mustn't — потому что опасно или запрещено. don't have to — потому что не нужно. have to — так сложилось. must — так велит правило.",
   "items": [
    {
     "pairs": [
      {
       "l": "You mustn't play with matches —",
       "r": "you might start a fire.",
       "why": "Нельзя играть со спичками: может начаться пожар."
      },
      {
       "l": "You don't have to wear a tie —",
       "r": "it isn't a formal party.",
       "why": "Галстук не нужен: вечеринка не официальная."
      },
      {
       "l": "I have to stay in bed —",
       "r": "the doctor says I've got flu.",
       "why": "Приходится лежать: врач сказал, что у меня грипп."
      },
      {
       "l": "You must wear a helmet —",
       "r": "it's the law for cyclists here.",
       "why": "Шлем обязателен: здесь такой закон."
      },
      {
       "l": "She doesn't have to cook tonight —",
       "r": "we're ordering pizza.",
       "why": "Ей не нужно готовить: мы закажем пиццу."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You mustn't feed the monkeys —",
        "r": "our food can make them ill.",
        "why": "Нельзя кормить обезьян: наша еда им вредна."
       },
       {
        "l": "You don't have to book a table —",
        "r": "the café is never busy.",
        "why": "Бронировать не нужно: в кафе всегда есть места."
       },
       {
        "l": "We have to walk to school today —",
        "r": "the buses aren't running.",
        "why": "Приходится идти пешком: автобусы не ходят."
       },
       {
        "l": "Passengers must show their tickets —",
        "r": "it's the railway's rule.",
        "why": "Билет показать обязательно: таково правило."
       },
       {
        "l": "He doesn't have to study tonight —",
        "r": "his exams are over.",
        "why": "Ему не нужно заниматься: экзамены закончились."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши предложение со словами из скобок. Сокращения (don't, mustn't) тоже засчитаем.",
   "hint": "Не нужно — *don't / doesn't have to*. Нельзя — *mustn't* + глагол без to. he, she, it — *has to*.",
   "items": [
    {
     "src": "It isn't necessary for you to bring any food. (have to)",
     "task": "Начни так: You …",
     "answers": [
      "You don't have to bring any food.",
      "You do not have to bring any food."
     ],
     "why": "«Не нужно» — *don't have to*.",
     "wrong": [
      {
       "a": [
        "You mustn't bring any food.",
        "You must not bring any food."
       ],
       "why": "mustn't — «нельзя». А здесь «не нужно»: don't have to."
      },
      {
       "a": [
        "You haven't to bring any food.",
        "You doesn't have to bring any food."
       ],
       "why": "Отрицание с you — *don't* have to."
      }
     ],
     "other": "Нужно: You don't have to + глагол.",
     "retry": {
      "src": "It isn't necessary for you to wear a uniform. (have to)",
      "task": "Начни так: You …",
      "answers": [
       "You don't have to wear a uniform.",
       "You do not have to wear a uniform."
      ],
      "why": "«Не нужно» — *don't have to*.",
      "wrong": [
       {
        "a": [
         "You mustn't wear a uniform.",
         "You must not wear a uniform."
        ],
        "why": "mustn't — «нельзя». А здесь «не нужно»: don't have to."
       },
       {
        "a": [
         "You haven't to wear a uniform.",
         "You doesn't have to wear a uniform."
        ],
        "why": "Отрицание с you — *don't* have to."
       }
      ],
      "other": "Нужно: You don't have to + глагол."
     }
    },
    {
     "src": "Don't touch the snakes! (mustn't)",
     "task": "Начни так: You …",
     "answers": [
      "You mustn't touch the snakes.",
      "You must not touch the snakes."
     ],
     "why": "Запрет — *mustn't* + глагол.",
     "wrong": [
      {
       "a": [
        "You don't have to touch the snakes."
       ],
       "why": "don't have to — «не обязательно». А это запрет: mustn't."
      },
      {
       "a": [
        "You mustn't to touch the snakes."
       ],
       "why": "После mustn't — глагол без to."
      }
     ],
     "other": "Нужно: You mustn't + глагол.",
     "retry": {
      "src": "Don't open the cage! (mustn't)",
      "task": "Начни так: You …",
      "answers": [
       "You mustn't open the cage.",
       "You must not open the cage."
      ],
      "why": "Запрет — *mustn't* + глагол.",
      "wrong": [
       {
        "a": [
         "You don't have to open the cage."
        ],
        "why": "don't have to — «не обязательно». А это запрет: mustn't."
       },
       {
        "a": [
         "You mustn't to open the cage."
        ],
        "why": "После mustn't — глагол без to."
       }
      ],
      "other": "Нужно: You mustn't + глагол."
     }
    },
    {
     "src": "It's necessary for Kate to take her medicine every day. (have to)",
     "task": "Начни так: Kate …",
     "answers": [
      "Kate has to take her medicine every day."
     ],
     "why": "Приходится из-за обстоятельств — *has to* (Kate — she).",
     "wrong": [
      {
       "a": [
        "Kate have to take her medicine every day."
       ],
       "why": "Kate — she, значит *has* to."
      },
      {
       "a": [
        "Kate has take her medicine every day.",
        "Kate has to takes her medicine every day."
       ],
       "why": "Нужно *has to* + начальная форма: has to take."
      }
     ],
     "other": "Нужно: Kate has to + глагол.",
     "retry": {
      "src": "It's necessary for my brother to wear glasses. (have to)",
      "task": "Начни так: My brother …",
      "answers": [
       "My brother has to wear glasses."
      ],
      "why": "Приходится из-за обстоятельств — *has to* (brother — he).",
      "wrong": [
       {
        "a": [
         "My brother have to wear glasses."
        ],
        "why": "brother — he, значит *has* to."
       },
       {
        "a": [
         "My brother has wear glasses.",
         "My brother has to wears glasses."
        ],
        "why": "Нужно *has to* + начальная форма: has to wear."
       }
      ],
      "other": "Нужно: My brother has to + глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что говорят правила?",
   "say": "Прочитай правила и реши, верно ли утверждение.",
   "hint": "*mustn't* — нельзя. *must* — обязательно. *don't have to* — не нужно, но можно.",
   "items": [
    {
     "q": "*Табличка в зоопарке:* «Visitors mustn't feed the animals. You don't have to buy a map — it's on our website. Children under 12 must come with an adult.» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You can give the monkeys a banana.",
       "ok": false,
       "why": "mustn't feed — кормить животных *нельзя*.",
       "brief": "Кормить нельзя."
      },
      {
       "s": "You need to buy a map.",
       "ok": false,
       "why": "don't have to buy — покупать карту *не нужно*.",
       "brief": "Карту покупать не нужно."
      },
      {
       "s": "You can look at the map on the website.",
       "ok": true,
       "why": "Да: карта есть на сайте, поэтому покупать её не нужно.",
       "brief": "Да, карта на сайте."
      },
      {
       "s": "A ten-year-old can visit the zoo alone.",
       "ok": false,
       "why": "Children under 12 must come with an adult — детям до 12 *обязательно* приходить со взрослым.",
       "brief": "Нет, только со взрослым."
      },
      {
       "s": "A ten-year-old needs to come with an adult.",
       "ok": true,
       "why": "must come with an adult — *обязательно* со взрослым.",
       "brief": "Да, обязательно со взрослым."
      }
     ],
     "why": "mustn't — нельзя; must — обязательно; don't have to — не нужно.",
     "retry": {
      "q": "*Правила бассейна:* «You must take a shower before you swim. You mustn't run near the pool. You don't have to bring a towel — we give them out for free.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "You need to take a shower before swimming.",
        "ok": true,
        "why": "must take a shower — душ *обязателен*.",
        "brief": "Да, обязательно."
       },
       {
        "s": "Running near the pool is OK.",
        "ok": false,
        "why": "mustn't run — бегать *нельзя*.",
        "brief": "Бегать нельзя."
       },
       {
        "s": "You need to bring your own towel.",
        "ok": false,
        "why": "don't have to bring — приносить полотенце *не нужно*.",
        "brief": "Полотенце приносить не нужно."
       },
       {
        "s": "Towels are free at the pool.",
        "ok": true,
        "why": "Да: we give them out for free — полотенца выдают бесплатно.",
        "brief": "Да, бесплатно."
       },
       {
        "s": "You can swim without taking a shower first.",
        "ok": false,
        "why": "must take a shower — сначала *обязательно* душ.",
        "brief": "Нет, сначала душ."
       }
      ],
      "why": "mustn't — нельзя; must — обязательно; don't have to — не нужно."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*mustn't* — нельзя. *don't / doesn't have to* — не нужно.",
   "items": [
    {
     "q": "Четыре предложения значат «нельзя». Одно — нет. Найди его.",
     "cards": [
      {
       "t": "You don't have to wait for me.",
       "ok": true,
       "why": "don't have to — «не нужно ждать», а не «нельзя»."
      },
      {
       "t": "You mustn't cross the road on red.",
       "why": "Подходит: mustn't — нельзя."
      },
      {
       "t": "Visitors mustn't touch the exhibits.",
       "why": "Подходит: mustn't — нельзя."
      },
      {
       "t": "Dogs mustn't go on the beach.",
       "why": "Подходит: mustn't — нельзя."
      },
      {
       "t": "Cyclists mustn't ride on the pavement.",
       "why": "Подходит: mustn't — нельзя."
      }
     ],
     "why": "mustn't — нельзя; don't have to — не нужно.",
     "retry": {
      "q": "Четыре предложения значат «не нужно». Одно — нет. Найди его.",
      "cards": [
       {
        "t": "You mustn't light fires in the forest.",
        "ok": true,
        "why": "mustn't — «нельзя», а не «не нужно»."
       },
       {
        "t": "You don't have to bring a tent.",
        "why": "Подходит: don't have to — не нужно."
       },
       {
        "t": "She doesn't have to get up early.",
        "why": "Подходит: doesn't have to — не нужно."
       },
       {
        "t": "We don't have to hurry.",
        "why": "Подходит: don't have to — не нужно."
       },
       {
        "t": "He doesn't have to wear a uniform.",
        "why": "Подходит: doesn't have to — не нужно."
       }
      ],
      "why": "mustn't — нельзя; don't have to — не нужно."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "must + глагол без to. «Не нужно» — *don't / doesn't have to* + глагол.",
   "items": [
    {
     "ru": "В парке собаку нужно держать на поводке.",
     "words": [
      "You",
      "must",
      "keep",
      "your",
      "dog",
      "on",
      "a",
      "lead",
      "in",
      "the",
      "park."
     ],
     "extra": [
      "to"
     ],
     "answer": "You must keep your dog on a lead in the park.",
     "alt": [
      "In the park you must keep your dog on a lead."
     ],
     "why": "Правило: *must* + глагол без to.",
     "extraWhy": {
      "to": "После must — глагол без *to*."
     },
     "wrong": [],
     "other": "You + must + глагол + …",
     "retry": {
      "ru": "На лодке нужно надевать спасательный жилет.",
      "words": [
       "You",
       "must",
       "wear",
       "a",
       "life",
       "jacket",
       "on",
       "the",
       "boat."
      ],
      "extra": [
       "to"
      ],
      "answer": "You must wear a life jacket on the boat.",
      "alt": [
       "On the boat you must wear a life jacket."
      ],
      "why": "Правило: *must* + глагол без to.",
      "extraWhy": {
       "to": "После must — глагол без *to*."
      },
      "wrong": [],
      "other": "You + must + глагол + …"
     }
    },
    {
     "ru": "Ему не нужно платить за билет.",
     "words": [
      "He",
      "doesn't",
      "have",
      "to",
      "pay",
      "for",
      "the",
      "ticket."
     ],
     "extra": [
      "mustn't"
     ],
     "answer": "He doesn't have to pay for the ticket.",
     "why": "«Не нужно» — *doesn't have to* (he).",
     "extraWhy": {
      "mustn't": "mustn't — «нельзя». «Не нужно» — doesn't have to."
     },
     "wrong": [],
     "other": "He + doesn't have to + глагол + …",
     "retry": {
      "ru": "Нам не нужно ждать автобус.",
      "words": [
       "We",
       "don't",
       "have",
       "to",
       "wait",
       "for",
       "the",
       "bus."
      ],
      "extra": [
       "mustn't"
      ],
      "answer": "We don't have to wait for the bus.",
      "why": "«Не нужно» — *don't have to* (we).",
      "extraWhy": {
       "mustn't": "mustn't — «нельзя». «Не нужно» — don't have to."
      },
      "wrong": [],
      "other": "We + don't have to + глагол + …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово (или слова).",
   "hint": "he, she, it — *has to*, но *doesn't have* to. «Не нужно» — *don't have to*, а mustn't — «нельзя».",
   "items": [
    {
     "s": "My sister have to feed the fish every day.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "sister — she, значит *has* to.",
     "wrong": [
      {
       "a": [
        "had",
        "having"
       ],
       "why": "Речь о том, что происходит каждый день: she *has* to."
      }
     ],
     "pick": {
      "3": "to — верно: has *to* feed."
     },
     "retry": {
      "s": "Tom have to clean his room every Saturday.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "Tom — he, значит *has* to.",
      "wrong": [
       {
        "a": [
         "had",
         "having"
        ],
        "why": "Речь о том, что происходит каждую субботу: he *has* to."
       }
      ],
      "pick": {
       "2": "to — верно: has *to* clean."
      }
     }
    },
    {
     "s": "It's a free concert, so we mustn't buy tickets.",
     "bad": 6,
     "fix": [
      "don't have to",
      "do not have to",
      "needn't"
     ],
     "why": "Концерт бесплатный — билеты покупать *не нужно*: don't have to.",
     "wrong": [
      {
       "a": [
        "must",
        "doesn't have to"
       ],
       "why": "Нужно «не обязательно» с we: don't have to."
      }
     ],
     "pick": {
      "2": "free — верно: концерт бесплатный."
     },
     "retry": {
      "s": "It's Saturday, so the kids mustn't go to school.",
      "bad": 5,
      "fix": [
       "don't have to",
       "do not have to",
       "needn't"
      ],
      "why": "Суббота — в школу идти *не нужно*: don't have to.",
      "wrong": [
       {
        "a": [
         "must",
         "doesn't have to"
        ],
        "why": "Нужно «не обязательно» с kids (they): don't have to."
       }
      ],
      "pick": {
       "1": "Saturday — верно: в субботу школы нет."
      }
     }
    },
    {
     "s": "She doesn't has to work today.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После doesn't — начальная форма: doesn't *have* to.",
     "wrong": [
      {
       "a": [
        "had",
        "having"
       ],
       "why": "После doesn't — начальная форма: have."
      }
     ],
     "pick": {
      "1": "doesn't — верно: she doesn't have to."
     },
     "retry": {
      "s": "He doesn't has to wear a suit.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После doesn't — начальная форма: doesn't *have* to.",
      "wrong": [
       {
        "a": [
         "had",
         "having"
        ],
        "why": "После doesn't — начальная форма: have."
       }
      ],
      "pick": {
       "1": "doesn't — верно: he doesn't have to."
      }
     }
    }
   ]
  }
 ]
};
