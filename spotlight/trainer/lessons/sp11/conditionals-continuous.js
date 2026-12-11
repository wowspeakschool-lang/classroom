/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditionals-continuous",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals: If it wasn't raining…; If I had been listening…",
 "memo": {
  "rule": "В условии «если бы» может быть *длительное действие* — то, что идёт (или шло) в процессе. Про сейчас — {b:Past Continuous}, про прошлое — {o:Past Perfect Continuous}.",
  "table": {
   "head": [
    "",
    "Условие (if)",
    "Результат"
   ],
   "rows": [
    [
     "2-й тип\nсейчас",
     "If it {b:wasn't raining},\nЕсли бы сейчас не шёл дождь,",
     "we {p:would go} for a walk.\nмы бы пошли гулять."
    ],
    [
     "3-й тип\nтогда",
     "If I {o:had been listening},\nЕсли бы я тогда слушал,",
     "I {p:would have known} the answer.\nя бы знал ответ."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как строится условие",
    "head": [
     "",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "сейчас",
      "{b:was / were}\n+ V-ing",
      "If I {b:weren't working} tonight, I'd come.\nЕсли бы я сегодня вечером не работал, я бы пришёл."
     ],
     [
      "тогда",
      "{o:had been}\n+ V-ing",
      "If he {o:hadn't been driving} so fast, he {p:wouldn't have crashed}.\nЕсли бы он не ехал так быстро, он бы не попал в аварию."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it didn't rain now, we would go out.",
    "good": "If it wasn't raining now, we would go out.",
    "why": "Сейчас, в процессе — *wasn't raining*."
   },
   {
    "bad": "If I had been listened, I would have known.",
    "good": "If I had been listening, I would have known.",
    "why": "had been + V-*ing*."
   },
   {
    "bad": "If he hadn't been driving so fast, he wouldn't crash.",
    "good": "If he hadn't been driving so fast, he wouldn't have crashed.",
    "why": "О прошлом — would *have* + V3."
   }
  ],
  "remember": "Сейчас: {b:was / were + -ing} → {p:would} + глагол. Тогда: {o:had been + -ing} → {p:would have} + V3.",
  "note": "С I / he / she / it в 2-м типе можно was или were: If it wasn't / weren't raining. Вместо would — could или might.",
  "examples": [
   {
    "en": "If it wasn't snowing, we could go cycling.",
    "ru": "Если бы не шёл снег, мы могли бы покататься на велосипедах."
   },
   {
    "en": "If I weren't working this weekend, I would come to your party.",
    "ru": "Если бы я не работал в эти выходные, я бы пришёл к тебе на вечеринку."
   },
   {
    "en": "If I had been listening, I would have understood the task.",
    "ru": "Если бы я тогда слушал, я бы понял задание."
   },
   {
    "en": "If he hadn't been texting, he wouldn't have walked into the lamppost.",
    "ru": "Если бы он не переписывался в телефоне, он бы не врезался в фонарный столб."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Сейчас, в процессе — was / were + -ing. В прошлом, в процессе — had been + -ing. Во второй части о прошлом — would have + V3.",
   "items": [
    {
     "q": "If it ___ so hard right now, we could play tennis.",
     "opts": [
      {
       "t": "wasn't raining",
       "ok": true,
       "why": "Сейчас, в процессе, «если бы не шёл» — *wasn't raining*."
      },
      {
       "t": "isn't raining",
       "why": "*isn't raining* — настоящее (1-й тип). Здесь could — нужно *wasn't raining*."
      },
      {
       "t": "hadn't been raining",
       "why": "*hadn't been raining* — о прошлом. А здесь right now — *wasn't raining*."
      }
     ],
     "retry": {
      "q": "If my sister ___ her music so loud right now, I could concentrate.",
      "opts": [
       {
        "t": "wasn't playing",
        "ok": true,
        "why": "Сейчас, в процессе, «если бы не играла» — *wasn't playing*."
       },
       {
        "t": "isn't playing",
        "why": "*isn't playing* — настоящее (1-й тип). Здесь could — нужно *wasn't playing*."
       },
       {
        "t": "hadn't been playing",
        "why": "*hadn't been playing* — о прошлом. А здесь right now — *wasn't playing*."
       }
      ]
     }
    },
    {
     "q": "If I ___ to the teacher, I would have understood the task.",
     "opts": [
      {
       "t": "had been listening",
       "ok": true,
       "why": "О прошлом, в процессе — *had been listening*: во второй части would have."
      },
      {
       "t": "was listening",
       "why": "*was listening* — 2-й тип, про сейчас. Во второй части would have — о прошлом: *had been listening*."
      },
      {
       "t": "would have been listening",
       "why": "would после if не ставят: If I *had been listening*."
      }
     ],
     "retry": {
      "q": "If he ___ attention, he wouldn't have fallen off his bike.",
      "opts": [
       {
        "t": "had been paying",
        "ok": true,
        "why": "О прошлом, в процессе — *had been paying*: во второй части wouldn't have."
       },
       {
        "t": "was paying",
        "why": "*was paying* — 2-й тип, про сейчас. Во второй части wouldn't have — о прошлом: *had been paying*."
       },
       {
        "t": "would have been paying",
        "why": "would после if не ставят: If he *had been paying*."
       }
      ]
     }
    },
    {
     "q": "If Tom hadn't been texting while he was walking, he ___ into a lamppost.",
     "opts": [
      {
       "t": "wouldn't have walked",
       "ok": true,
       "why": "Это о прошлом — *wouldn't have walked*."
      },
      {
       "t": "wouldn't walk",
       "why": "*wouldn't walk* — 2-й тип, про сейчас. Это уже случилось — *wouldn't have walked*."
      },
      {
       "t": "won't walk",
       "why": "*won't* — реальное будущее. Это уже случилось — *wouldn't have walked*."
      }
     ],
     "retry": {
      "q": "If they hadn't been chatting in class, the teacher ___ them extra homework.",
      "opts": [
       {
        "t": "wouldn't have given",
        "ok": true,
        "why": "Это о прошлом — *wouldn't have given*."
       },
       {
        "t": "wouldn't give",
        "why": "*wouldn't give* — 2-й тип, про сейчас. Это уже случилось — *wouldn't have given*."
       },
       {
        "t": "won't give",
        "why": "*won't* — реальное будущее. Это уже случилось — *wouldn't have given*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или тогда?",
   "hint": "was / were + -ing → would + глагол — про сейчас. had been + -ing → would have + V3 — про прошлое.",
   "items": [
    {
     "cols": [
      "сейчас",
      "тогда, в прошлом"
     ],
     "why": "was / were + -ing → would — сейчас; had been + -ing → would have — в прошлом.",
     "cards": [
      {
       "t": "If it wasn't snowing, we could go cycling.",
       "c": 0,
       "why": "wasn't snowing → could go — про сейчас."
      },
      {
       "t": "If Dad wasn't sleeping, he would help us.",
       "c": 0,
       "why": "wasn't sleeping → would help — про сейчас."
      },
      {
       "t": "If I weren't working tonight, I'd come.",
       "c": 0,
       "why": "weren't working → I'd come — про сейчас."
      },
      {
       "t": "If I had been listening, I would have known.",
       "c": 1,
       "why": "had been listening → would have known — про прошлое."
      },
      {
       "t": "If she hadn't been running, she wouldn't have fallen.",
       "c": 1,
       "why": "hadn't been running → wouldn't have fallen — про прошлое."
      },
      {
       "t": "If we had been waiting at the right stop, we wouldn't have missed the bus.",
       "c": 1,
       "why": "had been waiting → wouldn't have missed — про прошлое."
      }
     ],
     "retry": {
      "cols": [
       "сейчас",
       "тогда, в прошлом"
      ],
      "why": "was / were + -ing → would — сейчас; had been + -ing → would have — в прошлом.",
      "cards": [
       {
        "t": "If the baby wasn't crying, I could sleep.",
        "c": 0,
        "why": "wasn't crying → could sleep — про сейчас."
       },
       {
        "t": "If you weren't wearing that hat, I'd recognise you.",
        "c": 0,
        "why": "weren't wearing → I'd recognise — про сейчас."
       },
       {
        "t": "If my phone wasn't charging, I would call her.",
        "c": 0,
        "why": "wasn't charging → would call — про сейчас."
       },
       {
        "t": "If he hadn't been driving so fast, he wouldn't have crashed.",
        "c": 1,
        "why": "hadn't been driving → wouldn't have crashed — про прошлое."
       },
       {
        "t": "If we had been paying attention, we would have seen the sign.",
        "c": 1,
        "why": "had been paying → would have seen — про прошлое."
       },
       {
        "t": "If they hadn't been talking, they would have heard the bell.",
        "c": 1,
        "why": "hadn't been talking → would have heard — про прошлое."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "Сейчас: was / were + -ing. Тогда: had been + -ing. Результат о прошлом: would have + V3.",
   "items": [
    {
     "q": "If I ___ (not / work) right now, I would come to the café with you.",
     "answers": [
      "wasn't working",
      "weren't working",
      "was not working",
      "were not working"
     ],
     "why": "Сейчас, в процессе — *wasn't working* (можно weren't).",
     "wrong": [
      {
       "a": [
        "don't work",
        "am not working",
        "didn't work"
       ],
       "why": "Это воображаемое «если бы не работал» в процессе — *wasn't working*."
      },
      {
       "a": [
        "hadn't been working"
       ],
       "why": "Это о прошлом. А здесь right now и would come — *wasn't working*."
      },
      {
       "a": [
        "wasn't work",
        "weren't work"
       ],
       "why": "После wasn't — глагол с -ing: *wasn't working*."
      }
     ],
     "other": "If + wasn't / weren't + V-ing.",
     "retry": {
      "q": "If Dad ___ (not / travel) on business this week, he would come to the school play.",
      "answers": [
       "wasn't travelling",
       "weren't travelling",
       "was not travelling",
       "were not travelling",
       "wasn't traveling",
       "weren't traveling"
      ],
      "why": "Сейчас (эта неделя), в процессе — *wasn't travelling* (можно weren't).",
      "wrong": [
       {
        "a": [
         "doesn't travel",
         "isn't travelling",
         "didn't travel"
        ],
        "why": "Это воображаемое «если бы не был в командировке» — *wasn't travelling*."
       },
       {
        "a": [
         "hadn't been travelling"
        ],
        "why": "Это о прошлом. А здесь this week и would come — *wasn't travelling*."
       },
       {
        "a": [
         "wasn't travel",
         "weren't travel"
        ],
        "why": "После wasn't — глагол с -ing: *wasn't travelling*."
       }
      ],
      "other": "If + wasn't / weren't + V-ing."
     }
    },
    {
     "q": "If we ___ (wait) at the right bus stop, we wouldn't have missed the bus.",
     "answers": [
      "had been waiting",
      "'d been waiting"
     ],
     "why": "В прошлом, в процессе — *had been waiting*: во второй части wouldn't have.",
     "wrong": [
      {
       "a": [
        "were waiting",
        "was waiting"
       ],
       "why": "*were waiting* — 2-й тип, про сейчас. Это о прошлом — *had been waiting*."
      },
      {
       "a": [
        "had been waited",
        "had waiting"
       ],
       "why": "Форма: had been + V-ing: *had been waiting*."
      }
     ],
     "other": "If + had been + V-ing.",
     "retry": {
      "q": "If she ___ (wear) a helmet, she wouldn't have hurt her head.",
      "answers": [
       "had been wearing",
       "'d been wearing",
       "had worn",
       "'d worn"
      ],
      "why": "О прошлом — *had been wearing* (в процессе езды; можно и had worn).",
      "wrong": [
       {
        "a": [
         "was wearing",
         "were wearing",
         "wore"
        ],
        "why": "Это 2-й тип, про сейчас. Это о прошлом — *had been wearing*."
       },
       {
        "a": [
         "had been wore",
         "had been worn"
        ],
        "why": "Форма: had been + V-ing: *had been wearing*."
       }
      ],
      "other": "If + had been + V-ing."
     }
    },
    {
     "q": "If you had been listening, you ___ (know) what to do.",
     "answers": [
      "would have known",
      "'d have known",
      "could have known",
      "might have known"
     ],
     "why": "О прошлом — *would have known* (know — knew — known).",
     "wrong": [
      {
       "a": [
        "would know",
        "'d know"
       ],
       "why": "*would know* — 2-й тип, про сейчас. После had been listening — *would have known*."
      },
      {
       "a": [
        "would have knew",
        "would have know"
       ],
       "why": "После would have — третья форма: *known*."
      },
      {
       "a": [
        "will know",
        "had known"
       ],
       "why": "Результат о прошлом — *would have known*."
      }
     ],
     "other": "would have + V3.",
     "retry": {
      "q": "If he hadn't been driving so fast, the police ___ (not / stop) him.",
      "answers": [
       "wouldn't have stopped",
       "would not have stopped",
       "might not have stopped"
      ],
      "why": "О прошлом — *wouldn't have stopped*.",
      "wrong": [
       {
        "a": [
         "wouldn't stop",
         "would not stop"
        ],
        "why": "*wouldn't stop* — 2-й тип, про сейчас. Это уже случилось — *wouldn't have stopped*."
       },
       {
        "a": [
         "hadn't stopped",
         "didn't stop"
        ],
        "why": "Результат о прошлом — *wouldn't have stopped*."
       },
       {
        "a": [
         "wouldn't have stop"
        ],
        "why": "После wouldn't have — третья форма: *stopped*."
       }
      ],
      "other": "wouldn't have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Если бы не…",
   "hint": "Сейчас — was / were + -ing → would. Тогда — had been + -ing → would have + V3.",
   "items": [
    {
     "names": [
      "Josh",
      "Kate"
     ],
     "scene": "Джош звонит Кейт и зовёт её в кино, но она готовится к экзамену.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, do you want to come to the cinema tonight?"
      },
      {
       "who": 1,
       "t": "I'd love to, but I'm revising. If I ___ for my exam, I'd come.",
       "opts": [
        {
         "t": "wasn't revising",
         "ok": true,
         "why": "Сейчас, в процессе, «если бы не готовилась» — *wasn't revising*."
        },
        {
         "t": "hadn't been revising",
         "why": "*hadn't been revising* — о прошлом. А она готовится сейчас — *wasn't revising*."
        },
        {
         "t": "am not revising",
         "why": "*am not revising* — настоящее. Это воображаемое — *wasn't revising*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Shame. By the way, did you hear what Mr Hall said about the trip?"
      },
      {
       "who": 1,
       "t": "No. If I ___ to him, I would have known!",
       "opts": [
        {
         "t": "had been listening",
         "ok": true,
         "why": "О прошлом, в процессе — *had been listening*: would have known."
        },
        {
         "t": "was listening",
         "why": "*was listening* — 2-й тип, про сейчас. Это было на уроке — *had been listening*."
        },
        {
         "t": "would have been listening",
         "why": "would после if не ставят: If I *had been listening*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! If you hadn't been chatting with Emma, you ___ it.",
       "opts": [
        {
         "t": "wouldn't have missed",
         "ok": true,
         "why": "Результат о прошлом — *wouldn't have missed*."
        },
        {
         "t": "wouldn't miss",
         "why": "*wouldn't miss* — 2-й тип, про сейчас. Это уже случилось — *wouldn't have missed*."
        },
        {
         "t": "won't miss",
         "why": "*won't* — реальное будущее. Это уже случилось — *wouldn't have missed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "True! So what did he say?"
      }
     ],
     "why": "Сейчас: wasn't revising → I'd come. Тогда: had been listening → would have known.",
     "retry": {
      "names": [
       "Leo",
       "Anna"
      ],
      "scene": "Лео зовёт Анну погулять, но у неё сломалась нога и она дома.",
      "lines": [
       {
        "who": 0,
        "t": "Anna, it's sunny! Let's go to the park."
       },
       {
        "who": 1,
        "t": "I can't, I'm wearing this cast. If I ___ it, I'd come with you.",
        "opts": [
         {
          "t": "wasn't wearing",
          "ok": true,
          "why": "Сейчас, в процессе, «если бы не была в гипсе» — *wasn't wearing*."
         },
         {
          "t": "hadn't been wearing",
          "why": "*hadn't been wearing* — о прошлом. А гипс сейчас — *wasn't wearing*."
         },
         {
          "t": "am not wearing",
          "why": "*am not wearing* — настоящее. Это воображаемое — *wasn't wearing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How did you break your leg, anyway?"
       },
       {
        "who": 1,
        "t": "I fell on the ice. If I ___ so fast, I wouldn't have fallen.",
        "opts": [
         {
          "t": "hadn't been running",
          "ok": true,
          "why": "О прошлом, в процессе — *hadn't been running*: wouldn't have fallen."
         },
         {
          "t": "wasn't running",
          "why": "*wasn't running* — 2-й тип, про сейчас. Это уже случилось — *hadn't been running*."
         },
         {
          "t": "wouldn't have been running",
          "why": "would после if не ставят: If I *hadn't been running*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if you had been wearing proper boots, you ___ either!",
        "opts": [
         {
          "t": "wouldn't have slipped",
          "ok": true,
          "why": "Результат о прошлом — *wouldn't have slipped*."
         },
         {
          "t": "wouldn't slip",
          "why": "*wouldn't slip* — 2-й тип, про сейчас. Это уже случилось — *wouldn't have slipped*."
         },
         {
          "t": "won't slip",
          "why": "*won't* — реальное будущее. Это уже случилось — *wouldn't have slipped*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know, I know!"
       }
      ],
      "why": "Сейчас: wasn't wearing → I'd come. Тогда: hadn't been running → wouldn't have fallen."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Как было бы, если бы…",
   "hint": "Факты наоборот: is snowing → If it wasn't snowing; was driving → If he hadn't been driving.",
   "items": [
    {
     "src": "It's snowing, so we can't go cycling.",
     "task": "Начни так: If it …",
     "answers": [
      "If it wasn't snowing, we could go cycling.",
      "If it weren't snowing, we could go cycling.",
      "If it was not snowing, we could go cycling.",
      "If it were not snowing, we could go cycling.",
      "If it wasn't snowing, we would go cycling.",
      "If it weren't snowing, we would go cycling.",
      "If it wasn't snowing, we'd go cycling.",
      "If it weren't snowing, we'd go cycling.",
      "If it was not snowing, we would go cycling.",
      "If it were not snowing, we would go cycling."
     ],
     "why": "Идёт снег → *If it wasn't snowing*; не можем → *we could go*.",
     "wrong": [
      {
       "a": [
        "If it isn't snowing, we can go cycling.",
        "If it isn't snowing, we could go cycling."
       ],
       "why": "Это воображаемое — после if прошедшее: *If it wasn't snowing*."
      },
      {
       "a": [
        "If it didn't snow, we could go cycling."
       ],
       "why": "Снег идёт сейчас, в процессе — *wasn't snowing*."
      },
      {
       "a": [
        "If it wasn't snowing, we can go cycling.",
        "If it wasn't snowing, we will go cycling."
       ],
       "why": "Во второй части — *could* (или would) + глагол."
      }
     ],
     "other": "If it wasn't snowing, we could go cycling.",
     "retry": {
      "src": "My brother is using the computer, so I can't do my project.",
      "task": "Начни так: If my brother …",
      "answers": [
       "If my brother wasn't using the computer, I could do my project.",
       "If my brother weren't using the computer, I could do my project.",
       "If my brother was not using the computer, I could do my project.",
       "If my brother were not using the computer, I could do my project.",
       "If my brother wasn't using the computer, I would do my project.",
       "If my brother wasn't using the computer, I'd do my project.",
       "If my brother weren't using the computer, I would do my project.",
       "If my brother weren't using the computer, I'd do my project."
      ],
      "why": "Брат сидит за компьютером → *If my brother wasn't using*; не могу → *I could do*.",
      "wrong": [
       {
        "a": [
         "If my brother isn't using the computer, I can do my project.",
         "If my brother isn't using the computer, I could do my project."
        ],
        "why": "Это воображаемое — после if прошедшее: *If my brother wasn't using*."
       },
       {
        "a": [
         "If my brother didn't use the computer, I could do my project."
        ],
        "why": "Он пользуется сейчас, в процессе — *wasn't using*."
       },
       {
        "a": [
         "If my brother wasn't using the computer, I can do my project.",
         "If my brother wasn't using the computer, I will do my project."
        ],
        "why": "Во второй части — *could* (или would) + глагол."
       }
      ],
      "other": "If my brother wasn't using the computer, I could do my project."
     }
    },
    {
     "src": "He was driving too fast, so he crashed.",
     "task": "Начни так: If he hadn't …",
     "answers": [
      "If he hadn't been driving too fast, he wouldn't have crashed.",
      "If he hadn't been driving too fast, he would not have crashed.",
      "If he had not been driving too fast, he wouldn't have crashed.",
      "If he had not been driving too fast, he would not have crashed."
     ],
     "why": "Ехал быстро → *If he hadn't been driving*; попал в аварию → *he wouldn't have crashed*.",
     "wrong": [
      {
       "a": [
        "If he hadn't been driving too fast, he wouldn't crash."
       ],
       "why": "Это о прошлом — *wouldn't have crashed*."
      },
      {
       "a": [
        "If he hadn't driving too fast, he wouldn't have crashed.",
        "If he hadn't been drive too fast, he wouldn't have crashed."
       ],
       "why": "Форма: hadn't been + V-ing: *hadn't been driving*."
      },
      {
       "a": [
        "If he hadn't been driving too fast, he would have crashed."
       ],
       "why": "Факты наоборот: попал в аварию → «*не* попал бы»: wouldn't have crashed."
      }
     ],
     "other": "If he hadn't been driving too fast, he wouldn't have crashed.",
     "retry": {
      "src": "I wasn't watching the road, so I fell off my bike.",
      "task": "Начни так: If I had …",
      "answers": [
       "If I had been watching the road, I wouldn't have fallen off my bike.",
       "If I had been watching the road, I would not have fallen off my bike.",
       "If I'd been watching the road, I wouldn't have fallen off my bike.",
       "If I'd been watching the road, I would not have fallen off my bike."
      ],
      "why": "Не смотрел → *If I had been watching*; упал → *I wouldn't have fallen*.",
      "wrong": [
       {
        "a": [
         "If I had been watching the road, I wouldn't fall off my bike."
        ],
        "why": "Это о прошлом — *wouldn't have fallen*."
       },
       {
        "a": [
         "If I had been watching the road, I wouldn't have fell off my bike."
        ],
        "why": "После wouldn't have — третья форма: fall — fell — *fallen*."
       },
       {
        "a": [
         "If I had been watching the road, I would have fallen off my bike."
        ],
        "why": "Факты наоборот: упал → «*не* упал бы»: wouldn't have fallen."
       }
      ],
      "other": "If I had been watching the road, I wouldn't have fallen off my bike."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини условие и результат",
   "hint": "Сейчас (was / were + -ing) → would + глагол. Тогда (had been + -ing) → would have + V3. И смотри, о ком речь.",
   "items": [
    {
     "pairs": [
      {
       "l": "If it wasn't snowing,",
       "r": "we could go cycling today.",
       "why": "Сейчас: wasn't snowing → could go."
      },
      {
       "l": "If Dad wasn't sleeping,",
       "r": "he would help us with the car.",
       "why": "Сейчас: wasn't sleeping → would help."
      },
      {
       "l": "If you had been listening,",
       "r": "you would have understood the task.",
       "why": "Тогда: had been listening → would have understood."
      },
      {
       "l": "If she hadn't been running so fast,",
       "r": "she wouldn't have fallen over.",
       "why": "Тогда: hadn't been running → wouldn't have fallen."
      },
      {
       "l": "If they weren't watching TV,",
       "r": "they would hear the doorbell.",
       "why": "Сейчас: weren't watching → would hear."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If it wasn't raining,",
        "r": "we could eat in the garden.",
        "why": "Сейчас: wasn't raining → could eat."
       },
       {
        "l": "If Mum wasn't working late,",
        "r": "she would cook dinner tonight.",
        "why": "Сейчас: wasn't working → would cook."
       },
       {
        "l": "If you hadn't been texting,",
        "r": "you wouldn't have missed your stop.",
        "why": "Тогда: hadn't been texting → wouldn't have missed."
       },
       {
        "l": "If he had been wearing a coat,",
        "r": "he wouldn't have caught a cold.",
        "why": "Тогда: had been wearing → wouldn't have caught."
       },
       {
        "l": "If they weren't playing music so loud,",
        "r": "they would hear the phone.",
        "why": "Сейчас: weren't playing → would hear."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сейчас: was / were + -ing → would. Тогда: had been + -ing → would have + V3.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If it wasn't raining, we would go to the beach.",
       "ok": true,
       "why": "wasn't raining → would go. Всё верно.",
       "brief": "Сейчас — верно."
      },
      {
       "s": "If I had been listened, I would have known the answer.",
       "ok": false,
       "why": "had been + V-ing: had been *listening*.",
       "brief": "Нужно had been listening."
      },
      {
       "s": "If she hadn't been talking, she would have heard the bell.",
       "ok": true,
       "why": "hadn't been talking → would have heard. Всё верно.",
       "brief": "Тогда — верно."
      },
      {
       "s": "If he hadn't been driving so fast, he wouldn't crash.",
       "ok": false,
       "why": "Это о прошлом — *wouldn't have crashed*.",
       "brief": "Нужно wouldn't have crashed."
      },
      {
       "s": "If I weren't working tonight, I'd come to the concert.",
       "ok": true,
       "why": "weren't working → I'd come. Всё верно.",
       "brief": "Сейчас — верно."
      },
      {
       "s": "If my brother isn't sleeping now, he would help me.",
       "ok": false,
       "why": "Во второй части would — значит, после if прошедшее: *wasn't sleeping*.",
       "brief": "Нужно wasn't sleeping."
      }
     ],
     "why": "was / were + -ing → would + глагол; had been + -ing → would have + V3.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If we weren't living so far away, we would visit you more often.",
        "ok": true,
        "why": "weren't living → would visit. Всё верно.",
        "brief": "Сейчас — верно."
       },
       {
        "s": "If you had been wait for me, we would have gone together.",
        "ok": false,
        "why": "had been + V-ing: had been *waiting*.",
        "brief": "Нужно had been waiting."
       },
       {
        "s": "If they hadn't been arguing, they would have finished the project.",
        "ok": true,
        "why": "hadn't been arguing → would have finished. Всё верно.",
        "brief": "Тогда — верно."
       },
       {
        "s": "If it isn't snowing, we could go out.",
        "ok": false,
        "why": "Во второй части could — значит, после if прошедшее: *wasn't snowing*.",
        "brief": "Нужно wasn't snowing."
       },
       {
        "s": "If I had been paying attention, I wouldn't miss the sign.",
        "ok": false,
        "why": "Это о прошлом — *wouldn't have missed*.",
        "brief": "Нужно wouldn't have missed."
       },
       {
        "s": "If the baby wasn't crying, I could sleep.",
        "ok": true,
        "why": "wasn't crying → could sleep. Всё верно.",
        "brief": "Сейчас — верно."
       }
      ],
      "why": "was / were + -ing → would / could + глагол; had been + -ing → would have + V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сейчас: was / were + -ing → would + глагол. Тогда: had been + -ing → would have + V3. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы не шёл дождь, мы бы пошли гулять.",
     "words": [
      "if",
      "it",
      "wasn't",
      "raining",
      "we",
      "would",
      "go",
      "for",
      "a",
      "walk"
     ],
     "answer": "If it wasn't raining, we would go for a walk.",
     "alt": [
      "We would go for a walk if it wasn't raining."
     ],
     "why": "Сейчас: *wasn't raining* → *would go*.",
     "extra": [
      "didn't"
     ],
     "extraWhy": {
      "didn't": "Дождь идёт сейчас, в процессе — *wasn't raining*, didn't не нужен."
     },
     "other": "If it wasn't raining + we would go for a walk.",
     "retry": {
      "ru": "Если бы я сегодня не работал, я бы пошёл с тобой.",
      "words": [
       "if",
       "I",
       "wasn't",
       "working",
       "today",
       "I",
       "would",
       "come",
       "with",
       "you"
      ],
      "answer": "If I wasn't working today, I would come with you.",
      "alt": [
       "I would come with you if I wasn't working today."
      ],
      "why": "Сейчас: *wasn't working* → *would come*.",
      "extra": [
       "didn't"
      ],
      "extraWhy": {
       "didn't": "Работаю сейчас, в процессе — *wasn't working*, didn't не нужен."
      },
      "other": "If I wasn't working today + I would come with you."
     }
    },
    {
     "ru": "Если бы я тогда слушал, я бы знал ответ.",
     "words": [
      "if",
      "I",
      "had",
      "been",
      "listening",
      "I",
      "would",
      "have",
      "known",
      "the",
      "answer"
     ],
     "answer": "If I had been listening, I would have known the answer.",
     "alt": [
      "I would have known the answer if I had been listening."
     ],
     "why": "Тогда: *had been listening* → *would have known*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "О прошлом — *would have*, а не will."
     },
     "other": "If I had been listening + I would have known the answer.",
     "retry": {
      "ru": "Если бы она не болтала, она бы услышала звонок.",
      "words": [
       "if",
       "she",
       "hadn't",
       "been",
       "talking",
       "she",
       "would",
       "have",
       "heard",
       "the",
       "bell"
      ],
      "answer": "If she hadn't been talking, she would have heard the bell.",
      "alt": [
       "She would have heard the bell if she hadn't been talking."
      ],
      "why": "Тогда: *hadn't been talking* → *would have heard*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "О прошлом — *would have*, а не will."
      },
      "other": "If she hadn't been talking + she would have heard the bell."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Сейчас — was / were + -ing. Тогда — had been + -ing.",
   "items": [
    {
     "s": "If I had been listen, I would have known what to do.",
     "bad": 4,
     "fix": [
      "listening"
     ],
     "why": "had been + V-ing: *listening*.",
     "wrong": [
      {
       "a": [
        "listened",
        "listens"
       ],
       "why": "После had been — форма на -ing: *listening*."
      }
     ],
     "pick": {
      "2": "*had been* — верно.",
      "6": "*would have known* — верно."
     },
     "retry": {
      "s": "If we had been wait at the right place, we would have seen you.",
      "bad": 4,
      "fix": [
       "waiting"
      ],
      "why": "had been + V-ing: *waiting*.",
      "wrong": [
       {
        "a": [
         "waited",
         "waits"
        ],
        "why": "После had been — форма на -ing: *waiting*."
       }
      ],
      "pick": {
       "2": "*had been* — верно.",
       "10": "*would have seen* — верно."
      }
     }
    },
    {
     "s": "If it isn't raining right now, we would go out.",
     "bad": 2,
     "fix": [
      "wasn't",
      "weren't"
     ],
     "why": "Во второй части would — значит, после if прошедшее: *wasn't* raining.",
     "wrong": [
      {
       "a": [
        "didn't",
        "hadn't"
       ],
       "why": "Сейчас, в процессе — *wasn't* raining."
      }
     ],
     "pick": {
      "7": "*would go* — верно, результат 2-го типа.",
      "3": "*raining* — верно, форма на -ing."
     },
     "retry": {
      "s": "If my brother isn't playing games now, he could help me.",
      "bad": 3,
      "fix": [
       "wasn't",
       "weren't"
      ],
      "why": "Во второй части could — значит, после if прошедшее: *wasn't* playing.",
      "wrong": [
       {
        "a": [
         "didn't",
         "hadn't"
        ],
        "why": "Сейчас, в процессе — *wasn't* playing."
       }
      ],
      "pick": {
       "8": "*could help* — верно, результат 2-го типа.",
       "4": "*playing* — верно, форма на -ing."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «если бы»",
   "hint": "Ищи глаголы с -ing после if — это условие «если бы». Остальные -ing — то, что происходит или происходило на самом деле.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые входят в условие «если бы».",
     "text": "Right now my brother is sleeping. If he wasn't sleeping, he would help me with my project. Yesterday I fell off my bike. If I had been looking at the road, I wouldn't have fallen. I was thinking about my exam!",
     "ok": [
      9,
      27
     ],
     "notes": {
      "5": "*is sleeping* — это на самом деле, сейчас. Это не условие.",
      "37": "*was thinking* — это на самом деле было вчера. Это не условие."
     },
     "why": "Условие «если бы»: If he wasn't *sleeping* (сейчас), If I had been *looking* (тогда). is sleeping и was thinking — реальные факты.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые входят в условие «если бы».",
      "text": "At the moment it's raining. If it wasn't raining, we could play football. Last week Sam got lost in the forest. If he had been following the map, he wouldn't have got lost. He was chatting on the phone!",
      "ok": [
       8,
       25
      ],
      "notes": {
       "4": "*it's raining* — это на самом деле, сейчас. Это не условие.",
       "35": "*was chatting* — это на самом деле было на прошлой неделе. Это не условие."
      },
      "why": "Условие «если бы»: If it wasn't *raining* (сейчас), If he had been *following* (тогда). it's raining и was chatting — реальные факты."
     }
    }
   ]
  }
 ]
};
