/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-time-clauses-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Time clauses",
 "title": "I wonder if…, in case…: когда will можно, а когда нет",
 "memo": {
  "rule": "*if* и *when* бывают двух видов. Если по-русски это {b:«ли»} или {b:«когда?»} (вопрос) — после них *will* можно. Если это {g:«если»} или {g:«когда»} (условие, время) — после них *настоящее время*. Как *if*, работают *unless, in case, supposing*.",
  "table": {
   "head": [
    "",
    "По-русски → пример"
   ],
   "rows": [
    [
     "{b:will}\n{b:можно}",
     "*when* — «когда?», *if / whether* — «ли»\nI don't know {b:when} he{b:'ll} come.\nНе знаю, когда он придёт.\nI wonder {b:if} it{b:'ll} work.\nИнтересно, заработает ли он."
    ],
    [
     "{g:без}\n{g:will}",
     "*when* — «когда», *if* — «если»\nCall me {g:when} you {g:get} there.\nПозвони, когда доберёшься.\n{g:If} it {g:rains}, we'll stay in.\nЕсли пойдёт дождь, останемся дома."
    ]
   ]
  },
  "tables": [
   {
    "title": "«ли» и «когда?» — после этих слов",
    "head": [
     "Начало",
     "Пример"
    ],
    "rows": [
     [
      "I don't know\nDo you know",
      "I don't know {b:when} my brother {b:will} be back.\nНе знаю, когда брат вернётся."
     ],
     [
      "I wonder\nI'm not sure\nI doubt",
      "I'm not sure {b:whether} the app {b:will} help.\nНе уверен, поможет ли приложение."
     ]
    ]
   },
   {
    "title": "Как if — без will",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{g:unless}\nесли не",
      "You'll be late {g:unless} you {g:hurry}.\nТы опоздаешь, если не поторопишься."
     ],
     [
      "{g:in case}\nна случай, если",
      "Take a charger {g:in case} your phone {g:dies}.\nВозьми зарядку на случай, если телефон сядет."
     ],
     [
      "{g:supposing}\nа вдруг, предположим",
      "{g:Supposing} the app {g:crashes}, what will you do?\nА вдруг приложение зависнет — что будешь делать?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it will rain, we'll stay at home.",
    "good": "If it rains, we'll stay at home.",
    "why": "*if* = «если» — без will."
   },
   {
    "bad": "I don't know if he comes tomorrow.",
    "good": "I don't know if he'll come tomorrow.",
    "why": "*if* = «ли» — будущее с will."
   },
   {
    "bad": "Take an umbrella in case it will rain.",
    "good": "Take an umbrella in case it rains.",
    "why": "После *in case* — без will."
   }
  ],
  "remember": "Переведи на русский. {b:«ли»} или {b:«когда?»} — {b:will} можно. {g:«если», «если не», «на случай, если», «когда»} — {g:без will}.",
  "note": "*unless* = if not, поэтому после него глагол без not: unless you hurry = if you don't hurry. *suppose* = *supposing*: Suppose it snows, …",
  "examples": [
   {
    "en": "I wonder if robots will ever do our homework.",
    "ru": "Интересно, будут ли роботы когда-нибудь делать за нас домашку."
   },
   {
    "en": "Do you know when the new phone will come out?",
    "ru": "Ты не знаешь, когда выйдет новый телефон?"
   },
   {
    "en": "Save your work every ten minutes in case the computer crashes.",
    "ru": "Сохраняй работу каждые десять минут на случай, если компьютер зависнет."
   },
   {
    "en": "You won't finish the project unless you start now.",
    "ru": "Ты не закончишь проект, если не начнёшь сейчас."
   },
   {
    "en": "Supposing the Internet goes down, how will we do the online test?",
    "ru": "А вдруг интернет отключится — как мы будем писать онлайн-тест?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Нужен will или нет?",
   "say": "Прочитай предложение, переведи слово перед пропуском и разложи по столбикам.",
   "hint": "if / when = «ли», «когда?» — will можно. if / when = «если», «когда», а также unless, in case — без will.",
   "items": [
    {
     "cols": [
      "will можно («ли», «когда?»)",
      "Без will («если», «когда»)"
     ],
     "why": "«ли» (I wonder if, I'm not sure whether) и «когда?» (I don't know when) — will можно. «если», «если не», «на случай, если», «когда» — без will, настоящее время.",
     "cards": [
      {
       "t": "I wonder if it ___ (be) sunny tomorrow.",
       "c": 0,
       "why": "*if* = «ли»: «интересно, будет ли солнечно» — *will be*."
      },
      {
       "t": "If it ___ (be) sunny tomorrow, we'll go to the beach.",
       "c": 1,
       "why": "*if* = «если» — без will: *If it is sunny*."
      },
      {
       "t": "I don't know when Dad ___ (fix) my bike.",
       "c": 0,
       "why": "*when* = «когда?»: «не знаю, когда папа починит» — *will fix*."
      },
      {
       "t": "I'll ride to school when Dad ___ (fix) my bike.",
       "c": 1,
       "why": "*when* = «когда (починит)» — без will: *when Dad fixes my bike*."
      },
      {
       "t": "Take a jacket in case it ___ (get) cold.",
       "c": 1,
       "why": "*in case* — «на случай, если» — без will: *in case it gets cold*."
      },
      {
       "t": "I'm not sure whether my parents ___ (let) me go.",
       "c": 0,
       "why": "*whether* = «ли»: «не уверен, отпустят ли» — *will let*."
      }
     ],
     "retry": {
      "cols": [
       "will можно («ли», «когда?»)",
       "Без will («если», «когда»)"
      ],
      "why": "«ли» (I wonder if, I'm not sure whether) и «когда?» (I don't know when) — will можно. «если», «если не», «на случай, если», «когда» — без will, настоящее время.",
      "cards": [
       {
        "t": "I doubt if the new game ___ (be) cheap when it comes out.",
        "c": 0,
        "why": "*if* = «ли»: «сомневаюсь, будет ли она дешёвой» — *will be*. (А после *when it comes out* — без will.)"
       },
       {
        "t": "If the new game ___ (be) cheap, I'll buy it.",
        "c": 1,
        "why": "*if* = «если» — без will: *If the new game is cheap*."
       },
       {
        "t": "Do you know when Kate ___ (finish) her project?",
        "c": 0,
        "why": "*when* = «когда?»: «знаешь, когда Кейт закончит?» — *will finish*."
       },
       {
        "t": "Turn off your phone when the film ___ (start).",
        "c": 1,
        "why": "*when* = «когда (начнётся)» — без will: *when the film starts*."
       },
       {
        "t": "You'll miss the train unless you ___ (hurry).",
        "c": 1,
        "why": "*unless* = «если не» — без will: *unless you hurry*."
       },
       {
        "t": "I wonder whether Tom ___ (like) my present.",
        "c": 0,
        "why": "*whether* = «ли»: «понравится ли» — *will like*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Переведи if / when: «ли», «когда?» — will; «если», «когда» — без will. После unless, in case, supposing — тоже без will.",
   "items": [
    {
     "q": "I wonder if my robot ___ in the competition next week.",
     "opts": [
      {
       "t": "will work",
       "why": "*if* = «ли»: «интересно, сработает ли» — будущее с will: *will work*.",
       "ok": true
      },
      {
       "t": "works",
       "why": "Здесь *if* = «ли», а не «если». После «ли» о будущем — *will work*."
      },
      {
       "t": "is working",
       "why": "Present Continuous — для договорённостей. Здесь *if* = «ли» о будущем — *will work*."
      }
     ],
     "retry": {
      "q": "I'm not sure if Kate ___ to the party on Saturday.",
      "opts": [
       {
        "t": "will come",
        "why": "*if* = «ли»: «не уверен, придёт ли» — *will come*.",
        "ok": true
       },
       {
        "t": "comes",
        "why": "Здесь *if* = «ли», а не «если». После «ли» о будущем — *will come*."
       },
       {
        "t": "come",
        "why": "Здесь *if* = «ли» — нужно будущее: *will come*. А *Kate come* — ошибка и в форме."
       }
      ]
     }
    },
    {
     "q": "Take some money in case you ___ a taxi.",
     "opts": [
      {
       "t": "need",
       "why": "После *in case* — Present Simple, без will: *in case you need*.",
       "ok": true
      },
      {
       "t": "will need",
       "why": "После *in case* will не ставим: *in case you need*."
      },
      {
       "t": "needed",
       "why": "*needed* — прошедшее. Речь о будущем, а после *in case* — Present Simple: *need*."
      }
     ],
     "retry": {
      "q": "Write down the password in case you ___ it.",
      "opts": [
       {
        "t": "forget",
        "why": "После *in case* — Present Simple, без will: *in case you forget*.",
        "ok": true
       },
       {
        "t": "will forget",
        "why": "После *in case* will не ставим: *in case you forget*."
       },
       {
        "t": "forgot",
        "why": "*forgot* — прошедшее. Речь о будущем: *in case you forget*."
       }
      ]
     }
    },
    {
     "q": "You won't pass the test unless you ___ harder.",
     "opts": [
      {
       "t": "study",
       "why": "После *unless* — Present Simple, без will: *unless you study*.",
       "ok": true
      },
      {
       "t": "don't study",
       "why": "*unless* уже значит «если не». Второе «не» не нужно: *unless you study*."
      },
      {
       "t": "will study",
       "why": "После *unless* will не ставим: *unless you study*."
      }
     ],
     "retry": {
      "q": "The app won't open unless you ___ it.",
      "opts": [
       {
        "t": "update",
        "why": "После *unless* — Present Simple, без will: *unless you update*.",
        "ok": true
       },
       {
        "t": "don't update",
        "why": "*unless* уже значит «если не». Второе «не» не нужно: *unless you update*."
       },
       {
        "t": "will update",
        "why": "После *unless* will не ставим: *unless you update*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини слово с его значением.",
   "hint": "Переведи каждое слово. Если перевод — «ли», после него можно will.",
   "items": [
    {
     "pairs": [
      {
       "l": "unless",
       "r": "если не",
       "why": "*unless* = if not: You'll be late *unless* you hurry."
      },
      {
       "l": "in case",
       "r": "на случай, если",
       "why": "*in case*: Take a jacket *in case* it gets cold."
      },
      {
       "l": "supposing",
       "r": "а вдруг, предположим",
       "why": "*supposing*: *Supposing* the app crashes, what will you do?"
      },
      {
       "l": "if (после I wonder)",
       "r": "ли",
       "why": "I wonder *if* it'll work — «интересно, заработает ли»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I don't know when he'll come.",
        "r": "Не знаю, когда он придёт.",
        "why": "*when* = «когда?» — will можно."
       },
       {
        "l": "Call me when he comes.",
        "r": "Позвони мне, когда он придёт.",
        "why": "*when* = «когда (придёт)» — без will."
       },
       {
        "l": "I wonder if he'll call.",
        "r": "Интересно, позвонит ли он.",
        "why": "*if* = «ли» — will можно."
       },
       {
        "l": "Tell me if he calls.",
        "r": "Скажи мне, если он позвонит.",
        "why": "*if* = «если» — без will."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму: с will или без.",
   "hint": "Переведи слово перед пропуском. «ли», «когда?» — will + глагол. «если», «если не», «на случай, если» — Present Simple.",
   "items": [
    {
     "q": "I don't know when my sister ___ (finish) her video.",
     "answers": [
      "will finish",
      "'ll finish"
     ],
     "why": "*when* = «когда?»: «не знаю, когда сестра закончит» — *will finish*.",
     "wrong": [
      {
       "a": [
        "finishes"
       ],
       "why": "Здесь *when* — «когда?» после *I don't know*, это вопрос. О будущем — *will finish*."
      },
      {
       "a": [
        "will finishes"
       ],
       "why": "После *will* глагол без *-es*: *will finish*."
      }
     ],
     "other": "После I don't know when — will + глагол.",
     "retry": {
      "q": "Do you know when the repair shop ___ (fix) my laptop?",
      "answers": [
       "will fix",
       "'ll fix"
      ],
      "why": "*when* = «когда?»: «знаешь, когда в мастерской починят ноутбук?» — *will fix*.",
      "wrong": [
       {
        "a": [
         "fixes"
        ],
        "why": "Здесь *when* — «когда?», это вопрос. О будущем — *will fix*."
       },
       {
        "a": [
         "will fixes"
        ],
        "why": "После *will* глагол без *-es*: *will fix*."
       }
      ],
      "other": "После Do you know when — will + глагол."
     }
    },
    {
     "q": "Supposing the battery ___ (die), what will you do?",
     "answers": [
      "dies"
     ],
     "why": "*supposing* — «а вдруг»: как *if*, без will. *the battery* — оно: *dies*.",
     "wrong": [
      {
       "a": [
        "will die"
       ],
       "why": "После *supposing* will не ставим: *Supposing the battery dies*."
      },
      {
       "a": [
        "die"
       ],
       "why": "*the battery* — оно (it): нужен *-s*: *dies*."
      }
     ],
     "other": "После supposing — Present Simple.",
     "retry": {
      "q": "Supposing it ___ (snow) tomorrow, will the school be closed?",
      "answers": [
       "snows"
      ],
      "why": "*supposing* — «а вдруг»: как *if*, без will. *it* — *snows*.",
      "wrong": [
       {
        "a": [
         "will snow"
        ],
        "why": "После *supposing* will не ставим: *Supposing it snows*."
       },
       {
        "a": [
         "snow"
        ],
        "why": "*it* — нужен *-s*: *snows*."
       }
      ],
      "other": "После supposing — Present Simple."
     }
    },
    {
     "q": "I'm not sure whether my old laptop ___ (survive) another year.",
     "answers": [
      "will survive",
      "'ll survive"
     ],
     "why": "*whether* = «ли»: «не уверен, протянет ли мой старый ноутбук ещё год» — *will survive*.",
     "wrong": [
      {
       "a": [
        "survives"
       ],
       "why": "Здесь *whether* = «ли», а не «если». О будущем — *will survive*."
      },
      {
       "a": [
        "will survives"
       ],
       "why": "После *will* глагол без *-s*: *will survive*."
      }
     ],
     "other": "После I'm not sure whether — will + глагол.",
     "retry": {
      "q": "I doubt if the new phone ___ (be) cheaper next year.",
      "answers": [
       "will be",
       "'ll be"
      ],
      "why": "*if* после *I doubt* = «ли»: «сомневаюсь, будет ли он дешевле в следующем году» — *will be*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Здесь *if* после *I doubt* — это «ли», а не «если». О будущем — *will be*."
       },
       {
        "a": [
         "will is"
        ],
        "why": "После *will* — начальная форма: *be*."
       }
      ],
      "other": "После I doubt if — will + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поход в выходные",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "«ли», «когда?» — will можно. «если», «на случай, если», «если не» — настоящее время.",
   "items": [
    {
     "names": [
      "Ben",
      "Sophie"
     ],
     "scene": "Бен и Софи собираются в поход и обсуждают погоду.",
     "lines": [
      {
       "who": 0,
       "t": "Are we still going hiking on Saturday?"
      },
      {
       "who": 1,
       "t": "I hope so, but I'm not sure if the weather ___ good.",
       "opts": [
        {
         "t": "will be",
         "why": "*if* = «ли»: «не уверена, будет ли хорошая погода» — *will be*.",
         "ok": true
        },
        {
         "t": "is",
         "why": "Здесь *if* = «ли», а не «если». О будущем — *will be*."
        },
        {
         "t": "be",
         "why": "Нужна форма с will: *will be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's take our raincoats in case it ___.",
       "opts": [
        {
         "t": "rains",
         "why": "*in case* — «на случай, если»: без will — *in case it rains*.",
         "ok": true
        },
        {
         "t": "will rain",
         "why": "После *in case* will не ставим: *in case it rains*."
        },
        {
         "t": "rain",
         "why": "*it* — нужен *-s*: *rains*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. And we won't get lost unless the GPS ___ working.",
       "opts": [
        {
         "t": "stops",
         "why": "*unless* — «если не»: без will — *unless the GPS stops working*.",
         "ok": true
        },
        {
         "t": "will stop",
         "why": "После *unless* will не ставим: *unless the GPS stops*."
        },
        {
         "t": "doesn't stop",
         "why": "*unless* уже значит «если не» — второе «не» меняет смысл: *unless the GPS stops*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I wonder if Mike ___ with us.",
       "opts": [
        {
         "t": "will come",
         "why": "*if* = «ли»: «интересно, пойдёт ли Майк» — *will come*.",
         "ok": true
        },
        {
         "t": "comes",
         "why": "Здесь *if* = «ли», а не «если». О будущем — *will come*."
        },
        {
         "t": "come",
         "why": "Нужна форма с will: *will come*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'll text him and ask!"
      }
     ],
     "why": "«ли» — will (*will be*, *will come*). «на случай, если», «если не» — без will (*rains*, *stops*).",
     "retry": {
      "names": [
       "Dan",
       "Lucy"
      ],
      "scene": "Дэн и Люси готовят выступление на школьной ярмарке технологий.",
      "lines": [
       {
        "who": 0,
        "t": "Our robot is ready! But I wonder if it ___ on the big day.",
        "opts": [
         {
          "t": "will work",
          "why": "*if* = «ли»: «интересно, сработает ли» — *will work*.",
          "ok": true
         },
         {
          "t": "works",
          "why": "Здесь *if* = «ли», а не «если». О будущем — *will work*."
         },
         {
          "t": "work",
          "why": "Нужна форма с will: *will work*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's bring extra batteries in case the old ones ___.",
        "opts": [
         {
          "t": "run out",
          "why": "*in case* — «на случай, если»: без will — *in case the old ones run out*.",
          "ok": true
         },
         {
          "t": "will run out",
          "why": "После *in case* will не ставим: *in case they run out*."
         },
         {
          "t": "runs out",
          "why": "*the old ones* — много: без -s: *run out*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good. Supposing the judges ___ a question we can't answer?",
        "opts": [
         {
          "t": "ask",
          "why": "*supposing* — «а вдруг»: без will — *Supposing the judges ask*.",
          "ok": true
         },
         {
          "t": "will ask",
          "why": "После *supposing* will не ставим: *Supposing the judges ask*."
         },
         {
          "t": "asks",
          "why": "*the judges* — их несколько: без -s: *ask*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. We'll be fine unless we ___ really nervous!",
        "opts": [
         {
          "t": "get",
          "why": "*unless* — «если не»: без will — *unless we get nervous*.",
          "ok": true
         },
         {
          "t": "will get",
          "why": "После *unless* will не ставим: *unless we get*."
         },
         {
          "t": "don't get",
          "why": "*unless* уже значит «если не» — второе «не» меняет смысл: *unless we get*."
         }
        ]
       }
      ],
      "why": "«ли» — will (*will work*). «на случай, если», «а вдруг», «если не» — без will (*run out*, *ask*, *get*)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Перепиши предложение так, как сказано в задании.",
   "hint": "*unless* = if not, после него глагол без not. «ли» после *I wonder / I don't know* — *if* + will.",
   "items": [
    {
     "src": "If you don't hurry, you'll miss the bus.",
     "task": "Перепиши с unless: You'll miss the bus unless…",
     "answers": [
      "You'll miss the bus unless you hurry.",
      "You will miss the bus unless you hurry."
     ],
     "why": "*unless* = if not: *unless you hurry* — «если не поторопишься».",
     "wrong": [
      {
       "a": [
        "You'll miss the bus unless you don't hurry.",
        "You will miss the bus unless you don't hurry."
       ],
       "why": "*unless* уже значит «если не» — второе «не» не нужно: *unless you hurry*."
      },
      {
       "a": [
        "You'll miss the bus unless you will hurry.",
        "You will miss the bus unless you will hurry."
       ],
       "why": "После *unless* will не ставим: *unless you hurry*."
      }
     ],
     "other": "You'll miss the bus + unless + you hurry.",
     "retry": {
      "src": "If you don't charge your phone, it'll die.",
      "task": "Перепиши с unless: Your phone will die unless…",
      "answers": [
       "Your phone will die unless you charge it.",
       "Your phone'll die unless you charge it."
      ],
      "why": "*unless* = if not: *unless you charge it* — «если не зарядишь».",
      "wrong": [
       {
        "a": [
         "Your phone will die unless you don't charge it."
        ],
        "why": "*unless* уже значит «если не» — второе «не» не нужно: *unless you charge it*."
       },
       {
        "a": [
         "Your phone will die unless you will charge it."
        ],
        "why": "После *unless* will не ставим: *unless you charge it*."
       }
      ],
      "other": "Your phone will die + unless + you charge it."
     }
    },
    {
     "src": "Will the robot work? I wonder.",
     "task": "Начни с I wonder if…",
     "answers": [
      "I wonder if the robot will work.",
      "I wonder whether the robot will work.",
      "I wonder if the robot'll work."
     ],
     "why": "*if* = «ли»: «интересно, заработает ли робот» — *will work*. И порядок слов обычный, не как в вопросе.",
     "wrong": [
      {
       "a": [
        "I wonder if the robot works."
       ],
       "why": "Здесь *if* = «ли», а не «если». О будущем — *will work*."
      },
      {
       "a": [
        "I wonder if will the robot work.",
        "I wonder will the robot work."
       ],
       "why": "После *I wonder if* — обычный порядок слов: сначала *the robot*, потом *will*."
      }
     ],
     "other": "I wonder if + the robot + will work.",
     "retry": {
      "src": "Will Tom come to the party? I don't know.",
      "task": "Начни с I don't know if…",
      "answers": [
       "I don't know if Tom will come to the party.",
       "I don't know whether Tom will come to the party.",
       "I do not know if Tom will come to the party."
      ],
      "why": "*if* = «ли»: «не знаю, придёт ли Том» — *will come*. Порядок слов обычный.",
      "wrong": [
       {
        "a": [
         "I don't know if Tom comes to the party."
        ],
        "why": "Здесь *if* = «ли», а не «если». О будущем — *will come*."
       },
       {
        "a": [
         "I don't know if will Tom come to the party."
        ],
        "why": "После *I don't know if* — обычный порядок слов: сначала *Tom*, потом *will*."
       }
      ],
      "other": "I don't know if + Tom + will come to the party."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "«ли», «когда?» — will можно. «если», «на случай, если», «если не», «а вдруг» — без will.",
   "items": [
    {
     "q": "В каком предложении will стоит неправильно?",
     "cards": [
      {
       "t": "Take a jacket in case it will get cold.",
       "why": "После *in case* will не ставим: *in case it gets cold*. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "I don't know when the bus will come.",
       "why": "*when* = «когда?» — will можно. Верно."
      },
      {
       "t": "I wonder if she'll like my present.",
       "why": "*if* = «ли» — will можно. Верно."
      },
      {
       "t": "I'm not sure whether the app will work.",
       "why": "*whether* = «ли» — will можно. Верно."
      },
      {
       "t": "Do you know when the film will start?",
       "why": "*when* = «когда?» — will можно. Верно."
      }
     ],
     "why": "Четыре предложения верны: «ли» и «когда?» — с will. В лишнем после *in case* стоит will — так нельзя.",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "I'll call you if I will need help.",
        "why": "*if* = «если» — без will: *if I need help*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "Unless you hurry, you'll be late.",
        "why": "После *unless* — без will. Верно."
       },
       {
        "t": "If it rains, we'll stay at home.",
        "why": "*if* = «если» — без will. Верно."
       },
       {
        "t": "Take some money in case you need it.",
        "why": "После *in case* — без will. Верно."
       },
       {
        "t": "Supposing it snows, will the school be closed?",
        "why": "После *supposing* — без will. Верно."
       }
      ],
      "why": "Четыре предложения верны. В лишнем *if* значит «если», а после него will не ставят."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильную форму (можно два слова).",
   "hint": "После «ли» (if, whether) о будущем — will + глагол. После in case, unless — Present Simple с правильным окончанием.",
   "items": [
    {
     "s": "I'm not sure if it is sunny tomorrow.",
     "bad": 5,
     "fix": [
      "will be"
     ],
     "why": "*if* = «ли»: «не уверен, будет ли завтра солнечно» — *will be*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Речь о завтрашнем дне — будущее: *will be*."
      }
     ],
     "retry": {
      "s": "I'm not sure whether my parents let me go to the concert next week.",
      "bad": 6,
      "fix": [
       "will let"
      ],
      "why": "*whether* = «ли»: «не уверен, отпустят ли родители» — *will let*.",
      "wrong": [
       {
        "a": [
         "lets"
        ],
        "why": "*my parents* — много, без -s; а главное, это «ли» о будущем: *will let*."
       }
      ]
     }
    },
    {
     "s": "Take your charger in case your phone die.",
     "bad": 7,
     "fix": [
      "dies"
     ],
     "why": "После *in case* — Present Simple; *your phone* — оно: *dies*.",
     "wrong": [
      {
       "a": [
        "will die"
       ],
       "why": "После *in case* will не ставим: *in case your phone dies*."
      }
     ],
     "retry": {
      "s": "Unless you saves your work, you'll lose it.",
      "bad": 2,
      "fix": [
       "save"
      ],
      "why": "После *unless* — Present Simple; *you* — без -s: *save*.",
      "wrong": [
       {
        "a": [
         "will save"
        ],
        "why": "После *unless* will не ставим: *Unless you save*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Переведи if / when. «ли», «когда?» — will можно; «если», «когда», unless, in case, supposing — без will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "«ли» (if, whether) и «когда?» после I don't know / I wonder — с will. «если», unless, in case, supposing — без will.",
     "rows": [
      {
       "s": "I wonder if the new phone will be expensive.",
       "ok": true,
       "why": "Да: *if* = «ли» — *will be*.",
       "brief": "if = ли — will."
      },
      {
       "s": "If the phone will be cheap, I'll buy it.",
       "ok": false,
       "why": "*if* = «если» — без will: *If the phone is cheap*.",
       "brief": "If it is cheap."
      },
      {
       "s": "Take an umbrella in case it rains.",
       "ok": true,
       "why": "Да: после *in case* — Present Simple.",
       "brief": "in case it rains."
      },
      {
       "s": "You won't get a ticket unless you don't book it now.",
       "ok": false,
       "why": "*unless* уже значит «если не»: *unless you book it now*.",
       "brief": "unless you book."
      },
      {
       "s": "Do you know when the results will be ready?",
       "ok": true,
       "why": "Да: *when* = «когда?» — *will be*.",
       "brief": "when? — will."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "«ли» (if, whether) и «когда?» после I don't know / I wonder — с will. «если», unless, in case, supposing — без will.",
      "rows": [
       {
        "s": "I don't know if my brother will lend me his bike.",
        "ok": true,
        "why": "Да: *if* = «ли» — *will lend*.",
        "brief": "if = ли — will."
       },
       {
        "s": "Write down the address in case you will forget it.",
        "ok": false,
        "why": "После *in case* — без will: *in case you forget it*.",
        "brief": "in case you forget."
       },
       {
        "s": "Supposing the train is late, what will we do?",
        "ok": true,
        "why": "Да: после *supposing* — Present Simple: *is*.",
        "brief": "Supposing it is…"
       },
       {
        "s": "I'm not sure whether Sam comes tomorrow.",
        "ok": false,
        "why": "*whether* = «ли», речь о завтра: *whether Sam will come*.",
        "brief": "whether he will come."
       },
       {
        "s": "We'll go to the park unless it's too cold.",
        "ok": true,
        "why": "Да: после *unless* — Present Simple: *it's*.",
        "brief": "unless it's cold."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "После *I wonder if* — обычный порядок: кто + will + глагол. После *in case* — без will.",
   "items": [
    {
     "ru": "Интересно, заработает ли робот.",
     "words": [
      "I",
      "wonder",
      "if",
      "the",
      "robot",
      "will",
      "work"
     ],
     "answer": "I wonder if the robot will work.",
     "extra": [
      "works"
     ],
     "extraWhy": {
      "works": "*if* = «ли» — о будущем нужно *will work*, а не works."
     },
     "why": "*if* = «ли» — будущее с will; порядок обычный: *the robot will work*.",
     "wrong": [
      {
       "a": "I wonder if will the robot work.",
       "why": "После *I wonder if* — не вопросительный порядок: *the robot will work*."
      }
     ],
     "retry": {
      "ru": "Возьми зонт на случай, если пойдёт дождь.",
      "words": [
       "take",
       "an",
       "umbrella",
       "in",
       "case",
       "it",
       "rains"
      ],
      "answer": "Take an umbrella in case it rains.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После *in case* will не ставим: *in case it rains*."
      },
      "why": "После *in case* — Present Simple: *it rains*.",
      "wrong": [
       {
        "a": "Take an umbrella it rains in case.",
        "why": "*in case* стоит перед второй частью: *in case it rains*."
       }
      ]
     }
    }
   ]
  }
 ]
};
