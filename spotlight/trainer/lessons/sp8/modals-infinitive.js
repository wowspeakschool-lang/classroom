/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-modals-infinitive",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "Modal verbs (overview)",
 "title": "Модальные + инфинитив: must be, must be doing, must have done",
 "memo": {
  "rule": "После модального глагола (must, may, might, could, can't, should) глагол бывает в четырёх формах. Главное: {b:be} / {b:do} — это *сейчас*, а {p:have} + V3 — это *о прошлом*.",
  "table": {
   "title": "Четыре формы после модального",
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*простая*\nсейчас, вообще",
     "{b:be}\n{b:do}",
     "He must {b:be} at school.\nОн, должно быть, в школе."
    ],
    [
     "*длительная*\nидёт прямо сейчас",
     "{b:be} +\nV-{o:ing}",
     "He must {b:be} {o:revising}.\nОн, должно быть, сейчас готовится к экзамену."
    ],
    [
     "*перфектная*\nв прошлом",
     "{p:have} + V3",
     "He must {p:have left}.\nОн, должно быть, ушёл."
    ],
    [
     "*перфектная длительная*\nдолго шло в прошлом",
     "{p:have been} +\nV-{o:ing}",
     "He must {p:have been} {o:revising} all night.\nОн, должно быть, всю ночь готовился."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас или в прошлом?",
    "head": [
     "",
     "Сейчас / в будущем",
     "В прошлом"
    ],
    "rows": [
     [
      "must",
      "She {b:must be} at home.\nОна, должно быть, дома.",
      "She {p:must have been} at home.\nОна, должно быть, была дома."
     ],
     [
      "should",
      "He {b:should wash} his car.\nЕму следует помыть машину.",
      "He {p:should have washed} it.\nЕму следовало её помыть."
     ]
    ]
   },
   {
    "title": "Догадки о прошлом: модальный + have + V3",
    "head": [
     "",
     "Модальный",
     "Пример"
    ],
    "rows": [
     [
      "{g:Уверен:}\nточно было",
      "{g:must have} + V3",
      "Tom {g:must have forgotten} his key.\nТом, должно быть, забыл ключ."
     ],
     [
      "Может быть,\nбыло",
      "{b:may have}\n{b:might have}\n{b:could have} + V3",
      "She {b:may have missed} the bus.\nВозможно, она опоздала на автобус."
     ],
     [
      "{r:Не может быть,}\nчтобы было",
      "{r:can't have}\n{r:couldn't have} + V3",
      "He {r:can't have cheated}.\nНе может быть, чтобы он списал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He must has forgotten his key.",
    "good": "He must have forgotten his key.",
    "why": "После модального — всегда *have*, даже с he, she, it."
   },
   {
    "bad": "She can't have saw the message.",
    "good": "She can't have seen the message.",
    "why": "После have — третья форма (V3): see – saw – *seen*."
   },
   {
    "bad": "Yesterday he must be ill.",
    "good": "Yesterday he must have been ill.",
    "why": "О прошлом (yesterday) — *have been*, а не be."
   }
  ],
  "remember": "О *прошлом* после модального — всегда {p:have} + V3: must {p:have done}, can't {p:have seen}. Не has и не had!",
  "note": "*must have done* — это догадка («наверняка сделал»), а не обязанность. «Должен был (обязан)» — *had to*.",
  "examples": [
   {
    "en": "Tom looks guilty. He must have done something wrong.",
    "ru": "Том выглядит виноватым. Должно быть, он сделал что-то не так."
   },
   {
    "en": "The lights are off. They must be sleeping.",
    "ru": "Свет выключен. Наверное, они спят."
   },
   {
    "en": "She may have returned home.",
    "ru": "Возможно, она уже вернулась домой."
   },
   {
    "en": "He couldn't have said that — he's too polite.",
    "ru": "Не может быть, чтобы он это сказал, — он слишком вежливый."
   },
   {
    "en": "He should have washed his car before his trip.",
    "ru": "Ему следовало помыть машину перед поездкой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая форма нужна?",
   "hint": "Сейчас — *be*, идёт прямо сейчас — *be + -ing*, в прошлом — *have + V3*, долго шло в прошлом — *have been + -ing*. После модального всегда have, не has.",
   "items": [
    {
     "q": "Jack isn't answering his phone. He must ___ in the library now.",
     "opts": [
      {
       "t": "be",
       "ok": true,
       "why": "Догадка о том, что *сейчас* (now): must + простая форма *be*."
      },
      {
       "t": "have been",
       "why": "*have been* — о прошлом («был»). А здесь now — сейчас: *must be*."
      },
      {
       "t": "being",
       "why": "После модального не бывает просто -ing: либо *be*, либо *be + -ing*. Здесь — *must be*."
      }
     ],
     "retry": {
      "q": "Look at Lucy's face! She must ___ really happy with her exam results.",
      "opts": [
       {
        "t": "be",
        "ok": true,
        "why": "Мы видим её лицо *сейчас*: must + простая форма *be*."
       },
       {
        "t": "have been",
        "why": "*have been* — о прошлом («была»). А радость видна сейчас: *must be*."
       },
       {
        "t": "to be",
        "why": "После must — глагол без to: *must be*."
       }
      ]
     }
    },
    {
     "q": "Our teacher looks tired this morning. She must ___ essays all night.",
     "opts": [
      {
       "t": "have been marking",
       "ok": true,
       "why": "Долго шло в прошлом (всю ночь) — *have been + -ing*: must have been marking."
      },
      {
       "t": "be marking",
       "why": "*be marking* — «проверяет прямо сейчас». А речь о прошлой ночи: *have been marking*."
      },
      {
       "t": "has been marking",
       "why": "После модального всегда *have*, не has: must *have been marking*."
      }
     ],
     "retry": {
      "q": "Your eyes are red. You must ___ at the computer screen for hours.",
      "opts": [
       {
        "t": "have been looking",
        "ok": true,
        "why": "Долго шло в прошлом (for hours) — *have been + -ing*: must have been looking."
       },
       {
        "t": "be looking",
        "why": "*be looking* — «смотришь прямо сейчас». А глаза красные от того, что *долго смотрел* до этого: *have been looking*."
       },
       {
        "t": "had been looking",
        "why": "После модального бывает только *have*, не had: must *have been looking*."
       }
      ]
     }
    },
    {
     "q": "Don't call Max now. He must ___ for tomorrow's maths test.",
     "opts": [
      {
       "t": "be revising",
       "ok": true,
       "why": "Идёт *прямо сейчас* (не звони сейчас) — *be + -ing*: must be revising."
      },
      {
       "t": "have revised",
       "why": "*have revised* — «уже подготовился» (прошлое). А не звонить надо, потому что он занят *сейчас*: *be revising*."
      },
      {
       "t": "revising",
       "why": "После must одного -ing мало — нужен *be*: must *be revising*."
      }
     ],
     "retry": {
      "q": "Don't go into the classroom. The students must ___ a test right now.",
      "opts": [
       {
        "t": "be doing",
        "ok": true,
        "why": "Идёт *прямо сейчас* (right now) — *be + -ing*: must be doing."
       },
       {
        "t": "have done",
        "why": "*have done* — «уже написали» (прошлое). А right now — сейчас: *be doing*."
       },
       {
        "t": "doing",
        "why": "После must одного -ing мало — нужен *be*: must *be doing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с переводом.",
   "hint": "be — сейчас, have been — в прошлом. must — «должно быть», might — «возможно», can't — «не может быть».",
   "items": [
    {
     "pairs": [
      {
       "l": "He must be at home.",
       "r": "Он, должно быть, дома.",
       "why": "must + *be* — уверенная догадка о том, что сейчас."
      },
      {
       "l": "He must have been at home.",
       "r": "Он, должно быть, был дома.",
       "why": "must + *have been* — уверенная догадка о прошлом."
      },
      {
       "l": "He might be at home.",
       "r": "Возможно, он дома.",
       "why": "might + *be* — «возможно», о том, что сейчас."
      },
      {
       "l": "He might have been at home.",
       "r": "Возможно, он был дома.",
       "why": "might + *have been* — «возможно», о прошлом."
      },
      {
       "l": "He can't have been at home.",
       "r": "Не может быть, чтобы он был дома.",
       "why": "can't + *have been* — «не может быть, чтобы…», о прошлом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She must be revising.",
        "r": "Она, должно быть, сейчас готовится к экзамену.",
        "why": "must + *be revising* — идёт прямо сейчас, и я в этом уверен."
       },
       {
        "l": "She must have revised.",
        "r": "Она, должно быть, подготовилась к экзамену.",
        "why": "must + *have revised* — уверенная догадка о прошлом."
       },
       {
        "l": "She may be revising.",
        "r": "Возможно, она сейчас готовится к экзамену.",
        "why": "may + *be revising* — «возможно», идёт сейчас."
       },
       {
        "l": "She may have revised.",
        "r": "Возможно, она подготовилась к экзамену.",
        "why": "may + *have revised* — «возможно», о прошлом."
       },
       {
        "l": "She can't have revised.",
        "r": "Не может быть, чтобы она подготовилась к экзамену.",
        "why": "can't + *have revised* — «не может быть, чтобы…», о прошлом."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Это догадки о прошлом: модальный + have + V3.",
   "hint": "Модальный + *have* + третья форма глагола (V3). Не has, не had. У неправильных глаголов V3 — из третьей колонки: leave – left – *left*.",
   "items": [
    {
     "q": "Ben got the top mark in the test. He ___ (must / study) hard.",
     "answers": [
      "must have studied"
     ],
     "why": "Догадка о прошлом — must + have + V3: *must have studied*.",
     "wrong": [
      {
       "a": [
        "must studied"
       ],
       "why": "Пропущено *have*: must *have* studied."
      },
      {
       "a": [
        "must has studied"
       ],
       "why": "После модального — всегда *have*, не has."
      },
      {
       "a": [
        "must have study",
        "must have studyed"
       ],
       "why": "После have — V3: study → *studied* (y меняется на i)."
      },
      {
       "a": [
        "must study"
       ],
       "why": "*must study* — «должен заниматься» (сейчас). А оценка уже получена — это о прошлом: *must have studied*."
      }
     ],
     "other": "Нужно: must + have + V3.",
     "retry": {
      "q": "Emma knows all the answers. She ___ (must / read) the whole book.",
      "answers": [
       "must have read"
      ],
      "why": "Догадка о прошлом — must + have + V3: *must have read* (read – read – read).",
      "wrong": [
       {
        "a": [
         "must read"
        ],
        "why": "*must read* — «должна прочитать» (сейчас или потом). О прошлом — *must have read*."
       },
       {
        "a": [
         "must has read"
        ],
        "why": "После модального — всегда *have*, не has."
       },
       {
        "a": [
         "must have readed"
        ],
        "why": "read — неправильный глагол: read – read – *read*."
       }
      ],
      "other": "Нужно: must + have + V3."
     }
    },
    {
     "q": "I can't find my memory stick. I ___ (might / leave) it in the computer lab.",
     "answers": [
      "might have left"
     ],
     "why": "«Возможно, оставил» — might + have + V3: *might have left*.",
     "wrong": [
      {
       "a": [
        "might left"
       ],
       "why": "Пропущено *have*: might *have* left."
      },
      {
       "a": [
        "might have leave",
        "might have leaved"
       ],
       "why": "leave — неправильный глагол: leave – left – *left*."
      },
      {
       "a": [
        "might has left"
       ],
       "why": "После модального — всегда *have*, не has."
      },
      {
       "a": [
        "might leave"
       ],
       "why": "*might leave* — «может оставить» (потом). А флешка уже пропала: *might have left*."
      }
     ],
     "other": "Нужно: might + have + V3.",
     "retry": {
      "q": "Tom isn't here yet. He ___ (may / miss) the bus.",
      "answers": [
       "may have missed"
      ],
      "why": "«Возможно, опоздал на автобус» — may + have + V3: *may have missed*.",
      "wrong": [
       {
        "a": [
         "may missed"
        ],
        "why": "Пропущено *have*: may *have* missed."
       },
       {
        "a": [
         "may have miss"
        ],
        "why": "После have — V3: miss → *missed*."
       },
       {
        "a": [
         "may has missed"
        ],
        "why": "После модального — всегда *have*, не has."
       },
       {
        "a": [
         "may miss"
        ],
        "why": "*may miss* — «может опоздать» (потом). А он уже не пришёл: *may have missed*."
       }
      ],
      "other": "Нужно: may + have + V3."
     }
    },
    {
     "q": "Mia ___ (can't / cheat) in the exam — the teacher was watching her all the time.",
     "answers": [
      "can't have cheated",
      "cannot have cheated",
      "couldn't have cheated",
      "could not have cheated"
     ],
     "why": "«Не может быть, чтобы списала» — can't + have + V3: *can't have cheated*.",
     "wrong": [
      {
       "a": [
        "can't cheated",
        "cannot cheated"
       ],
       "why": "Пропущено *have*: can't *have* cheated."
      },
      {
       "a": [
        "can't have cheat",
        "cannot have cheat"
       ],
       "why": "После have — V3: cheat → *cheated*."
      },
      {
       "a": [
        "mustn't have cheated",
        "must not have cheated"
       ],
       "why": "*mustn't* — «нельзя». «Не может быть, чтобы…» — *can't have cheated*."
      },
      {
       "a": [
        "can't cheat",
        "cannot cheat"
       ],
       "why": "*can't cheat* — «не может списать» (сейчас). Экзамен уже прошёл: *can't have cheated*."
      }
     ],
     "other": "Нужно: can't + have + V3.",
     "retry": {
      "q": "Dan ___ (can't / write) this essay himself — it's full of words he doesn't know.",
      "answers": [
       "can't have written",
       "cannot have written",
       "couldn't have written",
       "could not have written"
      ],
      "why": "«Не может быть, чтобы написал сам» — can't + have + V3: *can't have written*.",
      "wrong": [
       {
        "a": [
         "can't written",
         "cannot written"
        ],
        "why": "Пропущено *have*: can't *have* written."
       },
       {
        "a": [
         "can't have wrote",
         "cannot have wrote",
         "can't have write",
         "cannot have write"
        ],
        "why": "write — неправильный глагол: write – wrote – *written*."
       },
       {
        "a": [
         "mustn't have written",
         "must not have written"
        ],
        "why": "*mustn't* — «нельзя». «Не может быть, чтобы…» — *can't have written*."
       }
      ],
      "other": "Нужно: can't + have + V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Догадки о прошлом",
   "hint": "О прошлом — модальный + *have* + V3. Модальный + be / глагол — это о настоящем.",
   "items": [
    {
     "task": "Нажми на модальные глаголы, которые говорят о *прошлом* (после них have + V3).",
     "text": "The window in our classroom is broken. Someone must have kicked a ball into it. Sam might know who did it — he's always playing football here. But he can't have done it himself — he's ill at home today. Ted may have seen something.",
     "ok": [
      8,
      29,
      41
     ],
     "notes": {
      "16": "*might know* — простая форма: «может знать» сейчас. Это не о прошлом."
     },
     "why": "О прошлом: must have kicked, can't have done, may have seen. А might know — о настоящем.",
     "retry": {
      "task": "Нажми на модальные глаголы, которые говорят о *прошлом* (после них have + V3).",
      "text": "Mr Brown's laptop isn't on his desk. He must have taken it home. Or the cleaner might have put it in the cupboard. He must be really worried now. It can't be far away.",
      "ok": [
       8,
       16
      ],
      "notes": {
       "24": "*must be* worried now — о том, что сейчас.",
       "30": "*can't be* far — о том, что сейчас."
      },
      "why": "О прошлом: must have taken, might have put. А must be и can't be — о настоящем."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "hint": "Модальный + *be* / глагол — сейчас. Модальный + *have* + V3 — прошлое.",
   "items": [
    {
     "cols": [
      "Сейчас",
      "В прошлом"
     ],
     "why": "Есть *have* + V3 — значит, о прошлом.",
     "cards": [
      {
       "t": "She must be at home.",
       "c": 0,
       "why": "must + *be* — догадка о настоящем."
      },
      {
       "t": "She must have been at home.",
       "c": 1,
       "why": "must + *have been* — догадка о прошлом."
      },
      {
       "t": "They might be playing tennis.",
       "c": 0,
       "why": "might + *be playing* — возможно, играют прямо сейчас."
      },
      {
       "t": "They might have played tennis.",
       "c": 1,
       "why": "might + *have played* — возможно, играли (в прошлом)."
      },
      {
       "t": "He can't be serious.",
       "c": 0,
       "why": "can't + *be* — «не может быть, что он (сейчас) говорит серьёзно»."
      },
      {
       "t": "He can't have meant it.",
       "c": 1,
       "why": "can't + *have meant* — «не может быть, чтобы он это имел в виду» (тогда)."
      }
     ],
     "retry": {
      "cols": [
       "Сейчас",
       "В прошлом"
      ],
      "why": "Есть *have* + V3 — значит, о прошлом.",
      "cards": [
       {
        "t": "You should be more careful.",
        "c": 0,
        "why": "should + *be* — совет на сейчас."
       },
       {
        "t": "You should have been more careful.",
        "c": 1,
        "why": "should + *have been* — «следовало быть» (в прошлом)."
       },
       {
        "t": "He may be working.",
        "c": 0,
        "why": "may + *be working* — возможно, работает сейчас."
       },
       {
        "t": "He may have been working.",
        "c": 1,
        "why": "may + *have been working* — возможно, работал (в прошлом)."
       },
       {
        "t": "It could be true.",
        "c": 0,
        "why": "could + *be* — «может быть правдой» сейчас."
       },
       {
        "t": "It could have been a mistake.",
        "c": 1,
        "why": "could + *have been* — «могло быть ошибкой» (в прошлом)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мой телефон?",
   "hint": "Догадки о прошлом: must have / might have / can't have + V3. «Не может быть» — can't, а не mustn't.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт не может найти телефон после урока информатики. Лео помогает ей догадаться, где он.",
     "lines": [
      {
       "who": 0,
       "t": "I can't find my phone anywhere!"
      },
      {
       "who": 1,
       "t": "You ___ it in the computer lab. We were there in the last lesson.",
       "opts": [
        {
         "t": "might have left",
         "ok": true,
         "why": "Догадка о прошлом — might + have + V3: *might have left*."
        },
        {
         "t": "might leave",
         "why": "*might leave* — «можешь оставить» (потом). А телефон уже пропал: *might have left*."
        },
        {
         "t": "might have leave",
         "why": "После have — V3: leave – left – *left*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, I ___ it there. I had it in the canteen after the lesson.",
       "opts": [
        {
         "t": "can't have left",
         "ok": true,
         "why": "«Не может быть, чтобы оставила» — *can't have left*."
        },
        {
         "t": "mustn't have left",
         "why": "*mustn't* — «нельзя». «Не может быть, чтобы…» — *can't have left*."
        },
        {
         "t": "can't leave",
         "why": "*can't leave* — «не могу оставить» (сейчас). А речь о прошлом: *can't have left*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then someone ___ it. Let's ask Mrs Hill.",
       "opts": [
        {
         "t": "must have found",
         "ok": true,
         "why": "Уверенная догадка о прошлом — must + have + V3: *must have found*."
        },
        {
         "t": "must find",
         "why": "*must find* — «должен найти» (обязанность). А догадка о прошлом — *must have found*."
        },
        {
         "t": "must has found",
         "why": "После модального — всегда *have*, не has."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look! There's a note on her door. It says, \"Kate, your phone is in my office.\""
      },
      {
       "who": 1,
       "t": "Great! She ___ it on a table in the canteen.",
       "opts": [
        {
         "t": "must have seen",
         "ok": true,
         "why": "Уверенная догадка о прошлом — must + have + V3: *must have seen*."
        },
        {
         "t": "must have saw",
         "why": "После have — V3: see – saw – *seen*."
        },
        {
         "t": "must see",
         "why": "*must see* — «должна увидеть» (сейчас или потом). А телефон уже у неё: *must have seen*."
        }
       ]
      }
     ],
     "why": "О прошлом — модальный + have + V3: might have left, can't have left, must have seen.",
     "retry": {
      "names": [
       "Max",
       "Anna"
      ],
      "scene": "Сегодня контрольная по математике, а Сэма нет в школе. Макс и Анна гадают почему.",
      "lines": [
       {
        "who": 0,
        "t": "Sam isn't at school today. Where is he?"
       },
       {
        "who": 1,
        "t": "I don't know. He was coughing all day yesterday."
       },
       {
        "who": 0,
        "t": "Or he ___ that the test was today.",
        "opts": [
         {
          "t": "might have forgotten",
          "ok": true,
          "why": "«Возможно, забыл» (в прошлом) — might + have + V3: *might have forgotten*."
         },
         {
          "t": "might forget",
          "why": "*might forget* — «может забыть» (потом). А тест уже сегодня: *might have forgotten*."
         },
         {
          "t": "might have forgot",
          "why": "После have — V3: forget – forgot – *forgotten*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___. We talked about it on the phone last night.",
        "opts": [
         {
          "t": "can't have forgotten",
          "ok": true,
          "why": "«Не может быть, чтобы забыл» — *can't have forgotten*."
         },
         {
          "t": "mustn't have forgotten",
          "why": "*mustn't* — «нельзя». «Не может быть, чтобы…» — *can't have forgotten*."
         },
         {
          "t": "can't forget",
          "why": "*can't forget* — «не может забыть» (вообще). А речь о прошлом: *can't have forgotten*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then he ___ really ill. Poor Sam!",
        "opts": [
         {
          "t": "must be",
          "ok": true,
          "why": "Догадка о том, что *сейчас* (его нет сегодня): *must be*."
         },
         {
          "t": "must being",
          "why": "После must не бывает просто -ing: *must be*."
         },
         {
          "t": "must to be",
          "why": "После must — глагол без to: *must be*."
         }
        ]
       }
      ],
      "why": "might have forgotten, can't have forgotten — о прошлом; must be ill — о том, что сейчас."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным",
   "say": "Перескажи с модальным глаголом — смысл тот же.",
   "hint": "I'm sure… → *must have* + V3. It's impossible… → *can't have* + V3. Perhaps… → *might / may have* + V3.",
   "items": [
    {
     "src": "I'm sure he forgot about the meeting.",
     "task": "Начни так: He must…",
     "answers": [
      "He must have forgotten about the meeting."
     ],
     "why": "«Уверен, что забыл» — *must have forgotten*.",
     "wrong": [
      {
       "a": [
        "He must forgot about the meeting.",
        "He must have forgot about the meeting."
       ],
       "why": "Нужно have + V3: forget – forgot – *forgotten*."
      },
      {
       "a": [
        "He must has forgotten about the meeting."
       ],
       "why": "После модального — всегда *have*, не has."
      },
      {
       "a": [
        "He must forget about the meeting."
       ],
       "why": "*must forget* — «должен забыть». А это догадка о прошлом: *must have forgotten*."
      }
     ],
     "other": "Схема: He must have + V3 …",
     "retry": {
      "src": "I'm sure she passed the exam.",
      "task": "Начни так: She must…",
      "answers": [
       "She must have passed the exam."
      ],
      "why": "«Уверен, что сдала» — *must have passed*.",
      "wrong": [
       {
        "a": [
         "She must passed the exam."
        ],
        "why": "Пропущено *have*: must *have* passed."
       },
       {
        "a": [
         "She must has passed the exam."
        ],
        "why": "После модального — всегда *have*, не has."
       },
       {
        "a": [
         "She must pass the exam."
        ],
        "why": "*must pass* — «должна сдать». А это догадка о прошлом: *must have passed*."
       }
      ],
      "other": "Схема: She must have + V3 …"
     }
    },
    {
     "src": "It's impossible that they saw us.",
     "task": "Начни так: They can't…",
     "answers": [
      "They can't have seen us.",
      "They cannot have seen us.",
      "They couldn't have seen us.",
      "They could not have seen us."
     ],
     "why": "«Не может быть, чтобы увидели» — *can't have seen*.",
     "wrong": [
      {
       "a": [
        "They can't have saw us.",
        "They cannot have saw us."
       ],
       "why": "После have — V3: see – saw – *seen*."
      },
      {
       "a": [
        "They can't see us.",
        "They cannot see us."
       ],
       "why": "*can't see* — «не видят» (сейчас). А речь о прошлом: *can't have seen*."
      },
      {
       "a": [
        "They mustn't have seen us."
       ],
       "why": "*mustn't* — «нельзя». «Не может быть, чтобы…» — *can't have seen*."
      }
     ],
     "other": "Схема: They can't have + V3 …",
     "retry": {
      "src": "Perhaps Lisa took your calculator.",
      "task": "Начни так: Lisa might…",
      "answers": [
       "Lisa might have taken your calculator."
      ],
      "why": "«Возможно, взяла» — *might have taken*.",
      "wrong": [
       {
        "a": [
         "Lisa might took your calculator.",
         "Lisa might have took your calculator."
        ],
        "why": "Нужно have + V3: take – took – *taken*."
       },
       {
        "a": [
         "Lisa might take your calculator."
        ],
        "why": "*might take* — «может взять» (потом). А калькулятор уже пропал: *might have taken*."
       },
       {
        "a": [
         "Lisa might has taken your calculator."
        ],
        "why": "После модального — всегда *have*, не has."
       }
      ],
      "other": "Схема: Lisa might have + V3 …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После модального — have (не has), после have — V3. О прошлом — have + V3, о настоящем — be.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She must have been revising all night.",
       "ok": true,
       "why": "Верно: долго шло в прошлом — must have been + -ing.",
       "brief": "have been + -ing — долго шло."
      },
      {
       "s": "He can't have went home already.",
       "ok": false,
       "why": "После have — V3: go – went – *gone*. He can't have *gone* home.",
       "brief": "нужно gone."
      },
      {
       "s": "They might be watching a film right now.",
       "ok": true,
       "why": "Верно: прямо сейчас — might be + -ing.",
       "brief": "сейчас — be + -ing."
      },
      {
       "s": "You must has made a mistake.",
       "ok": false,
       "why": "После модального — всегда *have*: You must *have* made a mistake.",
       "brief": "нужно have."
      },
      {
       "s": "Yesterday he must be ill.",
       "ok": false,
       "why": "О прошлом (yesterday) — *must have been* ill.",
       "brief": "о прошлом — have been."
      }
     ],
     "why": "Модальный + have + V3 — о прошлом; модальный + be — о настоящем.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The teacher may have forgotten about our test.",
        "ok": true,
        "why": "Верно: «возможно, забыла» — may have + V3.",
        "brief": "may have + V3."
       },
       {
        "s": "He might have broke the printer.",
        "ok": false,
        "why": "После have — V3: break – broke – *broken*. He might have *broken* the printer.",
        "brief": "нужно broken."
       },
       {
        "s": "Look! They must be having a break now.",
        "ok": true,
        "why": "Верно: прямо сейчас — must be + -ing.",
        "brief": "сейчас — be + -ing."
       },
       {
        "s": "Last week they must be very busy.",
        "ok": false,
        "why": "О прошлом (last week) — *must have been* very busy.",
        "brief": "о прошлом — have been."
       },
       {
        "s": "She can't have written such a long essay in one hour.",
        "ok": true,
        "why": "Верно: «не может быть, чтобы написала» — can't have + V3.",
        "brief": "can't have + V3."
       }
      ],
      "why": "Модальный + have + V3 — о прошлом; модальный + be — о настоящем."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "После модального — *have*, не has. После have — третья форма глагола (V3).",
   "items": [
    {
     "s": "The test was easy for Jim. He must have knew all the answers.",
     "bad": 9,
     "fix": [
      "known"
     ],
     "why": "После have — V3: know – knew – *known*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "После have нужна третья форма: *known*."
      }
     ],
     "pick": {
      "8": "*have* — верно: после модального всегда have."
     },
     "retry": {
      "s": "My essay isn't in my bag. I must have forget it at home.",
      "bad": 9,
      "fix": [
       "forgotten"
      ],
      "why": "После have — V3: forget – forgot – *forgotten*.",
      "wrong": [
       {
        "a": [
         "forgot"
        ],
        "why": "*forgot* — вторая форма. После have нужна третья: *forgotten*."
       }
      ],
      "pick": {
       "8": "*have* — верно: после модального всегда have."
      }
     }
    },
    {
     "s": "Our team lost yesterday. The players must has been very tired.",
     "bad": 7,
     "fix": [
      "have"
     ],
     "why": "После модального — всегда *have*, даже с they, he, she.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После модального бывает только *have*."
      }
     ],
     "pick": {
      "10": "*tired* — верно: прилагательное «уставший»."
     },
     "retry": {
      "s": "Nobody answered the door. They might has gone out.",
      "bad": 6,
      "fix": [
       "have"
      ],
      "why": "После модального — всегда *have*, не has.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После модального бывает только *have*."
       }
      ],
      "pick": {
       "7": "*gone* — верно: V3 от go."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Модальный + have + V3. Лишнее слово — неправильная форма.",
   "items": [
    {
     "ru": "Не может быть, чтобы он списал на экзамене.",
     "words": [
      "he",
      "can't",
      "have",
      "cheated",
      "in",
      "the",
      "exam"
     ],
     "extra": [
      "has"
     ],
     "answer": "He can't have cheated in the exam.",
     "why": "can't + have + V3 — «не может быть, чтобы…»: *can't have cheated*.",
     "extraWhy": {
      "has": "После модального — всегда *have*, не has."
     },
     "retry": {
      "ru": "Должно быть, она всю ночь готовилась к экзамену.",
      "words": [
       "she",
       "must",
       "have",
       "been",
       "revising",
       "all",
       "night"
      ],
      "extra": [
       "had"
      ],
      "answer": "She must have been revising all night.",
      "why": "Долго шло в прошлом — must + have been + -ing.",
      "extraWhy": {
       "had": "После модального — только *have*, не had."
      }
     }
    },
    {
     "ru": "Возможно, они уже ушли домой.",
     "words": [
      "they",
      "may",
      "have",
      "already",
      "gone",
      "home"
     ],
     "extra": [
      "went"
     ],
     "answer": "They may have already gone home.",
     "alt": [
      "They may already have gone home."
     ],
     "why": "«Возможно, ушли» — may + have + V3: *may have gone*.",
     "extraWhy": {
      "went": "*went* — вторая форма. После have нужна третья: *gone*."
     },
     "retry": {
      "ru": "Учитель, должно быть, уже проверил наши тесты.",
      "words": [
       "the",
       "teacher",
       "must",
       "have",
       "already",
       "marked",
       "our",
       "tests"
      ],
      "extra": [
       "mark"
      ],
      "answer": "The teacher must have already marked our tests.",
      "alt": [
       "The teacher must already have marked our tests."
      ],
      "why": "Уверенная догадка о прошлом — must + have + V3: *must have marked*.",
      "extraWhy": {
       "mark": "После have — V3: *marked*."
      }
     }
    }
   ]
  }
 ]
};
