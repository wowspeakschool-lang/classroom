/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-stative-verbs",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Stative verbs",
 "title": "Глаголы состояния: I know, а не I'm knowing",
 "video": "10+/Stative verbs+perception and feelings 2.mp4",
 "memo": {
  "rule": "Некоторые глаголы называют не действие, а *состояние*: знать, любить, хотеть, принадлежать. Такие глаголы {r:не ставят в Continuous} — даже если речь идёт о «сейчас».",
  "table": {
   "head": [
    "Группа",
    "Глаголы",
    "Пример"
   ],
   "rows": [
    [
     "{p:Восприятие}",
     "{b:hear, see, seem, sound, smell, taste, appear}",
     "I {b:hear} music.\nЯ слышу музыку."
    ],
    [
     "{p:Мысли}",
     "{b:know, understand, remember, forget, believe, realise}",
     "Now I {b:understand}!\nТеперь я понимаю!"
    ],
    [
     "{p:Чувства}",
     "{b:like, love, hate, prefer, want}",
     "She {b:wants} a new phone.\nОна хочет новый телефон."
    ],
    [
     "{p:Другие}",
     "{b:be, belong, cost, own, need, contain, matter}, have (= иметь)",
     "This bike {b:belongs} to me.\nЭтот велосипед — мой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Действие или состояние?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Действие\n{g:можно -ing}",
      "Look! Tom {o:is eating} an ice cream.\nСмотри! Том ест мороженое."
     ],
     [
      "Состояние\n{r:без -ing}",
      "He {b:loves} ice cream.\nОн обожает мороженое."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm knowing the answer!",
    "good": "I know the answer!",
    "why": "*know* — состояние, с -ing не бывает."
   },
   {
    "bad": "Are you understanding me?",
    "good": "Do you understand me?",
    "why": "*understand* — состояние: вопрос с *do*, как в Present Simple."
   },
   {
    "bad": "This bag is belonging to Kate.",
    "good": "This bag belongs to Kate.",
    "why": "*belong* — состояние: *belongs*."
   }
  ],
  "remember": "Даже со словами *now* и *at the moment* глагол состояния остаётся в Present Simple: I {b:need} your help *now*.",
  "note": "Некоторые из этих глаголов (see, have, taste, smell) в другом значении бывают и в Continuous — об этом отдельный урок.",
  "examples": [
   {
    "en": "I know the way to the station.",
    "ru": "Я знаю дорогу до вокзала."
   },
   {
    "en": "Max prefers the countryside to the city.",
    "ru": "Макс больше любит деревню, чем город."
   },
   {
    "en": "Do you remember her phone number?",
    "ru": "Ты помнишь её номер телефона?"
   },
   {
    "en": "These trainers cost £50.",
    "ru": "Эти кроссовки стоят 50 фунтов."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Действие или состояние?",
   "say": "Разложи глаголы: какие бывают с -ing, а какие — нет.",
   "hint": "Можно ли «делать» это прямо сейчас, как процесс? Бежать — да. Знать, хотеть, принадлежать — это состояние.",
   "items": [
    {
     "cols": [
      "Действие (можно -ing)",
      "Состояние (без -ing)"
     ],
     "why": "Действия (run, cook, swim, write) бывают в Continuous. Состояния (know, want, believe, belong) — нет.",
     "cards": [
      {
       "t": "run",
       "c": 0,
       "why": "*run* — бежать: это действие, его можно делать прямо сейчас (I'm …ing)."
      },
      {
       "t": "know",
       "c": 1,
       "why": "*know* — знать: это состояние, в Continuous не ставят."
      },
      {
       "t": "cook",
       "c": 0,
       "why": "*cook* — готовить: это действие, его можно делать прямо сейчас (I'm …ing)."
      },
      {
       "t": "want",
       "c": 1,
       "why": "*want* — хотеть: это состояние, в Continuous не ставят."
      },
      {
       "t": "swim",
       "c": 0,
       "why": "*swim* — плавать: это действие, его можно делать прямо сейчас (I'm …ing)."
      },
      {
       "t": "believe",
       "c": 1,
       "why": "*believe* — верить: это состояние, в Continuous не ставят."
      },
      {
       "t": "write",
       "c": 0,
       "why": "*write* — писать: это действие, его можно делать прямо сейчас (I'm …ing)."
      },
      {
       "t": "belong",
       "c": 1,
       "why": "*belong* — принадлежать: это состояние, в Continuous не ставят."
      }
     ],
     "retry": {
      "cols": [
       "Действие (можно -ing)",
       "Состояние (без -ing)"
      ],
      "why": "Действия (dance, read, play, build) бывают в Continuous. Состояния (prefer, own, hate, remember) — нет.",
      "cards": [
       {
        "t": "dance",
        "c": 0,
        "why": "*dance* — танцевать: это действие, его можно делать прямо сейчас (I'm …ing)."
       },
       {
        "t": "prefer",
        "c": 1,
        "why": "*prefer* — предпочитать: это состояние, в Continuous не ставят."
       },
       {
        "t": "read",
        "c": 0,
        "why": "*read* — читать: это действие, его можно делать прямо сейчас (I'm …ing)."
       },
       {
        "t": "own",
        "c": 1,
        "why": "*own* — владеть: это состояние, в Continuous не ставят."
       },
       {
        "t": "play",
        "c": 0,
        "why": "*play* — играть: это действие, его можно делать прямо сейчас (I'm …ing)."
       },
       {
        "t": "hate",
        "c": 1,
        "why": "*hate* — ненавидеть: это состояние, в Continuous не ставят."
       },
       {
        "t": "build",
        "c": 0,
        "why": "*build* — строить: это действие, его можно делать прямо сейчас (I'm …ing)."
       },
       {
        "t": "remember",
        "c": 1,
        "why": "*remember* — помнить: это состояние, в Continuous не ставят."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Глагол действия + сейчас — am / is / are + -ing. Глагол состояния — всегда Present Simple.",
   "items": [
    {
     "q": "I ___ the answer to question 5!",
     "opts": [
      {
       "t": "know",
       "ok": true,
       "why": "*know* — глагол состояния (мысли): только Present Simple — *I know*."
      },
      {
       "t": "am knowing",
       "why": "*know* — это состояние, а не действие. С -ing его не употребляют: *I know*."
      },
      {
       "t": "knows",
       "why": "С *I* окончание -s не нужно: *I know*."
      }
     ],
     "retry": {
      "q": "Sorry, I ___ what you mean.",
      "opts": [
       {
        "t": "don't understand",
        "ok": true,
        "why": "*understand* — глагол состояния (мысли): отрицание как в Present Simple — *don't understand*."
       },
       {
        "t": "am not understanding",
        "why": "*understand* — это состояние, с -ing его не употребляют: *I don't understand*."
       },
       {
        "t": "doesn't understand",
        "why": "*doesn't* — для he, she, it. С *I* — *don't*."
       }
      ]
     }
    },
    {
     "q": "Look! Sam ___ a cake for Mum's birthday.",
     "opts": [
      {
       "t": "is making",
       "ok": true,
       "why": "*make* — действие, и оно идёт прямо сейчас (*Look!*): *is making*."
      },
      {
       "t": "makes",
       "why": "*make* — глагол действия, его можно ставить в Continuous. *Look!* — это происходит сейчас: *is making*."
      },
      {
       "t": "is make",
       "why": "В Continuous нужен глагол с -ing: *is making*."
      }
     ],
     "retry": {
      "q": "Listen! Somebody ___ at the door.",
      "opts": [
       {
        "t": "is knocking",
        "ok": true,
        "why": "*knock* — действие, и оно идёт прямо сейчас (*Listen!*): *is knocking*."
       },
       {
        "t": "knocks",
        "why": "*knock* — глагол действия, его можно ставить в Continuous. *Listen!* — это происходит сейчас: *is knocking*."
       },
       {
        "t": "is knock",
        "why": "В Continuous нужен глагол с -ing: *is knocking*."
       }
      ]
     }
    },
    {
     "q": "This old castle ___ to a rich family.",
     "opts": [
      {
       "t": "belongs",
       "ok": true,
       "why": "*belong* — глагол состояния: только Present Simple — *belongs*."
      },
      {
       "t": "is belonging",
       "why": "*belong* — «принадлежать», это состояние. С -ing не бывает: *belongs*."
      },
      {
       "t": "belong",
       "why": "Замок — оно (it), нужно окончание -s: *belongs*."
      }
     ],
     "retry": {
      "q": "These trainers ___ £80.",
      "opts": [
       {
        "t": "cost",
        "ok": true,
        "why": "*cost* — глагол состояния: только Present Simple. Кроссовки — они, поэтому без -s: *cost*."
       },
       {
        "t": "are costing",
        "why": "*cost* — «стоить», это состояние. С -ing не бывает: *cost*."
       },
       {
        "t": "costs",
        "why": "*trainers* — их много (они), поэтому без -s: *cost*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Из какой группы глагол?",
   "hint": "Восприятие — что слышим, видим, чувствуем на вкус. Мысли — что знаем и помним. Чувства — что любим и хотим.",
   "items": [
    {
     "pairs": [
      {
       "l": "hear — слышать",
       "r": "восприятие",
       "why": "*hear* — то, что воспринимаем ушами: восприятие."
      },
      {
       "l": "remember — помнить",
       "r": "мысли",
       "why": "*remember* — работа мысли: мысли."
      },
      {
       "l": "prefer — предпочитать",
       "r": "чувства",
       "why": "*prefer* — что нам больше нравится: чувства."
      },
      {
       "l": "belong — принадлежать",
       "r": "другие: принадлежать, стоить, нуждаться",
       "why": "*belong* — кому что принадлежит: другие."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "sound — звучать",
        "r": "восприятие",
        "why": "*sound* — как что-то звучит для нас: восприятие."
       },
       {
        "l": "forget — забывать",
        "r": "мысли",
        "why": "*forget* — работа памяти, мысли: мысли."
       },
       {
        "l": "hate — ненавидеть",
        "r": "чувства",
        "why": "*hate* — сильное чувство: чувства."
       },
       {
        "l": "cost — стоить",
        "r": "другие: принадлежать, стоить, нуждаться",
        "why": "*cost* — сколько что-то стоит: другие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Present Simple или Present Continuous? Сокращения (don't, isn't) тоже засчитаем.",
   "hint": "Сначала реши: это действие или состояние? Состояние — всегда Present Simple, даже со словом now.",
   "items": [
    {
     "q": "I ___ (need) your help right now!",
     "answers": [
      "need"
     ],
     "why": "*need* — глагол состояния: даже с *right now* — Present Simple *need*.",
     "wrong": [
      {
       "a": [
        "am needing",
        "'m needing"
       ],
       "why": "*need* — состояние, с -ing не бывает, даже с right now: *I need*."
      },
      {
       "a": [
        "needs"
       ],
       "why": "С *I* окончание -s не нужно: *need*."
      }
     ],
     "other": "Глагол состояния — Present Simple.",
     "retry": {
      "q": "Grandma ___ (want) a cup of tea at the moment.",
      "answers": [
       "wants"
      ],
      "why": "*want* — глагол состояния: даже с *at the moment* — Present Simple *wants*.",
      "wrong": [
       {
        "a": [
         "is wanting"
        ],
        "why": "*want* — состояние, с -ing не бывает, даже с at the moment: *wants*."
       },
       {
        "a": [
         "want"
        ],
        "why": "Бабушка — она, нужно окончание -s: *wants*."
       }
      ],
      "other": "Глагол состояния — Present Simple."
     }
    },
    {
     "q": "Look! The farmer ___ (feed) the cows.",
     "answers": [
      "is feeding"
     ],
     "why": "*feed* — действие, и оно идёт сейчас (*Look!*): *is feeding*.",
     "wrong": [
      {
       "a": [
        "feeds"
       ],
       "why": "*feed* — глагол действия, а *Look!* показывает, что это происходит сейчас: *is feeding*."
      },
      {
       "a": [
        "feeding"
       ],
       "why": "Без *is* не обойтись: *is feeding*."
      }
     ],
     "other": "Глагол действия + сейчас — Present Continuous.",
     "retry": {
      "q": "Listen! Dad ___ (sing) in the shower.",
      "answers": [
       "is singing"
      ],
      "why": "*sing* — действие, и оно идёт сейчас (*Listen!*): *is singing*.",
      "wrong": [
       {
        "a": [
         "sings"
        ],
        "why": "*sing* — глагол действия, а *Listen!* показывает, что это происходит сейчас: *is singing*."
       },
       {
        "a": [
         "singing"
        ],
        "why": "Без *is* не обойтись: *is singing*."
       }
      ],
      "other": "Глагол действия + сейчас — Present Continuous."
     }
    },
    {
     "q": "This old house ___ (belong) to my uncle.",
     "answers": [
      "belongs"
     ],
     "why": "*belong* — глагол состояния: *belongs*.",
     "wrong": [
      {
       "a": [
        "is belonging"
       ],
       "why": "*belong* — состояние, с -ing не бывает: *belongs*."
      },
      {
       "a": [
        "belong"
       ],
       "why": "Дом — оно (it), нужно окончание -s: *belongs*."
      }
     ],
     "other": "Глагол состояния — Present Simple.",
     "retry": {
      "q": "This box ___ (contain) old family photos.",
      "answers": [
       "contains"
      ],
      "why": "*contain* — «содержать», глагол состояния: *contains*.",
      "wrong": [
       {
        "a": [
         "is containing"
        ],
        "why": "*contain* — состояние, с -ing не бывает: *contains*."
       },
       {
        "a": [
         "contain"
        ],
        "why": "Коробка — оно (it), нужно окончание -s: *contains*."
       }
      ],
      "other": "Глагол состояния — Present Simple."
     }
    },
    {
     "q": "I ___ (not / understand) this exercise. Can you help me?",
     "answers": [
      "don't understand",
      "do not understand"
     ],
     "why": "*understand* — глагол состояния: отрицание как в Present Simple — *don't understand*.",
     "wrong": [
      {
       "a": [
        "am not understanding",
        "'m not understanding"
       ],
       "why": "*understand* — состояние, с -ing не бывает: *I don't understand*."
      },
      {
       "a": [
        "doesn't understand",
        "does not understand"
       ],
       "why": "*doesn't* — для he, she, it. С *I* — *don't*."
      }
     ],
     "other": "Отрицание Present Simple: don't + глагол.",
     "retry": {
      "q": "Tom ___ (not / remember) my address.",
      "answers": [
       "doesn't remember",
       "does not remember"
      ],
      "why": "*remember* — глагол состояния: отрицание как в Present Simple — *doesn't remember*.",
      "wrong": [
       {
        "a": [
         "isn't remembering",
         "is not remembering"
        ],
        "why": "*remember* — состояние, с -ing не бывает: *doesn't remember*."
       },
       {
        "a": [
         "don't remember",
         "do not remember"
        ],
        "why": "Том — он, поэтому *doesn't*."
       }
      ],
      "other": "Отрицание Present Simple: doesn't + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В городском кафе",
   "hint": "Действие, которое идёт сейчас, — -ing. Знать, хотеть, любить, стоить — без -ing.",
   "items": [
    {
     "names": [
      "Anna",
      "Max"
     ],
     "scene": "Анна и Макс зашли в кафе в центре города и выбирают еду.",
     "lines": [
      {
       "who": 1,
       "t": "What are you looking at, Anna?"
      },
      {
       "who": 0,
       "t": "The menu. I ___ the pizza here, but today I want a salad.",
       "opts": [
        {
         "t": "love",
         "ok": true,
         "why": "*love* — чувство, глагол состояния: *I love*."
        },
        {
         "t": "am loving",
         "why": "*love* — состояние, в Continuous его не ставят: *I love*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ a big burger! I'm so hungry.",
       "opts": [
        {
         "t": "want",
         "ok": true,
         "why": "*want* — глагол состояния: *I want*."
        },
        {
         "t": "am wanting",
         "why": "*want* — состояние, с -ing не бывает, даже если хочется прямо сейчас: *I want*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look, the waiter ___ to our table.",
       "opts": [
        {
         "t": "is coming",
         "ok": true,
         "why": "*come* — действие, и оно идёт сейчас (*Look*): *is coming*."
        },
        {
         "t": "comes",
         "why": "*come* — глагол действия, а официант идёт *прямо сейчас*: *is coming*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wait… This burger ___ nine pounds!",
       "opts": [
        {
         "t": "costs",
         "ok": true,
         "why": "*cost* — глагол состояния: *costs*."
        },
        {
         "t": "is costing",
         "why": "*cost* — «стоить», это состояние. С -ing не бывает: *costs*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, it's my treat!"
      }
     ],
     "why": "love, want, cost — глаголы состояния, они всегда в Present Simple. come — действие, а официант идёт сейчас: is coming.",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен и Люси ждут автобус на остановке в городе.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, ___ which bus goes to the stadium?",
        "opts": [
         {
          "t": "do you know",
          "ok": true,
          "why": "*know* — глагол состояния: вопрос как в Present Simple — *do you know*."
         },
         {
          "t": "are you knowing",
          "why": "*know* — состояние, с -ing не бывает: *do you know*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Number 12. Look, it ___ now!",
        "opts": [
         {
          "t": "is coming",
          "ok": true,
          "why": "*come* — действие, и оно идёт сейчас (*Look*): *is coming*."
         },
         {
          "t": "comes",
          "why": "*come* — глагол действия, а автобус подъезжает *прямо сейчас*: *is coming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! How much is a ticket?"
       },
       {
        "who": 1,
        "t": "It ___ two pounds.",
        "opts": [
         {
          "t": "costs",
          "ok": true,
          "why": "*cost* — глагол состояния: *costs*."
         },
         {
          "t": "is costing",
          "why": "*cost* — «стоить», это состояние. С -ing не бывает: *costs*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! I ___ some money. Can you help me?",
        "opts": [
         {
          "t": "need",
          "ok": true,
          "why": "*need* — глагол состояния: *I need*."
         },
         {
          "t": "am needing",
          "why": "*need* — состояние, с -ing не бывает: *I need*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure, here you are!"
       }
      ],
      "why": "know, cost, need — глаголы состояния, они всегда в Present Simple. come — действие, а автобус подъезжает сейчас: is coming."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Каникулы на ферме",
   "hint": "Глаголы состояния — про чувства, мысли, восприятие, обладание. Они стоят без -ing.",
   "items": [
    {
     "task": "Нажми на все глаголы состояния.",
     "text": "Max loves the countryside. Today he's helping his uncle on the farm. He knows the names of all the cows and prefers fresh milk to cola. Right now they're milking the cows. Max wants a farm of his own one day.",
     "ok": [
      1,
      13,
      21,
      33
     ],
     "notes": {
      "1": "loves — чувство: глагол состояния.",
      "13": "knows — мысли, знание: глагол состояния.",
      "21": "prefers — чувство, «больше нравится»: глагол состояния.",
      "33": "wants — желание: глагол состояния.",
      "6": "helping — действие, оно идёт сегодня: he's helping.",
      "29": "milking — действие, оно идёт прямо сейчас.",
      "38": "Здесь own — не глагол, а «собственный»: a farm of his own — своя ферма.",
      "5": "he's — часть Continuous (am / is / are + -ing), а не глагол состояния.",
      "28": "they're — часть Continuous (am / is / are + -ing), а не глагол состояния."
     },
     "why": "Глаголы состояния: loves, knows, prefers, wants. Действия (helping, milking) можно ставить в Continuous.",
     "retry": {
      "task": "Нажми на все глаголы состояния.",
      "text": "Lucy hates noisy streets. This month she's staying with her aunt in a quiet village. Now she understands why her aunt never goes to the city. At the moment Lucy is picking apples because her aunt needs them for a pie. They smell wonderful!",
      "ok": [
       1,
       17,
       36,
       42
      ],
      "notes": {
       "1": "hates — чувство: глагол состояния.",
       "17": "understands — мысли: глагол состояния.",
       "36": "needs — «нуждается»: глагол состояния.",
       "42": "smell — «пахнут», восприятие: глагол состояния.",
       "7": "staying — действие, временно (this month).",
       "22": "goes — действие (ездить). Здесь оно в Present Simple, потому что never — никогда.",
       "31": "picking — действие, оно идёт прямо сейчас.",
       "6": "she's — часть Continuous (am / is / are + -ing), а не глагол состояния.",
       "30": "is — часть Continuous (am / is / are + -ing), а не глагол состояния."
      },
      "why": "Глаголы состояния: hates, understands, needs, smell. Действия (staying, goes, picking) бывают и в Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Глагол состояния стоит в Present Simple: I need, do you remember, I don't like.",
   "items": [
    {
     "ru": "Мне сейчас очень нужна твоя помощь.",
     "words": [
      "I",
      "really",
      "need",
      "your",
      "help",
      "now"
     ],
     "extra": [
      "am"
     ],
     "answer": "I really need your help now.",
     "why": "*need* — глагол состояния: *I need*, без am.",
     "extraWhy": {
      "am": "*need* — состояние, в Continuous не ставят: I need, без *am*."
     },
     "other": "Глагол состояния — без am / is / are и без -ing.",
     "alt": [
      "Now I really need your help."
     ],
     "retry": {
      "ru": "Мне не нравится эта песня.",
      "words": [
       "I",
       "don't",
       "like",
       "this",
       "song"
      ],
      "extra": [
       "liking"
      ],
      "answer": "I don't like this song.",
      "why": "*like* — глагол состояния: *I don't like*.",
      "extraWhy": {
       "liking": "*like* — состояние, с -ing не бывает: I don't *like*."
      },
      "other": "Глагол состояния — без am / is / are и без -ing."
     }
    },
    {
     "ru": "Ты помнишь его имя?",
     "words": [
      "do",
      "you",
      "remember",
      "his",
      "name"
     ],
     "extra": [
      "are"
     ],
     "answer": "Do you remember his name?",
     "why": "*remember* — глагол состояния: вопрос с *do* — Do you remember…?",
     "extraWhy": {
      "are": "*remember* — состояние, вопрос строится с *do*, а не с are."
     },
     "other": "Глагол состояния — без am / is / are и без -ing.",
     "retry": {
      "ru": "Этот рюкзак принадлежит моему брату.",
      "words": [
       "this",
       "rucksack",
       "belongs",
       "to",
       "my",
       "brother"
      ],
      "extra": [
       "belonging"
      ],
      "answer": "This rucksack belongs to my brother.",
      "why": "*belong* — глагол состояния: *belongs*.",
      "extraWhy": {
       "belonging": "*belong* — состояние, с -ing не бывает: *belongs*."
      },
      "other": "Глагол состояния — без am / is / are и без -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Найди глагол. Если это состояние (know, want, belong…), -ing быть не должно.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm knowing all the answers.",
       "ok": false,
       "why": "*know* — глагол состояния. Правильно: I *know* all the answers.",
       "brief": "know — без -ing."
      },
      {
       "s": "Look! The boys are playing football in the street.",
       "ok": true,
       "why": "*play* — действие, и оно идёт сейчас (*Look!*). Всё верно.",
       "brief": "Действие сейчас — -ing можно."
      },
      {
       "s": "Do you understand the rule now?",
       "ok": true,
       "why": "*understand* — глагол состояния, вопрос с *do*. Всё верно.",
       "brief": "Состояние — Present Simple."
      },
      {
       "s": "This phone is belonging to my sister.",
       "ok": false,
       "why": "*belong* — глагол состояния. Правильно: This phone *belongs* to my sister.",
       "brief": "belong — без -ing."
      },
      {
       "s": "We are needing a new car.",
       "ok": false,
       "why": "*need* — глагол состояния. Правильно: We *need* a new car.",
       "brief": "need — без -ing."
      }
     ],
     "why": "Глаголы состояния (know, understand, belong, need) — только в Present Simple. Глаголы действия (play) бывают в Continuous.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She is wanting a new phone.",
        "ok": false,
        "why": "*want* — глагол состояния. Правильно: She *wants* a new phone.",
        "brief": "want — без -ing."
       },
       {
        "s": "Listen! Somebody is shouting outside.",
        "ok": true,
        "why": "*shout* — действие, и оно идёт сейчас (*Listen!*). Всё верно.",
        "brief": "Действие сейчас — -ing можно."
       },
       {
        "s": "I remember your name now.",
        "ok": true,
        "why": "*remember* — глагол состояния в Present Simple. Всё верно.",
        "brief": "Состояние — Present Simple."
       },
       {
        "s": "The tickets are costing ten pounds.",
        "ok": false,
        "why": "*cost* — глагол состояния. Правильно: The tickets *cost* ten pounds.",
        "brief": "cost — без -ing."
       },
       {
        "s": "My little brother hates cabbage.",
        "ok": true,
        "why": "*hate* — глагол состояния в Present Simple. Всё верно.",
        "brief": "Состояние — Present Simple."
       }
      ],
      "why": "Глаголы состояния (want, remember, cost, hate) — только в Present Simple. Глаголы действия (shout) бывают в Continuous."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши правильно",
   "say": "В каждом предложении глагол состояния стоит в Continuous. Перепиши в Present Simple. Сокращения тоже засчитаем.",
   "hint": "Убери am / is / are и -ing. В вопросе — do / does, в отрицании — don't / doesn't.",
   "items": [
    {
     "src": "My brother is wanting a new bike.",
     "task": "Перепиши правильно.",
     "answers": [
      "My brother wants a new bike."
     ],
     "why": "*want* — глагол состояния: *wants*.",
     "wrong": [
      {
       "a": [
        "My brother want a new bike."
       ],
       "why": "Брат — он, нужно окончание -s: *wants*."
      },
      {
       "a": [
        "My brother is want a new bike."
       ],
       "why": "*is* тоже надо убрать: My brother *wants*…"
      }
     ],
     "other": "Начни так: My brother wants …",
     "retry": {
      "src": "We are needing some help.",
      "task": "Перепиши правильно.",
      "answers": [
       "We need some help."
      ],
      "why": "*need* — глагол состояния: *need*.",
      "wrong": [
       {
        "a": [
         "We needs some help."
        ],
        "why": "С *we* окончание -s не нужно: *need*."
       },
       {
        "a": [
         "We are need some help."
        ],
        "why": "*are* тоже надо убрать: We *need*…"
       }
      ],
      "other": "Начни так: We need …"
     }
    },
    {
     "src": "Are you remembering my phone number?",
     "task": "Перепиши правильно.",
     "answers": [
      "Do you remember my phone number?"
     ],
     "why": "*remember* — глагол состояния: вопрос как в Present Simple — *Do you remember…?*",
     "wrong": [
      {
       "a": [
        "Are you remember my phone number?"
       ],
       "why": "С глаголом *remember* вопрос строится с *do*: Do you remember…?"
      },
      {
       "a": [
        "Does you remember my phone number?"
       ],
       "why": "*does* — для he, she, it. С *you* — *do*."
      }
     ],
     "other": "Начни так: Do you …",
     "retry": {
      "src": "Is she knowing the answer?",
      "task": "Перепиши правильно.",
      "answers": [
       "Does she know the answer?"
      ],
      "why": "*know* — глагол состояния: вопрос как в Present Simple — *Does she know…?*",
      "wrong": [
       {
        "a": [
         "Does she knows the answer?"
        ],
        "why": "После *does* окончание -s у глагола не нужно: Does she *know*…?"
       },
       {
        "a": [
         "Do she know the answer?"
        ],
        "why": "С *she* — *does*: Does she know…?"
       }
      ],
      "other": "Начни так: Does she …"
     }
    },
    {
     "src": "I'm not believing this story!",
     "task": "Перепиши правильно.",
     "answers": [
      "I don't believe this story!",
      "I do not believe this story!"
     ],
     "why": "*believe* — глагол состояния: отрицание *don't believe*.",
     "wrong": [
      {
       "a": [
        "I doesn't believe this story!",
        "I does not believe this story!"
       ],
       "why": "*doesn't* — для he, she, it. С *I* — *don't*."
      },
      {
       "a": [
        "I'm not believe this story!",
        "I am not believe this story!"
       ],
       "why": "С глаголом *believe* отрицание строится с *don't*: I don't believe…"
      }
     ],
     "other": "Начни так: I don't …",
     "retry": {
      "src": "I'm not liking this film.",
      "task": "Перепиши правильно.",
      "answers": [
       "I don't like this film.",
       "I do not like this film."
      ],
      "why": "*like* — глагол состояния: отрицание *don't like*.",
      "wrong": [
       {
        "a": [
         "I doesn't like this film.",
         "I does not like this film."
        ],
        "why": "*doesn't* — для he, she, it. С *I* — *don't*."
       },
       {
        "a": [
         "I'm not like this film.",
         "I am not like this film."
        ],
        "why": "С глаголом *like* отрицание строится с *don't*: I don't like…"
       }
      ],
      "other": "Начни так: I don't …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какой из глаголов можно «делать» прямо сейчас — с -ing?",
   "items": [
    {
     "q": "Четыре глагола — глаголы состояния, один — глагол действия. Найди его.",
     "cards": [
      {
       "t": "know",
       "why": "*know* — мысли: глагол состояния."
      },
      {
       "t": "love",
       "why": "*love* — чувство: глагол состояния."
      },
      {
       "t": "belong",
       "why": "*belong* — «принадлежать»: глагол состояния."
      },
      {
       "t": "cook",
       "ok": true,
       "why": "*cook* — «готовить», это действие: I'm cooking dinner. Остальные — состояния."
      },
      {
       "t": "prefer",
       "why": "*prefer* — чувство: глагол состояния."
      }
     ],
     "why": "know, love, belong, prefer — глаголы состояния, без -ing. cook — действие: I'm cooking.",
     "retry": {
      "q": "Четыре глагола — глаголы состояния, один — глагол действия. Найди его.",
      "cards": [
       {
        "t": "understand",
        "why": "*understand* — мысли: глагол состояния."
       },
       {
        "t": "own",
        "why": "*own* — «владеть»: глагол состояния."
       },
       {
        "t": "jump",
        "ok": true,
        "why": "*jump* — «прыгать», это действие: The kids are jumping. Остальные — состояния."
       },
       {
        "t": "hate",
        "why": "*hate* — чувство: глагол состояния."
       },
       {
        "t": "need",
        "why": "*need* — «нуждаться»: глагол состояния."
       }
      ],
      "why": "understand, own, hate, need — глаголы состояния, без -ing. jump — действие: they're jumping."
     }
    }
   ]
  }
 ]
};
