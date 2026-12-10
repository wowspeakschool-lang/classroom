/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-continuous-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm wrapping, she's baking, they're dancing",
 "memo": {
  "rule": "*Present Continuous* — действие идёт прямо сейчас, в процессе. Строим из двух частей: {b:am / is / are} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "Пример",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {b:am} decorat{o:ing} the tree.\nЯ наряжаю ёлку.",
     "I{b:'m} decorating"
    ],
    [
     "he / she / it",
     "Mum {b:is} bak{o:ing} a cake.\nМама печёт торт.",
     "She{b:'s} baking"
    ],
    [
     "you / we / they",
     "The guests {b:are} danc{o:ing}.\nГости танцуют.",
     "They{b:'re} dancing"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как добавить -ing",
    "head": [
     "Глагол",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "почти все",
      "просто + {o:ing}",
      "play → play{o:ing}\nwatch → watch{o:ing}"
     ],
     [
      "на немое *-e*",
      "e убираем,\n+ {o:ing}",
      "bake → bak{o:ing}\nsunbathe → sunbath{o:ing}"
     ],
     [
      "один слог, в конце гласная + согласная",
      "согласную удваиваем",
      "sit → si{o:tting}\nstop → sto{o:pping}"
     ],
     [
      "ударение на последнем слоге",
      "согласную удваиваем",
      "beGIN → begi{o:nning}\nocCUR → occu{o:rring}"
     ],
     [
      "ударение *не* на последнем слоге",
      "{r:не} удваиваем",
      "disCOver → discover{o:ing}\nOpen → open{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cousins decorating the tree.",
    "good": "My cousins are decorating the tree.",
    "why": "Без *are* нельзя: нужны обе части."
   },
   {
    "bad": "Mum is bakeing a cake.",
    "good": "Mum is baking a cake.",
    "why": "Немое -e убираем: bak{o:ing}."
   },
   {
    "bad": "The show is begining!",
    "good": "The show is beginning!",
    "why": "Ударение в конце (beGIN) — удваиваем n."
   }
  ],
  "remember": "Две части, обе обязательны: {b:am / is / are} *и* глагол с {o:-ing}.",
  "note": "Не путай: *evening, morning, wedding, building* тоже кончаются на -ing, но это не глаголы, а существительные: вечер, утро, свадьба, здание.",
  "examples": [
   {
    "en": "Look! The children are wearing amazing costumes.",
    "ru": "Смотри! На детях потрясающие костюмы."
   },
   {
    "en": "I'm wrapping a present for my best friend.",
    "ru": "Я заворачиваю подарок для лучшего друга."
   },
   {
    "en": "Dad is lighting the candles on the cake.",
    "ru": "Папа зажигает свечи на торте."
   },
   {
    "en": "The fireworks are beginning! Come outside!",
    "ru": "Начинается салют! Выходи на улицу!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Две части: *am* (I), *is* (he / she / it, один человек или предмет), *are* (you / we / they, много) + глагол с *-ing*.",
   "items": [
    {
     "q": "Look! The children ___ costumes for the carnival parade.",
     "opts": [
      {
       "t": "are wearing",
       "ok": true,
       "why": "*The children* — их много (they), значит *are* + wear*ing*."
      },
      {
       "t": "is wearing",
       "why": "*is* — для одного (he / she / it). Детей много — нужно *are wearing*."
      },
      {
       "t": "wearing",
       "why": "Пропущено *are*. В Present Continuous две части: *are* + wear*ing*."
      },
      {
       "t": "are wear",
       "why": "После *are* глагол нужен с *-ing*: are wear*ing*."
      }
     ],
     "retry": {
      "q": "Listen! Grandma ___ a song for the guests.",
      "opts": [
       {
        "t": "is singing",
        "ok": true,
        "why": "*Grandma* — она (she), значит *is* + sing*ing*."
       },
       {
        "t": "are singing",
        "why": "*are* — для многих (you / we / they). Бабушка одна — *is singing*."
       },
       {
        "t": "singing",
        "why": "Пропущено *is*. Нужны обе части: *is* + sing*ing*."
       },
       {
        "t": "is sing",
        "why": "После *is* глагол нужен с *-ing*: is sing*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как добавить -ing?",
   "say": "Разложи глаголы по столбикам: что происходит, когда добавляем -ing?",
   "hint": "Посмотри на конец глагола. Немое *-e* — убираем. Одна гласная + одна согласная под ударением — удваиваем. Остальные — просто + ing.",
   "items": [
    {
     "cols": [
      "просто + ing",
      "e убираем",
      "удваиваем согласную"
     ],
     "why": "Почти все глаголы — просто + ing. Немое -e убираем. Согласную удваиваем, если в конце гласная + согласная и ударение на этом слоге.",
     "cards": [
      {
       "t": "celebrate",
       "c": 1,
       "why": "Немое -e убираем: celebrat*ing*."
      },
      {
       "t": "wrap",
       "c": 2,
       "why": "Один слог, гласная + согласная: wra*pping*."
      },
      {
       "t": "light",
       "c": 0,
       "why": "В конце две согласные (gh + t) — просто + ing: light*ing*."
      },
      {
       "t": "bake",
       "c": 1,
       "why": "Немое -e убираем: bak*ing*."
      },
      {
       "t": "begin",
       "c": 2,
       "why": "Ударение на последнем слоге (beGIN): begi*nning*."
      },
      {
       "t": "open",
       "c": 0,
       "why": "Ударение на первом слоге (Open) — не удваиваем: open*ing*."
      },
      {
       "t": "occur",
       "c": 2,
       "why": "Ударение на последнем слоге (ocCUR): occu*rring*."
      },
      {
       "t": "discover",
       "c": 0,
       "why": "Ударение не на последнем слоге (disCOver) — не удваиваем: discover*ing*."
      }
     ],
     "retry": {
      "cols": [
       "просто + ing",
       "e убираем",
       "удваиваем согласную"
      ],
      "why": "Почти все глаголы — просто + ing. Немое -e убираем. Согласную удваиваем, если в конце гласная + согласная и ударение на этом слоге.",
      "cards": [
       {
        "t": "dance",
        "c": 1,
        "why": "Немое -e убираем: danc*ing*."
       },
       {
        "t": "plan",
        "c": 2,
        "why": "Один слог, гласная + согласная: pla*nning*."
       },
       {
        "t": "play",
        "c": 0,
        "why": "Обычный глагол — просто + ing: play*ing*."
       },
       {
        "t": "sunbathe",
        "c": 1,
        "why": "Немое -e убираем: sunbath*ing*."
       },
       {
        "t": "sit",
        "c": 2,
        "why": "Один слог, гласная + согласная: si*tting*."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "Ударение на первом слоге (VIsit) — не удваиваем: visit*ing*."
       },
       {
        "t": "stop",
        "c": 2,
        "why": "Один слог, гласная + согласная: sto*pping*."
       },
       {
        "t": "prepare",
        "c": 1,
        "why": "Немое -e убираем: prepar*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Праздник на нашей улице",
   "hint": "Глагол в Present Continuous стоит после *am / is / are* (или *'m / 's / 're*). Не всякое слово на -ing — глагол!",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Continuous — только на слово с -ing.",
     "text": "It's Saturday evening and our street is getting ready for the festival. My dad is putting up lanterns on the building opposite. Mum is baking a huge cake for the wedding next door. I'm wrapping a present, and everything is going perfectly!",
     "ok": [
      7,
      15,
      24,
      34,
      40
     ],
     "notes": {
      "2": "*evening* — «вечер», существительное. Перед ним нет am / is / are.",
      "20": "*building* — «здание», существительное, а не глагол.",
      "30": "*wedding* — «свадьба», существительное, а не глагол.",
      "38": "*everything* — «всё». Глагол здесь — *is going*."
     },
     "why": "Present Continuous: is *getting*, is *putting*, is *baking*, 'm *wrapping*, is *going*. А evening, building, wedding, everything — не глаголы, хоть и кончаются на -ing.",
     "retry": {
      "task": "Нажми на все глаголы в Present Continuous — только на слово с -ing.",
      "text": "On Sunday morning the whole town is celebrating. Children are running along the street in funny costumes. A band is playing music near the old building, and people are dancing everywhere. I'm sitting by the window with my camera. What an amazing day!",
      "ok": [
       7,
       10,
       20,
       29,
       32
      ],
      "notes": {
       "2": "*morning* — «утро», существительное. Перед ним нет am / is / are.",
       "25": "*building* — «здание», существительное, а не глагол.",
       "41": "*amazing* — «потрясающий», прилагательное, а не глагол."
      },
      "why": "Present Continuous: is *celebrating*, are *running*, is *playing*, are *dancing*, 'm *sitting*. А morning, building, amazing — не глаголы."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Present Continuous",
   "say": "Поставь глагол из скобок в Present Continuous.",
   "hint": "*am / is / are* + глагол с *-ing*. Немое -e убираем (make — making). Гласная + согласная в одном слоге — удваиваем (sit — sitting).",
   "items": [
    {
     "q": "Right now my cousins ___ (decorate) the Christmas tree in the living room.",
     "answers": [
      "are decorating",
      "'re decorating"
     ],
     "why": "*My cousins* — их много (they): *are* + decorat*ing* (немое -e убираем).",
     "wrong": [
      {
       "a": [
        "are decorateing"
       ],
       "why": "Немое -e перед -ing убираем: decorat*ing*."
      },
      {
       "a": [
        "decorating"
       ],
       "why": "Пропущено *are*: are decorating."
      },
      {
       "a": [
        "is decorating"
       ],
       "why": "*is* — для одного. Двоюродных братьев много — *are decorating*."
      },
      {
       "a": [
        "are decorate"
       ],
       "why": "После *are* нужен глагол с -ing: *decorating*."
      }
     ],
     "other": "Нужна форма Present Continuous: *are* + глагол с -ing.",
     "retry": {
      "q": "At the moment Dad ___ (light) the candles on the birthday cake.",
      "answers": [
       "is lighting",
       "'s lighting"
      ],
      "why": "*Dad* — он (he): *is* + light*ing* (в конце две согласные — просто + ing).",
      "wrong": [
       {
        "a": [
         "are lighting"
        ],
        "why": "*are* — для многих. Папа один — *is lighting*."
       },
       {
        "a": [
         "lighting"
        ],
        "why": "Пропущено *is*: is lighting."
       },
       {
        "a": [
         "is lightting"
        ],
        "why": "Удваиваем, только если в конце одна гласная + одна согласная. В light в конце gh + t — просто + ing."
       },
       {
        "a": [
         "is light"
        ],
        "why": "После *is* нужен глагол с -ing: *lighting*."
       }
      ],
      "other": "Нужна форма Present Continuous: *is* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем согласную, когда в конце гласная + согласная и ударение на этом слоге: sit — sitting, beGIN — beginning.",
   "items": [
    {
     "q": "В четырёх словах согласная перед -ing удвоилась. Какое слово лишнее?",
     "cards": [
      {
       "t": "discovering",
       "ok": true,
       "why": "Ударение не на последнем слоге (disCOver), поэтому r не удваиваем: discover*ing*. Это слово лишнее."
      },
      {
       "t": "beginning",
       "why": "Ударение на последнем слоге (beGIN) — n удваиваем."
      },
      {
       "t": "occurring",
       "why": "Ударение на последнем слоге (ocCUR) — r удваиваем."
      },
      {
       "t": "shopping",
       "why": "Один слог, гласная + согласная — p удваиваем."
      },
      {
       "t": "sitting",
       "why": "Один слог, гласная + согласная — t удваиваем."
      }
     ],
     "retry": {
      "q": "В четырёх словах перед -ing убрали немое -e. Какое слово лишнее?",
      "cards": [
       {
        "t": "playing",
        "ok": true,
        "why": "В play нет -e на конце — просто + ing. Это слово лишнее."
       },
       {
        "t": "dancing",
        "why": "dance — немое -e убрали: danc*ing*."
       },
       {
        "t": "baking",
        "why": "bake — немое -e убрали: bak*ing*."
       },
       {
        "t": "sunbathing",
        "why": "sunbathe — немое -e убрали: sunbath*ing*."
       },
       {
        "t": "celebrating",
        "why": "celebrate — немое -e убрали: celebrat*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "hint": "Подбери *am / is / are* к тому, кто действует, и добавь *-ing* к глаголу по правилам.",
   "items": [
    {
     "src": "My little sister / sit / next to the birthday cake.",
     "task": "Составь предложение в Present Continuous.",
     "answers": [
      "My little sister is sitting next to the birthday cake.",
      "My little sister's sitting next to the birthday cake."
     ],
     "why": "*My little sister* — она (she): *is* + si*tting* (один слог, гласная + согласная — t удваиваем).",
     "wrong": [
      {
       "a": [
        "My little sister is siting next to the birthday cake."
       ],
       "why": "sit — один слог, гласная + согласная: t удваиваем, *sitting*."
      },
      {
       "a": [
        "My little sister are sitting next to the birthday cake."
       ],
       "why": "Сестра одна (she) — нужно *is*, а не are."
      },
      {
       "a": [
        "My little sister sitting next to the birthday cake."
       ],
       "why": "Пропущено *is*: is sitting."
      }
     ],
     "other": "Начни так: My little sister is … — дальше глагол с -ing и остальное без изменений.",
     "retry": {
      "src": "The fireworks / begin / over the river.",
      "task": "Составь предложение в Present Continuous.",
      "answers": [
       "The fireworks are beginning over the river."
      ],
      "why": "*The fireworks* — их много (they): *are* + begi*nning* (ударение на последнем слоге — n удваиваем).",
      "wrong": [
       {
        "a": [
         "The fireworks are begining over the river."
        ],
        "why": "beGIN — ударение на последнем слоге: n удваиваем, *beginning*."
       },
       {
        "a": [
         "The fireworks is beginning over the river."
        ],
        "why": "fireworks — много (they): нужно *are*."
       },
       {
        "a": [
         "The fireworks beginning over the river."
        ],
        "why": "Пропущено *are*: are beginning."
       }
      ],
      "other": "Начни так: The fireworks are … — дальше глагол с -ing и остальное без изменений."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Готовимся к празднику",
   "say": "Выбери правильную форму в каждой реплике.",
   "hint": "*am* — с I, *is* — с he / she / it, *are* — с you / we / they. Проверь и окончание -ing.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Вечер перед днём рождения Люси, сестры Джека. Эмма звонит Джеку.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Jack! Is Lucy at home? I don't want her to hear us."
      },
      {
       "who": 1,
       "t": "No, she's at the cinema. So I ___ her present right now.",
       "opts": [
        {
         "t": "am wrapping",
         "ok": true,
         "why": "I — *am* + wra*pping* (один слог, гласная + согласная — p удваиваем)."
        },
        {
         "t": "am wraping",
         "why": "wrap — один слог, гласная + согласная: p удваиваем, *wrapping*."
        },
        {
         "t": "wrapping",
         "why": "Пропущено *am*: I am wrapping."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Mum and I ___ a chocolate cake for the party.",
       "opts": [
        {
         "t": "are making",
         "ok": true,
         "why": "Mum and I — это «мы» (we): *are* + mak*ing* (немое -e убираем)."
        },
        {
         "t": "are makeing",
         "why": "Немое -e перед -ing убираем: mak*ing*."
        },
        {
         "t": "am making",
         "why": "Mum and I — это «мы», а не «я»: нужно *are making*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yum! And where's your brother?"
      },
      {
       "who": 0,
       "t": "He ___ balloons in the garden with Dad.",
       "opts": [
        {
         "t": "is putting up",
         "ok": true,
         "why": "He — *is* + pu*tting* up (один слог, гласная + согласная — t удваиваем)."
        },
        {
         "t": "is puting up",
         "why": "put — один слог, гласная + согласная: t удваиваем, *putting*."
        },
        {
         "t": "are putting up",
         "why": "He — один человек: нужно *is*, а не are."
        }
       ]
      },
      {
       "who": 1,
       "t": "Perfect! Lucy is going to love it."
      }
     ],
     "why": "I — am, he / she / it — is, we / you / they — are. Немое -e убираем (making), гласная + согласная в одном слоге — удваиваем (wrapping, putting).",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Вечер Хеллоуина. Люси пишет Бену, как идёт подготовка.",
      "lines": [
       {
        "who": 0,
        "t": "Ben, are you ready for the Halloween party?"
       },
       {
        "who": 1,
        "t": "Almost! I ___ out a mask for my costume.",
        "opts": [
         {
          "t": "am cutting",
          "ok": true,
          "why": "I — *am* + cu*tting* (один слог, гласная + согласная — t удваиваем)."
         },
         {
          "t": "am cuting",
          "why": "cut — один слог, гласная + согласная: t удваиваем, *cutting*."
         },
         {
          "t": "cutting",
          "why": "Пропущено *am*: I am cutting."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! My brothers ___ pumpkins in the kitchen.",
        "opts": [
         {
          "t": "are carving",
          "ok": true,
          "why": "My brothers — они (they): *are* + carv*ing* (немое -e убираем)."
         },
         {
          "t": "are carveing",
          "why": "Немое -e перед -ing убираем: carv*ing*."
         },
         {
          "t": "is carving",
          "why": "Братьев много (they): нужно *are carving*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And your mum?"
       },
       {
        "who": 0,
        "t": "She ___ toffee apples for everyone!",
        "opts": [
         {
          "t": "is making",
          "ok": true,
          "why": "She — *is* + mak*ing* (немое -e убираем)."
         },
         {
          "t": "is makeing",
          "why": "Немое -e перед -ing убираем: mak*ing*."
         },
         {
          "t": "are making",
          "why": "She — одна: нужно *is*, а не are."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yum! See you at seven!"
       }
      ],
      "why": "I — am, she — is, they — are. Немое -e убираем (carving, making), гласная + согласная в одном слоге — удваиваем (cutting)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь, подходит ли *am / is / are* к тому, кто действует: один — is, много — are, I — am.",
   "items": [
    {
     "s": "My parents is preparing a big dinner for the whole family.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "*My parents* — их двое (they): нужно *are preparing*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Родители — они: *are*."
      }
     ],
     "pick": {
      "3": "*preparing* написано верно: немое -e убрали. Ошибка в другом слове."
     },
     "retry": {
      "s": "Tom are cooking a turkey for Thanksgiving.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "*Tom* — он (he): нужно *is cooking*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Том — он: *is*."
       }
      ],
      "pick": {
       "2": "*cooking* написано верно: просто + ing. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли написано?",
   "hint": "Немое -e убираем. Удваиваем согласную, если в конце гласная + согласная и ударение на этом слоге. Ударение не в конце (Open, VIsit) — не удваиваем.",
   "items": [
    {
     "q": "Правильно ли написан глагол с -ing?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We're planning a surprise party for Dad.",
       "ok": true,
       "why": "Всё верно: plan — один слог, гласная + согласная, n удваиваем.",
       "brief": "plan → planning."
      },
      {
       "s": "Look, it's begining to snow!",
       "ok": false,
       "why": "beGIN — ударение на последнем слоге, n удваиваем: *beginning*.",
       "brief": "Нужно beginning."
      },
      {
       "s": "The kids are decorating the classroom.",
       "ok": true,
       "why": "Всё верно: немое -e убрали — decorating.",
       "brief": "decorate → decorating."
      },
      {
       "s": "Dad is openning the door for the guests.",
       "ok": false,
       "why": "Open — ударение на первом слоге, n не удваиваем: *opening*.",
       "brief": "Нужно opening."
      },
      {
       "s": "Mum is wrapping the presents.",
       "ok": true,
       "why": "Всё верно: wrap — один слог, гласная + согласная, p удваиваем.",
       "brief": "wrap → wrapping."
      }
     ],
     "why": "plan → planning, wrap → wrapping, begin → beginning (удваиваем); decorate → decorating (e убираем); open → opening (ударение не в конце — не удваиваем).",
     "retry": {
      "q": "Правильно ли написан глагол с -ing?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Grandpa is siting by the fire.",
        "ok": false,
        "why": "sit — один слог, гласная + согласная: t удваиваем, *sitting*.",
        "brief": "Нужно sitting."
       },
       {
        "s": "The girls are baking cookies.",
        "ok": true,
        "why": "Всё верно: немое -e убрали — baking.",
        "brief": "bake → baking."
       },
       {
        "s": "My cousins are visiting us for the holidays.",
        "ok": true,
        "why": "Всё верно: VIsit — ударение на первом слоге, t не удваиваем.",
        "brief": "visit → visiting."
       },
       {
        "s": "Everybody is clapping and cheering.",
        "ok": true,
        "why": "Всё верно: clap — один слог, гласная + согласная, p удваиваем; cheer — просто + ing.",
        "brief": "clap → clapping."
       },
       {
        "s": "Something strange is occuring in our town.",
        "ok": false,
        "why": "ocCUR — ударение на последнем слоге, r удваиваем: *occurring*.",
        "brief": "Нужно occurring."
       }
      ],
      "why": "sit → sitting, clap → clapping, occur → occurring (удваиваем); bake → baking (e убираем); visit → visiting (ударение не в конце — не удваиваем)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала кто действует, потом *am / is / are*, потом глагол с *-ing*, потом остальное.",
   "items": [
    {
     "ru": "Мы с братом украшаем дом к Новому году.",
     "words": [
      "my",
      "brother",
      "and",
      "I",
      "are",
      "decorating",
      "the",
      "house",
      "for",
      "New",
      "Year"
     ],
     "extra": [
      "am"
     ],
     "answer": "My brother and I are decorating the house for New Year.",
     "why": "*My brother and I* — это «мы» (we): *are decorating*.",
     "extraWhy": {
      "am": "*My brother and I* — это «мы», а не «я»: нужно *are*."
     },
     "wrong": [
      {
       "a": "My brother and I decorating are the house for New Year.",
       "why": "Сначала *are*, потом глагол с -ing: are decorating."
      }
     ],
     "other": "Начни с My brother and I, потом are + глагол с -ing.",
     "retry": {
      "ru": "Прямо сейчас наша школа готовит большой праздник.",
      "words": [
       "right",
       "now",
       "our",
       "school",
       "is",
       "preparing",
       "a",
       "big",
       "celebration"
      ],
      "extra": [
       "are"
      ],
      "answer": "Right now our school is preparing a big celebration.",
      "alt": [
       "Our school is preparing a big celebration right now."
      ],
      "why": "*Our school* — она (it): *is preparing*.",
      "extraWhy": {
       "are": "*Our school* — одна (it): нужно *is*, а не are."
      },
      "wrong": [
       {
        "a": "Right now our school preparing is a big celebration.",
        "why": "Сначала *is*, потом глагол с -ing: is preparing."
       }
      ],
      "other": "Начни с Right now, потом our school is + глагол с -ing."
     }
    }
   ]
  }
 ]
};
