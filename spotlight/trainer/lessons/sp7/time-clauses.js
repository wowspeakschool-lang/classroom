/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-time-clauses",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Time clauses",
 "title": "Time clauses: when I get home, as soon as I've finished",
 "video": "10+/Time clauses about future.mp4",
 "memo": {
  "rule": "Говорим о будущем, но после *when, before, after, until, as soon as…* ставим {b:Present Simple} (или {o:Present Perfect}), а *will* — только в главной части.",
  "table": {
   "head": [
    "Связка",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{p:when}",
     "*когда*",
     "I'll call you {p:when} I {b:get} home.\nЯ позвоню, когда приду домой."
    ],
    [
     "{p:before}",
     "*перед тем как*",
     "{p:Before} I {b:leave}, I'll switch off the computer.\nПеред тем как уйти, я выключу компьютер."
    ],
    [
     "{p:after}",
     "*после того как*",
     "We'll go out {p:after} we {b:have} lunch.\nМы пойдём гулять после обеда."
    ],
    [
     "{p:until}\n{p:till}",
     "*пока не*",
     "I'll wait {p:until} you {b:come} back.\nЯ подожду, пока ты не вернёшься."
    ],
    [
     "{p:as soon as}\n{p:once}",
     "*как только*",
     "I'll text you {p:as soon as} it {b:arrives}.\nНапишу, как только оно придёт."
    ],
    [
     "{p:while}\n{p:as}",
     "*пока, в то время как*",
     "I'll take photos {p:while} we {b:are} there.\nЯ поснимаю, пока мы будем там."
    ],
    [
     "{p:whenever}",
     "*всякий раз, когда*",
     "Call me {p:whenever} you {b:need} help.\nЗвони, когда понадобится помощь."
    ],
    [
     "{p:as long as}",
     "*всё время, пока*",
     "I'll remember it {p:as long as} I {b:live}.\nЯ буду помнить это всю жизнь."
    ],
    [
     "{p:by the time}",
     "*к тому времени, как*",
     "{p:By the time} we {b:get} home, dinner will be ready.\nКогда мы придём, ужин будет готов."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какое время где",
    "head": [
     "",
     "Главная часть",
     "Часть со связкой"
    ],
    "rows": [
     [
      "{g:Так}",
      "I {g:will} call you\nя позвоню",
      "when I {b:get} home\nкогда приду домой"
     ],
     [
      "{g:Так}",
      "I'll send it to you\nя пришлю его тебе",
      "as soon as I {o:have finished}\nкак только закончу"
     ],
     [
      "{r:Не так}",
      "I {r:call} you",
      "when I {r:will get} home"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'll call you when I will get home.",
    "good": "I'll call you when I get home.",
    "why": "После *when* — без will."
   },
   {
    "bad": "We'll wait until the bus will come.",
    "good": "We'll wait until the bus comes.",
    "why": "После *until* — Present Simple, у he / she / it — с -s."
   },
   {
    "bad": "I tell you everything when I see you tomorrow.",
    "good": "I'll tell you everything when I see you tomorrow.",
    "why": "В главной части *will* остаётся."
   }
  ],
  "remember": "*will* — только в главной части. После связки времени — {b:Present Simple}, хотя по-русски «когда *приду*», «как только *закончу*».",
  "note": "{o:Present Perfect} после связки (after I've finished, as soon as I've read it) подчёркивает: сначала *закончится* одно, потом будет другое. А в вопросе *When will you come?* will нужен — это не часть со связкой, а обычный вопрос.",
  "examples": [
   {
    "en": "I'll call you when I get home.",
    "ru": "Я позвоню тебе, когда приду домой."
   },
   {
    "en": "As soon as I've finished my project, I'll send it to you.",
    "ru": "Как только закончу проект, отправлю его тебе."
   },
   {
    "en": "We'll wait here until the bus comes.",
    "ru": "Мы подождём здесь, пока не придёт автобус."
   },
   {
    "en": "By the time we get home, dinner will be ready.",
    "ru": "К тому времени, как мы придём домой, ужин будет готов."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини связку и перевод",
   "hint": "Все эти слова начинают часть «когда… / пока не… / как только…». После них о будущем — Present Simple.",
   "items": [
    {
     "pairs": [
      {
       "l": "when",
       "r": "когда",
       "why": "*when* — «когда»: when I get home."
      },
      {
       "l": "before",
       "r": "перед тем как",
       "why": "*before* — «перед тем как, до того как»: before I leave."
      },
      {
       "l": "after",
       "r": "после того как",
       "why": "*after* — «после того как»: after we have lunch."
      },
      {
       "l": "until",
       "r": "пока не",
       "why": "*until* — «пока не»: until the bus comes. В английском отрицания нет, а по-русски «не» есть."
      },
      {
       "l": "as soon as",
       "r": "как только",
       "why": "*as soon as* — «как только»: as soon as it arrives."
      },
      {
       "l": "by the time",
       "r": "к тому времени, как",
       "why": "*by the time* — «к тому времени, как»: by the time we get home."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "while",
        "r": "пока, в то время как",
        "why": "*while* — «пока, в то время как»: while we are there."
       },
       {
        "l": "whenever",
        "r": "всякий раз, когда",
        "why": "*whenever* — «всякий раз, когда; когда угодно»."
       },
       {
        "l": "till",
        "r": "пока не (= until)",
        "why": "*till* — то же, что until: «пока не»."
       },
       {
        "l": "once",
        "r": "как только (= as soon as)",
        "why": "*once* в начале части — «как только»: once you've downloaded it."
       },
       {
        "l": "as long as",
        "r": "всё то время, пока",
        "why": "*as long as* — «всё то время, пока»: as long as I live."
       },
       {
        "l": "after",
        "r": "после того как",
        "why": "*after* — «после того как»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какая форма нужна?",
   "hint": "После when, before, after, until, as soon as, by the time — Present Simple (или Present Perfect). *will* — в другой, главной части.",
   "items": [
    {
     "q": "I'll send you a message when I ___ home.",
     "opts": [
      {
       "t": "get",
       "ok": true,
       "why": "После *when* о будущем — Present Simple: when I get home."
      },
      {
       "t": "will get",
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («когда *приду*»). Нужно: when I get home."
      },
      {
       "t": "got",
       "why": "*got* — прошедшее время, а речь о будущем. После when — Present Simple: get."
      }
     ],
     "retry": {
      "q": "Dad will fix the printer when he ___ back from work.",
      "opts": [
       {
        "t": "comes",
        "ok": true,
        "why": "После *when* — Present Simple; Dad — он, поэтому come{o:s}."
       },
       {
        "t": "will come",
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («когда *вернётся*»). Нужно: when he comes."
       },
       {
        "t": "come",
        "why": "Dad — он (he), в Present Simple нужно окончание -s: he comes."
       }
      ]
     }
    },
    {
     "q": "Don't worry! I ___ you as soon as I get to the station.",
     "opts": [
      {
       "t": "will call",
       "ok": true,
       "why": "Это главная часть, и речь о будущем — нужен *will*: I will call. Без will — только после as soon as."
      },
      {
       "t": "call",
       "why": "В главной части будущее — с will: I *will call* you. Present Simple ставим только после as soon as (I get)."
      },
      {
       "t": "called",
       "why": "*called* — прошедшее время, а речь о будущем: I will call."
      }
     ],
     "retry": {
      "q": "We ___ to the park after we finish our homework.",
      "opts": [
       {
        "t": "will go",
        "ok": true,
        "why": "Главная часть о будущем — *will*: we will go. А после after — Present Simple (we finish)."
       },
       {
        "t": "go",
        "why": "В главной части будущее — с will: we *will go*. Present Simple — только после after."
       },
       {
        "t": "went",
        "why": "*went* — прошедшее время, а речь о будущем: we will go."
       }
      ]
     }
    },
    {
     "q": "You can use my laptop after I ___ my project.",
     "opts": [
      {
       "t": "have finished",
       "ok": true,
       "why": "После *after* — Present Perfect: сначала закончу, потом ты возьмёшь. (Можно и after I finish.)"
      },
      {
       "t": "will finish",
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее. Нужно: after I have finished (или after I finish)."
      },
      {
       "t": "finished",
       "why": "*finished* без have — прошедшее время («закончил»). А здесь будущее: after I *have* finished."
      }
     ],
     "retry": {
      "q": "I'll lend you this book as soon as I ___ it.",
      "opts": [
       {
        "t": "have read",
        "ok": true,
        "why": "После *as soon as* — Present Perfect: как только дочитаю (сначала дочитаю, потом дам)."
       },
       {
        "t": "will read",
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее. Нужно: as soon as I have read it."
       },
       {
        "t": "am reading",
        "why": "Present Continuous — «читаю сейчас». А здесь «как только дочитаю» — as soon as I *have read* it."
       }
      ]
     }
    },
    {
     "q": "Dinner will be ready by the time we ___ home.",
     "opts": [
      {
       "t": "get",
       "ok": true,
       "why": "После *by the time* — Present Simple: by the time we get home."
      },
      {
       "t": "will get",
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее. Нужно: by the time we get home."
      },
      {
       "t": "got",
       "why": "*got* — прошедшее время, а речь о будущем: by the time we get home."
      }
     ],
     "retry": {
      "q": "Please wait here until I ___ back.",
      "opts": [
       {
        "t": "come",
        "ok": true,
        "why": "После *until* — Present Simple: until I come back."
       },
       {
        "t": "will come",
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («пока не *вернусь*»). Нужно: until I come back."
       },
       {
        "t": "came",
        "why": "*came* — прошедшее время, а речь о будущем: until I come back."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы после связок",
   "hint": "Отмечай глагол, который идёт *после* связки времени. Глагол после 'll или won't — это главная часть, его не трогай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят *после* when, before, until, as soon as.",
     "text": "My new laptop is coming tomorrow! As soon as it arrives, I'll install my favourite games. Before I start, I'll read the instructions. I won't stop until everything works. When my friends come round, we'll play together.",
     "ok": [
      10,
      18,
      28,
      32
     ],
     "notes": {
      "10": "После *As soon as* — Present Simple: it arrives (не will arrive).",
      "12": "*install* стоит после I'll — это главная часть с will.",
      "18": "После *Before* — Present Simple: before I start.",
      "20": "*read* стоит после I'll — главная часть.",
      "25": "*stop* стоит после won't (= will not) — главная часть.",
      "28": "После *until* — Present Simple: until everything works.",
      "32": "После *When* — Present Simple: when my friends come round.",
      "35": "*play* стоит после we'll — главная часть."
     },
     "why": "В части со связкой — Present Simple, а *will* ('ll, won't) — только в главной части.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят *после* while, after, when, as soon as.",
      "text": "We're going to the science museum on Saturday. I'll take lots of photos while we are there. After we see the robots, we'll have lunch. Mum will pick us up when the museum closes. I'll show you the photos as soon as I get home.",
      "ok": [
       15,
       19,
       33,
       43
      ],
      "notes": {
       "9": "*take* стоит после I'll — главная часть.",
       "15": "После *while* — Present Simple: while we are there (не will be).",
       "19": "После *After* — Present Simple: after we see the robots.",
       "23": "*have* стоит после we'll — главная часть.",
       "27": "*pick* стоит после will — главная часть.",
       "33": "После *when* — Present Simple: when the museum closes.",
       "35": "*show* стоит после I'll — главная часть.",
       "43": "После *as soon as* — Present Simple: as soon as I get home."
      },
      "why": "В части со связкой — Present Simple, а *will* ('ll, won't) — только в главной части."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Если подходят два варианта, засчитаем любой.",
   "hint": "После связки (when, after, until, as soon as…) — Present Simple или Present Perfect. В главной части о будущем — will.",
   "items": [
    {
     "q": "I'll send you the photos as soon as I ___ (upload) them.",
     "answers": [
      "upload",
      "have uploaded",
      "'ve uploaded"
     ],
     "why": "После *as soon as* — Present Simple (upload) или Present Perfect (have uploaded), но не will.",
     "wrong": [
      {
       "a": [
        "will upload",
        "'ll upload"
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («как только *загружу*»)."
      },
      {
       "a": [
        "uploaded"
       ],
       "why": "*uploaded* без have — прошедшее время, а речь о будущем: as soon as I upload."
      }
     ],
     "other": "После as soon as — Present Simple: upload.",
     "retry": {
      "q": "I'll tell you the news when I ___ (see) you.",
      "answers": [
       "see"
      ],
      "why": "После *when* о будущем — Present Simple: when I see you.",
      "wrong": [
       {
        "a": [
         "will see",
         "'ll see"
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («когда *увижу*»)."
       },
       {
        "a": [
         "saw"
        ],
        "why": "*saw* — прошедшее время, а речь о будущем: when I see you."
       }
      ],
      "other": "После when — Present Simple: see."
     }
    },
    {
     "q": "When the robot ___ (finish) cleaning, it will switch itself off.",
     "answers": [
      "finishes",
      "has finished",
      "'s finished"
     ],
     "why": "После *When* — Present Simple (робот — it, поэтому finish{o:es}) или Present Perfect (has finished).",
     "wrong": [
      {
       "a": [
        "will finish"
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («когда *закончит*»)."
      },
      {
       "a": [
        "finish",
        "have finished"
       ],
       "why": "Робот — *it*: finish{o:es} или *has* finished."
      }
     ],
     "other": "После When — Present Simple: the robot finishes.",
     "retry": {
      "q": "As soon as Mum ___ (get) home, we'll have dinner.",
      "answers": [
       "gets",
       "has got",
       "'s got"
      ],
      "why": "После *As soon as* — Present Simple: Mum (she) get{o:s}. Можно и Present Perfect: has got.",
      "wrong": [
       {
        "a": [
         "will get"
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («как только *придёт*»)."
       },
       {
        "a": [
         "get"
        ],
        "why": "Mum — она (she), в Present Simple нужно -s: she gets."
       },
       {
        "a": [
         "got"
        ],
        "why": "*got* — прошедшее время, а речь о будущем: as soon as Mum gets home."
       }
      ],
      "other": "После As soon as — Present Simple: Mum gets."
     }
    },
    {
     "q": "I ___ (show) you my new phone when you come round.",
     "answers": [
      "will show",
      "'ll show"
     ],
     "why": "Это главная часть о будущем — *will*: I'll show. А после when — Present Simple (you come).",
     "wrong": [
      {
       "a": [
        "show"
       ],
       "why": "Без will — настоящее время. В главной части о будущем — I *will* show."
      },
      {
       "a": [
        "showed"
       ],
       "why": "*showed* — прошедшее время, а речь о будущем: I will show."
      }
     ],
     "other": "Главная часть о будущем — will + глагол: will show.",
     "retry": {
      "q": "We ___ (wait) for you until the film starts.",
      "answers": [
       "will wait",
       "'ll wait"
      ],
      "why": "Это главная часть о будущем — *will*: we'll wait. А после until — Present Simple (the film starts).",
      "wrong": [
       {
        "a": [
         "wait"
        ],
        "why": "Без will — настоящее время. В главной части о будущем — we *will* wait."
       },
       {
        "a": [
         "waited"
        ],
        "why": "*waited* — прошедшее время, а речь о будущем: we will wait."
       }
      ],
      "other": "Главная часть о будущем — will + глагол: will wait."
     }
    },
    {
     "q": "You can play my new game after I ___ (finish) it.",
     "answers": [
      "have finished",
      "'ve finished",
      "finish"
     ],
     "why": "После *after* — Present Perfect (have finished): сначала я пройду игру, потом ты. Можно и Present Simple: after I finish.",
     "wrong": [
      {
       "a": [
        "will finish",
        "'ll finish"
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («после того как *закончу*»)."
      },
      {
       "a": [
        "finished"
       ],
       "why": "*finished* без have — прошедшее время. Нужно: after I *have* finished."
      }
     ],
     "other": "После after — have + V3: have finished.",
     "retry": {
      "q": "I won't go to bed until I ___ (do) my homework.",
      "answers": [
       "have done",
       "'ve done",
       "do"
      ],
      "why": "После *until* — Present Perfect (have done): пока не сделаю. Можно и Present Simple: until I do.",
      "wrong": [
       {
        "a": [
         "will do",
         "'ll do"
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («пока не *сделаю*»)."
       },
       {
        "a": [
         "did"
        ],
        "why": "*did* — прошедшее время. Нужно: until I *have done* my homework."
       },
       {
        "a": [
         "have did",
         "'ve did"
        ],
        "why": "После have — третья форма: do — did — *done*."
       }
      ],
      "other": "После until — have + V3: have done."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Посылка с приставкой",
   "hint": "После as soon as, when, before, until, by the time — без will. В главной части о будущем — will.",
   "items": [
    {
     "names": [
      "Lisa",
      "Max"
     ],
     "scene": "Макс ждёт посылку — новую игровую приставку. Лиза очень хочет поиграть.",
     "lines": [
      {
       "who": 0,
       "t": "Has your new games console arrived?"
      },
      {
       "who": 1,
       "t": "Not yet. I'll text you as soon as it ___.",
       "opts": [
        {
         "t": "arrives",
         "ok": true,
         "why": "После *as soon as* — Present Simple: as soon as it arrives."
        },
        {
         "t": "will arrive",
         "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («как только *придёт*»): as soon as it arrives."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Can I come round when it ___ here?",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "После *when* — Present Simple: when it is here."
        },
        {
         "t": "will be",
         "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: when it *is* here."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. But first ___ the instructions.",
       "opts": [
        {
         "t": "I'll read",
         "ok": true,
         "why": "Это главная часть о будущем — will: *I'll read*."
        },
        {
         "t": "I read",
         "why": "*I read* без will звучит как привычка («я (обычно) читаю»). О будущем — *I'll read*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, Max! By the time ___ them, I'll be asleep!",
       "opts": [
        {
         "t": "you've read",
         "ok": true,
         "why": "После *by the time* — Present Perfect: *you've read* — к тому времени, как ты их дочитаешь."
        },
        {
         "t": "you'll read",
         "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: by the time you've read them."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, OK. We'll play first and read later!"
      }
     ],
     "why": "После связок времени — Present Simple или Present Perfect, *will* — только в главной части.",
     "retry": {
      "names": [
       "Kate",
       "Dan"
      ],
      "scene": "Кейт зовёт Дэна в кино после уроков.",
      "lines": [
       {
        "who": 0,
        "t": "Shall we go to the cinema after school?"
       },
       {
        "who": 1,
        "t": "Yes! But I'm busy until my music lesson ___ at four.",
        "opts": [
         {
          "t": "finishes",
          "ok": true,
          "why": "После *until* — Present Simple: until my lesson finishes."
         },
         {
          "t": "will finish",
          "why": "После связки времени *will* не ставим, хотя по-русски тут будущее («пока не *закончится*»)."
         }
        ]
       },
       {
        "who": 0,
        "t": "No problem. Call me as soon as you ___ ready.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "После *as soon as* — Present Simple: as soon as you are ready."
         },
         {
          "t": "will be",
          "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: as soon as you *are* ready."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course. ___ you right after the lesson.",
        "opts": [
         {
          "t": "I'll call",
          "ok": true,
          "why": "Это главная часть о будущем — will: *I'll call*."
         },
         {
          "t": "I call",
          "why": "*I call* без will звучит как привычка. Обещание о будущем — *I'll call*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. I'll buy the tickets before you ___.",
        "opts": [
         {
          "t": "arrive",
          "ok": true,
          "why": "После *before* — Present Simple: before you arrive."
         },
         {
          "t": "will arrive",
          "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: before you arrive."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, Kate! See you later!"
       }
      ],
      "why": "После связок времени — Present Simple, *will* — только в главной части."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "hint": "Связка стоит перед тем действием, которое случится раньше или задаёт время. После неё — Present Simple или Present Perfect, *will* — в другой части.",
   "items": [
    {
     "src": "I'll finish my project. Then I'll go out.",
     "task": "Соедини с помощью *after*.",
     "answers": [
      "I'll go out after I finish my project.",
      "I'll go out after I've finished my project.",
      "After I finish my project, I'll go out.",
      "After I've finished my project, I'll go out.",
      "I will go out after I finish my project.",
      "I'll go out after I have finished my project.",
      "I will go out after I've finished my project.",
      "I will go out after I have finished my project.",
      "After I finish my project, I will go out.",
      "After I've finished my project, I will go out.",
      "After I have finished my project, I'll go out.",
      "After I have finished my project, I will go out."
     ],
     "why": "После *after* — Present Simple (after I finish) или Present Perfect (after I've finished). *will* — только в главной части: I'll go out.",
     "wrong": [
      {
       "a": [
        "I'll go out after I'll finish my project.",
        "After I'll finish my project, I'll go out.",
        "I'll go out after I will finish my project.",
        "I will go out after I'll finish my project.",
        "I will go out after I will finish my project.",
        "After I'll finish my project, I will go out.",
        "After I will finish my project, I'll go out.",
        "After I will finish my project, I will go out."
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: after I finish."
      },
      {
       "a": [
        "I go out after I finish my project.",
        "After I finish my project, I go out."
       ],
       "why": "Главная часть о будущем — с will: *I'll* go out."
      }
     ],
     "other": "Начни так: I'll go out after I … — и поставь finish в Present Simple или Present Perfect.",
     "retry": {
      "src": "The film will start. Then we'll stop talking.",
      "task": "Соедини с помощью *when*.",
      "answers": [
       "We'll stop talking when the film starts.",
       "When the film starts, we'll stop talking.",
       "We will stop talking when the film starts.",
       "When the film starts, we will stop talking."
      ],
      "why": "После *when* — Present Simple: the film start{o:s}. *will* — в главной части: we'll stop.",
      "wrong": [
       {
        "a": [
         "We'll stop talking when the film will start.",
         "When the film will start, we'll stop talking.",
         "We will stop talking when the film will start.",
         "When the film will start, we will stop talking."
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: when the film starts."
       },
       {
        "a": [
         "We'll stop talking when the film start.",
         "When the film start, we'll stop talking.",
         "We will stop talking when the film start.",
         "When the film start, we will stop talking."
        ],
        "why": "The film — оно (it), нужно -s: the film starts."
       }
      ],
      "other": "Начни так: We'll stop talking when the film … — и поставь start в Present Simple."
     }
    },
    {
     "src": "I'll get my exam results. Then I'll phone you.",
     "task": "Соедини с помощью *as soon as*.",
     "answers": [
      "I'll phone you as soon as I get my exam results.",
      "I'll phone you as soon as I've got my exam results.",
      "As soon as I get my exam results, I'll phone you.",
      "As soon as I've got my exam results, I'll phone you.",
      "I will phone you as soon as I get my exam results.",
      "I'll phone you as soon as I have got my exam results.",
      "I will phone you as soon as I've got my exam results.",
      "I will phone you as soon as I have got my exam results.",
      "As soon as I get my exam results, I will phone you.",
      "As soon as I've got my exam results, I will phone you.",
      "As soon as I have got my exam results, I'll phone you.",
      "As soon as I have got my exam results, I will phone you."
     ],
     "why": "После *as soon as* — Present Simple (I get) или Present Perfect (I've got). *will* — в главной части: I'll phone.",
     "wrong": [
      {
       "a": [
        "I'll phone you as soon as I'll get my exam results.",
        "As soon as I'll get my exam results, I'll phone you.",
        "I'll phone you as soon as I will get my exam results.",
        "I will phone you as soon as I'll get my exam results.",
        "I will phone you as soon as I will get my exam results.",
        "As soon as I'll get my exam results, I will phone you.",
        "As soon as I will get my exam results, I'll phone you.",
        "As soon as I will get my exam results, I will phone you."
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: as soon as I get."
      }
     ],
     "other": "Начни так: I'll phone you as soon as I … — и поставь get в Present Simple.",
     "retry": {
      "src": "Mum will come home. Then we'll have dinner.",
      "task": "Соедини с помощью *as soon as*.",
      "answers": [
       "We'll have dinner as soon as Mum comes home.",
       "We'll have dinner as soon as Mum has come home.",
       "As soon as Mum comes home, we'll have dinner.",
       "As soon as Mum has come home, we'll have dinner.",
       "We will have dinner as soon as Mum comes home.",
       "We will have dinner as soon as Mum has come home.",
       "As soon as Mum comes home, we will have dinner.",
       "As soon as Mum has come home, we will have dinner."
      ],
      "why": "После *as soon as* — Present Simple: Mum (she) come{o:s}. *will* — в главной части: we'll have dinner.",
      "wrong": [
       {
        "a": [
         "We'll have dinner as soon as Mum will come home.",
         "As soon as Mum will come home, we'll have dinner.",
         "We will have dinner as soon as Mum will come home.",
         "As soon as Mum will come home, we will have dinner."
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: as soon as Mum comes."
       },
       {
        "a": [
         "We'll have dinner as soon as Mum come home.",
         "As soon as Mum come home, we'll have dinner.",
         "We will have dinner as soon as Mum come home.",
         "As soon as Mum come home, we will have dinner."
        ],
        "why": "Mum — она (she), нужно -s: Mum comes."
       }
      ],
      "other": "Начни так: We'll have dinner as soon as Mum … — и поставь come в Present Simple."
     }
    },
    {
     "src": "You'll come back. I'll wait here till then.",
     "task": "Соедини с помощью *until*: «Я подожду здесь, пока ты не вернёшься».",
     "answers": [
      "I'll wait here until you come back.",
      "I'll wait here until you've come back.",
      "I will wait here until you come back.",
      "I'll wait here until you have come back.",
      "I will wait here until you've come back.",
      "I will wait here until you have come back."
     ],
     "why": "После *until* — Present Simple: until you come back. Отрицания нет, хотя по-русски «пока *не* вернёшься».",
     "wrong": [
      {
       "a": [
        "I'll wait here until you'll come back.",
        "I'll wait here until you will come back.",
        "I will wait here until you'll come back.",
        "I will wait here until you will come back."
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: until you come back."
      },
      {
       "a": [
        "I'll wait here until you don't come back.",
        "I'll wait here until you won't come back.",
        "I'll wait here until you do not come back.",
        "I will wait here until you don't come back.",
        "I will wait here until you do not come back.",
        "I'll wait here until you will not come back.",
        "I will wait here until you won't come back.",
        "I will wait here until you will not come back."
       ],
       "why": "*until* уже значит «пока не» — отрицание не нужно: until you come back."
      }
     ],
     "other": "Начни так: I'll wait here until you … — и поставь come back в Present Simple.",
     "retry": {
      "src": "I'll leave. Before that, I'll switch off the computer.",
      "task": "Соедини с помощью *before*: «Перед тем как уйти, я выключу компьютер».",
      "answers": [
       "I'll switch off the computer before I leave.",
       "I'll switch the computer off before I leave.",
       "Before I leave, I'll switch off the computer.",
       "Before I leave, I'll switch the computer off.",
       "I will switch off the computer before I leave.",
       "I will switch the computer off before I leave.",
       "Before I leave, I will switch off the computer.",
       "Before I leave, I will switch the computer off."
      ],
      "why": "После *before* — Present Simple: before I leave. *will* — в главной части: I'll switch off.",
      "wrong": [
       {
        "a": [
         "I'll switch off the computer before I'll leave.",
         "Before I'll leave, I'll switch off the computer.",
         "I'll switch off the computer before I will leave.",
         "I will switch off the computer before I'll leave.",
         "I will switch off the computer before I will leave.",
         "Before I'll leave, I will switch off the computer.",
         "Before I will leave, I'll switch off the computer.",
         "Before I will leave, I will switch off the computer."
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: before I leave."
       }
      ],
      "other": "Начни так: I'll switch off the computer before I … — и поставь leave в Present Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После связки времени — Present Simple или Present Perfect. Где после связки стоит will — там ошибка.",
   "items": [
    {
     "q": "Какое продолжение для «I'll text you…» неверное?",
     "cards": [
      {
       "t": "when I get home",
       "why": "Верно: после when — Present Simple."
      },
      {
       "t": "as soon as the film ends",
       "why": "Верно: после as soon as — Present Simple (the film ends)."
      },
      {
       "t": "before I go to bed",
       "why": "Верно: после before — Present Simple."
      },
      {
       "t": "after I've finished my homework",
       "why": "Верно: после after можно Present Perfect."
      },
      {
       "t": "once the bus will arrive",
       "ok": true,
       "why": "Лишнее: после *once* («как только») will не ставим — once the bus arrives."
      }
     ],
     "why": "После связок времени — Present Simple или Present Perfect, а не will.",
     "retry": {
      "q": "Какое продолжение для «We'll go to the park…» неверное?",
      "cards": [
       {
        "t": "after we have lunch",
        "why": "Верно: после after — Present Simple."
       },
       {
        "t": "when the rain stops",
        "why": "Верно: после when — Present Simple (the rain stops)."
       },
       {
        "t": "as soon as Dad comes home",
        "why": "Верно: после as soon as — Present Simple (Dad comes)."
       },
       {
        "t": "once I've done my homework",
        "why": "Верно: после once можно Present Perfect."
       },
       {
        "t": "before it will get dark",
        "ok": true,
        "why": "Лишнее: после *before* will не ставим — before it gets dark."
       }
      ],
      "why": "После связок времени — Present Simple или Present Perfect, а не will."
     }
    },
    {
     "q": "В каком предложении ошибка?",
     "cards": [
      {
       "t": "I'll tell you everything when I see you.",
       "why": "Верно: will в главной части, после when — Present Simple."
      },
      {
       "t": "Wait here until I come back.",
       "why": "Верно: после until — Present Simple."
      },
      {
       "t": "As soon as I'll get the money, I'll buy a new tablet.",
       "ok": true,
       "why": "Ошибка: после *As soon as* will не ставим — As soon as I get the money, I'll buy…"
      },
      {
       "t": "We'll go out after we've had lunch.",
       "why": "Верно: после after — Present Perfect, will в главной части."
      }
     ],
     "why": "Will бывает только в главной части; после связки времени его нет.",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "He'll phone you as soon as he arrives.",
        "why": "Верно: после as soon as — Present Simple (he arrives)."
       },
       {
        "t": "Don't leave before the lesson ends.",
        "why": "Верно: после before — Present Simple."
       },
       {
        "t": "By the time you get there, the shop will be closed.",
        "why": "Верно: после by the time — Present Simple, will в главной части."
       },
       {
        "t": "I'll wait until the film will finish.",
        "ok": true,
        "why": "Ошибка: после *until* will не ставим — until the film finishes."
       }
      ],
      "why": "Will бывает только в главной части; после связки времени его нет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После связки (when, until, as soon as, after…) — без will. В главной части о будущем — с will. После have — V3.",
   "items": [
    {
     "s": "I'll call you as soon as I'll get home.",
     "bad": 6,
     "fix": [
      "I"
     ],
     "why": "После *as soon as* will не ставим: as soon as *I* get home.",
     "wrong": [
      {
       "a": [
        "I will"
       ],
       "why": "I will — это то же самое, что I'll. После as soon as will не нужен: as soon as I get home."
      }
     ],
     "pick": {
      "0": "*I'll* в начале — это главная часть, там will нужен. Ошибка дальше, после as soon as."
     },
     "retry": {
      "s": "My friends will be really happy when they'll see my new robot.",
      "bad": 7,
      "fix": [
       "they"
      ],
      "why": "После *when* will не ставим: when *they* see my new robot.",
      "wrong": [
       {
        "a": [
         "they will"
        ],
        "why": "they will — то же, что they'll. После when will не нужен."
       }
      ],
      "pick": {
       "2": "*will* после My friends — главная часть, там он нужен. Ошибка после when."
      }
     }
    },
    {
     "s": "I tell you everything when I see you tomorrow.",
     "bad": 1,
     "fix": [
      "will tell",
      "'ll tell"
     ],
     "why": "Главная часть о будущем — с *will*: I will tell you. Present Simple — только после when (I see).",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "*told* — прошедшее время, а речь о будущем (tomorrow): I will tell."
      }
     ],
     "pick": {
      "6": "*see* после when — правильно: после связки will не ставим. Ошибка в главной части."
     },
     "retry": {
      "s": "I help you with your project after I finish my homework tonight.",
      "bad": 1,
      "fix": [
       "will help",
       "'ll help"
      ],
      "why": "Главная часть о будущем (tonight) — с *will*: I will help. Present Simple — только после after (I finish).",
      "wrong": [
       {
        "a": [
         "helped"
        ],
        "why": "*helped* — прошедшее время, а речь о будущем: I will help."
       }
      ],
      "pick": {
       "8": "*finish* после after — правильно: после связки will не ставим. Ошибка в главной части."
      }
     }
    },
    {
     "s": "As soon as I have finish my project, I'll send it to you.",
     "bad": 5,
     "fix": [
      "finished"
     ],
     "why": "Present Perfect — have + V3: have *finished*.",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После have — V3 (третья форма): finished."
      }
     ],
     "retry": {
      "s": "You can borrow my tablet after I've charge it.",
      "bad": 7,
      "fix": [
       "charged"
      ],
      "why": "Present Perfect — have + V3: I've *charged*.",
      "wrong": [
       {
        "a": [
         "charging"
        ],
        "why": "После have ('ve) — V3 (третья форма): charged."
       }
      ]
     }
    },
    {
     "s": "Wait for me here until I came back.",
     "bad": 6,
     "fix": [
      "come"
     ],
     "why": "После *until* о будущем — Present Simple: until I *come* back.",
     "wrong": [
      {
       "a": [
        "will come"
       ],
       "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: until I come back."
      }
     ],
     "retry": {
      "s": "I'll stay at home until my parents returned.",
      "bad": 7,
      "fix": [
       "return"
      ],
      "why": "После *until* о будущем — Present Simple: until my parents *return*.",
      "wrong": [
       {
        "a": [
         "will return"
        ],
        "why": "После связки времени *will* не ставим, хотя по-русски тут будущее: until my parents return."
       },
       {
        "a": [
         "returns"
        ],
        "why": "my parents — они (they), -s не нужно: they return."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Ищи will после when, until, as soon as, before, after, by the time — его там быть не должно. А в главной части о будущем will нужен.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I'll be ready by the time you arrive.",
       "ok": true,
       "why": "Всё верно: после *by the time* — Present Simple (you arrive), will — в главной части.",
       "brief": "После by the time — arrive."
      },
      {
       "s": "We'll have a party when the exams will finish.",
       "ok": false,
       "why": "После *when* will не ставим: when the exams *finish*.",
       "brief": "Нужно: when the exams finish."
      },
      {
       "s": "Mum will be angry when she sees this mess!",
       "ok": true,
       "why": "Всё верно: после *when* — Present Simple (she sees), will — в главной части.",
       "brief": "После when — sees."
      },
      {
       "s": "I'll lend you my headphones as soon as I've found them.",
       "ok": true,
       "why": "Всё верно: после *as soon as* — Present Perfect (I've found).",
       "brief": "После as soon as — I've found."
      },
      {
       "s": "Wait until the computer will restart.",
       "ok": false,
       "why": "После *until* will не ставим: until the computer *restarts*.",
       "brief": "Нужно: until the computer restarts."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "I'll phone you when the bus arrives.",
        "ok": true,
        "why": "Всё верно: после *when* — Present Simple (the bus arrives).",
        "brief": "После when — arrives."
       },
       {
        "s": "He will feel better after he will have a rest.",
        "ok": false,
        "why": "После *after* will не ставим: after he *has* a rest.",
        "brief": "Нужно: after he has a rest."
       },
       {
        "s": "Once you've downloaded the app, you'll love it.",
        "ok": true,
        "why": "Всё верно: после *Once* — Present Perfect (you've downloaded), will — в главной части.",
        "brief": "После once — you've downloaded."
       },
       {
        "s": "I'll remember this day as long as I live.",
        "ok": true,
        "why": "Всё верно: после *as long as* — Present Simple (I live).",
        "brief": "После as long as — live."
       },
       {
        "s": "We'll start the game as soon as everybody will be here.",
        "ok": false,
        "why": "После *as soon as* will не ставим: as soon as everybody *is* here.",
        "brief": "Нужно: as soon as everybody is here."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "В части со связкой — без will. Её можно поставить в начало (тогда после неё запятая) или в конец.",
   "items": [
    {
     "ru": "Я позвоню тебе, как только сделаю домашнее задание.",
     "words": [
      "I'll",
      "call",
      "you",
      "as",
      "soon",
      "as",
      "I",
      "finish",
      "my",
      "homework"
     ],
     "extra": [
      "will"
     ],
     "answer": "I'll call you as soon as I finish my homework.",
     "alt": [
      "As soon as I finish my homework, I'll call you."
     ],
     "why": "Главная часть — с will (I'll call you), после *as soon as* — Present Simple (I finish).",
     "extraWhy": {
      "will": "Лишнее слово *will*: после as soon as будущее не ставим — as soon as I finish."
     },
     "other": "Начни так: I'll call you … — и помни: после as soon as — без will.",
     "retry": {
      "ru": "Мы подождём здесь, пока не придёт автобус.",
      "words": [
       "we'll",
       "wait",
       "here",
       "until",
       "the",
       "bus",
       "comes"
      ],
      "extra": [
       "will"
      ],
      "answer": "We'll wait here until the bus comes.",
      "alt": [
       "Until the bus comes, we'll wait here."
      ],
      "why": "Главная часть — с will (we'll wait), после *until* — Present Simple (the bus comes).",
      "extraWhy": {
       "will": "Лишнее слово *will*: после until будущее не ставим — until the bus comes."
      },
      "other": "Начни так: We'll wait here … — и помни: после until — без will."
     }
    },
    {
     "ru": "Когда я вырасту, я буду программистом.",
     "words": [
      "when",
      "I",
      "grow",
      "up",
      "I'll",
      "be",
      "a",
      "programmer"
     ],
     "extra": [
      "will"
     ],
     "answer": "When I grow up, I'll be a programmer.",
     "alt": [
      "I'll be a programmer when I grow up."
     ],
     "why": "После *When* — Present Simple (I grow up), will — в главной части (I'll be).",
     "extraWhy": {
      "will": "Лишнее слово *will*: после when будущее не ставим — when I grow up."
     },
     "other": "Начни так: When I grow up, … — и помни: после when — без will.",
     "retry": {
      "ru": "Прежде чем уйти, я выключу компьютер.",
      "words": [
       "before",
       "I",
       "leave",
       "I'll",
       "switch",
       "off",
       "the",
       "computer"
      ],
      "extra": [
       "will"
      ],
      "answer": "Before I leave, I'll switch off the computer.",
      "alt": [
       "I'll switch off the computer before I leave.",
       "Before I leave, I'll switch the computer off.",
       "I'll switch the computer off before I leave."
      ],
      "why": "После *Before* — Present Simple (I leave), will — в главной части (I'll switch off).",
      "extraWhy": {
       "will": "Лишнее слово *will*: после before будущее не ставим — before I leave."
      },
      "other": "Начни так: Before I leave, … — и помни: после before — без will."
     }
    },
    {
     "ru": "Ты сможешь пойти погулять, когда сделаешь уроки.",
     "words": [
      "you",
      "can",
      "go",
      "out",
      "when",
      "you've",
      "done",
      "your",
      "homework"
     ],
     "extra": [
      "will"
     ],
     "answer": "You can go out when you've done your homework.",
     "alt": [
      "When you've done your homework, you can go out."
     ],
     "why": "После *when* — Present Perfect (you've done): сначала уроки, потом прогулка.",
     "extraWhy": {
      "will": "Лишнее слово *will*: после when будущее не ставим — when you've done."
     },
     "other": "Начни так: You can go out when … — после when поставь you've done.",
     "retry": {
      "ru": "Я верну тебе книгу, как только дочитаю её.",
      "words": [
       "I'll",
       "give",
       "you",
       "the",
       "book",
       "back",
       "as",
       "soon",
       "as",
       "I've",
       "read",
       "it"
      ],
      "extra": [
       "will"
      ],
      "answer": "I'll give you the book back as soon as I've read it.",
      "alt": [
       "As soon as I've read it, I'll give you the book back."
      ],
      "why": "После *as soon as* — Present Perfect (I've read it): сначала дочитаю, потом верну. Will — в главной части.",
      "extraWhy": {
       "will": "Лишнее слово *will*: после as soon as будущее не ставим — as soon as I've read it."
      },
      "other": "Начни так: I'll give you the book back … — после as soon as поставь I've read it."
     }
    }
   ]
  }
 ]
};
