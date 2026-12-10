/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-was-were",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: одна форма для всех — кроме was / were",
 "video": "10+/Movies+Irregular verbs.mp4",
 "memo": {
  "rule": "В Past Simple глагол *один и тот же* для всех: I went, she went, they went. Исключение — только be: {b:was} или {o:were}.",
  "table": {
   "head": [
    "",
    "be",
    "другие глаголы"
   ],
   "rows": [
    [
     "I",
     "I {b:was}\nя был(а)",
     "I {g:went}\nя пошёл (пошла)"
    ],
    [
     "he / she / it",
     "she {b:was}\nона была",
     "she {g:went}\nона пошла"
    ],
    [
     "you / we / they",
     "they {o:were}\nони были",
     "they {g:went}\nони пошли"
    ]
   ]
  },
  "tables": [
   {
    "title": "В предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:was}",
      "I {b:was} at Kate's party.\nЯ был на вечеринке у Кейт."
     ],
     [
      "{o:were}",
      "My friends {o:were} there too.\nМои друзья тоже там были."
     ],
     [
      "одна\nформа",
      "Tom {g:danced}. We {g:danced}.\nТом танцевал. Мы танцевали."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She wents to the party.",
    "good": "She went to the party.",
    "why": "В прошлом -s не добавляем: *went* для всех."
   },
   {
    "bad": "They was at home.",
    "good": "They were at home.",
    "why": "they — *were*."
   },
   {
    "bad": "I were tired.",
    "good": "I was tired.",
    "why": "I — *was*."
   }
  ],
  "remember": "{b:was} — I, he, she, it и один человек или предмет. {o:were} — you, we, they и несколько (my friends were).",
  "note": "you — всегда *were*, даже если «ты» один: You were right, Tom!",
  "examples": [
   {
    "en": "The party was great and everyone was happy.",
    "ru": "Вечеринка была отличной, и все были счастливы."
   },
   {
    "en": "You were late again, Jack!",
    "ru": "Ты снова опоздал, Джек!"
   },
   {
    "en": "My sister met her best friend at school, and I met mine at summer camp.",
    "ru": "Моя сестра познакомилась с лучшей подругой в школе, а я со своим — в летнем лагере."
   },
   {
    "en": "Our neighbours were very friendly.",
    "ru": "Наши соседи были очень дружелюбными."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "was или were? Разложи по столбикам",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "cols": [
      "was",
      "were"
     ],
     "why": "was — I, he, she, it и один человек или предмет; were — you, we, they и несколько.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "I — *was*."
      },
      {
       "t": "my mum",
       "c": 0,
       "why": "my mum — одна, she: *was*."
      },
      {
       "t": "the party",
       "c": 0,
       "why": "the party — одна, it: *was*."
      },
      {
       "t": "you",
       "c": 1,
       "why": "you — всегда *were*."
      },
      {
       "t": "my friends",
       "c": 1,
       "why": "my friends — несколько, they: *were*."
      },
      {
       "t": "Tom and Kate",
       "c": 1,
       "why": "Tom and Kate — двое, they: *were*."
      }
     ],
     "retry": {
      "cols": [
       "was",
       "were"
      ],
      "why": "was — I, he, she, it и один человек или предмет; were — you, we, they и несколько.",
      "cards": [
       {
        "t": "it",
        "c": 0,
        "why": "it — *was*."
       },
       {
        "t": "our teacher",
        "c": 0,
        "why": "our teacher — один, he / she: *was*."
       },
       {
        "t": "the film",
        "c": 0,
        "why": "the film — один, it: *was*."
       },
       {
        "t": "we",
        "c": 1,
        "why": "we — *were*."
       },
       {
        "t": "the twins",
        "c": 1,
        "why": "the twins — двое, they: *were*."
       },
       {
        "t": "my parents",
        "c": 1,
        "why": "my parents — двое, they: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "q": "My parents ___ at the café with their friends.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "my parents — двое, they: *were*."
      },
      {
       "t": "was",
       "why": "was — для одного (I, he, she, it). My parents — двое: *were*."
      }
     ],
     "retry": {
      "q": "The guests ___ very polite.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "the guests — несколько, they: *were*."
       },
       {
        "t": "was",
        "why": "was — для одного (I, he, she, it). The guests — несколько: *were*."
       }
      ]
     }
    },
    {
     "q": "Jack ___ really friendly to the new girl.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "Jack — один, he: *was*."
      },
      {
       "t": "were",
       "why": "were — для you, we, they. Jack — he: *was*."
      }
     ],
     "retry": {
      "q": "I ___ a bit nervous before the party.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "I — *was*."
       },
       {
        "t": "were",
        "why": "were — для you, we, they. С I — *was*."
       }
      ]
     }
    },
    {
     "q": "Lucy ___ me a funny message last night.",
     "opts": [
      {
       "t": "sent",
       "ok": true,
       "why": "send — неправильный: *sent*, одна форма для всех, без -s."
      },
      {
       "t": "sents",
       "why": "В прошлом -s не добавляем, даже с she: Lucy *sent*."
      },
      {
       "t": "sended",
       "why": "send — неправильный глагол: *sent*."
      }
     ],
     "retry": {
      "q": "Yesterday Ben ___ his old friend in town.",
      "opts": [
       {
        "t": "met",
        "ok": true,
        "why": "meet — неправильный: *met*, одна форма для всех, без -s."
       },
       {
        "t": "mets",
        "why": "В прошлом -s не добавляем, даже с he: Ben *met*."
       },
       {
        "t": "meeted",
        "why": "meet — неправильный глагол: *met*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини русский и английский",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "pairs": [
      {
       "l": "Я был",
       "r": "I was",
       "why": "I — *was*."
      },
      {
       "l": "Она была",
       "r": "She was",
       "why": "she — *was*."
      },
      {
       "l": "Ты был",
       "r": "You were",
       "why": "you — всегда *were*, даже «ты» один."
      },
      {
       "l": "Мы были",
       "r": "We were",
       "why": "we — *were*."
      },
      {
       "l": "Они были",
       "r": "They were",
       "why": "they — *were*."
      },
      {
       "l": "Оно было",
       "r": "It was",
       "why": "it — *was*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Мой папа был",
        "r": "My dad was",
        "why": "my dad — он, he: *was*."
       },
       {
        "l": "Мои друзья были",
        "r": "My friends were",
        "why": "my friends — они, they: *were*."
       },
       {
        "l": "Вы были",
        "r": "You were",
        "why": "you — *were*."
       },
       {
        "l": "Фильм был",
        "r": "The film was",
        "why": "the film — оно, it: *was*."
       },
       {
        "l": "Мы с Кейт были",
        "r": "Kate and I were",
        "why": "Kate and I — мы, we: *were*."
       },
       {
        "l": "Я был",
        "r": "I was",
        "why": "I — *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши was или were",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "q": "Last night we ___ at Sophie's birthday party.",
     "answers": [
      "were"
     ],
     "why": "we — *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "was — для одного. we — *were*."
      },
      {
       "a": [
        "are",
        "is",
        "am"
       ],
       "why": "Это было вчера — нужно прошедшее время: *were*."
      }
     ],
     "other": "Нужно was или were.",
     "retry": {
      "q": "You ___ late for the party yesterday, Jack!",
      "answers": [
       "were"
      ],
      "why": "you — всегда *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С you всегда *were*, даже если «ты» один."
       },
       {
        "a": [
         "are",
         "is"
        ],
        "why": "Это было вчера — нужно прошедшее время: *were*."
       }
      ],
      "other": "Нужно was или were."
     }
    },
    {
     "q": "The music at the disco last night ___ really loud.",
     "answers": [
      "was"
     ],
     "why": "the music — одна, it: *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "were — для you, we, they. The music — it: *was*."
      },
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Дискотека уже прошла — нужно прошедшее время: *was*."
      }
     ],
     "other": "Нужно was или were.",
     "retry": {
      "q": "Last Sunday my grandma ___ very happy to see us.",
      "answers": [
       "was"
      ],
      "why": "my grandma — одна, she: *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "were — для you, we, they. My grandma — she: *was*."
       },
       {
        "a": [
         "is",
         "are"
        ],
        "why": "Это было в прошлое воскресенье — нужно прошедшее время: *was*."
       }
      ],
      "other": "Нужно was или were."
     }
    },
    {
     "q": "Mia and her sister ___ late for school yesterday.",
     "answers": [
      "were"
     ],
     "why": "Mia and her sister — двое, they: *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Их двое — they: *were*."
      },
      {
       "a": [
        "are",
        "is"
       ],
       "why": "Это было вчера — нужно прошедшее время: *were*."
      }
     ],
     "other": "Нужно was или were.",
     "retry": {
      "q": "All the people at the meeting yesterday ___ very friendly.",
      "answers": [
       "were"
      ],
      "why": "all the people — много, they: *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "people — это «люди», много: *were*."
       },
       {
        "a": [
         "are",
         "is"
        ],
        "why": "Встреча уже прошла — нужно прошедшее время: *were*."
       }
      ],
      "other": "Нужно was или were."
     }
    },
    {
     "q": "Yesterday I ___ really tired after the long trip.",
     "answers": [
      "was"
     ],
     "why": "I — *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "С I — *was*."
      },
      {
       "a": [
        "am"
       ],
       "why": "Это было вчера, после поездки: *was*."
      }
     ],
     "other": "Нужно was или were.",
     "retry": {
      "q": "Thanks for the party last night — it ___ a lovely evening!",
      "answers": [
       "was"
      ],
      "why": "it — *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "С it — *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "Вечер уже прошёл — нужно прошедшее время: *was*."
       }
      ],
      "other": "Нужно was или were."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После вечеринки",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт не смогла прийти на вечеринку и расспрашивает Бена.",
     "lines": [
      {
       "who": 0,
       "t": "How was Tom's party?"
      },
      {
       "who": 1,
       "t": "It ___ fantastic!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "it — *was*."
        },
        {
         "t": "were",
         "why": "were — для you, we, they. It — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Who was there?"
      },
      {
       "who": 1,
       "t": "All our classmates ___ there. Even Mr Smith came!",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "all our classmates — много, they: *were*."
        },
        {
         "t": "was",
         "why": "Одноклассников много — they: *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And what did Tom get?"
      },
      {
       "who": 1,
       "t": "His parents ___ him a new bike.",
       "opts": [
        {
         "t": "gave",
         "ok": true,
         "why": "give — неправильный: *gave*, одна форма для всех."
        },
        {
         "t": "gaves",
         "why": "В прошлом -s не добавляем: *gave*."
        },
        {
         "t": "gived",
         "why": "give — неправильный: *gave*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия рассказывает Лео про поход в кино.",
      "lines": [
       {
        "who": 1,
        "t": "Where ___ you yesterday?",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "you — всегда *were*."
         },
         {
          "t": "was",
          "why": "С you — всегда *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I ___ at the cinema with Lucy.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "I — *was*."
         },
         {
          "t": "were",
          "why": "С I — *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Was the film good?"
       },
       {
        "who": 0,
        "t": "Yes, but the seats ___ really uncomfortable.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "the seats — несколько, they: *were*."
         },
         {
          "t": "was",
          "why": "Кресел много — they: *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Lucy ___ her popcorn all over me!",
        "opts": [
         {
          "t": "dropped",
          "ok": true,
          "why": "drop → *dropped*, одна форма для всех, без -s."
         },
         {
          "t": "droppeds",
          "why": "В прошлом -s не добавляем: Lucy *dropped*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "q": "С тремя словами нужно was, а с одним — were. Какое лишнее?",
     "why": "I, she, my brother — was; they — were.",
     "cards": [
      {
       "t": "they",
       "ok": true,
       "why": "they — *were*, а с остальными — was."
      },
      {
       "t": "I",
       "why": "I — *was*."
      },
      {
       "t": "she",
       "why": "she — *was*."
      },
      {
       "t": "my brother",
       "why": "my brother — he: *was*."
      }
     ],
     "retry": {
      "q": "С тремя словами нужно were, а с одним — was. Какое лишнее?",
      "why": "you, we, my parents — were; my dad — was.",
      "cards": [
       {
        "t": "my dad",
        "ok": true,
        "why": "my dad — один, he: *was*, а с остальными — were."
       },
       {
        "t": "you",
        "why": "you — *were*."
       },
       {
        "t": "we",
        "why": "we — *were*."
       },
       {
        "t": "my parents",
        "why": "my parents — they: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "task": "В рассказе три ошибки. Нажми на все неверные глаголы.",
     "text": "Last Saturday my friends and I were at Tom's party. Tom's sister was there too. The music were great and everyone danced. Kate gots a present from Tom. We was tired but happy.",
     "ok": [
      17,
      23,
      29
     ],
     "notes": {
      "6": "*were* — верно: my friends and I — мы, we: were.",
      "12": "*was* — верно: Tom's sister — she: was.",
      "21": "*danced* — верно: одна форма для всех."
     },
     "why": "Ошибки: The music *was* (it), Kate *got* (без -s), We *were* (we).",
     "retry": {
      "task": "В рассказе три ошибки. Нажми на все неверные глаголы.",
      "text": "Yesterday I was at the new café with Mia. The cakes was delicious. Mia's brothers were there too. They tells us a funny story. The waiter were very kind.",
      "ok": [
       11,
       19,
       26
      ],
      "notes": {
       "2": "*was* — верно: I — was.",
       "15": "*were* — верно: Mia's brothers — they: were."
      },
      "why": "Ошибки: The cakes *were* (they), They *told* (прошлое, tell → told), The waiter *was* (he)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Поменяй, кто это сделал",
   "say": "Перепиши предложение со словом из скобок вместо первого.",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "src": "I was at home all evening. (They)",
     "task": "Начни с They.",
     "answers": [
      "They were at home all evening."
     ],
     "why": "they — *were*.",
     "wrong": [
      {
       "a": [
        "They was at home all evening."
       ],
       "why": "С they — *were*."
      }
     ],
     "other": "Начни с They и поменяй was на нужную форму.",
     "retry": {
      "src": "Tom was really happy. (We)",
      "task": "Начни с We.",
      "answers": [
       "We were really happy."
      ],
      "why": "we — *were*.",
      "wrong": [
       {
        "a": [
         "We was really happy."
        ],
        "why": "С we — *were*."
       }
      ],
      "other": "Начни с We и поменяй was на нужную форму."
     }
    },
    {
     "src": "My friends were very kind to me. (My cousin)",
     "task": "Начни с My cousin.",
     "answers": [
      "My cousin was very kind to me."
     ],
     "why": "my cousin — один, he / she: *was*.",
     "wrong": [
      {
       "a": [
        "My cousin were very kind to me."
       ],
       "why": "my cousin — один: *was*."
      }
     ],
     "other": "Начни с My cousin и поменяй were на нужную форму.",
     "retry": {
      "src": "The twins were late for the party. (Jack)",
      "task": "Начни с Jack.",
      "answers": [
       "Jack was late for the party."
      ],
      "why": "Jack — he: *was*.",
      "wrong": [
       {
        "a": [
         "Jack were late for the party."
        ],
        "why": "Jack — he: *was*."
       }
      ],
      "other": "Начни с Jack и поменяй were на нужную форму."
     }
    },
    {
     "src": "We went to the cinema with Ben. (She)",
     "task": "Начни с She.",
     "answers": [
      "She went to the cinema with Ben."
     ],
     "why": "went — одна форма для всех, -s не нужно.",
     "wrong": [
      {
       "a": [
        "She wents to the cinema with Ben.",
        "She goes to the cinema with Ben."
       ],
       "why": "Это прошлое: *went* для всех, без -s."
      }
     ],
     "other": "Начни с She — глагол went не меняется.",
     "retry": {
      "src": "They had a great time at the party. (My sister)",
      "task": "Начни с My sister.",
      "answers": [
       "My sister had a great time at the party."
      ],
      "why": "had — одна форма для всех, -s не нужно.",
      "wrong": [
       {
        "a": [
         "My sister has a great time at the party.",
         "My sister hads a great time at the party."
        ],
        "why": "Это прошлое: *had* для всех, без -s."
       }
      ],
      "other": "Начни с My sister — глагол had не меняется."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
     "rows": [
      {
       "s": "You were a great help, Sam!",
       "ok": true,
       "why": "you — *were*. Верно.",
       "brief": "you were."
      },
      {
       "s": "My best friend were at the party.",
       "ok": false,
       "why": "my best friend — один: My best friend *was*.",
       "brief": "Нужно was."
      },
      {
       "s": "Emma came home at nine.",
       "ok": true,
       "why": "came — одна форма для всех. Верно.",
       "brief": "came — верно."
      },
      {
       "s": "He boughts a new phone.",
       "ok": false,
       "why": "В прошлом -s не добавляем: He *bought*.",
       "brief": "Нужно bought."
      },
      {
       "s": "The children were very noisy.",
       "ok": true,
       "why": "the children — много: *were*. Верно.",
       "brief": "children were."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
      "rows": [
       {
        "s": "I was so happy to see you!",
        "ok": true,
        "why": "I — *was*. Верно.",
        "brief": "I was."
       },
       {
        "s": "Our neighbours was very kind.",
        "ok": false,
        "why": "our neighbours — они: Our neighbours *were*.",
        "brief": "Нужно were."
       },
       {
        "s": "She told me everything.",
        "ok": true,
        "why": "told — одна форма для всех. Верно.",
        "brief": "told — верно."
       },
       {
        "s": "My dad makes pancakes for us last Sunday.",
        "ok": false,
        "why": "Это было в прошлое воскресенье: My dad *made* pancakes.",
        "brief": "Нужно made."
       },
       {
        "s": "Kate and I were in the same class.",
        "ok": true,
        "why": "Kate and I — мы: *were*. Верно.",
        "brief": "Kate and I were."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "I / he / she / it → *was*; you / we / they → *were*. Все остальные глаголы в прошлом одинаковые для всех и без -s: I went, she went, they went.",
   "items": [
    {
     "s": "Sophie and Mia was in the park yesterday.",
     "bad": 3,
     "fix": [
      "were"
     ],
     "why": "Sophie and Mia — двое, they: *were*.",
     "wrong": [
      {
       "a": [
        "are",
        "is"
       ],
       "why": "Это было вчера — нужно прошедшее время: *were*."
      }
     ],
     "pick": {
      "6": "*park* — верно.",
      "7": "*yesterday* — верно: «вчера»."
     },
     "retry": {
      "s": "The boys was very polite to my grandma.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "the boys — несколько, they: *were*.",
      "wrong": [
       {
        "a": [
         "are",
         "is"
        ],
        "why": "Это было в прошлом — нужно *were*."
       }
      ],
      "pick": {
       "4": "*polite* — верно: «вежливые».",
       "7": "*grandma* — верно."
      }
     }
    },
    {
     "s": "Last night Jack calls me and told me the news.",
     "bad": 3,
     "fix": [
      "called"
     ],
     "why": "Это было вчера вечером: *called*, одна форма для всех, без -s.",
     "wrong": [
      {
       "a": [
        "calleds",
        "call"
       ],
       "why": "В прошлом: *called* — без -s."
      }
     ],
     "pick": {
      "6": "*told* — верно: tell → told.",
      "9": "*news* — верно: «новость»."
     },
     "retry": {
      "s": "Yesterday my brother gets a letter from his pen friend.",
      "bad": 3,
      "fix": [
       "got"
      ],
      "why": "Это было вчера: *got* — одна форма для всех, без -s.",
      "wrong": [
       {
        "a": [
         "gots",
         "getted",
         "get"
        ],
        "why": "get — неправильный: в прошлом *got*, без -s."
       }
      ],
      "pick": {
       "5": "*letter* — верно.",
       "9": "*friend* — верно: pen friend — «друг по переписке»."
      }
     }
    },
    {
     "s": "I were really nervous at my first dance class.",
     "bad": 1,
     "fix": [
      "was"
     ],
     "why": "I — *was*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "Это было на первом занятии, в прошлом: *was*."
      }
     ],
     "pick": {
      "3": "*nervous* — верно: «волновался (волновалась)».",
      "6": "*first* — верно."
     },
     "retry": {
      "s": "You was the best player in the match, Ben!",
      "bad": 1,
      "fix": [
       "were"
      ],
      "why": "you — всегда *were*, даже «ты» один.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Матч уже прошёл — нужно прошедшее время: *were*."
       }
      ],
      "pick": {
       "3": "*best* — верно: «лучший».",
       "7": "*match* — верно."
      }
     }
    }
   ]
  }
 ]
};
