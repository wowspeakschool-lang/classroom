/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-will",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Simple (will)",
 "title": "will: обещания, просьбы, угрозы",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "*will* ('ll) + глагол — так говорят о будущем. А ещё так *обещают*, *просят* (Will you…?), *угрожают* и *предупреждают*.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Форма",
     "{b:will} / {b:'ll} + V\n(без to, без -s)",
     "She{b:'ll} pass the exam.\nОна сдаст экзамен."
    ],
    [
     "Обещание",
     "I{b:'ll} + V…\n(I promise)",
     "I{b:'ll} finish my essay tonight, I promise.\nЯ допишу сочинение сегодня, обещаю."
    ],
    [
     "Просьба",
     "{p:Will you} + V…?",
     "{p:Will you} help me with my maths?\nПоможешь мне с математикой?"
    ],
    [
     "Угроза",
     "…, or {b:I'll} + V\n(накажу *я*)",
     "Stop talking, or {b:I'll} call your parents!\nПрекрати болтать, или я позвоню твоим родителям!"
    ],
    [
     "Предупреж-\nдение",
     "…, or {b:you'll} + V\n(плохое случится *само*)",
     "Be careful, or {b:you'll} fall.\nОсторожно, а то упадёшь."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He will gets a part-time job.",
    "good": "He will get a part-time job.",
    "why": "После will — без *-s*."
   },
   {
    "bad": "I'll to help you, I promise.",
    "good": "I'll help you, I promise.",
    "why": "После will — без *to*."
   },
   {
    "bad": "Do you help me with this box?",
    "good": "Will you help me with this box?",
    "why": "Просьба — *Will you…?*"
   }
  ],
  "remember": "После {b:will} глагол всегда в начальной форме: will {b:help}, will {b:go} — без to, без -s, без -ing.",
  "note": "'ll — короткая форма will: I'll, you'll, he'll, she'll, we'll, they'll. В разговоре её говорят чаще.",
  "examples": [
   {
    "en": "I'll send you my notes tonight, I promise.",
    "ru": "Я пришлю тебе свои записи сегодня вечером, обещаю."
   },
   {
    "en": "Will you check my CV, please?",
    "ru": "Проверишь моё резюме, пожалуйста?"
   },
   {
    "en": "Hand in your project on time, or I'll lower your mark!",
    "ru": "Сдай проект вовремя, или я снижу тебе оценку! (угроза)"
   },
   {
    "en": "Don't run in the corridor, or you'll slip.",
    "ru": "Не бегай по коридору, а то поскользнёшься. (предупреждение)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После *will / 'll* — глагол в начальной форме. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll…*",
   "items": [
    {
     "q": "Don't worry about the test. ___ you revise for it, I promise.",
     "opts": [
      {
       "t": "I'll help",
       "ok": true,
       "why": "Обещание: *I'll* + глагол в начальной форме — I'll help."
      },
      {
       "t": "I'll helps",
       "why": "После will ('ll) окончание -s не ставят: I'll *help*."
      },
      {
       "t": "I'll to help",
       "why": "После will ('ll) — без to: I'll *help*."
      }
     ],
     "retry": {
      "q": "Don't worry, Mum. ___ my room before dinner, I promise.",
      "opts": [
       {
        "t": "I'll tidy",
        "ok": true,
        "why": "Обещание: *I'll* + глагол в начальной форме — I'll tidy."
       },
       {
        "t": "I'll tidies",
        "why": "После will ('ll) окончание -s не ставят: I'll *tidy*."
       },
       {
        "t": "I'll to tidy",
        "why": "После will ('ll) — без to: I'll *tidy*."
       }
      ]
     }
    },
    {
     "q": "Sorry, Ms Clark, ___ the page number again, please? I didn't hear it.",
     "opts": [
      {
       "t": "will you say",
       "ok": true,
       "why": "Просьба: *Will you* + глагол…? — «Скажите ещё раз, пожалуйста?»"
      },
      {
       "t": "do you say",
       "why": "*Do you say…?* — вопрос о том, что человек делает обычно. Просят — *Will you say…?*"
      },
      {
       "t": "you will say",
       "why": "В вопросе *will* стоит перед you: *will you say*."
      }
     ],
     "retry": {
      "q": "Tom, ___ me your notes from the history lesson, please? I was ill yesterday.",
      "opts": [
       {
        "t": "will you lend",
        "ok": true,
        "why": "Просьба: *Will you* + глагол…? — «Одолжишь мне записи?»"
       },
       {
        "t": "do you lend",
        "why": "*Do you lend…?* — вопрос о том, что человек делает обычно. Просят — *Will you lend…?*"
       },
       {
        "t": "you will lend",
        "why": "В вопросе *will* стоит перед you: *will you lend*."
       }
      ]
     }
    },
    {
     "q": "Stop copying my answers, or I ___ the teacher!",
     "opts": [
      {
       "t": "will tell",
       "ok": true,
       "why": "Угроза: «или я скажу учителю» — *will* + глагол: will tell."
      },
      {
       "t": "tell",
       "why": "*I tell* — так говорят о том, что бывает обычно. Угроза — о будущем: *will tell*."
      },
      {
       "t": "will telling",
       "why": "После will -ing не ставят: will *tell*."
      }
     ],
     "retry": {
      "q": "Be careful with that test tube, or you ___ it!",
      "opts": [
       {
        "t": "will break",
        "ok": true,
        "why": "Предупреждение: «а то разобьёшь» — *will* + глагол: will break."
       },
       {
        "t": "break",
        "why": "*you break* — так говорят о том, что бывает обычно. Предупреждение — о будущем: *will break*."
       },
       {
        "t": "will breaking",
        "why": "После will -ing не ставят: will *break*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Зачем здесь will?",
   "say": "Соедини фразу с тем, что делает говорящий.",
   "hint": "Обещаешь — *I'll…, I promise*. Просишь — *Will you…?* Угроза — накажет *сам говорящий* (…or I'll…). Предупреждение — плохое случится *само* (…or you'll…).",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll send you my CV tomorrow, I promise.",
       "r": "обещание",
       "why": "*I'll send…, I promise* — человек обещает прислать резюме."
      },
      {
       "l": "Will you check my essay, please?",
       "r": "просьба",
       "why": "*Will you check…?* — просьба проверить сочинение."
      },
      {
       "l": "Do that again and I'll call your parents!",
       "r": "угроза",
       "why": "Накажет сам говорящий: *I'll call* your parents — это угроза."
      },
      {
       "l": "Wear a helmet, or you'll hurt yourself.",
       "r": "предупреждение",
       "why": "Никто не наказывает — плохое случится само: *you'll hurt yourself*. Это предупреждение."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'll be on time for the interview, I promise.",
        "r": "обещание",
        "why": "*I'll be on time…, I promise* — обещание не опоздать."
       },
       {
        "l": "Will you open the window, please?",
        "r": "просьба",
        "why": "*Will you open…?* — просьба открыть окно."
       },
       {
        "l": "Stop shouting, or I'll send you to the head teacher!",
        "r": "угроза",
        "why": "Накажет сам говорящий: *I'll send* you to the head teacher — угроза."
       },
       {
        "l": "Don't run on the stairs, or you'll fall.",
        "r": "предупреждение",
        "why": "Плохое случится само: *you'll fall* — предупреждение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму ('ll) тоже засчитаем.",
   "hint": "*will* + глагол в начальной форме: без to, без -s, без -ing. Просьба: *Will you* + глагол…?",
   "items": [
    {
     "q": "The maths exam is hard, but I ___ (study) every evening this week, I promise.",
     "answers": [
      "will study",
      "'ll study"
     ],
     "why": "Обещание: *will* + глагол — will study.",
     "wrong": [
      {
       "a": [
        "will studies",
        "'ll studies"
       ],
       "why": "После will -s не ставят: will *study*."
      },
      {
       "a": [
        "will to study",
        "'ll to study"
       ],
       "why": "После will — без to: will *study*."
      },
      {
       "a": [
        "will studying",
        "'ll studying"
       ],
       "why": "После will -ing не ставят: will *study*."
      },
      {
       "a": [
        "study",
        "studies"
       ],
       "why": "Это обещание о будущем — нужен *will*: will study."
      }
     ],
     "other": "Нужно will + study.",
     "retry": {
      "q": "Sorry I was late on my first day at work. I ___ (come) on time tomorrow, I promise.",
      "answers": [
       "will come",
       "'ll come"
      ],
      "why": "Обещание: *will* + глагол — will come.",
      "wrong": [
       {
        "a": [
         "will comes",
         "'ll comes"
        ],
        "why": "После will -s не ставят: will *come*."
       },
       {
        "a": [
         "will to come",
         "'ll to come"
        ],
        "why": "После will — без to: will *come*."
       },
       {
        "a": [
         "will coming",
         "'ll coming"
        ],
        "why": "После will -ing не ставят: will *come*."
       },
       {
        "a": [
         "come",
         "came"
        ],
        "why": "Это обещание на завтра — нужен *will*: will come."
       }
      ],
      "other": "Нужно will + come."
     }
    },
    {
     "q": "Turn off your phone now, or I ___ (take) it away until the end of the lesson!",
     "answers": [
      "will take",
      "'ll take"
     ],
     "why": "Угроза: «или я заберу» — *will take*.",
     "wrong": [
      {
       "a": [
        "will takes",
        "'ll takes"
       ],
       "why": "После will -s не ставят: will *take*."
      },
      {
       "a": [
        "will to take",
        "'ll to take"
       ],
       "why": "После will — без to: will *take*."
      },
      {
       "a": [
        "take",
        "took"
       ],
       "why": "Угроза — о будущем: *will take*."
      }
     ],
     "other": "Нужно will + take.",
     "retry": {
      "q": "Stop talking, or I ___ (give) you extra homework!",
      "answers": [
       "will give",
       "'ll give"
      ],
      "why": "Угроза: «или я дам тебе дополнительное домашнее задание» — *will give*.",
      "wrong": [
       {
        "a": [
         "will gives",
         "'ll gives"
        ],
        "why": "После will -s не ставят: will *give*."
       },
       {
        "a": [
         "will to give",
         "'ll to give"
        ],
        "why": "После will — без to: will *give*."
       },
       {
        "a": [
         "give",
         "gave"
        ],
        "why": "Угроза — о будущем: *will give*."
       }
      ],
      "other": "Нужно will + give."
     }
    },
    {
     "q": "___ (you / help) me with my science project, please?",
     "answers": [
      "Will you help"
     ],
     "why": "Просьба: *Will you* + глагол…? — Will you help…?",
     "wrong": [
      {
       "a": [
        "Do you help"
       ],
       "why": "*Do you help…?* — вопрос о том, что бывает обычно. Просьба — *Will you help…?*"
      },
      {
       "a": [
        "You will help"
       ],
       "why": "В вопросе will стоит первым: *Will you help…?*"
      },
      {
       "a": [
        "Will you helps",
        "Will you to help",
        "Will you helping"
       ],
       "why": "После will — глагол в начальной форме: Will you *help*…?"
      }
     ],
     "other": "Просьба: Will you help…?",
     "retry": {
      "q": "___ (you / carry) these books to the library for me, please?",
      "answers": [
       "Will you carry"
      ],
      "why": "Просьба: *Will you* + глагол…? — Will you carry…?",
      "wrong": [
       {
        "a": [
         "Do you carry"
        ],
        "why": "*Do you carry…?* — вопрос о том, что бывает обычно. Просьба — *Will you carry…?*"
       },
       {
        "a": [
         "You will carry"
        ],
        "why": "В вопросе will стоит первым: *Will you carry…?*"
       },
       {
        "a": [
         "Will you carries",
         "Will you to carry",
         "Will you carrying"
        ],
        "why": "После will — глагол в начальной форме: Will you *carry*…?"
       }
      ],
      "other": "Просьба: Will you carry…?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Накануне экзамена",
   "hint": "Обещание — *I'll + V*. Просьба — *Will you…?* Угроза и предупреждение — *…, or I'll / you'll + V*.",
   "items": [
    {
     "names": [
      "Emma",
      "Dad"
     ],
     "scene": "Завтра у Эммы экзамен по химии, а она весь вечер сидит в телефоне.",
     "lines": [
      {
       "who": 1,
       "t": "Emma, put that phone down, or you ___ your chemistry exam tomorrow!",
       "opts": [
        {
         "t": "will fail",
         "ok": true,
         "why": "Папа предупреждает: «а то завалишь экзамен» — *will fail*."
        },
        {
         "t": "fail",
         "why": "*you fail* — о том, что бывает обычно. Экзамен завтра: *will fail*."
        },
        {
         "t": "will to fail",
         "why": "После will — без to: will *fail*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, OK. ___ revise for two hours, I promise.",
       "opts": [
        {
         "t": "I'll",
         "ok": true,
         "why": "Обещание: *I'll* + глагол — I'll revise."
        },
        {
         "t": "I'm",
         "why": "*I'm revise* — так не говорят: после am нужен глагол с -ing. Обещание — *I'll revise*."
        },
        {
         "t": "I",
         "why": "*I revise* — о том, что бывает обычно. Обещание о будущем — *I'll revise*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. And if you need anything, just ask."
      },
      {
       "who": 0,
       "t": "Thanks, Dad. ___ test me on the formulas later?",
       "opts": [
        {
         "t": "Will you",
         "ok": true,
         "why": "Просьба: *Will you test me…?* — «Проверишь меня потом?»"
        },
        {
         "t": "Do you",
         "why": "*Do you test me…?* — вопрос о том, что бывает обычно. Просьба — *Will you…?*"
        },
        {
         "t": "Are you",
         "why": "*Are you test…* — так не говорят. Просьба — *Will you test me…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. But if I see that phone again, I ___ it until Friday!",
       "opts": [
        {
         "t": "will keep",
         "ok": true,
         "why": "Угроза: «заберу его до пятницы» — *will keep*."
        },
        {
         "t": "keep",
         "why": "*I keep* — о том, что бывает обычно. Угроза — о будущем: *will keep*."
        },
        {
         "t": "will keeping",
         "why": "После will -ing не ставят: will *keep*."
        }
       ]
      }
     ],
     "why": "you'll fail — предупреждение; I'll revise — обещание; Will you test me? — просьба; I'll keep it — угроза.",
     "retry": {
      "names": [
       "Jack",
       "Mr Hill"
      ],
      "scene": "Джек пришёл в класс без домашнего задания.",
      "lines": [
       {
        "who": 1,
        "t": "Jack, where's your homework? This is the third time!"
       },
       {
        "who": 0,
        "t": "I'm sorry, Mr Hill. ___ it to you tomorrow morning, I promise.",
        "opts": [
         {
          "t": "I'll bring",
          "ok": true,
          "why": "Обещание: *I'll* + глагол — I'll bring."
         },
         {
          "t": "I bring",
          "why": "*I bring* — о том, что бывает обычно. Обещание о будущем — *I'll bring*."
         },
         {
          "t": "I'll to bring",
          "why": "После will ('ll) — без to: I'll *bring*."
         }
        ]
       },
       {
        "who": 1,
        "t": "All right. But if you forget again, I ___ your parents.",
        "opts": [
         {
          "t": "will call",
          "ok": true,
          "why": "Угроза: «позвоню твоим родителям» — *will call*."
         },
         {
          "t": "call",
          "why": "*I call* — о том, что бывает обычно. Угроза — о будущем: *will call*."
         },
         {
          "t": "will calls",
          "why": "После will -s не ставят: will *call*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I won't forget. ___ explain exercise 4 again, please? I didn't understand it.",
        "opts": [
         {
          "t": "Will you",
          "ok": true,
          "why": "Просьба: *Will you explain…?* — «Объясните ещё раз?»"
         },
         {
          "t": "Do you",
          "why": "*Do you explain…?* — вопрос о том, что бывает обычно. Просьба — *Will you…?*"
         },
         {
          "t": "You will",
          "why": "В вопросе will стоит первым: *Will you explain…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, after the lesson. And don't leave it till late at night, or you ___ too tired to do it.",
        "opts": [
         {
          "t": "will be",
          "ok": true,
          "why": "Предупреждение: «а то будешь слишком уставшим» — *will be*."
         },
         {
          "t": "are",
          "why": "*you are* — о настоящем. Предупреждение — о будущем: *will be*."
         },
         {
          "t": "will are",
          "why": "После will — начальная форма *be*: will be."
         }
        ]
       }
      ],
      "why": "I'll bring — обещание; I'll call — угроза; Will you explain? — просьба; you'll be too tired — предупреждение."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обещание, просьба или угроза?",
   "say": "Разложи фразы по столбикам.",
   "hint": "*I'll…* (часто с I promise) — обещание. *Will you…?* — просьба. *…, or I'll / you'll…* — угроза или предупреждение.",
   "items": [
    {
     "cols": [
      "Обещание",
      "Просьба",
      "Угроза / предупреждение"
     ],
     "why": "I'll + V — обещание; Will you + V? — просьба; …, or I'll / you'll + V — угроза или предупреждение.",
     "cards": [
      {
       "t": "I'll finish the report by Friday, I promise.",
       "c": 0,
       "why": "*I'll finish…, I promise* — обещание."
      },
      {
       "t": "Will you sign this form, please?",
       "c": 1,
       "why": "*Will you sign…?* — просьба."
      },
      {
       "t": "Hand in your homework on time, or I'll lower your mark!",
       "c": 2,
       "why": "*…, or I'll lower your mark* — угроза учителя."
      },
      {
       "t": "I'll never be late for class again.",
       "c": 0,
       "why": "*I'll never be late* — обещание больше не опаздывать."
      },
      {
       "t": "Will you turn the music down, please?",
       "c": 1,
       "why": "*Will you turn…?* — просьба."
      },
      {
       "t": "Be careful with the scissors, or you'll cut yourself.",
       "c": 2,
       "why": "*…, or you'll cut yourself* — предупреждение."
      }
     ],
     "retry": {
      "cols": [
       "Обещание",
       "Просьба",
       "Угроза / предупреждение"
      ],
      "why": "I'll + V — обещание; Will you + V? — просьба; …, or I'll / you'll + V — угроза или предупреждение.",
      "cards": [
       {
        "t": "I'll call you after the interview, I promise.",
        "c": 0,
        "why": "*I'll call…, I promise* — обещание."
       },
       {
        "t": "Will you pass me the dictionary, please?",
        "c": 1,
        "why": "*Will you pass…?* — просьба."
       },
       {
        "t": "Stop running in the corridor, or you'll get a detention!",
        "c": 2,
        "why": "*…, or you'll get a detention* — угроза: оставят после уроков."
       },
       {
        "t": "I'll do the washing-up tonight, Mum.",
        "c": 0,
        "why": "*I'll do the washing-up* — обещание маме."
       },
       {
        "t": "Will you help me fill in this application form?",
        "c": 1,
        "why": "*Will you help…?* — просьба."
       },
       {
        "t": "Don't touch the oven, or you'll burn your hand.",
        "c": 2,
        "why": "*…, or you'll burn your hand* — предупреждение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы после will",
   "hint": "Ищи *will*, *'ll* (I'll, you'll) и *Will you…?* Отмечай глагол сразу после них, а не само will.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после will / 'll.",
     "text": "Mr Brown: Listen, everyone. The exam starts at nine. Don't be late, or you'll miss it. Will you switch off your phones now? I'll collect the papers at twelve.",
     "ok": [
      14,
      18,
      24
     ],
     "notes": {
      "2": "Listen — просьба-приказ без will.",
      "6": "starts — экзамен по расписанию, will здесь нет.",
      "10": "be стоит после Don't, а не после will.",
      "13": "you'll — это само will. Отметить нужно глагол после него.",
      "16": "Will — само will. Отметить нужно глагол после you.",
      "23": "I'll — это само will. Отметить нужно глагол после него.",
      "14": "miss — после you'll: предупреждение.",
      "18": "switch — после Will you…?: просьба.",
      "24": "collect — после I'll."
     },
     "why": "После will / 'll — глагол в начальной форме: you'll *miss*, Will you *switch* off…?, I'll *collect*.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после will / 'll.",
      "text": "Ms Lee: Your projects are due on Friday. Don't leave them until Thursday, or you'll run out of time. Will you email them to me? I'll mark them at the weekend.",
      "ok": [
       15,
       21,
       26
      ],
      "notes": {
       "4": "are — без will: проекты сдавать в пятницу.",
       "9": "leave стоит после Don't, а не после will.",
       "14": "you'll — это само will. Отметить нужно глагол после него.",
       "19": "Will — само will. Отметить нужно глагол после you.",
       "25": "I'll — это само will. Отметить нужно глагол после него.",
       "15": "run (out of time) — после you'll: предупреждение.",
       "21": "email — после Will you…?: просьба.",
       "26": "mark — после I'll: обещание."
      },
      "why": "После will / 'll — глагол в начальной форме: you'll *run* out of time, Will you *email*…?, I'll *mark*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши фразу так, как сказано в задании.",
   "hint": "Просьба: *Will you* + глагол…? Обещание: *I'll* + глагол… (без to).",
   "items": [
    {
     "src": "Please check my essay.",
     "task": "Попроси с *Will you…?*",
     "answers": [
      "Will you check my essay?",
      "Will you check my essay, please?",
      "Will you please check my essay?"
     ],
     "why": "Просьба: *Will you* + глагол — Will you check my essay?",
     "wrong": [
      {
       "a": [
        "Do you check my essay?",
        "Do you check my essay, please?"
       ],
       "why": "*Do you check…?* — вопрос о том, что бывает обычно. Просьба — *Will you check…?*"
      },
      {
       "a": [
        "You will check my essay?",
        "You will check my essay, please?"
       ],
       "why": "В вопросе will стоит первым: *Will you check…?*"
      },
      {
       "a": [
        "Will you to check my essay?",
        "Will you checking my essay?"
       ],
       "why": "После will — начальная форма: Will you *check*…?"
      }
     ],
     "other": "Схема: Will you check my essay (, please)?",
     "retry": {
      "src": "Please lend me your calculator.",
      "task": "Попроси с *Will you…?*",
      "answers": [
       "Will you lend me your calculator?",
       "Will you lend me your calculator, please?",
       "Will you please lend me your calculator?"
      ],
      "why": "Просьба: *Will you* + глагол — Will you lend me your calculator?",
      "wrong": [
       {
        "a": [
         "Do you lend me your calculator?",
         "Do you lend me your calculator, please?"
        ],
        "why": "*Do you lend…?* — вопрос о том, что бывает обычно. Просьба — *Will you lend…?*"
       },
       {
        "a": [
         "You will lend me your calculator?",
         "You will lend me your calculator, please?"
        ],
        "why": "В вопросе will стоит первым: *Will you lend…?*"
       },
       {
        "a": [
         "Will you to lend me your calculator?",
         "Will you lending me your calculator?"
        ],
        "why": "После will — начальная форма: Will you *lend*…?"
       }
      ],
      "other": "Схема: Will you lend me your calculator (, please)?"
     }
    },
    {
     "src": "I promise to send the application today.",
     "task": "Пообещай с *I'll…*",
     "answers": [
      "I'll send the application today.",
      "I will send the application today.",
      "I'll send the application today, I promise.",
      "I will send the application today, I promise.",
      "I promise I'll send the application today.",
      "I promise I will send the application today."
     ],
     "why": "Обещание: *I'll* + глагол без to — I'll send the application today.",
     "wrong": [
      {
       "a": [
        "I'll to send the application today.",
        "I will to send the application today.",
        "I'll to send the application today, I promise."
       ],
       "why": "После will — без to: I'll *send*."
      },
      {
       "a": [
        "I send the application today.",
        "I send the application today, I promise."
       ],
       "why": "*I send* — о том, что бывает обычно. Обещание — *I'll send*."
      }
     ],
     "other": "Схема: I'll send the application today.",
     "retry": {
      "src": "I promise to phone you after the exam.",
      "task": "Пообещай с *I'll…*",
      "answers": [
       "I'll phone you after the exam.",
       "I will phone you after the exam.",
       "I'll phone you after the exam, I promise.",
       "I will phone you after the exam, I promise.",
       "I promise I'll phone you after the exam.",
       "I promise I will phone you after the exam."
      ],
      "why": "Обещание: *I'll* + глагол без to — I'll phone you after the exam.",
      "wrong": [
       {
        "a": [
         "I'll to phone you after the exam.",
         "I will to phone you after the exam.",
         "I'll to phone you after the exam, I promise."
        ],
        "why": "После will — без to: I'll *phone*."
       },
       {
        "a": [
         "I phone you after the exam.",
         "I phone you after the exam, I promise."
        ],
        "why": "*I phone* — о том, что бывает обычно. Обещание — *I'll phone*."
       }
      ],
      "other": "Схема: I'll phone you after the exam."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "После will — начальная форма глагола: без to, без -s, без -ing. Просьба — *Will you…?*",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'll bring your book back tomorrow, I promise.",
       "ok": true,
       "why": "Всё верно: обещание — *I'll bring*.",
       "brief": "I'll + V — обещание."
      },
      {
       "s": "Will you to help me with this box?",
       "ok": false,
       "why": "После will — без to: Will you *help* me…?",
       "brief": "Без to: Will you help?"
      },
      {
       "s": "Be quiet, or you'll wake the baby.",
       "ok": true,
       "why": "Всё верно: предупреждение — *you'll wake*.",
       "brief": "or you'll + V — предупреждение."
      },
      {
       "s": "She will gets a part-time job in the summer.",
       "ok": false,
       "why": "После will -s не ставят: She will *get*…",
       "brief": "will get, без -s."
      },
      {
       "s": "Do it again and I'll tell your mum!",
       "ok": true,
       "why": "Всё верно: угроза — *I'll tell*.",
       "brief": "I'll + V — угроза."
      }
     ],
     "why": "will / 'll + глагол без to, -s и -ing. Will you…? — просьба.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I will do my best at the interview, I promise.",
        "ok": true,
        "why": "Всё верно: обещание — *I will do*.",
        "brief": "will + V — обещание."
       },
       {
        "s": "Will you explain this rule again, please?",
        "ok": true,
        "why": "Всё верно: просьба — *Will you explain…?*",
        "brief": "Will you + V? — просьба."
       },
       {
        "s": "Hurry up, or we'll missing the bus.",
        "ok": false,
        "why": "После will -ing не ставят: we'll *miss* the bus.",
        "brief": "we'll miss."
       },
       {
        "s": "He'll to call you later.",
        "ok": false,
        "why": "После will ('ll) — без to: He'll *call* you later.",
        "brief": "Без to: He'll call."
       },
       {
        "s": "Stop it, or I'll take your phone!",
        "ok": true,
        "why": "Всё верно: угроза — *I'll take*.",
        "brief": "or I'll + V — угроза."
       }
      ],
      "why": "will / 'll + глагол без to, -s и -ing. Will you…? — просьба."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Просьба: *Will you* + глагол…? Предупреждение и угроза: …, *or you'll / I'll* + глагол.",
   "items": [
    {
     "ru": "Ты поможешь мне выбрать профессию?",
     "words": [
      "will",
      "you",
      "help",
      "me",
      "choose",
      "a",
      "career"
     ],
     "extra": [
      "do"
     ],
     "answer": "Will you help me choose a career?",
     "why": "Просьба: *Will you* + глагол — Will you help me…?",
     "extraWhy": {
      "do": "Просьба о будущем — *Will you…?*, do здесь не нужен."
     },
     "wrong": [
      {
       "a": "You will help me choose a career?",
       "why": "В вопросе will стоит первым: *Will you help…?*"
      }
     ],
     "other": "Начни с Will you…",
     "retry": {
      "ru": "Одолжишь мне свою ручку, пожалуйста?",
      "words": [
       "will",
       "you",
       "lend",
       "me",
       "your",
       "pen,",
       "please"
      ],
      "extra": [
       "do"
      ],
      "answer": "Will you lend me your pen, please?",
      "alt": [
       "Will you please lend me your pen?"
      ],
      "why": "Просьба: *Will you* + глагол — Will you lend me…?",
      "extraWhy": {
       "do": "Просьба о будущем — *Will you…?*, do здесь не нужен."
      },
      "wrong": [
       {
        "a": "You will lend me your pen, please?",
        "why": "В вопросе will стоит первым: *Will you lend…?*"
       }
      ],
      "other": "Начни с Will you…"
     }
    },
    {
     "ru": "Не опаздывай, а то пропустишь собеседование.",
     "words": [
      "don't",
      "be",
      "late,",
      "or",
      "you'll",
      "miss",
      "the",
      "interview"
     ],
     "extra": [
      "missing"
     ],
     "answer": "Don't be late, or you'll miss the interview.",
     "why": "Предупреждение: …, *or you'll* + глагол — you'll miss.",
     "extraWhy": {
      "missing": "После 'll -ing не ставят: you'll *miss*."
     },
     "wrong": [
      {
       "a": "Don't be late, or miss you'll the interview.",
       "why": "Сначала you'll, потом глагол: *you'll miss*."
      }
     ],
     "other": "Начни с Don't be late, потом or you'll…",
     "retry": {
      "ru": "Убери телефон, или я его заберу!",
      "words": [
       "put",
       "your",
       "phone",
       "away,",
       "or",
       "I'll",
       "take",
       "it"
      ],
      "extra": [
       "takes"
      ],
      "answer": "Put your phone away, or I'll take it!",
      "alt": [
       "Put away your phone, or I'll take it!"
      ],
      "why": "Угроза: …, *or I'll* + глагол — I'll take it.",
      "extraWhy": {
       "takes": "После 'll -s не ставят: I'll *take*."
      },
      "wrong": [
       {
        "a": "Put your phone away, or take I'll it!",
        "why": "Сначала I'll, потом глагол: *I'll take*."
       }
      ],
      "other": "Начни с Put your phone away, потом or I'll…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will / 'll — начальная форма глагола: без -s, без -ing, без -ed.",
   "items": [
    {
     "s": "I will sends you the photos tonight, I promise.",
     "bad": 2,
     "fix": [
      "send"
     ],
     "why": "После will -s не ставят: I will *send*.",
     "wrong": [
      {
       "a": [
        "sending",
        "sent"
       ],
       "why": "После will — начальная форма: *send*."
      }
     ],
     "pick": {
      "1": "*will* на месте — ошибка в глаголе после него.",
      "8": "I promise — верно: так подчёркивают обещание."
     },
     "retry": {
      "s": "My sister will helps me with my French homework.",
      "bad": 3,
      "fix": [
       "help"
      ],
      "why": "После will -s не ставят: will *help*.",
      "wrong": [
       {
        "a": [
         "helping",
         "helped"
        ],
        "why": "После will — начальная форма: *help*."
       }
      ],
      "pick": {
       "2": "*will* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Be careful, or you will falling off the ladder.",
     "bad": 5,
     "fix": [
      "fall"
     ],
     "why": "После will -ing не ставят: you will *fall*.",
     "wrong": [
      {
       "a": [
        "falls",
        "fell"
       ],
       "why": "После will — начальная форма: *fall*."
      }
     ],
     "pick": {
      "4": "*will* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "Hurry up, or we will missed the train.",
      "bad": 5,
      "fix": [
       "miss"
      ],
      "why": "После will -ed не ставят: we will *miss*.",
      "wrong": [
       {
        "a": [
         "missing",
         "misses"
        ],
        "why": "После will — начальная форма: *miss*."
       }
      ],
      "pick": {
       "4": "*will* на месте — ошибка в глаголе после него."
      }
     }
    }
   ]
  }
 ]
};
