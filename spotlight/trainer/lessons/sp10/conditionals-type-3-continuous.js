/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-type-3-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 3)",
 "title": "Conditionals Type 3: If I hadn't been driving so fast…",
 "memo": {
  "rule": "*Если бы тогда не…* — 3-й тип, о прошлом. Когда в прошлом шёл *долгий процесс* (ехал, бежал, болтал), в части с if ставят Past Perfect Continuous: *had been* + V-ing.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы (тогда) делал»",
     "{o:had (not) been}\n+ V-ing",
     "If I {o:hadn't been driving} so fast,\nЕсли бы я не ехал так быстро,"
    ],
    [
     "результат\n«…бы»",
     "{p:would / could / might have} + V3",
     "I {p:wouldn't have crashed}.\nя бы не врезался."
    ]
   ]
  },
  "tables": [
   {
    "title": "had + V3 или had been + V-ing?",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "{b:had}\n+ V3",
      "If I {b:had eaten} breakfast, …\nЕсли бы я позавтракал, …",
      "одно действие целиком"
     ],
     [
      "{o:had been}\n+ V‑ing",
      "If I {o:had been eating} healthy food, …\nЕсли бы я (всё это время) ел полезную еду, …",
      "процесс, который длился"
     ]
    ]
   },
   {
    "title": "На самом деле — всё наоборот",
    "head": [
     "Если бы…",
     "Факт"
    ],
    "rows": [
     [
      "If Sam {g:hadn't been texting},\nЕсли бы Сэм не переписывался,",
      "Sam {r:was texting}.\nСэм переписывался."
     ],
     [
      "he {g:would have seen} the step.\nон бы увидел ступеньку.",
      "He {r:didn't see} the step.\nОн не увидел ступеньку."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I hadn't been run so fast, …",
    "good": "If I hadn't been running so fast, …",
    "why": "После *had been* — глагол с *-ing*."
   },
   {
    "bad": "If I wasn't running so fast, I wouldn't have fallen.",
    "good": "If I hadn't been running so fast, I wouldn't have fallen.",
    "why": "*wasn't running* — это 2-й тип, о настоящем. О прошлом — *hadn't been* + V-ing."
   },
   {
    "bad": "If he hadn't been playing games all night, he wouldn't be tired yesterday.",
    "good": "…, he wouldn't have been tired yesterday.",
    "why": "Результат в прошлом — *would have* + V3."
   }
  ],
  "remember": "Условие — {o:had been} + V-ing (процесс в прошлом), результат — {p:would / could / might have} + V3.",
  "note": "*hadn't* = had not, *wouldn't* = would not. Если часть с if стоит первой, после неё ставят запятую.",
  "examples": [
   {
    "en": "If I hadn't been eating sweets all day, I wouldn't have felt sick.",
    "ru": "Если бы я не ел весь день конфеты, меня бы не тошнило."
   },
   {
    "en": "If Max hadn't been playing football in the rain, he wouldn't have caught a cold.",
    "ru": "Если бы Макс не играл в футбол под дождём, он бы не простудился."
   },
   {
    "en": "If you had been listening to the doctor, you would have taken the right medicine.",
    "ru": "Если бы ты слушал врача, ты бы принял правильное лекарство."
   },
   {
    "en": "If we hadn't been walking so slowly, we could have caught the train.",
    "ru": "Если бы мы не шли так медленно, мы могли бы успеть на поезд."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Процесс в прошлом в части с if — *had (not) been* + V-ing. Результат — *would / could / might have* + V3.",
   "items": [
    {
     "q": "If Tom ___ so fast, he wouldn't have fallen off his bike.",
     "opts": [
      {
       "t": "hadn't been riding",
       "ok": true,
       "why": "Процесс в прошлом (Том долго ехал быстро) — *hadn't been riding*."
      },
      {
       "t": "wasn't riding",
       "why": "*wasn't riding* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been riding*."
      },
      {
       "t": "wouldn't have been riding",
       "why": "*would* в часть с if не ставят. Нужно *hadn't been riding*."
      }
     ],
     "retry": {
      "q": "If Lucy ___ on her phone, she wouldn't have missed her stop.",
      "opts": [
       {
        "t": "hadn't been chatting",
        "ok": true,
        "why": "Процесс в прошлом (Люси долго болтала) — *hadn't been chatting*."
       },
       {
        "t": "wasn't chatting",
        "why": "*wasn't chatting* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been chatting*."
       },
       {
        "t": "wouldn't have been chatting",
        "why": "*would* в часть с if не ставят. Нужно *hadn't been chatting*."
       }
      ]
     }
    },
    {
     "q": "If I hadn't been eating sweets all day yesterday, I ___ toothache last night.",
     "opts": [
      {
       "t": "wouldn't have had",
       "ok": true,
       "why": "Результат в прошлом — *wouldn't have* + V3: *wouldn't have had*."
      },
      {
       "t": "wouldn't have",
       "why": "*wouldn't have* toothache — «не болели бы зубы *сейчас*» (2-й тип). А зуб болел вчера вечером: *wouldn't have had*."
      },
      {
       "t": "won't have",
       "why": "*won't* — о будущем (1-й тип). Речь о прошлом: *wouldn't have had*."
      }
     ],
     "retry": {
      "q": "If we had been training harder, we ___ the match.",
      "opts": [
       {
        "t": "might have won",
        "ok": true,
        "why": "Результат в прошлом — *might have* + V3: *might have won*."
       },
       {
        "t": "might win",
        "why": "*might win* — о настоящем или будущем (2-й тип). Матч уже прошёл: *might have won*."
       },
       {
        "t": "will win",
        "why": "*will* — о будущем (1-й тип). Матч уже прошёл: *might have won*."
       }
      ]
     }
    },
    {
     "q": "If she ___ in the sun all afternoon, she wouldn't have got sunburnt.",
     "opts": [
      {
       "t": "hadn't been lying",
       "ok": true,
       "why": "*had been* + V-ing: lie → *lying*."
      },
      {
       "t": "hadn't been lie",
       "why": "После *been* — форма с -ing: *lying*."
      },
      {
       "t": "hadn't been lain",
       "why": "После *been* в этом времени — -ing, а не V3: *lying*."
      }
     ],
     "retry": {
      "q": "If you ___ so loudly, the baby wouldn't have woken up.",
      "opts": [
       {
        "t": "hadn't been shouting",
        "ok": true,
        "why": "*had been* + V-ing: *shouting*."
       },
       {
        "t": "hadn't been shout",
        "why": "После *been* — форма с -ing: *shouting*."
       },
       {
        "t": "hadn't been shouted",
        "why": "После *been* в этом времени — -ing, а не V3: *shouting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Обе части — о прошлом: в начале *had (not) been* + V-ing, в конце *would (not) have* + V3. Подбери логичный конец.",
   "items": [
    {
     "pairs": [
      {
       "l": "If Max hadn't been playing football in the rain,",
       "r": "he wouldn't have caught a cold.",
       "why": "Не играл бы под дождём — не простудился бы."
      },
      {
       "l": "If I hadn't been eating crisps all evening,",
       "r": "I would have eaten my dinner.",
       "why": "Не ел бы чипсы весь вечер — съел бы ужин."
      },
      {
       "l": "If Kate had been wearing her seat belt,",
       "r": "she wouldn't have hurt her head.",
       "why": "Была бы пристёгнута — не ударилась бы головой."
      },
      {
       "l": "If the cook hadn't been talking on the phone,",
       "r": "he wouldn't have burnt the pizza.",
       "why": "Не болтал бы по телефону — не сжёг бы пиццу."
      },
      {
       "l": "If we hadn't been walking so slowly,",
       "r": "we would have caught the train.",
       "why": "Не шли бы так медленно — успели бы на поезд."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If Ann hadn't been sitting at the computer all day,",
        "r": "her back wouldn't have hurt.",
        "why": "Не сидела бы весь день за компьютером — спина бы не болела."
       },
       {
        "l": "If Tim had been listening to the doctor,",
        "r": "he would have taken the right medicine.",
        "why": "Слушал бы врача — принял бы нужное лекарство."
       },
       {
        "l": "If they hadn't been swimming in cold water,",
        "r": "they wouldn't have got ill.",
        "why": "Не плавали бы в холодной воде — не заболели бы."
       },
       {
        "l": "If I hadn't been reading in bad light,",
        "r": "my eyes wouldn't have got tired.",
        "why": "Не читал бы при плохом свете — глаза бы не устали."
       },
       {
        "l": "If you had been paying attention,",
        "r": "you would have heard the question.",
        "why": "Был бы внимателен — услышал бы вопрос."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "В части с if — Past Perfect Continuous: *had (not) been* + V-ing. В результате — *would (not) have* + V3. Сокращения тоже засчитаем.",
   "items": [
    {
     "q": "If Dan ___ (not / drive) so fast, he wouldn't have had an accident.",
     "answers": [
      "hadn't been driving",
      "had not been driving"
     ],
     "why": "Процесс в прошлом — Past Perfect Continuous: *hadn't been driving*.",
     "wrong": [
      {
       "a": [
        "wasn't driving",
        "was not driving"
       ],
       "why": "*wasn't driving* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been driving*."
      },
      {
       "a": [
        "hadn't driven",
        "had not driven"
       ],
       "why": "Это Past Perfect — одно действие. А Дэн долго ехал быстро — процесс: *hadn't been driving*."
      },
      {
       "a": [
        "didn't drive",
        "did not drive"
       ],
       "why": "*didn't drive* — Past Simple. О прошлом в 3-м типе: *hadn't been driving*."
      },
      {
       "a": [
        "hadn't been drive",
        "hadn't been drove"
       ],
       "why": "После *been* — форма с -ing: *driving*."
      }
     ],
     "other": "Процесс в прошлом: hadn't been + V-ing.",
     "retry": {
      "q": "If Mia ___ (not / run) in the corridor, she wouldn't have slipped.",
      "answers": [
       "hadn't been running",
       "had not been running"
      ],
      "why": "Процесс в прошлом — Past Perfect Continuous: *hadn't been running*.",
      "wrong": [
       {
        "a": [
         "wasn't running",
         "was not running"
        ],
        "why": "*wasn't running* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been running*."
       },
       {
        "a": [
         "hadn't run",
         "had not run"
        ],
        "why": "Это Past Perfect — одно действие. А Мия бежала — процесс: *hadn't been running*."
       },
       {
        "a": [
         "didn't run",
         "did not run"
        ],
        "why": "*didn't run* — Past Simple. О прошлом в 3-м типе: *hadn't been running*."
       },
       {
        "a": [
         "hadn't been runing",
         "hadn't been run"
        ],
        "why": "После *been* — форма с -ing, n удваивается: *running*."
       }
      ],
      "other": "Процесс в прошлом: hadn't been + V-ing."
     }
    },
    {
     "q": "If I had been sleeping well, I ___ (not / feel) so tired in the exam.",
     "answers": [
      "wouldn't have felt",
      "would not have felt"
     ],
     "why": "Результат в прошлом — *wouldn't have* + V3: feel — felt — *felt*.",
     "wrong": [
      {
       "a": [
        "wouldn't feel",
        "would not feel"
       ],
       "why": "*wouldn't feel* — о настоящем (2-й тип). Экзамен уже был: *wouldn't have felt*."
      },
      {
       "a": [
        "won't feel",
        "will not feel"
       ],
       "why": "*won't* — о будущем. Экзамен уже был: *wouldn't have felt*."
      },
      {
       "a": [
        "wouldn't have feel",
        "wouldn't have feeled",
        "would not have feel"
       ],
       "why": "После *have* — третья форма: feel — felt — *felt*."
      }
     ],
     "other": "Результат в прошлом: wouldn't have + V3.",
     "retry": {
      "q": "If you had been wearing a hat, you ___ (not / get) sunstroke.",
      "answers": [
       "wouldn't have got",
       "would not have got",
       "wouldn't have gotten",
       "would not have gotten"
      ],
      "why": "Результат в прошлом — *wouldn't have* + V3: get — got — *got*.",
      "wrong": [
       {
        "a": [
         "wouldn't get",
         "would not get"
        ],
        "why": "*wouldn't get* — о настоящем (2-й тип). Солнечный удар уже был: *wouldn't have got*."
       },
       {
        "a": [
         "won't get",
         "will not get"
        ],
        "why": "*won't* — о будущем. Это уже случилось: *wouldn't have got*."
       },
       {
        "a": [
         "wouldn't have get",
         "would not have get",
         "wouldn't have getted"
        ],
        "why": "После *have* — третья форма: get — got — *got*."
       }
      ],
      "other": "Результат в прошлом: wouldn't have + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "hint": "3-й тип описывает то, чего *не было*. «Если бы не делал» — значит, делал; «если бы делал» — значит, не делал.",
   "items": [
    {
     "q": "*Jack:* «If I hadn't been texting while I was walking, I wouldn't have walked into a lamp post. And if I had been looking ahead, I would have seen it.» Верно ли это?",
     "rows": [
      {
       "s": "Jack was texting while he was walking.",
       "ok": true,
       "why": "If I *hadn't been texting* — «если бы не переписывался». Значит, он *переписывался*.",
       "brief": "«Если бы не переписывался» — значит, переписывался."
      },
      {
       "s": "Jack walked into a lamp post.",
       "ok": true,
       "why": "I *wouldn't have walked* into a lamp post — «не врезался бы». Значит, *врезался*.",
       "brief": "«Не врезался бы» — значит, врезался."
      },
      {
       "s": "Jack was looking ahead.",
       "ok": false,
       "why": "if I *had been looking* ahead — «если бы смотрел вперёд». Значит, он *не смотрел*.",
       "brief": "«Если бы смотрел» — значит, не смотрел."
      },
      {
       "s": "Jack saw the lamp post.",
       "ok": false,
       "why": "I *would have seen* it — «я бы его увидел». Значит, *не увидел*.",
       "brief": "«Увидел бы» — значит, не увидел."
      },
      {
       "s": "Jack is talking about something that happened in the past.",
       "ok": true,
       "why": "3-й тип — о прошлом, которое уже не изменить.",
       "brief": "Да, о прошлом."
      }
     ],
     "why": "В 3-м типе всё наоборот: «если бы не делал» — значит, делал; «увидел бы» — значит, не увидел.",
     "retry": {
      "q": "*Emma:* «If I hadn't been eating junk food for months, I wouldn't have put on weight. If I had been doing sport, I would have felt better.» Верно ли это?",
      "rows": [
       {
        "s": "Emma had been eating junk food for months.",
        "ok": true,
        "why": "If I *hadn't been eating* junk food — «если бы не ела фастфуд». Значит, она его *ела*.",
        "brief": "«Если бы не ела» — значит, ела."
       },
       {
        "s": "Emma put on weight.",
        "ok": true,
        "why": "I *wouldn't have put on* weight — «не поправилась бы». Значит, *поправилась*.",
        "brief": "«Не поправилась бы» — значит, поправилась."
       },
       {
        "s": "Emma was doing sport.",
        "ok": false,
        "why": "If I *had been doing* sport — «если бы занималась спортом». Значит, *не занималась*.",
        "brief": "«Если бы занималась» — значит, не занималась."
       },
       {
        "s": "Emma felt great.",
        "ok": false,
        "why": "I *would have felt* better — «чувствовала бы себя лучше». Значит, чувствовала себя *не очень*.",
        "brief": "«Чувствовала бы лучше» — значит, было не очень."
       },
       {
        "s": "Emma is talking about her plans for the future.",
        "ok": false,
        "why": "3-й тип — о прошлом, которое уже не изменить, а не о планах.",
        "brief": "Это о прошлом, а не о планах."
       }
      ],
      "why": "В 3-м типе всё наоборот: «если бы не делала» — значит, делала; «чувствовала бы лучше» — значит, было не очень."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала часть с *if*: hadn't been + V-ing. Потом результат: would (not) have + V3. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы я не бежал так быстро, я бы не упал.",
     "words": [
      "if",
      "I",
      "hadn't",
      "been",
      "running",
      "so",
      "fast",
      "I",
      "wouldn't",
      "have",
      "fallen"
     ],
     "answer": "If I hadn't been running so fast, I wouldn't have fallen.",
     "why": "Процесс в прошлом — *hadn't been running*, результат — *wouldn't have fallen*.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "*was running* — Past Continuous (2-й тип). О прошлом — *hadn't been running*."
     },
     "alt": [
      "I wouldn't have fallen if I hadn't been running so fast."
     ],
     "other": "Начни с If I hadn't been running so fast, потом: I wouldn't have fallen.",
     "retry": {
      "ru": "Если бы мы не болтали на уроке, мы бы услышали задание.",
      "words": [
       "if",
       "we",
       "hadn't",
       "been",
       "chatting",
       "in",
       "class",
       "we",
       "would",
       "have",
       "heard",
       "the",
       "task"
      ],
      "answer": "If we hadn't been chatting in class, we would have heard the task.",
      "why": "Процесс в прошлом — *hadn't been chatting*, результат — *would have heard*.",
      "extra": [
       "were"
      ],
      "extraWhy": {
       "were": "*were chatting* — Past Continuous (2-й тип). О прошлом — *hadn't been chatting*."
      },
      "alt": [
       "We would have heard the task if we hadn't been chatting in class."
      ],
      "other": "Начни с If we hadn't been chatting in class, потом: we would have heard the task."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что пошло не так?",
   "hint": "Процесс в прошлом — *had (not) been* + V-ing. Результат — *would (not) have* + V3.",
   "items": [
    {
     "names": [
      "Grace",
      "Dad"
     ],
     "scene": "Грейс обожгла руку, пока готовила ужин. Папа помогает ей и немного ругает.",
     "lines": [
      {
       "who": 1,
       "t": "What happened to your hand?"
      },
      {
       "who": 0,
       "t": "I burnt it on the cooker. If I ___ in such a hurry, I wouldn't have touched the hot pan.",
       "opts": [
        {
         "t": "hadn't been cooking",
         "ok": true,
         "why": "Процесс в прошлом — *hadn't been cooking*."
        },
        {
         "t": "wasn't cooking",
         "why": "*wasn't cooking* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been cooking*."
        },
        {
         "t": "wouldn't have been cooking",
         "why": "*would* в часть с if не ставят. Нужно *hadn't been cooking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you were watching videos on your phone, weren't you? If you ___ attention, you would have been more careful.",
       "opts": [
        {
         "t": "had been paying",
         "ok": true,
         "why": "Процесс в прошлом — *had been paying* attention."
        },
        {
         "t": "were paying",
         "why": "*were paying* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *had been paying*."
        },
        {
         "t": "had been paid",
         "why": "После *been* — форма с -ing: *paying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I know. And I wasn't wearing an oven glove."
      },
      {
       "who": 1,
       "t": "If you had been wearing one, you ___ your hand.",
       "opts": [
        {
         "t": "wouldn't have burnt",
         "ok": true,
         "why": "Результат в прошлом — *wouldn't have* + V3: *wouldn't have burnt*."
        },
        {
         "t": "wouldn't burn",
         "why": "*wouldn't burn* — о настоящем (2-й тип). Ожог уже случился: *wouldn't have burnt*."
        },
        {
         "t": "won't burn",
         "why": "*won't* — о будущем. Ожог уже случился: *wouldn't have burnt*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Next time I'll be more careful!"
      }
     ],
     "why": "О прошлом процессе — *had been* + V-ing; результат — *would have* + V3.",
     "retry": {
      "names": [
       "Harry",
       "Mum"
      ],
      "scene": "Гарри проспал и опоздал в школу, потому что полночи играл в телефоне.",
      "lines": [
       {
        "who": 1,
        "t": "Harry, you're late again!"
       },
       {
        "who": 0,
        "t": "Sorry! If I ___ games until two o'clock, I wouldn't have overslept.",
        "opts": [
         {
          "t": "hadn't been playing",
          "ok": true,
          "why": "Процесс в прошлом — *hadn't been playing*."
         },
         {
          "t": "wasn't playing",
          "why": "*wasn't playing* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been playing*."
         },
         {
          "t": "wouldn't have been playing",
          "why": "*would* в часть с if не ставят. Нужно *hadn't been playing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And you were wearing headphones in bed! If you ___ them, you would have heard your alarm.",
        "opts": [
         {
          "t": "hadn't been wearing",
          "ok": true,
          "why": "Процесс в прошлом — *hadn't been wearing*."
         },
         {
          "t": "weren't wearing",
          "why": "*weren't wearing* — Past Continuous, так строят 2-й тип (о настоящем). О прошлом — *hadn't been wearing*."
         },
         {
          "t": "hadn't been worn",
          "why": "После *been* — форма с -ing: *wearing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. I feel terrible."
       },
       {
        "who": 1,
        "t": "If you had been sleeping properly, you ___ the bus.",
        "opts": [
         {
          "t": "wouldn't have missed",
          "ok": true,
          "why": "Результат в прошлом — *wouldn't have* + V3: *wouldn't have missed*."
         },
         {
          "t": "wouldn't miss",
          "why": "*wouldn't miss* — о настоящем (2-й тип). Автобус уже ушёл: *wouldn't have missed*."
         },
         {
          "t": "won't miss",
          "why": "*won't* — о будущем. Автобус уже ушёл: *wouldn't have missed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "From now on, no games after ten!"
       }
      ],
      "why": "О прошлом процессе — *had been* + V-ing; результат — *would have* + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "hint": "Факт «переворачиваем»: делал → hadn't been + V-ing; не делал → had been + V-ing. Результат — would (not) have + V3. Сокращения тоже засчитаем.",
   "items": [
    {
     "src": "Ellie was eating sweets all day, so she felt sick.",
     "task": "Начни так: If Ellie …",
     "answers": [
      "If Ellie hadn't been eating sweets all day, she wouldn't have felt sick.",
      "If Ellie had not been eating sweets all day, she would not have felt sick.",
      "If Ellie had not been eating sweets all day, she wouldn't have felt sick.",
      "If Ellie hadn't been eating sweets all day, she would not have felt sick.",
      "If Ellie had not been eating sweets all day, she'd not have felt sick.",
      "If Ellie hadn't been eating sweets all day, she'd not have felt sick."
     ],
     "why": "Ела конфеты → *hadn't been eating*; её тошнило → *wouldn't have felt* sick.",
     "wrong": [
      {
       "a": [
        "If Ellie wasn't eating sweets all day, she wouldn't feel sick.",
        "If Ellie was not eating sweets all day, she would not feel sick.",
        "If Ellie was not eating sweets all day, she wouldn't feel sick.",
        "If Ellie wasn't eating sweets all day, she would not feel sick.",
        "If Ellie was not eating sweets all day, she'd not feel sick.",
        "If Ellie wasn't eating sweets all day, she'd not feel sick.",
        "If Ellie wasn't eating sweets all day, she wouldn't have felt sick.",
        "If Ellie was not eating sweets all day, she would not have felt sick.",
        "If Ellie was not eating sweets all day, she wouldn't have felt sick.",
        "If Ellie wasn't eating sweets all day, she would not have felt sick.",
        "If Ellie was not eating sweets all day, she'd not have felt sick.",
        "If Ellie wasn't eating sweets all day, she'd not have felt sick."
       ],
       "why": "*wasn't eating* — 2-й тип, о настоящем. О прошлом: If Ellie *hadn't been eating*…"
      },
      {
       "a": [
        "If Ellie hadn't been eating sweets all day, she wouldn't feel sick.",
        "If Ellie had not been eating sweets all day, she would not feel sick.",
        "If Ellie had not been eating sweets all day, she wouldn't feel sick.",
        "If Ellie hadn't been eating sweets all day, she would not feel sick.",
        "If Ellie had not been eating sweets all day, she'd not feel sick.",
        "If Ellie hadn't been eating sweets all day, she'd not feel sick."
       ],
       "why": "Результат тоже в прошлом: she *wouldn't have felt* sick."
      },
      {
       "a": [
        "If Ellie hadn't been eat sweets all day, she wouldn't have felt sick.",
        "If Ellie had not been eat sweets all day, she would not have felt sick.",
        "If Ellie had not been eat sweets all day, she wouldn't have felt sick.",
        "If Ellie hadn't been eat sweets all day, she would not have felt sick.",
        "If Ellie had not been eat sweets all day, she'd not have felt sick.",
        "If Ellie hadn't been eat sweets all day, she'd not have felt sick."
       ],
       "why": "После *been* — форма с -ing: *eating*."
      }
     ],
     "other": "Условие: If Ellie hadn't been eating sweets all day, результат: she wouldn't have felt sick.",
     "retry": {
      "src": "Ryan was playing football in the rain, so he caught a cold.",
      "task": "Начни так: If Ryan …",
      "answers": [
       "If Ryan hadn't been playing football in the rain, he wouldn't have caught a cold.",
       "If Ryan had not been playing football in the rain, he would not have caught a cold.",
       "If Ryan had not been playing football in the rain, he wouldn't have caught a cold.",
       "If Ryan hadn't been playing football in the rain, he would not have caught a cold.",
       "If Ryan had not been playing football in the rain, he'd not have caught a cold.",
       "If Ryan hadn't been playing football in the rain, he'd not have caught a cold."
      ],
      "why": "Играл под дождём → *hadn't been playing*; простудился → *wouldn't have caught* a cold.",
      "wrong": [
       {
        "a": [
         "If Ryan wasn't playing football in the rain, he wouldn't catch a cold.",
         "If Ryan was not playing football in the rain, he would not catch a cold.",
         "If Ryan was not playing football in the rain, he wouldn't catch a cold.",
         "If Ryan wasn't playing football in the rain, he would not catch a cold.",
         "If Ryan was not playing football in the rain, he'd not catch a cold.",
         "If Ryan wasn't playing football in the rain, he'd not catch a cold.",
         "If Ryan wasn't playing football in the rain, he wouldn't have caught a cold.",
         "If Ryan was not playing football in the rain, he would not have caught a cold.",
         "If Ryan was not playing football in the rain, he wouldn't have caught a cold.",
         "If Ryan wasn't playing football in the rain, he would not have caught a cold.",
         "If Ryan was not playing football in the rain, he'd not have caught a cold.",
         "If Ryan wasn't playing football in the rain, he'd not have caught a cold."
        ],
        "why": "*wasn't playing* — 2-й тип, о настоящем. О прошлом: If Ryan *hadn't been playing*…"
       },
       {
        "a": [
         "If Ryan hadn't been playing football in the rain, he wouldn't catch a cold.",
         "If Ryan had not been playing football in the rain, he would not catch a cold.",
         "If Ryan had not been playing football in the rain, he wouldn't catch a cold.",
         "If Ryan hadn't been playing football in the rain, he would not catch a cold.",
         "If Ryan had not been playing football in the rain, he'd not catch a cold.",
         "If Ryan hadn't been playing football in the rain, he'd not catch a cold."
        ],
        "why": "Результат тоже в прошлом: he *wouldn't have caught* a cold."
       },
       {
        "a": [
         "If Ryan hadn't been play football in the rain, he wouldn't have caught a cold.",
         "If Ryan had not been play football in the rain, he would not have caught a cold.",
         "If Ryan had not been play football in the rain, he wouldn't have caught a cold.",
         "If Ryan hadn't been play football in the rain, he would not have caught a cold.",
         "If Ryan had not been play football in the rain, he'd not have caught a cold.",
         "If Ryan hadn't been play football in the rain, he'd not have caught a cold."
        ],
        "why": "После *been* — форма с -ing: *playing*."
       }
      ],
      "other": "Условие: If Ryan hadn't been playing football in the rain, результат: he wouldn't have caught a cold."
     }
    },
    {
     "src": "I wasn't wearing a helmet, so I hurt my head.",
     "task": "Начни так: If I …",
     "answers": [
      "If I had been wearing a helmet, I wouldn't have hurt my head.",
      "If I had been wearing a helmet, I would not have hurt my head.",
      "If I had been wearing a helmet, I'd not have hurt my head."
     ],
     "why": "Шлема не было → «если бы был»: *had been wearing*; ударился → *wouldn't have hurt*.",
     "wrong": [
      {
       "a": [
        "If I hadn't been wearing a helmet, I wouldn't have hurt my head.",
        "If I had not been wearing a helmet, I would not have hurt my head.",
        "If I had not been wearing a helmet, I wouldn't have hurt my head.",
        "If I hadn't been wearing a helmet, I would not have hurt my head.",
        "If I had not been wearing a helmet, I'd not have hurt my head.",
        "If I hadn't been wearing a helmet, I'd not have hurt my head."
       ],
       "why": "Факт: шлема *не было*. «Переворачиваем» — «если бы был»: *had been wearing*, без not."
      },
      {
       "a": [
        "If I was wearing a helmet, I wouldn't hurt my head.",
        "If I was wearing a helmet, I would not hurt my head.",
        "If I was wearing a helmet, I'd not hurt my head.",
        "If I was wearing a helmet, I wouldn't have hurt my head.",
        "If I was wearing a helmet, I would not have hurt my head.",
        "If I was wearing a helmet, I'd not have hurt my head.",
        "If I were wearing a helmet, I wouldn't have hurt my head.",
        "If I were wearing a helmet, I would not have hurt my head.",
        "If I were wearing a helmet, I'd not have hurt my head."
       ],
       "why": "*was wearing* — 2-й тип, о настоящем. О прошлом: If I *had been wearing*…"
      },
      {
       "a": [
        "If I had been wearing a helmet, I wouldn't hurt my head.",
        "If I had been wearing a helmet, I would not hurt my head.",
        "If I had been wearing a helmet, I'd not hurt my head."
       ],
       "why": "Результат тоже в прошлом: I *wouldn't have hurt* my head."
      }
     ],
     "other": "Условие: If I had been wearing a helmet, результат: I wouldn't have hurt my head.",
     "retry": {
      "src": "Lily wasn't listening to the teacher, so she didn't understand the homework.",
      "task": "Начни так: If Lily …",
      "answers": [
       "If Lily had been listening to the teacher, she would have understood the homework.",
       "If Lily had been listening to the teacher, she'd have understood the homework."
      ],
      "why": "Не слушала → «если бы слушала»: *had been listening*; не поняла → *would have understood*.",
      "wrong": [
       {
        "a": [
         "If Lily hadn't been listening to the teacher, she would have understood the homework.",
         "If Lily had not been listening to the teacher, she would have understood the homework.",
         "If Lily had not been listening to the teacher, she'd have understood the homework.",
         "If Lily hadn't been listening to the teacher, she'd have understood the homework.",
         "If Lily hadn't been listening to the teacher, she wouldn't have understood the homework.",
         "If Lily had not been listening to the teacher, she would not have understood the homework.",
         "If Lily had not been listening to the teacher, she wouldn't have understood the homework.",
         "If Lily hadn't been listening to the teacher, she would not have understood the homework.",
         "If Lily had not been listening to the teacher, she'd not have understood the homework.",
         "If Lily hadn't been listening to the teacher, she'd not have understood the homework."
        ],
        "why": "Факт: Лили *не слушала*. «Переворачиваем» — «если бы слушала»: *had been listening*, без not."
       },
       {
        "a": [
         "If Lily was listening to the teacher, she would understand the homework.",
         "If Lily was listening to the teacher, she'd understand the homework.",
         "If Lily was listening to the teacher, she would have understood the homework.",
         "If Lily was listening to the teacher, she'd have understood the homework."
        ],
        "why": "*was listening* — 2-й тип, о настоящем. О прошлом: If Lily *had been listening*…"
       },
       {
        "a": [
         "If Lily had been listening to the teacher, she would understand the homework.",
         "If Lily had been listening to the teacher, she'd understand the homework."
        ],
        "why": "Результат тоже в прошлом: she *would have understood*."
       }
      ],
      "other": "Условие: If Lily had been listening to the teacher, результат: she would have understood the homework."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди процесс после if",
   "hint": "Ищи глаголы на -ing сразу после *had been / hadn't been*. То, что было на самом деле, — Past Continuous (was + -ing).",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые стоят после *had been / hadn't been* (Past Perfect Continuous).",
     "text": "Yesterday I was cooking rice and chatting with Mum on the phone. Suddenly the kitchen was full of smoke! If I hadn't been chatting, I wouldn't have burnt the rice. If I had been watching the pan, I would have turned it off. And if Dad hadn't been sleeping on the sofa, he would have smelt the smoke.",
     "ok": [
      23,
      34,
      48
     ],
     "notes": {
      "3": "*was cooking* — Past Continuous: что было *на самом деле*. Нужны -ing после *had been*.",
      "6": "Здесь *chatting* относится к *was* — Past Continuous, это было на самом деле.",
      "23": "Верно: If I *hadn't been chatting* — процесс в прошлом.",
      "34": "Верно: If I *had been watching* the pan — процесс в прошлом.",
      "48": "Верно: if Dad *hadn't been sleeping* — процесс в прошлом.",
      "27": "*burnt* — V3 после wouldn't have, это результат, не -ing."
     },
     "why": "После *had been / hadn't been* — *chatting, watching, sleeping*: процесс в воображаемом прошлом. *was cooking, chatting* в первом предложении — Past Continuous: то, что было на самом деле.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые стоят после *had been / hadn't been* (Past Perfect Continuous).",
      "text": "Last Saturday Sam was riding his bike and listening to music. He didn't hear the car and fell into a ditch! If he hadn't been listening to music, he would have heard the car. If he had been looking at the road, he wouldn't have fallen. And if he had been wearing a helmet, he wouldn't have hurt his head.",
      "ok": [
       25,
       38,
       51
      ],
      "notes": {
       "4": "*was riding* — Past Continuous: что было *на самом деле*. Нужны -ing после *had been*.",
       "8": "Здесь *listening* относится к *was* — Past Continuous, это было на самом деле.",
       "25": "Верно: If he *hadn't been listening* — процесс в прошлом.",
       "38": "Верно: If he *had been looking* at the road — процесс в прошлом.",
       "51": "Верно: if he *had been wearing* a helmet — процесс в прошлом.",
       "45": "*fallen* — V3 после wouldn't have, это результат, не -ing."
      },
      "why": "После *had been / hadn't been* — *listening, looking, wearing*: процесс в воображаемом прошлом. *was riding, listening* в первом предложении — Past Continuous: то, что было на самом деле."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: *had (not) been* + V-ing в части с if; *would have* + V3 в результате.",
   "items": [
    {
     "s": "If Mike hadn't been eat so many burgers, he wouldn't have put on weight.",
     "bad": 4,
     "fix": [
      "eating"
     ],
     "why": "После *had been* — форма с -ing: *eating*.",
     "wrong": [
      {
       "a": [
        "eaten",
        "ate",
        "eats"
       ],
       "why": "После *had been* в этом времени — -ing: *eating*."
      }
     ],
     "pick": {
      "3": "*hadn't been* — верно, ошибка в глаголе после него.",
      "11": "*wouldn't have put on* — верно: put — put — put."
     },
     "retry": {
      "s": "If the kids hadn't been play near the road, the accident wouldn't have happened.",
      "bad": 5,
      "fix": [
       "playing"
      ],
      "why": "После *had been* — форма с -ing: *playing*.",
      "wrong": [
       {
        "a": [
         "played",
         "plays"
        ],
        "why": "После *had been* в этом времени — -ing: *playing*."
       }
      ],
      "pick": {
       "4": "*hadn't been* — верно, ошибка в глаголе после него.",
       "13": "*wouldn't have happened* — верно."
      }
     }
    },
    {
     "s": "If you had been wearing gloves, your hands wouldn't have froze.",
     "bad": 10,
     "fix": [
      "frozen"
     ],
     "why": "После *have* — третья форма: freeze — froze — *frozen*.",
     "wrong": [
      {
       "a": [
        "freeze",
        "freezed",
        "freezing"
       ],
       "why": "После *have* — третья форма: freeze — froze — *frozen*."
      }
     ],
     "pick": {
      "4": "*had been wearing* — верно: процесс в прошлом.",
      "8": "*wouldn't have* — верно, ошибка в глаголе после него."
     },
     "retry": {
      "s": "If Jo hadn't been running on the wet floor, she wouldn't have fell.",
      "bad": 12,
      "fix": [
       "fallen"
      ],
      "why": "После *have* — третья форма: fall — fell — *fallen*.",
      "wrong": [
       {
        "a": [
         "fall",
         "falled",
         "falling"
        ],
        "why": "После *have* — третья форма: fall — fell — *fallen*."
       }
      ],
      "pick": {
       "4": "*hadn't been running* — верно: процесс в прошлом.",
       "10": "*wouldn't have* — верно, ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "If she wasn't been working so hard, she wouldn't have got ill.",
     "bad": 2,
     "fix": [
      "hadn't"
     ],
     "why": "Past Perfect Continuous — *hadn't been* + V-ing.",
     "wrong": [
      {
       "a": [
        "didn't",
        "wouldn't",
        "weren't"
       ],
       "why": "Перед *been* в этом времени — *had*: *hadn't been* working."
      }
     ],
     "pick": {
      "4": "*working* — верно: после been нужна форма с -ing.",
      "10": "*wouldn't have got* — верно: get — got — got."
     },
     "retry": {
      "s": "If we didn't been talking, we would have heard the bell.",
      "bad": 2,
      "fix": [
       "hadn't"
      ],
      "why": "Past Perfect Continuous — *hadn't been* + V-ing.",
      "wrong": [
       {
        "a": [
         "wasn't",
         "weren't",
         "wouldn't"
        ],
        "why": "Перед *been* в этом времени — *had*: *hadn't been* talking."
       }
      ],
      "pick": {
       "4": "*talking* — верно: после been нужна форма с -ing.",
       "8": "*would have heard* — верно: hear — heard — heard."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Процесс в прошлом — *had been* + V-ing и *would have* + V3. *was / were* + V-ing и *would* + глагол — это 2-й тип, о настоящем.",
   "items": [
    {
     "q": "Четыре предложения — о процессе в прошлом (3-й тип). Одно — нет. Найди его.",
     "cards": [
      {
       "t": "If I hadn't been running, I wouldn't have fallen.",
       "why": "Подходит: hadn't been running → wouldn't have fallen — о прошлом."
      },
      {
       "t": "If you had been listening, you would have understood.",
       "why": "Подходит: had been listening → would have understood — о прошлом."
      },
      {
       "t": "If she wasn't working now, she would help us.",
       "ok": true,
       "why": "Это 2-й тип: *wasn't working now* → *would help* — о том, что сейчас. Остальные — о прошлом."
      },
      {
       "t": "If they hadn't been arguing, they would have finished the project.",
       "why": "Подходит: hadn't been arguing → would have finished — о прошлом."
      },
      {
       "t": "If he had been wearing a coat, he wouldn't have got cold.",
       "why": "Подходит: had been wearing → wouldn't have got — о прошлом."
      }
     ],
     "why": "3-й тип с процессом: *had been* + V-ing → *would have* + V3. 2-й тип: *was / were* + V-ing → *would* + глагол — о настоящем.",
     "retry": {
      "q": "Четыре предложения — о процессе в прошлом (3-й тип). Одно — нет. Найди его.",
      "cards": [
       {
        "t": "If we hadn't been laughing, the teacher wouldn't have been angry.",
        "why": "Подходит: hadn't been laughing → wouldn't have been — о прошлом."
       },
       {
        "t": "If it wasn't raining, we would go to the beach.",
        "ok": true,
        "why": "Это 2-й тип: *wasn't raining* → *would go* — о том, что сейчас. Остальные — о прошлом."
       },
       {
        "t": "If Tom had been revising, he would have passed.",
        "why": "Подходит: had been revising → would have passed — о прошлом."
       },
       {
        "t": "If you hadn't been shouting, the baby wouldn't have woken up.",
        "why": "Подходит: hadn't been shouting → wouldn't have woken up — о прошлом."
       },
       {
        "t": "If I had been paying attention, I wouldn't have made that mistake.",
        "why": "Подходит: had been paying → wouldn't have made — о прошлом."
       }
      ],
      "why": "3-й тип с процессом: *had been* + V-ing → *would have* + V3. 2-й тип: *was / were* + V-ing → *would* + глагол — о настоящем."
     }
    }
   ]
  }
 ]
};
