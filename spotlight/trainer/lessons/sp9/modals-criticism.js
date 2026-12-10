/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-modals-criticism",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Modal verbs (criticism, offers, probability)",
 "title": "should have, could have: упрёк и «могло быть, но не случилось»",
 "memo": {
  "rule": "Критикуем, упрекаем: *should / ought to / could* + глагол — о том, что сейчас; + *have* + V3 — о том, что уже случилось. А *could / might / would have* + V3 — «могло (бы) быть, но не случилось».",
  "table": {
   "title": "Критика, упрёк",
   "head": [
    "",
    "Сейчас",
    "В прошлом"
   ],
   "rows": [
    [
     "{p:should}",
     "You {p:should} *be* more careful.\nТебе следует быть осторожнее.",
     "You {p:should have} *locked* the door.\nТебе следовало запереть дверь."
    ],
    [
     "{p:ought to}",
     "He {p:ought to} *stop* taking risks.\nЕму пора перестать рисковать.",
     "He {p:ought to have} *worn* a helmet.\nЕму следовало надеть шлем."
    ],
    [
     "{p:could}",
     "You {p:could} at least *say* sorry!\nМог бы хоть извиниться!",
     "You {p:could have} *told* me!\nМог бы и сказать мне!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Могло быть, но не случилось",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{o:could have} + V3\n«мог бы»",
      "I {o:could have lent} you some money.\nЯ мог бы одолжить тебе денег (но ты не попросил)."
     ],
     [
      "{o:might have} + V3\n«могло случиться»",
      "You {o:might have been} hurt!\nТы мог пострадать! (к счастью, нет)"
     ],
     [
      "{o:would have} + V3\n«сделал бы»",
      "I {o:would have come}, but I was ill.\nЯ бы пришёл, но заболел."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You should called the police.",
    "good": "You should have called the police.",
    "why": "О прошлом — *should have* + V3."
   },
   {
    "bad": "He ought have worn a helmet.",
    "good": "He ought to have worn a helmet.",
    "why": "ought всегда с *to*: ought *to* have."
   },
   {
    "bad": "You could have tell me!",
    "good": "You could have told me!",
    "why": "После have — 3-я форма: tell — told — *told*."
   }
  ],
  "remember": "{p:should have} + V3 — «следовало сделать, а ты не сделал». {o:could have} + V3 — «мог бы сделать, но не сделал».",
  "note": "ought to значит то же, что should. «Не следовало» — shouldn't have + V3: You shouldn't have opened the door.",
  "examples": [
   {
    "en": "She should have apologised to them.",
    "ru": "Ей следовало извиниться перед ними."
   },
   {
    "en": "You could have waited for us!",
    "ru": "Ты мог бы нас и подождать!"
   },
   {
    "en": "You ought to wear a seat belt.",
    "ru": "Тебе следует пристёгиваться."
   },
   {
    "en": "The ice was thin. You might have fallen in!",
    "ru": "Лёд был тонкий. Ты мог провалиться!"
   },
   {
    "en": "I would have helped you, but I didn't know.",
    "ru": "Я бы тебе помог, но я не знал."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "Упрёк за то, что уже случилось, — *should / ought to / could have* + V3. Упрёк о том, что человек делает обычно, — *should / ought to* + глагол.",
   "items": [
    {
     "q": "Jake went swimming alone in the sea and nearly drowned. He ___ alone.",
     "opts": [
      {
       "t": "shouldn't have gone",
       "ok": true,
       "why": "Упрёк о прошлом: *shouldn't have* + V3 — «не следовало идти»."
      },
      {
       "t": "shouldn't go",
       "why": "*shouldn't go* — совет на сейчас или на будущее. А Джейк уже сходил: shouldn't have gone."
      },
      {
       "t": "should have gone",
       "why": "Это «следовало пойти» — наоборот. Плавать одному опасно: shouldn't have gone."
      }
     ],
     "retry": {
      "q": "Amy lost her passport because she left her bag on the bus. She ___ her bag on the bus.",
      "opts": [
       {
        "t": "shouldn't have left",
        "ok": true,
        "why": "Упрёк о прошлом: *shouldn't have* + V3 — «не следовало оставлять»."
       },
       {
        "t": "shouldn't leave",
        "why": "*shouldn't leave* — совет на сейчас или на будущее. А сумку уже оставили: shouldn't have left."
       },
       {
        "t": "should have left",
        "why": "Это «следовало оставить» — наоборот. Правильно: shouldn't have left."
       }
      ]
     }
    },
    {
     "q": "You knew about the party and you didn't tell me! You ___ me!",
     "opts": [
      {
       "t": "could have told",
       "ok": true,
       "why": "Упрёк: *could have* + V3 — «мог бы сказать, но не сказал»."
      },
      {
       "t": "could tell",
       "why": "*could tell* — о настоящем или «умел сказать». Упрёк о прошлом: could have told."
      },
      {
       "t": "can have told",
       "why": "Так не говорят. Упрёк о прошлом — *could* have told."
      }
     ],
     "retry": {
      "q": "You saw me with those heavy bags and you didn't help! You ___ me!",
      "opts": [
       {
        "t": "could have helped",
        "ok": true,
        "why": "Упрёк: *could have* + V3 — «мог бы помочь, но не помог»."
       },
       {
        "t": "could help",
        "why": "*could help* — о настоящем или «умел помочь». Упрёк о прошлом: could have helped."
       },
       {
        "t": "can have helped",
        "why": "Так не говорят. Упрёк о прошлом — *could* have helped."
       }
      ]
     }
    },
    {
     "q": "My brother is always taking risks on his bike. He ___ more careful.",
     "opts": [
      {
       "t": "ought to be",
       "ok": true,
       "why": "Речь о привычке *сейчас* (always taking risks) — *ought to* + глагол."
      },
      {
       "t": "ought be",
       "why": "ought всегда с *to*: ought to be."
      },
      {
       "t": "ought to have been",
       "why": "*ought to have been* — упрёк о случае в прошлом. А речь о том, что брат делает всегда: ought to be."
      }
     ],
     "retry": {
      "q": "Dan never wears a helmet when he rides his bike. He ___ one.",
      "opts": [
       {
        "t": "ought to wear",
        "ok": true,
        "why": "Речь о привычке *сейчас* (never wears) — *ought to* + глагол."
       },
       {
        "t": "ought wear",
        "why": "ought всегда с *to*: ought to wear."
       },
       {
        "t": "ought to have worn",
        "why": "*ought to have worn* — упрёк о случае в прошлом. А речь о том, что Дэн делает всегда: ought to wear."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Упрёк или «могло быть»?",
   "say": "Разложи предложения: это упрёк или рассказ о том, что могло случиться, но не случилось?",
   "hint": "Упрёк — человек сделал что-то не так (или не сделал нужное). «Могло быть» — опасность или возможность, которая так и не случилась.",
   "items": [
    {
     "cols": [
      "Критика, упрёк",
      "Могло быть, но не случилось"
     ],
     "cards": [
      {
       "t": "You should have checked the weather forecast.",
       "c": 0,
       "why": "Упрёк: прогноз не посмотрели."
      },
      {
       "t": "You could have phoned me! I was so worried.",
       "c": 0,
       "why": "Упрёк: мог бы позвонить, но не позвонил."
      },
      {
       "t": "He ought to have worn a life jacket.",
       "c": 0,
       "why": "Упрёк: спасательный жилет не надел."
      },
      {
       "t": "Luckily the road was empty. The tree might have hit a car.",
       "c": 1,
       "why": "Опасность была, но не случилась: дорога была пустой."
      },
      {
       "t": "I would have called you, but my phone was dead.",
       "c": 1,
       "why": "Позвонил бы, но не смог: телефон разрядился."
      },
      {
       "t": "We could have got lost, but Dad had a map.",
       "c": 1,
       "why": "Могли заблудиться, но не заблудились: у папы была карта."
      }
     ],
     "why": "Форма одна (could / might / would have + V3), а смысл видно по ситуации: упрёк человеку или возможность, которая не осуществилась.",
     "retry": {
      "cols": [
       "Критика, упрёк",
       "Могло быть, но не случилось"
      ],
      "cards": [
       {
        "t": "You should have locked the back door.",
        "c": 0,
        "why": "Упрёк: дверь не заперли."
       },
       {
        "t": "You could have warned us about the ice!",
        "c": 0,
        "why": "Упрёк: мог бы предупредить, но не предупредил."
       },
       {
        "t": "She ought to have asked for help.",
        "c": 0,
        "why": "Упрёк: не попросила о помощи."
       },
       {
        "t": "Luckily the bus stopped in time. It might have hit the boy.",
        "c": 1,
        "why": "Опасность была, но не случилась: автобус успел остановиться."
       },
       {
        "t": "I would have come to the match, but I had a cold.",
        "c": 1,
        "why": "Пришёл бы, но не смог: простудился."
       },
       {
        "t": "They could have drowned, but a lifeguard saved them.",
        "c": 1,
        "why": "Могли утонуть, но не утонули: их спас спасатель."
       }
      ],
      "why": "Форма одна (could / might / would have + V3), а смысл видно по ситуации: упрёк человеку или возможность, которая не осуществилась."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши модальный глагол и глагол в нужной форме. Сокращения тоже засчитаем.",
   "hint": "Уже случилось — модальный глагол + *have* + V3. Сейчас, обычно — модальный глагол + глагол. ought — всегда с *to*.",
   "items": [
    {
     "q": "Oh no, the cake is burnt! I ___ (should / take) it out of the oven earlier.",
     "answers": [
      "should have taken"
     ],
     "why": "Торт уже сгорел — упрёк себе о прошлом: *should have* + V3. take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "should take"
       ],
       "why": "*should take* — совет на сейчас. А торт уже сгорел: should have taken."
      },
      {
       "a": [
        "should have took",
        "should have take"
       ],
       "why": "После have — 3-я форма: take — took — *taken*."
      },
      {
       "a": [
        "should taken",
        "should to have taken"
       ],
       "why": "Нужно *should have* + V3, без to: should have taken."
      }
     ],
     "other": "Упрёк о прошлом: should have + V3.",
     "retry": {
      "q": "I've got terrible sunburn. I ___ (should / put) on sun cream.",
      "answers": [
       "should have put"
      ],
      "why": "Уже обгорел — упрёк себе о прошлом: *should have* + V3. put — put — *put*.",
      "wrong": [
       {
        "a": [
         "should put"
        ],
        "why": "*should put* — совет на сейчас. А солнечный ожог уже есть: should have put."
       },
       {
        "a": [
         "should have putted",
         "should have puted"
        ],
        "why": "put — неправильный глагол: put — put — *put*."
       },
       {
        "a": [
         "should to have put",
         "should putted"
        ],
        "why": "Нужно *should have* + V3, без to: should have put."
       }
      ],
      "other": "Упрёк о прошлом: should have + V3."
     }
    },
    {
     "q": "Stop shouting! You ___ (ought / be) more polite to your grandmother.",
     "answers": [
      "ought to be"
     ],
     "why": "Упрёк о том, что происходит сейчас (Stop shouting!), — *ought to* + глагол.",
     "wrong": [
      {
       "a": [
        "ought be"
       ],
       "why": "ought всегда с *to*: ought to be."
      },
      {
       "a": [
        "ought to have been"
       ],
       "why": "*ought to have been* — о прошлом. А кричат прямо сейчас: ought to be."
      },
      {
       "a": [
        "ought to being",
        "ought to is"
       ],
       "why": "После ought to — начальная форма: ought to *be*."
      }
     ],
     "other": "Сейчас: ought to + глагол.",
     "retry": {
      "q": "Stop playing computer games all night! You ___ (ought / go) to bed earlier.",
      "answers": [
       "ought to go"
      ],
      "why": "Упрёк о том, что человек делает сейчас, обычно, — *ought to* + глагол.",
      "wrong": [
       {
        "a": [
         "ought go"
        ],
        "why": "ought всегда с *to*: ought to go."
       },
       {
        "a": [
         "ought to have gone"
        ],
        "why": "*ought to have gone* — о случае в прошлом. А речь о привычке (Stop playing…!): ought to go."
       },
       {
        "a": [
         "ought to going",
         "ought to goes"
        ],
        "why": "После ought to — начальная форма: ought to *go*."
       }
      ],
      "other": "Сейчас: ought to + глагол."
     }
    },
    {
     "q": "We were lucky. That car ___ (might / hit) us!",
     "answers": [
      "might have hit"
     ],
     "why": "Машина могла сбить, но не сбила: *might have* + V3. hit — hit — *hit*.",
     "wrong": [
      {
       "a": [
        "might hit"
       ],
       "why": "*might hit* — «может сбить» сейчас или потом. А опасность уже миновала: might have hit."
      },
      {
       "a": [
        "might have hitted",
        "might hitted"
       ],
       "why": "hit — неправильный глагол: hit — hit — *hit*. Правильно: might have hit."
      },
      {
       "a": [
        "might hitting",
        "might have hitting"
       ],
       "why": "Нужно *might have* + V3: might have hit."
      }
     ],
     "other": "Могло случиться, но не случилось: might have + V3.",
     "retry": {
      "q": "Thank goodness you're OK! You ___ (could / break) your leg!",
      "answers": [
       "could have broken"
      ],
      "why": "Мог сломать, но не сломал: *could have* + V3. break — broke — *broken*.",
      "wrong": [
       {
        "a": [
         "could break"
        ],
        "why": "*could break* — «можешь сломать» сейчас или потом. А всё уже обошлось: could have broken."
       },
       {
        "a": [
         "could have broke",
         "could have breaked"
        ],
        "why": "После have — 3-я форма: break — broke — *broken*."
       },
       {
        "a": [
         "could broken",
         "could broke"
        ],
        "why": "Без *have* нельзя: could have broken."
       }
      ],
      "other": "Могло случиться, но не случилось: could have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был?!",
   "hint": "Упрёк о прошлом — *should / could have* + V3. «Сделал бы, но…» — *would have* + V3. «Могло быть» — *could / might have* + V3.",
   "items": [
    {
     "names": [
      "Nick",
      "Mum"
     ],
     "scene": "Ник вернулся из похода в полночь. Мама очень волновалась.",
     "lines": [
      {
       "who": 1,
       "t": "Nick! It's midnight! Where have you been?"
      },
      {
       "who": 0,
       "t": "Sorry, Mum. We got lost in the forest, and my phone battery was dead."
      },
      {
       "who": 1,
       "t": "You ___ your phone before you left!",
       "opts": [
        {
         "t": "should have charged",
         "ok": true,
         "why": "Упрёк о прошлом: *should have* + V3 — «следовало зарядить»."
        },
        {
         "t": "should charge",
         "why": "*should charge* — совет на сейчас. А телефон уже разрядился: should have charged."
        },
        {
         "t": "should have charge",
         "why": "После have — 3-я форма: charge — *charged*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I know. It got dark. We ___ lost all night, but a farmer showed us the way.",
       "opts": [
        {
         "t": "could have been",
         "ok": true,
         "why": "Могли бы проплутать всю ночь, но не проплутали: *could have* + V3."
        },
        {
         "t": "could be",
         "why": "*could be* — о настоящем или будущем. А всё уже позади: could have been."
        },
        {
         "t": "can have been",
         "why": "Так не говорят. «Могло быть» — *could* have been."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then you ___ me from the farmer's house! I was so worried.",
       "opts": [
        {
         "t": "could have called",
         "ok": true,
         "why": "Упрёк: *could have* + V3 — «мог бы позвонить, но не позвонил»."
        },
        {
         "t": "could call",
         "why": "*could call* — о настоящем или «умел позвонить». Упрёк о прошлом: could have called."
        },
        {
         "t": "could have call",
         "why": "После have — 3-я форма: call — *called*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I ___ you, but the farmer didn't have a phone!",
       "opts": [
        {
         "t": "would have called",
         "ok": true,
         "why": "«Позвонил бы, но не смог»: *would have* + V3."
        },
        {
         "t": "would call",
         "why": "*would call* — о настоящем. О прошлом: would have called."
        },
        {
         "t": "would called",
         "why": "Без *have* нельзя: would have called."
        }
       ]
      }
     ],
     "why": "should have + V3 — упрёк; could have + V3 — упрёк или «могло быть»; would have + V3 — «сделал бы, но…».",
     "retry": {
      "names": [
       "Ella",
       "Dad"
      ],
      "scene": "Элла пришла домой с перевязанной рукой: она упала с велосипеда.",
      "lines": [
       {
        "who": 1,
        "t": "Ella! What happened to your arm?"
       },
       {
        "who": 0,
        "t": "I fell off my bike on the way home. I was riding too fast."
       },
       {
        "who": 1,
        "t": "And where's your helmet? You ___ it on this morning!",
        "opts": [
         {
          "t": "should have put",
          "ok": true,
          "why": "Упрёк о прошлом (this morning): *should have* + V3. put — put — *put*."
         },
         {
          "t": "should put",
          "why": "*should put* — совет на сейчас. А утро уже прошло: should have put."
         },
         {
          "t": "should have putted",
          "why": "put — неправильный глагол: put — put — *put*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. It was scary. I ___ under a car!",
        "opts": [
         {
          "t": "might have fallen",
          "ok": true,
          "why": "Могла упасть под машину, но не упала: *might have* + V3."
         },
         {
          "t": "might fall",
          "why": "*might fall* — «может упасть» сейчас или потом. А всё уже позади: might have fallen."
         },
         {
          "t": "might have fell",
          "why": "После have — 3-я форма: fall — fell — *fallen*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Why didn't you phone me? I ___ you up in the car!",
        "opts": [
         {
          "t": "could have picked",
          "ok": true,
          "why": "«Мог бы забрать, но не забрал» — *could have* + V3."
         },
         {
          "t": "could pick",
          "why": "*could pick* — о настоящем или «умел». О прошлом: could have picked."
         },
         {
          "t": "can have picked",
          "why": "Так не говорят. О прошлом — *could* have picked."
         }
        ]
       },
       {
        "who": 0,
        "t": "I ___ you, but I left my phone at school!",
        "opts": [
         {
          "t": "would have phoned",
          "ok": true,
          "why": "«Позвонила бы, но не смогла»: *would have* + V3."
         },
         {
          "t": "would phone",
          "why": "*would phone* — о настоящем. О прошлом: would have phoned."
         },
         {
          "t": "would phoned",
          "why": "Без *have* нельзя: would have phoned."
         }
        ]
       }
      ],
      "why": "should have + V3 — упрёк; could / might have + V3 — «могло быть»; would have + V3 — «сделал бы, но…»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с упрёком",
   "say": "Перепиши предложение со словом из скобок. Сокращения (shouldn't) тоже засчитаем.",
   "hint": "Не сделал нужного — *should / ought to have* + V3. Сделал то, чего не стоило, — *shouldn't have* + V3.",
   "items": [
    {
     "src": "You didn't wear a seat belt. That was wrong. (should)",
     "task": "Начни так: You should …",
     "answers": [
      "You should have worn a seat belt."
     ],
     "why": "Упрёк о прошлом: *should have* + V3. wear — wore — *worn*.",
     "wrong": [
      {
       "a": [
        "You should wear a seat belt."
       ],
       "why": "Это совет на сейчас. Упрёк о прошлом: should have worn."
      },
      {
       "a": [
        "You should have wore a seat belt.",
        "You should have wear a seat belt."
       ],
       "why": "После have — 3-я форма: wear — wore — *worn*."
      }
     ],
     "other": "Нужно: should have + V3.",
     "retry": {
      "src": "You didn't call the fire brigade. That was wrong. (should)",
      "task": "Начни так: You should …",
      "answers": [
       "You should have called the fire brigade."
      ],
      "why": "Упрёк о прошлом: *should have* + V3.",
      "wrong": [
       {
        "a": [
         "You should call the fire brigade."
        ],
        "why": "Это совет на сейчас. Упрёк о прошлом: should have called."
       },
       {
        "a": [
         "You should have call the fire brigade.",
         "You should called the fire brigade."
        ],
        "why": "Нужно *have* + 3-я форма: should have called."
       }
      ],
      "other": "Нужно: should have + V3."
     }
    },
    {
     "src": "You opened the door to a stranger. That was a bad idea. (shouldn't)",
     "task": "Начни так: You shouldn't …",
     "answers": [
      "You shouldn't have opened the door to a stranger.",
      "You should not have opened the door to a stranger."
     ],
     "why": "Сделал то, чего не стоило: *shouldn't have* + V3.",
     "wrong": [
      {
       "a": [
        "You shouldn't open the door to a stranger.",
        "You should not open the door to a stranger."
       ],
       "why": "Это совет на будущее. Упрёк о прошлом: shouldn't have opened."
      },
      {
       "a": [
        "You shouldn't have open the door to a stranger.",
        "You should not have open the door to a stranger."
       ],
       "why": "После have — 3-я форма: open — *opened*."
      }
     ],
     "other": "Нужно: shouldn't have + V3.",
     "retry": {
      "src": "You walked home alone in the dark. That was a bad idea. (shouldn't)",
      "task": "Начни так: You shouldn't …",
      "answers": [
       "You shouldn't have walked home alone in the dark.",
       "You should not have walked home alone in the dark."
      ],
      "why": "Сделал то, чего не стоило: *shouldn't have* + V3.",
      "wrong": [
       {
        "a": [
         "You shouldn't walk home alone in the dark.",
         "You should not walk home alone in the dark."
        ],
        "why": "Это совет на будущее. Упрёк о прошлом: shouldn't have walked."
       },
       {
        "a": [
         "You shouldn't have walk home alone in the dark.",
         "You should not have walk home alone in the dark."
        ],
        "why": "После have — 3-я форма: walk — *walked*."
       }
      ],
      "other": "Нужно: shouldn't have + V3."
     }
    },
    {
     "src": "It was wrong of him not to ask for help. (ought)",
     "task": "Начни так: He ought …",
     "answers": [
      "He ought to have asked for help."
     ],
     "why": "Упрёк о прошлом: *ought to have* + V3.",
     "wrong": [
      {
       "a": [
        "He ought have asked for help."
       ],
       "why": "ought всегда с *to*: ought to have asked."
      },
      {
       "a": [
        "He ought to ask for help."
       ],
       "why": "Это совет на сейчас. Упрёк о прошлом: ought to have asked."
      }
     ],
     "other": "Нужно: ought to have + V3.",
     "retry": {
      "src": "It was wrong of her not to tell the police. (ought)",
      "task": "Начни так: She ought …",
      "answers": [
       "She ought to have told the police."
      ],
      "why": "Упрёк о прошлом: *ought to have* + V3. tell — told — *told*.",
      "wrong": [
       {
        "a": [
         "She ought have told the police."
        ],
        "why": "ought всегда с *to*: ought to have told."
       },
       {
        "a": [
         "She ought to tell the police."
        ],
        "why": "Это совет на сейчас. Упрёк о прошлом: ought to have told."
       },
       {
        "a": [
         "She ought to have telled the police.",
         "She ought to have tell the police."
        ],
        "why": "tell — told — *told*."
       }
      ],
      "other": "Нужно: ought to have + V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Упрёк за прошлое узнаём по *have* + V3 после should / ought to / could.",
   "items": [
    {
     "q": "Четыре предложения — упрёк за то, что уже случилось. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "You should be more careful on the roads.",
       "ok": true,
       "why": "Здесь нет *have* + V3: это совет на сейчас и на будущее, а не упрёк за прошлое."
      },
      {
       "t": "You should have told the truth.",
       "why": "Подходит: should have told — упрёк за прошлое."
      },
      {
       "t": "He ought to have locked his bike.",
       "why": "Подходит: ought to have locked — упрёк за прошлое."
      },
      {
       "t": "You could have said thank you!",
       "why": "Подходит: could have said — «мог бы и поблагодарить»."
      },
      {
       "t": "She shouldn't have touched the wires.",
       "why": "Подходит: shouldn't have touched — «не следовало трогать»."
      }
     ],
     "why": "Упрёк о прошлом: should / ought to / could + *have* + V3. Без have — совет на сейчас.",
     "retry": {
      "q": "Четыре предложения — упрёк за то, что уже случилось. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "You ought to wear a helmet.",
        "ok": true,
        "why": "Здесь нет *have* + V3: это совет на сейчас и на будущее, а не упрёк за прошлое."
       },
       {
        "t": "You should have phoned the police.",
        "why": "Подходит: should have phoned — упрёк за прошлое."
       },
       {
        "t": "They ought to have stayed at home in the storm.",
        "why": "Подходит: ought to have stayed — упрёк за прошлое."
       },
       {
        "t": "You could have asked me first!",
        "why": "Подходит: could have asked — «мог бы и спросить»."
       },
       {
        "t": "He shouldn't have climbed the fence.",
        "why": "Подходит: shouldn't have climbed — «не следовало лезть»."
       }
      ],
      "why": "Упрёк о прошлом: should / ought to / could + *have* + V3. Без have — совет на сейчас."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай, что говорит герой, и реши, верно ли утверждение.",
   "hint": "*should have* + V3 — «следовало», значит, *не сделал*. *shouldn't have* + V3 — «не следовало», значит, *сделал*. *could have* + V3 — «мог бы», но не сделал.",
   "items": [
    {
     "q": "*Ann:* «I should have taken an umbrella. I could have stayed at home, but I went to the beach anyway. And Tom shouldn't have left his phone in the car — somebody stole it!» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Ann took an umbrella.",
       "ok": false,
       "why": "should have taken — «следовало взять». Значит, зонт она *не взяла*.",
       "brief": "«Следовало взять» — значит, не взяла."
      },
      {
       "s": "Ann stayed at home.",
       "ok": false,
       "why": "could have stayed — «могла остаться», но не осталась: она пошла на пляж.",
       "brief": "«Могла остаться» — значит, не осталась."
      },
      {
       "s": "Ann went to the beach.",
       "ok": true,
       "why": "Она прямо говорит: I went to the beach anyway.",
       "brief": "Да, пошла на пляж."
      },
      {
       "s": "Tom left his phone in the car.",
       "ok": true,
       "why": "shouldn't have left — «не следовало оставлять». Значит, он *оставил*.",
       "brief": "«Не следовало оставлять» — значит, оставил."
      },
      {
       "s": "Ann thinks Tom did the right thing.",
       "ok": false,
       "why": "shouldn't have left — это упрёк: Энн считает, что Том поступил неправильно.",
       "brief": "Это упрёк Тому."
      }
     ],
     "why": "should have + V3 → не сделал; shouldn't have + V3 → сделал; could have + V3 → мог, но не сделал.",
     "retry": {
      "q": "*Max:* «I shouldn't have climbed that tree. I might have broken my neck! Dad could have helped me, but he was at work. I ought to have waited for him.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Max climbed the tree.",
        "ok": true,
        "why": "shouldn't have climbed — «не следовало лезть». Значит, он *залез*.",
        "brief": "«Не следовало лезть» — значит, залез."
       },
       {
        "s": "Max broke his neck.",
        "ok": false,
        "why": "might have broken — «мог сломать», но, к счастью, не сломал.",
        "brief": "«Мог сломать» — значит, не сломал."
       },
       {
        "s": "Dad helped Max.",
        "ok": false,
        "why": "could have helped — «мог бы помочь», но не помог: был на работе.",
        "brief": "Папа был на работе и не помог."
       },
       {
        "s": "Max waited for his dad.",
        "ok": false,
        "why": "ought to have waited — «следовало подождать». Значит, он *не подождал*.",
        "brief": "«Следовало подождать» — значит, не подождал."
       },
       {
        "s": "Max thinks he made a mistake.",
        "ok": true,
        "why": "Он упрекает сам себя: shouldn't have climbed, ought to have waited.",
        "brief": "Да, он себя упрекает."
       }
      ],
      "why": "should / ought to have + V3 → не сделал; shouldn't have + V3 → сделал; could / might have + V3 → могло быть, но не было."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "После *have* — 3-я форма глагола (V3). Не путай V2 и V3: went — gone, took — taken, came — come.",
   "items": [
    {
     "s": "You should have tell me about the storm.",
     "bad": 3,
     "fix": [
      "told"
     ],
     "why": "После *have* — 3-я форма: tell — told — *told*.",
     "wrong": [
      {
       "a": [
        "telled",
        "telling"
       ],
       "why": "tell — неправильный глагол: tell — told — *told*."
      }
     ],
     "pick": {
      "1": "should стоит правильно.",
      "2": "have на месте: упрёк о прошлом — should *have* + V3."
     },
     "retry": {
      "s": "She should have wear warmer clothes.",
      "bad": 3,
      "fix": [
       "worn"
      ],
      "why": "После *have* — 3-я форма: wear — wore — *worn*.",
      "wrong": [
       {
        "a": [
         "wore",
         "weared"
        ],
        "why": "Нужна 3-я форма: wear — wore — *worn*."
       }
      ],
      "pick": {
       "1": "should стоит правильно.",
       "2": "have на месте: упрёк о прошлом — should *have* + V3."
      }
     }
    },
    {
     "s": "We ought to have went home earlier.",
     "bad": 4,
     "fix": [
      "gone"
     ],
     "why": "После *have* — 3-я форма: go — went — *gone*.",
     "wrong": [
      {
       "a": [
        "go",
        "goed"
       ],
       "why": "Нужна 3-я форма: go — went — *gone*."
      }
     ],
     "pick": {
      "1": "ought to — верно, ought всегда с to.",
      "3": "have на месте: о прошлом — ought to *have* + V3."
     },
     "retry": {
      "s": "They ought to have took the bus.",
      "bad": 4,
      "fix": [
       "taken"
      ],
      "why": "После *have* — 3-я форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "Нужна 3-я форма: take — took — *taken*."
       }
      ],
      "pick": {
       "1": "ought to — верно, ought всегда с to.",
       "3": "have на месте: о прошлом — ought to *have* + V3."
      }
     }
    },
    {
     "s": "I would have came to your party, but I was ill.",
     "bad": 3,
     "fix": [
      "come"
     ],
     "why": "После *have* — 3-я форма: come — came — *come*.",
     "wrong": [
      {
       "a": [
        "comed",
        "coming"
       ],
       "why": "Нужна 3-я форма: come — came — *come*."
      }
     ],
     "pick": {
      "1": "would стоит правильно: «пришёл бы».",
      "9": "was — верно: «я был болен» — это факт."
     },
     "retry": {
      "s": "I would have went with you, but I had a cold.",
      "bad": 3,
      "fix": [
       "gone"
      ],
      "why": "После *have* — 3-я форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "Нужна 3-я форма: go — went — *gone*."
       }
      ],
      "pick": {
       "1": "would стоит правильно: «пошёл бы».",
       "8": "had — верно: «у меня была простуда» — это факт."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что тут скажешь?",
   "say": "Подбери к ситуации подходящую реакцию.",
   "hint": "Упрёк — *should / ought to / could have* + V3. Опасность миновала — *might have* + V3. «Сделал бы, но…» — *would have* + V3.",
   "items": [
    {
     "pairs": [
      {
       "l": "Leo didn't wear a helmet and hurt his head.",
       "r": "He should have worn a helmet.",
       "why": "Упрёк: шлем не надел — should have worn."
      },
      {
       "l": "Kate saw smoke but didn't call 999.",
       "r": "She ought to have called 999.",
       "why": "Упрёк: не позвонила — ought to have called."
      },
      {
       "l": "The ice on the lake was very thin.",
       "r": "You might have fallen in!",
       "why": "Опасность была, но всё обошлось: might have fallen."
      },
      {
       "l": "You saw I needed money and didn't lend me any.",
       "r": "You could have lent me some!",
       "why": "Упрёк: мог бы одолжить — could have lent."
      },
      {
       "l": "Why weren't you at the party?",
       "r": "I would have come, but I was ill.",
       "why": "Пришёл бы, но заболел: would have come."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Sam left his bike unlocked and someone stole it.",
        "r": "He should have locked it.",
        "why": "Упрёк: не запер — should have locked."
       },
       {
        "l": "Mia went out in the storm without telling anyone.",
        "r": "She ought to have told someone.",
        "why": "Упрёк: никому не сказала — ought to have told."
       },
       {
        "l": "A rock fell just behind the climbers.",
        "r": "It might have hit them!",
        "why": "Опасность была, но всё обошлось: might have hit."
       },
       {
        "l": "You knew the answer and didn't help me!",
        "r": "You could have helped me!",
        "why": "Упрёк: мог бы помочь — could have helped."
       },
       {
        "l": "Why didn't you come to the beach?",
        "r": "I would have come, but I had to study.",
        "why": "Пришёл бы, но пришлось учиться: would have come."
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
   "hint": "Модальный глагол + *have* + V3. Упрёк «мог бы» — *could*, а не can.",
   "items": [
    {
     "ru": "Тебе следовало проверить прогноз погоды.",
     "words": [
      "You",
      "should",
      "have",
      "checked",
      "the",
      "weather",
      "forecast."
     ],
     "extra": [
      "check"
     ],
     "answer": "You should have checked the weather forecast.",
     "why": "Упрёк о прошлом: *should have* + V3.",
     "extraWhy": {
      "check": "*check* — для совета на сейчас. Упрёк о прошлом: should have *checked*."
     },
     "wrong": [],
     "other": "Кто + should + have + V3 + …",
     "retry": {
      "ru": "Ему следовало остаться дома.",
      "words": [
       "He",
       "should",
       "have",
       "stayed",
       "at",
       "home."
      ],
      "extra": [
       "stay"
      ],
      "answer": "He should have stayed at home.",
      "why": "Упрёк о прошлом: *should have* + V3.",
      "extraWhy": {
       "stay": "*stay* — для совета на сейчас. Упрёк о прошлом: should have *stayed*."
      },
      "wrong": [],
      "other": "Кто + should + have + V3 + …"
     }
    },
    {
     "ru": "Ты мог бы и предупредить нас!",
     "words": [
      "You",
      "could",
      "have",
      "warned",
      "us!"
     ],
     "extra": [
      "can"
     ],
     "answer": "You could have warned us!",
     "why": "Упрёк «мог бы, но не сделал»: *could have* + V3.",
     "extraWhy": {
      "can": "*can have* так не говорят. Упрёк — *could* have warned."
     },
     "wrong": [],
     "other": "Кто + could + have + V3 + …",
     "retry": {
      "ru": "Вы могли бы и подождать меня!",
      "words": [
       "You",
       "could",
       "have",
       "waited",
       "for",
       "me!"
      ],
      "extra": [
       "can"
      ],
      "answer": "You could have waited for me!",
      "why": "Упрёк «мог бы, но не сделал»: *could have* + V3.",
      "extraWhy": {
       "can": "*can have* так не говорят. Упрёк — *could* have waited."
      },
      "wrong": [],
      "other": "Кто + could + have + V3 + …"
     }
    }
   ]
  }
 ]
};
