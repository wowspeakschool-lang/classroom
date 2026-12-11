/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-will-maybe-shall",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Simple (will)",
 "title": "Maybe I'll… и Shall I / we…?",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "Ещё не решил(а), что будешь делать, — *Maybe I'll…* Предлагаешь помощь или что-то сделать вместе — *Shall I…? / Shall we…?* Просишь совета — *What shall I…?*",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Не решил(а)",
     "{p:Maybe} I{b:'ll} + V\n{p:Perhaps} I{b:'ll} + V",
     "{p:Maybe} I{b:'ll} study law.\nМожет быть, я буду изучать право."
    ],
    [
     "Предлагаю помощь",
     "{p:Shall I} + V?",
     "{p:Shall I} check your CV?\nПроверить твоё резюме?"
    ],
    [
     "Предлагаю вместе",
     "{p:Shall we} + V?",
     "{p:Shall we} revise together?\nДавай позанимаемся вместе?"
    ],
    [
     "Прошу совета",
     "What / Where…\n{p:shall I / we} + V?",
     "What {p:shall I} wear to the interview?\nЧто мне надеть на собеседование?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Maybe I go to university.",
    "good": "Maybe I'll go to university.",
    "why": "Будущее, которое ещё не решено, — *Maybe I'll* + V."
   },
   {
    "bad": "Will I open the window?",
    "good": "Shall I open the window?",
    "why": "Предлагаешь помощь — *Shall I…?*"
   },
   {
    "bad": "What shall I to do?",
    "good": "What shall I do?",
    "why": "После shall — без *to*."
   }
  ],
  "remember": "Предлагаешь или просишь совета — {p:Shall} с *I* и *we*, в вопросе: Shall I…? Shall we…? What shall I…?",
  "note": "Maybe и perhaps значат «может быть» и обычно стоят в начале: Maybe I'll…, Perhaps I'll… После will и shall — глагол без to и без -s.",
  "examples": [
   {
    "en": "I'm not sure yet. Maybe I'll become a vet.",
    "ru": "Я ещё не уверена. Может быть, я стану ветеринаром."
   },
   {
    "en": "Shall I help you with your project?",
    "ru": "Помочь тебе с проектом?"
   },
   {
    "en": "Shall we go to the careers fair together?",
    "ru": "Давай сходим на ярмарку профессий вместе?"
   },
   {
    "en": "Which subjects shall I choose next year?",
    "ru": "Какие предметы мне выбрать в следующем году?"
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что делать после школы?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Не решил(а) — *Maybe I'll + V*. Помощь — *Shall I…?* Вместе — *Shall we…?* Совет — *What shall I…?*",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Люси и Бен обсуждают, кем стать после школы.",
     "lines": [
      {
       "who": 1,
       "t": "Lucy, what do you want to do after you leave school?"
      },
      {
       "who": 0,
       "t": "I'm not sure yet. ___ study medicine, or maybe I'll become a vet.",
       "opts": [
        {
         "t": "Maybe I'll",
         "ok": true,
         "why": "Люси ещё не решила: *Maybe I'll study…* — «может быть, буду изучать…»"
        },
        {
         "t": "Maybe I",
         "why": "*Maybe I study* — так о будущем не говорят. Нужно *Maybe I'll study*."
        },
        {
         "t": "Shall I",
         "why": "*Shall I…?* — это вопрос-предложение помощи. А Люси рассказывает о своих планах: *Maybe I'll*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! I can't choose. What ___ study?",
       "opts": [
        {
         "t": "shall I",
         "ok": true,
         "why": "Бен просит совета: *What shall I study?* — «Что мне изучать?»"
        },
        {
         "t": "will I",
         "why": "Просят совета — *shall I*, а не will I."
        },
        {
         "t": "I shall",
         "why": "В вопросе shall стоит перед I: What *shall I* study?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's look at some university websites. ___ do it together this evening?",
       "opts": [
        {
         "t": "Shall we",
         "ok": true,
         "why": "Люси предлагает сделать вместе: *Shall we do it…?*"
        },
        {
         "t": "Will we",
         "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
        },
        {
         "t": "Shall I",
         "why": "Делать будут вдвоём — *Shall we*, а не Shall I."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great idea! ___ bring my laptop?",
       "opts": [
        {
         "t": "Shall I",
         "ok": true,
         "why": "Бен предлагает свою помощь: *Shall I bring…?* — «Принести ноутбук?»"
        },
        {
         "t": "Will I",
         "why": "Предлагая помощь, говорят *Shall I…?*"
        },
        {
         "t": "Do I",
         "why": "*Do I bring…?* — вопрос о том, что бывает обычно. Предложение — *Shall I…?*"
        }
       ]
      }
     ],
     "why": "Maybe I'll… — ещё не решила; What shall I…? — совет; Shall we…? — вместе; Shall I…? — помощь.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт и Сэм говорят о школьной ярмарке профессий.",
      "lines": [
       {
        "who": 1,
        "t": "The careers fair is on Saturday. Are you coming?"
       },
       {
        "who": 0,
        "t": "I don't know. ___ go, or maybe I'll stay at home and revise.",
        "opts": [
         {
          "t": "Maybe I'll",
          "ok": true,
          "why": "Кейт ещё не решила: *Maybe I'll go…*"
         },
         {
          "t": "Maybe I",
          "why": "*Maybe I go* — так о будущем не говорят. Нужно *Maybe I'll go*."
         },
         {
          "t": "Shall we",
          "why": "*Shall we…?* — вопрос-предложение. А Кейт рассуждает о себе: *Maybe I'll go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Come with me! ___ meet at the school gate at ten?",
        "opts": [
         {
          "t": "Shall we",
          "ok": true,
          "why": "Сэм предлагает встретиться: *Shall we meet…?*"
         },
         {
          "t": "Will we",
          "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
         },
         {
          "t": "Shall I",
          "why": "Встречаются вдвоём — *Shall we*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. But what questions ___ ask there?",
        "opts": [
         {
          "t": "shall I",
          "ok": true,
          "why": "Кейт просит совета: *What questions shall I ask?*"
         },
         {
          "t": "will I",
          "why": "Просят совета — *shall I*, а не will I."
         },
         {
          "t": "I shall",
          "why": "В вопросе shall стоит перед I: *shall I* ask."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. ___ make a list for you?",
        "opts": [
         {
          "t": "Shall I",
          "ok": true,
          "why": "Сэм предлагает помощь: *Shall I make a list…?*"
         },
         {
          "t": "Will I",
          "why": "Предлагая помощь, говорят *Shall I…?*"
         },
         {
          "t": "Do I",
          "why": "*Do I make…?* — вопрос о том, что бывает обычно. Предложение — *Shall I…?*"
         }
        ]
       }
      ],
      "why": "Maybe I'll… — ещё не решила; Shall we…? — вместе; What… shall I…? — совет; Shall I…? — помощь."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "*Shall I…?* — предлагаю помощь. *Maybe I'll + V* — ещё не решил(а). После shall — глагол без to.",
   "items": [
    {
     "q": "This box of books is really heavy. ___ carry it to the classroom for you?",
     "opts": [
      {
       "t": "Shall I",
       "ok": true,
       "why": "Предлагаешь помощь — *Shall I carry it…?* «Отнести её?»"
      },
      {
       "t": "Will I",
       "why": "Предлагая помощь, говорят *Shall I…?*, а не Will I…?"
      },
      {
       "t": "Do I",
       "why": "*Do I carry…?* — вопрос о том, что бывает обычно. Предложение помощи — *Shall I…?*"
      }
     ],
     "retry": {
      "q": "You look tired. ___ make you a cup of tea?",
      "opts": [
       {
        "t": "Shall I",
        "ok": true,
        "why": "Предлагаешь помощь — *Shall I make…?* «Сделать тебе чаю?»"
       },
       {
        "t": "Will I",
        "why": "Предлагая помощь, говорят *Shall I…?*, а не Will I…?"
       },
       {
        "t": "Do I",
        "why": "*Do I make…?* — вопрос о том, что бывает обычно. Предложение помощи — *Shall I…?*"
       }
      ]
     }
    },
    {
     "q": "I haven't decided about the summer yet. ___ get a part-time job in a café.",
     "opts": [
      {
       "t": "Maybe I'll",
       "ok": true,
       "why": "Ещё не решил(а): *Maybe I'll get…* — «может быть, устроюсь…»"
      },
      {
       "t": "Maybe I",
       "why": "*Maybe I get* — так о будущем не говорят. Нужно *Maybe I'll get*."
      },
      {
       "t": "Shall I",
       "why": "*Shall I…?* — вопрос-предложение, а здесь утверждение о своих планах: *Maybe I'll*."
      }
     ],
     "retry": {
      "q": "I'm not sure what to do on Saturday. ___ visit my grandparents.",
      "opts": [
       {
        "t": "Maybe I'll",
        "ok": true,
        "why": "Ещё не решил(а): *Maybe I'll visit…* — «может быть, навещу…»"
       },
       {
        "t": "Maybe I",
        "why": "*Maybe I visit* — так о будущем не говорят. Нужно *Maybe I'll visit*."
       },
       {
        "t": "Shall I",
        "why": "*Shall I…?* — вопрос-предложение, а здесь утверждение о своих планах: *Maybe I'll*."
       }
      ]
     }
    },
    {
     "q": "It's our English teacher's birthday tomorrow. What ___ buy her?",
     "opts": [
      {
       "t": "shall we",
       "ok": true,
       "why": "Просишь совета: *What shall we buy her?* — «Что нам ей купить?»"
      },
      {
       "t": "we shall",
       "why": "В вопросе shall стоит перед we: What *shall we* buy?"
      },
      {
       "t": "shall we to",
       "why": "После shall — без to: What shall we *buy*?"
      }
     ],
     "retry": {
      "q": "I've got a job interview on Monday. What ___ wear?",
      "opts": [
       {
        "t": "shall I",
        "ok": true,
        "why": "Просишь совета: *What shall I wear?* — «Что мне надеть?»"
       },
       {
        "t": "I shall",
        "why": "В вопросе shall стоит перед I: What *shall I* wear?"
       },
       {
        "t": "shall I to",
        "why": "После shall — без to: What shall I *wear*?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Не решил, предлагаю или прошу совета?",
   "say": "Разложи фразы по столбикам.",
   "hint": "*Maybe / Perhaps I'll…* — ещё не решил(а). *Shall I / we + V?* — предложение. *What / Where / Which… shall I / we…?* — просьба о совете.",
   "items": [
    {
     "cols": [
      "Ещё не решил(а)",
      "Предлагаю",
      "Прошу совета"
     ],
     "why": "Maybe I'll… — не решил(а); Shall I / we…? — предложение; What / Which… shall I…? — совет.",
     "cards": [
      {
       "t": "Maybe I'll apply for a summer job.",
       "c": 0,
       "why": "*Maybe I'll apply* — человек ещё не решил."
      },
      {
       "t": "Shall I lend you my notes?",
       "c": 1,
       "why": "*Shall I lend…?* — предлагает помощь."
      },
      {
       "t": "Which university shall I choose?",
       "c": 2,
       "why": "*Which… shall I…?* — просит совета."
      },
      {
       "t": "Perhaps I'll study abroad.",
       "c": 0,
       "why": "*Perhaps I'll study* — ещё не решил."
      },
      {
       "t": "Shall we practise for the interview together?",
       "c": 1,
       "why": "*Shall we…?* — предлагает сделать вместе."
      },
      {
       "t": "What shall I write in my CV?",
       "c": 2,
       "why": "*What shall I…?* — просит совета."
      }
     ],
     "retry": {
      "cols": [
       "Ещё не решил(а)",
       "Предлагаю",
       "Прошу совета"
      ],
      "why": "Maybe I'll… — не решил(а); Shall I / we…? — предложение; Where / How… shall I…? — совет.",
      "cards": [
       {
        "t": "Maybe I'll become an engineer like my dad.",
        "c": 0,
        "why": "*Maybe I'll become* — ещё не решил."
       },
       {
        "t": "Shall I phone the school for you?",
        "c": 1,
        "why": "*Shall I phone…?* — предлагает помощь."
       },
       {
        "t": "Where shall we put the science posters?",
        "c": 2,
        "why": "*Where shall we…?* — просят совета."
       },
       {
        "t": "Perhaps I'll take a gap year.",
        "c": 0,
        "why": "*Perhaps I'll take* — ещё не решил."
       },
       {
        "t": "Shall we ask Mr Green for help?",
        "c": 1,
        "why": "*Shall we…?* — предлагает сделать вместе."
       },
       {
        "t": "How shall I start my essay?",
        "c": 2,
        "why": "*How shall I…?* — просит совета."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Глагол — из скобок. Короткую форму 'll тоже засчитаем.",
   "hint": "Не решил(а): Maybe I *'ll* + V. Предложение: *Shall I / we* + V? После will и shall — без to и без -s.",
   "items": [
    {
     "q": "I don't know what to do this weekend. Maybe I ___ (go) to the science museum.",
     "answers": [
      "'ll go",
      "will go"
     ],
     "why": "Ещё не решено: *Maybe I'll go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Без will так о будущем не говорят: *Maybe I'll go*."
      },
      {
       "a": [
        "'ll goes",
        "will goes"
       ],
       "why": "После will -s не ставят: *'ll go*."
      },
      {
       "a": [
        "'ll to go",
        "will to go"
       ],
       "why": "После will — без to: *'ll go*."
      }
     ],
     "other": "Нужно 'll (will) + go.",
     "retry": {
      "q": "I'm not sure about my future job. Perhaps I ___ (be) a teacher like my mum.",
      "answers": [
       "'ll be",
       "will be"
      ],
      "why": "Ещё не решено: *Perhaps I'll be*.",
      "wrong": [
       {
        "a": [
         "am",
         "be"
        ],
        "why": "Речь о будущем, которое ещё не решено: *Perhaps I'll be*."
       },
       {
        "a": [
         "'ll to be",
         "will to be"
        ],
        "why": "После will — без to: *'ll be*."
       },
       {
        "a": [
         "'ll am",
         "will am",
         "'ll is",
         "will is"
        ],
        "why": "После will — начальная форма *be*."
       }
      ],
      "other": "Нужно 'll (will) + be."
     }
    },
    {
     "q": "___ (I / open) the window? It's very hot in here.",
     "answers": [
      "Shall I open"
     ],
     "why": "Предлагаешь помощь: *Shall I open…?*",
     "wrong": [
      {
       "a": [
        "Will I open"
       ],
       "why": "Предлагая помощь, говорят *Shall I…?*"
      },
      {
       "a": [
        "Do I open"
       ],
       "why": "*Do I open…?* — вопрос о том, что бывает обычно. Предложение — *Shall I open?*"
      },
      {
       "a": [
        "I shall open"
       ],
       "why": "В вопросе shall стоит первым: *Shall I open…?*"
      },
      {
       "a": [
        "Shall I to open"
       ],
       "why": "После shall — без to: *Shall I open?*"
      }
     ],
     "other": "Предложение помощи: Shall I open…?",
     "retry": {
      "q": "___ (we / meet) in the library after school?",
      "answers": [
       "Shall we meet"
      ],
      "why": "Предлагаешь встретиться вместе: *Shall we meet…?*",
      "wrong": [
       {
        "a": [
         "Will we meet"
        ],
        "why": "*Will we meet?* — вопрос о том, что будет. Предлагают — *Shall we meet?*"
       },
       {
        "a": [
         "Do we meet"
        ],
        "why": "*Do we meet…?* — вопрос о том, что бывает обычно. Предложение — *Shall we meet?*"
       },
       {
        "a": [
         "We shall meet"
        ],
        "why": "В вопросе shall стоит первым: *Shall we meet…?*"
       },
       {
        "a": [
         "Shall we to meet"
        ],
        "why": "После shall — без to: *Shall we meet?*"
       }
      ],
      "other": "Предложение вместе: Shall we meet…?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После will ('ll) и shall — глагол без to и без -s. О будущем, которое не решено, — *Maybe I'll*, не просто Maybe I.",
   "items": [
    {
     "q": "Четыре фразы составлены верно, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "Shall I carry your bag?",
       "why": "Верно: *Shall I…?* — предлагаю помощь."
      },
      {
       "t": "Maybe I'll study art.",
       "why": "Верно: *Maybe I'll* + V — ещё не решил(а)."
      },
      {
       "t": "What shall we do?",
       "why": "Верно: *What shall we…?* — просим совета."
      },
      {
       "t": "Shall I to help you?",
       "ok": true,
       "why": "После shall — без to: Shall I *help* you?"
      },
      {
       "t": "Perhaps I'll join the drama club.",
       "why": "Верно: *Perhaps I'll* + V — ещё не решил(а)."
      }
     ],
     "why": "Shall I / we + V без to. Maybe / Perhaps I'll + V.",
     "retry": {
      "q": "Четыре фразы составлены верно, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "Shall we take a break?",
        "why": "Верно: *Shall we…?* — предлагаю вместе."
       },
       {
        "t": "Maybe I'll become a pilot.",
        "why": "Верно: *Maybe I'll* + V — ещё не решил(а)."
       },
       {
        "t": "Where shall I sit?",
        "why": "Верно: *Where shall I…?* — прошу совета."
       },
       {
        "t": "Maybe I study history.",
        "ok": true,
        "why": "О будущем, которое не решено, — *Maybe I'll study*."
       },
       {
        "t": "Shall I explain it again?",
        "why": "Верно: *Shall I…?* — предлагаю помощь."
       }
      ],
      "why": "Shall I / we + V без to. Maybe / Perhaps I'll + V."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши фразу так, как сказано в задании.",
   "hint": "Do you want me to + V? → *Shall I + V?* Let's + V. → *Shall we + V?*",
   "items": [
    {
     "src": "Do you want me to help you with your homework?",
     "task": "Предложи помощь с *Shall I…?*",
     "answers": [
      "Shall I help you with your homework?"
     ],
     "why": "Предложение помощи: *Shall I* + глагол без to.",
     "wrong": [
      {
       "a": [
        "Will I help you with your homework?"
       ],
       "why": "Предлагая помощь, говорят *Shall I…?*"
      },
      {
       "a": [
        "Shall I to help you with your homework?"
       ],
       "why": "После shall — без to: Shall I *help*…?"
      },
      {
       "a": [
        "Shall we help you with your homework?"
       ],
       "why": "Помогаешь ты один — *Shall I*."
      }
     ],
     "other": "Схема: Shall I help you with your homework?",
     "retry": {
      "src": "Do you want me to check your CV?",
      "task": "Предложи помощь с *Shall I…?*",
      "answers": [
       "Shall I check your CV?"
      ],
      "why": "Предложение помощи: *Shall I* + глагол без to.",
      "wrong": [
       {
        "a": [
         "Will I check your CV?"
        ],
        "why": "Предлагая помощь, говорят *Shall I…?*"
       },
       {
        "a": [
         "Shall I to check your CV?"
        ],
        "why": "После shall — без to: Shall I *check*…?"
       },
       {
        "a": [
         "Shall we check your CV?"
        ],
        "why": "Проверяешь ты один — *Shall I*."
       }
      ],
      "other": "Схема: Shall I check your CV?"
     }
    },
    {
     "src": "Let's study together for the exam.",
     "task": "Предложи с *Shall we…?*",
     "answers": [
      "Shall we study together for the exam?",
      "Shall we study for the exam together?"
     ],
     "why": "Предложение сделать вместе: *Shall we* + глагол без to.",
     "wrong": [
      {
       "a": [
        "Will we study together for the exam?",
        "Will we study for the exam together?"
       ],
       "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
      },
      {
       "a": [
        "Shall we to study together for the exam?",
        "Shall we to study for the exam together?"
       ],
       "why": "После shall — без to: Shall we *study*…?"
      },
      {
       "a": [
        "Shall I study together for the exam?"
       ],
       "why": "«Вместе» — значит *we*: Shall we study…?"
      }
     ],
     "other": "Схема: Shall we study together for the exam?",
     "retry": {
      "src": "Let's go to the careers fair on Saturday.",
      "task": "Предложи с *Shall we…?*",
      "answers": [
       "Shall we go to the careers fair on Saturday?"
      ],
      "why": "Предложение сделать вместе: *Shall we* + глагол без to.",
      "wrong": [
       {
        "a": [
         "Will we go to the careers fair on Saturday?"
        ],
        "why": "Предлагая сделать что-то вместе, говорят *Shall we…?*"
       },
       {
        "a": [
         "Shall we to go to the careers fair on Saturday?"
        ],
        "why": "После shall — без to: Shall we *go*…?"
       },
       {
        "a": [
         "Shall I go to the careers fair on Saturday?"
        ],
        "why": "Идёте вместе — значит *we*: Shall we go…?"
       }
      ],
      "other": "Схема: Shall we go to the careers fair on Saturday?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что скажешь?",
   "say": "Подбери к каждой ситуации подходящую фразу.",
   "hint": "Помогаешь — *Shall I…?* Зовёшь вместе — *Shall we…?* Ещё не решил(а) — *Maybe I'll…* Нужен совет — *What / Where shall I…?*",
   "items": [
    {
     "pairs": [
      {
       "l": "Подруге тяжело нести коробку.",
       "r": "Shall I carry it for you?",
       "why": "Предлагаешь помощь — *Shall I…?*"
      },
      {
       "l": "Зовёшь друга вместе пойти в компьютерный клуб.",
       "r": "Shall we go to the computer club?",
       "why": "Предлагаешь вместе — *Shall we…?*"
      },
      {
       "l": "Тебя спросили о будущей профессии, а ты ещё не решил(а).",
       "r": "Maybe I'll become a lawyer.",
       "why": "Ещё не решил(а) — *Maybe I'll…*"
      },
      {
       "l": "Не знаешь, что надеть на собеседование, и спрашиваешь маму.",
       "r": "What shall I wear to the interview?",
       "why": "Просишь совета — *What shall I…?*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Учитель ищет, кто раздаст тетради.",
        "r": "Shall I give out the notebooks?",
        "why": "Предлагаешь помощь — *Shall I…?*"
       },
       {
        "l": "Предлагаешь другу вместе повторить химию.",
        "r": "Shall we revise chemistry together?",
        "why": "Предлагаешь вместе — *Shall we…?*"
       },
       {
        "l": "Ты ещё не решил(а), куда поехать летом.",
        "r": "Perhaps I'll go to a summer camp.",
        "why": "Ещё не решил(а) — *Perhaps I'll…*"
       },
       {
        "l": "Не знаешь, с чего начать проект, и просишь совета.",
        "r": "Where shall I start?",
        "why": "Просишь совета — *Where shall I…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "После will ('ll) и shall — глагол в начальной форме: без -s и без -ing.",
   "items": [
    {
     "s": "Maybe I will goes to the drama club this year.",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "После will -s не ставят: will *go*.",
     "wrong": [
      {
       "a": [
        "going",
        "went"
       ],
       "why": "После will — начальная форма: *go*."
      }
     ],
     "pick": {
      "0": "*Maybe* на месте: человек ещё не решил.",
      "2": "*will* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "Perhaps I'll studies medicine at university.",
      "bad": 2,
      "fix": [
       "study"
      ],
      "why": "После 'll -s не ставят: I'll *study*.",
      "wrong": [
       {
        "a": [
         "studying",
         "studied"
        ],
        "why": "После 'll — начальная форма: *study*."
       }
      ],
      "pick": {
       "0": "*Perhaps* на месте: человек ещё не решил.",
       "1": "*I'll* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "What shall I doing with these old textbooks?",
     "bad": 3,
     "fix": [
      "do"
     ],
     "why": "После shall -ing не ставят: What shall I *do*…?",
     "wrong": [
      {
       "a": [
        "does",
        "did"
       ],
       "why": "После shall — начальная форма: *do*."
      }
     ],
     "pick": {
      "1": "*shall* на месте: человек просит совета.",
      "2": "*I* на месте — ошибка в глаголе."
     },
     "retry": {
      "s": "Where shall we putting the new computer?",
      "bad": 3,
      "fix": [
       "put"
      ],
      "why": "После shall -ing не ставят: Where shall we *put*…?",
      "wrong": [
       {
        "a": [
         "puts"
        ],
        "why": "После shall — начальная форма: *put*."
       }
      ],
      "pick": {
       "1": "*shall* на месте: люди просят совета.",
       "2": "*we* на месте — ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Shall I / we + V? — без to. В вопросе shall стоит перед I / we. Не решил(а) — Maybe I'll + V.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Shall I turn on the projector?",
       "ok": true,
       "why": "Всё верно: *Shall I…?* — предложение помощи.",
       "brief": "Shall I + V?"
      },
      {
       "s": "Maybe I'll study engineering.",
       "ok": true,
       "why": "Всё верно: *Maybe I'll* + V — ещё не решил(а).",
       "brief": "Maybe I'll + V."
      },
      {
       "s": "Shall I to explain the task again?",
       "ok": false,
       "why": "После shall — без to: Shall I *explain*…?",
       "brief": "Без to."
      },
      {
       "s": "What we shall do now?",
       "ok": false,
       "why": "В вопросе shall стоит перед we: What *shall we* do now?",
       "brief": "What shall we…?"
      },
      {
       "s": "Perhaps I take a gap year.",
       "ok": false,
       "why": "О будущем, которое ещё не решено, — *Perhaps I'll take*.",
       "brief": "Perhaps I'll take."
      }
     ],
     "why": "Shall I / we + V? — предложение; What shall I…? — совет; Maybe / Perhaps I'll + V — не решил(а).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Shall we start the presentation?",
        "ok": true,
        "why": "Всё верно: *Shall we…?* — предложение вместе.",
        "brief": "Shall we + V?"
       },
       {
        "s": "Maybe I'll join the debate club.",
        "ok": true,
        "why": "Всё верно: *Maybe I'll* + V — ещё не решил(а).",
        "brief": "Maybe I'll + V."
       },
       {
        "s": "Where I shall sit?",
        "ok": false,
        "why": "В вопросе shall стоит перед I: Where *shall I* sit?",
        "brief": "Where shall I…?"
       },
       {
        "s": "Maybe I goes to the careers fair.",
        "ok": false,
        "why": "Нужно *Maybe I'll go*: will + глагол без -s.",
        "brief": "Maybe I'll go."
       },
       {
        "s": "What shall I tell my parents?",
        "ok": true,
        "why": "Всё верно: *What shall I…?* — просьба о совете.",
        "brief": "What shall I…? — совет."
       }
      ],
      "why": "Shall I / we + V? — предложение; What shall I…? — совет; Maybe / Perhaps I'll + V — не решил(а)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Не решил(а): Maybe I'll + глагол. Совет: What / Where shall I / we + глагол? Без to и без -s.",
   "items": [
    {
     "ru": "Может быть, я буду работать в больнице.",
     "words": [
      "maybe",
      "I'll",
      "work",
      "in",
      "a",
      "hospital"
     ],
     "extra": [
      "works"
     ],
     "answer": "Maybe I'll work in a hospital.",
     "why": "Ещё не решено: *Maybe I'll* + глагол — Maybe I'll work.",
     "extraWhy": {
      "works": "После 'll -s не ставят: I'll *work*."
     },
     "wrong": [
      {
       "a": "I'll maybe work in a hospital.",
       "why": "Maybe обычно ставят в начало: *Maybe I'll work…*"
      }
     ],
     "other": "Начни с Maybe I'll…",
     "retry": {
      "ru": "Может быть, я стану архитектором.",
      "words": [
       "maybe",
       "I'll",
       "become",
       "an",
       "architect"
      ],
      "extra": [
       "becomes"
      ],
      "answer": "Maybe I'll become an architect.",
      "why": "Ещё не решено: *Maybe I'll* + глагол — Maybe I'll become.",
      "extraWhy": {
       "becomes": "После 'll -s не ставят: I'll *become*."
      },
      "wrong": [
       {
        "a": "I'll maybe become an architect.",
        "why": "Maybe обычно ставят в начало: *Maybe I'll become…*"
       }
      ],
      "other": "Начни с Maybe I'll…"
     }
    },
    {
     "ru": "Что нам взять с собой на школьную экскурсию?",
     "words": [
      "what",
      "shall",
      "we",
      "take",
      "on",
      "the",
      "school",
      "trip"
     ],
     "extra": [
      "to"
     ],
     "answer": "What shall we take on the school trip?",
     "why": "Просим совета: *What shall we* + глагол?",
     "extraWhy": {
      "to": "После shall — без to: shall we *take*."
     },
     "wrong": [
      {
       "a": "What we shall take on the school trip?",
       "why": "В вопросе shall стоит перед we: *What shall we take…?*"
      }
     ],
     "other": "Начни с What shall we…",
     "retry": {
      "ru": "Куда мне повесить этот плакат?",
      "words": [
       "where",
       "shall",
       "I",
       "put",
       "this",
       "poster"
      ],
      "extra": [
       "to"
      ],
      "answer": "Where shall I put this poster?",
      "why": "Просишь совета: *Where shall I* + глагол?",
      "extraWhy": {
       "to": "После shall — без to: shall I *put*."
      },
      "wrong": [
       {
        "a": "Where I shall put this poster?",
        "why": "В вопросе shall стоит перед I: *Where shall I put…?*"
       }
      ],
      "other": "Начни с Where shall I…"
     }
    }
   ]
  }
 ]
};
