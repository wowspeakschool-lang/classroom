/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-modals",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "Passive Voice: can be done, has to be done; got lost",
 "memo": {
  "rule": "После *can, must, should, have to* пассив — это {b:be} + {o:V3}, и be не меняется. А если что-то случилось *неожиданно* (потерялось, сломалось), вместо be часто говорят {p:get}: My phone {p:got} {o:broken}.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*можно*",
     "{b:can be} + {o:V3}",
     "Plastic bottles {b:can be} {o:recycled}.\nПластиковые бутылки можно переработать."
    ],
    [
     "*нельзя*",
     "{b:can't be} + {o:V3}",
     "This jacket {b:can't be} {o:washed}.\nЭту куртку нельзя стирать."
    ],
    [
     "*нужно*",
     "{b:must be} / {b:has to be} + {o:V3}",
     "The dress {b:has to be} {o:ironed}.\nПлатье нужно погладить."
    ],
    [
     "*стоит, лучше*",
     "{b:should be} + {o:V3}",
     "Wool {b:should be} {o:washed} by hand.\nШерсть лучше стирать вручную."
    ]
   ]
  },
  "tables": [
   {
    "title": "get вместо be",
    "head": [
     "",
     "Пример",
     "Когда"
    ],
    "rows": [
     [
      "{p:get}",
      "My suitcase {p:got} {o:lost}.\nМой чемодан потерялся.",
      "случилось неожиданно, само"
     ],
     [
      "{p:get}",
      "He {p:got} {o:hurt} in the match.\nОн получил травму на матче.",
      "неприятность, случайность"
     ],
     [
      "{b:be}",
      "The bridge {b:was} {o:built} in 1890.\nМост построили в 1890 году.",
      "спокойный факт — только be"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Glass can is recycled.",
    "good": "Glass can be recycled.",
    "why": "После can — *be*, а не is."
   },
   {
    "bad": "The shirt must be wash.",
    "good": "The shirt must be washed.",
    "why": "После be — всегда *V3*."
   },
   {
    "bad": "My phone get broken yesterday.",
    "good": "My phone got broken yesterday.",
    "why": "В прошлом — *got* (get – got – got)."
   }
  ],
  "remember": "Модальный глагол + {b:be} + {o:V3}: can be made, must be done, has to be cooked.",
  "note": "get-пассив — разговорный, обычно о неприятных неожиданностях: {p:got} lost, {p:got} broken, {p:got} stolen, {p:got} hurt.",
  "examples": [
   {
    "en": "Wool sweaters should be washed by hand.",
    "ru": "Шерстяные свитеры лучше стирать вручную."
   },
   {
    "en": "Plastic bottles can be recycled into T-shirts.",
    "ru": "Пластиковые бутылки можно переработать в футболки."
   },
   {
    "en": "The homework has to be done by Friday.",
    "ru": "Домашнее задание нужно сделать к пятнице."
   },
   {
    "en": "My new phone got broken on the first day!",
    "ru": "Мой новый телефон сломался в первый же день!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "После can, must, should, has to — *be* (без изменений) + *V3*.",
   "items": [
    {
     "q": "Old clothes can ___ to a charity shop.",
     "opts": [
      {
       "t": "be given",
       "ok": true,
       "why": "После can — *be* + V3: *can be given*."
      },
      {
       "t": "is given",
       "why": "После can не ставят is — только *be*: can be given."
      },
      {
       "t": "be give",
       "why": "После be нужна 3-я форма: give – gave – *given*."
      }
     ],
     "retry": {
      "q": "Glass bottles can ___ many times.",
      "opts": [
       {
        "t": "be used",
        "ok": true,
        "why": "После can — *be* + V3: *can be used*."
       },
       {
        "t": "are used",
        "why": "После can не ставят are — только *be*: can be used."
       },
       {
        "t": "be use",
        "why": "После be нужна 3-я форма: *used*."
       }
      ]
     }
    },
    {
     "q": "This silk dress must ___ carefully.",
     "opts": [
      {
       "t": "be washed",
       "ok": true,
       "why": "После must — *be* + V3: *must be washed*."
      },
      {
       "t": "washed",
       "why": "После must в пассиве нужно *be*: must *be* washed."
      },
      {
       "t": "being washed",
       "why": "После must — просто *be*: must be washed."
      }
     ],
     "retry": {
      "q": "These forms must ___ in pen.",
      "opts": [
       {
        "t": "be filled in",
        "ok": true,
        "why": "После must — *be* + V3: *must be filled in*."
       },
       {
        "t": "filled in",
        "why": "После must в пассиве нужно *be*: must *be* filled in."
       },
       {
        "t": "being filled in",
        "why": "После must — просто *be*: must be filled in."
       }
      ]
     }
    },
    {
     "q": "The project has ___ finished by Monday.",
     "opts": [
      {
       "t": "to be",
       "ok": true,
       "why": "*has to be* + V3: «нужно сделать»."
      },
      {
       "t": "be",
       "why": "*has* без to не работает как «нужно». Правильно: *has to be* finished."
      },
      {
       "t": "to",
       "why": "Не хватает *be*: has to *be* finished."
      }
     ],
     "retry": {
      "q": "The room has ___ cleaned before the party.",
      "opts": [
       {
        "t": "to be",
        "ok": true,
        "why": "*has to be* + V3: «нужно убрать»."
       },
       {
        "t": "be",
        "why": "*has* без to не работает как «нужно». Правильно: *has to be* cleaned."
       },
       {
        "t": "to",
        "why": "Не хватает *be*: has to *be* cleaned."
       }
      ]
     }
    },
    {
     "q": "Oh no! My new phone ___ broken yesterday.",
     "opts": [
      {
       "t": "got",
       "ok": true,
       "why": "Неожиданная неприятность в прошлом — *got broken*."
      },
      {
       "t": "get",
       "why": "Это было вчера — нужно прошедшее: *got*."
      },
      {
       "t": "gets",
       "why": "Это было вчера — нужно прошедшее: *got*."
      }
     ],
     "retry": {
      "q": "Our suitcase ___ lost at the airport last summer.",
      "opts": [
       {
        "t": "got",
        "ok": true,
        "why": "Неожиданная неприятность в прошлом — *got lost*."
       },
       {
        "t": "get",
        "why": "Это было прошлым летом — нужно прошедшее: *got*."
       },
       {
        "t": "gets",
        "why": "Это было прошлым летом — нужно прошедшее: *got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно, нужно или нельзя?",
   "hint": "*can be* — можно; *must be / has to be* — нужно; *can't be* — нельзя.",
   "items": [
    {
     "cols": [
      "Можно",
      "Нужно",
      "Нельзя"
     ],
     "why": "can be — можно; must be / has to be — нужно; can't be — нельзя.",
     "cards": [
      {
       "t": "This jacket can be washed.",
       "c": 0,
       "why": "*can be washed* — можно стирать."
      },
      {
       "t": "The form must be signed.",
       "c": 1,
       "why": "*must be signed* — нужно подписать."
      },
      {
       "t": "This shirt can't be ironed.",
       "c": 2,
       "why": "*can't be ironed* — нельзя гладить."
      },
      {
       "t": "Paper can be recycled.",
       "c": 0,
       "why": "*can be recycled* — можно переработать."
      },
      {
       "t": "The room has to be cleaned today.",
       "c": 1,
       "why": "*has to be cleaned* — нужно убрать."
      },
      {
       "t": "Leather can't be put in the washing machine.",
       "c": 2,
       "why": "*can't be put* — нельзя класть в стиральную машину."
      }
     ],
     "retry": {
      "cols": [
       "Можно",
       "Нужно",
       "Нельзя"
      ],
      "why": "can be — можно; must be / has to be — нужно; can't be — нельзя.",
      "cards": [
       {
        "t": "Old phones can be repaired.",
        "c": 0,
        "why": "*can be repaired* — можно починить."
       },
       {
        "t": "The homework must be finished tonight.",
        "c": 1,
        "why": "*must be finished* — нужно закончить."
       },
       {
        "t": "Metal can't be put in the microwave.",
        "c": 2,
        "why": "*can't be put* — нельзя класть в микроволновку."
       },
       {
        "t": "Tickets can be bought online.",
        "c": 0,
        "why": "*can be bought* — можно купить."
       },
       {
        "t": "The dog has to be fed twice a day.",
        "c": 1,
        "why": "*has to be fed* — нужно кормить."
       },
       {
        "t": "Phones can't be used during the test.",
        "c": 2,
        "why": "*can't be used* — нельзя пользоваться."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши be + V3",
   "hint": "После модального глагола — *be* + *V3*. Подсказка в скобках — глагол.",
   "items": [
    {
     "q": "This T-shirt can ___ (wash) in cold water.",
     "answers": [
      "be washed"
     ],
     "why": "После can — *be* + V3: *be washed*.",
     "wrong": [
      {
       "a": [
        "washed",
        "wash"
       ],
       "why": "После can в пассиве нужно *be*: can *be washed*."
      },
      {
       "a": [
        "be wash"
       ],
       "why": "После be нужна 3-я форма: *washed*."
      },
      {
       "a": [
        "is washed"
       ],
       "why": "После can — *be*, а не is."
      }
     ],
     "other": "Нужно два слова: be + V3 от wash.",
     "retry": {
      "q": "Plastic bottles can ___ (turn) into clothes.",
      "answers": [
       "be turned"
      ],
      "why": "После can — *be* + V3: *be turned*.",
      "wrong": [
       {
        "a": [
         "turned",
         "turn"
        ],
        "why": "После can в пассиве нужно *be*: can *be turned*."
       },
       {
        "a": [
         "be turn"
        ],
        "why": "После be нужна 3-я форма: *turned*."
       },
       {
        "a": [
         "are turned"
        ],
        "why": "После can — *be*, а не are."
       }
      ],
      "other": "Нужно два слова: be + V3 от turn."
     }
    },
    {
     "q": "Wool sweaters should ___ (dry) flat.",
     "answers": [
      "be dried"
     ],
     "why": "После should — *be* + V3: *be dried*.",
     "wrong": [
      {
       "a": [
        "dried",
        "dry"
       ],
       "why": "После should в пассиве нужно *be*: should *be dried*."
      },
      {
       "a": [
        "be dry",
        "be dryed"
       ],
       "why": "V3 от dry — *dried* (y → i + ed)."
      }
     ],
     "other": "Нужно два слова: be + V3 от dry.",
     "retry": {
      "q": "Silk shirts should ___ (iron) on a low heat.",
      "answers": [
       "be ironed"
      ],
      "why": "После should — *be* + V3: *be ironed*.",
      "wrong": [
       {
        "a": [
         "ironed",
         "iron"
        ],
        "why": "После should в пассиве нужно *be*: should *be ironed*."
       },
       {
        "a": [
         "be iron"
        ],
        "why": "После be нужна 3-я форма: *ironed*."
       }
      ],
      "other": "Нужно два слова: be + V3 от iron."
     }
    },
    {
     "q": "The letter has to ___ (send) today.",
     "answers": [
      "be sent"
     ],
     "why": "has to — *be* + V3: *has to be sent*.",
     "wrong": [
      {
       "a": [
        "sent",
        "send"
       ],
       "why": "После has to в пассиве нужно *be*: has to *be sent*."
      },
      {
       "a": [
        "be send",
        "be sended"
       ],
       "why": "V3 от send — *sent*."
      }
     ],
     "other": "Нужно два слова: be + V3 от send.",
     "retry": {
      "q": "The tickets have to ___ (buy) in advance.",
      "answers": [
       "be bought"
      ],
      "why": "have to — *be* + V3: *have to be bought*.",
      "wrong": [
       {
        "a": [
         "bought",
         "buy"
        ],
        "why": "После have to в пассиве нужно *be*: have to *be bought*."
       },
       {
        "a": [
         "be buy",
         "be buyed"
        ],
        "why": "V3 от buy — *bought*."
       }
      ],
      "other": "Нужно два слова: be + V3 от buy."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неудачная поездка",
   "hint": "Неожиданная неприятность — *got* + V3 (got lost, got broken). Что можно или нужно сделать — *can be / must be* + V3.",
   "items": [
    {
     "names": [
      "Amy",
      "Dan"
     ],
     "scene": "Эми рассказывает Дэну о поездке к бабушке.",
     "lines": [
      {
       "who": 1,
       "t": "How was your trip?"
      },
      {
       "who": 0,
       "t": "Terrible! My suitcase ___ at the airport.",
       "opts": [
        {
         "t": "got lost",
         "ok": true,
         "why": "Неожиданная неприятность: чемодан *потерялся* — *got lost*."
        },
        {
         "t": "get lost",
         "why": "Это уже случилось — нужно прошедшее: *got lost*."
        },
        {
         "t": "lost",
         "why": "*lost* без got значит «потерял(а)» — как будто чемодан сам что-то потерял. Нужно *got lost*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Was it found?"
      },
      {
       "who": 0,
       "t": "Yes, the next day. But my sunglasses ___ — someone sat on them!",
       "opts": [
        {
         "t": "got broken",
         "ok": true,
         "why": "Неожиданно сломались: *got broken*."
        },
        {
         "t": "got break",
         "why": "После got нужна 3-я форма: break – broke – *broken*."
        },
        {
         "t": "broke",
         "why": "*broke* — «сломал(а)». Очки сами ничего не ломали — их сломали: *got broken*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can they ___?",
       "opts": [
        {
         "t": "be repaired",
         "ok": true,
         "why": "После can в пассиве — *be* + V3: *can they be repaired?*"
        },
        {
         "t": "repaired",
         "why": "После can в пассиве нужно *be*: can they *be repaired*?"
        },
        {
         "t": "be repair",
         "why": "После be нужна 3-я форма: *repaired*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, they can't. New ones have to ___.",
       "opts": [
        {
         "t": "be bought",
         "ok": true,
         "why": "has/have to + *be* + V3: *have to be bought*."
        },
        {
         "t": "bought",
         "why": "После have to в пассиве нужно *be*: have to *be bought*."
        },
        {
         "t": "be buy",
         "why": "После be нужна 3-я форма: buy – bought – *bought*."
        }
       ]
      }
     ],
     "why": "got lost, got broken — неожиданно; can be repaired, have to be bought — модальный глагол + be + V3.",
     "retry": {
      "names": [
       "Nick",
       "Ella"
      ],
      "scene": "Ник рассказывает Элле о футбольном матче.",
      "lines": [
       {
        "who": 1,
        "t": "How was the match?"
       },
       {
        "who": 0,
        "t": "Awful! Our captain ___ in the first ten minutes.",
        "opts": [
         {
          "t": "got hurt",
          "ok": true,
          "why": "Неожиданная неприятность: капитан *получил травму* — *got hurt*."
         },
         {
          "t": "get hurt",
          "why": "Это уже случилось — нужно прошедшее: *got hurt*."
         },
         {
          "t": "hurt",
          "why": "*hurt* без got значит «сделал больно, повредил». Капитан сам пострадал — *got hurt*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! Is he OK?"
       },
       {
        "who": 0,
        "t": "He's fine. But my new boots ___ — they were full of mud!",
        "opts": [
         {
          "t": "got ruined",
          "ok": true,
          "why": "Неожиданно испортились: *got ruined*."
         },
         {
          "t": "got ruin",
          "why": "После got нужна 3-я форма: *ruined*."
         },
         {
          "t": "ruined",
          "why": "*ruined* без got значит «испортил». Ботинки сами ничего не портили — их испортили: *got ruined*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can they ___?",
        "opts": [
         {
          "t": "be cleaned",
          "ok": true,
          "why": "После can в пассиве — *be* + V3: *can they be cleaned?*"
         },
         {
          "t": "cleaned",
          "why": "После can в пассиве нужно *be*: can they *be cleaned*?"
         },
         {
          "t": "be clean",
          "why": "После be нужна 3-я форма: *cleaned*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe. But first they have to ___ in the sun.",
        "opts": [
         {
          "t": "be dried",
          "ok": true,
          "why": "have to + *be* + V3: *have to be dried*."
         },
         {
          "t": "dried",
          "why": "После have to в пассиве нужно *be*: have to *be dried*."
         },
         {
          "t": "be dry",
          "why": "После be нужна 3-я форма: dry → *dried*."
         }
        ]
       }
      ],
      "why": "got hurt, got ruined — неожиданно; can be cleaned, have to be dried — модальный глагол + be + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "hint": "*Что* — в начало, модальный глагол остаётся, потом *be* + *V3*. you, we, people — убираем.",
   "items": [
    {
     "src": "You must wash this sweater by hand.",
     "task": "Начни с *This sweater …*.",
     "answers": [
      "This sweater must be washed by hand."
     ],
     "why": "*must be washed* — must + be + V3. you убираем.",
     "wrong": [
      {
       "a": [
        "This sweater must washed by hand.",
        "This sweater must be wash by hand."
       ],
       "why": "После must — *be* + V3: *must be washed*."
      },
      {
       "a": [
        "This sweater must be washed by hand by you.",
        "This sweater must be washed by you by hand."
       ],
       "why": "*by you* не нужно: речь о любом, кто стирает."
      }
     ],
     "other": "Нужно: This sweater + must be washed + by hand.",
     "retry": {
      "src": "You must keep this milk in the fridge.",
      "task": "Начни с *This milk …*.",
      "answers": [
       "This milk must be kept in the fridge."
      ],
      "why": "*must be kept* — must + be + V3 (keep – kept – kept). you убираем.",
      "wrong": [
       {
        "a": [
         "This milk must kept in the fridge.",
         "This milk must be keep in the fridge."
        ],
        "why": "После must — *be* + V3: *must be kept*."
       },
       {
        "a": [
         "This milk must be kept in the fridge by you."
        ],
        "why": "*by you* не нужно: речь о любом."
       }
      ],
      "other": "Нужно: This milk + must be kept + in the fridge."
     }
    },
    {
     "src": "People can recycle old clothes.",
     "task": "Начни с *Old clothes …*.",
     "answers": [
      "Old clothes can be recycled."
     ],
     "why": "*can be recycled* — can + be + V3. people убираем.",
     "wrong": [
      {
       "a": [
        "Old clothes can recycled.",
        "Old clothes can be recycle."
       ],
       "why": "После can — *be* + V3: *can be recycled*."
      },
      {
       "a": [
        "Old clothes can be recycled by people."
       ],
       "why": "*by people* не нужно: и так ясно, что это делают люди."
      },
      {
       "a": [
        "Old clothes are recycled."
       ],
       "why": "Не теряй *can*: «можно переработать» — *can be recycled*."
      }
     ],
     "other": "Нужно: Old clothes + can be recycled.",
     "retry": {
      "src": "People can buy tickets online.",
      "task": "Начни с *Tickets …*.",
      "answers": [
       "Tickets can be bought online."
      ],
      "why": "*can be bought* — can + be + V3 (buy – bought – bought). people убираем.",
      "wrong": [
       {
        "a": [
         "Tickets can bought online.",
         "Tickets can be buy online.",
         "Tickets can be buyed online."
        ],
        "why": "После can — *be* + V3: *can be bought*."
       },
       {
        "a": [
         "Tickets can be bought online by people.",
         "Tickets can be bought by people online."
        ],
        "why": "*by people* не нужно: и так ясно."
       },
       {
        "a": [
         "Tickets are bought online."
        ],
        "why": "Не теряй *can*: «можно купить» — *can be bought*."
       }
      ],
      "other": "Нужно: Tickets + can be bought + online."
     }
    },
    {
     "src": "We have to finish the project by Friday.",
     "task": "Начни с *The project …*.",
     "answers": [
      "The project has to be finished by Friday."
     ],
     "why": "*has to be finished* — project одно, значит has to; потом be + V3.",
     "wrong": [
      {
       "a": [
        "The project have to be finished by Friday."
       ],
       "why": "*project* — одно: *has to*."
      },
      {
       "a": [
        "The project has to finished by Friday.",
        "The project has to be finish by Friday."
       ],
       "why": "После has to — *be* + V3: *has to be finished*."
      },
      {
       "a": [
        "The project has be finished by Friday."
       ],
       "why": "Не теряй *to*: *has to be finished*."
      }
     ],
     "other": "Нужно: The project + has to be finished + by Friday.",
     "retry": {
      "src": "We have to clean the kitchen today.",
      "task": "Начни с *The kitchen …*.",
      "answers": [
       "The kitchen has to be cleaned today."
      ],
      "why": "*has to be cleaned* — kitchen одна, значит has to; потом be + V3.",
      "wrong": [
       {
        "a": [
         "The kitchen have to be cleaned today."
        ],
        "why": "*kitchen* — одна: *has to*."
       },
       {
        "a": [
         "The kitchen has to cleaned today.",
         "The kitchen has to be clean today."
        ],
        "why": "После has to — *be* + V3: *has to be cleaned*."
       },
       {
        "a": [
         "The kitchen has be cleaned today."
        ],
        "why": "Не теряй *to*: *has to be cleaned*."
       }
      ],
      "other": "Нужно: The kitchen + has to be cleaned + today."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Модальный глагол + *be* + *V3*: can be made, must be done.",
   "items": [
    {
     "q": "Три формы составлены правильно, одна — с ошибкой. Найди её.",
     "why": "can be worn, should be ironed, has to be cleaned — верно; must be wash — нужно V3: washed.",
     "cards": [
      {
       "t": "must be wash",
       "ok": true,
       "why": "Ошибка: после be — V3: must be *washed*."
      },
      {
       "t": "can be worn",
       "why": "Верно: can + be + V3."
      },
      {
       "t": "should be ironed",
       "why": "Верно: should + be + V3."
      },
      {
       "t": "has to be cleaned",
       "why": "Верно: has to + be + V3."
      }
     ],
     "retry": {
      "q": "Три формы составлены правильно, одна — с ошибкой. Найди её.",
      "why": "must be done, should be kept, have to be sent — верно; после can — be, а не is.",
      "cards": [
       {
        "t": "can is used",
        "ok": true,
        "why": "Ошибка: после can — *be*: can *be* used."
       },
       {
        "t": "must be done",
        "why": "Верно: must + be + V3."
       },
       {
        "t": "should be kept",
        "why": "Верно: should + be + V3."
       },
       {
        "t": "have to be sent",
        "why": "Верно: have to + be + V3."
       }
      ]
     }
    },
    {
     "q": "Три фразы — о неожиданной неприятности, одна — нет. Какая лишняя?",
     "why": "got lost, got broken, got stolen — неожиданные неприятности; got married — радостное событие.",
     "cards": [
      {
       "t": "got married",
       "ok": true,
       "why": "Лишнее: *got married* — «поженились». Это не неприятность и не случайность."
      },
      {
       "t": "got lost",
       "why": "Неприятность: потерялся."
      },
      {
       "t": "got broken",
       "why": "Неприятность: сломался."
      },
      {
       "t": "got stolen",
       "why": "Неприятность: украли."
      }
     ],
     "retry": {
      "q": "Три фразы — о неожиданной неприятности, одна — нет. Какая лишняя?",
      "why": "got hurt, got lost, got damaged — неожиданные неприятности; got dressed — обычное дело.",
      "cards": [
       {
        "t": "got dressed",
        "ok": true,
        "why": "Лишнее: *got dressed* — «оделся». Это обычное дело, а не неприятность."
       },
       {
        "t": "got hurt",
        "why": "Неприятность: ушибся, получил травму."
       },
       {
        "t": "got lost",
        "why": "Неприятность: потерялся."
       },
       {
        "t": "got damaged",
        "why": "Неприятность: повредился."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "hint": "get + V3 — о неожиданной неприятности: got lost — потерялся, got broken — сломался.",
   "items": [
    {
     "pairs": [
      {
       "l": "Мой чемодан потерялся.",
       "r": "My suitcase got lost.",
       "why": "*got lost* — потерялся."
      },
      {
       "l": "Моя ваза разбилась.",
       "r": "My vase got broken.",
       "why": "*got broken* — разбилась, сломалась."
      },
      {
       "l": "У меня украли велосипед.",
       "r": "My bike got stolen.",
       "why": "*got stolen* — украли."
      },
      {
       "l": "Мой брат ушибся на футболе.",
       "r": "My brother got hurt playing football.",
       "why": "*got hurt* — ушибся, получил травму."
      },
      {
       "l": "Моя куртка порвалась.",
       "r": "My jacket got torn.",
       "why": "*got torn* — порвалась (tear – tore – torn)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Мой телефон сломался.",
        "r": "My phone got broken.",
        "why": "*got broken* — сломался."
       },
       {
        "l": "Наша собака потерялась.",
        "r": "Our dog got lost.",
        "why": "*got lost* — потерялась."
       },
       {
        "l": "У Тома украли сумку.",
        "r": "Tom's bag got stolen.",
        "why": "*got stolen* — украли."
       },
       {
        "l": "Сестра ушиблась в парке.",
        "r": "My sister got hurt in the park.",
        "why": "*got hurt* — ушиблась."
       },
       {
        "l": "Мои ботинки испортились под дождём.",
        "r": "My boots got ruined in the rain.",
        "why": "*got ruined* — испортились."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После модального глагола — *be* + *V3*. В прошлом get-пассив — *got*.",
   "items": [
    {
     "s": "Glass can is recycled again and again.",
     "bad": 2,
     "fix": [
      "be"
     ],
     "why": "После can — *be*: can be recycled.",
     "wrong": [
      {
       "a": [
        "are",
        "being",
        "been"
       ],
       "why": "После can — только *be*, без изменений."
      }
     ],
     "pick": {
      "3": "*recycled* стоит правильно — это V3.",
      "1": "*can* стоит правильно. Ошибка в слове после него."
     },
     "retry": {
      "s": "These boots must are cleaned every week.",
      "bad": 3,
      "fix": [
       "be"
      ],
      "why": "После must — *be*: must be cleaned.",
      "wrong": [
       {
        "a": [
         "is",
         "being",
         "been"
        ],
        "why": "После must — только *be*, без изменений."
       }
      ],
      "pick": {
       "4": "*cleaned* стоит правильно — это V3.",
       "2": "*must* стоит правильно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "This shirt should be iron on a low heat.",
     "bad": 4,
     "fix": [
      "ironed"
     ],
     "why": "После be — *V3*: ironed.",
     "wrong": [
      {
       "a": [
        "ironing",
        "irons"
       ],
       "why": "После be в пассиве — *V3*: ironed."
      }
     ],
     "pick": {
      "3": "*be* стоит правильно: should be.",
      "2": "*should* стоит правильно."
     },
     "retry": {
      "s": "The homework has to be finish by Monday.",
      "bad": 5,
      "fix": [
       "finished"
      ],
      "why": "После be — *V3*: finished.",
      "wrong": [
       {
        "a": [
         "finishing",
         "finishes"
        ],
        "why": "После be в пассиве — *V3*: finished."
       }
      ],
      "pick": {
       "4": "*be* стоит правильно: has to be.",
       "2": "*has* стоит правильно."
      }
     }
    },
    {
     "s": "My new phone get broken yesterday.",
     "bad": 3,
     "fix": [
      "got",
      "was"
     ],
     "why": "Это было вчера — нужно прошедшее: *got broken* (можно и was broken, но о неприятной неожиданности чаще говорят got).",
     "wrong": [
      {
       "a": [
        "gets",
        "getting"
       ],
       "why": "Вчера — прошлое: *got*."
      }
     ],
     "pick": {
      "4": "*broken* стоит правильно — это V3.",
      "5": "*yesterday* стоит правильно."
     },
     "retry": {
      "s": "Our dog get lost in the forest last week.",
      "bad": 2,
      "fix": [
       "got",
       "was"
      ],
      "why": "Это было на прошлой неделе — нужно прошедшее: *got lost* (можно и was lost, но о неприятной неожиданности чаще говорят got).",
      "wrong": [
       {
        "a": [
         "gets",
         "getting"
        ],
        "why": "На прошлой неделе — прошлое: *got*."
       }
      ],
      "pick": {
       "3": "*lost* стоит правильно — это V3.",
       "8": "*week* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный глагол + *be* + *V3*. get-пассив в прошлом — *got* + V3.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Модальный глагол + be + V3; got + V3 — неожиданная неприятность.",
     "rows": [
      {
       "s": "Paper can be recycled.",
       "ok": true,
       "why": "can + be + V3 — всё верно.",
       "brief": "can be + V3."
      },
      {
       "s": "The form must signed in pen.",
       "ok": false,
       "why": "Не хватает *be*: The form must *be signed* in pen.",
       "brief": "Нужно must be signed."
      },
      {
       "s": "My bag got stolen on the bus.",
       "ok": true,
       "why": "get-пассив: *got stolen* — неожиданная неприятность. Всё верно.",
       "brief": "got + V3."
      },
      {
       "s": "Wool should be wash by hand.",
       "ok": false,
       "why": "После be — V3: Wool should be *washed* by hand.",
       "brief": "Нужно washed."
      },
      {
       "s": "The dog has to be walked every day.",
       "ok": true,
       "why": "has to + be + V3 — всё верно.",
       "brief": "has to be + V3."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Модальный глагол + be + V3; got + V3 — неожиданная неприятность.",
      "rows": [
       {
        "s": "Tickets can be bought online.",
        "ok": true,
        "why": "can + be + V3 — всё верно.",
        "brief": "can be + V3."
       },
       {
        "s": "The room must cleaned today.",
        "ok": false,
        "why": "Не хватает *be*: The room must *be cleaned* today.",
        "brief": "Нужно must be cleaned."
       },
       {
        "s": "He got hurt in the match.",
        "ok": true,
        "why": "get-пассив: *got hurt* — неожиданная неприятность. Всё верно.",
        "brief": "got + V3."
       },
       {
        "s": "Silk should be iron carefully.",
        "ok": false,
        "why": "После be — V3: Silk should be *ironed* carefully.",
        "brief": "Нужно ironed."
       },
       {
        "s": "The plants have to be watered every day.",
        "ok": true,
        "why": "have to + be + V3 — всё верно.",
        "brief": "have to be + V3."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Что — в начало, потом модальный глагол, *be* и *V3*.",
   "items": [
    {
     "ru": "Старую одежду стоит сдавать на переработку.",
     "words": [
      "old",
      "clothes",
      "should",
      "be",
      "recycled"
     ],
     "answer": "Old clothes should be recycled.",
     "why": "*should be recycled* — should + be + V3.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "После should — *be*, а не are."
     },
     "wrong": [
      {
       "a": "old clothes be should recycled",
       "why": "Сначала модальный глагол, потом be: *should be recycled*."
      }
     ],
     "other": "Начни с Old clothes should be …",
     "retry": {
      "ru": "Пластиковые бутылки можно переработать.",
      "words": [
       "plastic",
       "bottles",
       "can",
       "be",
       "recycled"
      ],
      "answer": "Plastic bottles can be recycled.",
      "why": "*can be recycled* — can + be + V3.",
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "После can — *be*, а не are."
      },
      "wrong": [
       {
        "a": "plastic bottles be can recycled",
        "why": "Сначала модальный глагол, потом be: *can be recycled*."
       }
      ],
      "other": "Начни с Plastic bottles can be …"
     }
    },
    {
     "ru": "Мой телефон сломался вчера.",
     "words": [
      "my",
      "phone",
      "got",
      "broken",
      "yesterday"
     ],
     "answer": "My phone got broken yesterday.",
     "why": "*got broken* — неожиданная неприятность в прошлом.",
     "extra": [
      "get"
     ],
     "extraWhy": {
      "get": "Это было вчера — нужно *got*, а не get."
     },
     "alt": [
      "Yesterday my phone got broken."
     ],
     "wrong": [
      {
       "a": "my phone broken got yesterday",
       "why": "Сначала *got*, потом V3: *got broken*."
      }
     ],
     "other": "Начни с My phone got broken …",
     "retry": {
      "ru": "Наш чемодан потерялся в аэропорту.",
      "words": [
       "our",
       "suitcase",
       "got",
       "lost",
       "at",
       "the",
       "airport"
      ],
      "answer": "Our suitcase got lost at the airport.",
      "why": "*got lost* — неожиданная неприятность в прошлом.",
      "extra": [
       "get"
      ],
      "extraWhy": {
       "get": "Это уже случилось — нужно *got*, а не get."
      },
      "wrong": [
       {
        "a": "our suitcase lost got at the airport",
        "why": "Сначала *got*, потом V3: *got lost*."
       }
      ],
      "other": "Начни с Our suitcase got lost …"
     }
    }
   ]
  }
 ]
};
