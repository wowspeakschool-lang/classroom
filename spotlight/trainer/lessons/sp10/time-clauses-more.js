/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-time-clauses-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Time clauses",
 "title": "Time clauses: I wonder if he will… / If he comes…",
 "memo": {
  "rule": "*when* и *if* бывают двух видов. Если это скрытый вопрос («*когда?*», «*ли*») — нужен {g:will}. Если это союз «*когда*» / «*если*» — будущее не ставим, только Present Simple.",
  "table": {
   "head": [
    "",
    "when",
    "if"
   ],
   "rows": [
    [
     "Вопрос\n«когда?» / «ли»\n→ {g:will}",
     "I wonder *when* she {g:will call}.\nИнтересно, когда она позвонит.",
     "I wonder *if* she {g:will call}.\nИнтересно, позвонит ли она."
    ],
    [
     "Союз\n«когда» / «если»\n→ {b:без will}",
     "*When* she {b:calls}, I'll tell her.\nКогда она позвонит, я ей скажу.",
     "*If* she {b:calls}, I'll tell her.\nЕсли она позвонит, я ей скажу."
    ]
   ]
  },
  "tables": [
   {
    "title": "После этих слов when / if — скрытый вопрос",
    "head": [
     "Слова",
     "Пример"
    ],
    "rows": [
     [
      "I don't know…\nI have no idea…\nNobody knows…",
      "I don't know *when* the results {g:will} be ready.\nНе знаю, когда будут готовы результаты."
     ],
     [
      "I wonder…\nI'm not sure…",
      "I'm not sure *if* I{g:'ll} get the job.\nНе уверен, получу ли я работу."
     ],
     [
      "Do you know…?\nCan you tell me…?\nAsk…",
      "Do you know *if* Ann {g:will} come?\nТы знаешь, придёт ли Энн?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "When I will finish school, I'll go to university.",
    "good": "When I finish school, I'll go to university.",
    "why": "when = «когда (как только)» — будущее не ставим."
   },
   {
    "bad": "I wonder if Kate passes her exam.",
    "good": "I wonder if Kate will pass her exam.",
    "why": "if = «ли» — скрытый вопрос, нужен will."
   },
   {
    "bad": "If you will revise, you'll pass.",
    "good": "If you revise, you'll pass.",
    "why": "if = «если» — будущее не ставим."
   }
  ],
  "remember": "Переведи *if*: «{g:ли}» → will, «{b:если}» → без will. Переведи *when*: «не знаю, {g:когда?}» → will, «{b:когда} это случится, тогда…» → без will.",
  "note": "В скрытом вопросе порядок слов прямой: I don't know when *he will* come (а не when will he). will в главной части остаётся: When I get my results, I{p:'ll} phone you.",
  "examples": [
   {
    "en": "I don't know when the head teacher will announce the results.",
    "ru": "Я не знаю, когда директор объявит результаты."
   },
   {
    "en": "When the results are ready, I'll phone you.",
    "ru": "Когда результаты будут готовы, я тебе позвоню."
   },
   {
    "en": "I wonder if I'll get a place at university.",
    "ru": "Интересно, поступлю ли я в университет."
   },
   {
    "en": "If you study hard, you'll pass your exams.",
    "ru": "Если будешь усердно заниматься, сдашь экзамены."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "will или нет?",
   "hint": "when / if = «когда?» / «ли» после I don't know, I wonder… → *will*. when / if = «когда (в тот момент)» / «если» → Present Simple.",
   "items": [
    {
     "q": "I wonder if I ___ my maths exam.",
     "opts": [
      {
       "t": "will pass",
       "ok": true,
       "why": "Здесь if = «ли»: «интересно, сдам *ли* я». Это скрытый вопрос — нужен *will*."
      },
      {
       "t": "pass",
       "why": "*pass* без will ставят после if = «если». Здесь if = «ли» («сдам ли я»), поэтому *will pass*."
      },
      {
       "t": "passed",
       "why": "*passed* — прошедшее время, а экзамен ещё впереди. if = «ли» → *will pass*."
      }
     ],
     "retry": {
      "q": "Kate isn't sure if she ___ into university.",
      "opts": [
       {
        "t": "will get",
        "ok": true,
        "why": "if = «ли»: «не уверена, поступит *ли*». Скрытый вопрос — нужен *will*."
       },
       {
        "t": "gets",
        "why": "*gets* без will ставят после if = «если». Здесь if = «ли» («поступит ли»), поэтому *will get*."
       },
       {
        "t": "got",
        "why": "*got* — прошедшее время, а поступление ещё впереди. if = «ли» → *will get*."
       }
      ]
     }
    },
    {
     "q": "When I ___ school, I'm going to travel for a year.",
     "opts": [
      {
       "t": "leave",
       "ok": true,
       "why": "Здесь when = «когда (в тот момент, как)» — союз времени. После него будущее не ставят: *leave*."
      },
      {
       "t": "will leave",
       "why": "when = «когда (в тот момент, как)», а не вопрос «когда?». После такого when будущее не ставят: *leave*."
      },
      {
       "t": "left",
       "why": "*left* — прошедшее, а речь о будущем. После when-союза — Present Simple: *leave*."
      }
     ],
     "retry": {
      "q": "When you ___ your exam results, call me!",
      "opts": [
       {
        "t": "get",
        "ok": true,
        "why": "when = «когда (в тот момент, как)» — союз времени. После него — Present Simple: *get*."
       },
       {
        "t": "will get",
        "why": "when = «как только получишь», а не вопрос «когда?». Будущее после такого when не ставят: *get*."
       },
       {
        "t": "got",
        "why": "*got* — прошедшее, а результаты ещё не пришли. После when-союза — Present Simple: *get*."
       }
      ]
     }
    },
    {
     "q": "I don't know when Mr Smith ___ back from the meeting.",
     "opts": [
      {
       "t": "will come",
       "ok": true,
       "why": "После I don't know when = «когда?» — это скрытый вопрос. Нужен *will*: will come."
      },
      {
       "t": "comes",
       "why": "*comes* был бы после when-союза («когда вернётся, тогда…»). Здесь «не знаю, когда?» — скрытый вопрос: *will come*."
      },
      {
       "t": "come",
       "why": "С Mr Smith без will нужно было бы -s. Но здесь «не знаю, когда?» — скрытый вопрос, нужен *will come*."
      }
     ],
     "retry": {
      "q": "I have no idea when Dad ___ home tonight.",
      "opts": [
       {
        "t": "will get",
        "ok": true,
        "why": "I have no idea when = «понятия не имею, когда?» — скрытый вопрос. Нужен *will*: will get."
       },
       {
        "t": "gets",
        "why": "*gets* был бы после when-союза («когда придёт, тогда…»). Здесь «понятия не имею, когда?» — нужен *will get*."
       },
       {
        "t": "get",
        "why": "С Dad без will нужно было бы -s. Но здесь скрытый вопрос «когда?» — нужен *will get*."
       }
      ]
     }
    },
    {
     "q": "If it ___ tomorrow, the school trip will be cancelled.",
     "opts": [
      {
       "t": "rains",
       "ok": true,
       "why": "Здесь if = «если» — условие. После него будущее не ставят: *rains*."
      },
      {
       "t": "will rain",
       "why": "if = «если», а не «ли». После «если» будущее не ставят: *rains*."
      },
      {
       "t": "rained",
       "why": "*rained* — прошедшее (или 2-й тип, воображаемое). Здесь реальное будущее: if = «если» → *rains*."
      }
     ],
     "retry": {
      "q": "If you ___ hard, you'll get good marks.",
      "opts": [
       {
        "t": "study",
        "ok": true,
        "why": "if = «если» — условие. После него будущее не ставят: *study*."
       },
       {
        "t": "will study",
        "why": "if = «если», а не «ли». После «если» будущее не ставят: *study*."
       },
       {
        "t": "studied",
        "why": "*studied* — прошедшее (или 2-й тип, воображаемое). Здесь реальное будущее: if = «если» → *study*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вопрос или условие?",
   "say": "Разложи предложения: when / if здесь — скрытый вопрос («когда?», «ли») или союз («когда», «если»)?",
   "hint": "Попробуй перевести: «интересно, ли…», «не знаю, когда?» — вопрос. «Когда это случится, тогда…», «если…» — союз.",
   "items": [
    {
     "cols": [
      "С will: when / if = «когда?» / «ли»",
      "Без will: when / if = «когда» / «если»"
     ],
     "why": "После when / if-вопроса (после I wonder, I don't know, I'm not sure, Do you know) — will. После when / if-союза — Present Simple.",
     "cards": [
      {
       "t": "I wonder if Tom will get the job.",
       "c": 0,
       "why": "«Интересно, получит *ли* Том работу» — if = «ли», поэтому will."
      },
      {
       "t": "If Tom gets the job, he'll move to London.",
       "c": 1,
       "why": "«*Если* получит работу» — if = «если», будущее не ставим: gets."
      },
      {
       "t": "Do you know when Jane will be back?",
       "c": 0,
       "why": "«Знаешь, *когда* Джейн вернётся?» — скрытый вопрос, поэтому will."
      },
      {
       "t": "When Jane is back, we'll start the lesson.",
       "c": 1,
       "why": "«*Когда* Джейн вернётся, начнём» — союз времени: is, без will."
      },
      {
       "t": "I'm not sure if I'll go to university.",
       "c": 0,
       "why": "«Не уверен, пойду *ли*» — if = «ли», поэтому will ('ll)."
      },
      {
       "t": "When I finish my essay, I'll help you.",
       "c": 1,
       "why": "«*Когда* закончу, помогу» — союз времени: finish, без will."
      }
     ],
     "retry": {
      "cols": [
       "С will: when / if = «когда?» / «ли»",
       "Без will: when / if = «когда» / «если»"
      ],
      "why": "После when / if-вопроса (после I wonder, I don't know, I'm not sure, Do you know) — will. После when / if-союза — Present Simple.",
      "cards": [
       {
        "t": "I wonder if Amy will like her new school.",
        "c": 0,
        "why": "«Интересно, понравится *ли*» — if = «ли», поэтому will."
       },
       {
        "t": "If Amy likes her new school, she'll stay there.",
        "c": 1,
        "why": "«*Если* понравится» — if = «если»: likes, без will."
       },
       {
        "t": "Nobody knows when the director will arrive.",
        "c": 0,
        "why": "«Никто не знает, *когда* приедет» — скрытый вопрос, поэтому will."
       },
       {
        "t": "When the director arrives, we'll begin.",
        "c": 1,
        "why": "«*Когда* директор приедет, начнём» — союз времени: arrives."
       },
       {
        "t": "I'm not sure if Ben will apply for the job.",
        "c": 0,
        "why": "«Не уверен, подаст *ли*» — if = «ли», поэтому will."
       },
       {
        "t": "When Ben gets the job, he'll buy a car.",
        "c": 1,
        "why": "«*Когда* получит работу, купит» — союз времени: gets, без will."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол: с will или в Present Simple. Сокращения тоже засчитаем.",
   "hint": "when / if = «когда?» / «ли» после I don't know, I wonder… → *will*. when / if = «когда (в тот момент)» / «если» → Present Simple.",
   "items": [
    {
     "q": "I'm not sure if I ___ (choose) maths or physics next year.",
     "answers": [
      "will choose"
     ],
     "why": "«Не уверен, выберу *ли*» — if = «ли», нужен *will choose*.",
     "wrong": [
      {
       "a": [
        "choose",
        "chose"
       ],
       "why": "if = «ли» («выберу ли»), а не «если». Нужен будущий: *will choose*."
      }
     ],
     "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple.",
     "retry": {
      "q": "I wonder if our class ___ (win) the school quiz.",
      "answers": [
       "will win"
      ],
      "why": "«Интересно, выиграет *ли*» — if = «ли», нужен *will win*.",
      "wrong": [
       {
        "a": [
         "wins",
         "win",
         "won"
        ],
        "why": "if = «ли» («выиграет ли»), а не «если». Нужен будущий: *will win*."
       }
      ],
      "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple."
     }
    },
    {
     "q": "When the bell ___ (ring), we'll go to the canteen.",
     "answers": [
      "rings"
     ],
     "why": "when = «когда (в тот момент, как)» — союз. После него Present Simple: *rings*.",
     "wrong": [
      {
       "a": [
        "will ring"
       ],
       "why": "Это не вопрос «когда?», а союз времени. Будущее после него не ставят: *rings*."
      },
      {
       "a": [
        "ring"
       ],
       "why": "the bell — это «он/она/оно», в Present Simple нужно окончание -s: *rings*."
      }
     ],
     "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple.",
     "retry": {
      "q": "When the lesson ___ (end), I'll show you my project.",
      "answers": [
       "ends"
      ],
      "why": "when = «когда (в тот момент, как)» — союз. После него Present Simple: *ends*.",
      "wrong": [
       {
        "a": [
         "will end"
        ],
        "why": "Это не вопрос «когда?», а союз времени. Будущее после него не ставят: *ends*."
       },
       {
        "a": [
         "end"
        ],
        "why": "the lesson — это «он/оно», в Present Simple нужно окончание -s: *ends*."
       }
      ],
      "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple."
     }
    },
    {
     "q": "Our teacher wants to know if we ___ (help) at the open day on Saturday.",
     "answers": [
      "will help"
     ],
     "why": "«Хочет знать, поможем *ли*» — if = «ли», нужен *will help*.",
     "wrong": [
      {
       "a": [
        "help",
        "helped"
       ],
       "why": "if = «ли» («поможем ли»), а не «если». Нужен будущий: *will help*."
      }
     ],
     "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple.",
     "retry": {
      "q": "Can you tell me when you ___ (finish) your report?",
      "answers": [
       "will finish"
      ],
      "why": "«Скажи, *когда* закончишь?» — скрытый вопрос, нужен *will finish*.",
      "wrong": [
       {
        "a": [
         "finish",
         "finished"
        ],
        "why": "Здесь when = «когда?» после Can you tell me — это скрытый вопрос. Нужен *will finish*."
       }
      ],
      "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple."
     }
    },
    {
     "q": "If you ___ (not/hurry), you'll be late for your interview.",
     "answers": [
      "don't hurry",
      "do not hurry"
     ],
     "why": "if = «если» — условие. После него Present Simple: *don't hurry*.",
     "wrong": [
      {
       "a": [
        "won't hurry",
        "will not hurry"
       ],
       "why": "if = «если», а не «ли». Будущее после «если» не ставят: *don't hurry*."
      },
      {
       "a": [
        "doesn't hurry",
        "does not hurry"
       ],
       "why": "you — без -s: *don't hurry*."
      }
     ],
     "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple.",
     "retry": {
      "q": "If Max ___ (not/revise), he'll fail the test.",
      "answers": [
       "doesn't revise",
       "does not revise"
      ],
      "why": "if = «если» — условие. После него Present Simple: *doesn't revise*.",
      "wrong": [
       {
        "a": [
         "won't revise",
         "will not revise"
        ],
        "why": "if = «если», а не «ли». Будущее после «если» не ставят: *doesn't revise*."
       },
       {
        "a": [
         "don't revise",
         "do not revise"
        ],
        "why": "Max — это «он», нужно *doesn't revise*."
       }
      ],
      "other": "Реши, что значит when / if: «когда?» / «ли» → will + глагол; «когда» / «если» → Present Simple."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ждём результатов",
   "hint": "when / if = «когда?» / «ли» после I don't know, I wonder… → *will*. when / if = «когда (в тот момент)» / «если» → Present Simple.",
   "items": [
    {
     "names": [
      "Emma",
      "Dad"
     ],
     "scene": "Эмма волнуется: скоро придут результаты экзаменов.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, I wonder if I ___ good marks in my exams.",
       "opts": [
        {
         "t": "will get",
         "ok": true,
         "why": "«Интересно, получу *ли*» — if = «ли», нужен *will*."
        },
        {
         "t": "get",
         "why": "if здесь = «ли», а не «если». Нужен *will get*."
        },
        {
         "t": "got",
         "why": "*got* — прошедшее, а оценки ещё не пришли. if = «ли» → *will get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry! When the results ___ out, we'll look at them together.",
       "opts": [
        {
         "t": "come",
         "ok": true,
         "why": "when = «когда (в тот момент, как)» — союз времени. Будущее не ставим: *come*."
        },
        {
         "t": "will come",
         "why": "Это не вопрос «когда?», а союз времени. После него — Present Simple: *come*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But I don't know when the school ___ them online.",
       "opts": [
        {
         "t": "will put",
         "ok": true,
         "why": "«Не знаю, *когда* выложат?» — скрытый вопрос, нужен *will*."
        },
        {
         "t": "puts",
         "why": "После I don't know when — скрытый вопрос «когда?». Нужен *will put*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Soon, I'm sure. If you ___ the grades you need, you'll go to the university you want.",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "if = «если» — условие. Будущее не ставим: *get*."
        },
        {
         "t": "will get",
         "why": "if = «если», а не «ли». После «если» — Present Simple: *get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And if I don't?"
      },
      {
       "who": 1,
       "t": "Then we'll think of plan B. But I'm sure you'll do well!"
      }
     ],
     "why": "Скрытый вопрос (I wonder if, I don't know when) — с will. Союз «когда / если» — Present Simple.",
     "retry": {
      "names": [
       "Leo",
       "Mrs Hill"
      ],
      "scene": "Лео собирается на первое собеседование — на подработку в кафе.",
      "lines": [
       {
        "who": 0,
        "t": "Mrs Hill, I'm not sure if they ___ me the job.",
        "opts": [
         {
          "t": "will give",
          "ok": true,
          "why": "«Не уверен, дадут *ли*» — if = «ли», нужен *will*."
         },
         {
          "t": "give",
          "why": "if здесь = «ли», а не «если». Нужен *will give*."
         },
         {
          "t": "gave",
          "why": "*gave* — прошедшее, а собеседование ещё впереди. if = «ли» → *will give*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Just be yourself. When the manager ___ you questions, smile and answer clearly.",
        "opts": [
         {
          "t": "asks",
          "ok": true,
          "why": "when = «когда (в тот момент, как)» — союз времени: *asks*."
         },
         {
          "t": "will ask",
          "why": "Это не вопрос «когда?», а союз времени. После него — Present Simple: *asks*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. But I have no idea when they ___ me back.",
        "opts": [
         {
          "t": "will call",
          "ok": true,
          "why": "«Понятия не имею, *когда* перезвонят?» — скрытый вопрос, нужен *will*."
         },
         {
          "t": "call",
          "why": "После I have no idea when — скрытый вопрос «когда?». Нужен *will call*."
         }
        ]
       },
       {
        "who": 1,
        "t": "If they ___ you by Friday, phone them yourself.",
        "opts": [
         {
          "t": "don't call",
          "ok": true,
          "why": "if = «если» — условие. Будущее не ставим: *don't call*."
         },
         {
          "t": "won't call",
          "why": "if = «если», а не «ли». После «если» — Present Simple: *don't call*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. Thank you!"
       }
      ],
      "why": "Скрытый вопрос (I'm not sure if, I have no idea when) — с will. Союз «когда / если» — Present Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Собери одно предложение",
   "say": "Сделай из двух фраз одну. Сокращения (I'll, don't) тоже засчитаем.",
   "hint": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple).",
   "items": [
    {
     "src": "I'll finish my exams. Then I'll go on holiday.",
     "task": "Начни так: When I …",
     "answers": [
      "When I finish my exams, I'll go on holiday.",
      "When I finish my exams, I will go on holiday.",
      "When I've finished my exams, I'll go on holiday.",
      "When I have finished my exams, I'll go on holiday.",
      "When I have finished my exams, I will go on holiday."
     ],
     "why": "when = «когда (как только)» — союз: *finish* без will. will остаётся во второй части: *I'll go*.",
     "wrong": [
      {
       "a": [
        "When I will finish my exams, I'll go on holiday.",
        "When I'll finish my exams, I'll go on holiday.",
        "When I will finish my exams, I will go on holiday."
       ],
       "why": "После when-союза будущее не ставят: *When I finish*."
      }
     ],
     "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple).",
     "retry": {
      "src": "I'll leave school. Then I'll study medicine.",
      "task": "Начни так: When I …",
      "answers": [
       "When I leave school, I'll study medicine.",
       "When I leave school, I will study medicine.",
       "When I've left school, I'll study medicine.",
       "When I have left school, I'll study medicine.",
       "When I have left school, I will study medicine."
      ],
      "why": "when = «когда (как только)» — союз: *leave* без will. will остаётся во второй части: *I'll study*.",
      "wrong": [
       {
        "a": [
         "When I will leave school, I'll study medicine.",
         "When I'll leave school, I'll study medicine.",
         "When I will leave school, I will study medicine."
        ],
        "why": "После when-союза будущее не ставят: *When I leave*."
       }
      ],
      "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple)."
     }
    },
    {
     "src": "Will Lucy come to the party? I don't know.",
     "task": "Начни так: I don't know if …",
     "answers": [
      "I don't know if Lucy will come to the party.",
      "I do not know if Lucy will come to the party."
     ],
     "why": "if = «ли» («придёт ли») — скрытый вопрос, нужен *will*. Порядок слов — как в обычном предложении: *Lucy will come*.",
     "wrong": [
      {
       "a": [
        "I don't know if Lucy comes to the party.",
        "I do not know if Lucy comes to the party."
       ],
       "why": "if здесь = «ли», а не «если». Нужен *will come*."
      },
      {
       "a": [
        "I don't know if will Lucy come to the party.",
        "I do not know if will Lucy come to the party."
       ],
       "why": "Это уже не вопрос, поэтому порядок прямой: *if Lucy will come*, а не if will Lucy."
      }
     ],
     "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple).",
     "retry": {
      "src": "Will it rain on sports day? I wonder.",
      "task": "Начни так: I wonder if …",
      "answers": [
       "I wonder if it will rain on sports day.",
       "I wonder if it'll rain on sports day."
      ],
      "why": "if = «ли» («пойдёт ли») — скрытый вопрос, нужен *will*. Порядок прямой: *it will rain*.",
      "wrong": [
       {
        "a": [
         "I wonder if it rains on sports day."
        ],
        "why": "if здесь = «ли», а не «если». Нужен *will rain*."
       },
       {
        "a": [
         "I wonder if will it rain on sports day."
        ],
        "why": "Это уже не вопрос, поэтому порядок прямой: *if it will rain*, а не if will it."
       }
      ],
      "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple)."
     }
    },
    {
     "src": "When will Mr Lee give us our tests back? Ask him.",
     "task": "Начни так: Ask Mr Lee when he …",
     "answers": [
      "Ask Mr Lee when he will give us our tests back.",
      "Ask Mr Lee when he'll give us our tests back.",
      "Ask Mr Lee when he will give us back our tests.",
      "Ask Mr Lee when he'll give us back our tests."
     ],
     "why": "when = «когда?» — скрытый вопрос, нужен *will*. Порядок прямой: *he will give*.",
     "wrong": [
      {
       "a": [
        "Ask Mr Lee when he gives us our tests back.",
        "Ask Mr Lee when he gives us back our tests."
       ],
       "why": "Здесь when = «когда?» (спроси, когда вернёт). Нужен *will give*."
      }
     ],
     "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple).",
     "retry": {
      "src": "When will the head teacher announce the results? Ask her.",
      "task": "Начни так: Ask the head teacher when she …",
      "answers": [
       "Ask the head teacher when she will announce the results.",
       "Ask the head teacher when she'll announce the results."
      ],
      "why": "when = «когда?» — скрытый вопрос, нужен *will*. Порядок прямой: *she will announce*.",
      "wrong": [
       {
        "a": [
         "Ask the head teacher when she announces the results."
        ],
        "why": "Здесь when = «когда?» (спроси, когда объявит). Нужен *will announce*."
       }
      ],
      "other": "Сначала реши: when / if здесь — «когда?» / «ли» (тогда will) или «когда» / «если» (тогда Present Simple)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "when / if = «когда?» / «ли» после I don't know, I wonder… → *will*. when / if = «когда (в тот момент)» / «если» → Present Simple.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I'll phone you when I get home.",
       "ok": true,
       "why": "when = «когда (как только)» — союз: get без will. Всё верно.",
       "brief": "Союз времени — get без will."
      },
      {
       "s": "I wonder when Mia will finish her project.",
       "ok": true,
       "why": "I wonder when = «интересно, когда?» — скрытый вопрос, will нужен. Верно.",
       "brief": "Скрытый вопрос — с will."
      },
      {
       "s": "If Ben will work hard, he'll get a place at college.",
       "ok": false,
       "why": "if = «если» — будущее не ставят: *If Ben works hard*.",
       "brief": "После «если» — works."
      },
      {
       "s": "I'm not sure if the test is difficult tomorrow.",
       "ok": false,
       "why": "if = «ли» («будет ли трудным») — нужен will: *if the test will be difficult*.",
       "brief": "if = «ли» → will be."
      },
      {
       "s": "When the lesson ends, we'll have lunch.",
       "ok": true,
       "why": "when = «когда (как только)» — союз: ends без will. Верно.",
       "brief": "Союз времени — ends."
      }
     ],
     "why": "Скрытый вопрос (I wonder when, I'm not sure if) — с will. Союз «когда / если» — без will.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "We'll start the test when everybody is ready.",
        "ok": true,
        "why": "when = «когда» — союз: is без will. Верно.",
        "brief": "Союз времени — is."
       },
       {
        "s": "Do you know if Sarah will apply for the job?",
        "ok": true,
        "why": "if = «ли» («подаст ли») — скрытый вопрос, will нужен. Верно.",
        "brief": "if = «ли» → will."
       },
       {
        "s": "When I will get my certificate, I'll show it to you.",
        "ok": false,
        "why": "when = «когда (как только)» — союз, будущее не ставят: *When I get*.",
        "brief": "Союз времени — get."
       },
       {
        "s": "Nobody knows when the rain stops.",
        "ok": false,
        "why": "Nobody knows when = «никто не знает, когда?» — скрытый вопрос: *will stop*.",
        "brief": "Скрытый вопрос — will stop."
       },
       {
        "s": "If you miss the bus, you'll be late for school.",
        "ok": true,
        "why": "if = «если» — miss без will. Верно.",
        "brief": "После «если» — miss."
       }
      ],
      "why": "Скрытый вопрос (Do you know if, Nobody knows when) — с will. Союз «когда / если» — без will."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь, что значит when / if. После «когда» / «если» — без will, после «когда?» / «ли» — с will.",
   "items": [
    {
     "s": "When I'll get my diploma, I'll look for a job.",
     "bad": 1,
     "fix": [
      "I"
     ],
     "why": "when = «когда (как только)» — союз, будущее не ставят: *When I get*.",
     "wrong": [
      {
       "a": [
        "I will"
       ],
       "why": "will после when-союза не ставят — просто *I*."
      }
     ],
     "pick": {
      "5": "Во второй части *I'll* стоит правильно: там обычное будущее."
     },
     "retry": {
      "s": "When we'll finish the test, we'll hand in our papers.",
      "bad": 1,
      "fix": [
       "we"
      ],
      "why": "when = «когда (как только)» — союз, будущее не ставят: *When we finish*.",
      "wrong": [
       {
        "a": [
         "we will"
        ],
        "why": "will после when-союза не ставят — просто *we*."
       }
      ],
      "pick": {
       "5": "Во второй части *we'll* стоит правильно: там обычное будущее."
      }
     }
    },
    {
     "s": "I wonder if my brother passes his driving test tomorrow.",
     "bad": 5,
     "fix": [
      "will pass"
     ],
     "why": "if = «ли» («сдаст ли») — скрытый вопрос, нужен *will pass*.",
     "wrong": [
      {
       "a": [
        "pass",
        "passed"
       ],
       "why": "Здесь if = «ли», нужен будущий: *will pass*."
      }
     ],
     "pick": {
      "2": "if на месте: «интересно, *ли*…». Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Nobody knows if Anna gets the job tomorrow.",
      "bad": 4,
      "fix": [
       "will get"
      ],
      "why": "if = «ли» («получит ли») — скрытый вопрос, нужен *will get*.",
      "wrong": [
       {
        "a": [
         "get",
         "got"
        ],
        "why": "Здесь if = «ли», нужен будущий: *will get*."
       }
      ],
      "pick": {
       "2": "if на месте: «не знает, *ли*…». Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "If you'll need help with your CV, call me.",
     "bad": 1,
     "fix": [
      "you"
     ],
     "why": "if = «если» — условие, будущее не ставят: *If you need*.",
     "wrong": [
      {
       "a": [
        "you will"
       ],
       "why": "will после «если» не ставят — просто *you*."
      }
     ],
     "pick": {
      "0": "If на месте — ошибка в слове после него."
     },
     "retry": {
      "s": "If they'll miss the bus, they'll be late for the interview.",
      "bad": 1,
      "fix": [
       "they"
      ],
      "why": "if = «если» — условие, будущее не ставят: *If they miss*.",
      "wrong": [
       {
        "a": [
         "they will"
        ],
        "why": "will после «если» не ставят — просто *they*."
       }
      ],
      "pick": {
       "5": "Во второй части *they'll* стоит правильно: там обычное будущее."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Переведи when / if в каждом предложении: «когда?» / «ли» или «когда» / «если»?",
   "items": [
    {
     "q": "В четырёх предложениях when / if — скрытый вопрос («когда?», «ли»). В одном — нет. Найди его.",
     "cards": [
      {
       "t": "I wonder when Tom will call.",
       "why": "Подходит: «интересно, *когда* позвонит?» — скрытый вопрос, поэтому will."
      },
      {
       "t": "I'm not sure if I'll pass.",
       "why": "Подходит: «не уверен, сдам *ли*» — скрытый вопрос, поэтому will."
      },
      {
       "t": "Do you know when the bus will come?",
       "why": "Подходит: «знаешь, *когда* придёт?» — скрытый вопрос, поэтому will."
      },
      {
       "t": "If I pass, I'll be happy.",
       "why": "Лишнее: здесь if = «*если*» — условие. Поэтому pass без will.",
       "ok": true
      },
      {
       "t": "I have no idea if Sue will help.",
       "why": "Подходит: «понятия не имею, поможет *ли*» — скрытый вопрос, поэтому will."
      }
     ],
     "why": "Скрытый вопрос (после I wonder, I'm not sure, Do you know, I have no idea) — с will. Условие «если» — без will.",
     "retry": {
      "q": "В четырёх предложениях when / if — скрытый вопрос («когда?», «ли»). В одном — нет. Найди его.",
      "cards": [
       {
        "t": "I wonder if Jack will call.",
        "why": "Подходит: «интересно, позвонит *ли*» — скрытый вопрос, поэтому will."
       },
       {
        "t": "Tell me when you'll be free.",
        "why": "Подходит: «скажи, *когда* будешь свободен?» — скрытый вопрос, поэтому will."
       },
       {
        "t": "When I see Kim, I'll tell her.",
        "why": "Лишнее: здесь when = «*когда* (как только)» — союз. Поэтому see без will.",
        "ok": true
       },
       {
        "t": "Ask Dad if he'll drive us.",
        "why": "Подходит: «спроси, отвезёт *ли*» — скрытый вопрос, поэтому will."
       },
       {
        "t": "I don't know when the film will end.",
        "why": "Подходит: «не знаю, *когда* закончится?» — скрытый вопрос, поэтому will."
       }
      ],
      "why": "Скрытый вопрос (после I wonder, Tell me, Ask, I don't know) — с will. Союз «когда (как только)» — без will."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "when / if = «когда?» / «ли» после I don't know, I wonder… → *will*. when / if = «когда (в тот момент)» / «если» → Present Simple.",
   "items": [
    {
     "ru": "Я не знаю, когда учитель проверит наши тесты.",
     "words": [
      "I",
      "don't",
      "know",
      "when",
      "the",
      "teacher",
      "will",
      "mark",
      "our",
      "tests"
     ],
     "extra": [
      "marks"
     ],
     "answer": "I don't know when the teacher will mark our tests.",
     "why": "Скрытый вопрос «когда?» — *will mark*.",
     "extraWhy": {
      "marks": "Здесь when = «когда?» после I don't know — нужен *will mark*."
     },
     "other": "Сначала реши, что значит when / if, потом выбирай форму глагола.",
     "retry": {
      "ru": "Я не знаю, когда тренер объявит команду.",
      "words": [
       "I",
       "don't",
       "know",
       "when",
       "the",
       "coach",
       "will",
       "announce",
       "the",
       "team"
      ],
      "extra": [
       "announces"
      ],
      "answer": "I don't know when the coach will announce the team.",
      "why": "Скрытый вопрос «когда?» — *will announce*.",
      "extraWhy": {
       "announces": "Здесь when = «когда?» после I don't know — нужен *will announce*."
      },
      "other": "Сначала реши, что значит when / if, потом выбирай форму глагола."
     }
    },
    {
     "ru": "Когда я сдам экзамены, я поеду на море.",
     "words": [
      "when",
      "I",
      "pass",
      "my",
      "exams",
      "I'll",
      "go",
      "to",
      "the",
      "seaside"
     ],
     "extra": [
      "will"
     ],
     "answer": "When I pass my exams, I'll go to the seaside.",
     "why": "when = «когда (как только)» — союз: *pass* без will; во второй части — *I'll go*.",
     "extraWhy": {
      "will": "После when-союза будущее не ставят: *When I pass*. А will уже есть во второй части: I'll."
     },
     "other": "Сначала реши, что значит when / if, потом выбирай форму глагола.",
     "alt": [
      "I'll go to the seaside when I pass my exams."
     ],
     "retry": {
      "ru": "Когда я закончу школу, я найду работу.",
      "words": [
       "when",
       "I",
       "finish",
       "school",
       "I'll",
       "find",
       "a",
       "job"
      ],
      "extra": [
       "will"
      ],
      "answer": "When I finish school, I'll find a job.",
      "why": "when = «когда (как только)» — союз: *finish* без will; во второй части — *I'll find*.",
      "extraWhy": {
       "will": "После when-союза будущее не ставят: *When I finish*. А will уже есть во второй части: I'll."
      },
      "other": "Сначала реши, что значит when / if, потом выбирай форму глагола.",
      "alt": [
       "I'll find a job when I finish school."
      ]
     }
    },
    {
     "ru": "Интересно, понравится ли Максу его новая работа.",
     "words": [
      "I",
      "wonder",
      "if",
      "Max",
      "will",
      "like",
      "his",
      "new",
      "job"
     ],
     "extra": [
      "likes"
     ],
     "answer": "I wonder if Max will like his new job.",
     "why": "if = «ли» — *will like*.",
     "extraWhy": {
      "likes": "if = «ли» — скрытый вопрос, нужен *will like*."
     },
     "other": "Сначала реши, что значит when / if, потом выбирай форму глагола.",
     "retry": {
      "ru": "Интересно, поступит ли Кейт в колледж.",
      "words": [
       "I",
       "wonder",
       "if",
       "Kate",
       "will",
       "get",
       "into",
       "college"
      ],
      "extra": [
       "gets"
      ],
      "answer": "I wonder if Kate will get into college.",
      "why": "if = «ли» — *will get*.",
      "extraWhy": {
       "gets": "if = «ли» — скрытый вопрос, нужен *will get*."
      },
      "other": "Сначала реши, что значит when / if, потом выбирай форму глагола."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди скрытые вопросы",
   "hint": "Скрытый вопрос: «когда?» или «ли» после I don't know, I wonder, I'm not sure, I'll ask… После него стоит will.",
   "items": [
    {
     "task": "Нажми на все when / if, которые значат «когда?» или «ли» (после них — will).",
     "text": "Tomorrow is my job interview. I don't know if I'll get the job. When I arrive, I'll be very nervous. I wonder when they'll tell me the results. If they offer me the job, I'll celebrate!",
     "ok": [
      8,
      22
     ],
     "notes": {
      "8": "«Не знаю, получу *ли*» — скрытый вопрос, поэтому дальше will (I'll get).",
      "22": "«Интересно, *когда* скажут?» — скрытый вопрос, поэтому дальше will (they'll tell).",
      "13": "«*Когда* приду (как только)» — союз времени: arrive без will.",
      "28": "«*Если* предложат» — условие: offer без will."
     },
     "why": "when / if-вопрос — после I don't know, I wonder, I'll ask; за ним идёт will. When / If в начале предложения здесь — союзы «когда» / «если».",
     "retry": {
      "task": "Нажми на все when / if, которые значат «когда?» или «ли» (после них — will).",
      "text": "Next week we have our final exams. When the exams are over, we'll have a party. I'm not sure if Jess will come. I'll ask her when she'll be free. If she can't come, I'll be sad.",
      "ok": [
       19,
       26
      ],
      "notes": {
       "19": "«Не уверен, придёт *ли*» — скрытый вопрос, поэтому дальше will.",
       "26": "«Спрошу, *когда* она будет свободна?» — скрытый вопрос, поэтому дальше will (she'll be).",
       "7": "«*Когда* экзамены закончатся» — союз времени: are без will.",
       "30": "«*Если* не сможет» — условие: can't без will."
      },
      "why": "when / if-вопрос — после I'm not sure, I'll ask; за ним идёт will. When / If в начале предложения здесь — союзы «когда» / «если»."
     }
    }
   ]
  }
 ]
};
