/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-should",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "should/shouldn't",
 "title": "should: даём совет",
 "video": "10+/Shouldn't+safety and crime prevention.mp4",
 "memo": {
  "rule": "*should* — «следует, стоит, лучше бы»: так дают совет. После should — глагол *без to*, и should никогда не меняется.",
  "table": {
   "head": [
    "Проблема",
    "Совет"
   ],
   "rows": [
    [
     "I'm always tired.\nЯ всё время устаю.",
     "You {b:should} go to bed earlier.\nТебе стоит ложиться пораньше."
    ],
    [
     "I've got a test tomorrow.\nУ меня завтра контрольная.",
     "You {b:should} revise tonight.\nТебе стоит повторить сегодня вечером."
    ],
    [
     "Tom's English is weak.\nУ Тома слабый английский.",
     "He {b:should} read more in English.\nЕму стоит больше читать по-английски."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I, you, we, they",
      "We {b:should} {g:help} our friends.\nНам следует помогать друзьям."
     ],
     [
      "he, she, it",
      "She {b:should} {g:see} a doctor.\nЕй стоит сходить к врачу.\n*should* без -s, глагол без -s"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You should to see a doctor.",
    "good": "You should see a doctor.",
    "why": "После *should* — без to."
   },
   {
    "bad": "She shoulds study more.",
    "good": "She should study more.",
    "why": "*should* не меняется: без -s."
   },
   {
    "bad": "He should goes to bed.",
    "good": "He should go to bed.",
    "why": "После should — глагол без -s."
   }
  ],
  "remember": "{b:should} + глагол *без to и без -s*: You {b:should} {g:try}. He {b:should} {g:try}.",
  "note": "*should* — мягкий совет, «стоит». Это не приказ и не строгое правило.",
  "examples": [
   {
    "en": "You should make a revision timetable.",
    "ru": "Тебе стоит составить план повторения."
   },
   {
    "en": "He should ask his teacher for help.",
    "ru": "Ему следует попросить учителя о помощи."
   },
   {
    "en": "We should take regular breaks when we study.",
    "ru": "Нам стоит делать перерывы, когда мы занимаемся."
   },
   {
    "en": "You look tired — you should get some rest.",
    "ru": "Ты выглядишь усталым — тебе стоит отдохнуть."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Проблема и совет",
   "say": "Соедини проблему с подходящим советом.",
   "hint": "Прочитай проблему и подумай, что бы ты посоветовал другу. Совет начинается с You should …",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a headache.",
       "r": "You should take a break from the computer.",
       "why": "Болит голова — стоит отдохнуть от компьютера."
      },
      {
       "l": "I don't understand the homework.",
       "r": "You should ask your teacher.",
       "why": "Не понимаешь задание — стоит спросить учителя."
      },
      {
       "l": "I'm always late for school.",
       "r": "You should get up earlier.",
       "why": "Опаздываешь — стоит вставать раньше."
      },
      {
       "l": "I'm worried about my exams.",
       "r": "You should make a revision plan.",
       "why": "Волнуешься из-за экзаменов — стоит составить план повторения."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm hungry.",
        "r": "You should have a sandwich.",
        "why": "Хочешь есть — стоит съесть бутерброд."
       },
       {
        "l": "My spelling is terrible.",
        "r": "You should read more books.",
        "why": "Плохая орфография — стоит больше читать."
       },
       {
        "l": "I can't sleep at night.",
        "r": "You should turn off your phone before bed.",
        "why": "Не спится — стоит выключать телефон перед сном."
       },
       {
        "l": "I forgot my password.",
        "r": "You should ask the IT teacher to help you.",
        "why": "Забыл пароль — стоит попросить помощи у учителя информатики."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "should не меняется, а после него — глагол без to и без -s.",
   "items": [
    {
     "q": "You look tired. You ___ go to bed earlier.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Совет — *should* + глагол без to: should go."
      },
      {
       "t": "should to",
       "why": "После *should* не ставят to: should go."
      },
      {
       "t": "shoulds",
       "why": "*should* никогда не меняется: без -s."
      }
     ],
     "retry": {
      "q": "Your room is a mess. You ___ tidy it.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Совет — *should* + глагол без to: should tidy."
       },
       {
        "t": "should to",
        "why": "После *should* не ставят to: should tidy."
       },
       {
        "t": "shoulds",
        "why": "*should* никогда не меняется: без -s."
       }
      ]
     }
    },
    {
     "q": "Kate wants to get better marks. She should ___ harder.",
     "opts": [
      {
       "t": "work",
       "ok": true,
       "why": "После should — глагол в начальной форме: should *work*."
      },
      {
       "t": "works",
       "why": "После should глагол без -s, даже с she: should work."
      },
      {
       "t": "working",
       "why": "После should не бывает -ing: should work."
      }
     ],
     "retry": {
      "q": "Jack's English isn't very good. He should ___ more films in English.",
      "opts": [
       {
        "t": "watch",
        "ok": true,
        "why": "После should — глагол в начальной форме: should *watch*."
       },
       {
        "t": "watches",
        "why": "После should глагол без -s, даже с he: should watch."
       },
       {
        "t": "to watch",
        "why": "После should не ставят to: should watch."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — совет?",
     "opts": [
      {
       "t": "You should drink more water.",
       "ok": true,
       "why": "*should* — совет: «тебе стоит пить больше воды»."
      },
      {
       "t": "You drink more water.",
       "why": "Это просто факт: «ты пьёшь больше воды». Для совета нужно *should*."
      },
      {
       "t": "You should to drink more water.",
       "why": "После should — без to: You should drink more water."
      }
     ],
     "retry": {
      "q": "Какое предложение — совет?",
      "opts": [
       {
        "t": "He should check his answers.",
        "ok": true,
        "why": "*should* — совет: «ему стоит проверить ответы»."
       },
       {
        "t": "He checks his answers.",
        "why": "Это просто факт: «он проверяет ответы». Для совета нужно *should*."
       },
       {
        "t": "He should checks his answers.",
        "why": "После should — глагол без -s: should check."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экзамены на носу",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Совет — should + глагол без to и без -s.",
   "items": [
    {
     "names": [
      "Lily",
      "Tom"
     ],
     "scene": "Лили волнуется перед экзаменами, Том даёт ей советы.",
     "lines": [
      {
       "who": 0,
       "t": "I've got three exams next week and I don't know where to start!"
      },
      {
       "who": 1,
       "t": "Don't panic. You ___ make a revision timetable.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет — *should* + глагол: should make."
        },
        {
         "t": "should to",
         "why": "После *should* не ставят to: should make."
        },
        {
         "t": "shoulds",
         "why": "*should* не меняется: без -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. But I always fall asleep over my books!"
      },
      {
       "who": 1,
       "t": "Then you should ___ short breaks every hour.",
       "opts": [
        {
         "t": "take",
         "ok": true,
         "why": "После should — начальная форма глагола: should *take*."
        },
        {
         "t": "taking",
         "why": "После should не бывает -ing: should take."
        },
        {
         "t": "to take",
         "why": "После should не ставят to: should take."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my brother plays loud music all the time."
      },
      {
       "who": 1,
       "t": "He ___ use headphones! Or you could go to the library.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет брату — *should*: he should use."
        },
        {
         "t": "shoulds",
         "why": "*should* не меняется: без -s, даже с he."
        },
        {
         "t": "should to",
         "why": "После *should* не ставят to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks, Tom. You should ___ a teacher one day!",
       "opts": [
        {
         "t": "become",
         "ok": true,
         "why": "После should — начальная форма: should *become*."
        },
        {
         "t": "becomes",
         "why": "После should — глагол без -s: should become."
        }
       ]
      }
     ],
     "why": "Каждый совет — should + глагол без to и без -s: should make, should take, should use, should become.",
     "retry": {
      "names": [
       "Ben",
       "Sara"
      ],
      "scene": "У Бена проблемы с новым ноутбуком, Сара помогает советами.",
      "lines": [
       {
        "who": 0,
        "t": "My new laptop is so slow, and I need it for my school project!"
       },
       {
        "who": 1,
        "t": "You ___ delete the games you don't play.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Совет — *should* + глагол: should delete."
         },
         {
          "t": "should to",
          "why": "После *should* не ставят to: should delete."
         },
         {
          "t": "shoulds",
          "why": "*should* не меняется: без -s."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And I keep forgetting my password."
       },
       {
        "who": 1,
        "t": "Then you should ___ it down in a notebook at home.",
        "opts": [
         {
          "t": "write",
          "ok": true,
          "why": "После should — начальная форма глагола: should *write*."
         },
         {
          "t": "writing",
          "why": "После should не бывает -ing: should write."
         },
         {
          "t": "to write",
          "why": "После should не ставят to: should write."
         }
        ]
       },
       {
        "who": 0,
        "t": "My sister uses it too, and she downloads everything!"
       },
       {
        "who": 1,
        "t": "She ___ ask you first! It's your laptop.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Совет сестре — *should*: she should ask."
         },
         {
          "t": "shoulds",
          "why": "*should* не меняется: без -s, даже с she."
         },
         {
          "t": "should to",
          "why": "После *should* не ставят to."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Sara. You should ___ an IT expert!",
        "opts": [
         {
          "t": "become",
          "ok": true,
          "why": "После should — начальная форма: should *become*."
         },
         {
          "t": "becomes",
          "why": "После should — глагол без -s: should become."
         }
        ]
       }
      ],
      "why": "Каждый совет — should + глагол без to и без -s: should delete, should write, should ask, should become."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Дай совет: should + глагол",
   "say": "Впиши should и глагол из скобок.",
   "hint": "should + глагол в начальной форме: без to, без -s, без -ing.",
   "items": [
    {
     "q": "You've got a cold. You ___ (stay) in bed.",
     "answers": [
      "should stay"
     ],
     "why": "Совет — *should stay*.",
     "wrong": [
      {
       "a": [
        "should to stay"
       ],
       "why": "После should не ставят to: should stay."
      },
      {
       "a": [
        "should stays"
       ],
       "why": "После should — глагол без -s: should stay."
      },
      {
       "a": [
        "stay"
       ],
       "why": "Нужен совет — добавь *should*: should stay."
      }
     ],
     "other": "Нужно два слова: should + глагол.",
     "retry": {
      "q": "You're always tired. You ___ (sleep) more.",
      "answers": [
       "should sleep"
      ],
      "why": "Совет — *should sleep*.",
      "wrong": [
       {
        "a": [
         "should to sleep"
        ],
        "why": "После should не ставят to: should sleep."
       },
       {
        "a": [
         "should sleeps"
        ],
        "why": "После should — глагол без -s: should sleep."
       },
       {
        "a": [
         "sleep"
        ],
        "why": "Нужен совет — добавь *should*: should sleep."
       }
      ],
      "other": "Нужно два слова: should + глагол."
     }
    },
    {
     "q": "Max often forgets his homework. He ___ (write) it in his diary.",
     "answers": [
      "should write"
     ],
     "why": "Совет — *should write*, глагол без -s даже с he.",
     "wrong": [
      {
       "a": [
        "should writes"
       ],
       "why": "После should — глагол без -s: should write."
      },
      {
       "a": [
        "shoulds write"
       ],
       "why": "*should* не меняется: без -s."
      },
      {
       "a": [
        "should to write"
       ],
       "why": "После should не ставят to."
      }
     ],
     "other": "Нужно два слова: should + глагол.",
     "retry": {
      "q": "Anna can't find her books. She ___ (keep) her desk tidy.",
      "answers": [
       "should keep"
      ],
      "why": "Совет — *should keep*, глагол без -s даже с she.",
      "wrong": [
       {
        "a": [
         "should keeps"
        ],
        "why": "После should — глагол без -s: should keep."
       },
       {
        "a": [
         "shoulds keep"
        ],
        "why": "*should* не меняется: без -s."
       },
       {
        "a": [
         "should to keep"
        ],
        "why": "После should не ставят to."
       }
      ],
      "other": "Нужно два слова: should + глагол."
     }
    },
    {
     "q": "We want to pass the exam. We ___ (start) revising now.",
     "answers": [
      "should start"
     ],
     "why": "Совет — *should start*.",
     "wrong": [
      {
       "a": [
        "should starting"
       ],
       "why": "После should не бывает -ing: should start."
      },
      {
       "a": [
        "should to start"
       ],
       "why": "После should не ставят to."
      }
     ],
     "other": "Нужно два слова: should + глагол.",
     "retry": {
      "q": "The test is difficult. They ___ (read) the questions carefully.",
      "answers": [
       "should read"
      ],
      "why": "Совет — *should read*.",
      "wrong": [
       {
        "a": [
         "should reading"
        ],
        "why": "После should не бывает -ing: should read."
       },
       {
        "a": [
         "should to read"
        ],
        "why": "После should не ставят to."
       }
      ],
      "other": "Нужно два слова: should + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери совет",
   "say": "Одно слово лишнее.",
   "hint": "Кому совет → should → глагол → остальное.",
   "items": [
    {
     "ru": "Тебе стоит записаться в школьную футбольную команду.",
     "words": [
      "you",
      "should",
      "join",
      "the",
      "school",
      "football",
      "team"
     ],
     "extra": [
      "to"
     ],
     "answer": "You should join the school football team.",
     "alt": [],
     "why": "*should* + глагол без to: should join.",
     "extraWhy": {
      "to": "После should to не ставят."
     },
     "wrong": [
      {
       "a": "You should the school football team join",
       "why": "Глагол стоит сразу после should: should *join* the school football team."
      }
     ],
     "other": "Начни с You should join …",
     "retry": {
      "ru": "Ему стоит меньше времени проводить в интернете.",
      "words": [
       "he",
       "should",
       "spend",
       "less",
       "time",
       "online"
      ],
      "extra": [
       "to"
      ],
      "answer": "He should spend less time online.",
      "alt": [],
      "why": "*should* + глагол без to: should spend.",
      "extraWhy": {
       "to": "После should to не ставят."
      },
      "wrong": [
       {
        "a": "He should spend online less time",
        "why": "Сначала «сколько времени» (less time), потом online."
       }
      ],
      "other": "Начни с He should spend …"
     }
    },
    {
     "ru": "Ей стоит повторять каждый вечер.",
     "words": [
      "she",
      "should",
      "revise",
      "every",
      "evening"
     ],
     "extra": [
      "revises"
     ],
     "answer": "She should revise every evening.",
     "alt": [
      "Every evening she should revise."
     ],
     "why": "После should — глагол без -s: should revise.",
     "extraWhy": {
      "revises": "После should глагол без -s, даже с she."
     },
     "wrong": [
      {
       "a": "She revise should every evening",
       "why": "*should* стоит перед глаголом: She should revise."
      }
     ],
     "other": "Начни с She should …",
     "retry": {
      "ru": "Ему стоит пить больше воды.",
      "words": [
       "he",
       "should",
       "drink",
       "more",
       "water"
      ],
      "extra": [
       "drinks"
      ],
      "answer": "He should drink more water.",
      "alt": [],
      "why": "После should — глагол без -s: should drink.",
      "extraWhy": {
       "drinks": "После should глагол без -s, даже с he."
      },
      "wrong": [
       {
        "a": "He drink should more water",
        "why": "*should* стоит перед глаголом: He should drink."
       }
      ],
      "other": "Начни с He should …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы после should",
   "hint": "После should стоит глагол-действие в начальной форме: should *go*, should *ask*.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые идут после should.",
     "text": "Dear Ollie, you asked me about your new school. First, you should smile at everyone. You should join a club, like the drama club. You should also ask questions in class. And you should be patient — it takes time to make new friends!",
     "ok": [
      12,
      17,
      27,
      34
     ],
     "notes": {
      "11": "*should* — это слово-совет, а нужно нажать на глагол после него.",
      "41": "*make* стоит после it takes time to, а не после should."
     },
     "why": "Глаголы после should: smile, join, ask, be. Они всегда в начальной форме — без to, без -s.",
     "retry": {
      "task": "Нажми на все глаголы, которые идут после should.",
      "text": "Hi Mia, here are my tips for the exams. You should start early. You should make a study plan. You should also get enough sleep. And you should eat well — your brain needs energy!",
      "ok": [
       11,
       15,
       22,
       28
      ],
      "notes": {
       "10": "*should* — это слово-совет, а нужно нажать на глагол после него.",
       "33": "*needs* — не после should: это просто «мозгу нужна энергия»."
      },
      "why": "Глаголы после should: start, make, get, eat. Они всегда в начальной форме — без to, без -s."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай совет с should",
   "say": "Напиши всё предложение целиком.",
   "hint": "Совет: кому + should + глагол без to.",
   "items": [
    {
     "src": "Why don't you ask your teacher for help?",
     "task": "Скажи то же самое с You should …",
     "answers": [
      "You should ask your teacher for help."
     ],
     "why": "Совет — *You should ask* …",
     "wrong": [
      {
       "a": [
        "You should to ask your teacher for help."
       ],
       "why": "После should — без to."
      },
      {
       "a": [
        "You should asking your teacher for help."
       ],
       "why": "После should не бывает -ing: should ask."
      }
     ],
     "other": "Начни так: You should ask …",
     "retry": {
      "src": "Why don't you join the school chess club?",
      "task": "Скажи то же самое с You should …",
      "answers": [
       "You should join the school chess club."
      ],
      "why": "Совет — *You should join* …",
      "wrong": [
       {
        "a": [
         "You should to join the school chess club."
        ],
        "why": "После should — без to."
       },
       {
        "a": [
         "You should joining the school chess club."
        ],
        "why": "После should не бывает -ing: should join."
       }
      ],
      "other": "Начни так: You should join …"
     }
    },
    {
     "src": "It's a good idea for Tom to see a doctor.",
     "task": "Дай совет: начни с Tom should …",
     "answers": [
      "Tom should see a doctor."
     ],
     "why": "Совет — *Tom should see* a doctor: глагол без -s.",
     "wrong": [
      {
       "a": [
        "Tom should sees a doctor."
       ],
       "why": "После should — глагол без -s: should see."
      },
      {
       "a": [
        "Tom shoulds see a doctor."
       ],
       "why": "*should* не меняется: без -s."
      }
     ],
     "other": "Начни так: Tom should see …",
     "retry": {
      "src": "It's a good idea for Emma to apply to that college.",
      "task": "Дай совет: начни с Emma should …",
      "answers": [
       "Emma should apply to that college."
      ],
      "why": "Совет — *Emma should apply*: глагол без -s.",
      "wrong": [
       {
        "a": [
         "Emma should applies to that college."
        ],
        "why": "После should — глагол без -s: should apply."
       },
       {
        "a": [
         "Emma shoulds apply to that college."
        ],
        "why": "*should* не меняется: без -s."
       }
      ],
      "other": "Начни так: Emma should apply …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "should + глагол без to, без -s, без -ing; should не меняется.",
   "items": [
    {
     "q": "Правильно ли составлен совет?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "should + глагол в начальной форме.",
     "rows": [
      {
       "s": "You should listen to your parents.",
       "ok": true,
       "why": "should + listen — верно.",
       "brief": "should listen — верно."
      },
      {
       "s": "She should to see a dentist.",
       "ok": false,
       "why": "После should — без to: She should *see* a dentist.",
       "brief": "Нужно should see."
      },
      {
       "s": "He should studies more.",
       "ok": false,
       "why": "После should — глагол без -s: He should *study* more.",
       "brief": "Нужно should study."
      },
      {
       "s": "We should recycle more paper.",
       "ok": true,
       "why": "should + recycle — верно.",
       "brief": "should recycle — верно."
      },
      {
       "s": "Kate shoulds go home.",
       "ok": false,
       "why": "*should* не меняется: Kate *should* go home.",
       "brief": "Нужно should."
      }
     ],
     "retry": {
      "q": "Правильно ли составлен совет?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "should + глагол в начальной форме.",
      "rows": [
       {
        "s": "You should check your spelling.",
        "ok": true,
        "why": "should + check — верно.",
        "brief": "should check — верно."
       },
       {
        "s": "He should to call his mum.",
        "ok": false,
        "why": "После should — без to: He should *call* his mum.",
        "brief": "Нужно should call."
       },
       {
        "s": "She should goes to bed earlier.",
        "ok": false,
        "why": "После should — глагол без -s: She should *go* to bed earlier.",
        "brief": "Нужно should go."
       },
       {
        "s": "They should wear helmets.",
        "ok": true,
        "why": "should + wear — верно.",
        "brief": "should wear — верно."
       },
       {
        "s": "Tom should eating more fruit.",
        "ok": false,
        "why": "После should не бывает -ing: Tom should *eat* more fruit.",
        "brief": "Нужно should eat."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь каждый совет: should + глагол без to и без -s.",
   "items": [
    {
     "q": "Три совета написаны правильно, а в одном — ошибка. Найди его.",
     "why": "После should — глагол в начальной форме, без to.",
     "cards": [
      {
       "t": "You should to rest.",
       "ok": true,
       "why": "Ошибка: после should — без to. Правильно: You should rest."
      },
      {
       "t": "You should rest.",
       "why": "should + rest — верно."
      },
      {
       "t": "He should rest.",
       "why": "should + rest — верно, с he тоже без -s."
      },
      {
       "t": "We should rest more.",
       "why": "should + rest — верно."
      }
     ],
     "retry": {
      "q": "Три совета написаны правильно, а в одном — ошибка. Найди его.",
      "why": "После should — глагол в начальной форме, без -s.",
      "cards": [
       {
        "t": "She should reads more.",
        "ok": true,
        "why": "Ошибка: после should — глагол без -s. Правильно: She should read more."
       },
       {
        "t": "She should read more.",
        "why": "should + read — верно."
       },
       {
        "t": "I should read more.",
        "why": "should + read — верно."
       },
       {
        "t": "They should read more.",
        "why": "should + read — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильно.",
   "hint": "should не меняется; после should — глагол без -s и без -ing.",
   "items": [
    {
     "s": "Mark should plays the guitar every day.",
     "bad": 2,
     "fix": [
      "play"
     ],
     "why": "После should — глагол без -s: should *play*.",
     "wrong": [
      {
       "a": [
        "playing"
       ],
       "why": "После should не бывает -ing: should *play*."
      }
     ],
     "retry": {
      "s": "Lucy should takes the bus — it's raining.",
      "bad": 2,
      "fix": [
       "take"
      ],
      "why": "После should — глагол без -s: should *take*.",
      "wrong": [
       {
        "a": [
         "taking"
        ],
        "why": "После should не бывает -ing: should *take*."
       }
      ]
     }
    },
    {
     "s": "You shoulds switch off your phone in class.",
     "bad": 1,
     "fix": [
      "should"
     ],
     "why": "*should* не меняется: You *should* switch off.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "Нужно одно слово — should, без to."
      }
     ],
     "retry": {
      "s": "Everyone shoulds wear a helmet on a bike.",
      "bad": 1,
      "fix": [
       "should"
      ],
      "why": "*should* не меняется: Everyone *should* wear.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "Нужно одно слово — should, без to."
       }
      ]
     }
    }
   ]
  }
 ]
};
