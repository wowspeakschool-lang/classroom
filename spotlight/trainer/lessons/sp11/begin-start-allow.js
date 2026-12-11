/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "begin, start, continue; allow, advise, require",
 "memo": {
  "rule": "Здесь смысл *не меняется* — меняется только *построение* предложения.",
  "table": {
   "title": "begin, start, continue, intend",
   "head": [
    "",
    "{b:to} + глагол",
    "{o:-ing}"
   ],
   "rows": [
    [
     "{g:Обычно}\nоба верно",
     "It started {b:to rain}.\nПошёл дождь.",
     "It started {o:raining}.\nПошёл дождь."
    ],
    [
     "{r:После is / was …-ing}",
     "It's starting {b:to rain}.\nНачинается дождь.",
     "{r:нельзя} — два -ing подряд"
    ]
   ]
  },
  "tables": [
   {
    "title": "advise, allow, encourage, permit, require",
    "head": [
     "",
     "Пример",
     "Что после"
    ],
    "rows": [
     [
      "{g:Есть «кого»}",
      "They allow {g:us} {b:to use} the gym.\nНам разрешают пользоваться спортзалом.",
      "кого + {b:to} + глагол"
     ],
     [
      "{r:Нет «кого»}",
      "They don't allow {o:using} phones.\nПользоваться телефонами не разрешают.",
      "сразу\n{o:-ing}"
     ],
     [
      "{p:be allowed}\n{p:be required}…",
      "We are allowed {b:to use} the gym.\nНам можно пользоваться спортзалом.",
      "только {b:to}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "They don't allow to use phones in class.",
    "good": "They don't allow us to use phones in class.",
    "why": "*to* — только когда есть «кого». Без «кого» — *allow using*."
   },
   {
    "bad": "We are allowed using the gym after school.",
    "good": "We are allowed to use the gym after school.",
    "why": "*are allowed, are required* — только *to*."
   },
   {
    "bad": "The baby is beginning crying.",
    "good": "The baby is beginning to cry.",
    "why": "Два *-ing* подряд не ставят."
   }
  ],
  "remember": "Есть *кого* — {b:to}. Нет *кого* — {o:-ing}. *be allowed / be required / be permitted / be advised / be encouraged* — только {b:to}.",
  "note": "*begin, start, continue, intend* + to или -ing значат одно и то же: She continued {b:to work} = She continued {o:working}.",
  "examples": [
   {
    "en": "The neighbours started arguing again. = The neighbours started to argue again.",
    "ru": "Соседи снова начали ругаться."
   },
   {
    "en": "Look! It's beginning to snow.",
    "ru": "Смотри! Начинается снег."
   },
   {
    "en": "The law requires drivers to wear seat belts.",
    "ru": "Закон требует, чтобы водители пристёгивались."
   },
   {
    "en": "The museum doesn't permit taking photos.",
    "ru": "В музее не разрешается фотографировать."
   },
   {
    "en": "Visitors are required to show their tickets.",
    "ru": "Посетители обязаны показывать билеты."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После *is / was …-ing* — только to. После allow, advise, encourage: есть «кого» — to, нет — -ing. *be allowed, be required* — только to.",
   "items": [
    {
     "q": "Look at those dark clouds! It's starting ___.",
     "opts": [
      {
       "t": "to rain",
       "ok": true,
       "why": "*is starting* уже с -ing, второй -ing не ставят: starting *to rain*."
      },
      {
       "t": "raining",
       "why": "Два -ing подряд (starting raining) не ставят. Нужно *starting to rain*."
      },
      {
       "t": "rain",
       "why": "После start нужно *to* + глагол или *-ing*. Здесь — *to rain*."
      }
     ],
     "retry": {
      "q": "Shh! The film is beginning ___ interesting.",
      "opts": [
       {
        "t": "to get",
        "ok": true,
        "why": "*is beginning* уже с -ing, второй -ing не ставят: beginning *to get*."
       },
       {
        "t": "getting",
        "why": "Два -ing подряд (beginning getting) не ставят. Нужно *beginning to get*."
       },
       {
        "t": "get",
        "why": "После begin нужно *to* + глагол или *-ing*. Здесь — *to get*."
       }
      ]
     }
    },
    {
     "q": "Our school doesn't allow ___ phones during lessons.",
     "opts": [
      {
       "t": "using",
       "ok": true,
       "why": "После allow нет «кого» — значит *-ing*: allow *using*."
      },
      {
       "t": "to use",
       "why": "*allow to use* — так нельзя: *to* ставят, только когда есть «кого» (allow *us* to use). Без «кого» — *using*."
      },
      {
       "t": "use",
       "why": "После allow нужен *-ing* или «кого» + *to*. Здесь — *using*."
      }
     ],
     "retry": {
      "q": "The library doesn't permit ___ food inside.",
      "opts": [
       {
        "t": "eating",
        "ok": true,
        "why": "После permit нет «кого» — значит *-ing*: permit *eating*."
       },
       {
        "t": "to eat",
        "why": "*permit to eat* — так нельзя: *to* ставят, только когда есть «кого» (permit *people* to eat). Без «кого» — *eating*."
       },
       {
        "t": "eat",
        "why": "После permit нужен *-ing* или «кого» + *to*. Здесь — *eating*."
       }
      ]
     }
    },
    {
     "q": "Visitors to the prison are required ___ their passports.",
     "opts": [
      {
       "t": "to show",
       "ok": true,
       "why": "*are required* — пассив, после него только *to*: required *to show*."
      },
      {
       "t": "showing",
       "why": "После *be required* -ing не ставят — только *to show*."
      },
      {
       "t": "show",
       "why": "После *be required* нужно *to* + глагол: *to show*."
      }
     ],
     "retry": {
      "q": "Students are not allowed ___ the gym without a teacher.",
      "opts": [
       {
        "t": "to use",
        "ok": true,
        "why": "*are allowed* — пассив, после него только *to*: allowed *to use*."
       },
       {
        "t": "using",
        "why": "После *be allowed* -ing не ставят — только *to use*."
       },
       {
        "t": "use",
        "why": "После *be allowed* нужно *to* + глагол: *to use*."
       }
      ]
     }
    },
    {
     "q": "Our coach encourages ___ healthy food.",
     "opts": [
      {
       "t": "us to eat",
       "ok": true,
       "why": "Есть «кого» (us) — дальше *to*: encourages *us to eat*."
      },
      {
       "t": "us eating",
       "why": "Когда есть «кого», дальше ставят *to*: encourages *us to eat*."
      },
      {
       "t": "to eat",
       "why": "*encourages to eat* — так нельзя: *to* ставят после «кого». Нужно *us to eat*."
      }
     ],
     "retry": {
      "q": "My parents advised ___ a summer job.",
      "opts": [
       {
        "t": "me to get",
        "ok": true,
        "why": "Есть «кого» (me) — дальше *to*: advised *me to get*."
       },
       {
        "t": "me getting",
        "why": "Когда есть «кого», дальше ставят *to*: advised *me to get*."
       },
       {
        "t": "to get",
        "why": "*advised to get* — так нельзя: *to* ставят после «кого». Нужно *me to get*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to, -ing или оба?",
   "hint": "begin, start, continue, intend — обычно оба, но после *is / was …-ing* только to. advise, allow, permit…: есть «кого» — to, нет — -ing. Пассив — только to.",
   "items": [
    {
     "cols": [
      "только to",
      "только -ing",
      "и так, и так"
     ],
     "cards": [
      {
       "t": "The teacher advised us … (read) the rules.",
       "c": 0,
       "why": "Есть «кого» (us) — advised us *to read*."
      },
      {
       "t": "The museum doesn't allow … (take) photos.",
       "c": 1,
       "why": "Нет «кого» — allow *taking*."
      },
      {
       "t": "Children under 12 are not permitted … (swim) alone.",
       "c": 0,
       "why": "Пассив *are permitted* — только *to swim*."
      },
      {
       "t": "Tom started … (learn) karate last year.",
       "c": 2,
       "why": "После start — и *to learn*, и *learning*."
      },
      {
       "t": "Lisa continued … (help) at the animal shelter.",
       "c": 2,
       "why": "После continue — и *to help*, и *helping*."
      },
      {
       "t": "It's beginning … (snow).",
       "c": 0,
       "why": "*is beginning* уже с -ing — только *to snow*."
      },
      {
       "t": "The rules don't permit … (cycle) in the park.",
       "c": 1,
       "why": "Нет «кого» — permit *cycling*."
      }
     ],
     "why": "begin, start, continue, intend — оба варианта (кроме *is …-ing*). allow, advise, permit: есть «кого» — to, нет — -ing. Пассив — to.",
     "retry": {
      "cols": [
       "только to",
       "только -ing",
       "и так, и так"
      ],
      "cards": [
       {
        "t": "The police officer advised the boys … (go) home.",
        "c": 0,
        "why": "Есть «кого» (the boys) — advised the boys *to go*."
       },
       {
        "t": "Doctors advise … (drink) plenty of water.",
        "c": 1,
        "why": "Нет «кого» — advise *drinking*."
       },
       {
        "t": "We are required … (wear) a uniform.",
        "c": 0,
        "why": "Пассив *are required* — только *to wear*."
       },
       {
        "t": "I intend … (study) law at university.",
        "c": 2,
        "why": "После intend — и *to study*, и *studying*."
       },
       {
        "t": "The neighbours began … (argue) again.",
        "c": 2,
        "why": "После begin — и *to argue*, и *arguing*."
       },
       {
        "t": "The baby is starting … (cry).",
        "c": 0,
        "why": "*is starting* уже с -ing — только *to cry*."
       },
       {
        "t": "Our school encourages … (recycle) paper.",
        "c": 1,
        "why": "Нет «кого» — encourages *recycling*."
       }
      ],
      "why": "begin, start, continue, intend — оба варианта (кроме *is …-ing*). allow, advise, encourage: есть «кого» — to, нет — -ing. Пассив — to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме. Если подходят обе формы — впиши любую.",
   "hint": "begin, start, continue, intend — можно и to, и -ing, но не два -ing подряд. allow, permit без «кого» — -ing.",
   "items": [
    {
     "q": "When the bell rang, the students continued ___ (write) their essays.",
     "answers": [
      "to write",
      "writing"
     ],
     "why": "После continue подходят обе формы, смысл один: *to write* = *writing*.",
     "wrong": [
      {
       "a": [
        "write"
       ],
       "why": "После continue нужно *to* + глагол или *-ing*: to write / writing."
      },
      {
       "a": [
        "wrote"
       ],
       "why": "После continue не ставят прошедшее время: *to write* или *writing*."
      }
     ],
     "other": "После continue — to + глагол или -ing.",
     "retry": {
      "q": "My sister intends ___ (become) a lawyer.",
      "answers": [
       "to become",
       "becoming"
      ],
      "why": "После intend подходят обе формы, смысл один: *to become* = *becoming*.",
      "wrong": [
       {
        "a": [
         "become"
        ],
        "why": "После intend нужно *to* + глагол или *-ing*: to become / becoming."
       },
       {
        "a": [
         "becomes"
        ],
        "why": "После intend нужно *to* + глагол или *-ing*: to become / becoming."
       }
      ],
      "other": "После intend — to + глагол или -ing."
     }
    },
    {
     "q": "Oh no, it's beginning ___ (get) dark, and we're still in the forest.",
     "answers": [
      "to get"
     ],
     "why": "*is beginning* уже с -ing — второй -ing не ставят: *to get*.",
     "wrong": [
      {
       "a": [
        "getting"
       ],
       "why": "Два -ing подряд (beginning getting) не ставят. Нужно *to get*."
      },
      {
       "a": [
        "get"
       ],
       "why": "После begin нужно *to* + глагол: *to get*."
      }
     ],
     "other": "После is …-ing — только to.",
     "retry": {
      "q": "The water was starting ___ (boil), so I turned off the cooker.",
      "answers": [
       "to boil"
      ],
      "why": "*was starting* уже с -ing — второй -ing не ставят: *to boil*.",
      "wrong": [
       {
        "a": [
         "boiling"
        ],
        "why": "Два -ing подряд (starting boiling) не ставят. Нужно *to boil*."
       },
       {
        "a": [
         "boil"
        ],
        "why": "После start нужно *to* + глагол: *to boil*."
       }
      ],
      "other": "После was …-ing — только to."
     }
    },
    {
     "q": "Our teacher doesn't allow ___ (talk) during tests.",
     "answers": [
      "talking"
     ],
     "why": "После allow нет «кого» — значит *-ing*: allow *talking*.",
     "wrong": [
      {
       "a": [
        "to talk"
       ],
       "why": "*allow to talk* — так нельзя: *to* ставят, только когда есть «кого» (allow *us* to talk). Без «кого» — *talking*."
      },
      {
       "a": [
        "talk"
       ],
       "why": "После allow без «кого» — *-ing*: *talking*."
      }
     ],
     "other": "Нет «кого» — -ing.",
     "retry": {
      "q": "This park doesn't permit ___ (cycle) on the grass.",
      "answers": [
       "cycling"
      ],
      "why": "После permit нет «кого» — значит *-ing*: permit *cycling*.",
      "wrong": [
       {
        "a": [
         "to cycle"
        ],
        "why": "*permit to cycle* — так нельзя: *to* ставят, только когда есть «кого». Без «кого» — *cycling*."
       },
       {
        "a": [
         "cycle"
        ],
        "why": "После permit без «кого» — *-ing*: *cycling*."
       }
      ],
      "other": "Нет «кого» — -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Школьные правила",
   "hint": "Есть «кого» — to; нет — -ing. *be allowed, be permitted* — только to. После *is …-ing* — только to.",
   "items": [
    {
     "names": [
      "Jack",
      "Ms Hill"
     ],
     "scene": "Джек расспрашивает классную руководительницу о правилах новой школы.",
     "lines": [
      {
       "who": 0,
       "t": "Ms Hill, are we allowed ___ our phones at lunch?",
       "opts": [
        {
         "t": "to use",
         "ok": true,
         "why": "*be allowed* — только *to*."
        },
        {
         "t": "using",
         "why": "После *be allowed* -ing не ставят: *allowed to use*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, Jack. The school rules don't allow ___ phones anywhere in the building.",
       "opts": [
        {
         "t": "using",
         "ok": true,
         "why": "Нет «кого» — *-ing*: allow using."
        },
        {
         "t": "to use",
         "why": "*allow to use* без «кого» нельзя. Без «кого» — *allow using*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But my parents encourage ___ them if there's a problem.",
       "opts": [
        {
         "t": "me to call",
         "ok": true,
         "why": "Есть «кого» (me) — дальше *to*."
        },
        {
         "t": "me calling",
         "why": "Когда есть «кого», дальше ставят *to*: encourage *me to call*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then you can call them from the office. Students are permitted ___ the office phone.",
       "opts": [
        {
         "t": "to use",
         "ok": true,
         "why": "*be permitted* — только *to*."
        },
        {
         "t": "using",
         "why": "После *be permitted* -ing не ставят: *permitted to use*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great, thanks! Oh look, it's starting ___. I hope it stops before football.",
       "opts": [
        {
         "t": "to rain",
         "ok": true,
         "why": "*is starting* уже с -ing — второй -ing не ставят: *to rain*."
        },
        {
         "t": "raining",
         "why": "Два -ing подряд (starting raining) не ставят: *starting to rain*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me too. Don't forget your coat!"
      }
     ],
     "why": "*be allowed / be permitted* — to; без «кого» — -ing; с «кого» — to; после *is …-ing* — только to.",
     "retry": {
      "names": [
       "Dan",
       "Ms Moore"
      ],
      "scene": "Дэн пришёл в бассейн и спрашивает спасателя о правилах.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me, are children allowed ___ in the big pool?",
        "opts": [
         {
          "t": "to swim",
          "ok": true,
          "why": "*be allowed* — только *to*."
         },
         {
          "t": "swimming",
          "why": "После *be allowed* -ing не ставят: *allowed to swim*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Only with an adult. The rules don't permit ___ alone under the age of twelve.",
        "opts": [
         {
          "t": "swimming",
          "ok": true,
          "why": "Нет «кого» — *-ing*: permit swimming."
         },
         {
          "t": "to swim",
          "why": "*permit to swim* без «кого» нельзя. Без «кого» — *permit swimming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My dad's here. He always encourages ___ new things.",
        "opts": [
         {
          "t": "me to try",
          "ok": true,
          "why": "Есть «кого» (me) — дальше *to*."
         },
         {
          "t": "me trying",
          "why": "Когда есть «кого», дальше ставят *to*: encourages *me to try*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great. But all swimmers are required ___ a swimming cap.",
        "opts": [
         {
          "t": "to wear",
          "ok": true,
          "why": "*be required* — только *to*."
         },
         {
          "t": "wearing",
          "why": "После *be required* -ing не ставят: *required to wear*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! I'm starting ___ I left mine at home.",
        "opts": [
         {
          "t": "to think",
          "ok": true,
          "why": "*am starting* уже с -ing — второй -ing не ставят: *to think*."
         },
         {
          "t": "thinking",
          "why": "Два -ing подряд (starting thinking) не ставят: *starting to think*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry, you can buy one at the desk."
       }
      ],
      "why": "*be allowed / be required* — to; без «кого» — -ing; с «кого» — to; после *am …-ing* — только to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "hint": "В пассиве (are allowed, are required) — только *to*. Без «кого» — *-ing*. После start, continue можно -ing вместо to.",
   "items": [
    {
     "src": "The school allows students to use the library after lessons.",
     "task": "Перепиши в пассиве, начни так: Students are allowed …",
     "answers": [
      "Students are allowed to use the library after lessons."
     ],
     "why": "В пассиве — только *to*: are allowed *to use*.",
     "wrong": [
      {
       "a": [
        "Students are allowed using the library after lessons."
       ],
       "why": "После *are allowed* -ing не ставят: *to use*."
      }
     ],
     "other": "Начни так: Students are allowed … — дальше to + глагол.",
     "retry": {
      "src": "The law requires drivers to wear seat belts.",
      "task": "Перепиши в пассиве, начни так: Drivers are required …",
      "answers": [
       "Drivers are required to wear seat belts."
      ],
      "why": "В пассиве — только *to*: are required *to wear*.",
      "wrong": [
       {
        "a": [
         "Drivers are required wearing seat belts."
        ],
        "why": "После *are required* -ing не ставят: *to wear*."
       }
      ],
      "other": "Начни так: Drivers are required … — дальше to + глагол."
     }
    },
    {
     "src": "They don't permit people to smoke in the building.",
     "task": "Перепиши без people, начни так: They don't permit …",
     "answers": [
      "They don't permit smoking in the building.",
      "They do not permit smoking in the building."
     ],
     "why": "Нет «кого» — *-ing*: permit *smoking*.",
     "wrong": [
      {
       "a": [
        "They don't permit to smoke in the building."
       ],
       "why": "*permit to smoke* без «кого» нельзя. Без «кого» — *smoking*."
      }
     ],
     "other": "Начни так: They don't permit … и поставь глагол в форму -ing.",
     "retry": {
      "src": "The museum doesn't allow visitors to take photos.",
      "task": "Перепиши без visitors, начни так: The museum doesn't allow …",
      "answers": [
       "The museum doesn't allow taking photos.",
       "The museum does not allow taking photos."
      ],
      "why": "Нет «кого» — *-ing*: allow *taking*.",
      "wrong": [
       {
        "a": [
         "The museum doesn't allow to take photos."
        ],
        "why": "*allow to take* без «кого» нельзя. Без «кого» — *taking*."
       }
      ],
      "other": "Начни так: The museum doesn't allow … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "She started to cry.",
     "task": "Перепиши с -ing, смысл тот же: She started …",
     "answers": [
      "She started crying."
     ],
     "why": "После start можно и to, и -ing — смысл один: started *crying*.",
     "wrong": [
      {
       "a": [
        "She started cry."
       ],
       "why": "После start нужно *-ing* (или to): started *crying*."
      }
     ],
     "other": "Начни так: She started … и поставь глагол в форму -ing.",
     "retry": {
      "src": "They continued to talk after the film.",
      "task": "Перепиши с -ing, смысл тот же: They continued …",
      "answers": [
       "They continued talking after the film."
      ],
      "why": "После continue можно и to, и -ing — смысл один: continued *talking*.",
      "wrong": [
       {
        "a": [
         "They continued talk after the film."
        ],
        "why": "После continue нужно *-ing* (или to): continued *talking*."
       }
      ],
      "other": "Начни так: They continued … и поставь глагол в форму -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини предложение с переводом",
   "hint": "Есть «кого» — to; нет — -ing. *are allowed / are required* — нам можно / мы обязаны.",
   "items": [
    {
     "pairs": [
      {
       "l": "They allow us to use the gym.",
       "r": "Нам разрешают пользоваться спортзалом.",
       "why": "*allow us to* — разрешают *нам*."
      },
      {
       "l": "They don't allow using the gym.",
       "r": "Пользоваться спортзалом не разрешают.",
       "why": "*allow using* — без «кого»: вообще не разрешают."
      },
      {
       "l": "We are required to wear a uniform.",
       "r": "Мы обязаны носить форму.",
       "why": "*are required to* — обязаны."
      },
      {
       "l": "The coach encouraged me to try again.",
       "r": "Тренер подбодрил меня попробовать ещё раз.",
       "why": "*encouraged me to* — подбодрил меня."
      },
      {
       "l": "The doctor advised me to rest.",
       "r": "Врач посоветовал мне отдохнуть.",
       "why": "*advised me to* — посоветовал мне."
      },
      {
       "l": "It's starting to snow.",
       "r": "Начинается снег.",
       "why": "*is starting to* — начинается."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The rules permit us to leave early.",
        "r": "Правила разрешают нам уйти пораньше.",
        "why": "*permit us to* — разрешают *нам*."
       },
       {
        "l": "The rules don't permit leaving early.",
        "r": "Уходить пораньше правила не разрешают.",
        "why": "*permit leaving* — без «кого»: вообще не разрешают."
       },
       {
        "l": "We are allowed to bring snacks.",
        "r": "Нам можно приносить перекус.",
        "why": "*are allowed to* — нам можно."
       },
       {
        "l": "Mum encouraged me to join the club.",
        "r": "Мама подтолкнула меня вступить в клуб.",
        "why": "*encouraged me to* — подтолкнула меня."
       },
       {
        "l": "The teacher advised us to check our answers.",
        "r": "Учитель посоветовал нам проверить ответы.",
        "why": "*advised us to* — посоветовал нам."
       },
       {
        "l": "The leaves are beginning to fall.",
        "r": "Листья начинают опадать.",
        "why": "*are beginning to* — начинают."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "*be required / be allowed / be permitted* — только to. Без «кого» после allow — -ing. После *is …-ing* — только to.",
   "items": [
    {
     "task": "В тексте две ошибки в форме глагола. Нажми на эти глаголы.",
     "text": "Our school has strict rules. Students are required wearing a uniform. Teachers don't allow using phones in class, but they encourage us to bring books. Last week it started to rain during PE, and we were allowed staying inside.",
     "ok": [
      8,
      37
     ],
     "notes": {
      "14": "*don't allow using* — верно: «кого» нет, значит -ing.",
      "23": "*encourage us to bring* — верно: есть «кого» (us), значит to.",
      "30": "*started to rain* — верно (можно и started raining)."
     },
     "why": "Ошибки: *are required wearing* → are required *to wear*; *were allowed staying* → were allowed *to stay*. В пассиве — только to.",
     "retry": {
      "task": "В тексте две ошибки в форме глагола. Нажми на эти глаголы.",
      "text": "The new swimming pool opened last month. Swimmers are permitted to use it every day. The rules don't allow to run near the water. Children under eight are required to have an adult with them. When it's beginning getting dark, the pool closes.",
      "ok": [
       20,
       38
      ],
      "notes": {
       "11": "*are permitted to use* — верно: в пассиве только to.",
       "30": "*are required to have* — верно: в пассиве только to."
      },
      "why": "Ошибки: *don't allow to run* → don't allow *running* («кого» нет — -ing); *is beginning getting* → is beginning *to get* (два -ing подряд нельзя)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "begin, start, continue — to и -ing оба верны, но не два -ing подряд. allow, advise: есть «кого» — to, нет — -ing. Пассив — только to.",
   "items": [
    {
     "q": "Правильно ли построено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "It started to snow at midnight.",
       "ok": true,
       "why": "Всё верно: после start можно to.",
       "brief": "start + to — верно."
      },
      {
       "s": "It started snowing at midnight.",
       "ok": true,
       "why": "Всё верно: после start можно и -ing — смысл тот же.",
       "brief": "start + -ing — тоже верно."
      },
      {
       "s": "The baby is beginning crying.",
       "ok": false,
       "why": "Два -ing подряд нельзя: is beginning *to cry*.",
       "brief": "После is …-ing — to."
      },
      {
       "s": "Our parents don't allow us to stay out late.",
       "ok": true,
       "why": "Всё верно: есть «кого» (us) — to.",
       "brief": "Есть «кого» — to."
      },
      {
       "s": "Our parents don't allow to stay out late.",
       "ok": false,
       "why": "Без «кого» to нельзя: allow *us to stay* или allow *staying*.",
       "brief": "Нет «кого» — -ing."
      },
      {
       "s": "We're not permitted using calculators in the exam.",
       "ok": false,
       "why": "В пассиве только to: permitted *to use*.",
       "brief": "Пассив — только to."
      }
     ],
     "why": "begin, start, continue — to или -ing; после is …-ing — только to. allow, permit: есть «кого» — to, нет — -ing. be permitted — только to.",
     "retry": {
      "q": "Правильно ли построено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad continued working until midnight.",
        "ok": true,
        "why": "Всё верно: после continue можно -ing.",
        "brief": "continue + -ing — верно."
       },
       {
        "s": "Dad continued to work until midnight.",
        "ok": true,
        "why": "Всё верно: после continue можно и to — смысл тот же.",
        "brief": "continue + to — тоже верно."
       },
       {
        "s": "It's starting getting cold.",
        "ok": false,
        "why": "Два -ing подряд нельзя: is starting *to get*.",
        "brief": "После is …-ing — to."
       },
       {
        "s": "The rules require all students to wear name badges.",
        "ok": true,
        "why": "Всё верно: есть «кого» (all students) — to.",
        "brief": "Есть «кого» — to."
       },
       {
        "s": "The teacher advised to start the essay early.",
        "ok": false,
        "why": "Без «кого» to нельзя: advised *us to start* или advised *starting*.",
        "brief": "Нет «кого» — -ing."
       },
       {
        "s": "Passengers are required to fasten their seat belts.",
        "ok": true,
        "why": "Всё верно: в пассиве только to.",
        "brief": "Пассив — только to."
       }
      ],
      "why": "begin, start, continue — to или -ing; после is …-ing — только to. advise, require: есть «кого» — to, нет — -ing. be required — только to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "begin, start, continue, intend — обычно и to, и -ing. Но после *is / was …-ing* — только to.",
   "items": [
    {
     "q": "В четырёх фразах подходит и to, и -ing. Какая лишняя?",
     "cards": [
      {
       "t": "The baby is starting … (cry).",
       "ok": true,
       "why": "*is starting* уже с -ing — подходит только *to cry*. Поэтому лишняя."
      },
      {
       "t": "She started … (cry).",
       "why": "*started to cry* = *started crying* — оба верно."
      },
      {
       "t": "They continued … (talk).",
       "why": "*continued to talk* = *continued talking* — оба верно."
      },
      {
       "t": "I intend … (travel) a lot.",
       "why": "*intend to travel* = *intend travelling* — оба верно."
      },
      {
       "t": "Everyone began … (laugh).",
       "why": "*began to laugh* = *began laughing* — оба верно."
      }
     ],
     "why": "begin, start, continue, intend — to или -ing; после is …-ing — только to.",
     "retry": {
      "q": "Четыре фразы построены верно. Какая лишняя — с ошибкой?",
      "cards": [
       {
        "t": "They don't allow to park here.",
        "ok": true,
        "why": "Без «кого» to нельзя: allow *us to park* или allow *parking*. Поэтому лишняя."
       },
       {
        "t": "They allow us to park here.",
        "why": "Есть «кого» (us) — to: верно."
       },
       {
        "t": "We are allowed to park here.",
        "why": "Пассив — to: верно."
       },
       {
        "t": "They don't allow parking here.",
        "why": "Нет «кого» — -ing: верно."
       },
       {
        "t": "She advised me to wait.",
        "why": "Есть «кого» (me) — to: верно."
       }
      ],
      "why": "Есть «кого» — to; нет «кого» — -ing; пассив — to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*be allowed / be required* — только to. После *is …-ing* — тоже только to.",
   "items": [
    {
     "s": "We aren't allowed wearing jeans to school.",
     "bad": 3,
     "fix": [
      "to wear"
     ],
     "why": "В пассиве — только *to*: aren't allowed *to wear*.",
     "wrong": [
      {
       "a": [
        "wear"
       ],
       "why": "После *be allowed* нужно *to* + глагол: *to wear*."
      }
     ],
     "pick": {
      "2": "*allowed* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Drivers are required stopping at a red light.",
      "bad": 3,
      "fix": [
       "to stop"
      ],
      "why": "В пассиве — только *to*: are required *to stop*.",
      "wrong": [
       {
        "a": [
         "stop"
        ],
        "why": "После *be required* нужно *to* + глагол: *to stop*."
       }
      ],
      "pick": {
       "2": "*required* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "Look outside! It's beginning snowing.",
     "bad": 4,
     "fix": [
      "to snow"
     ],
     "why": "*is beginning* уже с -ing — второй -ing не ставят: beginning *to snow*.",
     "wrong": [
      {
       "a": [
        "snow"
       ],
       "why": "После begin нужно *to* + глагол: *to snow*."
      }
     ],
     "pick": {
      "3": "*beginning* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "The kids are starting getting bored.",
      "bad": 4,
      "fix": [
       "to get"
      ],
      "why": "*are starting* уже с -ing — второй -ing не ставят: starting *to get*.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "После start нужно *to* + глагол: *to get*."
       }
      ],
      "pick": {
       "3": "*starting* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ],
 "id": "sp11-begin-start-allow",
 "grade": 11,
 "group": "10+"
};
