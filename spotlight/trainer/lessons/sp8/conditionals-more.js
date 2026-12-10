/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals: when, unless, запятая, If you get lost, call me!",
 "memo": {
  "rule": "Ещё четыре правила про предложения с *if*: когда вместо if можно сказать *when*, что значит *unless*, каким ещё бывает результат и где ставить запятую.",
  "table": {
   "head": [
    "",
    "Пример",
    "Что важно"
   ],
   "rows": [
    [
     "{b:when}\nвместо if",
     "{b:When} you heat butter, it melts.\nКогда нагреваешь масло, оно тает.",
     "только если так бывает *всегда* (тип 0)"
    ],
    [
     "{p:unless}\n= if not",
     "We'll go hiking {p:unless} it snows.\nМы пойдём в поход, если не пойдёт снег.",
     "после unless — *без* not"
    ],
    [
     "Результат:\nпросьба, приказ",
     "If you see Kate, {g:ask} her to call me.\nЕсли увидишь Кейт, попроси её позвонить мне.",
     "глагол *без to*"
    ],
    [
     "Результат:\ncan, must, may",
     "If you pass the test, you {g:can join} the team.\nЕсли сдашь зачёт, сможешь войти в команду.",
     "can / must / may + глагол *без to*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Запятая",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "if впереди —\n{g:запятая}",
      "If you like chess{g:,} join our club.\nЕсли любишь шахматы, приходи в наш клуб."
     ],
     [
      "if в конце —\n{r:без запятой}",
      "Join our club if you like chess.\nПриходи в наш клуб, если любишь шахматы."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't practise, you won't get better.",
    "good": "Unless you practise, you won't get better.",
    "why": "unless уже значит «если *не*» — второе not не нужно."
   },
   {
    "bad": "If you're tired, you can to stop.",
    "good": "If you're tired, you can stop.",
    "why": "После can, must, may — глагол *без to*."
   },
   {
    "bad": "Join our club, if you like chess.",
    "good": "Join our club if you like chess.",
    "why": "Часть с if в конце — запятая не нужна."
   }
  ],
  "remember": "{p:unless} = if … not. В просьбе и после {g:can / must / may} — глагол без to. Часть с if (when, unless) впереди — ставим запятую.",
  "examples": [
   {
    "en": "When you mix yellow and blue, you get green.",
    "ru": "Когда смешиваешь жёлтый и синий, получается зелёный."
   },
   {
    "en": "I won't tell you anything unless you promise to keep it a secret.",
    "ru": "Я ничего тебе не скажу, если ты не пообещаешь сохранить это в тайне."
   },
   {
    "en": "If you get lost, call me.",
    "ru": "Если заблудишься, позвони мне."
   },
   {
    "en": "If you finish the puzzle, you may start a new one.",
    "ru": "Если соберёшь пазл, можешь начать новый."
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Где запятая?",
   "hint": "Запятая ставится после части с if (when, unless), если эта часть стоит впереди. В конце предложения — без запятой.",
   "items": [
    {
     "task": "Запятые пропали. Нажми на слова, после которых нужна запятая.",
     "text": "If you like board games come to our club on Friday. We play chess and Monopoly if enough people come. Unless you're busy you can join us tonight.",
     "ok": [
      4,
      22
     ],
     "notes": {
      "15": "*Monopoly* — дальше часть с if, но она в конце предложения: запятая не нужна."
     },
     "why": "If you like board games*,* come… Unless you're busy*,* you can… Во втором предложении if-часть в конце — без запятой.",
     "retry": {
      "task": "Запятые пропали. Нажми на слова, после которых нужна запятая.",
      "text": "When it rains the football pitch gets very muddy. We can't play unless the coach says it's OK. If the match is cancelled I'll text you.",
      "ok": [
       2,
       22
      ],
      "notes": {
       "11": "*play* — дальше часть с unless, но она в конце предложения: запятая не нужна."
      },
      "why": "When it rains*,* the pitch… If the match is cancelled*,* I'll text… Во втором предложении unless-часть в конце — без запятой."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "unless = «если не». when вместо if — только когда так бывает всегда. В просьбе — глагол без to и без -s.",
   "items": [
    {
     "q": "We'll go to the beach ___ it rains.",
     "opts": [
      {
       "t": "unless",
       "ok": true,
       "why": "«Пойдём на пляж, *если не* будет дождя» — *unless* = if not."
      },
      {
       "t": "if",
       "why": "if it rains — «если пойдёт дождь». В дождь на пляж не ходят. По смыслу «если не»: *unless*."
      }
     ],
     "retry": {
      "q": "You won't get better at the guitar ___ you practise.",
      "opts": [
       {
        "t": "unless",
        "ok": true,
        "why": "«Не станешь играть лучше, *если не* будешь заниматься» — *unless* = if not."
       },
       {
        "t": "if",
        "why": "if you practise — «если будешь заниматься», тогда как раз станешь лучше. По смыслу «если не»: *unless*."
       }
      ]
     }
    },
    {
     "q": "___ it's sunny tomorrow, we'll go to the lake.",
     "opts": [
      {
       "t": "If",
       "ok": true,
       "why": "Солнце завтра — не точно, это условие: *If*."
      },
      {
       "t": "When",
       "why": "*when* вместо if — только для того, что бывает всегда. А солнце завтра может и не выйти: *If*."
      }
     ],
     "retry": {
      "q": "___ I win the competition on Saturday, I'll get a medal.",
      "opts": [
       {
        "t": "If",
        "ok": true,
        "why": "Победа не точно, это условие: *If*."
       },
       {
        "t": "When",
        "why": "*when* вместо if — только для того, что бывает всегда. А победа в субботу не гарантирована: *If*."
       }
      ]
     }
    },
    {
     "q": "If you see Kate at the climbing wall, ___ her to call me.",
     "opts": [
      {
       "t": "ask",
       "ok": true,
       "why": "Результат — просьба: начальная форма глагола, *ask*."
      },
      {
       "t": "to ask",
       "why": "В просьбе to не ставим: просто *ask*."
      },
      {
       "t": "asks",
       "why": "Просьба — без -s: *ask*."
      }
     ],
     "retry": {
      "q": "If you're cold, ___ my jacket.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "Результат — предложение-просьба: начальная форма, *take*."
       },
       {
        "t": "to take",
        "why": "В просьбе to не ставим: просто *take*."
       },
       {
        "t": "takes",
        "why": "Просьба — без -s: *take*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с unless",
   "say": "Перепиши предложение, используя unless.",
   "hint": "if … don't / doesn't → unless + глагол *без* not. he, she, it — с -s.",
   "items": [
    {
     "src": "If you don't wear a helmet, you can't ride the bike.",
     "answers": [
      "Unless you wear a helmet, you can't ride the bike.",
      "Unless you wear a helmet, you cannot ride the bike.",
      "You can't ride the bike unless you wear a helmet.",
      "You cannot ride the bike unless you wear a helmet."
     ],
     "why": "If you don't wear = *Unless you wear*.",
     "wrong": [
      {
       "a": [
        "Unless you don't wear a helmet, you can't ride the bike."
       ],
       "why": "unless уже значит «если не» — второе not не нужно."
      },
      {
       "a": [
        "Unless you will wear a helmet, you can't ride the bike."
       ],
       "why": "В части с unless will не ставим, как и с if: *Unless you wear*."
      }
     ],
     "other": "Начни так: Unless you wear a helmet, …",
     "retry": {
      "src": "If we don't leave now, we'll miss the start of the film.",
      "answers": [
       "Unless we leave now, we'll miss the start of the film.",
       "Unless we leave now, we will miss the start of the film.",
       "We'll miss the start of the film unless we leave now.",
       "We will miss the start of the film unless we leave now."
      ],
      "why": "If we don't leave = *Unless we leave*.",
      "wrong": [
       {
        "a": [
         "Unless we don't leave now, we'll miss the start of the film.",
         "Unless we don't leave now, we will miss the start of the film."
        ],
        "why": "unless уже значит «если не» — второе not не нужно."
       },
       {
        "a": [
         "Unless we will leave now, we'll miss the start of the film."
        ],
        "why": "В части с unless will не ставим: *Unless we leave*."
       }
      ],
      "other": "Начни так: Unless we leave now, …"
     }
    },
    {
     "src": "If you don't promise to keep it a secret, I won't tell you anything.",
     "answers": [
      "Unless you promise to keep it a secret, I won't tell you anything.",
      "Unless you promise to keep it a secret, I will not tell you anything.",
      "I won't tell you anything unless you promise to keep it a secret.",
      "I will not tell you anything unless you promise to keep it a secret."
     ],
     "why": "If you don't promise = *Unless you promise*.",
     "wrong": [
      {
       "a": [
        "Unless you don't promise to keep it a secret, I won't tell you anything."
       ],
       "why": "unless уже значит «если не» — второе not не нужно."
      },
      {
       "a": [
        "Unless you will promise to keep it a secret, I won't tell you anything."
       ],
       "why": "В части с unless will не ставим: *Unless you promise*."
      }
     ],
     "other": "Начни так: Unless you promise to keep it a secret, …",
     "retry": {
      "src": "If it doesn't stop raining, we can't play tennis.",
      "answers": [
       "Unless it stops raining, we can't play tennis.",
       "Unless it stops raining, we cannot play tennis.",
       "We can't play tennis unless it stops raining.",
       "We cannot play tennis unless it stops raining."
      ],
      "why": "If it doesn't stop = *Unless it stops* (it — с -s).",
      "wrong": [
       {
        "a": [
         "Unless it doesn't stop raining, we can't play tennis."
        ],
        "why": "unless уже значит «если не» — второе not не нужно."
       },
       {
        "a": [
         "Unless it stop raining, we can't play tennis.",
         "We can't play tennis unless it stop raining."
        ],
        "why": "it — с -s: unless it *stops*."
       }
      ],
      "other": "Начни так: Unless it stops raining, …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужна ли запятая?",
   "say": "Запятые убраны. Разложи предложения.",
   "hint": "Смотри, где стоит часть с if (when, unless): впереди — запятая, в конце — без запятой.",
   "items": [
    {
     "cols": [
      "Нужна запятая",
      "Без запятой"
     ],
     "why": "Часть с if, when, unless впереди — запятая; в конце — без неё.",
     "cards": [
      {
       "t": "If you want to learn to dive call this number.",
       "c": 0,
       "why": "Часть с if впереди — запятая: …to dive*,* call this number."
      },
      {
       "t": "Call this number if you want to learn to dive.",
       "c": 1,
       "why": "Часть с if в конце — запятая не нужна."
      },
      {
       "t": "Unless it snows we'll go hiking.",
       "c": 0,
       "why": "Часть с unless впереди — запятая: Unless it snows*,* we'll…"
      },
      {
       "t": "We'll go hiking unless it snows.",
       "c": 1,
       "why": "Часть с unless в конце — запятая не нужна."
      },
      {
       "t": "When you press play the music starts.",
       "c": 0,
       "why": "Часть с when впереди — запятая: When you press play*,* the music…"
      },
      {
       "t": "The music starts when you press play.",
       "c": 1,
       "why": "Часть с when в конце — запятая не нужна."
      }
     ],
     "retry": {
      "cols": [
       "Нужна запятая",
       "Без запятой"
      ],
      "why": "Часть с if, when, unless впереди — запятая; в конце — без неё.",
      "cards": [
       {
        "t": "If you're bored join our drama club.",
        "c": 0,
        "why": "Часть с if впереди — запятая: If you're bored*,* join…"
       },
       {
        "t": "Join our drama club if you're bored.",
        "c": 1,
        "why": "Часть с if в конце — запятая не нужна."
       },
       {
        "t": "Unless you book early you won't get a ticket.",
        "c": 0,
        "why": "Часть с unless впереди — запятая: Unless you book early*,* you won't…"
       },
       {
        "t": "You won't get a ticket unless you book early.",
        "c": 1,
        "why": "Часть с unless в конце — запятая не нужна."
       },
       {
        "t": "When ice melts it becomes water.",
        "c": 0,
        "why": "Часть с when впереди — запятая: When ice melts*,* it becomes…"
       },
       {
        "t": "Ice becomes water when it melts.",
        "c": 1,
        "why": "Часть с when в конце — запятая не нужна."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На тренировке по плаванию",
   "hint": "Просьба, приказ и can / must — глагол без to. unless = «если не».",
   "items": [
    {
     "names": [
      "Mr Reed",
      "Ben"
     ],
     "scene": "Тренер мистер Рид даёт Бену указания перед тренировкой в бассейне.",
     "lines": [
      {
       "who": 0,
       "t": "Ben, if you feel tired, ___ for a minute.",
       "opts": [
        {
         "t": "stop",
         "ok": true,
         "why": "Результат — указание: глагол без to, *stop*."
        },
        {
         "t": "to stop",
         "why": "В указании to не ставим: просто *stop*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Can I swim in the deep end?"
      },
      {
       "who": 0,
       "t": "No, you can't go there ___ I'm with you.",
       "opts": [
        {
         "t": "unless",
         "ok": true,
         "why": "«Нельзя, *если* я *не* рядом» — *unless* = if not."
        },
        {
         "t": "if",
         "why": "if I'm with you — «если я рядом», тогда как раз можно. По смыслу «если не»: *unless*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the diving board?"
      },
      {
       "who": 0,
       "t": "If you pass the test today, you ___ it next week.",
       "opts": [
        {
         "t": "can use",
         "ok": true,
         "why": "can + глагол без to: *can use*."
        },
        {
         "t": "can to use",
         "why": "После can — глагол без to: *can use*."
        },
        {
         "t": "can uses",
         "why": "После can — начальная форма, без -s: *can use*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And what if I'm late for practice?"
      },
      {
       "who": 0,
       "t": "If you're late, you ___ ten extra lengths!",
       "opts": [
        {
         "t": "must swim",
         "ok": true,
         "why": "must + глагол без to: *must swim*."
        },
        {
         "t": "must to swim",
         "why": "После must — глагол без to: *must swim*."
        }
       ]
      }
     ],
     "why": "stop (указание), unless = if not, can use, must swim — глагол без to.",
     "retry": {
      "names": [
       "Grandma",
       "Lucy"
      ],
      "scene": "Бабушка учит Люси вязать.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, if you want to learn to knit, ___ next to me.",
        "opts": [
         {
          "t": "sit",
          "ok": true,
          "why": "Результат — просьба: глагол без to, *sit*."
         },
         {
          "t": "to sit",
          "why": "В просьбе to не ставим: просто *sit*."
         },
         {
          "t": "sits",
          "why": "Просьба — без -s: *sit*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is it difficult?"
       },
       {
        "who": 0,
        "t": "Not really. But you won't learn ___ you practise every day.",
        "opts": [
         {
          "t": "unless",
          "ok": true,
          "why": "«Не научишься, *если не* будешь заниматься» — *unless* = if not."
         },
         {
          "t": "if",
          "why": "if you practise — «если будешь заниматься», тогда как раз научишься. По смыслу «если не»: *unless*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can I make a scarf for Dad?"
       },
       {
        "who": 0,
        "t": "Yes! If you finish it by December, you ___ give it to him for Christmas.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "can + глагол без to: *can give*."
         },
         {
          "t": "can to",
          "why": "После can — глагол без to: *can give*."
         }
        ]
       }
      ],
      "why": "sit (просьба), unless = if not, can give — глагол без to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "hint": "После can / must / may и в просьбе — глагол без to. unless = if not. «Не делай» — don't + глагол.",
   "items": [
    {
     "q": "If you want to borrow my bike, you ___ (must / ask) my dad first.",
     "answers": [
      "must ask"
     ],
     "why": "must + глагол без to: *must ask*.",
     "wrong": [
      {
       "a": [
        "must to ask"
       ],
       "why": "После must — глагол без to: *must ask*."
      },
      {
       "a": [
        "must asks",
        "must asking"
       ],
       "why": "После must — начальная форма глагола: *must ask*."
      }
     ],
     "other": "Схема: must + глагол без to.",
     "retry": {
      "q": "If you finish the puzzle, you ___ (may / start) a new one.",
      "answers": [
       "may start"
      ],
      "why": "may + глагол без to: *may start*.",
      "wrong": [
       {
        "a": [
         "may to start"
        ],
        "why": "После may — глагол без to: *may start*."
       },
       {
        "a": [
         "may starts",
         "may starting"
        ],
        "why": "После may — начальная форма глагола: *may start*."
       }
      ],
      "other": "Схема: may + глагол без to."
     }
    },
    {
     "q": "I won't go to the concert ___ you come with me.",
     "answers": [
      "unless"
     ],
     "why": "«Не пойду, *если* ты *не* пойдёшь со мной» — *unless*.",
     "wrong": [
      {
       "a": [
        "if"
       ],
       "why": "if you come — «если пойдёшь», тогда я как раз пойду. По смыслу «если не»: *unless*."
      },
      {
       "a": [
        "when"
       ],
       "why": "when — «когда». По смыслу «если не»: *unless*."
      }
     ],
     "other": "По смыслу «если не» — одно слово.",
     "retry": {
      "q": "We'll play basketball tomorrow ___ it rains.",
      "answers": [
       "unless"
      ],
      "why": "«Сыграем, *если не* будет дождя» — *unless*.",
      "wrong": [
       {
        "a": [
         "if"
        ],
        "why": "if it rains — «если пойдёт дождь». В дождь баскетбол на улице отменят. По смыслу «если не»: *unless*."
       },
       {
        "a": [
         "when"
        ],
        "why": "when — «когда». По смыслу «если не»: *unless*."
       }
      ],
      "other": "По смыслу «если не» — одно слово."
     }
    },
    {
     "q": "If you get lost in the forest, ___ (not / panic).",
     "answers": [
      "don't panic",
      "do not panic"
     ],
     "why": "Результат — совет «не делай»: *don't* + глагол — don't panic.",
     "wrong": [
      {
       "a": [
        "not panic"
       ],
       "why": "«Не делай» — с *don't*: don't panic."
      },
      {
       "a": [
        "doesn't panic",
        "won't panic"
       ],
       "why": "Это совет-приказ: *don't panic*."
      }
     ],
     "other": "Схема: don't + глагол.",
     "retry": {
      "q": "If you see a snake, ___ (not / touch) it!",
      "answers": [
       "don't touch",
       "do not touch"
      ],
      "why": "Результат — приказ «не делай»: *don't touch*.",
      "wrong": [
       {
        "a": [
         "not touch"
        ],
        "why": "«Не делай» — с *don't*: don't touch."
       },
       {
        "a": [
         "doesn't touch",
         "won't touch"
        ],
        "why": "Это приказ: *don't touch*."
       }
      ],
      "other": "Схема: don't + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "when вместо if — только когда так бывает всегда (тип 0).",
   "items": [
    {
     "q": "В трёх предложениях if можно заменить на when. Где нельзя?",
     "cards": [
      {
       "t": "If you heat butter, it melts.",
       "why": "Так бывает всегда — можно When you heat butter… Подходит."
      },
      {
       "t": "If you add salt to ice, it melts faster.",
       "why": "Так бывает всегда — можно When you add salt… Подходит."
      },
      {
       "t": "If you look at the sun, it hurts your eyes.",
       "why": "Так бывает всегда — можно When you look at the sun… Подходит."
      },
      {
       "t": "If I get a new skateboard, I'll show you some tricks.",
       "ok": true,
       "why": "Это не факт, а то, что *может* случиться. When значило бы «когда точно получу». Здесь только if."
      }
     ],
     "why": "when вместо if — только в типе 0, для того, что бывает всегда.",
     "retry": {
      "q": "В трёх предложениях if можно заменить на when. Где нельзя?",
      "cards": [
       {
        "t": "If you drop a glass, it breaks.",
        "why": "Так бывает всегда — можно When you drop a glass… Подходит."
       },
       {
        "t": "If you mix red and white, you get pink.",
        "why": "Так бывает всегда — можно When you mix… Подходит."
       },
       {
        "t": "If you don't drink enough water, you get thirsty.",
        "why": "Так бывает всегда — можно When you don't drink enough water… Подходит."
       },
       {
        "t": "If our team wins tomorrow, we'll have a party.",
        "ok": true,
        "why": "Это не факт, а то, что *может* случиться завтра. When значило бы «когда точно выиграем». Здесь только if."
       }
      ],
      "why": "when вместо if — только в типе 0, для того, что бывает всегда."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "В просьбе и после can / must — глагол без to и без -s. unless уже значит «если не».",
   "items": [
    {
     "ru": "Если пойдёт снег, позвони мне.",
     "words": [
      "if",
      "it",
      "snows",
      "call",
      "me"
     ],
     "extra": [
      "to"
     ],
     "answer": "If it snows, call me.",
     "alt": [
      "Call me if it snows."
     ],
     "why": "If it snows (Present Simple), call me (просьба — без to).",
     "extraWhy": {
      "to": "В просьбе to не ставим: просто *call*."
     },
     "retry": {
      "ru": "Ты не можешь плавать в бассейне, если не наденешь шапочку.",
      "words": [
       "you",
       "can't",
       "swim",
       "in",
       "the",
       "pool",
       "unless",
       "you",
       "wear",
       "a",
       "swimming",
       "cap"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You can't swim in the pool unless you wear a swimming cap.",
      "alt": [
       "Unless you wear a swimming cap, you can't swim in the pool."
      ],
      "why": "unless you wear = if you don't wear.",
      "extraWhy": {
       "don't": "unless уже значит «если не» — don't не нужен."
      }
     }
    },
    {
     "ru": "Если ты устал, можешь отдохнуть.",
     "words": [
      "if",
      "you're",
      "tired",
      "you",
      "can",
      "have",
      "a",
      "rest"
     ],
     "extra": [
      "to"
     ],
     "answer": "If you're tired, you can have a rest.",
     "alt": [
      "You can have a rest if you're tired."
     ],
     "why": "can + глагол без to: *can have* a rest.",
     "extraWhy": {
      "to": "После can — глагол без to: *can have*."
     },
     "retry": {
      "ru": "Если хочешь вступить в клуб, ты должен заполнить эту анкету.",
      "words": [
       "if",
       "you",
       "want",
       "to",
       "join",
       "the",
       "club",
       "you",
       "must",
       "fill",
       "in",
       "this",
       "form"
      ],
      "extra": [
       "fills"
      ],
      "answer": "If you want to join the club, you must fill in this form.",
      "alt": [
       "You must fill in this form if you want to join the club."
      ],
      "why": "must + глагол без to: *must fill in*.",
      "extraWhy": {
       "fills": "После must — начальная форма, без -s: *fill*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "В просьбе и после can / must / may — глагол в начальной форме: без to, без -s, без -ing.",
   "items": [
    {
     "s": "If you're hungry, takes a sandwich from the fridge.",
     "bad": 3,
     "fix": [
      "take"
     ],
     "why": "Результат — предложение-просьба: начальная форма глагола, *take*.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "В просьбе to не ставим: *take*."
      },
      {
       "a": [
        "taking"
       ],
       "why": "Просьба — без -ing: *take*."
      }
     ],
     "pick": {
      "1": "*you're* — верно: you are."
     },
     "retry": {
      "s": "If you find my phone, gives it to Mr Smith.",
      "bad": 5,
      "fix": [
       "give"
      ],
      "why": "Результат — просьба: начальная форма глагола, *give*.",
      "wrong": [
       {
        "a": [
         "to give"
        ],
        "why": "В просьбе to не ставим: *give*."
       },
       {
        "a": [
         "giving"
        ],
        "why": "Просьба — без -ing: *give*."
       }
      ],
      "pick": {
       "2": "*find* — верно: с you без -s."
      }
     }
    },
    {
     "s": "If you finish your homework, you can going out.",
     "bad": 7,
     "fix": [
      "go"
     ],
     "why": "После can — начальная форма глагола: *can go*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После can — глагол без to: *go*."
      },
      {
       "a": [
        "goes"
       ],
       "why": "После can — без -es: *go*."
      }
     ],
     "pick": {
      "2": "*finish* — верно: с you без -es."
     },
     "retry": {
      "s": "If you want to win, you must trains every day.",
      "bad": 7,
      "fix": [
       "train"
      ],
      "why": "После must — начальная форма глагола: *must train*.",
      "wrong": [
       {
        "a": [
         "to train"
        ],
        "why": "После must — глагол без to: *train*."
       },
       {
        "a": [
         "training"
        ],
        "why": "После must — без -ing: *train*."
       }
      ],
      "pick": {
       "6": "*must* — верно: «должен»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь запятую, unless без not, глагол без to, а when — только для того, что бывает всегда.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "When you heat ice, it melts.",
       "ok": true,
       "why": "Верно: так бывает всегда — вместо if можно when.",
       "brief": "всегда — можно when."
      },
      {
       "s": "Unless you don't hurry, you'll miss the bus.",
       "ok": false,
       "why": "unless уже значит «если не»: *Unless you hurry*, you'll miss the bus.",
       "brief": "лишнее not."
      },
      {
       "s": "If you see Tom, tell him to call me.",
       "ok": true,
       "why": "Верно: результат — просьба, глагол без to.",
       "brief": "просьба — без to."
      },
      {
       "s": "We'll go skating, if the ice is thick enough.",
       "ok": false,
       "why": "Часть с if в конце — запятая не нужна: We'll go skating if the ice…",
       "brief": "if в конце — без запятой."
      },
      {
       "s": "If you finish early, you may leave.",
       "ok": true,
       "why": "Верно: may + глагол без to.",
       "brief": "may + глагол."
      }
     ],
     "why": "unless = if not; после can / must / may и в просьбе — без to; if впереди — запятая.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "When you mix blue and yellow, you get green.",
        "ok": true,
        "why": "Верно: так бывает всегда — вместо if можно when.",
        "brief": "всегда — можно when."
       },
       {
        "s": "Unless it doesn't stop raining, we'll stay in.",
        "ok": false,
        "why": "unless уже значит «если не»: *Unless it stops* raining, we'll stay in.",
        "brief": "лишнее not."
       },
       {
        "s": "If you're cold, put on a jumper.",
        "ok": true,
        "why": "Верно: if впереди — запятая; результат — совет без to.",
        "brief": "совет — без to."
       },
       {
        "s": "If you want to come you can join us.",
        "ok": false,
        "why": "Часть с if впереди — нужна запятая: If you want to come*,* you can…",
        "brief": "нужна запятая."
       },
       {
        "s": "If you finish the book, you can to borrow another one.",
        "ok": false,
        "why": "После can — глагол без to: you can *borrow*.",
        "brief": "can без to."
       }
      ],
      "why": "unless = if not; после can / must / may и в просьбе — без to; if впереди — запятая."
     }
    }
   ]
  }
 ]
};
