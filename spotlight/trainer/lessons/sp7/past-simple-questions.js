/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-simple-questions",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "Past Simple",
 "title": "Past Simple: вопросы и краткие ответы (Did you…? Yes, I did.)",
 "memo": {
  "rule": "Вопрос о прошлом с обычным глаголом (не was/were) начинаем с {p:Did}. Глагол после него — *в начальной форме*. Коротко отвечаем: Yes, I {g:did}. / No, I {r:didn't}.",
  "table": {
   "head": [
    "",
    "Вопрос",
    "Краткий ответ"
   ],
   "rows": [
    [
     "*правильный* глагол",
     "{p:Did} you {b:watch} the film?\nТы смотрел фильм?",
     "Yes, I {g:did}.\nДа.\nNo, I {r:didn't}.\nНет."
    ],
    [
     "*неправильный* глагол",
     "{p:Did} she {b:go} to the library?\nОна ходила в библиотеку?",
     "Yes, she {g:did}.\nNo, she {r:didn't}."
    ],
    [
     "для всех:\nI, you, he, she, it, we, they",
     "{p:Did} they {b:find} the key?\nОни нашли ключ?",
     "Yes, they {g:did}.\nNo, they {r:didn't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как из рассказа сделать вопрос",
    "head": [
     "Рассказ",
     "Вопрос"
    ],
    "rows": [
     [
      "They play{o:ed} chess.\nОни играли в шахматы.",
      "{p:Did} they {b:play} chess?\nОни играли в шахматы?"
     ],
     [
      "He {o:went} out.\nОн вышел.",
      "{p:Did} he {b:go} out?\nОн выходил?"
     ],
     [
      "Ann {o:wrote} a story.\nАнна написала рассказ.",
      "{p:Did} Ann {b:write} a story?\nАнна написала рассказ?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Did you watched TV?",
    "good": "Did you watch TV?",
    "why": "После Did — без -ed."
   },
   {
    "bad": "Did she went home?",
    "good": "Did she go home?",
    "why": "После Did — начальная форма: go."
   },
   {
    "bad": "Did you like it? — Yes, I do.",
    "good": "Did you like it? — Yes, I did.",
    "why": "Спросили с did — отвечаем с did."
   }
  ],
  "remember": "{p:Did} уже показывает прошлое, поэтому глагол — *в начальной форме*: Did you {b:play}? Did you {b:go}?",
  "note": "В кратком ответе повторяем did, а не сам глагол. Имя меняем на he, she, it, they: Did *Tom* call? — Yes, *he* did.",
  "examples": [
   {
    "en": "Did you read the story about King Arthur? — Yes, I did.",
    "ru": "Ты читал историю о короле Артуре? — Да."
   },
   {
    "en": "Did Alice follow the White Rabbit? — Yes, she did.",
    "ru": "Алиса пошла за Белым Кроликом? — Да."
   },
   {
    "en": "Did they find the treasure? — No, they didn't.",
    "ru": "Они нашли сокровище? — Нет."
   },
   {
    "en": "Did your dad enjoy the film? — No, he didn't.",
    "ru": "Твоему папе понравился фильм? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "say": "Соедини вопрос с ответом. Смотри, кто в вопросе.",
   "hint": "Кто в вопросе? Мужчина или мальчик — he, женщина или девочка — she, предмет — it, несколько — they. На «you?» отвечаешь про себя: I.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did Tom call you?",
       "r": "Yes, he did.",
       "why": "Tom — он: *he*."
      },
      {
       "l": "Did Ann and Kate come?",
       "r": "No, they didn't.",
       "why": "Ann and Kate — они: *they*."
      },
      {
       "l": "Did you like the book?",
       "r": "Yes, I did.",
       "why": "Спросили «ты?» — отвечаю «я»: *I*."
      },
      {
       "l": "Did the film start on time?",
       "r": "No, it didn't.",
       "why": "The film — предмет: *it*."
      },
      {
       "l": "Did Mum make the cake?",
       "r": "Yes, she did.",
       "why": "Mum — она: *she*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did Grandad tell you a story?",
        "r": "Yes, he did.",
        "why": "Grandad — он: *he*."
       },
       {
        "l": "Did the twins win the race?",
        "r": "No, they didn't.",
        "why": "The twins — они: *they*."
       },
       {
        "l": "Did you finish your project?",
        "r": "Yes, I did.",
        "why": "Спросили «ты?» — отвечаю «я»: *I*."
       },
       {
        "l": "Did the bus arrive late?",
        "r": "No, it didn't.",
        "why": "The bus — он (предмет): *it*."
       },
       {
        "l": "Did your aunt send a card?",
        "r": "Yes, she did.",
        "why": "Your aunt — она: *she*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Вопрос о прошлом — Did. После него глагол в начальной форме. В ответе — did / didn't.",
   "items": [
    {
     "q": "___ you see the fireworks last night?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом (last night) — *Did*."
      },
      {
       "t": "Do",
       "why": "Do — для настоящего. last night — прошлое: *Did*."
      },
      {
       "t": "Were",
       "why": "С глаголом see вопрос строится с did: *Did* you see…?"
      }
     ],
     "retry": {
      "q": "___ your sister go to the concert yesterday?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "Вопрос о прошлом (yesterday) — *Did*."
       },
       {
        "t": "Does",
        "why": "Does — для настоящего. yesterday — прошлое: *Did*."
       },
       {
        "t": "Was",
        "why": "С глаголом go вопрос строится с did: *Did* your sister go…?"
       }
      ]
     }
    },
    {
     "q": "Did Ben ___ his homework yesterday?",
     "opts": [
      {
       "t": "do",
       "ok": true,
       "why": "После Did — начальная форма: *do*."
      },
      {
       "t": "did",
       "why": "did уже стоит в начале. Второй раз не нужно — *do*."
      },
      {
       "t": "does",
       "why": "После Did — только начальная форма: *do*."
      }
     ],
     "retry": {
      "q": "Did you ___ any photos on your holiday?",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "После Did — начальная форма: *take*."
       },
       {
        "t": "took",
        "why": "took — прошедшая форма, а прошлое уже показывает Did. Нужно *take*."
       },
       {
        "t": "takes",
        "why": "После Did — только начальная форма: *take*."
       }
      ]
     }
    },
    {
     "q": "Did they ___ the museum last week?",
     "opts": [
      {
       "t": "visit",
       "ok": true,
       "why": "После Did — начальная форма, без -ed: *visit*."
      },
      {
       "t": "visited",
       "why": "После Did глагол без -ed: *visit*."
      },
      {
       "t": "visits",
       "why": "После Did — только начальная форма: *visit*."
      }
     ],
     "retry": {
      "q": "Did the children ___ the show?",
      "opts": [
       {
        "t": "enjoy",
        "ok": true,
        "why": "После Did — начальная форма, без -ed: *enjoy*."
       },
       {
        "t": "enjoyed",
        "why": "После Did глагол без -ed: *enjoy*."
       },
       {
        "t": "enjoys",
        "why": "После Did — только начальная форма: *enjoy*."
       }
      ]
     }
    },
    {
     "q": "Did your sister like the film? — Yes, she ___.",
     "opts": [
      {
       "t": "did",
       "ok": true,
       "why": "Спросили с did — отвечаем *did*."
      },
      {
       "t": "liked",
       "why": "В кратком ответе не повторяем глагол — только *did*."
      },
      {
       "t": "does",
       "why": "does — настоящее время. Вопрос о прошлом: *did*."
      }
     ],
     "retry": {
      "q": "Did Peter win the game? — No, he ___.",
      "opts": [
       {
        "t": "didn't",
        "ok": true,
        "why": "Спросили с did — отвечаем *didn't*."
       },
       {
        "t": "doesn't",
        "why": "doesn't — настоящее время. Вопрос о прошлом: *didn't*."
       },
       {
        "t": "wasn't",
        "why": "Спросили с did — и отвечаем с did: *didn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос",
   "say": "Преврати предложение в вопрос.",
   "hint": "Поставь Did в начало, а глагол верни в начальную форму: found → find, played → play.",
   "items": [
    {
     "src": "Jack found a map in the attic.",
     "task": "Задай вопрос.",
     "answers": [
      "Did Jack find a map in the attic?"
     ],
     "why": "Did в начало, found → *find*.",
     "wrong": [
      {
       "a": [
        "Did Jack found a map in the attic?"
       ],
       "why": "found — прошедшая форма. После Did — *find*."
      },
      {
       "a": [
        "Does Jack find a map in the attic?"
       ],
       "why": "Does — настоящее время. Нужно *Did*."
      }
     ],
     "other": "Начни так: Did Jack …",
     "retry": {
      "src": "The girls laughed at the joke.",
      "task": "Задай вопрос.",
      "answers": [
       "Did the girls laugh at the joke?"
      ],
      "why": "Did в начало, laughed → *laugh*.",
      "wrong": [
       {
        "a": [
         "Did the girls laughed at the joke?"
        ],
        "why": "После Did глагол без -ed: *laugh*."
       }
      ],
      "other": "Начни так: Did the girls …"
     }
    },
    {
     "src": "You stayed at a hotel.",
     "task": "Задай вопрос.",
     "answers": [
      "Did you stay at a hotel?"
     ],
     "why": "Did в начало, stayed → *stay*.",
     "wrong": [
      {
       "a": [
        "Did you stayed at a hotel?"
       ],
       "why": "После Did глагол без -ed: *stay*."
      },
      {
       "a": [
        "Do you stay at a hotel?"
       ],
       "why": "Do — настоящее время. Нужно *Did*."
      }
     ],
     "other": "Начни так: Did you …",
     "retry": {
      "src": "You missed the bus.",
      "task": "Задай вопрос.",
      "answers": [
       "Did you miss the bus?"
      ],
      "why": "Did в начало, missed → *miss*.",
      "wrong": [
       {
        "a": [
         "Did you missed the bus?"
        ],
        "why": "После Did глагол без -ed: *miss*."
       },
       {
        "a": [
         "Do you miss the bus?"
        ],
        "why": "Do — настоящее время. Нужно *Did*."
       }
      ],
      "other": "Начни так: Did you …"
     }
    },
    {
     "src": "Emma bought a new book.",
     "task": "Задай вопрос.",
     "answers": [
      "Did Emma buy a new book?"
     ],
     "why": "Did в начало, bought → *buy*.",
     "wrong": [
      {
       "a": [
        "Did Emma bought a new book?"
       ],
       "why": "bought — прошедшая форма. После Did — *buy*."
      }
     ],
     "other": "Начни так: Did Emma …",
     "retry": {
      "src": "Sam told you the news.",
      "task": "Задай вопрос.",
      "answers": [
       "Did Sam tell you the news?"
      ],
      "why": "Did в начало, told → *tell*.",
      "wrong": [
       {
        "a": [
         "Did Sam told you the news?"
        ],
        "why": "told — прошедшая форма. После Did — *tell*."
       }
      ],
      "other": "Начни так: Did Sam …"
     }
    },
    {
     "src": "The knight saw the dragon.",
     "task": "Задай вопрос.",
     "answers": [
      "Did the knight see the dragon?"
     ],
     "why": "Did в начало, saw → *see*.",
     "wrong": [
      {
       "a": [
        "Did the knight saw the dragon?"
       ],
       "why": "saw — прошедшая форма. После Did — *see*."
      },
      {
       "a": [
        "Was the knight see the dragon?"
       ],
       "why": "С глаголом see вопрос строится с Did: *Did the knight see…?*"
      }
     ],
     "other": "Начни так: Did the knight …",
     "retry": {
      "src": "The prince met Cinderella at the ball.",
      "task": "Задай вопрос.",
      "answers": [
       "Did the prince meet Cinderella at the ball?"
      ],
      "why": "Did в начало, met → *meet*.",
      "wrong": [
       {
        "a": [
         "Did the prince met Cinderella at the ball?"
        ],
        "why": "met — прошедшая форма. После Did — *meet*."
       }
      ],
      "other": "Начни так: Did the prince …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Допрос свидетеля",
   "hint": "Вопрос — Did + начальная форма. Краткий ответ — Yes, I did. / No, I didn't.",
   "items": [
    {
     "names": [
      "Inspector Grey",
      "Mrs Hill"
     ],
     "scene": "Из городского музея пропала старинная книга сказок. Инспектор Грей расспрашивает смотрительницу миссис Хилл.",
     "lines": [
      {
       "who": 0,
       "t": "___ you lock the door last night?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о прошлом (last night) — *Did*."
        },
        {
         "t": "Do",
         "why": "Do — для настоящего. Нужно *Did*."
        },
        {
         "t": "Were",
         "why": "С глаголом lock вопрос строится с did: *Did* you lock…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I always lock it at six.",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Краткий ответ на вопрос с did: Yes, I *did*."
        },
        {
         "t": "locked",
         "why": "В кратком ответе не повторяем глагол — только *did*."
        },
        {
         "t": "do",
         "why": "Вопрос был о прошлом: Yes, I *did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you ___ anyone near the museum?",
       "opts": [
        {
         "t": "see",
         "ok": true,
         "why": "После Did — начальная форма *see*."
        },
        {
         "t": "saw",
         "why": "saw — прошедшая форма. После Did — *see*."
        },
        {
         "t": "seen",
         "why": "После Did — начальная форма *see*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. But I heard a car.",
       "opts": [
        {
         "t": "didn't",
         "ok": true,
         "why": "Краткий ответ «нет»: No, I *didn't*."
        },
        {
         "t": "don't",
         "why": "Вопрос был о прошлом: No, I *didn't*."
        },
        {
         "t": "wasn't",
         "why": "Спросили с did — отвечаем *didn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did the car ___ fast?",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После Did — начальная форма *go*."
        },
        {
         "t": "went",
         "why": "went — прошедшая форма. После Did — *go*."
        },
        {
         "t": "goes",
         "why": "После Did — только начальная форма *go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it did! Very fast."
      },
      {
       "who": 0,
       "t": "Thank you, Mrs Hill. That's very helpful."
      }
     ],
     "why": "Вопрос о прошлом — Did + начальная форма (lock, see, go). Краткий ответ — Yes, I did. / No, I didn't.",
     "retry": {
      "names": [
       "Nick",
       "Ella"
      ],
      "scene": "Элла вернулась из летнего лагеря. Ник расспрашивает её.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Ella! ___ you have a good time at camp?",
        "opts": [
         {
          "t": "Did",
          "ok": true,
          "why": "Вопрос о прошлом — *Did*."
         },
         {
          "t": "Do",
          "why": "Do — для настоящего. Лагерь уже закончился: *Did*."
         },
         {
          "t": "Were",
          "why": "С глаголом have вопрос строится с did: *Did* you have…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___! It was great.",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Краткий ответ: Yes, I *did*."
         },
         {
          "t": "had",
          "why": "В кратком ответе не повторяем глагол — только *did*."
         },
         {
          "t": "do",
          "why": "Вопрос был о прошлом: Yes, I *did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you ___ in the lake?",
        "opts": [
         {
          "t": "swim",
          "ok": true,
          "why": "После Did — начальная форма *swim*."
         },
         {
          "t": "swam",
          "why": "swam — прошедшая форма. После Did — *swim*."
         },
         {
          "t": "swims",
          "why": "После Did — только начальная форма *swim*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___. The water was too cold!",
        "opts": [
         {
          "t": "didn't",
          "ok": true,
          "why": "Краткий ответ «нет»: No, I *didn't*."
         },
         {
          "t": "don't",
          "why": "Вопрос был о прошлом: No, I *didn't*."
         },
         {
          "t": "wasn't",
          "why": "Спросили с did — отвечаем *didn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did your brother ___ with you?",
        "opts": [
         {
          "t": "go",
          "ok": true,
          "why": "После Did — начальная форма *go*."
         },
         {
          "t": "went",
          "why": "went — прошедшая форма. После Did — *go*."
         },
         {
          "t": "goes",
          "why": "После Did — только начальная форма *go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, he did. He loved it!"
       }
      ],
      "why": "Вопрос о прошлом — Did + начальная форма (have, swim, go). Краткий ответ — Yes, I did. / No, I didn't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши краткий ответ",
   "say": "Впиши недостающие слова краткого ответа.",
   "hint": "Yes, … did. / No, … didn't. Имя замени на he, she, it или they.",
   "items": [
    {
     "q": "Did Alice fall down the rabbit hole? — Yes, she ___.",
     "answers": [
      "did"
     ],
     "why": "Краткий ответ «да»: Yes, she *did*.",
     "wrong": [
      {
       "a": [
        "fell",
        "fall"
       ],
       "why": "В кратком ответе не повторяем глагол — только *did*."
      },
      {
       "a": [
        "does",
        "was"
       ],
       "why": "Спросили с did — отвечаем *did*."
      }
     ],
     "other": "Повтори слово, с которого начинается вопрос.",
     "retry": {
      "q": "Did Robin Hood live in Sherwood Forest? — Yes, he ___.",
      "answers": [
       "did"
      ],
      "why": "Краткий ответ «да»: Yes, he *did*.",
      "wrong": [
       {
        "a": [
         "lived",
         "live"
        ],
        "why": "В кратком ответе не повторяем глагол — только *did*."
       },
       {
        "a": [
         "does",
         "was"
        ],
        "why": "Спросили с did — отвечаем *did*."
       }
      ],
      "other": "Повтори слово, с которого начинается вопрос."
     }
    },
    {
     "q": "Did the children like the play? — No, ___.",
     "answers": [
      "they didn't",
      "they did not"
     ],
     "why": "The children — они: No, *they didn't*.",
     "wrong": [
      {
       "a": [
        "they don't",
        "they do not"
       ],
       "why": "Вопрос о прошлом: *they didn't*."
      },
      {
       "a": [
        "she didn't",
        "he didn't",
        "it didn't"
       ],
       "why": "The children — это они: *they* didn't."
      },
      {
       "a": [
        "didn't"
       ],
       "why": "Нужно ещё местоимение: No, *they didn't*."
      }
     ],
     "other": "Напиши местоимение и didn't.",
     "retry": {
      "q": "Did your parents watch the match? — No, ___.",
      "answers": [
       "they didn't",
       "they did not"
      ],
      "why": "Your parents — они: No, *they didn't*.",
      "wrong": [
       {
        "a": [
         "they don't",
         "they do not"
        ],
        "why": "Вопрос о прошлом: *they didn't*."
       },
       {
        "a": [
         "she didn't",
         "he didn't",
         "it didn't"
        ],
        "why": "Your parents — это они: *they* didn't."
       },
       {
        "a": [
         "didn't"
        ],
        "why": "Нужно ещё местоимение: No, *they didn't*."
       }
      ],
      "other": "Напиши местоимение и didn't."
     }
    },
    {
     "q": "Did the cake taste good? — Yes, ___.",
     "answers": [
      "it did"
     ],
     "why": "The cake — оно (предмет): Yes, *it did*.",
     "wrong": [
      {
       "a": [
        "she did",
        "he did",
        "they did"
       ],
       "why": "Торт — предмет, поэтому *it* did."
      },
      {
       "a": [
        "it does",
        "it was"
       ],
       "why": "Спросили с did — отвечаем *it did*."
      },
      {
       "a": [
        "did"
       ],
       "why": "Нужно ещё местоимение: Yes, *it did*."
      }
     ],
     "other": "Напиши местоимение и did.",
     "retry": {
      "q": "Did the film end well? — Yes, ___.",
      "answers": [
       "it did"
      ],
      "why": "The film — предмет: Yes, *it did*.",
      "wrong": [
       {
        "a": [
         "she did",
         "he did",
         "they did"
        ],
        "why": "Фильм — не человек, поэтому *it* did."
       },
       {
        "a": [
         "it does",
         "it was"
        ],
        "why": "Спросили с did — отвечаем *it did*."
       },
       {
        "a": [
         "did"
        ],
        "why": "Нужно ещё местоимение: Yes, *it did*."
       }
      ],
      "other": "Напиши местоимение и did."
     }
    },
    {
     "q": "Did you remember your keys? — No, ___. Oh no!",
     "answers": [
      "I didn't",
      "I did not"
     ],
     "why": "Спросили «ты?» — отвечаю «я»: No, *I didn't*.",
     "wrong": [
      {
       "a": [
        "you didn't",
        "you did not"
       ],
       "why": "Отвечаешь про себя: No, *I* didn't."
      },
      {
       "a": [
        "I don't",
        "I do not"
       ],
       "why": "Вопрос о прошлом: *I didn't*."
      },
      {
       "a": [
        "didn't"
       ],
       "why": "Нужно ещё местоимение: No, *I didn't*."
      }
     ],
     "other": "Напиши местоимение и didn't.",
     "retry": {
      "q": "Did you feed the cat this morning? — No, ___. Sorry!",
      "answers": [
       "I didn't",
       "I did not"
      ],
      "why": "Спросили «ты?» — отвечаю «я»: No, *I didn't*.",
      "wrong": [
       {
        "a": [
         "you didn't",
         "you did not"
        ],
        "why": "Отвечаешь про себя: No, *I* didn't."
       },
       {
        "a": [
         "I don't",
         "I do not"
        ],
        "why": "Вопрос о прошлом: *I didn't*."
       },
       {
        "a": [
         "didn't"
        ],
        "why": "Нужно ещё местоимение: No, *I didn't*."
       }
      ],
      "other": "Напиши местоимение и didn't."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Вопросы по сказке",
   "hint": "В каждом вопросе посмотри на глагол после Did: он должен быть в начальной форме.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят в неправильной форме.",
     "text": "Did Jack climbed the beanstalk? Did he find a goose? Did the giant saw him? Did Jack run home? Did his mother sold the cow?",
     "ok": [
      2,
      13,
      22
     ],
     "notes": {
      "2": "Ошибка: после Did глагол без -ed — Did Jack *climb*…?",
      "13": "Ошибка: после Did — начальная форма: Did the giant *see* him?",
      "22": "Ошибка: после Did — начальная форма: Did his mother *sell*…?",
      "7": "Здесь верно: Did he *find* — начальная форма.",
      "17": "Здесь верно: Did Jack *run* — начальная форма."
     },
     "why": "После Did — только начальная форма: Did Jack climb, Did the giant see, Did his mother sell.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят в неправильной форме.",
      "text": "Did Cinderella go to the ball? Did she danced with the prince? Did she lost her shoe? Did the prince find her? Did they lived happily ever after?",
      "ok": [
       8,
       14,
       24
      ],
      "notes": {
       "8": "Ошибка: после Did глагол без -ed — Did she *dance*…?",
       "14": "Ошибка: после Did — начальная форма: Did she *lose*…?",
       "24": "Ошибка: после Did глагол без -ed — Did they *live*…?",
       "2": "Здесь верно: Did Cinderella *go* — начальная форма.",
       "20": "Здесь верно: Did the prince *find* — начальная форма."
      },
      "why": "После Did — только начальная форма: Did she dance, Did she lose, Did they live."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь три вещи: стоит ли Did, в начальной ли форме глагол, есть ли did/didn't в ответе.",
   "items": [
    {
     "s": "Did you saw the ghost?",
     "bad": 2,
     "fix": [
      "see"
     ],
     "why": "После Did — начальная форма: *see*.",
     "wrong": [
      {
       "a": [
        "seen",
        "sees"
       ],
       "why": "После Did — только начальная форма: *see*."
      }
     ],
     "retry": {
      "s": "Did Kate wrote this poem?",
      "bad": 2,
      "fix": [
       "write"
      ],
      "why": "После Did — начальная форма: *write*.",
      "wrong": [
       {
        "a": [
         "written",
         "writes"
        ],
        "why": "После Did — только начальная форма: *write*."
       }
      ]
     }
    },
    {
     "s": "Do you visit Granny last Sunday?",
     "bad": 0,
     "fix": [
      "Did"
     ],
     "why": "last Sunday — прошлое: *Did*.",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "Does — тоже настоящее время. Нужно *Did*."
      }
     ],
     "retry": {
      "s": "Does Mark phone you yesterday?",
      "bad": 0,
      "fix": [
       "Did"
      ],
      "why": "yesterday — прошлое: *Did*.",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "Do — тоже настоящее время. Нужно *Did*."
       }
      ]
     }
    },
    {
     "s": "Did he like the film? — No, he doesn't.",
     "bad": 8,
     "fix": [
      "didn't",
      "did not"
     ],
     "why": "Спросили с did — отвечаем *didn't*.",
     "wrong": [
      {
       "a": [
        "don't",
        "wasn't"
       ],
       "why": "Спросили с did — отвечаем *didn't*."
      }
     ],
     "retry": {
      "s": "Did you enjoy the trip? — Yes, I do.",
      "bad": 8,
      "fix": [
       "did"
      ],
      "why": "Спросили с did — отвечаем *did*.",
      "wrong": [
       {
        "a": [
         "was",
         "enjoyed"
        ],
        "why": "Спросили с did — отвечаем *did*."
       }
      ]
     }
    },
    {
     "s": "Did they arrived on time?",
     "bad": 2,
     "fix": [
      "arrive"
     ],
     "why": "После Did глагол без -ed: *arrive*.",
     "wrong": [
      {
       "a": [
        "arrives"
       ],
       "why": "После Did — только начальная форма: *arrive*."
      }
     ],
     "retry": {
      "s": "Did your dog barked all night?",
      "bad": 3,
      "fix": [
       "bark"
      ],
      "why": "После Did глагол без -ed: *bark*.",
      "wrong": [
       {
        "a": [
         "barks"
        ],
        "why": "После Did — только начальная форма: *bark*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "Порядок: Did + кто + глагол в начальной форме + остальное + ?",
   "items": [
    {
     "ru": "Ты прочитал эту сказку?",
     "words": [
      "did",
      "you",
      "read",
      "this",
      "fairy",
      "tale"
     ],
     "answer": "Did you read this fairy tale?",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "do — для настоящего. Вопрос о прошлом начинается с *Did*."
     },
     "why": "Did + you + начальная форма *read*.",
     "wrong": [
      {
       "a": "you did read this fairy tale",
       "why": "Did ставится в самое начало вопроса: Did you read…?"
      }
     ],
     "other": "Начни с Did you …",
     "retry": {
      "ru": "Ты видел этот мультфильм?",
      "words": [
       "did",
       "you",
       "see",
       "this",
       "cartoon"
      ],
      "answer": "Did you see this cartoon?",
      "extra": [
       "saw"
      ],
      "extraWhy": {
       "saw": "saw — прошедшая форма. После Did — *see*."
      },
      "why": "Did + you + начальная форма *see*.",
      "wrong": [
       {
        "a": "you did see this cartoon",
        "why": "Did ставится в самое начало вопроса: Did you see…?"
       }
      ],
      "other": "Начни с Did you …"
     }
    },
    {
     "ru": "Твой брат вчера ходил в бассейн?",
     "words": [
      "did",
      "your",
      "brother",
      "go",
      "to",
      "the",
      "pool",
      "yesterday"
     ],
     "answer": "Did your brother go to the pool yesterday?",
     "extra": [
      "went"
     ],
     "extraWhy": {
      "went": "went — прошедшая форма. После Did — *go*."
     },
     "why": "Did + your brother + начальная форма *go*.",
     "wrong": [
      {
       "a": "did go your brother to the pool yesterday",
       "why": "После Did сначала кто (your brother), потом глагол (go)."
      }
     ],
     "other": "Начни с Did your brother …",
     "retry": {
      "ru": "Твоя мама вчера пекла пирог?",
      "words": [
       "did",
       "your",
       "mum",
       "bake",
       "a",
       "pie",
       "yesterday"
      ],
      "answer": "Did your mum bake a pie yesterday?",
      "extra": [
       "baked"
      ],
      "extraWhy": {
       "baked": "После Did глагол без -ed: *bake*."
      },
      "why": "Did + your mum + начальная форма *bake*.",
      "wrong": [
       {
        "a": "did bake your mum a pie yesterday",
        "why": "После Did сначала кто (your mum), потом глагол (bake)."
       }
      ],
      "other": "Начни с Did your mum …"
     }
    },
    {
     "ru": "Они выиграли приз?",
     "words": [
      "did",
      "they",
      "win",
      "the",
      "prize"
     ],
     "answer": "Did they win the prize?",
     "extra": [
      "won"
     ],
     "extraWhy": {
      "won": "won — прошедшая форма. После Did — *win*."
     },
     "why": "Did + they + начальная форма *win*.",
     "other": "Начни с Did they …",
     "retry": {
      "ru": "Они поймали вора?",
      "words": [
       "did",
       "they",
       "catch",
       "the",
       "thief"
      ],
      "answer": "Did they catch the thief?",
      "extra": [
       "caught"
      ],
      "extraWhy": {
       "caught": "caught — прошедшая форма. После Did — *catch*."
      },
      "why": "Did + they + начальная форма *catch*.",
      "other": "Начни с Did they …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Did + начальная форма. Краткий ответ: Yes, … did. / No, … didn't. Местоимение — по тому, о ком спросили.",
   "items": [
    {
     "q": "Правильно ли составлены вопрос и ответ?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Did you go out last night? — No, I didn't.",
       "ok": true,
       "why": "Здесь всё верно: Did + *go*, ответ No, I *didn't*.",
       "brief": "Did + go, I didn't."
      },
      {
       "s": "Did Lucy found her cat? — Yes, she did.",
       "ok": false,
       "why": "После Did — начальная форма: Did Lucy *find* her cat?",
       "brief": "Нужно Did Lucy *find*."
      },
      {
       "s": "Did the boys play football? — Yes, he did.",
       "ok": false,
       "why": "The boys — они: Yes, *they* did.",
       "brief": "Нужно *they* did."
      },
      {
       "s": "Did your dad cook dinner? — Yes, he did.",
       "ok": true,
       "why": "Здесь всё верно: your dad — он, Yes, *he did*.",
       "brief": "dad → he did."
      },
      {
       "s": "Did the shop open early? — No, it didn't.",
       "ok": true,
       "why": "Здесь всё верно: the shop — предмет, *it didn't*.",
       "brief": "shop → it didn't."
      }
     ],
     "retry": {
      "q": "Правильно ли составлены вопрос и ответ?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Did you watch the match? — Yes, I did.",
        "ok": true,
        "why": "Здесь всё верно: Did + *watch*, ответ Yes, I *did*.",
        "brief": "Did + watch, I did."
       },
       {
        "s": "Did Mike broke the window? — No, he didn't.",
        "ok": false,
        "why": "После Did — начальная форма: Did Mike *break* the window?",
        "brief": "Нужно Did Mike *break*."
       },
       {
        "s": "Did Grandma send you a letter? — Yes, it did.",
        "ok": false,
        "why": "Grandma — она: Yes, *she* did.",
        "brief": "Нужно *she* did."
       },
       {
        "s": "Did the girls sing at the concert? — No, they didn't.",
        "ok": true,
        "why": "Здесь всё верно: the girls — они, *they didn't*.",
        "brief": "girls → they didn't."
       },
       {
        "s": "Did the train leave on time? — Yes, it did.",
        "ok": true,
        "why": "Здесь всё верно: the train — предмет, *it did*.",
        "brief": "train → it did."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После Did — начальная форма глагола.",
   "items": [
    {
     "q": "Четыре вопроса составлены правильно. Какой — с ошибкой?",
     "cards": [
      {
       "t": "Did you go?",
       "why": "Верно: Did + *go*."
      },
      {
       "t": "Did she see it?",
       "why": "Верно: Did + *see*."
      },
      {
       "t": "Did they found it?",
       "why": "Ошибка: found — прошедшая форма. Нужно Did they *find* it?",
       "ok": true
      },
      {
       "t": "Did he call you?",
       "why": "Верно: Did + *call*."
      },
      {
       "t": "Did we win?",
       "why": "Верно: Did + *win*."
      }
     ],
     "why": "После Did глагол всегда в начальной форме. found — прошедшая форма, поэтому этот вопрос лишний.",
     "retry": {
      "q": "Четыре вопроса составлены правильно. Какой — с ошибкой?",
      "cards": [
       {
        "t": "Did you swim?",
        "why": "Верно: Did + *swim*."
       },
       {
        "t": "Did it rain?",
        "why": "Верно: Did + *rain*."
       },
       {
        "t": "Did she came?",
        "why": "Ошибка: came — прошедшая форма. Нужно Did she *come*?",
        "ok": true
       },
       {
        "t": "Did they help?",
        "why": "Верно: Did + *help*."
       },
       {
        "t": "Did he know?",
        "why": "Верно: Did + *know*."
       }
      ],
      "why": "После Did глагол всегда в начальной форме. came — прошедшая форма, поэтому этот вопрос лишний."
     }
    }
   ]
  }
 ]
};
