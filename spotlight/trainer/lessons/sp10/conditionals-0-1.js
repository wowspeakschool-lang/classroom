/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-0-1",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 0)",
 "title": "Conditionals 0 и 1: If you heat ice, it melts. If it rains, we'll stay.",
 "video": "10+/Conditionals type 0 and type 1.mp4",
 "memo": {
  "rule": "*Тип 0* — так бывает *всегда*: факты, законы природы, то, что всегда происходит с нашим телом. *Тип 1* — что *будет*, если выполнится условие (это реально может случиться).",
  "table": {
   "head": [
    "",
    "Если… (if)",
    "Тогда…"
   ],
   "rows": [
    [
     "*Тип 0*\nвсегда так",
     "{p:If} / {p:When} + {b:Present Simple}\nIf you heat ice,",
     "{b:Present Simple}\nit melt{o:s}.\nЕсли нагреть лёд, он тает."
    ],
    [
     "*Тип 1*\nчто будет",
     "{p:If} + {b:Present Simple}\nIf you eat all that cake,",
     "{g:will} + глагол\nyou{g:'ll} feel sick.\nЕсли съешь весь торт, тебе станет плохо."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "If it will rain tomorrow, we'll stay at home.",
    "good": "If it rains tomorrow, we'll stay at home.",
    "why": "После if — Present Simple, *не will*."
   },
   {
    "bad": "If she eat healthy food, she'll feel better.",
    "good": "If she eats healthy food, she'll feel better.",
    "why": "she — с -s: *eats*."
   },
   {
    "bad": "If we miss the bus, we walk to school tomorrow.",
    "good": "If we miss the bus, we'll walk to school tomorrow.",
    "why": "Что будет в этот раз → *will* walk."
   }
  ],
  "remember": "После {p:if} не ставим {r:will}: If it {b:rains}, we{g:'ll} stay. А will — во второй части, если речь о том, что *будет*.",
  "note": "В типе 0 вместо if можно сказать when — смысл тот же: When you heat ice, it melts. Части можно поменять местами: We'll stay at home if it rains.",
  "examples": [
   {
    "en": "If you don't sleep enough, you feel tired.",
    "ru": "Если не высыпаться, чувствуешь усталость."
   },
   {
    "en": "When you exercise, your heart beats faster.",
    "ru": "Когда занимаешься спортом, сердце бьётся быстрее."
   },
   {
    "en": "If you eat more vegetables, you'll feel better.",
    "ru": "Если будешь есть больше овощей, будешь лучше себя чувствовать."
   },
   {
    "en": "If it's sunny tomorrow, we'll have a picnic.",
    "ru": "Если завтра будет солнечно, устроим пикник."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "q": "If you leave ice in the sun, it ___.",
     "opts": [
      {
       "t": "melts",
       "ok": true,
       "why": "Закон природы, так всегда → Present Simple: it *melts*."
      },
      {
       "t": "melted",
       "why": "melted — о прошлом. А это правило, так всегда → *melts*."
      },
      {
       "t": "melting",
       "why": "Одно -ing без is — не форма глагола. Так всегда → *melts*."
      }
     ],
     "retry": {
      "q": "If you don't drink enough water, you ___ a headache.",
      "opts": [
       {
        "t": "get",
        "ok": true,
        "why": "Так бывает всегда → Present Simple: you *get*."
       },
       {
        "t": "got",
        "why": "got — о прошлом. А это то, что бывает всегда → *get*."
       },
       {
        "t": "getting",
        "why": "Одно -ing без are — не форма глагола. Так всегда → *get*."
       }
      ]
     }
    },
    {
     "q": "If it ___ tomorrow, we'll have a picnic in the park.",
     "opts": [
      {
       "t": "is sunny",
       "ok": true,
       "why": "После if — Present Simple: If it *is* sunny."
      },
      {
       "t": "will be sunny",
       "why": "После if will не ставим: If it *is* sunny."
      },
      {
       "t": "sunny",
       "why": "Без глагола нельзя: If it *is* sunny."
      }
     ],
     "retry": {
      "q": "If you ___ the salad, I'll make some pasta.",
      "opts": [
       {
        "t": "don't like",
        "ok": true,
        "why": "После if — Present Simple: If you *don't like*."
       },
       {
        "t": "won't like",
        "why": "После if will (won't) не ставим: If you *don't like*."
       },
       {
        "t": "doesn't like",
        "why": "doesn't — для he / she / it. С you → *don't like*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Так бывает всегда",
   "say": "Соедини начало и конец: что бывает всегда?",
   "hint": "Тип 0: If + Present Simple → Present Simple.",
   "items": [
    {
     "pairs": [
      {
       "l": "If you eat too many sweets,",
       "r": "your teeth go bad.",
       "why": "Много сладкого → портятся зубы."
      },
      {
       "l": "If plants don't get water,",
       "r": "they die.",
       "why": "Без воды растения погибают."
      },
      {
       "l": "If you mix red and white,",
       "r": "you get pink.",
       "why": "Красный + белый = розовый."
      },
      {
       "l": "When you exercise,",
       "r": "your heart beats faster.",
       "why": "Спорт → сердце бьётся быстрее."
      },
      {
       "l": "If you don't sleep enough,",
       "r": "you feel tired.",
       "why": "Мало спишь → чувствуешь усталость."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If you heat water to 100°C,",
        "r": "it boils.",
        "why": "При 100 °C вода кипит."
       },
       {
        "l": "If you put oil in water,",
        "r": "it floats.",
        "why": "Масло в воде всплывает."
       },
       {
        "l": "When you eat too fast,",
        "r": "you often get a stomach ache.",
        "why": "Ешь слишком быстро → болит живот."
       },
       {
        "l": "If you don't wear sun cream,",
        "r": "you get sunburnt.",
        "why": "Без крема → обгораешь."
       },
       {
        "l": "If you leave milk in the sun,",
        "r": "it goes off.",
        "why": "Молоко на солнце скисает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "say": "Поставь глагол из скобок. Сокращения тоже засчитаем.",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "q": "If she ___ (go) to bed late tonight, she'll be tired tomorrow.",
     "answers": [
      "goes"
     ],
     "why": "После if — Present Simple; she → с -es: If she *goes*.",
     "wrong": [
      {
       "a": [
        "will go"
       ],
       "why": "После if will не ставим: If she *goes*."
      },
      {
       "a": [
        "go"
       ],
       "why": "she — с окончанием: *goes*."
      }
     ],
     "other": "Нужно: goes.",
     "retry": {
      "q": "If Tom ___ (eat) all those sweets, he'll feel sick.",
      "answers": [
       "eats"
      ],
      "why": "После if — Present Simple; Tom (he) → с -s: If Tom *eats*.",
      "wrong": [
       {
        "a": [
         "will eat"
        ],
        "why": "После if will не ставим: If Tom *eats*."
       },
       {
        "a": [
         "eat"
        ],
        "why": "Tom — он (he) → с -s: *eats*."
       }
      ],
      "other": "Нужно: eats."
     }
    },
    {
     "q": "If we don't hurry, we ___ (miss) the bus.",
     "answers": [
      "will miss",
      "'ll miss"
     ],
     "why": "Что будет в этот раз → *will miss*.",
     "wrong": [
      {
       "a": [
        "miss"
       ],
       "why": "Речь о том, что будет в этот раз → *will miss*."
      },
      {
       "a": [
        "missed"
       ],
       "why": "missed — о прошлом. Что будет → *will miss*."
      }
     ],
     "other": "Нужно: will miss.",
     "retry": {
      "q": "If I finish my homework early, I ___ (cook) dinner for everyone.",
      "answers": [
       "will cook",
       "'ll cook"
      ],
      "why": "Что будет в этот раз → *will cook*.",
      "wrong": [
       {
        "a": [
         "cook"
        ],
        "why": "Речь о том, что будет в этот раз → *will cook*."
       },
       {
        "a": [
         "will cooks"
        ],
        "why": "После will — глагол без -s: will *cook*."
       }
      ],
      "other": "Нужно: will cook."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Тип 0 или тип 1?",
   "say": "Разложи предложения: правило или то, что будет в этот раз?",
   "hint": "Тип 0 — правило, так всегда (Present Simple в обеих частях). Тип 1 — что будет в этот раз (will).",
   "items": [
    {
     "cols": [
      "Так бывает всегда (0)",
      "Что будет в этот раз (1)"
     ],
     "cards": [
      {
       "t": "If you heat chocolate, it melts.",
       "c": 0,
       "why": "Шоколад всегда тает от тепла → тип 0."
      },
      {
       "t": "If you eat too much, you feel sick.",
       "c": 0,
       "why": "Так бывает всегда → тип 0."
      },
      {
       "t": "When ice melts, it turns into water.",
       "c": 0,
       "why": "Закон природы → тип 0."
      },
      {
       "t": "If it rains tomorrow, we'll stay at home.",
       "c": 1,
       "why": "Одна ситуация завтра, will → тип 1."
      },
      {
       "t": "If you help me, I'll make you a sandwich.",
       "c": 1,
       "why": "Что будет в этот раз, will → тип 1."
      },
      {
       "t": "If Tom eats that burger, he'll be ill.",
       "c": 1,
       "why": "Конкретный бургер, will → тип 1."
      }
     ],
     "why": "Тип 0: melts, feel, turns — так всегда. Тип 1: we'll stay, I'll make, he'll be — что будет.",
     "retry": {
      "cols": [
       "Так бывает всегда (0)",
       "Что будет в этот раз (1)"
      ],
      "cards": [
       {
        "t": "If you don't water plants, they die.",
        "c": 0,
        "why": "Так всегда → тип 0."
       },
       {
        "t": "If you mix blue and yellow, you get green.",
        "c": 0,
        "why": "Так всегда → тип 0."
       },
       {
        "t": "When you run, your heart beats faster.",
        "c": 0,
        "why": "Так всегда → тип 0."
       },
       {
        "t": "If you come to my party, I'll bake a cake.",
        "c": 1,
        "why": "Одна вечеринка, will → тип 1."
       },
       {
        "t": "If we leave now, we'll catch the train.",
        "c": 1,
        "why": "Что будет в этот раз, will → тип 1."
       },
       {
        "t": "If Kate doesn't eat breakfast, she'll be hungry at school.",
        "c": 1,
        "why": "Сегодня в школе, will → тип 1."
       }
      ],
      "why": "Тип 0: die, get, beats — так всегда. Тип 1: I'll bake, we'll catch, she'll be — что будет."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ещё кусочек пиццы?",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Люси и Том дома одни. Люси доедает уже третий кусок пиццы.",
     "lines": [
      {
       "who": 0,
       "t": "I'm still hungry. Can I have another piece of pizza?"
      },
      {
       "who": 1,
       "t": "If you ___ another piece, you'll feel sick!",
       "opts": [
        {
         "t": "eat",
         "ok": true,
         "why": "После if — Present Simple: If you *eat*."
        },
        {
         "t": "will eat",
         "why": "После if will не ставим: If you *eat*."
        },
        {
         "t": "eats",
         "why": "-s — только для he / she / it. С you → *eat*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then I'll have some chocolate cake."
      },
      {
       "who": 1,
       "t": "Too much sugar! If you eat too much sugar, your teeth ___ bad. Everyone knows that.",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "Так бывает всегда (тип 0) → Present Simple: your teeth *go* bad."
        },
        {
         "t": "went",
         "why": "went — о прошлом. А это правило → *go*."
        },
        {
         "t": "going",
         "why": "Одно -ing без are — не форма глагола. Так всегда → *go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, OK. But if Mum ___ the empty pizza box, she'll be angry.",
       "opts": [
        {
         "t": "sees",
         "ok": true,
         "why": "После if — Present Simple; Mum (she) → *sees*."
        },
        {
         "t": "will see",
         "why": "После if will не ставим: if Mum *sees*."
        },
        {
         "t": "see",
         "why": "Mum — она (she) → с -s: *sees*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then put it in the bin! If you do that, I ___ her.",
       "opts": [
        {
         "t": "won't tell",
         "ok": true,
         "why": "Что будет в этот раз → *won't tell* (will not tell)."
        },
        {
         "t": "won't tells",
         "why": "После won't — глагол без -s: won't *tell*."
        },
        {
         "t": "not will tell",
         "why": "Так не говорят. Нужно: *won't tell*."
        }
       ]
      }
     ],
     "why": "If you eat; teeth go bad (всегда); if Mum sees; I won't tell (будет).",
     "retry": {
      "names": [
       "Ben",
       "Kate"
      ],
      "scene": "Бен готовится к забегу. Кейт даёт советы.",
      "lines": [
       {
        "who": 0,
        "t": "If I ___ every day, I'll win the race next month.",
        "opts": [
         {
          "t": "train",
          "ok": true,
          "why": "После if — Present Simple: If I *train*."
         },
         {
          "t": "will train",
          "why": "После if will не ставим: If I *train*."
         },
         {
          "t": "trains",
          "why": "-s — только для he / she / it. С I → *train*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe! But remember: if you don't sleep enough, your body ___ tired.",
        "opts": [
         {
          "t": "gets",
          "ok": true,
          "why": "Так бывает всегда (тип 0) → Present Simple: your body *gets* tired."
         },
         {
          "t": "got",
          "why": "got — о прошлом. А это правило → *gets*."
         },
         {
          "t": "getting",
          "why": "Одно -ing без is — не форма глагола. Так всегда → *gets*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. And if it ___ tomorrow, I'll train in the gym.",
        "opts": [
         {
          "t": "rains",
          "ok": true,
          "why": "После if — Present Simple; it → *rains*."
         },
         {
          "t": "will rain",
          "why": "После if will не ставим: if it *rains*."
         },
         {
          "t": "rain",
          "why": "it — с -s: *rains*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. And if you win, I ___ you a big cake!",
        "opts": [
         {
          "t": "will bake",
          "ok": true,
          "why": "Что будет в этот раз → *will bake* (I'll bake)."
         },
         {
          "t": "will bakes",
          "why": "После will — глагол без -s: will *bake*."
         },
         {
          "t": "will baking",
          "why": "После will — глагол без -ing: will *bake*."
         }
        ]
       }
      ],
      "why": "If I train; body gets tired (всегда); if it rains; I'll bake (будет)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Перепиши, как сказано. Сокращения тоже засчитаем.",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "src": "Maybe it will rain tomorrow. Then we'll stay at home.",
     "task": "Одним предложением: If it … tomorrow, we'll stay at home.",
     "answers": [
      "If it rains tomorrow, we'll stay at home.",
      "If it rains tomorrow, we will stay at home."
     ],
     "why": "После if — Present Simple: *If it rains* tomorrow, we'll stay at home.",
     "wrong": [
      {
       "a": [
        "If it will rain tomorrow, we'll stay at home.",
        "If it will rain tomorrow, we will stay at home."
       ],
       "why": "После if will не ставим: If it *rains*."
      },
      {
       "a": [
        "If it rain tomorrow, we'll stay at home.",
        "If it rain tomorrow, we will stay at home."
       ],
       "why": "it — с -s: If it *rains*."
      }
     ],
     "other": "Нужно: If it rains tomorrow, we'll stay at home.",
     "retry": {
      "src": "Maybe you'll eat all your vegetables. Then you'll get dessert.",
      "task": "Одним предложением: If you …, you'll get dessert.",
      "answers": [
       "If you eat all your vegetables, you'll get dessert.",
       "If you eat all your vegetables, you will get dessert."
      ],
      "why": "После if — Present Simple: *If you eat* all your vegetables, you'll get dessert.",
      "wrong": [
       {
        "a": [
         "If you will eat all your vegetables, you'll get dessert.",
         "If you will eat all your vegetables, you will get dessert."
        ],
        "why": "После if will не ставим: If you *eat*."
       },
       {
        "a": [
         "If you eats all your vegetables, you'll get dessert.",
         "If you eats all your vegetables, you will get dessert."
        ],
        "why": "-s — только для he / she / it. С you → *eat*."
       }
      ],
      "other": "Нужно: If you eat all your vegetables, you'll get dessert."
     }
    },
    {
     "src": "Heat ice → it melts. (Так всегда.)",
     "task": "Напиши правило: If you heat ice, …",
     "answers": [
      "If you heat ice, it melts."
     ],
     "why": "Так всегда (тип 0) → Present Simple: *it melts*.",
     "wrong": [
      {
       "a": [
        "If you heat ice, it melt."
       ],
       "why": "it — с -s: *melts*."
      },
      {
       "a": [
        "If you heat ice, it melted."
       ],
       "why": "melted — о прошлом. А это правило → *melts*."
      }
     ],
     "other": "Нужно: If you heat ice, it melts.",
     "retry": {
      "src": "Don't water plants → they die. (Так всегда.)",
      "task": "Напиши правило: If you don't water plants, …",
      "answers": [
       "If you don't water plants, they die.",
       "If you do not water plants, they die."
      ],
      "why": "Так всегда (тип 0) → Present Simple: *they die*.",
      "wrong": [
       {
        "a": [
         "If you don't water plants, they dies."
        ],
        "why": "they — без -s: *die*."
       },
       {
        "a": [
         "If you don't water plants, they died."
        ],
        "why": "died — о прошлом. А это правило → *die*."
       }
      ],
      "other": "Нужно: If you don't water plants, they die."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "If you heat butter, it melts.",
       "ok": true,
       "why": "Так всегда → Present Simple в обеих частях. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "If it will be sunny, we'll go to the beach.",
       "ok": false,
       "why": "После if will не ставим: If it *is* sunny.",
       "brief": "Нужно If it is."
      },
      {
       "s": "If Sam eats all those sweets, he'll feel sick.",
       "ok": true,
       "why": "If + eats, потом he'll feel. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "If you don't eat breakfast, you feels hungry.",
       "ok": false,
       "why": "you — без -s: you *feel*.",
       "brief": "Нужно feel."
      },
      {
       "s": "If we miss the bus, we walk to school tomorrow.",
       "ok": false,
       "why": "Что будет завтра, в этот раз → *we'll walk*.",
       "brief": "Нужно we'll walk."
      }
     ],
     "why": "Тип 0: Present Simple — Present Simple. Тип 1: If + Present Simple — will + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "When you mix red and white, you get pink.",
        "ok": true,
        "why": "Так всегда → Present Simple. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "If she will call me, I'll tell her the news.",
        "ok": false,
        "why": "После if will не ставим: If she *calls*.",
        "brief": "Нужно If she calls."
       },
       {
        "s": "If you exercise every day, you'll get fit.",
        "ok": true,
        "why": "If + exercise, потом you'll get. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "If my brother see the cake, he'll eat it.",
        "ok": false,
        "why": "brother — он (he) → *sees*.",
        "brief": "Нужно sees."
       },
       {
        "s": "If you heat water to 100°C, it boiling.",
        "ok": false,
        "why": "Так всегда → Present Simple: it *boils*.",
        "brief": "Нужно boils."
       }
      ],
      "why": "Тип 0: Present Simple — Present Simple. Тип 1: If + Present Simple — will + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "После if — Present Simple. will — только во второй части (тип 1).",
   "items": [
    {
     "ru": "Если завтра будет дождь, мы останемся дома.",
     "words": [
      "If",
      "it",
      "rains",
      "tomorrow,",
      "we'll",
      "stay",
      "at",
      "home."
     ],
     "extra": [
      "will"
     ],
     "answer": "If it rains tomorrow, we'll stay at home.",
     "why": "После if — Present Simple (*rains*), во второй части — *we'll stay*.",
     "extraWhy": {
      "will": "После if will не ставим, а we'll уже есть."
     },
     "other": "Начни с If it rains …",
     "retry": {
      "ru": "Если зимой не носить шапку, мёрзнут уши.",
      "words": [
       "If",
       "you",
       "don't",
       "wear",
       "a",
       "hat",
       "in",
       "winter,",
       "your",
       "ears",
       "get",
       "cold."
      ],
      "extra": [
       "will"
      ],
      "answer": "If you don't wear a hat in winter, your ears get cold.",
      "why": "Так бывает всегда (тип 0) → Present Simple в обеих частях: *your ears get* cold.",
      "extraWhy": {
       "will": "Это правило, так всегда → Present Simple, без will."
      },
      "other": "Начни с If you don't wear …",
      "alt": [
       "Your ears get cold if you don't wear a hat in winter."
      ]
     },
     "alt": [
      "We'll stay at home if it rains tomorrow."
     ]
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Тип 0 (так всегда): If + Present Simple → Present Simple. Тип 1 (что будет): If + Present Simple → will + глагол. После if will не ставим.",
   "items": [
    {
     "s": "If it snow tomorrow, we'll go skiing.",
     "bad": 2,
     "fix": [
      "snows"
     ],
     "why": "После if — Present Simple; it → с -s: If it *snows*.",
     "wrong": [
      {
       "a": [
        "snowed"
       ],
       "why": "snowed — о прошлом. После if — Present Simple: *snows*."
      }
     ],
     "pick": {
      "4": "*we'll go* — верно: что будет. Ошибка в if-части."
     },
     "retry": {
      "s": "If you eat too much sugar, your teeth goes bad.",
      "bad": 8,
      "fix": [
       "go"
      ],
      "why": "teeth — много (они) → без -s: your teeth *go* bad.",
      "wrong": [
       {
        "a": [
         "will go"
        ],
        "why": "Так бывает всегда (тип 0) → Present Simple: *go*."
       },
       {
        "a": [
         "went"
        ],
        "why": "went — о прошлом. Это правило → *go*."
       }
      ],
      "pick": {
       "2": "*eat* — верно: you eat. Ошибка во второй части."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Тип 0 — так всегда (Present Simple). Тип 1 — что будет (will).",
   "items": [
    {
     "q": "Три предложения — *тип 0* (так бывает всегда). Какое — нет?",
     "cards": [
      {
       "t": "If it's sunny tomorrow, we'll have a picnic.",
       "ok": true,
       "why": "Лишнее: это один случай завтра, с will → тип 1."
      },
      {
       "t": "If you heat ice, it melts.",
       "why": "Подходит: закон природы, Present Simple."
      },
      {
       "t": "If plants don't get water, they die.",
       "why": "Подходит: так всегда, Present Simple."
      },
      {
       "t": "If you mix blue and yellow, you get green.",
       "why": "Подходит: так всегда, Present Simple."
      }
     ],
     "why": "Тип 0 — правило, Present Simple в обеих частях. С will и tomorrow — тип 1.",
     "retry": {
      "q": "Три предложения — *тип 1* (что будет в этот раз). Какое — нет?",
      "cards": [
       {
        "t": "If you heat chocolate, it melts.",
        "ok": true,
        "why": "Лишнее: это правило, так всегда → тип 0."
       },
       {
        "t": "If you help me, I'll help you.",
        "why": "Подходит: что будет, will → тип 1."
       },
       {
        "t": "If we hurry, we'll catch the bus.",
        "why": "Подходит: что будет, will → тип 1."
       },
       {
        "t": "If Anna calls, I'll tell you.",
        "why": "Подходит: что будет, will → тип 1."
       }
      ],
      "why": "Тип 1 — что будет в этот раз (will). Правило без will — тип 0."
     }
    }
   ]
  }
 ]
};
