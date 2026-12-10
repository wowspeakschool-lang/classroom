/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-ed",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: как пишется -ed (stopped, tried, stayed, travelled)",
 "video": "10+/Places to go+Past Simple regular verbs.mp4",
 "memo": {
  "rule": "Обычно к глаголу просто добавляем {o:-ed}. Но есть 5 случаев, где написание меняется — их и запоминаем.",
  "table": {
   "head": [
    "",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:ed}",
     "help → help{o:ed}\nпомогать"
    ],
    [
     "на *-e*",
     "+ {o:d}",
     "invite → invite{o:d}\nприглашать"
    ],
    [
     "согласная + *y*",
     "y → {o:ied}",
     "try → tr{o:ied}\nпытаться"
    ],
    [
     "гласная + *y*",
     "+ {o:ed},\ny остаётся",
     "stay → stay{o:ed}\nоставаться"
    ],
    [
     "ударная\nгласная между\nсогласными",
     "удвоить\nпоследнюю букву",
     "plan → plan{o:ned}\nпланировать"
    ],
    [
     "на *-l*",
     "l удвоить",
     "travel → travel{o:led}\nпутешествовать"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The bus stoped.",
    "good": "The bus stopped.",
    "why": "stop: согласная-гласная-согласная — удваиваем *p*."
   },
   {
    "bad": "She tryed to help.",
    "good": "She tried to help.",
    "why": "r + y: y после согласной → *ied*."
   },
   {
    "bad": "We staied at home.",
    "good": "We stayed at home.",
    "why": "a + y: y после гласной остаётся → *stayed*."
   }
  ],
  "remember": "Смотри на букву перед *y*: согласная → {o:ied} (study → studied), гласная → {o:ed} (enjoy → enjoyed).",
  "note": "Удваиваем, только если ударение на последнем слоге: plan → planned, prefer → preferred, но visit → visited, open → opened. Исключение — *-l*: travel → travelled.",
  "examples": [
   {
    "en": "We planned a surprise party for Tom.",
    "ru": "Мы спланировали для Тома вечеринку-сюрприз."
   },
   {
    "en": "Kate chatted with her friends for hours.",
    "ru": "Кейт часами болтала с друзьями."
   },
   {
    "en": "I tried to call you, but you were busy.",
    "ru": "Я пытался тебе позвонить, но ты был занят."
   },
   {
    "en": "My cousin stayed with us and we really enjoyed it.",
    "ru": "Мой двоюродный брат гостил у нас, и нам очень понравилось."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется с -ed? Разложи глаголы",
   "hint": "Посмотри на конец глагола: -e? согласная + y? гласная + y? согласная-гласная-согласная?",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоить букву"
     ],
     "why": "help → helped, stay → stayed; smile → smiled, invite → invited; try → tried, carry → carried; plan → planned, chat → chatted.",
     "cards": [
      {
       "t": "help",
       "c": 0,
       "why": "Обычный случай: help → *helped*."
      },
      {
       "t": "stay",
       "c": 0,
       "why": "Перед y гласная a — y остаётся: stay → *stayed*."
      },
      {
       "t": "smile",
       "c": 1,
       "why": "Кончается на -e — добавляем только d: smile → *smiled*."
      },
      {
       "t": "invite",
       "c": 1,
       "why": "Кончается на -e — добавляем только d: invite → *invited*."
      },
      {
       "t": "try",
       "c": 2,
       "why": "Перед y согласная r — y → ied: try → *tried*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Перед y согласная r — y → ied: carry → *carried*."
      },
      {
       "t": "plan",
       "c": 3,
       "why": "Согласная-гласная-согласная (l-a-n) — удваиваем n: *planned*."
      },
      {
       "t": "chat",
       "c": 3,
       "why": "Согласная-гласная-согласная (ch-a-t) — удваиваем t: *chatted*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоить букву"
      ],
      "why": "ask → asked, enjoy → enjoyed; decide → decided, share → shared; study → studied, reply → replied; stop → stopped, travel → travelled.",
      "cards": [
       {
        "t": "ask",
        "c": 0,
        "why": "Обычный случай: ask → *asked*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "Перед y гласная o — y остаётся: enjoy → *enjoyed*."
       },
       {
        "t": "decide",
        "c": 1,
        "why": "Кончается на -e — добавляем только d: decide → *decided*."
       },
       {
        "t": "share",
        "c": 1,
        "why": "Кончается на -e — добавляем только d: share → *shared*."
       },
       {
        "t": "study",
        "c": 2,
        "why": "Перед y согласная d — y → ied: study → *studied*."
       },
       {
        "t": "reply",
        "c": 2,
        "why": "Перед y согласная l — y → ied: reply → *replied*."
       },
       {
        "t": "stop",
        "c": 3,
        "why": "Согласная-гласная-согласная (st-o-p) — удваиваем p: *stopped*."
       },
       {
        "t": "travel",
        "c": 3,
        "why": "Кончается на -l — l удваиваем: *travelled*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верное написание",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "q": "Last summer we ___ at a small hotel by the sea.",
     "opts": [
      {
       "t": "stayed",
       "ok": true,
       "why": "Перед y гласная a — y остаётся: *stayed*."
      },
      {
       "t": "staied",
       "why": "y меняем на i только после согласной. В stay перед y гласная a: *stayed*."
      },
      {
       "t": "stayd",
       "why": "stay не кончается на -e, поэтому добавляем полное *-ed*: stayed."
      }
     ],
     "retry": {
      "q": "We really ___ the school concert.",
      "opts": [
       {
        "t": "enjoyed",
        "ok": true,
        "why": "Перед y гласная o — y остаётся: *enjoyed*."
       },
       {
        "t": "enjoied",
        "why": "y меняем на i только после согласной. В enjoy перед y гласная o: *enjoyed*."
       },
       {
        "t": "enjoyd",
        "why": "enjoy не кончается на -e, поэтому добавляем полное *-ed*: enjoyed."
       }
      ]
     }
    },
    {
     "q": "Sophie ___ to cheer me up when I was sad.",
     "opts": [
      {
       "t": "tried",
       "ok": true,
       "why": "Перед y согласная r — y → *ied*: tried."
      },
      {
       "t": "tryed",
       "why": "Перед y согласная r — y меняем на i: *tried*."
      },
      {
       "t": "tryied",
       "why": "y меняем на i, а не добавляем i: try → *tried*."
      }
     ],
     "retry": {
      "q": "My grandma ___ to my message at once.",
      "opts": [
       {
        "t": "replied",
        "ok": true,
        "why": "Перед y согласная l — y → *ied*: replied."
       },
       {
        "t": "replyed",
        "why": "Перед y согласная l — y меняем на i: *replied*."
       },
       {
        "t": "replyied",
        "why": "y меняем на i, а не добавляем i: reply → *replied*."
       }
      ]
     }
    },
    {
     "q": "The bus ___ right outside our school.",
     "opts": [
      {
       "t": "stopped",
       "ok": true,
       "why": "stop: согласная-гласная-согласная — удваиваем p: *stopped*."
      },
      {
       "t": "stoped",
       "why": "В stop одна гласная между согласными — p удваиваем: *stopped*."
      },
      {
       "t": "stopt",
       "why": "stop — правильный глагол, пишем с -ed: *stopped*."
      }
     ],
     "retry": {
      "q": "Oops! I ___ my phone in the street.",
      "opts": [
       {
        "t": "dropped",
        "ok": true,
        "why": "drop: согласная-гласная-согласная — удваиваем p: *dropped*."
       },
       {
        "t": "droped",
        "why": "В drop одна гласная между согласными — p удваиваем: *dropped*."
       },
       {
        "t": "dropt",
        "why": "drop — правильный глагол, пишем с -ed: *dropped*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Напиши глагол с -ed",
   "say": "В скобках — глагол. Напиши его в Past Simple без ошибок.",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "q": "We ___ (plan) a surprise party for Mia.",
     "answers": [
      "planned"
     ],
     "why": "plan: согласная-гласная-согласная — удваиваем n: *planned*.",
     "wrong": [
      {
       "a": [
        "planed"
       ],
       "why": "В plan одна гласная между согласными — n удваиваем: *planned*."
      },
      {
       "a": [
        "plan",
        "plans"
       ],
       "why": "Нужна форма прошедшего времени: *planned*."
      }
     ],
     "other": "Нужна одна форма глагола plan.",
     "retry": {
      "q": "Last Saturday we ___ (shop) for presents.",
      "answers": [
       "shopped"
      ],
      "why": "shop: согласная-гласная-согласная — удваиваем p: *shopped*.",
      "wrong": [
       {
        "a": [
         "shoped"
        ],
        "why": "В shop одна гласная между согласными — p удваиваем: *shopped*."
       },
       {
        "a": [
         "shop",
         "shops"
        ],
        "why": "Нужна форма прошедшего времени: *shopped*."
       }
      ],
      "other": "Нужна одна форма глагола shop."
     }
    },
    {
     "q": "Kate and I ___ (chat) online until midnight.",
     "answers": [
      "chatted"
     ],
     "why": "chat: согласная-гласная-согласная — удваиваем t: *chatted*.",
     "wrong": [
      {
       "a": [
        "chated"
       ],
       "why": "В chat одна гласная между согласными — t удваиваем: *chatted*."
      },
      {
       "a": [
        "chat",
        "chats"
       ],
       "why": "Нужна форма прошедшего времени: *chatted*."
      }
     ],
     "other": "Нужна одна форма глагола chat.",
     "retry": {
      "q": "Leo ___ (carry) my heavy bag to the bus stop.",
      "answers": [
       "carried"
      ],
      "why": "Перед y согласная r — y → ied: *carried*.",
      "wrong": [
       {
        "a": [
         "carryed",
         "carryied"
        ],
        "why": "Перед y согласная r — y меняем на i: *carried*."
       },
       {
        "a": [
         "carry",
         "carries"
        ],
        "why": "Нужна форма прошедшего времени: *carried*."
       }
      ],
      "other": "Нужна одна форма глагола carry."
     }
    },
    {
     "q": "My friend never ___ (reply) to my letter.",
     "answers": [
      "replied"
     ],
     "why": "Перед y согласная l — y → ied: *replied*.",
     "wrong": [
      {
       "a": [
        "replyed",
        "replyied"
       ],
       "why": "Перед y согласная l — y меняем на i: *replied*."
      },
      {
       "a": [
        "reply",
        "replies"
       ],
       "why": "Нужна форма прошедшего времени: *replied*."
      }
     ],
     "other": "Нужна одна форма глагола reply.",
     "retry": {
      "q": "Tom ___ (study) for his test all weekend.",
      "answers": [
       "studied"
      ],
      "why": "Перед y согласная d — y → ied: *studied*.",
      "wrong": [
       {
        "a": [
         "studyed",
         "studyied"
        ],
        "why": "Перед y согласная d — y меняем на i: *studied*."
       },
       {
        "a": [
         "study",
         "studies"
        ],
        "why": "Нужна форма прошедшего времени: *studied*."
       }
      ],
      "other": "Нужна одна форма глагола study."
     }
    },
    {
     "q": "My cousin ___ (travel) around Spain last year.",
     "answers": [
      "travelled"
     ],
     "why": "travel кончается на -l — l удваиваем: *travelled*.",
     "wrong": [
      {
       "a": [
        "traveled"
       ],
       "why": "Так пишут в американском английском. В британском, как в учебнике, l удваиваем: *travelled*."
      },
      {
       "a": [
        "travel",
        "travels"
       ],
       "why": "Нужна форма прошедшего времени: *travelled*."
      }
     ],
     "other": "Нужна одна форма глагола travel.",
     "retry": {
      "q": "They ___ (play) volleyball on the beach.",
      "answers": [
       "played"
      ],
      "why": "Перед y гласная a — y остаётся: *played*.",
      "wrong": [
       {
        "a": [
         "plaied",
         "plaid"
        ],
        "why": "y меняем на i только после согласной. В play перед y гласная a: *played*."
       },
       {
        "a": [
         "play",
         "plays"
        ],
        "why": "Нужна форма прошедшего времени: *played*."
       }
      ],
      "other": "Нужна одна форма глагола play."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди слово с ошибкой",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "q": "Три глагола написаны верно, а один — с ошибкой. Какой?",
     "why": "chat: согласная-гласная-согласная — нужно *chatted*.",
     "cards": [
      {
       "t": "chated",
       "ok": true,
       "why": "В chat одна гласная между согласными — t удваиваем: *chatted*."
      },
      {
       "t": "enjoyed",
       "why": "enjoy: гласная + y — y остаётся. Верно."
      },
      {
       "t": "studied",
       "why": "study: согласная + y → ied. Верно."
      },
      {
       "t": "smiled",
       "why": "smile кончается на -e — + d. Верно."
      }
     ],
     "retry": {
      "q": "Три глагола написаны верно, а один — с ошибкой. Какой?",
      "why": "try: согласная + y — нужно *tried*.",
      "cards": [
       {
        "t": "tryed",
        "ok": true,
        "why": "Перед y согласная r — y меняем на i: *tried*."
       },
       {
        "t": "stayed",
        "why": "stay: гласная + y — y остаётся. Верно."
       },
       {
        "t": "stopped",
        "why": "stop: согласная-гласная-согласная — p удвоили. Верно."
       },
       {
        "t": "invited",
        "why": "invite кончается на -e — + d. Верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини глагол и его форму с -ed",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "pairs": [
      {
       "l": "try",
       "r": "tried",
       "why": "Согласная + y → *ied*."
      },
      {
       "l": "stay",
       "r": "stayed",
       "why": "Гласная + y → *+ed*, y остаётся."
      },
      {
       "l": "plan",
       "r": "planned",
       "why": "Согласная-гласная-согласная — удваиваем n."
      },
      {
       "l": "smile",
       "r": "smiled",
       "why": "На -e → только *d*."
      },
      {
       "l": "travel",
       "r": "travelled",
       "why": "На -l → l удваиваем."
      },
      {
       "l": "visit",
       "r": "visited",
       "why": "Ударение на первом слоге (VIsit) — t не удваиваем: *visited*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "study",
        "r": "studied",
        "why": "Согласная + y → *ied*."
       },
       {
        "l": "enjoy",
        "r": "enjoyed",
        "why": "Гласная + y → *+ed*, y остаётся."
       },
       {
        "l": "stop",
        "r": "stopped",
        "why": "Согласная-гласная-согласная — удваиваем p."
       },
       {
        "l": "decide",
        "r": "decided",
        "why": "На -e → только *d*."
       },
       {
        "l": "cancel",
        "r": "cancelled",
        "why": "На -l → l удваиваем."
       },
       {
        "l": "open",
        "r": "opened",
        "why": "Ударение на первом слоге (OPen) — n не удваиваем: *opened*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в сообщении",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "task": "Нажми на все глаголы, написанные с ошибкой, в сообщении Мии.",
     "text": "Hi Kate! Yesterday we planed a picnic in the park. We stayed there all day and I tryed to fly a kite. Then it started to rain, so we hurryed home.",
     "ok": [
      4,
      17,
      29
     ],
     "notes": {
      "11": "*stayed* — верно: перед y гласная a, y остаётся.",
      "24": "*started* — верно: start + ed."
     },
     "why": "Ошибки: planed → *planned* (удвоение), tryed → *tried*, hurryed → *hurried* (согласная + y → ied).",
     "retry": {
      "task": "Нажми на все глаголы, написанные с ошибкой, в рассказе про Бена.",
      "text": "Last weekend Ben chated with his cousin online. He enjoied it a lot. Then he studied for his test and carried the shopping home for his mum. In the evening he droped his phone in the bath!",
      "ok": [
       3,
       9,
       31
      ],
      "notes": {
       "15": "*studied* — верно: перед y согласная d, y → ied.",
       "20": "*carried* — верно: перед y согласная r, y → ied."
      },
      "why": "Ошибки: chated → *chatted*, droped → *dropped* (удвоение), enjoied → *enjoyed* (гласная + y — y остаётся)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "q": "Правильно ли написан глагол?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
     "rows": [
      {
       "s": "We shared a pizza.",
       "ok": true,
       "why": "share кончается на -e — + d: *shared*. Верно.",
       "brief": "share + d."
      },
      {
       "s": "Anna studyed all evening.",
       "ok": false,
       "why": "Перед y согласная d — y → ied: Anna *studied*.",
       "brief": "Нужно studied."
      },
      {
       "s": "The children played in the garden.",
       "ok": true,
       "why": "Перед y гласная a — y остаётся: *played*. Верно.",
       "brief": "play + ed."
      },
      {
       "s": "I stoped to say hello.",
       "ok": false,
       "why": "stop: согласная-гласная-согласная — p удваиваем: I *stopped*.",
       "brief": "Нужно stopped."
      },
      {
       "s": "Leo visited his uncle.",
       "ok": true,
       "why": "Ударение на первом слоге (VIsit) — t не удваиваем: *visited*. Верно.",
       "brief": "visit + ed."
      }
     ],
     "retry": {
      "q": "Правильно ли написан глагол?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
      "rows": [
       {
        "s": "Mum smiled at me.",
        "ok": true,
        "why": "smile кончается на -e — + d: *smiled*. Верно.",
        "brief": "smile + d."
       },
       {
        "s": "We enjoied the film.",
        "ok": false,
        "why": "Перед y гласная o — y остаётся: We *enjoyed* the film.",
        "brief": "Нужно enjoyed."
       },
       {
        "s": "Ben chatted with Lucy.",
        "ok": true,
        "why": "chat: согласная-гласная-согласная — t удвоили: *chatted*. Верно.",
        "brief": "chat → chatted."
       },
       {
        "s": "The baby cryed all night.",
        "ok": false,
        "why": "Перед y согласная r — y → ied: The baby *cried*.",
        "brief": "Нужно cried."
       },
       {
        "s": "Kate opened the door.",
        "ok": true,
        "why": "Ударение на первом слоге (OPen) — n не удваиваем: *opened*. Верно.",
        "brief": "open + ed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Переписка в чате",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "names": [
      "Lucy",
      "Max"
     ],
     "scene": "Люси и Макс переписываются после выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Max! Did you have a nice weekend?"
      },
      {
       "who": 1,
       "t": "Yes! We ___ at my aunt's house by the sea.",
       "opts": [
        {
         "t": "stayed",
         "ok": true,
         "why": "Перед y гласная a — y остаётся: *stayed*."
        },
        {
         "t": "staied",
         "why": "y меняем на i только после согласной: *stayed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! What did you do there?"
      },
      {
       "who": 1,
       "t": "My cousins and I ___ a barbecue on the beach.",
       "opts": [
        {
         "t": "planned",
         "ok": true,
         "why": "plan: согласная-гласная-согласная — n удваиваем: *planned*."
        },
        {
         "t": "planed",
         "why": "В plan одна гласная между согласными — n удваиваем: *planned*."
        },
        {
         "t": "planied",
         "why": "В plan нет y — просто удваиваем n: *planned*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then my little cousin ___ because a dog ate her sandwich!",
       "opts": [
        {
         "t": "cried",
         "ok": true,
         "why": "Перед y согласная r — y → ied: *cried*."
        },
        {
         "t": "cryed",
         "why": "Перед y согласная r — y меняем на i: *cried*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Poor girl!"
      }
     ],
     "retry": {
      "names": [
       "Jack",
       "Emma"
      ],
      "scene": "Джек и Эмма переписываются про школьную ярмарку.",
      "lines": [
       {
        "who": 1,
        "t": "Jack, how was the school fair?"
       },
       {
        "who": 0,
        "t": "Brilliant! Lots of people ___ cakes and biscuits.",
        "opts": [
         {
          "t": "baked",
          "ok": true,
          "why": "bake кончается на -e — + d: *baked*."
         },
         {
          "t": "bakeed",
          "why": "bake кончается на -e — добавляем только d: *baked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Mr Green ___ the money and I helped him.",
        "opts": [
         {
          "t": "counted",
          "ok": true,
          "why": "Обычный случай: count + ed = *counted*."
         },
         {
          "t": "countted",
          "why": "В count перед t согласная n — ничего не удваиваем: *counted*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you buy anything?"
       },
       {
        "who": 0,
        "t": "No, but I ___ every cake. Yum!",
        "opts": [
         {
          "t": "tried",
          "ok": true,
          "why": "Перед y согласная r — y → ied: *tried* (здесь «попробовал»)."
         },
         {
          "t": "tryed",
          "why": "Перед y согласная r — y меняем на i: *tried*."
         },
         {
          "t": "trid",
          "why": "y меняем на i и добавляем -ed: *tried*."
         }
        ]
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
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "s": "We stoped at a café on the way home.",
     "bad": 1,
     "fix": [
      "stopped"
     ],
     "why": "stop: согласная-гласная-согласная — p удваиваем: *stopped*.",
     "wrong": [
      {
       "a": [
        "stop",
        "stopt"
       ],
       "why": "Нужна форма с -ed и удвоенной p: *stopped*."
      }
     ],
     "pick": {
      "7": "*way* — верно: on the way home — «по дороге домой».",
      "8": "*home* — верно."
     },
     "retry": {
      "s": "I droped my keys in the street.",
      "bad": 1,
      "fix": [
       "dropped"
      ],
      "why": "drop: согласная-гласная-согласная — p удваиваем: *dropped*.",
      "wrong": [
       {
        "a": [
         "drop",
         "dropt"
        ],
        "why": "Нужна форма с -ed и удвоенной p: *dropped*."
       }
      ],
      "pick": {
       "3": "*keys* — верно: «ключи».",
       "6": "*street* — верно."
      }
     }
    },
    {
     "s": "My little brother cryed all night.",
     "bad": 3,
     "fix": [
      "cried"
     ],
     "why": "Перед y согласная r — y → ied: *cried*.",
     "wrong": [
      {
       "a": [
        "cry",
        "cryied"
       ],
       "why": "y меняем на i и добавляем ed: *cried*."
      }
     ],
     "pick": {
      "1": "*little* — верно: «младший».",
      "5": "*night* — верно."
     },
     "retry": {
      "s": "Mia studyed hard for her English test.",
      "bad": 1,
      "fix": [
       "studied"
      ],
      "why": "Перед y согласная d — y → ied: *studied*.",
      "wrong": [
       {
        "a": [
         "study",
         "studyied"
        ],
        "why": "y меняем на i и добавляем ed: *studied*."
       }
      ],
      "pick": {
       "2": "*hard* — верно: «усердно».",
       "6": "*test* — верно."
      }
     }
    },
    {
     "s": "They enjoied the party a lot.",
     "bad": 1,
     "fix": [
      "enjoyed"
     ],
     "why": "Перед y гласная o — y остаётся: *enjoyed*.",
     "wrong": [
      {
       "a": [
        "enjoy",
        "enjoyd"
       ],
       "why": "Добавляем полное -ed, y остаётся: *enjoyed*."
      }
     ],
     "pick": {
      "3": "*party* — верно.",
      "5": "*lot* — верно: a lot — «очень»."
     },
     "retry": {
      "s": "We plaied tennis with our neighbours.",
      "bad": 1,
      "fix": [
       "played"
      ],
      "why": "Перед y гласная a — y остаётся: *played*.",
      "wrong": [
       {
        "a": [
         "play",
         "playd"
        ],
        "why": "Добавляем полное -ed, y остаётся: *played*."
       }
      ],
      "pick": {
       "2": "*tennis* — верно.",
       "5": "*neighbours* — верно, британское написание."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши в Past Simple",
   "say": "Поменяй только глагол — остальное не меняется.",
   "hint": "На -e → +d (smile → smiled). Согласная + y → ied (try → tried). Гласная + y → +ed (stay → stayed). Ударный слог «согласная-гласная-согласная» → удвоить (plan → planned). travel → travelled.",
   "items": [
    {
     "src": "We plan a surprise party for Lucy.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "We planned a surprise party for Lucy."
     ],
     "why": "plan → *planned*: n удваиваем.",
     "wrong": [
      {
       "a": [
        "We planed a surprise party for Lucy."
       ],
       "why": "В plan одна гласная между согласными — n удваиваем: *planned*."
      }
     ],
     "other": "Поменяй только plan на форму с -ed.",
     "retry": {
      "src": "Kate and Mia chat online.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "Kate and Mia chatted online."
      ],
      "why": "chat → *chatted*: t удваиваем.",
      "wrong": [
       {
        "a": [
         "Kate and Mia chated online."
        ],
        "why": "В chat одна гласная между согласными — t удваиваем: *chatted*."
       }
      ],
      "other": "Поменяй только chat на форму с -ed."
     }
    },
    {
     "src": "I try to call my friend.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "I tried to call my friend."
     ],
     "why": "try → *tried*: перед y согласная. call после to не меняется.",
     "wrong": [
      {
       "a": [
        "I tryed to call my friend."
       ],
       "why": "Перед y согласная r — y → ied: *tried*."
      },
      {
       "a": [
        "I tried to called my friend."
       ],
       "why": "После to глагол не меняется: to *call*."
      }
     ],
     "other": "Поменяй только try на форму с -ed.",
     "retry": {
      "src": "My dad carries the bags.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "My dad carried the bags."
      ],
      "why": "carries → *carried*: перед y согласная, y → ied.",
      "wrong": [
       {
        "a": [
         "My dad carryed the bags.",
         "My dad carriesed the bags."
        ],
        "why": "carry → *carried*: y → ied, а -s в прошлом не бывает."
       }
      ],
      "other": "Поменяй только carries на форму с -ed."
     }
    },
    {
     "src": "They stay at a hotel.",
     "task": "Перепиши в Past Simple.",
     "answers": [
      "They stayed at a hotel."
     ],
     "why": "stay → *stayed*: перед y гласная, y остаётся.",
     "wrong": [
      {
       "a": [
        "They staied at a hotel.",
        "They stayd at a hotel."
       ],
       "why": "Перед y гласная a — y остаётся и добавляем -ed: *stayed*."
      }
     ],
     "other": "Поменяй только stay на форму с -ed.",
     "retry": {
      "src": "We enjoy the concert.",
      "task": "Перепиши в Past Simple.",
      "answers": [
       "We enjoyed the concert."
      ],
      "why": "enjoy → *enjoyed*: перед y гласная, y остаётся.",
      "wrong": [
       {
        "a": [
         "We enjoied the concert.",
         "We enjoyd the concert."
        ],
        "why": "Перед y гласная o — y остаётся и добавляем -ed: *enjoyed*."
       }
      ],
      "other": "Поменяй только enjoy на форму с -ed."
     }
    }
   ]
  }
 ]
};
