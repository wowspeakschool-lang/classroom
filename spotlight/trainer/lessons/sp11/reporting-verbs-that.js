/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reporting-verbs-that",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech (introductory verbs)",
 "title": "Reporting verbs: explained that…, wondered what to do",
 "memo": {
  "rule": "После многих глаголов пересказа идёт целое предложение со связкой {g:that} («что»). А после explain и wonder — вопросительное слово: {p:how, what, where, why, whether}.",
  "tables": [
   {
    "title": "Глагол + that + кто + глагол",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:promised} — пообещал\n{b:agreed} — согласился",
      "'I'll call you.' → He {b:promised} {g:that} he {o:would} call me.\nОн пообещал, что позвонит мне."
     ],
     [
      "{b:claimed} — утверждал\n{b:boasted} — хвастался",
      "'I can speak five languages!' → She {b:claimed} {g:that} she {o:could} speak five languages.\nОна утверждала, что говорит на пяти языках."
     ],
     [
      "{b:complained} — пожаловался\n{b:denied} — отрицал",
      "'The Wi-Fi is too slow!' → He {b:complained} {g:that} the Wi-Fi {o:was} too slow.\nОн пожаловался, что вай-фай слишком медленный."
     ],
     [
      "{b:explained} — объяснил\n{b:exclaimed} — воскликнул",
      "'The museum is closed on Mondays.' → He {b:explained} {g:that} the museum {o:was} closed on Mondays.\nОн объяснил, что по понедельникам музей закрыт."
     ],
     [
      "{b:informed} *кого* — сообщил",
      "'Your flight is delayed.' → They {b:informed} *us* {g:that} our flight {o:was} delayed.\nНам сообщили, что наш рейс задерживается."
     ]
    ]
   },
   {
    "title": "explain и wonder + вопросительное слово",
    "head": [
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "explained {b:to} *кому*\n{p:how} + {g:to} + глагол",
      "He explained {b:to} us {p:how} {g:to use} the telescope.\nОн объяснил нам, как пользоваться телескопом."
     ],
     [
      "explained {b:to} *кому*\n{p:why, what…} + кто + глагол",
      "She explained {b:to} me {p:why} *she was* late.\nОна объяснила мне, почему опоздала."
     ],
     [
      "wondered\n{p:how, what…} + {g:to} + глагол",
      "I wondered {p:how} {g:to answer}.\nЯ думал, как же ответить."
     ],
     [
      "wondered\n{p:where, why, whether} + кто + глагол",
      "She wondered {p:whether} *the message was* real.\nОна гадала, настоящее ли это послание."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He explained me how to do it.",
    "good": "He explained to me how to do it.",
    "why": "explain — всегда *to* кому."
   },
   {
    "bad": "I wondered where was the station.",
    "good": "I wondered where the station was.",
    "why": "После wonder — обычный порядок: *кто + глагол*."
   },
   {
    "bad": "He claimed what he had seen a UFO.",
    "good": "He claimed that he had seen a UFO.",
    "why": "«что» в значении связки — *that*, не what."
   }
  ],
  "remember": "После explain, wonder — {p:how, why, where, whether}, но порядок *не* вопросительный: where the station {o:was}. explain — всегда {b:to} кому, inform — всегда *кого*: informed {b:us}.",
  "note": "Время сдвигается, как в любом пересказе: will → {o:would}, can → {o:could}, is → {o:was}. that часто можно опустить: He promised (that) he would call. wonder whether = «интересно, … ли».",
  "examples": [
   {
    "en": "'I'll send you the link.' → Ella promised that she would send me the link.",
    "ru": "Элла пообещала, что пришлёт мне ссылку."
   },
   {
    "en": "'Your parcel is on its way.' → The shop informed me that my parcel was on its way.",
    "ru": "Магазин сообщил мне, что посылка уже в пути."
   },
   {
    "en": "The engineer explained to us how to send a signal into space.",
    "ru": "Инженер объяснил нам, как отправить сигнал в космос."
   },
   {
    "en": "'Why is nobody answering?' → I wondered why nobody was answering.",
    "ru": "Я не понимал, почему никто не отвечает."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Сигнал из космоса",
   "hint": "explain *to* кому; inform *кого* (без to); после wonder whether / why — обычный порядок слов; «что» — that.",
   "items": [
    {
     "names": [
      "Nora",
      "Sam"
     ],
     "scene": "Сэм был на экскурсии в обсерватории. Нора расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "How was your trip to the observatory?"
      },
      {
       "who": 1,
       "t": "Amazing! A scientist explained ___ how to use the radio telescope.",
       "opts": [
        {
         "t": "to us",
         "why": "explain + *to* кому: explained to us.",
         "ok": true
        },
        {
         "t": "us",
         "why": "explain — всегда *to* кому: explained *to us*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then he informed ___ that they had got a strange signal from space.",
       "opts": [
        {
         "t": "us",
         "why": "inform + *кого*, без to: informed us.",
         "ok": true
        },
        {
         "t": "to us",
         "why": "inform — без to: informed *us*."
        }
       ]
      },
      {
       "who": 0,
       "t": "A signal from aliens?!"
      },
      {
       "who": 1,
       "t": "That's what I wanted to know! I wondered whether ___ real.",
       "opts": [
        {
         "t": "it was",
         "why": "После wonder whether — обычный порядок: *it was*.",
         "ok": true
        },
        {
         "t": "was it",
         "why": "После wonder whether порядок не вопросительный: *it was* real."
        }
       ]
      },
      {
       "who": 1,
       "t": "He claimed ___ nobody knew for sure.",
       "opts": [
        {
         "t": "that",
         "why": "Дальше «кто + глагол» (nobody knew) — связка *that*.",
         "ok": true
        },
        {
         "t": "to",
         "why": "claimed to + глагол. А здесь дальше «nobody knew» — нужно *that*."
        },
        {
         "t": "what",
         "why": "what — вопросительное слово «что?». Здесь простое сообщение: *that* nobody knew."
        }
       ]
      },
      {
       "who": 0,
       "t": "So it's still a mystery!"
      }
     ],
     "why": "explained to us, informed us, wondered whether it was, claimed that.",
     "retry": {
      "names": [
       "Kate",
       "Leo"
      ],
      "scene": "Лео помогал бабушке разобраться с новым телефоном.",
      "lines": [
       {
        "who": 0,
        "t": "Did you help your grandma with her new phone?"
       },
       {
        "who": 1,
        "t": "Yes. First I explained ___ how to make a video call.",
        "opts": [
         {
          "t": "to her",
          "why": "explain + *to* кому: explained to her.",
          "ok": true
         },
         {
          "t": "her",
          "why": "explain — всегда *to* кому: explained *to her*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She wondered why ___ so dark.",
        "opts": [
         {
          "t": "the screen was",
          "why": "После wonder why — обычный порядок: *the screen was*.",
          "ok": true
         },
         {
          "t": "was the screen",
          "why": "После wonder why порядок не вопросительный: *the screen was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And did she like it in the end?"
       },
       {
        "who": 1,
        "t": "Well, she complained ___ the letters were too small.",
        "opts": [
         {
          "t": "that",
          "why": "Дальше «кто + глагол» — связка *that*.",
          "ok": true
         },
         {
          "t": "about",
          "why": "complain about + предмет или -ing. Перед «the letters were» — *that*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But she agreed ___ she would practise every day.",
        "opts": [
         {
          "t": "that",
          "why": "Дальше «she would practise» — связка *that*.",
          "ok": true
         },
         {
          "t": "to",
          "why": "agreed to + глагол. Здесь дальше «she would practise» — нужно *that*."
         }
        ]
       }
      ],
      "why": "explained to her, wondered why the screen was, complained that, agreed that."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "to или без to?",
   "hint": "explain — всегда *to* кому (explained to us). inform — *кого*, без to (informed us).",
   "items": [
    {
     "q": "The guide explained ___ how to feed the dolphins.",
     "opts": [
      {
       "t": "to us",
       "ok": true,
       "why": "explain + *to* кому: explained to us."
      },
      {
       "t": "us",
       "why": "explain — всегда *to* кому: explained *to us*."
      },
      {
       "t": "for us",
       "why": "explain *to* кому, не for: explained *to us*."
      }
     ],
     "retry": {
      "q": "The engineer explained ___ how to send a signal into space.",
      "opts": [
       {
        "t": "to the students",
        "ok": true,
        "why": "explain + *to* кому: explained to the students."
       },
       {
        "t": "the students",
        "why": "explain — всегда *to* кому: explained *to the students*."
       },
       {
        "t": "for the students",
        "why": "explain *to* кому, не for."
       }
      ]
     }
    },
    {
     "q": "They informed ___ that the concert was cancelled.",
     "opts": [
      {
       "t": "us",
       "ok": true,
       "why": "inform + *кого*: informed us."
      },
      {
       "t": "to us",
       "why": "inform — без to: informed *us*."
      },
      {
       "t": "about us",
       "why": "Сообщили нам: informed *us* that… about здесь не нужен."
      }
     ],
     "retry": {
      "q": "The school informed ___ that the trip was cancelled.",
      "opts": [
       {
        "t": "the parents",
        "ok": true,
        "why": "inform + *кого*: informed the parents."
       },
       {
        "t": "to the parents",
        "why": "inform — без to: informed *the parents*."
       },
       {
        "t": "for the parents",
        "why": "inform — без предлога: informed *the parents*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Время сдвигается: will → would, can → could, is → was. После wonder — обычный порядок слов.",
   "items": [
    {
     "q": "'I'll help you with the project,' said Leo. → Leo promised that he ___ me with the project.",
     "answers": [
      "would help",
      "'d help"
     ],
     "why": "При пересказе will → *would*: would help.",
     "wrong": [
      {
       "a": [
        "will help"
       ],
       "why": "Рассказ о прошлом: will → *would*."
      },
      {
       "a": [
        "to help"
       ],
       "why": "После that he нужен глагол без to: *would help*."
      },
      {
       "a": [
        "helped"
       ],
       "why": "Обещание о будущем: will → *would help*."
      }
     ],
     "other": "will → would.",
     "retry": {
      "q": "'I'll text you every day,' said Amy. → Amy promised that she ___ me every day.",
      "answers": [
       "would text",
       "'d text"
      ],
      "why": "При пересказе will → *would*: would text.",
      "wrong": [
       {
        "a": [
         "will text"
        ],
        "why": "Рассказ о прошлом: will → *would*."
       },
       {
        "a": [
         "to text"
        ],
        "why": "После that she нужен глагол без to: *would text*."
       },
       {
        "a": [
         "texted"
        ],
        "why": "Обещание о будущем: will → *would text*."
       }
      ],
      "other": "will → would."
     }
    },
    {
     "q": "'I can read Chinese!' said Tim. → Tim claimed that he ___ Chinese.",
     "answers": [
      "could read"
     ],
     "why": "При пересказе can → *could*: could read.",
     "wrong": [
      {
       "a": [
        "can read"
       ],
       "why": "Рассказ о прошлом: can → *could*."
      },
      {
       "a": [
        "to read"
       ],
       "why": "После that he нужен глагол без to: *could read*."
      }
     ],
     "other": "can → could.",
     "retry": {
      "q": "'I can speak to animals!' said Zoe. → Zoe boasted that she ___ to animals.",
      "answers": [
       "could speak"
      ],
      "why": "При пересказе can → *could*: could speak.",
      "wrong": [
       {
        "a": [
         "can speak"
        ],
        "why": "Рассказ о прошлом: can → *could*."
       },
       {
        "a": [
         "to speak"
        ],
        "why": "После that she нужен глагол без to: *could speak*."
       }
      ],
      "other": "can → could."
     }
    },
    {
     "q": "'Where are my headphones?' Max wondered. → Max wondered where his headphones ___.",
     "answers": [
      "were"
     ],
     "why": "После wonder where — обычный порядок, время сдвигается: are → *were*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Рассказ о прошлом: are → *were*."
      },
      {
       "a": [
        "was"
       ],
       "why": "headphones — их много: *were*."
      }
     ],
     "other": "are → were.",
     "retry": {
      "q": "'Why is the radio so quiet?' Mum wondered. → Mum wondered why the radio ___ so quiet.",
      "answers": [
       "was"
      ],
      "why": "После wonder why — обычный порядок, время сдвигается: is → *was*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Рассказ о прошлом: is → *was*."
       },
       {
        "a": [
         "were"
        ],
        "why": "radio — одно: *was*."
       }
      ],
      "other": "is → was."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "that или вопросительное слово?",
   "hint": "Простое сообщение — that. Вопрос «как? почему? где? … ли?» — how, why, where, whether.",
   "say": "Какое слово пропущено: that или вопросительное?",
   "items": [
    {
     "cols": [
      "that",
      "how / what / where / why / whether"
     ],
     "cards": [
      {
       "t": "He agreed ___ it was a good idea.",
       "c": 0,
       "why": "Сообщение: agreed *that* it was…"
      },
      {
       "t": "She exclaimed ___ the view was amazing.",
       "c": 0,
       "why": "Сообщение: exclaimed *that*…"
      },
      {
       "t": "Dad boasted ___ he could fix anything.",
       "c": 0,
       "why": "Сообщение: boasted *that* he could…"
      },
      {
       "t": "He complained ___ nobody listened to him.",
       "c": 0,
       "why": "Сообщение: complained *that* nobody…"
      },
      {
       "t": "She explained to us ___ to get there.",
       "c": 1,
       "why": "Вопрос «как?»: explained *how* to get there."
      },
      {
       "t": "I wondered ___ she was crying.",
       "c": 1,
       "why": "Вопрос «почему?»: wondered *why* she was crying."
      },
      {
       "t": "We wondered ___ to do next.",
       "c": 1,
       "why": "Вопрос «что?»: wondered *what* to do next."
      },
      {
       "t": "She wondered ___ he was telling the truth.",
       "c": 1,
       "why": "Вопрос «… ли?»: wondered *whether* he was telling the truth."
      }
     ],
     "why": "agreed, exclaimed, boasted, complained — that. explained how, wondered why / what / whether — вопросительные слова.",
     "retry": {
      "cols": [
       "that",
       "how / what / where / why / whether"
      ],
      "cards": [
       {
        "t": "She promised ___ she would be on time.",
        "c": 0,
        "why": "Сообщение: promised *that*…"
       },
       {
        "t": "The boy denied ___ he had taken the money.",
        "c": 0,
        "why": "Сообщение: denied *that*…"
       },
       {
        "t": "Tom claimed ___ he had met a famous actor.",
        "c": 0,
        "why": "Сообщение: claimed *that*…"
       },
       {
        "t": "The pilot informed us ___ we would land in ten minutes.",
        "c": 0,
        "why": "Сообщение: informed us *that*…"
       },
       {
        "t": "He explained to me ___ to download the file.",
        "c": 1,
        "why": "Вопрос «как?»: explained *how* to download."
       },
       {
        "t": "I wondered ___ my keys were.",
        "c": 1,
        "why": "Вопрос «где?»: wondered *where* my keys were."
       },
       {
        "t": "They wondered ___ the shop was open.",
        "c": 1,
        "why": "Вопрос «… ли?»: wondered *whether* the shop was open."
       },
       {
        "t": "Mum wondered ___ the dog was barking.",
        "c": 1,
        "why": "Вопрос «почему?»: wondered *why* the dog was barking."
       }
      ],
      "why": "promised, denied, claimed, informed us that — сообщение. explained how, wondered where / whether / why — вопрос."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "После wonder — вопросительное слово и *обычный* порядок слов (кто + глагол) или to + глагол. Время сдвигается: is → was, will → would.",
   "items": [
    {
     "src": "'Why is the dog barking?' Mum wondered.",
     "task": "Начни так: Mum wondered why …",
     "answers": [
      "Mum wondered why the dog was barking."
     ],
     "why": "wonder why + *кто + глагол*; is → was: why the dog was barking.",
     "wrong": [
      {
       "a": [
        "Mum wondered why was the dog barking."
       ],
       "why": "После wonder why порядок не вопросительный: *the dog was* barking."
      },
      {
       "a": [
        "Mum wondered why the dog is barking."
       ],
       "why": "Рассказ о прошлом: is → *was*."
      }
     ],
     "other": "wondered why + the dog + was barking.",
     "retry": {
      "src": "'Is the message real?' the scientist wondered.",
      "task": "Начни так: The scientist wondered whether …",
      "answers": [
       "The scientist wondered whether the message was real."
      ],
      "why": "wonder whether + *кто + глагол*; is → was.",
      "wrong": [
       {
        "a": [
         "The scientist wondered whether was the message real."
        ],
        "why": "После wonder whether порядок не вопросительный: *the message was* real."
       },
       {
        "a": [
         "The scientist wondered whether the message is real."
        ],
        "why": "Рассказ о прошлом: is → *was*."
       }
      ],
      "other": "wondered whether + the message + was real."
     }
    },
    {
     "src": "'What should I say?' Emma wondered.",
     "task": "Начни так: Emma wondered what …",
     "answers": [
      "Emma wondered what to say.",
      "Emma wondered what she should say."
     ],
     "why": "wonder what + *to* + глагол: wondered what to say.",
     "wrong": [
      {
       "a": [
        "Emma wondered what should she say."
       ],
       "why": "После wonder what порядок не вопросительный: what *she should* say — или короче: what *to say*."
      },
      {
       "a": [
        "Emma wondered what saying."
       ],
       "why": "После wonder what — to + глагол: what *to say*."
      }
     ],
     "other": "wondered what + to say.",
     "retry": {
      "src": "'How do I turn on this telescope?' Max wondered.",
      "task": "Начни так: Max wondered how …",
      "answers": [
       "Max wondered how to turn on the telescope.",
       "Max wondered how to turn the telescope on.",
       "Max wondered how he could turn on the telescope.",
       "Max wondered how he could turn the telescope on."
      ],
      "why": "wonder how + *to* + глагол: wondered how to turn on the telescope.",
      "wrong": [
       {
        "a": [
         "Max wondered how do I turn on the telescope."
        ],
        "why": "После wonder how — to + глагол, без do I: how *to turn on*."
       },
       {
        "a": [
         "Max wondered how turning on the telescope."
        ],
        "why": "После wonder how — to + глагол: how *to turn on*."
       }
      ],
      "other": "wondered how + to turn on…"
     }
    },
    {
     "src": "'I'll be home by ten,' Jake said to his mum.",
     "task": "Начни так: Jake promised his mum that …",
     "answers": [
      "Jake promised his mum that he would be home by ten.",
      "Jake promised his mum that he'd be home by ten."
     ],
     "why": "promise that + кто + глагол; I → he, will → would.",
     "wrong": [
      {
       "a": [
        "Jake promised his mum that he will be home by ten."
       ],
       "why": "Рассказ о прошлом: will → *would*."
      },
      {
       "a": [
        "Jake promised his mum that I would be home by ten."
       ],
       "why": "Пересказываем слова Джейка: I → *he*."
      },
      {
       "a": [
        "Jake promised his mum that he to be home by ten."
       ],
       "why": "После that he нужен глагол без to: *would be*."
      }
     ],
     "other": "promised his mum that he + would be…",
     "retry": {
      "src": "'Yes, I'll clean my room,' said Mia.",
      "task": "Начни так: Mia agreed that …",
      "answers": [
       "Mia agreed that she would clean her room.",
       "Mia agreed that she'd clean her room."
      ],
      "why": "agree that + кто + глагол; I → she, my → her, will → would.",
      "wrong": [
       {
        "a": [
         "Mia agreed that she will clean her room."
        ],
        "why": "Рассказ о прошлом: will → *would*."
       },
       {
        "a": [
         "Mia agreed that she would clean my room."
        ],
        "why": "Комната Мии: my → *her*."
       },
       {
        "a": [
         "Mia agreed that I would clean my room."
        ],
        "why": "Пересказываем слова Мии: I → *she*, my → *her*."
       }
      ],
      "other": "agreed that she + would clean her room."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Вопросительное слово + to",
   "hint": "После how, what, where можно сразу поставить to + глагол. После why и whether обычно идёт кто + глагол.",
   "items": [
    {
     "task": "Нажми на все вопросительные слова, после которых *сразу* идёт to + глагол.",
     "text": "The instructor explained to us how to use the radio. Then he explained why the signal was weak. I wondered what to say first. Mia wondered whether anyone would answer. The instructor also explained where to stand.",
     "ok": [
      5,
      20,
      34
     ],
     "why": "how to use, what to say, where to stand — вопросительное слово + to. why the signal was, whether anyone would — кто + глагол.",
     "notes": {
      "13": "why *the signal was* weak — дальше кто + глагол, не to.",
      "26": "whether *anyone would* answer — дальше кто + глагол, не to."
     },
     "retry": {
      "task": "Нажми на все вопросительные слова, после которых *сразу* идёт to + глагол.",
      "text": "Grandma wondered how to open the app. I explained to her why it was so slow. Then I explained what to press. She wondered whether her friends could see her. Later she wondered how to delete a message.",
      "ok": [
       2,
       19,
       33
      ],
      "why": "how to open, what to press, how to delete — вопросительное слово + to. why it was, whether her friends could — кто + глагол.",
      "notes": {
       "11": "why *it was* so slow — дальше кто + глагол, не to.",
       "24": "whether *her friends could* see — дальше кто + глагол, не to."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказал — как пересказали",
   "hint": "Сообщение — that; вопрос — how / why / whether. explain *to* кому, inform *кого*.",
   "say": "Соедини прямую речь с пересказом.",
   "items": [
    {
     "pairs": [
      {
       "l": "'Your flight is delayed.'",
       "r": "They informed us that our flight was delayed.",
       "why": "Сообщение: *informed us that*…"
      },
      {
       "l": "'This is how you use the telescope.'",
       "r": "He explained to us how to use the telescope.",
       "why": "Объяснение «как»: *explained to us how to*…"
      },
      {
       "l": "'Is this message real?'",
       "r": "She wondered whether the message was real.",
       "why": "Вопрос «… ли?»: *wondered whether*…"
      },
      {
       "l": "'I'm the fastest runner in the school!'",
       "r": "He boasted that he was the fastest runner in the school.",
       "why": "Хвастается: *boasted that*…"
      },
      {
       "l": "'No, I didn't break it!'",
       "r": "He denied that he had broken it.",
       "why": "Отрицает: *denied that*…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "'The museum is closed on Mondays.'",
        "r": "She explained that the museum was closed on Mondays.",
        "why": "Объяснение: *explained that*…"
       },
       {
        "l": "'Why is the screen so dark?'",
        "r": "He wondered why the screen was so dark.",
        "why": "Вопрос «почему?»: *wondered why*…"
       },
       {
        "l": "'I'll be there at five.'",
        "r": "She promised that she would be there at five.",
        "why": "Обещание: *promised that*… will → would."
       },
       {
        "l": "'Wow, what a beautiful view!'",
        "r": "She exclaimed that it was a beautiful view.",
        "why": "Восклицание: *exclaimed that*…"
       },
       {
        "l": "'The soup is cold!'",
        "r": "He complained that the soup was cold.",
        "why": "Жалоба: *complained that*…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное (можно два слова, например to me).",
   "items": [
    {
     "s": "She explained me how to use the new app.",
     "bad": 2,
     "fix": [
      "to me"
     ],
     "why": "explain + *to* кому: explained to me.",
     "wrong": [
      {
       "a": [
        "for me"
       ],
       "why": "explain *to* кому, не for: *to me*."
      }
     ],
     "pick": {
      "1": "*explained* на месте. Не хватает to перед следующим словом.",
      "3": "*how* на месте: how to use."
     },
     "retry": {
      "s": "The coach explained us why we had lost.",
      "bad": 3,
      "fix": [
       "to us"
      ],
      "why": "explain + *to* кому: explained to us.",
      "wrong": [
       {
        "a": [
         "for us"
        ],
        "why": "explain *to* кому, не for: *to us*."
       }
      ],
      "pick": {
       "2": "*explained* на месте. Не хватает to перед следующим словом.",
       "4": "*why* на месте: why we had lost."
      }
     }
    },
    {
     "s": "I wondered what say first.",
     "bad": 3,
     "fix": [
      "to say"
     ],
     "why": "wonder what + *to* + глагол: wondered what to say.",
     "wrong": [
      {
       "a": [
        "saying"
       ],
       "why": "После wondered what — to + глагол: *to say*."
      }
     ],
     "pick": {
      "2": "*what* на месте: wondered what… Не хватает to перед следующим словом.",
      "1": "*wondered* на месте."
     },
     "retry": {
      "s": "She wondered how start the engine.",
      "bad": 3,
      "fix": [
       "to start"
      ],
      "why": "wonder how + *to* + глагол: wondered how to start.",
      "wrong": [
       {
        "a": [
         "starting"
        ],
        "why": "После wondered how — to + глагол: *to start*."
       }
      ],
      "pick": {
       "2": "*how* на месте: wondered how… Не хватает to перед следующим словом.",
       "1": "*wondered* на месте."
      }
     }
    },
    {
     "s": "He claimed what he had seen a UFO.",
     "bad": 2,
     "fix": [
      "that"
     ],
     "why": "«что» в значении связки — *that*: claimed that.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "which — «который». Здесь связка «что»: *that*."
      }
     ],
     "pick": {
      "1": "*claimed* на месте. Ошибка — в связке после него.",
      "5": "*seen* на месте: had seen."
     },
     "retry": {
      "s": "She agreed what it was a good idea.",
      "bad": 2,
      "fix": [
       "that"
      ],
      "why": "«что» в значении связки — *that*: agreed that.",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "which — «который». Здесь связка «что»: *that*."
       }
      ],
      "pick": {
       "1": "*agreed* на месте. Ошибка — в связке после него.",
       "7": "*idea* на месте."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "explain *to* кому; после wonder — обычный порядок слов; «что» — that.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "explained to me how to, informed us that, agreed that — верно. explained *to me*; wondered why *she was*.",
     "rows": [
      {
       "s": "He explained to me how to install the game.",
       "ok": true,
       "why": "Верно: explain to кому + how to.",
       "brief": "Да: explained to me how to."
      },
      {
       "s": "She explained me what to do.",
       "ok": false,
       "why": "explain — всегда *to* кому: explained *to me* what to do.",
       "brief": "Нужно: explained to me."
      },
      {
       "s": "I wondered why was she so quiet.",
       "ok": false,
       "why": "После wonder why — обычный порядок: why *she was* so quiet.",
       "brief": "Нужно: why she was."
      },
      {
       "s": "They informed us that the train was late.",
       "ok": true,
       "why": "Верно: inform кого + that.",
       "brief": "Да: informed us that."
      },
      {
       "s": "Tom agreed that it was a great idea.",
       "ok": true,
       "why": "Верно: agree + that.",
       "brief": "Да: agreed that."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "wondered whether the shop was, promised that she would, wondered how to — верно. explained *to us*; claimed *that*.",
      "rows": [
       {
        "s": "The guide explained us where to go.",
        "ok": false,
        "why": "explain — всегда *to* кому: explained *to us* where to go.",
        "brief": "Нужно: explained to us."
       },
       {
        "s": "We wondered whether the shop was open.",
        "ok": true,
        "why": "Верно: wonder whether + кто + глагол.",
        "brief": "Да: wondered whether the shop was."
       },
       {
        "s": "She promised that she would write to me.",
        "ok": true,
        "why": "Верно: promise that; will → would.",
        "brief": "Да: promised that she would."
       },
       {
        "s": "He claimed what he knew the answer.",
        "ok": false,
        "why": "Связка «что» — *that*: claimed *that* he knew.",
        "brief": "Нужно: claimed that."
       },
       {
        "s": "Dad wondered how to fix the radio.",
        "ok": true,
        "why": "Верно: wonder how + to.",
        "brief": "Да: wondered how to fix."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После wonder — только вопросительное слово. inform — всегда кого (us, me).",
   "items": [
    {
     "q": "Какое слово НЕ может стоять сразу после wondered?",
     "cards": [
      {
       "t": "how",
       "why": "wondered *how* to fix it — можно."
      },
      {
       "t": "why",
       "why": "wondered *why* she was late — можно."
      },
      {
       "t": "whether",
       "why": "wondered *whether* it was true — можно."
      },
      {
       "t": "where",
       "why": "wondered *where* my keys were — можно."
      },
      {
       "t": "that",
       "ok": true,
       "why": "Лишнее: wonder — это вопрос «интересно, …?», после него не ставят that. Остальные — вопросительные слова."
      }
     ],
     "why": "После wondered — how, why, whether, where. that — после agreed, promised, claimed…",
     "retry": {
      "q": "После какого глагола нужно *кого* (us, me) перед that?",
      "cards": [
       {
        "t": "agreed",
        "why": "agreed *that* it was a good idea — без «кого»."
       },
       {
        "t": "claimed",
        "why": "claimed *that* he was right — без «кого»."
       },
       {
        "t": "boasted",
        "why": "boasted *that* he could win — без «кого»."
       },
       {
        "t": "informed",
        "ok": true,
        "why": "Лишнее: inform — всегда *кого*: informed *us* that… Остальные — сразу that."
       },
       {
        "t": "complained",
        "why": "complained *that* it was cold — без «кого»."
       }
      ],
      "why": "informed us that — с «кого». agreed, claimed, boasted, complained — сразу that."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Инструктор объяснил нам, как управлять дроном.",
     "words": [
      "The",
      "instructor",
      "explained",
      "to",
      "us",
      "how",
      "to",
      "fly",
      "the",
      "drone"
     ],
     "answer": "The instructor explained to us how to fly the drone.",
     "why": "explain + *to* кому + how + to + глагол.",
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "explain *to* кому, не for."
     },
     "other": "explained to us + how to fly…",
     "retry": {
      "ru": "Учёный гадал, настоящее ли это послание.",
      "words": [
       "The",
       "scientist",
       "wondered",
       "whether",
       "the",
       "message",
       "was",
       "real"
      ],
      "answer": "The scientist wondered whether the message was real.",
      "why": "wonder whether + *кто + глагол*: whether the message was real.",
      "extra": [
       "that"
      ],
      "extraWhy": {
       "that": "После wonder — вопросительное слово whether, that не нужен."
      },
      "other": "wondered whether + the message was real."
     }
    }
   ]
  }
 ]
};
