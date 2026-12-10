/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-to-infinitive-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "Infinitive / -ing form",
 "title": "to-infinitive: I'd like to come, the first to arrive, to be honest",
 "memo": {
  "rule": "{b:to} + глагол ставим после *would like / prefer / love*, после *the first / next / last* и в готовых фразах вроде {b:to be honest}. Если два глагола соединены *and* или *or*, второй раз *to* обычно не повторяем.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{p:would like}\n{p:would prefer}\n{p:would love}\nхочу сейчас",
     "I'd like {b:to join} the club.\nЯ бы хотел вступить в клуб."
    ],
    [
     "the {p:first}\nthe {p:next}\nthe {p:last}\nкто первый, следующий, последний",
     "She was the first {b:to arrive}.\nОна пришла первой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Готовые фразы",
    "head": [
     "Фраза",
     "По-русски"
    ],
    "rows": [
     [
      "{b:to be honest}",
      "честно говоря"
     ],
     [
      "{b:to tell you the truth}",
      "по правде говоря"
     ],
     [
      "{b:to sum up}",
      "подводя итог"
     ],
     [
      "{b:to begin with}",
      "для начала, во-первых"
     ]
    ]
   },
   {
    "title": "Два глагола через and / or",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:and}",
      "I'd like {b:to stay} and {o:help}.\nЯ бы хотел остаться и помочь.",
      "второй глагол — без to"
     ],
     [
      "{g:or}",
      "Would you like {b:to walk} or {o:take} the bus?\nХочешь пройтись или поехать на автобусе?",
      "после or — тоже без to"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'd like going to the concert.",
    "good": "I'd like to go to the concert.",
    "why": "*would like* — «хочу сейчас»: to + глагол."
   },
   {
    "bad": "He was the last leaving the room.",
    "good": "He was the last to leave the room.",
    "why": "После *the first / next / last* — to + глагол."
   },
   {
    "bad": "To be honestly, I don't like it.",
    "good": "To be honest, I don't like it.",
    "why": "Готовая фраза: *to be honest*, без -ly."
   }
  ],
  "remember": "{p:I like} swimming — люблю вообще. {p:I'd like} {b:to swim} — хочу сейчас, в этот раз.",
  "note": "I'd like = I would like, I'd prefer = I would prefer, I'd love = I would love.",
  "examples": [
   {
    "en": "I'd love to come to your party.",
    "ru": "С удовольствием приду на твою вечеринку."
   },
   {
    "en": "Who was the first to notice the smoke?",
    "ru": "Кто первым заметил дым?"
   },
   {
    "en": "To tell you the truth, I was scared of the storm.",
    "ru": "По правде говоря, я испугался бури."
   },
   {
    "en": "We went to the beach to swim and relax.",
    "ru": "Мы поехали на пляж поплавать и отдохнуть."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Готовые фразы",
   "say": "Соедини фразу и перевод.",
   "hint": "Вспомни табличку «Готовые фразы»: honest — честный, truth — правда, sum up — подвести итог, begin — начинать.",
   "items": [
    {
     "pairs": [
      {
       "l": "to be honest",
       "r": "честно говоря",
       "why": "*honest* — честный: *to be honest* — «честно говоря»."
      },
      {
       "l": "to tell you the truth",
       "r": "по правде говоря",
       "why": "*truth* — правда: *to tell you the truth* — «по правде говоря»."
      },
      {
       "l": "to sum up",
       "r": "подводя итог",
       "why": "*sum up* — подвести итог: *to sum up* — «подводя итог»."
      },
      {
       "l": "to begin with",
       "r": "для начала",
       "why": "*begin* — начинать: *to begin with* — «для начала»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "To begin with, let's read the text.",
        "r": "Для начала давайте прочитаем текст.",
        "why": "*To begin with* — «для начала»."
       },
       {
        "l": "To be honest, I'm not hungry.",
        "r": "Честно говоря, я не голоден.",
        "why": "*To be honest* — «честно говоря»."
       },
       {
        "l": "To sum up, the trip was great.",
        "r": "Подводя итог, скажу: поездка была отличной.",
        "why": "*To sum up* — «подводя итог»."
       },
       {
        "l": "To tell you the truth, I forgot.",
        "r": "По правде говоря, я забыл.",
        "why": "*To tell you the truth* — «по правде говоря»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "q": "Thanks for the invitation! I'd love ___.",
     "opts": [
      {
       "t": "to come",
       "ok": true,
       "why": "*I'd love* — «очень хочу сейчас»: to + глагол, *to come*."
      },
      {
       "t": "coming",
       "why": "*love coming* — «люблю приходить вообще». А здесь хочу сейчас: *I'd love to come*."
      },
      {
       "t": "come",
       "why": "Без to нельзя: I'd love *to come*."
      }
     ],
     "retry": {
      "q": "Would you like ___ some tea?",
      "opts": [
       {
        "t": "to have",
        "ok": true,
        "why": "*Would you like* — «хочешь сейчас?»: to + глагол, *to have*."
       },
       {
        "t": "having",
        "why": "После *would like* не ставим -ing: *to have*."
       },
       {
        "t": "have",
        "why": "Без to нельзя: Would you like *to have*…?"
       }
      ]
     }
    },
    {
     "q": "Lucy was the first ___ the answer.",
     "opts": [
      {
       "t": "to find",
       "ok": true,
       "why": "После *the first* — to + глагол: the first *to find*."
      },
      {
       "t": "finding",
       "why": "После *the first* не ставим -ing: *to find*."
      },
      {
       "t": "found",
       "why": "После *the first* — to + начальная форма: *to find*."
      }
     ],
     "retry": {
      "q": "Who was the last ___ the classroom?",
      "opts": [
       {
        "t": "to leave",
        "ok": true,
        "why": "После *the last* — to + глагол: the last *to leave*."
       },
       {
        "t": "leaving",
        "why": "После *the last* не ставим -ing: *to leave*."
       },
       {
        "t": "left",
        "why": "После *the last* — to + начальная форма: *to leave*."
       }
      ]
     }
    },
    {
     "q": "___, I didn't enjoy the film.",
     "opts": [
      {
       "t": "To be honest",
       "ok": true,
       "why": "Готовая фраза «честно говоря» — *To be honest*."
      },
      {
       "t": "Be honest",
       "why": "*Be honest!* — это просьба «Будь честен!». «Честно говоря» — *To be honest*."
      },
      {
       "t": "Being honest",
       "why": "Готовая фраза — с to: *To be honest*."
      }
     ],
     "retry": {
      "q": "___, it was a great trip.",
      "opts": [
       {
        "t": "To sum up",
        "ok": true,
        "why": "Готовая фраза «подводя итог» — *To sum up*."
       },
       {
        "t": "Sum up",
        "why": "*Sum up!* — это просьба «Подведи итог!». «Подводя итог» — *To sum up*."
       },
       {
        "t": "For sum up",
        "why": "С for так не говорят. Готовая фраза — *To sum up*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с to",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "После *would like / prefer / love* и после *the first / next / last* — *to* + глагол в начальной форме.",
   "items": [
    {
     "q": "I'd prefer ___ (stay) at home tonight — it's too windy.",
     "answers": [
      "to stay"
     ],
     "why": "После *would prefer* — to + глагол: I'd prefer *to stay*.",
     "wrong": [
      {
       "a": [
        "staying"
       ],
       "why": "После *I'd prefer* (хочу сейчас) — *to stay*, а не -ing."
      },
      {
       "a": [
        "stay",
        "stays"
       ],
       "why": "Без to нельзя: I'd prefer *to stay*."
      }
     ],
     "other": "Нужно to + глагол в начальной форме.",
     "retry": {
      "q": "We'd love ___ (help) at the charity fair.",
      "answers": [
       "to help"
      ],
      "why": "После *would love* — to + глагол: We'd love *to help*.",
      "wrong": [
       {
        "a": [
         "helping"
        ],
        "why": "После *We'd love* (хотим сейчас) — *to help*, а не -ing."
       },
       {
        "a": [
         "help",
         "helps"
        ],
        "why": "Без to нельзя: We'd love *to help*."
       }
      ],
      "other": "Нужно to + глагол в начальной форме."
     }
    },
    {
     "q": "Mike was the next ___ (speak).",
     "answers": [
      "to speak"
     ],
     "why": "После *the next* — to + глагол: the next *to speak*.",
     "wrong": [
      {
       "a": [
        "speaking"
       ],
       "why": "После *the next* не ставим -ing: *to speak*."
      },
      {
       "a": [
        "speak",
        "spoke"
       ],
       "why": "Нужно *to* + начальная форма: *to speak*."
      }
     ],
     "other": "Нужно to + глагол в начальной форме.",
     "retry": {
      "q": "Anna was the last ___ (finish) the test.",
      "answers": [
       "to finish"
      ],
      "why": "После *the last* — to + глагол: the last *to finish*.",
      "wrong": [
       {
        "a": [
         "finishing"
        ],
        "why": "После *the last* не ставим -ing: *to finish*."
       },
       {
        "a": [
         "finish",
         "finished"
        ],
        "why": "Нужно *to* + начальная форма: *to finish*."
       }
      ],
      "other": "Нужно to + глагол в начальной форме."
     }
    },
    {
     "q": "Would you like ___ (watch) a film tonight?",
     "answers": [
      "to watch"
     ],
     "why": "*Would you like* — «хочешь сейчас?»: *to watch*.",
     "wrong": [
      {
       "a": [
        "watching"
       ],
       "why": "После *would like* не ставим -ing: *to watch*."
      },
      {
       "a": [
        "watch"
       ],
       "why": "Без to нельзя: Would you like *to watch*…?"
      }
     ],
     "other": "Нужно to + глагол в начальной форме.",
     "retry": {
      "q": "I'd like ___ (ask) you a question.",
      "answers": [
       "to ask"
      ],
      "why": "*I'd like* — «хочу сейчас»: *to ask*.",
      "wrong": [
       {
        "a": [
         "asking"
        ],
        "why": "После *I'd like* не ставим -ing: *to ask*."
       },
       {
        "a": [
         "ask"
        ],
        "why": "Без to нельзя: I'd like *to ask*."
       }
      ],
      "other": "Нужно to + глагол в начальной форме."
     }
    },
    {
     "q": "Our class was the first ___ (collect) money for the animal shelter.",
     "answers": [
      "to collect"
     ],
     "why": "После *the first* — to + глагол: the first *to collect*.",
     "wrong": [
      {
       "a": [
        "collecting"
       ],
       "why": "После *the first* не ставим -ing: *to collect*."
      },
      {
       "a": [
        "collect",
        "collected"
       ],
       "why": "Нужно *to* + начальная форма: *to collect*."
      }
     ],
     "other": "Нужно to + глагол в начальной форме.",
     "retry": {
      "q": "He was the first ___ (climb) that mountain.",
      "answers": [
       "to climb"
      ],
      "why": "После *the first* — to + глагол: the first *to climb*.",
      "wrong": [
       {
        "a": [
         "climbing"
        ],
        "why": "После *the first* не ставим -ing: *to climb*."
       },
       {
        "a": [
         "climb",
         "climbed"
        ],
        "why": "Нужно *to* + начальная форма: *to climb*."
       }
      ],
      "other": "Нужно to + глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на субботу",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "names": [
      "Ben",
      "Olivia"
     ],
     "scene": "Бен и Оливия решают, чем заняться в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "What would you like to do on Saturday?"
      },
      {
       "who": 1,
       "t": "I'd like ___ to the new climbing centre.",
       "opts": [
        {
         "t": "to go",
         "ok": true,
         "why": "*I'd like* — «хочу сейчас»: *to go*."
        },
        {
         "t": "going",
         "why": "После *I'd like* не ставим -ing: *to go*."
        },
        {
         "t": "go",
         "why": "Без to нельзя: I'd like *to go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea! I'd like to go there early and ___ lunch in the park after that.",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Два глагола через *and*: to go … and *have*. Второй to не повторяем."
        },
        {
         "t": "having",
         "why": "После *and* идёт такой же глагол, как первый (to go), только без to: *have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Or would you prefer to stay at home and ___ films?",
       "opts": [
        {
         "t": "watch",
         "ok": true,
         "why": "Два глагола через *and*: to stay … and *watch*."
        },
        {
         "t": "watching",
         "why": "После *and* — такой же глагол, как первый (to stay), без to: *watch*."
        },
        {
         "t": "watches",
         "why": "Без -es: to stay … and *watch*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No way! To ___ you the truth, I'm bored with films.",
       "opts": [
        {
         "t": "tell",
         "ok": true,
         "why": "Готовая фраза — *to tell you the truth*."
        },
        {
         "t": "say",
         "why": "С say так не говорят. Готовая фраза — *to tell you the truth*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Let's be the first ___ there — it gets really busy.",
       "opts": [
        {
         "t": "to get",
         "ok": true,
         "why": "После *the first* — to + глагол: *to get*."
        },
        {
         "t": "getting",
         "why": "После *the first* не ставим -ing: *to get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Deal!"
      }
     ],
     "why": "После *would like / prefer* и *the first* — to + глагол; второй глагол после and — без to; готовая фраза *to tell you the truth*.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия и Лео вместе делают школьный проект о загрязнении реки.",
      "lines": [
       {
        "who": 0,
        "t": "Leo, would you like ___ with me on the project?",
        "opts": [
         {
          "t": "to work",
          "ok": true,
          "why": "*Would you like* — «хочешь сейчас?»: *to work*."
         },
         {
          "t": "working",
          "why": "После *would like* не ставим -ing: *to work*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure! I'd love to find some photos and ___ a poster.",
        "opts": [
         {
          "t": "make",
          "ok": true,
          "why": "Два глагола через *and*: to find … and *make*. Второй to не повторяем."
         },
         {
          "t": "making",
          "why": "После *and* — такой же глагол, как первый (to find), без to: *make*."
         },
         {
          "t": "makes",
          "why": "Без -s: to find … and *make*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. ___, we need a topic.",
        "opts": [
         {
          "t": "To begin with",
          "ok": true,
          "why": "Готовая фраза «для начала» — *To begin with*."
         },
         {
          "t": "Begin with",
          "why": "*Begin with…!* — это просьба «Начни с…!». «Для начала» — *To begin with*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What about pollution? I'd like to go to the river and ___ photos of the rubbish there.",
        "opts": [
         {
          "t": "take",
          "ok": true,
          "why": "Два глагола через *and*: to go … and *take*."
         },
         {
          "t": "taking",
          "why": "После *and* — такой же глагол, как первый (to go), без to: *take*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Perfect! Let's be the first group ___ our project to the class.",
        "opts": [
         {
          "t": "to show",
          "ok": true,
          "why": "После *the first* — to + глагол: the first group *to show*."
         },
         {
          "t": "showing",
          "why": "После *the first* не ставим -ing: *to show*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine by me!"
       }
      ],
      "why": "После *would like / love* и *the first* — to + глагол; второй глагол после and — без to; готовая фраза *to begin with*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "q": "Где ошибка?",
     "cards": [
      {
       "t": "I'd like to join you.",
       "why": "Верно: *I'd like to* + глагол."
      },
      {
       "t": "He was the last to leave.",
       "why": "Верно: *the last to* + глагол."
      },
      {
       "t": "To sum up, it was fun.",
       "why": "Верно: готовая фраза *to sum up*."
      },
      {
       "t": "Would you prefer to walk?",
       "why": "Верно: *would prefer to* + глагол."
      },
      {
       "t": "She was the first finishing the test.",
       "ok": true,
       "why": "Ошибка: после *the first* — to + глагол: the first *to finish*."
      }
     ],
     "why": "Лишнее — *She was the first finishing the test*: нужно *the first to finish*. Остальные составлены верно.",
     "retry": {
      "q": "Где ошибка?",
      "cards": [
       {
        "t": "I'd prefer to stay here.",
        "why": "Верно: *I'd prefer to* + глагол."
       },
       {
        "t": "Who was the next to speak?",
        "why": "Верно: *the next to* + глагол."
       },
       {
        "t": "To tell you the truth, I forgot.",
        "why": "Верно: готовая фраза *to tell you the truth*."
       },
       {
        "t": "Would you like to come?",
        "why": "Верно: *would like to* + глагол."
       },
       {
        "t": "I'd like going to bed now.",
        "ok": true,
        "why": "Ошибка: *I'd like* — «хочу сейчас»: I'd like *to go* to bed now."
       }
      ],
      "why": "Лишнее — *I'd like going to bed now*: нужно *I'd like to go*. Остальные составлены верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "src": "I want to go to the cinema tonight.",
     "task": "Скажи вежливее. Начни так: I'd like …",
     "answers": [
      "I'd like to go to the cinema tonight.",
      "I would like to go to the cinema tonight."
     ],
     "why": "*I'd like* — вежливое «я бы хотел»: I'd like *to go* to the cinema tonight.",
     "wrong": [
      {
       "a": [
        "I'd like going to the cinema tonight.",
        "I would like going to the cinema tonight."
       ],
       "why": "После *I'd like* — to + глагол: *to go*."
      },
      {
       "a": [
        "I'd like go to the cinema tonight."
       ],
       "why": "Без to нельзя: I'd like *to go*."
      }
     ],
     "other": "I'd like to + глагол …",
     "retry": {
      "src": "I want to try the pizza.",
      "task": "Скажи вежливее. Начни так: I'd like …",
      "answers": [
       "I'd like to try the pizza.",
       "I would like to try the pizza."
      ],
      "why": "*I'd like* — вежливое «я бы хотел»: I'd like *to try* the pizza.",
      "wrong": [
       {
        "a": [
         "I'd like trying the pizza.",
         "I would like trying the pizza."
        ],
        "why": "После *I'd like* — to + глагол: *to try*."
       },
       {
        "a": [
         "I'd like try the pizza."
        ],
        "why": "Без to нельзя: I'd like *to try*."
       }
      ],
      "other": "I'd like to + глагол …"
     }
    },
    {
     "src": "Kate arrived before everyone else.",
     "task": "Начни так: Kate was the first …",
     "answers": [
      "Kate was the first to arrive.",
      "Kate was the first one to arrive."
     ],
     "why": "Пришла раньше всех = первой: Kate was the first *to arrive*.",
     "wrong": [
      {
       "a": [
        "Kate was the first arriving.",
        "Kate was the first arrived."
       ],
       "why": "После *the first* — to + начальная форма: *to arrive*."
      },
      {
       "a": [
        "Kate was the first to arrived."
       ],
       "why": "После to — начальная форма: *to arrive*."
      }
     ],
     "other": "Kate was the first to + глагол.",
     "retry": {
      "src": "Everyone left before Tom.",
      "task": "Начни так: Tom was the last …",
      "answers": [
       "Tom was the last to leave.",
       "Tom was the last one to leave."
      ],
      "why": "Все ушли раньше Тома — он ушёл последним: Tom was the last *to leave*.",
      "wrong": [
       {
        "a": [
         "Tom was the last leaving.",
         "Tom was the last left."
        ],
        "why": "После *the last* — to + начальная форма: *to leave*."
       },
       {
        "a": [
         "Tom was the last to left."
        ],
        "why": "После to — начальная форма: *to leave*."
       }
      ],
      "other": "Tom was the last to + глагол."
     }
    },
    {
     "src": "I'd like to sit down. I'd like to have a rest.",
     "task": "Соедини в одно предложение с and.",
     "answers": [
      "I'd like to sit down and have a rest.",
      "I'd like to sit down and to have a rest.",
      "I would like to sit down and have a rest."
     ],
     "why": "Два глагола через *and*: I'd like *to sit* down and *have* a rest — второй to обычно не повторяем.",
     "wrong": [
      {
       "a": [
        "I'd like to sit down and having a rest."
       ],
       "why": "После *and* — такой же глагол, как первый (to sit), без -ing: *have*."
      },
      {
       "a": [
        "I'd like to sit down and I'd like to have a rest."
       ],
       "why": "Так длинно. Соедини проще: to sit down *and have* a rest."
      }
     ],
     "other": "I'd like to sit down and + глагол без to …",
     "retry": {
      "src": "Would you like to stay here? Or would you like to come with us?",
      "task": "Соедини в один вопрос с or. Начни так: Would you like …",
      "answers": [
       "Would you like to stay here or come with us?",
       "Would you like to stay here or to come with us?"
      ],
      "why": "Два глагола через *or*: Would you like *to stay* here or *come* with us? — второй to обычно не повторяем.",
      "wrong": [
       {
        "a": [
         "Would you like to stay here or coming with us?"
        ],
        "why": "После *or* — такой же глагол, как первый (to stay), без -ing: *come*."
       },
       {
        "a": [
         "Would you like to stay here or would you like to come with us?"
        ],
        "why": "Так длинно. Соедини проще: to stay here *or come* with us."
       }
      ],
      "other": "Would you like to stay here or + глагол без to …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где to не повторили?",
   "hint": "Ищи *and* и *or* между двумя действиями. Глагол сразу после них — тот, перед которым to не повторили.",
   "items": [
    {
     "task": "Нажми на глаголы, перед которыми *to* не повторили, потому что они идут после and или or.",
     "text": "I'd like to go to the river and take some photos. Would you prefer to walk there or ride your bike? I'd love to stay till evening and watch the sunset.",
     "ok": [
      8,
      18,
      28
     ],
     "notes": {
      "3": "*to go* — первый глагол, перед ним to есть.",
      "15": "*to walk* — первый глагол, перед ним to есть.",
      "24": "*to stay* — первый глагол, перед ним to есть."
     },
     "why": "to go … and *take*, to walk … or *ride*, to stay … and *watch*: второй глагол после and / or — без to.",
     "retry": {
      "task": "Нажми на глаголы, перед которыми *to* не повторили, потому что они идут после and или or.",
      "text": "We'd like to visit the museum and see the dinosaurs. Would you like to come with us or stay at home? To be honest, I'd prefer to go early and avoid the crowds.",
      "ok": [
       7,
       18,
       30
      ],
      "notes": {
       "3": "*to visit* — первый глагол, перед ним to есть.",
       "14": "*to come* — первый глагол, перед ним to есть.",
       "27": "*to go* — первый глагол, перед ним to есть.",
       "22": "*To be honest* — готовая фраза, to здесь есть."
      },
      "why": "to visit … and *see*, to come … or *stay*, to go … and *avoid*: второй глагол после and / or — без to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "s": "I'd like joining the drama club.",
     "bad": 2,
     "fix": [
      "to join"
     ],
     "why": "*I'd like* — «хочу сейчас»: I'd like *to join* the drama club.",
     "wrong": [
      {
       "a": [
        "join"
       ],
       "why": "Без to нельзя: I'd like *to join*."
      }
     ],
     "pick": {
      "1": "*like* на месте: I'd like. Ошибка в следующем слове.",
      "0": "*I'd* на месте: I'd like. Ошибка дальше."
     },
     "retry": {
      "s": "Would you prefer staying inside?",
      "bad": 3,
      "fix": [
       "to stay"
      ],
      "why": "*Would you prefer* — «хочешь сейчас?»: Would you prefer *to stay* inside?",
      "wrong": [
       {
        "a": [
         "stay"
        ],
        "why": "Без to нельзя: prefer *to stay*."
       }
      ],
      "pick": {
       "2": "*prefer* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Sam was the first answering the question.",
     "bad": 4,
     "fix": [
      "to answer"
     ],
     "why": "После *the first* — to + глагол: Sam was the first *to answer* the question.",
     "wrong": [
      {
       "a": [
        "answer",
        "answered"
       ],
       "why": "Нужно *to* + начальная форма: *to answer*."
      }
     ],
     "pick": {
      "3": "*first* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Who was the last leaving the building?",
      "bad": 4,
      "fix": [
       "to leave"
      ],
      "why": "После *the last* — to + глагол: Who was the last *to leave* the building?",
      "wrong": [
       {
        "a": [
         "leave",
         "left"
        ],
        "why": "Нужно *to* + начальная форма: *to leave*."
       }
      ],
      "pick": {
       "3": "*last* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "To be honestly, I didn't like the ending.",
     "bad": 2,
     "fix": [
      "honest"
     ],
     "why": "Готовая фраза — *to be honest*, без -ly.",
     "wrong": [
      {
       "a": [
        "honesty"
       ],
       "why": "*honesty* — «честность». Фраза — *to be honest*."
      }
     ],
     "pick": {
      "0": "*To* на месте: фраза начинается с to.",
      "1": "*be* на месте: to be honest."
     },
     "retry": {
      "s": "To tell you the true, I forgot my homework.",
      "bad": 4,
      "fix": [
       "truth"
      ],
      "why": "Готовая фраза — *to tell you the truth*: *truth* — «правда».",
      "wrong": [
       {
        "a": [
         "truly"
        ],
        "why": "*truly* — «по-настоящему». Фраза — *to tell you the truth*."
       }
      ],
      "pick": {
       "1": "*tell* на месте: to tell you the truth."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'd love to come to your party.",
       "ok": true,
       "why": "Всё верно: *I'd love to* + глагол.",
       "brief": "I'd love to + глагол."
      },
      {
       "s": "She was the next to sing.",
       "ok": true,
       "why": "Всё верно: *the next to* + глагол.",
       "brief": "the next to + глагол."
      },
      {
       "s": "I'd like to go out and buying some snacks.",
       "ok": false,
       "why": "Второй глагол после and — как первый, без -ing: to go out and *buy* some snacks.",
       "brief": "and + глагол без -ing."
      },
      {
       "s": "To sum up, recycling helps the planet.",
       "ok": true,
       "why": "Всё верно: готовая фраза *to sum up*.",
       "brief": "To sum up — готовая фраза."
      },
      {
       "s": "Would you like dancing?",
       "ok": false,
       "why": "*Would you like* — «хочешь сейчас?»: Would you like *to dance*?",
       "brief": "would like to + глагол."
      }
     ],
     "why": "После *would like / prefer / love* и *the first / next / last* — to + глагол; второй глагол после and / or — без to и без -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We'd prefer to travel by train.",
        "ok": true,
        "why": "Всё верно: *We'd prefer to* + глагол.",
        "brief": "would prefer to + глагол."
       },
       {
        "s": "He was the first to see the fire.",
        "ok": true,
        "why": "Всё верно: *the first to* + глагол.",
        "brief": "the first to + глагол."
       },
       {
        "s": "Would you like to sit down and having a drink?",
        "ok": false,
        "why": "Второй глагол после and — как первый, без -ing: to sit down and *have* a drink.",
        "brief": "and + глагол без -ing."
       },
       {
        "s": "To begin with, open your books.",
        "ok": true,
        "why": "Всё верно: готовая фраза *to begin with*.",
        "brief": "To begin with — готовая фраза."
       },
       {
        "s": "I'd like playing tennis now.",
        "ok": false,
        "why": "*I'd like* — «хочу сейчас»: I'd like *to play* tennis now.",
        "brief": "I'd like to + глагол."
       }
      ],
      "why": "После *would like / prefer / love* и *the first / next / last* — to + глагол; второй глагол после and / or — без to и без -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*to* + глагол — после *would like / prefer / love* (хочу сейчас), после *the first / next / last* и в готовых фразах (*to be honest*). Второй глагол после *and / or* — без to.",
   "items": [
    {
     "ru": "Мы бы хотели остаться и помочь волонтёрам.",
     "words": [
      "We'd",
      "like",
      "to",
      "stay",
      "and",
      "help",
      "the",
      "volunteers"
     ],
     "extra": [
      "helping"
     ],
     "answer": "We'd like to stay and help the volunteers.",
     "why": "We'd like *to stay* and *help* the volunteers: второй глагол после and — без to.",
     "extraWhy": {
      "helping": "После *and* — такой же глагол, как первый (to stay), без -ing: *help*."
     },
     "other": "We'd like to stay and + глагол …",
     "retry": {
      "ru": "Она ушла с вечеринки последней.",
      "words": [
       "She",
       "was",
       "the",
       "last",
       "to",
       "leave",
       "the",
       "party"
      ],
      "extra": [
       "leaving"
      ],
      "answer": "She was the last to leave the party.",
      "why": "После *the last* — to + глагол: She was the last *to leave* the party.",
      "extraWhy": {
       "leaving": "После *the last* — to + глагол: *to leave*, не leaving."
      },
      "other": "She was the last to + глагол …"
     }
    },
    {
     "ru": "Честно говоря, я бы предпочёл остаться дома.",
     "words": [
      "To",
      "be",
      "honest,",
      "I'd",
      "prefer",
      "to",
      "stay",
      "at",
      "home"
     ],
     "extra": [
      "staying"
     ],
     "answer": "To be honest, I'd prefer to stay at home.",
     "why": "Готовая фраза *To be honest*, потом *I'd prefer to stay* at home.",
     "extraWhy": {
      "staying": "После *I'd prefer* — to + глагол: *to stay*, не staying."
     },
     "other": "To be honest, + I'd prefer to + глагол …",
     "retry": {
      "ru": "По правде говоря, я бы хотел пойти первым.",
      "words": [
       "To",
       "tell",
       "you",
       "the",
       "truth,",
       "I'd",
       "like",
       "to",
       "go",
       "first"
      ],
      "extra": [
       "going"
      ],
      "answer": "To tell you the truth, I'd like to go first.",
      "why": "Готовая фраза *To tell you the truth*, потом *I'd like to go* first.",
      "extraWhy": {
       "going": "После *I'd like* — to + глагол: *to go*, не going."
      },
      "other": "To tell you the truth, + I'd like to + глагол …"
     }
    }
   ]
  }
 ]
};
