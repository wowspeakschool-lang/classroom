/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-every-each",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Determiners (every / each)",
 "title": "every / each: every student has, each player gets",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "{b:every} и {o:each} — «каждый». После них — существительное *в единственном числе*, и глагол тоже как для одного (has, is, gets). {b:every} — все вместе, без исключения (= all). {o:each} — каждый *по отдельности*, по одному.",
  "table": {
   "head": [
    "",
    "Пример",
    "Смысл"
   ],
   "rows": [
    [
     "{b:every}",
     "{b:Every} student *has* a library card.\nУ каждого ученика есть читательский билет.",
     "все вместе, без исключения\n= *all* the students"
    ],
    [
     "{o:each}",
     "The doctor checked {o:each} climber.\nВрач осмотрел каждого альпиниста.",
     "каждого по отдельности, по одному"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что идёт после",
    "head": [
     "",
     "Существительное",
     "Глагол"
    ],
    "rows": [
     [
      "{b:every}\n{o:each}",
      "student, tent, team\n(*одно*)",
      "{b:has, is, was, gets}\nEvery tent {b:is} wet.\nКаждая палатка мокрая."
     ],
     [
      "{p:all} the",
      "student{p:s}, tent{p:s}, team{p:s}\n(*много*)",
      "{p:have, are, were, get}\nAll the tents {p:are} wet.\nВсе палатки мокрые."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Every students got a medal.",
    "good": "Every student got a medal.",
    "why": "После *every* — ед. ч.: student."
   },
   {
    "bad": "Each team have a flag.",
    "good": "Each team has a flag.",
    "why": "*each team* — одна команда, значит *has*."
   },
   {
    "bad": "All student passed the test.",
    "good": "Every student passed the test.",
    "why": "*all* — с мн. ч. (all students), *every* — с ед. ч."
   }
  ],
  "remember": "{b:every} / {o:each} + *одно* существительное + глагол *как для одного*: Every student {b:has} …, Each tent {b:is} …",
  "note": "По-русски «все ученики» — много, а по-английски every student — *один*: поэтому has, а не have.",
  "examples": [
   {
    "en": "Every member of the expedition has a special job.",
    "ru": "У каждого участника экспедиции есть особая обязанность."
   },
   {
    "en": "Each student got a map and a compass.",
    "ru": "Каждый ученик получил карту и компас."
   },
   {
    "en": "The coach talked to each player before the match.",
    "ru": "Тренер поговорил с каждым игроком перед матчем."
   },
   {
    "en": "Every tent in the camp was wet after the storm.",
    "ru": "После бури все палатки в лагере были мокрыми."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Одно или много?",
   "hint": "После *every* и *each* — существительное в ед. ч. (student, tent), и глагол тоже как для одного: has, is, gets.",
   "items": [
    {
     "q": "Every ___ of the expedition has a special job.",
     "opts": [
      {
       "t": "member",
       "ok": true,
       "why": "После *every* — существительное в ед. ч.: *every member*."
      },
      {
       "t": "members",
       "why": "После *every* множественное число не ставят. Нужно *every member* — «каждый участник»."
      }
     ],
     "retry": {
      "q": "Each ___ got a map and a compass.",
      "opts": [
       {
        "t": "student",
        "ok": true,
        "why": "После *each* — существительное в ед. ч.: *each student*."
       },
       {
        "t": "students",
        "why": "После *each* множественное число не ставят. Нужно *each student* — «каждый ученик»."
       }
      ]
     }
    },
    {
     "q": "Each tent ___ two sleeping bags in it.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "*each tent* — одна палатка, значит глагол как для одного: *has*."
      },
      {
       "t": "have",
       "why": "По-русски «в каждой палатке» звучит как будто много, но *each tent* — одна палатка: *has*."
      }
     ],
     "retry": {
      "q": "Every climber ___ a helmet.",
      "opts": [
       {
        "t": "wears",
        "ok": true,
        "why": "*every climber* — один альпинист, значит глагол с -s: *wears*."
       },
       {
        "t": "wear",
        "why": "*every climber* — это «каждый альпинист», один: глагол как для he — *wears*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Летний лагерь",
   "hint": "После *every* / *each* + существительное глагол как для одного: has, is, gets.",
   "items": [
    {
     "task": "Нажми на глаголы, которые стоят сразу после *every* / *each* + существительное.",
     "text": "Our school has a challenge camp in July. Every student gets a backpack. Each backpack has a torch and a first-aid kit. All the students sleep in tents. Each tent is near the lake.",
     "ok": [
      10,
      15,
      30
     ],
     "notes": {
      "2": "Этот *has* стоит после our school, а не после every / each.",
      "25": "Здесь *All the students* — много, поэтому sleep без -s. Это не every / each."
     },
     "why": "*Every student gets*, *each backpack has*, *each tent is* — после every / each глагол как для одного.",
     "retry": {
      "task": "Нажми на глаголы, которые стоят сразу после *every* / *each* + существительное.",
      "text": "The climbers start early. Every climber carries a rope. Each rope is twenty metres long. All the guides know the mountain well. Each guide has a radio.",
      "ok": [
       6,
       11,
       24
      ],
      "notes": {
       "2": "*The climbers start* — много альпинистов, every / each тут нет.",
       "18": "*All the guides know* — много, поэтому know без -s. Это не every / each."
      },
      "why": "*Every climber carries*, *each rope is*, *each guide has* — после every / each глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "*every* / *each* + существительное = один человек или предмет. Глагол как для he / she / it.",
   "items": [
    {
     "q": "Every member of the team ___ (know) first aid.",
     "answers": [
      "knows"
     ],
     "why": "*every member* — один человек: *knows*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "После *every member* глагол как для одного: *knows* (с -s)."
      }
     ],
     "other": "Глагол как для he: добавь -s.",
     "retry": {
      "q": "Each player ___ (get) a medal at the end.",
      "answers": [
       "gets"
      ],
      "why": "*each player* — один игрок: *gets*.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "После *each player* глагол как для одного: *gets* (с -s)."
       }
      ],
      "other": "Глагол как для he: добавь -s."
     }
    },
    {
     "q": "Each group ___ (have) its own guide.",
     "answers": [
      "has"
     ],
     "why": "*each group* — одна группа: *has*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*each group* — одна группа, поэтому не have, а *has*."
      }
     ],
     "other": "have для одного — это has.",
     "retry": {
      "q": "Every room in the hostel ___ (be) clean and warm.",
      "answers": [
       "is"
      ],
      "why": "*every room* — одна комната: *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*every room* — одна комната, поэтому не are, а *is*."
       }
      ],
      "other": "be для одного в настоящем — это is."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Все вместе или по одному?",
   "hint": "*every* — все вместе, без исключения (= all). *each* — каждый по отдельности: по одному, по очереди, у каждого своё.",
   "items": [
    {
     "cols": [
      "Все вместе (= all)",
      "Каждый по отдельности"
     ],
     "cards": [
      {
       "t": "Every student in our school has a library card.",
       "c": 0,
       "why": "У всех учеников без исключения — *every* = all students."
      },
      {
       "t": "The doctor checked each climber one by one.",
       "c": 1,
       "why": "*one by one* — по одному: *each*."
      },
      {
       "t": "Every room in this hotel has Wi-Fi.",
       "c": 0,
       "why": "Во всех комнатах — *every* = all rooms."
      },
      {
       "t": "Each child got a different task.",
       "c": 1,
       "why": "У каждого своё, разное задание — *each*."
      },
      {
       "t": "Every member of our team is from Scotland.",
       "c": 0,
       "why": "Все члены команды — *every* = all members."
      },
      {
       "t": "The guide spoke to each tourist in turn.",
       "c": 1,
       "why": "*in turn* — по очереди: *each*."
      }
     ],
     "why": "*every* — про всю группу целиком; *each* — про каждого отдельно.",
     "retry": {
      "cols": [
       "Все вместе (= all)",
       "Каждый по отдельности"
      ],
      "cards": [
       {
        "t": "Every boy in my class likes football.",
        "c": 0,
        "why": "Все мальчики — *every* = all boys."
       },
       {
        "t": "The teacher marked each test separately.",
        "c": 1,
        "why": "*separately* — отдельно: *each*."
       },
       {
        "t": "Every shop in the village closes at six.",
        "c": 0,
        "why": "Все магазины — *every* = all shops."
       },
       {
        "t": "Each runner has a different number.",
        "c": 1,
        "why": "У каждого свой номер — *each*."
       },
       {
        "t": "Every tent in the camp was wet after the storm.",
        "c": 0,
        "why": "Все палатки — *every* = all tents."
       },
       {
        "t": "The judge looked at each painting one by one.",
        "c": 1,
        "why": "*one by one* — по одной: *each*."
       }
      ],
      "why": "*every* — про всю группу целиком; *each* — про каждого отдельно."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед походом",
   "hint": "После *every* / *each* — ед. ч. и глагол как для одного. *all* — с мн. ч.",
   "items": [
    {
     "names": [
      "Mr Grant",
      "Lucy"
     ],
     "scene": "Мистер Грант, руководитель похода, проверяет, всё ли готово. Люси ему помогает.",
     "lines": [
      {
       "who": 0,
       "t": "Lucy, ___ needs a sleeping bag.",
       "opts": [
        {
         "t": "every student",
         "ok": true,
         "why": "*every student* — ед. ч., и глагол *needs* с -s — всё сходится."
        },
        {
         "t": "every students",
         "why": "После *every* — ед. ч.: *every student*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No problem. Each bag ___ a name on it.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "*each bag* — одна сумка: *has*."
        },
        {
         "t": "have",
         "why": "*each bag* — одна сумка, поэтому не have, а *has*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. Do ___ have their maps?",
       "opts": [
        {
         "t": "all the students",
         "ok": true,
         "why": "Вопрос начинается с *Do* — значит, речь о многих: *all the students*."
        },
        {
         "t": "every student",
         "why": "С *every student* был бы вопрос *Does* every student have…? А здесь *Do* — значит, много: *all the students*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. I gave a map to ___ in turn.",
       "opts": [
        {
         "t": "each student",
         "ok": true,
         "why": "*each student* — каждому по очереди, ед. ч."
        },
        {
         "t": "each students",
         "why": "После *each* — ед. ч.: *each student*."
        }
       ]
      }
     ],
     "why": "*every* / *each* + ед. ч. + глагол как для одного; *all the* + мн. ч.",
     "retry": {
      "names": [
       "Coach",
       "Sam"
      ],
      "scene": "Тренер готовит команду к соревнованиям по ориентированию. Сэм — капитан.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, ___ needs a compass.",
        "opts": [
         {
          "t": "every runner",
          "ok": true,
          "why": "*every runner* — ед. ч., и глагол *needs* с -s — всё сходится."
         },
         {
          "t": "every runners",
          "why": "После *every* — ед. ч.: *every runner*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Each compass ___ in a red box.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*each compass* — один компас: *is*."
         },
         {
          "t": "are",
          "why": "*each compass* — один компас, поэтому не are, а *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. Do ___ know the rules?",
        "opts": [
         {
          "t": "all the runners",
          "ok": true,
          "why": "Вопрос начинается с *Do* — значит, речь о многих: *all the runners*."
         },
         {
          "t": "every runner",
          "why": "С *every runner* был бы вопрос *Does* every runner know…? А здесь *Do* — значит, много: *all the runners*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I explained them to ___ one by one.",
        "opts": [
         {
          "t": "each runner",
          "ok": true,
          "why": "*each runner* — каждому по одному, ед. ч."
         },
         {
          "t": "each runners",
          "why": "После *each* — ед. ч.: *each runner*."
         }
        ]
       }
      ],
      "why": "*every* / *each* + ед. ч. + глагол как для одного; *all the* + мн. ч."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с every",
   "hint": "*all the* + мн. ч. → *every* + ед. ч. Глагол тоже меняется: have → has, are → is, were → was.",
   "items": [
    {
     "src": "All the students have a library card.",
     "task": "Скажи то же с every: Every …",
     "answers": [
      "Every student has a library card."
     ],
     "why": "*all the students* = *every student*: ед. ч., и *have* → *has*.",
     "wrong": [
      {
       "a": [
        "Every students have a library card.",
        "Every student have a library card."
       ],
       "why": "После *every* — ед. ч. (student) и глагол как для одного (*has*)."
      },
      {
       "a": [
        "Every students has a library card."
       ],
       "why": "После *every* — ед. ч.: student, без -s."
      }
     ],
     "other": "Every + student + has …",
     "retry": {
      "src": "All the rooms in the hotel have a balcony.",
      "task": "Скажи то же с every: Every …",
      "answers": [
       "Every room in the hotel has a balcony."
      ],
      "why": "*all the rooms* = *every room*: ед. ч., и *have* → *has*.",
      "wrong": [
       {
        "a": [
         "Every rooms in the hotel have a balcony.",
         "Every room in the hotel have a balcony."
        ],
        "why": "После *every* — ед. ч. (room) и глагол как для одного (*has*)."
       },
       {
        "a": [
         "Every rooms in the hotel has a balcony."
        ],
        "why": "После *every* — ед. ч.: room, без -s."
       }
      ],
      "other": "Every + room + in the hotel + has …"
     }
    },
    {
     "src": "All the climbers were tired.",
     "task": "Скажи то же с every: Every …",
     "answers": [
      "Every climber was tired."
     ],
     "why": "*all the climbers* = *every climber*: ед. ч., и *were* → *was*.",
     "wrong": [
      {
       "a": [
        "Every climbers were tired.",
        "Every climber were tired."
       ],
       "why": "После *every* — ед. ч. (climber) и *was*."
      },
      {
       "a": [
        "Every climbers was tired."
       ],
       "why": "После *every* — ед. ч.: climber, без -s."
      }
     ],
     "other": "Every + climber + was …",
     "retry": {
      "src": "All the tents are wet.",
      "task": "Скажи то же с every: Every …",
      "answers": [
       "Every tent is wet."
      ],
      "why": "*all the tents* = *every tent*: ед. ч., и *are* → *is*.",
      "wrong": [
       {
        "a": [
         "Every tents are wet.",
         "Every tent are wet."
        ],
        "why": "После *every* — ед. ч. (tent) и *is*."
       },
       {
        "a": [
         "Every tents is wet."
        ],
        "why": "После *every* — ед. ч.: tent, без -s."
       }
      ],
      "other": "Every + tent + is …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *every* и *each* — существительное в ед. ч. (student, tent), и глагол тоже как для одного: has, is, gets.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "every climbers",
       "ok": true,
       "why": "После *every* — ед. ч.: every climber. Эта карточка лишняя."
      },
      {
       "t": "every student",
       "why": "every + ед. ч. — верно."
      },
      {
       "t": "each tent",
       "why": "each + ед. ч. — верно."
      },
      {
       "t": "each team",
       "why": "each + ед. ч. — верно."
      },
      {
       "t": "all the maps",
       "why": "all the + мн. ч. — верно."
      }
     ],
     "why": "*every* / *each* — с ед. ч., *all the* — с мн. ч.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "each players",
        "ok": true,
        "why": "После *each* — ед. ч.: each player. Эта карточка лишняя."
       },
       {
        "t": "each runner",
        "why": "each + ед. ч. — верно."
       },
       {
        "t": "every guide",
        "why": "every + ед. ч. — верно."
       },
       {
        "t": "every room",
        "why": "every + ед. ч. — верно."
       },
       {
        "t": "all the boats",
        "why": "all the + мн. ч. — верно."
       }
      ],
      "why": "*every* / *each* — с ед. ч., *all the* — с мн. ч."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После *every* / *each* — ед. ч. и глагол как для одного. Одно слово лишнее.",
   "items": [
    {
     "ru": "В каждой комнате этого отеля есть вид на горы.",
     "words": [
      "every",
      "room",
      "in",
      "this",
      "hotel",
      "has",
      "a",
      "view",
      "of",
      "the",
      "mountains"
     ],
     "extra": [
      "have"
     ],
     "answer": "Every room in this hotel has a view of the mountains.",
     "why": "*every room* — одна комната, значит *has*.",
     "extraWhy": {
      "have": "*every room* — одна комната, глагол как для одного: *has*, а не have."
     },
     "wrong": [
      {
       "a": "Every room in this hotel have a view of the mountains.",
       "why": "*every room* — одна комната: *has*."
      }
     ],
     "other": "Начни с Every room in this hotel, потом has a view of the mountains.",
     "retry": {
      "ru": "У каждой команды есть свой флаг.",
      "words": [
       "each",
       "team",
       "has",
       "its",
       "own",
       "flag"
      ],
      "extra": [
       "have"
      ],
      "answer": "Each team has its own flag.",
      "why": "*each team* — одна команда, значит *has*.",
      "extraWhy": {
       "have": "*each team* — одна команда, глагол как для одного: *has*, а не have."
      },
      "wrong": [
       {
        "a": "Each team have its own flag.",
        "why": "*each team* — одна команда: *has*."
       }
      ],
      "other": "Начни с Each team, потом has its own flag."
     }
    },
    {
     "ru": "Тренер поговорил с каждым игроком по отдельности.",
     "words": [
      "the",
      "coach",
      "talked",
      "to",
      "each",
      "player",
      "separately"
     ],
     "extra": [
      "players"
     ],
     "answer": "The coach talked to each player separately.",
     "alt": [
      "The coach talked separately to each player."
     ],
     "why": "*each player* — каждый игрок по отдельности, ед. ч.",
     "extraWhy": {
      "players": "После *each* — ед. ч.: *each player*."
     },
     "wrong": [],
     "other": "Начни с The coach talked to, потом each player, в конце separately.",
     "retry": {
      "ru": "Врач осмотрел каждого альпиниста по одному.",
      "words": [
       "the",
       "doctor",
       "checked",
       "each",
       "climber",
       "one",
       "by",
       "one"
      ],
      "extra": [
       "climbers"
      ],
      "answer": "The doctor checked each climber one by one.",
      "why": "*each climber* — каждого по одному, ед. ч.",
      "extraWhy": {
       "climbers": "После *each* — ед. ч.: *each climber*."
      },
      "wrong": [],
      "other": "Начни с The doctor checked, потом each climber, в конце one by one."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: после *every* / *each* — ед. ч. и глагол как для одного; *all* — с мн. ч.",
   "items": [
    {
     "s": "Every students in our group got a certificate.",
     "bad": 1,
     "fix": [
      "student"
     ],
     "why": "После *every* — ед. ч.: *every student*.",
     "wrong": [],
     "pick": {
      "5": "*got* на месте: в прошедшем времени форма одна. Ошибка — в существительном после every."
     },
     "retry": {
      "s": "Each players has a number on his shirt.",
      "bad": 1,
      "fix": [
       "player"
      ],
      "why": "После *each* — ед. ч.: *each player*.",
      "wrong": [],
      "pick": {
       "2": "*has* на месте: each player — один. Ошибка — в существительном после each."
      }
     }
    },
    {
     "s": "Each team have a tent and a stove.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "*each team* — одна команда: *has*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Здесь нужен глагол «иметь»: *has*."
      }
     ],
     "pick": {
      "1": "*team* на месте: после each — ед. ч. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Every guide know the mountains very well.",
      "bad": 2,
      "fix": [
       "knows"
      ],
      "why": "*every guide* — один гид: *knows*.",
      "wrong": [
       {
        "a": [
         "knowes"
        ],
        "why": "Правильное написание — *knows*: к know просто добавляем -s."
       }
      ],
      "pick": {
       "1": "*guide* на месте: после every — ед. ч. Ошибка — в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*every* / *each* + ед. ч. + глагол как для одного. *every* — все вместе, *each* — по отдельности.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Every student in our class has a phone.",
       "ok": true,
       "why": "Всё верно: every + ед. ч. (student) + has.",
       "brief": "every + ед. ч. + has."
      },
      {
       "s": "Each climbers carried a rope.",
       "ok": false,
       "why": "После *each* — ед. ч.: Each *climber* carried a rope.",
       "brief": "each + ед. ч.: climber."
      },
      {
       "s": "All the guides were ready.",
       "ok": true,
       "why": "Всё верно: all the + мн. ч. (guides) + were.",
       "brief": "all the + мн. ч."
      },
      {
       "s": "Every tent have a lamp.",
       "ok": false,
       "why": "*every tent* — одна палатка: Every tent *has* a lamp.",
       "brief": "every tent → has."
      },
      {
       "s": "The teacher spoke to each pupil one by one.",
       "ok": true,
       "why": "Всё верно: each + ед. ч., по одному.",
       "brief": "each — по одному."
      },
      {
       "s": "Each runner are ready.",
       "ok": false,
       "why": "*each runner* — один бегун: Each runner *is* ready.",
       "brief": "each runner → is."
      }
     ],
     "why": "После *every* / *each* — ед. ч. и глагол как для одного; *all the* — мн. ч.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Every room in the hostel has a shower.",
        "ok": true,
        "why": "Всё верно: every + ед. ч. (room) + has.",
        "brief": "every + ед. ч. + has."
       },
       {
        "s": "Every members of the club got a badge.",
        "ok": false,
        "why": "После *every* — ед. ч.: Every *member* of the club got a badge.",
        "brief": "every + ед. ч.: member."
       },
       {
        "s": "All the boats are in the water.",
        "ok": true,
        "why": "Всё верно: all the + мн. ч. (boats) + are.",
        "brief": "all the + мн. ч."
       },
       {
        "s": "Each group have a leader.",
        "ok": false,
        "why": "*each group* — одна группа: Each group *has* a leader.",
        "brief": "each group → has."
       },
       {
        "s": "The nurse checked each child separately.",
        "ok": true,
        "why": "Всё верно: each + ед. ч., по отдельности.",
        "brief": "each — по отдельности."
       },
       {
        "s": "Every bag are heavy.",
        "ok": false,
        "why": "*every bag* — одна сумка: Every bag *is* heavy.",
        "brief": "every bag → is."
       }
      ],
      "why": "После *every* / *each* — ед. ч. и глагол как для одного; *all the* — мн. ч."
     }
    }
   ]
  }
 ]
};
