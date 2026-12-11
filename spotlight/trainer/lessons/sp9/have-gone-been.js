/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-have-gone-been",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect vs Past Simple",
 "title": "has gone to / has been to / has been in",
 "memo": {
  "rule": "Три похожие формы — три разных смысла: {o:has gone to} — уехал туда и ещё *не вернулся*; {g:has been to} — *побывал* там и вернулся; {b:has been in} — *находится* там уже какое-то время.",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{o:gone to}",
     "уехал (ушёл) и ещё не вернулся",
     "Dad {o:has gone to} the shop.\nПапа ушёл в магазин (его нет дома)."
    ],
    [
     "{g:been to}",
     "был там и вернулся",
     "I{g:'ve been to} Scotland twice.\nЯ дважды был в Шотландии."
    ],
    [
     "{b:been in}",
     "находится там уже сколько-то (for / since)",
     "Kate {b:has been in} London for a week.\nКейт уже неделю в Лондоне."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I have gone to Paris twice.",
    "good": "I have been to Paris twice.",
    "why": "Съездил и вернулся — *been to*."
   },
   {
    "bad": "Where's Tom? — He has been to the library.",
    "good": "Where's Tom? — He has gone to the library.",
    "why": "Его сейчас нет — ушёл и не вернулся: *gone to*."
   },
   {
    "bad": "She has been to Rome since Monday.",
    "good": "She has been in Rome since Monday.",
    "why": "Находится там с понедельника — *been in*."
   }
  ],
  "remember": "Человека нет — он там → {o:gone to}. Вернулся и рассказывает → {g:been to}. Находится там уже сколько-то (for / since) → {b:been in}.",
  "note": "С ever / never / twice / three times — почти всегда *been to*: Have you ever been to India? Вместо been in иногда бывает been at: She's been at the camp for a week.",
  "examples": [
   {
    "en": "Grandma has gone to the market to buy flowers for the party.",
    "ru": "Бабушка ушла на рынок купить цветы к празднику."
   },
   {
    "en": "Have you ever been to a carnival?",
    "ru": "Ты когда-нибудь бывал на карнавале?"
   },
   {
    "en": "We've been to Edinburgh for Hogmanay twice.",
    "ru": "Мы дважды ездили в Эдинбург на Хогманай."
   },
   {
    "en": "My cousin has been in Moscow since September.",
    "ru": "Мой двоюродный брат в Москве с сентября."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "q": "Where's Mum? — She ___ the supermarket to buy things for the party. She'll be back soon.",
     "opts": [
      {
       "t": "has gone to",
       "ok": true,
       "why": "Мамы сейчас нет — ушла и ещё не вернулась: *has gone to*."
      },
      {
       "t": "has been to",
       "why": "*has been to* — «сходила и вернулась». Но мамы сейчас нет дома, она там: *has gone to*."
      },
      {
       "t": "has been in",
       "why": "*has been in* — «находится там уже сколько-то (for / since)». Здесь важно, что ушла и ещё не вернулась: *has gone to*."
      }
     ],
     "retry": {
      "q": "Where are Jack and Lily? — They ___ the park to put up decorations for the festival.",
      "opts": [
       {
        "t": "have gone to",
        "ok": true,
        "why": "Их сейчас нет — ушли и ещё не вернулись: *have gone to*."
       },
       {
        "t": "have been to",
        "why": "*have been to* — «сходили и вернулись». Но их сейчас нет, они там: *have gone to*."
       },
       {
        "t": "have been in",
        "why": "*have been in* — «находятся там уже сколько-то (for / since)». Здесь важно, что ушли и ещё не вернулись: *have gone to*."
       }
      ]
     }
    },
    {
     "q": "I ___ Edinburgh three times. I love the Hogmanay celebrations there!",
     "opts": [
      {
       "t": "have been to",
       "ok": true,
       "why": "Ездил три раза и вернулся — опыт: *have been to*."
      },
      {
       "t": "have gone to",
       "why": "*gone to* — «уехал и ещё там». А я дома и рассказываю: *have been to*."
      },
      {
       "t": "has been to",
       "why": "С I нужно *have*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ India twice — they went to a wedding there.",
      "opts": [
       {
        "t": "have been to",
        "ok": true,
        "why": "Ездили дважды и вернулись — опыт: *have been to*."
       },
       {
        "t": "have gone to",
        "why": "*gone to* — «уехали и ещё там». А они уже съездили и вернулись: *have been to*."
       },
       {
        "t": "has been to",
        "why": "My grandparents = they → *have*."
       }
      ]
     }
    },
    {
     "q": "Aunt Mary ___ Paris since Monday. She's visiting her friend.",
     "opts": [
      {
       "t": "has been in",
       "ok": true,
       "why": "Находится там с понедельника — *has been in*."
      },
      {
       "t": "has been to",
       "why": "*been to* — «побывала и вернулась», с since так не говорят. Она там до сих пор: *has been in*."
      },
      {
       "t": "has gone to",
       "why": "*gone to* не сочетается с since. «Находится там с понедельника» — *has been in*."
      }
     ],
     "retry": {
      "q": "My brother ___ hospital for three days. He broke his leg.",
      "opts": [
       {
        "t": "has been in",
        "ok": true,
        "why": "Лежит в больнице уже три дня — *has been in*."
       },
       {
        "t": "has been to",
        "why": "*been to* — «сходил и вернулся», с for three days так не говорят. Он там до сих пор: *has been in*."
       },
       {
        "t": "has gone to",
        "why": "*gone to* не сочетается с for three days. «Находится там уже три дня» — *has been in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Ушёл, побывал или находится?",
   "say": "Какое слово пропущено? Разложи предложения по столбикам.",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "cols": [
      "gone to\nуехал, ещё там",
      "been to\nпобывал",
      "been in\nтам уже сколько-то"
     ],
     "cards": [
      {
       "t": "Tom isn't at home. He's … the stadium.",
       "c": 0,
       "why": "Тома нет дома — ушёл и ещё там: He's *gone to* the stadium."
      },
      {
       "t": "Grandma isn't here. She's … the market.",
       "c": 0,
       "why": "Бабушки нет — ушла и ещё там: She's *gone to* the market."
      },
      {
       "t": "Tom has … the stadium twice. He liked it.",
       "c": 1,
       "why": "Ходил дважды и вернулся: Tom has *been to* the stadium twice."
      },
      {
       "t": "Have you ever … Rome?",
       "c": 1,
       "why": "Опыт (ever): Have you ever *been to* Rome?"
      },
      {
       "t": "We've … London since Friday — what a great trip!",
       "c": 2,
       "why": "Находимся там с пятницы: We've *been in* London since Friday."
      },
      {
       "t": "Grandpa has … hospital for a week.",
       "c": 2,
       "why": "Лежит там уже неделю: Grandpa has *been in* hospital for a week."
      }
     ],
     "why": "gone to — человека нет, он там. been to — побывал и вернулся. been in — находится там уже сколько-то (for / since).",
     "retry": {
      "cols": [
       "gone to\nуехал, ещё там",
       "been to\nпобывал",
       "been in\nтам уже сколько-то"
      ],
      "cards": [
       {
        "t": "The kids aren't here. They've … the cinema.",
        "c": 0,
        "why": "Детей нет — ушли и ещё там: They've *gone to* the cinema."
       },
       {
        "t": "Dad isn't at home. He's … work.",
        "c": 0,
        "why": "Папы нет дома — ушёл и ещё там: He's *gone to* work."
       },
       {
        "t": "I've … a real Indian wedding once.",
        "c": 1,
        "why": "Был однажды и вернулся: I've *been to* a real Indian wedding once."
       },
       {
        "t": "I've never … Scotland.",
        "c": 1,
        "why": "Опыт (never): I've never *been to* Scotland."
       },
       {
        "t": "My cousins have … Spain for a month. They're coming back next week.",
        "c": 2,
        "why": "Находятся там уже месяц: My cousins have *been in* Spain for a month."
       },
       {
        "t": "Kate has … bed since nine — she's very tired.",
        "c": 2,
        "why": "Лежит в кровати с девяти: Kate has *been in* bed since nine."
       }
      ],
      "why": "gone to — человека нет, он там. been to — побывал и вернулся. been in — находится там уже сколько-то (for / since)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "gone, been или in?",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since). Впиши одно слово.",
   "items": [
    {
     "q": "Where's Leo? — He's ___ to the bakery for the birthday cake.",
     "answers": [
      "gone"
     ],
     "why": "Лео сейчас нет — ушёл и ещё не вернулся: *He's gone to*.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "*been to* — «сходил и вернулся». Но Лео сейчас нет: *gone*."
      }
     ],
     "other": "Нужно одно слово: gone или been.",
     "retry": {
      "q": "Where are the girls? — They've ___ to the hairdresser's before the wedding.",
      "answers": [
       "gone"
      ],
      "why": "Девочек сейчас нет — ушли и ещё не вернулись: *They've gone to*.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "*been to* — «сходили и вернулись». Но девочек сейчас нет: *gone*."
       }
      ],
      "other": "Нужно одно слово: gone или been."
     }
    },
    {
     "q": "Have you ever ___ to a fireworks festival?",
     "answers": [
      "been"
     ],
     "why": "Опыт (ever) — *Have you ever been to…?*",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "С ever спрашивают про опыт: побывал и вернулся — *been*."
      }
     ],
     "other": "Нужно одно слово: gone или been.",
     "retry": {
      "q": "We've ___ to Hogmanay in Edinburgh twice.",
      "answers": [
       "been"
      ],
      "why": "Ездили дважды и вернулись — *We've been to*.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "*gone to* — «уехали и ещё там». А мы съездили дважды и рассказываем: *been*."
       }
      ],
      "other": "Нужно одно слово: gone или been."
     }
    },
    {
     "q": "My sister has been ___ Moscow for two weeks — she's studying there.",
     "answers": [
      "in"
     ],
     "why": "Находится там уже две недели — *has been in*.",
     "wrong": [
      {
       "a": [
        "to"
       ],
       "why": "*been to* — «побывала и вернулась». А она там уже две недели и сейчас: *been in*."
      },
      {
       "a": [
        "at"
       ],
       "why": "С названием города — *in*: been in Moscow."
      }
     ],
     "other": "Нужно одно слово — предлог.",
     "retry": {
      "q": "Grandpa has been ___ hospital since Tuesday.",
      "answers": [
       "in"
      ],
      "why": "Лежит в больнице со вторника — *has been in hospital*.",
      "wrong": [
       {
        "a": [
         "to"
        ],
        "why": "*been to hospital* — «сходил в больницу и вернулся». А он там со вторника: *been in*."
       }
      ],
      "other": "Нужно одно слово — предлог."
     }
    },
    {
     "q": "I'm back! I've ___ to the post office — all the invitations are sent.",
     "answers": [
      "been"
     ],
     "why": "Сходил и вернулся (I'm back!) — *I've been to*.",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "*gone to* — «ушёл и ещё там». А я уже вернулся: *been*."
      }
     ],
     "other": "Нужно одно слово: gone или been.",
     "retry": {
      "q": "Mum's just ___ to the shops, but she'll be back in ten minutes.",
      "answers": [
       "gone"
      ],
      "why": "Мама только что ушла и ещё не вернулась — *has gone to*.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "*been to* — «сходила и вернулась». А мама ещё в магазине: *gone*."
       }
      ],
      "other": "Нужно одно слово: gone или been."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А Том дома?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "names": [
      "Max",
      "Lily"
     ],
     "scene": "Макс звонит другу Тому. Трубку берёт сестра Тома Лили.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Lily! Is Tom at home?"
      },
      {
       "who": 1,
       "t": "No, sorry. He ___ the sports centre.",
       "opts": [
        {
         "t": "has gone to",
         "ok": true,
         "why": "Тома нет дома — ушёл и ещё там: *has gone to*."
        },
        {
         "t": "has been to",
         "why": "*has been to* — «сходил и вернулся». Но Тома сейчас нет: *has gone to*."
        },
        {
         "t": "has been in",
         "why": "*has been in* говорят, когда важно, сколько уже там (for / since). Здесь — просто ушёл и ещё не вернулся: *has gone to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh. When will he be back?"
      },
      {
       "who": 1,
       "t": "In an hour. He ___ there since three, so he'll be tired!",
       "opts": [
        {
         "t": "has been",
         "ok": true,
         "why": "Находится там с трёх — *has been there* (перед there предлог не нужен)."
        },
        {
         "t": "has gone",
         "why": "*gone* не сочетается с since. «Находится там с трёх» — *has been there*."
        },
        {
         "t": "went",
         "why": "С since (до сих пор) — Present Perfect: *has been there*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. By the way, ___ the new skate park? It's great!",
       "opts": [
        {
         "t": "have you been to",
         "ok": true,
         "why": "Спрашиваем про опыт — побывала ли: *have you been to*."
        },
        {
         "t": "have you gone to",
         "why": "*gone to* — «ушла и ещё там». Но Лили дома: *have you been to*."
        },
        {
         "t": "have you been in",
         "why": "*been in* — «находишься там уже сколько-то». А спрашиваем, побывала ли: *have you been to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, we went there last weekend."
      }
     ],
     "why": "Тома нет — *has gone to*. Там с трёх — *has been there since three*. Опыт — *have you been to*.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт и Сэм хотят вместе пойти на летний фестиваль.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, ___ the summer festival in our town?",
        "opts": [
         {
          "t": "have you ever been to",
          "ok": true,
          "why": "Спрашиваем про опыт (ever): *have you ever been to*."
         },
         {
          "t": "have you ever gone to",
          "why": "С ever спрашивают, побывал ли и вернулся: *been to*, а не gone to."
         },
         {
          "t": "have you ever been in",
          "why": "*been in* — «находишься там уже сколько-то». Про опыт — *been to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, never. But my parents ___ it twice.",
        "opts": [
         {
          "t": "have been to",
          "ok": true,
          "why": "Были дважды и вернулись — *have been to*."
         },
         {
          "t": "have gone to",
          "why": "*gone to* — «уехали и ещё там». А они ходили дважды: *have been to*."
         },
         {
          "t": "has been to",
          "why": "My parents = they → *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's go together! Can I talk to your brother about it?"
       },
       {
        "who": 1,
        "t": "He isn't here. He ___ London on a school trip.",
        "opts": [
         {
          "t": "has gone to",
          "ok": true,
          "why": "Брата сейчас нет — уехал и ещё там: *has gone to*."
         },
         {
          "t": "has been to",
          "why": "*has been to* — «съездил и вернулся». Но его сейчас нет: *has gone to*."
         },
         {
          "t": "have gone to",
          "why": "He → *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky him! How long ___ there?",
        "opts": [
         {
          "t": "has he been",
          "ok": true,
          "why": "Спрашиваем, сколько он уже там: *How long has he been there?*"
         },
         {
          "t": "has he gone",
          "why": "*gone* не сочетается с How long. «Сколько он уже там» — *has he been there*."
         },
         {
          "t": "did he go",
          "why": "Спрашиваем, сколько он там до сих пор, — Present Perfect: *has he been*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Since Monday. He's coming back on Friday."
       }
      ],
      "why": "Опыт — *have you ever been to*, *have been to it twice*. Брата нет — *has gone to*. Сколько он там — *How long has he been there?*"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кого нет дома?",
   "hint": "Нужно *gone* — «ушёл и ещё не вернулся». *been to* — «побывал и вернулся», это не то.",
   "items": [
    {
     "task": "Нажми на gone / been там, где человек ушёл и ещё не вернулся.",
     "text": "Our flat is very quiet today. Mum has gone to the market. Dad has been to the bank, and now he's cooking lunch. My sister has gone to her friend's party. I've never been to a party on a Monday!",
     "ok": [
      8,
      26
     ],
     "notes": {
      "14": "*has been to the bank* — сходил и вернулся (сейчас готовит обед дома).",
      "33": "*have never been to* — про опыт, а не про то, кто ушёл."
     },
     "why": "Ушли и ещё не вернулись: Mum has *gone* to the market, my sister has *gone* to her friend's party. Dad has *been* to the bank — уже дома.",
     "retry": {
      "task": "Нажми на gone / been там, где человек ушёл и ещё не вернулся.",
      "text": "It's the day of the school festival. Our teacher has gone to the hall to check the stage. Jack has been to the shop and bought balloons. The twins have gone home to get their costumes. I've been to this festival twice before.",
      "ok": [
       10,
       30
      ],
      "notes": {
       "20": "*has been to the shop* — сходил и вернулся (шарики уже купил).",
       "37": "*have been to this festival twice* — про опыт, а не про то, кто ушёл."
      },
      "why": "Ушли и ещё не вернулись: our teacher has *gone* to the hall, the twins have *gone* home. Jack has *been* to the shop — уже вернулся."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь одно предложение",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "src": "Dad went to the airport. He isn't back yet.",
     "task": "Скажи одним предложением с has gone / has been.",
     "answers": [
      "Dad has gone to the airport.",
      "Dad's gone to the airport."
     ],
     "why": "Уехал и ещё не вернулся — *has gone to*.",
     "wrong": [
      {
       "a": [
        "Dad has been to the airport.",
        "Dad's been to the airport."
       ],
       "why": "*has been to* — «съездил и вернулся». А он ещё не вернулся: *has gone to*."
      }
     ],
     "other": "Начни так: Dad has …",
     "retry": {
      "src": "Kate went to the shops. She isn't back yet.",
      "task": "Скажи одним предложением с has gone / has been.",
      "answers": [
       "Kate has gone to the shops.",
       "Kate's gone to the shops."
      ],
      "why": "Ушла и ещё не вернулась — *has gone to*.",
      "wrong": [
       {
        "a": [
         "Kate has been to the shops.",
         "Kate's been to the shops."
        ],
        "why": "*has been to* — «сходила и вернулась». А она ещё не вернулась: *has gone to*."
       }
      ],
      "other": "Начни так: Kate has …"
     }
    },
    {
     "src": "Leo went to Italy. He came back last week.",
     "task": "Скажи одним предложением с has gone / has been (без last week).",
     "answers": [
      "Leo has been to Italy.",
      "Leo's been to Italy."
     ],
     "why": "Съездил и вернулся — *has been to*.",
     "wrong": [
      {
       "a": [
        "Leo has gone to Italy.",
        "Leo's gone to Italy."
       ],
       "why": "*has gone to* — «уехал и ещё там». А он уже вернулся: *has been to*."
      },
      {
       "a": [
        "Leo has been to Italy last week."
       ],
       "why": "С last week Present Perfect не ставят — убери время: *Leo has been to Italy*."
      }
     ],
     "other": "Начни так: Leo has …",
     "retry": {
      "src": "My parents went to Scotland. They came back yesterday.",
      "task": "Скажи одним предложением с have gone / have been (без yesterday).",
      "answers": [
       "My parents have been to Scotland."
      ],
      "why": "Съездили и вернулись — *have been to*.",
      "wrong": [
       {
        "a": [
         "My parents have gone to Scotland."
        ],
        "why": "*have gone to* — «уехали и ещё там». А они уже вернулись: *have been to*."
       },
       {
        "a": [
         "My parents has been to Scotland."
        ],
        "why": "My parents = they → *have*."
       }
      ],
      "other": "Начни так: My parents have …"
     }
    },
    {
     "src": "Emma arrived in Paris on Monday. She is still there.",
     "task": "Составь одно предложение с since.",
     "answers": [
      "Emma has been in Paris since Monday.",
      "Emma's been in Paris since Monday."
     ],
     "why": "Находится там с понедельника — *has been in … since Monday*.",
     "wrong": [
      {
       "a": [
        "Emma has been to Paris since Monday."
       ],
       "why": "*been to* — «побывала», с since не сочетается. Она там до сих пор: *been in*."
      },
      {
       "a": [
        "Emma has gone to Paris since Monday."
       ],
       "why": "*gone to* с since не сочетается: *has been in Paris since Monday*."
      },
      {
       "a": [
        "Emma is in Paris since Monday."
       ],
       "why": "С since (до сих пор) — Present Perfect: *has been in*."
      }
     ],
     "other": "Начни так: Emma has been …",
     "retry": {
      "src": "My cousin arrived in London three days ago. She is still there.",
      "task": "Составь одно предложение с for.",
      "answers": [
       "My cousin has been in London for three days.",
       "My cousin's been in London for three days."
      ],
      "why": "Находится там уже три дня — *has been in … for three days*.",
      "wrong": [
       {
        "a": [
         "My cousin has been to London for three days."
        ],
        "why": "*been to* — «побывала», с for (до сих пор) не сочетается. Она там сейчас: *been in*."
       },
       {
        "a": [
         "My cousin has gone to London for three days."
        ],
        "why": "*has gone to London for three days* — «уехала в Лондон на три дня» (на какой срок). А нужно сказать, что она уже три дня там: *has been in London for three days*."
       },
       {
        "a": [
         "My cousin is in London for three days."
        ],
        "why": "Сколько уже длится (for) — Present Perfect: *has been in*."
       }
      ],
      "other": "Начни так: My cousin has been …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение и его смысл.",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since). Past Simple — когда сказано, когда это было.",
   "items": [
    {
     "pairs": [
      {
       "l": "He's gone to Spain.",
       "r": "Он сейчас в Испании или едет туда.",
       "why": "*gone to* — уехал и ещё не вернулся."
      },
      {
       "l": "He's been to Spain.",
       "r": "Он когда-то был в Испании и вернулся.",
       "why": "*been to* — побывал, вернулся."
      },
      {
       "l": "He's been in Spain for a month.",
       "r": "Он уже месяц находится в Испании.",
       "why": "*been in* + for — находится там уже месяц."
      },
      {
       "l": "He went to Spain last year.",
       "r": "Он ездил в Испанию в прошлом году.",
       "why": "Время сказано (last year) — Past Simple."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "They've gone to the concert.",
        "r": "Они ушли на концерт, их нет дома.",
        "why": "*gone to* — ушли и ещё не вернулись."
       },
       {
        "l": "They've been to the concert.",
        "r": "Они сходили на концерт и уже вернулись.",
        "why": "*been to* — побывали, вернулись."
       },
       {
        "l": "They've been in the concert hall for two hours.",
        "r": "Они уже два часа в концертном зале.",
        "why": "*been in* + for — находятся там уже два часа."
       },
       {
        "l": "They went to a concert on Saturday.",
        "r": "Они ходили на концерт в субботу.",
        "why": "Время сказано (on Saturday) — Past Simple."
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
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "s": "I have gone to Paris three times.",
     "bad": 2,
     "fix": [
      "been"
     ],
     "why": "Ездил три раза и вернулся — *have been to*.",
     "wrong": [
      {
       "a": [
        "went"
       ],
       "why": "После have — 3-я форма. А по смыслу «побывал» — *been*."
      }
     ],
     "retry": {
      "s": "We have gone to this festival twice.",
      "bad": 2,
      "fix": [
       "been"
      ],
      "why": "Были дважды и вернулись — *have been to*.",
      "wrong": [
       {
        "a": [
         "went"
        ],
        "why": "После have — 3-я форма. А по смыслу «побывали» — *been*."
       }
      ]
     }
    },
    {
     "s": "Where's Grandpa? — He's been to the garden to pick some flowers.",
     "bad": 4,
     "fix": [
      "gone"
     ],
     "why": "Дедушки сейчас нет — ушёл и ещё там: *He's gone to*.",
     "wrong": [
      {
       "a": [
        "went"
       ],
       "why": "После 's (= has) — 3-я форма: *gone*."
      }
     ],
     "retry": {
      "s": "Sorry, Anna isn't here. She's been to the library.",
      "bad": 5,
      "fix": [
       "gone"
      ],
      "why": "Анны сейчас нет — ушла и ещё там: *She's gone to*.",
      "wrong": [
       {
        "a": [
         "went"
        ],
        "why": "После 's (= has) — 3-я форма: *gone*."
       }
      ]
     }
    },
    {
     "s": "My aunt has been to Rome since Saturday.",
     "bad": 4,
     "fix": [
      "in"
     ],
     "why": "Находится там с субботы — *has been in*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "С названием города — *in*: been in Rome."
      }
     ],
     "retry": {
      "s": "Kate has been to Spain for a month.",
      "bad": 3,
      "fix": [
       "in"
      ],
      "why": "Находится там уже месяц — *has been in*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "Со страной — *in*: been in Spain."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since).",
   "items": [
    {
     "q": "Правильно ли выбрано gone / been / in?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Mum isn't here. She's gone to the shops.",
       "ok": true,
       "why": "Всё верно: мамы нет — ушла и ещё там.",
       "brief": "Нет дома → gone to."
      },
      {
       "s": "I've gone to London twice.",
       "ok": false,
       "why": "Съездил дважды и вернулся — *I've been to London twice*.",
       "brief": "Побывал → been to."
      },
      {
       "s": "Have you ever been to a Chinese New Year parade?",
       "ok": true,
       "why": "Всё верно: опыт (ever) — been to.",
       "brief": "Опыт → been to."
      },
      {
       "s": "Grandpa has been to hospital since Friday.",
       "ok": false,
       "why": "Лежит там с пятницы — *Grandpa has been in hospital since Friday*.",
       "brief": "since → been in."
      },
      {
       "s": "Where's Ben? — He's been to school. He'll be back at three.",
       "ok": false,
       "why": "Бена сейчас нет — *He's gone to school*.",
       "brief": "Нет дома → gone to."
      }
     ],
     "why": "gone to — нет здесь, он там; been to — побывал; been in — находится там уже сколько-то.",
     "retry": {
      "q": "Правильно ли выбрано gone / been / in?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We've been to Paris three times.",
        "ok": true,
        "why": "Всё верно: ездили три раза и вернулись.",
        "brief": "Побывали → been to."
       },
       {
        "s": "Lucy isn't at home — she's been to the dentist.",
        "ok": false,
        "why": "Люси нет дома — *she's gone to the dentist*.",
        "brief": "Нет дома → gone to."
       },
       {
        "s": "My uncle has been in Canada for six months.",
        "ok": true,
        "why": "Всё верно: находится там уже полгода.",
        "brief": "for → been in."
       },
       {
        "s": "Have you ever gone to a music festival?",
        "ok": false,
        "why": "Опыт (ever) — *Have you ever been to a music festival?*",
        "brief": "Опыт → been to."
       },
       {
        "s": "Dad has gone to work. He'll be home at six.",
        "ok": true,
        "why": "Всё верно: папы нет — ушёл и ещё там.",
        "brief": "Нет дома → gone to."
       }
      ],
      "why": "gone to — нет здесь, он там; been to — побывал; been in — находится там уже сколько-то."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*has gone to* — уехал (ушёл) и ещё там или в пути. *has been to* — побывал и вернулся. *has been in* — находится там уже какое-то время (for / since). Одно слово лишнее.",
   "items": [
    {
     "ru": "Папа ушёл на рынок (его нет дома).",
     "words": [
      "Dad",
      "has",
      "gone",
      "to",
      "the",
      "market"
     ],
     "extra": [
      "been"
     ],
     "answer": "Dad has gone to the market.",
     "why": "Ушёл и ещё не вернулся — *has gone to*.",
     "extraWhy": {
      "been": "*has been to* — «сходил и вернулся». А папы нет дома: *gone*."
     },
     "other": "Начни с Dad has …",
     "retry": {
      "ru": "Мои друзья ушли в кино (их ещё нет).",
      "words": [
       "My",
       "friends",
       "have",
       "gone",
       "to",
       "the",
       "cinema"
      ],
      "extra": [
       "been"
      ],
      "answer": "My friends have gone to the cinema.",
      "why": "Ушли и ещё не вернулись — *have gone to*.",
      "extraWhy": {
       "been": "*have been to* — «сходили и вернулись». А их ещё нет: *gone*."
      },
      "other": "Начни с My friends have …"
     }
    },
    {
     "ru": "Ты когда-нибудь был в Шотландии?",
     "words": [
      "have",
      "you",
      "ever",
      "been",
      "to",
      "Scotland"
     ],
     "extra": [
      "gone"
     ],
     "answer": "Have you ever been to Scotland?",
     "why": "Опыт (ever) — *Have you ever been to…?*",
     "extraWhy": {
      "gone": "С ever спрашиваем, побывал ли и вернулся: *been to*, а не gone."
     },
     "other": "Начни с Have you ever …",
     "retry": {
      "ru": "Моя тётя уже неделю в Риме.",
      "words": [
       "My",
       "aunt",
       "has",
       "been",
       "in",
       "Rome",
       "for",
       "a",
       "week"
      ],
      "extra": [
       "to"
      ],
      "answer": "My aunt has been in Rome for a week.",
      "why": "Находится там уже неделю — *has been in … for a week*.",
      "extraWhy": {
       "to": "*been to* — «побывала». Она там сейчас: *been in*."
      },
      "other": "Начни с My aunt has been …"
     }
    }
   ]
  }
 ]
};
