/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-modals-deduction",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "Modal verbs (deduction)",
 "title": "must be, might be, can't be: делаем выводы",
 "memo": {
  "rule": "Делаем вывод по подсказкам о том, что *сейчас*: *must* — «должно быть, наверняка» (уверены, что да); *may / might / could* — «может быть» (не уверены); *can't / couldn't* — «не может быть» (уверены, что нет).",
  "table": {
   "head": [
    "",
    "Пример",
    "Уверены?"
   ],
   "rows": [
    [
     "{g:must}",
     "He's yawning. He {g:must} be tired.\nОн зевает. Он, должно быть, устал.",
     "почти точно *да*"
    ],
    [
     "{o:may}\n{o:might}\n{o:could}",
     "She {o:might} be at home.\nОна, может быть, дома.",
     "*не уверены*"
    ],
    [
     "{r:can't}\n{r:couldn't}",
     "That {r:can't} be true!\nНе может быть, чтобы это было правдой!",
     "почти точно *нет*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравни: кто там на велосипеде?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "да",
      "That {g:must} be Tom — it's his red bike.\nЭто, должно быть, Том — это его красный велосипед."
     ],
     [
      "может быть",
      "That {o:might} be Tom — I'm not sure.\nМожет, это Том — я не уверен."
     ],
     [
      "нет",
      "That {r:can't} be Tom — he's in London.\nЭто не может быть Том — он в Лондоне."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He mustn't be at home — the lights are off.",
    "good": "He can't be at home — the lights are off.",
    "why": "«Не может быть» — *can't*, а не mustn't."
   },
   {
    "bad": "She must to be tired.",
    "good": "She must be tired.",
    "why": "После must — без to."
   },
   {
    "bad": "He might is ill.",
    "good": "He might be ill.",
    "why": "После must / might / can't — *be*, а не is."
   }
  ],
  "remember": "Уверен, что да — {g:must be}. Не уверен — {o:may / might / could be}. Уверен, что нет — {r:can't be}.",
  "note": "Противоположность *must be* («точно да») — *can't be* («точно нет»), а не mustn't.",
  "examples": [
   {
    "en": "You've been revising all day. You must be exhausted.",
    "ru": "Ты весь день занимался. Ты, должно быть, без сил."
   },
   {
    "en": "Mr Hill isn't in his office. He might be in the staff room.",
    "ru": "Мистера Хилла нет в кабинете. Может быть, он в учительской."
   },
   {
    "en": "Ann can't be at school — it's Sunday!",
    "ru": "Энн не может быть в школе — сегодня воскресенье!"
   },
   {
    "en": "That could be the answer, but I'm not sure.",
    "ru": "Может, это и есть ответ, но я не уверен."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Насколько ты уверен?",
   "say": "Прочитай подсказку и реши, какое слово встанет в пропуск.",
   "hint": "Подсказка говорит «да» — must. Подсказки нет или ты не уверен — might. Подсказка говорит «нет» — can't.",
   "items": [
    {
     "cols": [
      "must — точно да",
      "might — может быть",
      "can't — точно нет"
     ],
     "why": "Уверены, что да, — must; не уверены — might; уверены, что нет, — can't.",
     "cards": [
      {
       "t": "She's wearing our school uniform. She ___ be a pupil here.",
       "c": 0,
       "why": "Форма нашей школы — почти точно ученица: *must*."
      },
      {
       "t": "His leg is in plaster. It ___ be broken.",
       "c": 0,
       "why": "Нога в гипсе — почти точно перелом: *must*."
      },
      {
       "t": "I don't know where Ben is. He ___ be in the gym.",
       "c": 1,
       "why": "«Не знаю» — не уверены: *might*."
      },
      {
       "t": "Nobody knows the date of the test. It ___ be on Monday.",
       "c": 1,
       "why": "Никто не знает — не уверены: *might*."
      },
      {
       "t": "The lights are off. They ___ be at home.",
       "c": 2,
       "why": "Свет выключен — почти точно их нет дома: *can't*."
      },
      {
       "t": "She's only five. She ___ be in Year 8.",
       "c": 2,
       "why": "Ей всего пять — точно не восьмиклассница: *can't*."
      }
     ],
     "retry": {
      "cols": [
       "must — точно да",
       "might — может быть",
       "can't — точно нет"
      ],
      "why": "Уверены, что да, — must; не уверены — might; уверены, что нет, — can't.",
      "cards": [
       {
        "t": "Jack's coat is wet. It ___ be raining.",
        "c": 0,
        "why": "Мокрая куртка — почти точно идёт дождь: *must*."
       },
       {
        "t": "Kate gets top marks in every test. She ___ be very clever.",
        "c": 0,
        "why": "Всегда лучшие оценки — почти точно умная: *must*."
       },
       {
        "t": "I'm not sure what's in the box. It ___ be a present.",
        "c": 1,
        "why": "«Не уверен» — *might*."
       },
       {
        "t": "Ask Lucy. She ___ know the answer, but I'm not sure.",
        "c": 1,
        "why": "«Не уверен» — *might*."
       },
       {
        "t": "Tom has just had a huge lunch. He ___ be hungry.",
        "c": 2,
        "why": "Только что плотно пообедал — почти точно не голоден: *can't*."
       },
       {
        "t": "The shop is dark and empty. It ___ be open.",
        "c": 2,
        "why": "Темно и пусто — почти точно закрыт: *can't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери вывод",
   "hint": "Уверен, что да — must. Не уверен — may / might / could. Уверен, что нет — can't (не mustn't).",
   "items": [
    {
     "q": "Jack has just run ten kilometres. He ___ be tired.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Пробежал 10 км — почти точно устал: *must*."
      },
      {
       "t": "can't",
       "why": "*can't* — «не может быть». Но после 10 км он наверняка устал: *must*."
      },
      {
       "t": "must to",
       "why": "После must не ставят to: must be."
      }
     ],
     "retry": {
      "q": "Emma is smiling from ear to ear. She ___ be very happy.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Улыбается до ушей — почти точно счастлива: *must*."
       },
       {
        "t": "can't",
        "why": "*can't* — «не может быть». Но она так улыбается — точно счастлива: *must*."
       },
       {
        "t": "must to",
        "why": "После must не ставят to: must be."
       }
      ]
     }
    },
    {
     "q": "Ann ___ be at school. It's Sunday!",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Воскресенье — точно не в школе: *can't*."
      },
      {
       "t": "must",
       "why": "*must* — «точно да». Но в воскресенье школа закрыта — *can't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
      }
     ],
     "retry": {
      "q": "That ___ be Mr Smith. He's on holiday in Spain.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Он в Испании — точно не он: *can't*."
       },
       {
        "t": "must",
        "why": "*must* — «точно да». Но он в Испании — *can't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
       }
      ]
     }
    },
    {
     "q": "I don't know where Tim is. He ___ be in the library.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "«Не знаю» — не уверены: *might*."
      },
      {
       "t": "must",
       "why": "*must* — почти точно. А говорящий не знает — *might*."
      },
      {
       "t": "can't",
       "why": "*can't* — «точно нет». А говорящий просто не знает — *might*."
      }
     ],
     "retry": {
      "q": "I'm not sure whose phone this is. It ___ be Sarah's.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "«Не уверен» — *could* (или may, might)."
       },
       {
        "t": "must",
        "why": "*must* — почти точно. А говорящий не уверен — *could*."
       },
       {
        "t": "can't",
        "why": "*can't* — «точно нет». А говорящий просто не уверен — *could*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чья это сумка?",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Есть доказательство — must. Точно нет — can't. Не уверены — might / may / could.",
   "items": [
    {
     "names": [
      "Amy",
      "Oliver"
     ],
     "scene": "После уроков Эми и Оливер нашли в классе чужую сумку.",
     "lines": [
      {
       "who": 0,
       "t": "Look! Someone has left a bag under the desk."
      },
      {
       "who": 1,
       "t": "It ___ be Kevin's. It's got his name on it.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "На сумке его имя — почти точно его: *must*."
        },
        {
         "t": "can't",
         "why": "*can't* — «не может быть». Но там же его имя — *must*."
        },
        {
         "t": "must to",
         "why": "После must не ставят to: must be."
        }
       ]
      },
      {
       "who": 0,
       "t": "But it ___ be Kevin's! He's in Spain on holiday this week.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Кевин в Испании — точно не его: *can't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
        },
        {
         "t": "must",
         "why": "Кевин в Испании — значит, сумка точно не его: *can't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, right. Then I'm not sure. It ___ be his brother's — he's in our school too.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "«Не уверен» — *might*."
        },
        {
         "t": "can't",
         "why": "*can't* — «точно нет». А Оливер просто не уверен — *might*."
        },
        {
         "t": "might to",
         "why": "После might не ставят to: might be."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's take it to the office. The secretary ___ know.",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Может, секретарь знает — не уверены: *may*."
        },
        {
         "t": "can't",
         "why": "*can't* — «точно нет». А Эми надеется, что секретарь знает, — *may*."
        }
       ]
      }
     ],
     "why": "Имя на сумке — must; Кевин в Испании — can't; не уверены — might, may.",
     "retry": {
      "names": [
       "Leo",
       "Grace"
      ],
      "scene": "Лео и Грейс слышат, что в музыкальном классе кто-то играет на пианино.",
      "lines": [
       {
        "who": 0,
        "t": "Listen! Someone is playing the piano in the music room."
       },
       {
        "who": 1,
        "t": "It ___ be Mrs Dean. She always plays at lunchtime.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Она всегда играет в обед — почти точно она: *must*."
         },
         {
          "t": "can't",
          "why": "*can't* — «не может быть». Но она всегда играет в это время — *must*."
         },
         {
          "t": "must to",
          "why": "После must не ставят to: must be."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, it ___ be Mrs Dean. I saw her leave school ten minutes ago.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Она ушла из школы — точно не она: *can't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
         },
         {
          "t": "must",
          "why": "Она ушла из школы — значит, точно не она: *can't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hmm, I don't know then. It ___ be one of the Year 11 students.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "«Не знаю» — не уверены: *might*."
         },
         {
          "t": "can't",
          "why": "*can't* — «точно нет». А Грейс просто не знает — *might*."
         },
         {
          "t": "might to",
          "why": "После might не ставят to: might be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's go and see. It ___ be someone new!",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Может, это кто-то новый — не уверены: *could*."
         },
         {
          "t": "can't",
          "why": "*can't* — «точно нет». А Лео как раз думает, что это возможно, — *could*."
         }
        ]
       }
      ],
      "why": "Она всегда играет — must; она ушла — can't; не уверены — might, could."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must, might или can't",
   "say": "Подсказка в скобках — по-русски. Если подходят несколько слов, засчитаем любое.",
   "hint": "«Должно быть, наверняка» — must. «Может быть» — may, might, could. «Не может быть» — can't или couldn't.",
   "items": [
    {
     "q": "You've worked all day. You ___ (наверняка) be exhausted.",
     "answers": [
      "must"
     ],
     "why": "«Наверняка» — уверены, что да: *must*.",
     "wrong": [
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "Это «может быть». А «наверняка» — *must*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После must не ставят to."
      }
     ],
     "other": "Нужно одно слово: «наверняка».",
     "retry": {
      "q": "Your dad works in Paris? That ___ (наверняка) be exciting!",
      "answers": [
       "must"
      ],
      "why": "«Наверняка» — уверены, что да: *must*.",
      "wrong": [
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "Это «может быть». А «наверняка» — *must*."
       },
       {
        "a": [
         "must to"
        ],
        "why": "После must не ставят to."
       }
      ],
      "other": "Нужно одно слово: «наверняка»."
     }
    },
    {
     "q": "Don't call Sam now. He ___ (может быть) be asleep.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "«Может быть» — не уверены: *might / may / could*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка». А тут «может быть» — might, may или could."
      },
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «не может быть». А тут «может быть» — might."
      }
     ],
     "other": "Нужно одно слово: «может быть».",
     "retry": {
      "q": "Ask Mrs Brown. She ___ (может быть) know where the key is.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "«Может быть» — не уверены: *might / may / could*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка». А тут «может быть» — might, may или could."
       },
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «не может быть». А тут «может быть» — might."
       }
      ],
      "other": "Нужно одно слово: «может быть»."
     }
    },
    {
     "q": "This ___ (не может быть) be your bag. Yours is blue!",
     "answers": [
      "can't",
      "cannot",
      "couldn't",
      "could not"
     ],
     "why": "«Не может быть» — *can't* (или couldn't).",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
      },
      {
       "a": [
        "might not",
        "may not"
       ],
       "why": "Это «может быть, нет» — не уверены. А тут уверены: *can't*."
      }
     ],
     "other": "Нужно «не может быть»: can't.",
     "retry": {
      "q": "He ___ (не может быть) be hungry. He's just had lunch.",
      "answers": [
       "can't",
       "cannot",
       "couldn't",
       "could not"
      ],
      "why": "«Не может быть» — *can't* (или couldn't).",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
       },
       {
        "a": [
         "might not",
         "may not"
        ],
        "why": "Это «может быть, нет» — не уверены. А тут уверены: *can't*."
       }
      ],
      "other": "Нужно «не может быть»: can't."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Детектив в школе",
   "hint": "Не уверен — may, might, could. must и can't — это когда говорящий уверен.",
   "items": [
    {
     "task": "Нажми на все слова, которыми детектив говорит «может быть» (он не уверен).",
     "text": "Someone has taken the school trophy. The thief must know the school very well. It can't be Ben — he was ill all week. It might be Mark, or it could be his friend Jo. The trophy may still be in the school.",
     "ok": [
      25,
      30,
      37
     ],
     "notes": {
      "8": "*must* — детектив уверен, что да. Это не «может быть».",
      "15": "*can't* — детектив уверен, что нет. Это не «может быть»."
     },
     "why": "«Может быть» — might, could, may. must и can't — уверенность.",
     "retry": {
      "task": "Нажми на все слова, которыми детектив говорит «может быть» (она не уверена).",
      "text": "The window in the science lab is broken. The ball on the floor must be from the football pitch. It can't be the cleaner — she doesn't play football. It could be one of the Year 9 boys. Their coach might know, and the PE teacher may know too.",
      "ok": [
       30,
       40,
       46
      ],
      "notes": {
       "13": "*must* — детектив уверена, что да. Это не «может быть».",
       "20": "*can't* — детектив уверена, что нет. Это не «может быть»."
      },
      "why": "«Может быть» — could, might, may. must и can't — уверенность."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "I'm sure … is → must be. I'm sure … isn't → can't be. После must и can't — be.",
   "items": [
    {
     "src": "I'm sure he is at home.",
     "task": "Начни с He …, используй must.",
     "answers": [
      "He must be at home."
     ],
     "why": "«Уверен, что да» — *must be*.",
     "wrong": [
      {
       "a": [
        "He must is at home."
       ],
       "why": "После must — *be*, а не is."
      },
      {
       "a": [
        "He must to be at home."
       ],
       "why": "После must — без to."
      }
     ],
     "other": "Начни так: He must be …",
     "retry": {
      "src": "I'm sure she is very busy.",
      "task": "Начни с She …, используй must.",
      "answers": [
       "She must be very busy."
      ],
      "why": "«Уверен, что да» — *must be*.",
      "wrong": [
       {
        "a": [
         "She must is very busy."
        ],
        "why": "После must — *be*, а не is."
       },
       {
        "a": [
         "She must to be very busy."
        ],
        "why": "После must — без to."
       }
      ],
      "other": "Начни так: She must be …"
     }
    },
    {
     "src": "I'm sure it isn't true.",
     "task": "Начни с It …, используй can't.",
     "answers": [
      "It can't be true.",
      "It cannot be true.",
      "It couldn't be true."
     ],
     "why": "«Уверен, что нет» — *can't be*.",
     "wrong": [
      {
       "a": [
        "It mustn't be true."
       ],
       "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
      },
      {
       "a": [
        "It can't is true."
       ],
       "why": "После can't — *be*, а не is."
      }
     ],
     "other": "Начни так: It can't be …",
     "retry": {
      "src": "I'm sure they aren't at school.",
      "task": "Начни с They …, используй can't.",
      "answers": [
       "They can't be at school.",
       "They cannot be at school.",
       "They couldn't be at school."
      ],
      "why": "«Уверен, что нет» — *can't be*.",
      "wrong": [
       {
        "a": [
         "They mustn't be at school."
        ],
        "why": "*mustn't* — «нельзя». «Не может быть» — *can't*."
       },
       {
        "a": [
         "They can't are at school."
        ],
        "why": "После can't — *be*, а не are."
       }
      ],
      "other": "Начни так: They can't be …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подсказка и вывод",
   "say": "Соедини подсказку с выводом.",
   "hint": "Подумай, что можно понять по каждой подсказке.",
   "items": [
    {
     "pairs": [
      {
       "l": "Everyone outside is wearing a hat and scarf.",
       "r": "It must be cold.",
       "why": "Все в шапках и шарфах — наверняка холодно."
      },
      {
       "l": "The shop's lights are off.",
       "r": "It can't be open.",
       "why": "Свет выключен — точно не открыт."
      },
      {
       "l": "I don't know where Kate is.",
       "r": "She might be at the gym.",
       "why": "Не знаю — может быть, в спортзале."
      },
      {
       "l": "Sue speaks five languages.",
       "r": "She must be very clever.",
       "why": "Говорит на пяти языках — наверняка очень умная."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Lisa is yawning.",
        "r": "She must be tired.",
        "why": "Зевает — наверняка устала."
       },
       {
        "l": "Max has just eaten two pizzas.",
        "r": "He can't be hungry.",
        "why": "Съел две пиццы — точно не голоден."
       },
       {
        "l": "I'm not sure whose pen this is.",
        "r": "It could be Sam's.",
        "why": "Не уверен — может быть, ручка Сэма."
       },
       {
        "l": "The phone is ringing. Dad sometimes calls at this time.",
        "r": "It might be Dad.",
        "why": "Папа иногда звонит в это время — может быть, это он (но не точно)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "«Не может быть» — can't, не mustn't. После must / might / can't — be, без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "must be — да; might be — может быть; can't be — нет.",
     "rows": [
      {
       "s": "You must be very proud of your son.",
       "ok": true,
       "why": "*must be* — «наверняка». Верно.",
       "brief": "must be — верно."
      },
      {
       "s": "It mustn't be true!",
       "ok": false,
       "why": "«Не может быть» — *can't*: It can't be true!",
       "brief": "Нужно can't."
      },
      {
       "s": "She might be in the canteen.",
       "ok": true,
       "why": "*might be* — «может быть». Верно.",
       "brief": "might be — верно."
      },
      {
       "s": "He must to be at home.",
       "ok": false,
       "why": "После must — без to: He must be at home.",
       "brief": "Нужно must be."
      },
      {
       "s": "They can't be hungry — they've just had lunch.",
       "ok": true,
       "why": "*can't be* — «не может быть». Верно.",
       "brief": "can't be — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "must be — да; might be — может быть; can't be — нет.",
      "rows": [
       {
        "s": "That must be Jake's brother.",
        "ok": true,
        "why": "*must be* — «наверняка». Верно.",
        "brief": "must be — верно."
       },
       {
        "s": "This mustn't be the right answer.",
        "ok": false,
        "why": "«Не может быть» — *can't*: This can't be the right answer.",
        "brief": "Нужно can't."
       },
       {
        "s": "Our teacher could be ill.",
        "ok": true,
        "why": "*could be* — «может быть». Верно.",
        "brief": "could be — верно."
       },
       {
        "s": "She might is at the library.",
        "ok": false,
        "why": "После might — *be*: She might be at the library.",
        "brief": "Нужно might be."
       },
       {
        "s": "You can't be serious!",
        "ok": true,
        "why": "*can't be* — «не может быть». Верно.",
        "brief": "can't be — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "must и can't — уверенность. may, might, could — «может быть».",
   "items": [
    {
     "q": "В трёх предложениях говорящий не уверен, а в одном — уверен. Какое лишнее?",
     "why": "might, may, could — не уверены; must — уверены.",
     "cards": [
      {
       "t": "He must be at home.",
       "ok": true,
       "why": "*must* — уверен, что да. В остальных — «может быть»."
      },
      {
       "t": "He might be at home.",
       "why": "*might* — «может быть»: не уверен."
      },
      {
       "t": "He may be at home.",
       "why": "*may* — «может быть»: не уверен."
      },
      {
       "t": "He could be at home.",
       "why": "*could* — «может быть»: не уверен."
      }
     ],
     "retry": {
      "q": "В трёх предложениях говорящий не уверен, а в одном — уверен, что нет. Какое лишнее?",
      "why": "might, may, could — не уверены; can't — уверены, что нет.",
      "cards": [
       {
        "t": "It can't be Anna.",
        "ok": true,
        "why": "*can't* — уверен, что нет. В остальных — «может быть»."
       },
       {
        "t": "It might be Anna.",
        "why": "*might* — «может быть»: не уверен."
       },
       {
        "t": "It could be Anna.",
        "why": "*could* — «может быть»: не уверен."
       },
       {
        "t": "It may be Anna.",
        "why": "*may* — «может быть»: не уверен."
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
   "hint": "«Не может быть» — can't. После must / might / can't — be.",
   "items": [
    {
     "s": "He mustn't be at home — his bike isn't here.",
     "bad": 1,
     "fix": [
      "can't",
      "cannot",
      "couldn't"
     ],
     "why": "«Не может быть» — *can't*, а не mustn't.",
     "wrong": [
      {
       "a": [
        "mightn't",
        "might not"
       ],
       "why": "Это «может быть, нет». А тут уверены — *can't*."
      }
     ],
     "retry": {
      "s": "That mustn't be Lucy — Lucy is in hospital.",
      "bad": 1,
      "fix": [
       "can't",
       "cannot",
       "couldn't"
      ],
      "why": "«Не может быть» — *can't*, а не mustn't.",
      "wrong": [
       {
        "a": [
         "mightn't",
         "might not"
        ],
        "why": "Это «может быть, нет». А тут уверены — *can't*."
       }
      ]
     }
    },
    {
     "s": "Kate has got the best marks. She must is very happy.",
     "bad": 8,
     "fix": [
      "be"
     ],
     "why": "После must — *be*.",
     "wrong": [
      {
       "a": [
        "being",
        "to be"
       ],
       "why": "После must — просто *be*."
      }
     ],
     "retry": {
      "s": "Look at all those books! Mr Grey might is a writer.",
      "bad": 8,
      "fix": [
       "be"
      ],
      "why": "После might — *be*.",
      "wrong": [
       {
        "a": [
         "being",
         "to be"
        ],
        "why": "После might — просто *be*."
       }
      ]
     }
    }
   ]
  }
 ]
};
