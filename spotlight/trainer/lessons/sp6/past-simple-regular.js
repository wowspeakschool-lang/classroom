/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-past-simple-regular",
 "grade": 6,
 "group": "10+",
 "module": "Module 7 · Now and then",
 "topic": "Past Simple",
 "title": "Past Simple: правильные глаголы (-ed)",
 "memo": {
  "rule": "*Past Simple* — то, что случилось в прошлом, и мы знаем *когда*: yesterday, last week, two days ago. У правильных глаголов просто добавляем {o:-ed} — одинаково для всех: I, he, they.",
  "table": {
   "head": [
    "",
    "*Как пишем*",
    "*Пример*"
   ],
   "rows": [
    [
     "Обычно",
     "+ {o:ed}\nclean → clean{o:ed}\nwatch → watch{o:ed}",
     "We watch{o:ed} a film.\nМы смотрели фильм."
    ],
    [
     "На -e",
     "+ {o:d}\nlike → like{o:d}\nlive → live{o:d}",
     "She live{o:d} in York.\nОна жила в Йорке."
    ],
    [
     "Согласная + y",
     "{p:y} → {o:ied}\nstudy → stud{o:ied}\ncry → cr{o:ied}",
     "He stud{o:ied} French.\nОн учил французский."
    ],
    [
     "Гласная + y",
     "+ {o:ed}\nplay → play{o:ed}\nstay → stay{o:ed}",
     "They stay{o:ed} at home.\nОни остались дома."
    ],
    [
     "Короткое слово:\nгласная между согласными",
     "удваиваем\nstop → sto{p:pp}{o:ed}\nplan → pla{p:nn}{o:ed}",
     "The bus sto{p:pp}{o:ed}.\nАвтобус остановился."
    ],
    [
     "Гласная + l",
     "удваиваем {p:l}\ntravel → trave{p:ll}{o:ed}",
     "We trave{p:ll}{o:ed} by train.\nМы ездили на поезде."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки прошлого",
    "head": [
     "*Слово*",
     "*По-русски*"
    ],
    "rows": [
     [
      "{p:yesterday}",
      "вчера"
     ],
     [
      "{p:last} Monday / week / year",
      "в прошлый понедельник / на прошлой неделе / в прошлом году"
     ],
     [
      "two days {p:ago}",
      "два дня *назад* (ago — после слова)"
     ],
     [
      "{p:in} 1990",
      "в 1990 году"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday I play football.",
    "good": "Yesterday I played football.",
    "why": "*yesterday* — прошлое → глагол с *-ed*."
   },
   {
    "bad": "She studyed English.",
    "good": "She studied English.",
    "why": "Согласная + y → *ied*."
   },
   {
    "bad": "We traveled to Spain.",
    "good": "We travelled to Spain.",
    "why": "На -l в британском английском — *ll*."
   }
  ],
  "remember": "Окончание *-ed* — для всех: I play{o:ed}, he play{o:ed}, they play{o:ed}. Никакого -s в прошлом!",
  "note": "ago стоит *после* срока: two years ago, а не ago two years. Глаголы вроде go → went — неправильные, их учим отдельно.",
  "examples": [
   {
    "en": "My grandparents lived in a small village.",
    "ru": "Мои бабушка и дедушка жили в маленькой деревне."
   },
   {
    "en": "We visited the toy museum last Sunday.",
    "ru": "В прошлое воскресенье мы ходили в музей игрушек."
   },
   {
    "en": "Tom tried to fix his old bike yesterday.",
    "ru": "Вчера Том пытался починить свой старый велосипед."
   },
   {
    "en": "They travelled to Scotland two years ago.",
    "ru": "Два года назад они ездили в Шотландию."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как добавить -ed?",
   "say": "Разложи глаголы: как они пишутся в прошедшем времени?",
   "hint": "На -e — только -d. Согласная + y → -ied. Гласная + y (play, stay) и остальные — просто -ed.",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied"
     ],
     "why": "play → played, watch → watched; like → liked, dance → danced; study → studied, cry → cried.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "Перед y гласная a → просто *played*."
      },
      {
       "t": "like",
       "c": 1,
       "why": "Кончается на -e → *liked*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Перед y согласная d → *studied*."
      },
      {
       "t": "watch",
       "c": 0,
       "why": "Обычный глагол → *watched*."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "Кончается на -e → *danced*."
      },
      {
       "t": "cry",
       "c": 2,
       "why": "Перед y согласная r → *cried*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied"
      ],
      "why": "stay → stayed, walk → walked; love → loved, arrive → arrived; carry → carried, tidy → tidied.",
      "cards": [
       {
        "t": "stay",
        "c": 0,
        "why": "Перед y гласная a → просто *stayed*."
       },
       {
        "t": "love",
        "c": 1,
        "why": "Кончается на -e → *loved*."
       },
       {
        "t": "carry",
        "c": 2,
        "why": "Перед y согласная r → *carried*."
       },
       {
        "t": "walk",
        "c": 0,
        "why": "Обычный глагол → *walked*."
       },
       {
        "t": "arrive",
        "c": 1,
        "why": "Кончается на -e → *arrived*."
       },
       {
        "t": "tidy",
        "c": 2,
        "why": "Перед y согласная d → *tidied*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в прошедшем времени",
   "say": "Поставь глагол в скобках в Past Simple.",
   "hint": "+ -ed. Вспомни: на -e — только -d; согласная + y → -ied; stop → stopped, travel → travelled.",
   "items": [
    {
     "q": "Last summer we ___ (travel) around Scotland by car.",
     "answers": [
      "travelled"
     ],
     "why": "travel → *travelled*: на -l удваиваем l.",
     "wrong": [
      {
       "a": [
        "traveled"
       ],
       "why": "В британском английском, как в учебнике, на -l удваиваем: *travelled*."
      },
      {
       "a": [
        "travel",
        "travels"
       ],
       "why": "*Last summer* — прошлое → *travelled*."
      }
     ],
     "other": "Прошлое, + -ed. На -l — удваиваем l.",
     "retry": {
      "q": "Two years ago my cousin ___ (travel) to Canada.",
      "answers": [
       "travelled"
      ],
      "why": "travel → *travelled*: на -l удваиваем l.",
      "wrong": [
       {
        "a": [
         "traveled"
        ],
        "why": "В британском английском, как в учебнике, на -l удваиваем: *travelled*."
       },
       {
        "a": [
         "travel",
         "travels"
        ],
        "why": "*Two years ago* — прошлое → *travelled*."
       }
      ],
      "other": "Прошлое, + -ed. На -l — удваиваем l."
     }
    },
    {
     "q": "In 1960 the old train ___ (stop) at every little station.",
     "answers": [
      "stopped"
     ],
     "why": "stop → *stopped*: короткое слово, гласная между согласными — p удваиваем.",
     "wrong": [
      {
       "a": [
        "stoped"
       ],
       "why": "Короткое слово stop: гласная o между согласными → удваиваем p: *stopped*."
      },
      {
       "a": [
        "stop",
        "stops"
       ],
       "why": "*In 1960* — прошлое → *stopped*."
      }
     ],
     "other": "Прошлое, + -ed. Проверь, не нужно ли удвоить согласную.",
     "retry": {
      "q": "Mum ___ (plan) a trip to the castle last weekend.",
      "answers": [
       "planned"
      ],
      "why": "plan → *planned*: короткое слово — n удваиваем.",
      "wrong": [
       {
        "a": [
         "planed"
        ],
        "why": "Короткое слово plan: гласная a между согласными → удваиваем n: *planned*."
       },
       {
        "a": [
         "plan",
         "plans"
        ],
        "why": "*last weekend* — прошлое → *planned*."
       }
      ],
      "other": "Прошлое, + -ed. Проверь, не нужно ли удвоить согласную."
     }
    },
    {
     "q": "Yesterday my brother ___ (study) for his history test.",
     "answers": [
      "studied"
     ],
     "why": "study → *studied*: согласная + y → ied.",
     "wrong": [
      {
       "a": [
        "studyed"
       ],
       "why": "Перед y согласная d → y меняем на i: *studied*."
      },
      {
       "a": [
        "study",
        "studies"
       ],
       "why": "*Yesterday* — прошлое → *studied*."
      }
     ],
     "other": "Прошлое. Согласная + y → ied.",
     "retry": {
      "q": "We were late, so we ___ (hurry) to the station.",
      "answers": [
       "hurried"
      ],
      "why": "hurry → *hurried*: согласная + y → ied.",
      "wrong": [
       {
        "a": [
         "hurryed"
        ],
        "why": "Перед y согласная r → y меняем на i: *hurried*."
       },
       {
        "a": [
         "hurry"
        ],
        "why": "Мы опаздывали — это уже было → *hurried*."
       }
      ],
      "other": "Прошлое. Согласная + y → ied."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глагол и его прошедшая форма",
   "hint": "Смотри на конец слова: -e → +d, согласная + y → ied, гласная + y → +ed, короткое слово или -l → удвоение.",
   "items": [
    {
     "pairs": [
      {
       "l": "stop",
       "r": "stopped",
       "why": "Короткое слово → удваиваем p: *stopped*."
      },
      {
       "l": "study",
       "r": "studied",
       "why": "Согласная + y → *studied*."
      },
      {
       "l": "travel",
       "r": "travelled",
       "why": "На -l → удваиваем l: *travelled*."
      },
      {
       "l": "live",
       "r": "lived",
       "why": "На -e → только -d: *lived*."
      },
      {
       "l": "enjoy",
       "r": "enjoyed",
       "why": "Гласная + y → просто -ed: *enjoyed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "plan",
        "r": "planned",
        "why": "Короткое слово → удваиваем n: *planned*."
       },
       {
        "l": "try",
        "r": "tried",
        "why": "Согласная + y → *tried*."
       },
       {
        "l": "cancel",
        "r": "cancelled",
        "why": "На -l → удваиваем l: *cancelled*."
       },
       {
        "l": "hope",
        "r": "hoped",
        "why": "На -e → только -d: *hoped*."
       },
       {
        "l": "play",
        "r": "played",
        "why": "Гласная + y → просто -ed: *played*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Есть слово прошлого (yesterday, ago, last…) — глагол с -ed. Проверь, как пишется окончание.",
   "items": [
    {
     "q": "We ___ the toy museum last Saturday.",
     "opts": [
      {
       "t": "visited",
       "why": "*last Saturday* — прошлое → *visited*.",
       "ok": true
      },
      {
       "t": "visit",
       "why": "*last Saturday* — прошлое → нужно -ed: *visited*."
      },
      {
       "t": "visits",
       "why": "Прошлое, и с we -s не бывает → *visited*."
      }
     ],
     "retry": {
      "q": "My dad ___ the kitchen two days ago.",
      "opts": [
       {
        "t": "painted",
        "why": "*two days ago* — прошлое → *painted*.",
        "ok": true
       },
       {
        "t": "paints",
        "why": "*two days ago* — прошлое → *painted*."
       },
       {
        "t": "paint",
        "why": "*two days ago* — прошлое → нужно -ed: *painted*."
       }
      ]
     }
    },
    {
     "q": "The baby ___ all night, so nobody slept.",
     "opts": [
      {
       "t": "cried",
       "why": "cry → *cried*: согласная + y → ied.",
       "ok": true
      },
      {
       "t": "cryed",
       "why": "Перед y согласная r → *cried*."
      },
      {
       "t": "crys",
       "why": "Это прошлое → *cried*."
      }
     ],
     "retry": {
      "q": "I ___ to call you, but your phone was off.",
      "opts": [
       {
        "t": "tried",
        "why": "try → *tried*: согласная + y → ied.",
        "ok": true
       },
       {
        "t": "tryed",
        "why": "Перед y согласная r → *tried*."
       },
       {
        "t": "tries",
        "why": "Это прошлое, и с I -s не бывает → *tried*."
       }
      ]
     }
    },
    {
     "q": "Sorry, we're late. Our bus ___ at every bus stop!",
     "opts": [
      {
       "t": "stopped",
       "why": "stop → *stopped*: короткое слово, p удваиваем.",
       "ok": true
      },
      {
       "t": "stoped",
       "why": "В коротком слове stop удваиваем p: *stopped*."
      },
      {
       "t": "stopt",
       "why": "Окончание прошлого — -ed: *stopped*."
      }
     ],
     "retry": {
      "q": "The two friends ___ on the phone for an hour yesterday.",
      "opts": [
       {
        "t": "chatted",
        "why": "chat → *chatted*: короткое слово, t удваиваем.",
        "ok": true
       },
       {
        "t": "chated",
        "why": "В коротком слове chat удваиваем t: *chatted*."
       },
       {
        "t": "chat",
        "why": "*yesterday* — прошлое → *chatted*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы в прошедшем времени",
   "hint": "Глаголы в прошедшем времени здесь кончаются на -ed (-d, -ied). Слова yesterday, ago — подсказки, но не глаголы.",
   "items": [
    {
     "text": "Last summer my family stayed in an old castle in Wales. We explored the rooms and climbed the tower. My little sister cried because she hated the dark stairs!",
     "ok": [
      4,
      12,
      16,
      22,
      25
     ],
     "notes": {
      "0": "*Last* — слово-подсказка прошлого, но не глагол.",
      "4": "stay + ed.",
      "12": "explore + d.",
      "16": "climb + ed.",
      "22": "cry → cried.",
      "25": "hate + d."
     },
     "task": "Нажми на все глаголы в прошедшем времени.",
     "why": "Глаголы в Past Simple: stayed, explored, climbed, cried, hated.",
     "retry": {
      "text": "Two days ago Grandpa showed me his old photos. In 1965 he lived in London and worked at a big station. He loved trains and collected toy engines.",
      "ok": [
       4,
       12,
       16,
       22,
       25
      ],
      "notes": {
       "0": "*Two days ago* — подсказка прошлого, но не глагол.",
       "4": "show + ed.",
       "12": "live + d.",
       "16": "work + ed.",
       "22": "love + d.",
       "25": "collect + ed."
      },
      "task": "Нажми на все глаголы в прошедшем времени.",
      "why": "Глаголы в Past Simple: showed, lived, worked, loved, collected."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошли выходные?",
   "hint": "О прошлом — глагол с -ed. Проверь окончание: -d после -e, -ied после согласной + y, удвоение в stop, travel.",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "В понедельник Софи и Дэн рассказывают друг другу о выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Dan! How was your weekend?"
      },
      {
       "who": 1,
       "t": "Great! On Saturday we ___ to the seaside.",
       "opts": [
        {
         "t": "travelled",
         "why": "travel → *travelled*: на -l удваиваем l.",
         "ok": true
        },
        {
         "t": "travel",
         "why": "*On Saturday* — уже прошло → *travelled*."
        },
        {
         "t": "traveled",
         "why": "В британском английском на -l удваиваем: *travelled*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We ___ in a little hotel near the beach.",
       "opts": [
        {
         "t": "stayed",
         "why": "stay → *stayed*: гласная + y → просто -ed.",
         "ok": true
        },
        {
         "t": "staied",
         "why": "Перед y гласная a → y не меняется: *stayed*."
        },
        {
         "t": "stay",
         "why": "Это было в субботу → *stayed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I ___ my room all day on Saturday.",
       "opts": [
        {
         "t": "tidied",
         "why": "tidy → *tidied*: согласная + y → ied.",
         "ok": true
        },
        {
         "t": "tidyed",
         "why": "Перед y согласная d → *tidied*."
        },
        {
         "t": "tidy",
         "why": "Это было в субботу → *tidied*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! And on Sunday?"
      },
      {
       "who": 0,
       "t": "On Sunday I ___ a film with my sister. We loved it!",
       "opts": [
        {
         "t": "watched",
         "why": "watch → *watched*.",
         "ok": true
        },
        {
         "t": "watch",
         "why": "Это было в воскресенье → *watched*."
        },
        {
         "t": "watchd",
         "why": "Окончание — -ed: *watched*."
        }
       ]
      }
     ],
     "why": "travelled, stayed, tidied, watched — всё уже случилось в выходные.",
     "retry": {
      "names": [
       "Ella",
       "Grandpa"
      ],
      "scene": "Элла расспрашивает дедушку о его детстве.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, where did you live when you were ten?"
       },
       {
        "who": 1,
        "t": "We ___ in a small village near the sea.",
        "opts": [
         {
          "t": "lived",
          "why": "live → *lived*: на -e только -d.",
          "ok": true
         },
         {
          "t": "liveed",
          "why": "На -e добавляем только -d: *lived*."
         },
         {
          "t": "live",
          "why": "Речь о детстве дедушки — прошлое → *lived*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My friends and I ___ football on the beach every day.",
        "opts": [
         {
          "t": "played",
          "why": "play → *played*: гласная + y → просто -ed.",
          "ok": true
         },
         {
          "t": "plaied",
          "why": "Перед y гласная a → y не меняется: *played*."
         },
         {
          "t": "play",
          "why": "Это было в детстве → *played*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have a bike?"
       },
       {
        "who": 1,
        "t": "Yes! And one day I ___ all the way to the next town.",
        "opts": [
         {
          "t": "cycled",
          "why": "cycle → *cycled*: на -e только -d.",
          "ok": true
         },
         {
          "t": "cycleed",
          "why": "На -e добавляем только -d: *cycled*."
         },
         {
          "t": "cycle",
          "why": "Это было давно → *cycled*."
         }
        ]
       }
      ],
      "why": "lived, played, cycled — дедушка рассказывает о прошлом."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "hint": "Слово-подсказку меняем на прошлое — глагол с -ed. В прошлом -s нет ни у кого.",
   "items": [
    {
     "src": "Kate walks to school every day.",
     "task": "Перепиши с *yesterday* вместо *every day*.",
     "answers": [
      "Kate walked to school yesterday.",
      "Yesterday Kate walked to school."
     ],
     "why": "*yesterday* → Past Simple: Kate *walked*.",
     "wrong": [
      {
       "a": [
        "Kate walks to school yesterday."
       ],
       "why": "*yesterday* — прошлое → *walked*."
      },
      {
       "a": [
        "Kate walkeds to school yesterday."
       ],
       "why": "В прошлом -s нет: *walked*."
      }
     ],
     "other": "Прошлое → walk + ed.",
     "retry": {
      "src": "My brother cleans his room every Saturday.",
      "task": "Перепиши с *last Saturday* вместо *every Saturday*.",
      "answers": [
       "My brother cleaned his room last Saturday.",
       "Last Saturday my brother cleaned his room."
      ],
      "why": "*last Saturday* → Past Simple: *cleaned*.",
      "wrong": [
       {
        "a": [
         "My brother cleans his room last Saturday."
        ],
        "why": "*last Saturday* — прошлое → *cleaned*."
       },
       {
        "a": [
         "My brother cleaneds his room last Saturday."
        ],
        "why": "В прошлом -s нет: *cleaned*."
       }
      ],
      "other": "Прошлое → clean + ed."
     }
    },
    {
     "src": "We study history on Mondays.",
     "task": "Перепиши с *two days ago* вместо *on Mondays*.",
     "answers": [
      "We studied history two days ago.",
      "Two days ago we studied history."
     ],
     "why": "*two days ago* → study → *studied*.",
     "wrong": [
      {
       "a": [
        "We studyed history two days ago."
       ],
       "why": "Согласная + y → *studied*."
      },
      {
       "a": [
        "We study history two days ago."
       ],
       "why": "*two days ago* — прошлое → *studied*."
      }
     ],
     "other": "Прошлое. Согласная + y → ied.",
     "retry": {
      "src": "They carry the shopping home every Friday.",
      "task": "Перепиши с *last Friday* вместо *every Friday*.",
      "answers": [
       "They carried the shopping home last Friday.",
       "Last Friday they carried the shopping home."
      ],
      "why": "*last Friday* → carry → *carried*.",
      "wrong": [
       {
        "a": [
         "They carryed the shopping home last Friday."
        ],
        "why": "Согласная + y → *carried*."
       },
       {
        "a": [
         "They carry the shopping home last Friday."
        ],
        "why": "*last Friday* — прошлое → *carried*."
       }
      ],
      "other": "Прошлое. Согласная + y → ied."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь, как написана каждая форма: -d после -e, -ied после согласной + y, удвоение в коротких словах и на -l.",
   "items": [
    {
     "q": "Три формы написаны правильно. Какая — с ошибкой?",
     "cards": [
      {
       "t": "liked",
       "why": "like + d — верно. Подходит."
      },
      {
       "t": "studied",
       "why": "study → studied — верно. Подходит."
      },
      {
       "t": "stoped",
       "why": "Ошибка: в коротком слове stop удваиваем p → *stopped*. Лишнее.",
       "ok": true
      },
      {
       "t": "played",
       "why": "play + ed — верно. Подходит."
      }
     ],
     "why": "stoped написано неверно: нужно stopped.",
     "retry": {
      "q": "Три формы написаны правильно. Какая — с ошибкой?",
      "cards": [
       {
        "t": "travelled",
        "why": "travel → travelled — верно. Подходит."
       },
       {
        "t": "danced",
        "why": "dance + d — верно. Подходит."
       },
       {
        "t": "enjoied",
        "why": "Ошибка: перед y гласная o → просто -ed: *enjoyed*. Лишнее.",
        "ok": true
       },
       {
        "t": "planned",
        "why": "plan → planned — верно. Подходит."
       }
      ],
      "why": "enjoied написано неверно: нужно enjoyed."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Есть слово прошлого — нужен глагол с -ed. Проверь и написание окончания.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We visited our grandparents last weekend.",
       "ok": true,
       "why": "Всё верно: last weekend → visited.",
       "brief": "visited — верно."
      },
      {
       "s": "Yesterday Ben help his dad in the garden.",
       "ok": false,
       "why": "*Yesterday* — прошлое → Ben *helped* his dad.",
       "brief": "нужно helped."
      },
      {
       "s": "My mum studied Spanish at university.",
       "ok": true,
       "why": "Всё верно: study → studied.",
       "brief": "studied — верно."
      },
      {
       "s": "The plane landed ago two hours.",
       "ok": false,
       "why": "ago — после срока: *two hours ago*.",
       "brief": "нужно two hours ago."
      },
      {
       "s": "They travelled to Paris in 2019.",
       "ok": true,
       "why": "Всё верно: travel → travelled.",
       "brief": "travelled — верно."
      },
      {
       "s": "She closeed the window.",
       "ok": false,
       "why": "На -e — только -d: She *closed* the window.",
       "brief": "нужно closed."
      }
     ],
     "why": "Прошлое — глагол с -ed; на -e — только -d; ago — после срока.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I watched a great film last night.",
        "ok": true,
        "why": "Всё верно: last night → watched.",
        "brief": "watched — верно."
       },
       {
        "s": "Two days ago we play tennis.",
        "ok": false,
        "why": "*Two days ago* — прошлое → we *played* tennis.",
        "brief": "нужно played."
       },
       {
        "s": "The children enjoyed the trip.",
        "ok": true,
        "why": "Всё верно: enjoy + ed.",
        "brief": "enjoyed — верно."
       },
       {
        "s": "He tryed to open the box.",
        "ok": false,
        "why": "Согласная + y → ied: He *tried*.",
        "brief": "нужно tried."
       },
       {
        "s": "We moved to a new flat last year.",
        "ok": true,
        "why": "Всё верно: move + d.",
        "brief": "moved — верно."
       },
       {
        "s": "Dad stoped the car at the shop.",
        "ok": false,
        "why": "Короткое слово stop → удваиваем p: Dad *stopped*.",
        "brief": "нужно stopped."
       }
      ],
      "why": "Прошлое — глагол с -ed; проверь удвоение и y → ied."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Найди глагол. Есть ли слово прошлого? Правильно ли написано окончание?",
   "items": [
    {
     "s": "Last year my uncle move to Australia.",
     "bad": 4,
     "fix": [
      "moved"
     ],
     "opts": [
      "moved",
      "moves",
      "moveed"
     ],
     "why": "*Last year* — прошлое → *moved* (на -e — только -d).",
     "wrong": [
      {
       "a": [
        "moves"
       ],
       "why": "*Last year* — прошлое → *moved*."
      },
      {
       "a": [
        "moveed"
       ],
       "why": "На -e добавляем только -d: *moved*."
      }
     ],
     "pick": {
      "0": "*Last* — на месте: это подсказка прошлого.",
      "1": "*year* — на месте."
     },
     "retry": {
      "s": "My granny cook a big dinner yesterday.",
      "bad": 2,
      "fix": [
       "cooked"
      ],
      "opts": [
       "cooked",
       "cooks",
       "cookd"
      ],
      "why": "*yesterday* — прошлое → *cooked*.",
      "wrong": [
       {
        "a": [
         "cooks"
        ],
        "why": "*yesterday* — прошлое → *cooked*."
       },
       {
        "a": [
         "cookd"
        ],
        "why": "Окончание — -ed: *cooked*."
       }
      ],
      "pick": {
       "6": "*yesterday* — на месте: это подсказка прошлого."
      }
     }
    },
    {
     "s": "We carryed the boxes upstairs.",
     "bad": 1,
     "fix": [
      "carried"
     ],
     "opts": [
      "carried",
      "carryd",
      "carry"
     ],
     "why": "Согласная + y → *carried*.",
     "wrong": [
      {
       "a": [
        "carryd"
       ],
       "why": "Согласная + y → y меняем на i и добавляем -ed: *carried*."
      },
      {
       "a": [
        "carry"
       ],
       "why": "Речь о прошлом → *carried*."
      }
     ],
     "retry": {
      "s": "They traveled around Italy by train.",
      "bad": 1,
      "fix": [
       "travelled"
      ],
      "opts": [
       "travelled",
       "travelt",
       "travel"
      ],
      "why": "На -l удваиваем l: *travelled*.",
      "wrong": [
       {
        "a": [
         "travelt"
        ],
        "why": "Окончание прошлого — -ed: *travelled*."
       },
       {
        "a": [
         "travel"
        ],
        "why": "Речь о прошлом → *travelled*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + глагол с -ed + что / где + когда. ago — после срока: two years ago.",
   "items": [
    {
     "ru": "Мы ездили в Лондон три года назад.",
     "words": [
      "we",
      "travelled",
      "to",
      "London",
      "three",
      "years",
      "ago"
     ],
     "answer": "We travelled to London three years ago.",
     "alt": [
      "Three years ago we travelled to London."
     ],
     "extra": [
      "travel"
     ],
     "extraWhy": {
      "travel": "*three years ago* — прошлое → *travelled*."
     },
     "why": "We *travelled* to London three years ago — ago после срока.",
     "wrong": [
      {
       "a": "we travelled to London ago three years",
       "why": "ago стоит после срока: *three years ago*."
      }
     ],
     "other": "Порядок: We + travelled + to London + three years ago.",
     "retry": {
      "ru": "Вчера моя сестра украсила торт.",
      "words": [
       "my",
       "sister",
       "decorated",
       "the",
       "cake",
       "yesterday"
      ],
      "answer": "My sister decorated the cake yesterday.",
      "alt": [
       "Yesterday my sister decorated the cake."
      ],
      "extra": [
       "decorates"
      ],
      "extraWhy": {
       "decorates": "*yesterday* — прошлое → *decorated*."
      },
      "why": "My sister *decorated* the cake yesterday.",
      "other": "Порядок: My sister + decorated + the cake + yesterday."
     }
    }
   ]
  }
 ]
};
