/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-question-tags-special",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Question tags",
 "title": "I'm right, aren't I? Let's go, shall we?",
 "video": "10+/Question tags special cases.mp4",
 "memo": {
  "rule": "Особые хвостики — их не строят по правилу, а просто запоминают.",
  "table": {
   "head": [
    "Предложение",
    "Хвостик",
    "Пример"
   ],
   "rows": [
    [
     "*I am* …",
     "{p:aren't I?}",
     "I'm late, {p:aren't I}?\nЯ ведь опоздал?"
    ],
    [
     "*Let's* …",
     "{p:shall we?}",
     "Let's go camping, {p:shall we}?\nДавай пойдём в поход, а?"
    ],
    [
     "*Let me* …",
     "{p:will you?}",
     "Let me help you, {p:will you}?\nДавай я тебе помогу, ладно?"
    ],
    [
     "просьба:\nClose…, Pass…",
     "{p:will you?}",
     "Close the door, {p:will you}?\nЗакрой дверь, ладно?"
    ],
    [
     "{r:Don't} …",
     "{p:will you?}",
     "Don't be late, {p:will you}?\nНе опаздывай, ладно?"
    ]
   ]
  },
  "tables": [
   {
    "title": "I am: + и −",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{g:+}",
      "I'm *right*,\nЯ прав,",
      "{p:aren't I}?\nведь так?"
     ],
     [
      "{r:−}",
      "I'm *not* late,\nЯ не опоздал,",
      "{g:am I}?\nправда?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm right, amn't I?",
    "good": "I'm right, aren't I?",
    "why": "*amn't* не бывает — говорим *aren't I*."
   },
   {
    "bad": "Let's start, don't we?",
    "good": "Let's start, shall we?",
    "why": "После *Let's* — *shall we*."
   },
   {
    "bad": "Don't forget, do you?",
    "good": "Don't forget, will you?",
    "why": "После просьбы с *Don't* — *will you*."
   }
  ],
  "remember": "{b:I'm} … {p:aren't I}? · {b:Let's} … {p:shall we}? · {b:Let me} …, просьба, {r:Don't} … → {p:will you}?",
  "note": "После Let me и обычной просьбы можно сказать и won't you? (Let me help you, won't you?). А после Don't — только will you?",
  "examples": [
   {
    "en": "I'm in the first group, aren't I?",
    "ru": "Я ведь в первой группе?"
   },
   {
    "en": "Let's put up the tent here, shall we?",
    "ru": "Давай поставим палатку здесь, а?"
   },
   {
    "en": "Let me carry your backpack, will you?",
    "ru": "Давай я понесу твой рюкзак, ладно?"
   },
   {
    "en": "Don't leave the path, will you?",
    "ru": "Не сходи с тропы, ладно?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?*",
   "items": [
    {
     "q": "I'm in your team, ___?",
     "opts": [
      {
       "t": "aren't I",
       "ok": true,
       "why": "*I'm* (I am) в утверждении → *aren't I*."
      },
      {
       "t": "amn't I",
       "why": "*amn't* не бывает. После *I'm* говорят *aren't I*."
      },
      {
       "t": "am I",
       "why": "*am I* — когда в предложении «−»: I'm not… А здесь «+»: *aren't I*."
      }
     ],
     "retry": {
      "q": "I'm the oldest in the group, ___?",
      "opts": [
       {
        "t": "aren't I",
        "ok": true,
        "why": "*I'm* (I am) в утверждении → *aren't I*."
       },
       {
        "t": "amn't I",
        "why": "*amn't* не бывает. После *I'm* говорят *aren't I*."
       },
       {
        "t": "am I",
        "why": "*am I* — когда в предложении «−»: I'm not… А здесь «+»: *aren't I*."
       }
      ]
     }
    },
    {
     "q": "Let's take a break, ___?",
     "opts": [
      {
       "t": "shall we",
       "ok": true,
       "why": "После *Let's* — всегда *shall we*."
      },
      {
       "t": "will we",
       "why": "После *Let's* говорят *shall we*, а не will we."
      },
      {
       "t": "don't we",
       "why": "*do* в предложении нет. После *Let's* — *shall we*."
      }
     ],
     "retry": {
      "q": "Let's put up the tent here, ___?",
      "opts": [
       {
        "t": "shall we",
        "ok": true,
        "why": "После *Let's* — всегда *shall we*."
       },
       {
        "t": "won't we",
        "why": "После *Let's* говорят *shall we*, а не won't we."
       },
       {
        "t": "do we",
        "why": "*do* в предложении нет. После *Let's* — *shall we*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери хвостик",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'm next,",
       "r": "aren't I?",
       "why": "*I'm* в утверждении → aren't I?"
      },
      {
       "l": "I'm not late,",
       "r": "am I?",
       "why": "*I'm not* — «−» → am I?"
      },
      {
       "l": "Let's go home,",
       "r": "shall we?",
       "why": "*Let's* → shall we?"
      },
      {
       "l": "Don't touch that snake,",
       "r": "will you?",
       "why": "*Don't* → will you?"
      },
      {
       "l": "Tom can't come,",
       "r": "can he?",
       "why": "Обычный хвостик: can't → can he?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm in the photo,",
        "r": "aren't I?",
        "why": "*I'm* в утверждении → aren't I?"
       },
       {
        "l": "I'm not wrong,",
        "r": "am I?",
        "why": "*I'm not* — «−» → am I?"
       },
       {
        "l": "Let's have lunch,",
        "r": "shall we?",
        "why": "*Let's* → shall we?"
       },
       {
        "l": "Don't forget the map,",
        "r": "will you?",
        "why": "*Don't* → will you?"
       },
       {
        "l": "Kate won't mind,",
        "r": "will she?",
        "why": "Обычный хвостик: won't → will she?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши хвостик",
   "hint": "*Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "q": "Let me carry your bag, ___?",
     "answers": [
      "will you",
      "won't you"
     ],
     "why": "После *Let me* — *will you* (можно и won't you).",
     "wrong": [
      {
       "a": [
        "shall we"
       ],
       "why": "*shall we* — после *Let's* (давай мы). А *Let me* — «дай я»: *will you*."
      },
      {
       "a": [
        "do you",
        "don't you"
       ],
       "why": "*do* в предложении нет. После *Let me* — *will you*."
      }
     ],
     "other": "will + you.",
     "retry": {
      "q": "Let me see your photos, ___?",
      "answers": [
       "will you",
       "won't you"
      ],
      "why": "После *Let me* — *will you* (можно и won't you).",
      "wrong": [
       {
        "a": [
         "shall we"
        ],
        "why": "*shall we* — после *Let's* (давай мы). А *Let me* — «дай я»: *will you*."
       },
       {
        "a": [
         "do you",
         "don't you"
        ],
        "why": "*do* в предложении нет. После *Let me* — *will you*."
       }
      ],
      "other": "will + you."
     }
    },
    {
     "q": "Don't be late, ___?",
     "answers": [
      "will you"
     ],
     "why": "После *Don't* — только *will you*.",
     "wrong": [
      {
       "a": [
        "won't you"
       ],
       "why": "После *Don't* хвостик только *will you* — без not."
      },
      {
       "a": [
        "do you",
        "don't you"
       ],
       "why": "После просьбы с *Don't* говорят *will you*."
      }
     ],
     "other": "will + you, без not.",
     "retry": {
      "q": "Don't forget your torch, ___?",
      "answers": [
       "will you"
      ],
      "why": "После *Don't* — только *will you*.",
      "wrong": [
       {
        "a": [
         "won't you"
        ],
        "why": "После *Don't* хвостик только *will you* — без not."
       },
       {
        "a": [
         "do you",
         "don't you"
        ],
        "why": "После просьбы с *Don't* говорят *will you*."
       }
      ],
      "other": "will + you, без not."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Утро в лагере",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mr Grant"
     ],
     "scene": "Утро в походном лагере. Люси собирается в маршрут, мистер Грант — руководитель группы.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning! I'm in the first group, ___?",
       "opts": [
        {
         "t": "aren't I",
         "ok": true,
         "why": "*I'm* в утверждении → *aren't I*."
        },
        {
         "t": "am I",
         "why": "*am I* — после I'm not. А здесь «+»: *aren't I*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you are. Let's check your backpack, ___?",
       "opts": [
        {
         "t": "shall we",
         "ok": true,
         "why": "После *Let's* — *shall we*."
        },
        {
         "t": "will we",
         "why": "После *Let's* говорят *shall we*, а не will we."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Let me find my compass first, ___?",
       "opts": [
        {
         "t": "will you",
         "ok": true,
         "why": "После *Let me* — *will you*."
        },
        {
         "t": "shall we",
         "why": "*shall we* — после Let's. А *Let me* → *will you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. And don't leave the path, ___?",
       "opts": [
        {
         "t": "will you",
         "ok": true,
         "why": "После *Don't* — *will you*."
        },
        {
         "t": "do you",
         "why": "После просьбы с *Don't* говорят *will you*."
        }
       ]
      }
     ],
     "why": "I'm → aren't I; Let's → shall we; Let me / Don't → will you.",
     "retry": {
      "names": [
       "Ben",
       "Coach"
      ],
      "scene": "Бен пришёл на тренировку по скалолазанию.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Coach! I'm on time today, ___?",
        "opts": [
         {
          "t": "aren't I",
          "ok": true,
          "why": "*I'm* в утверждении → *aren't I*."
         },
         {
          "t": "am I",
          "why": "*am I* — после I'm not. А здесь «+»: *aren't I*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, well done. Let's start with the easy wall, ___?",
        "opts": [
         {
          "t": "shall we",
          "ok": true,
          "why": "После *Let's* — *shall we*."
         },
         {
          "t": "won't we",
          "why": "После *Let's* говорят *shall we*, а не won't we."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. Let me put on my helmet, ___?",
        "opts": [
         {
          "t": "will you",
          "ok": true,
          "why": "После *Let me* — *will you*."
         },
         {
          "t": "shall we",
          "why": "*shall we* — после Let's. А *Let me* → *will you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. And don't look down, ___?",
        "opts": [
         {
          "t": "will you",
          "ok": true,
          "why": "После *Don't* — *will you*."
         },
         {
          "t": "don't you",
          "why": "После просьбы с *Don't* говорят *will you*."
         }
        ]
       }
      ],
      "why": "I'm → aren't I; Let's → shall we; Let me / Don't → will you."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по хвостикам",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "cols": [
      "aren't I?",
      "shall we?",
      "will you?"
     ],
     "cards": [
      {
       "t": "I'm your partner, …",
       "c": 0,
       "why": "*I'm* → aren't I?"
      },
      {
       "t": "Let's go, …",
       "c": 1,
       "why": "*Let's* → shall we?"
      },
      {
       "t": "Don't shout, …",
       "c": 2,
       "why": "*Don't* → will you?"
      },
      {
       "t": "I'm right, …",
       "c": 0,
       "why": "*I'm* → aren't I?"
      },
      {
       "t": "Let's start, …",
       "c": 1,
       "why": "*Let's* → shall we?"
      },
      {
       "t": "Pass me the salt, …",
       "c": 2,
       "why": "Просьба → will you?"
      }
     ],
     "why": "I'm → aren't I; Let's → shall we; просьба, Let me, Don't → will you.",
     "retry": {
      "cols": [
       "aren't I?",
       "shall we?",
       "will you?"
      ],
      "cards": [
       {
        "t": "I'm the captain, …",
        "c": 0,
        "why": "*I'm* → aren't I?"
       },
       {
        "t": "Let's sit here, …",
        "c": 1,
        "why": "*Let's* → shall we?"
       },
       {
        "t": "Don't run, …",
        "c": 2,
        "why": "*Don't* → will you?"
       },
       {
        "t": "I'm in your group, …",
        "c": 0,
        "why": "*I'm* → aren't I?"
       },
       {
        "t": "Let's light a fire, …",
        "c": 1,
        "why": "*Let's* → shall we?"
       },
       {
        "t": "Let me try, …",
        "c": 2,
        "why": "*Let me* → will you?"
       }
      ],
      "why": "I'm → aren't I; Let's → shall we; просьба, Let me, Don't → will you."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "hint": "*Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "src": "Let's climb to the top.",
     "task": "Добавь хвостик «…, а?»",
     "answers": [
      "Let's climb to the top, shall we?"
     ],
     "why": "После *Let's* — *shall we*.",
     "wrong": [
      {
       "a": [
        "Let's climb to the top, will we?",
        "Let's climb to the top, won't we?"
       ],
       "why": "После *Let's* говорят *shall we*."
      },
      {
       "a": [
        "Let's climb to the top, don't we?",
        "Let's climb to the top, do we?"
       ],
       "why": "*do* в предложении нет. После *Let's* — *shall we*."
      }
     ],
     "other": "Перепиши предложение, поставь запятую и добавь shall we.",
     "retry": {
      "src": "Let's light a fire.",
      "task": "Добавь хвостик «…, а?»",
      "answers": [
       "Let's light a fire, shall we?"
      ],
      "why": "После *Let's* — *shall we*.",
      "wrong": [
       {
        "a": [
         "Let's light a fire, will we?",
         "Let's light a fire, won't we?"
        ],
        "why": "После *Let's* говорят *shall we*."
       },
       {
        "a": [
         "Let's light a fire, don't we?",
         "Let's light a fire, do we?"
        ],
        "why": "*do* в предложении нет. После *Let's* — *shall we*."
       }
      ],
      "other": "Перепиши предложение, поставь запятую и добавь shall we."
     }
    },
    {
     "src": "Don't go near the edge.",
     "task": "Добавь хвостик «…, ладно?»",
     "answers": [
      "Don't go near the edge, will you?"
     ],
     "why": "После *Don't* — *will you*.",
     "wrong": [
      {
       "a": [
        "Don't go near the edge, won't you?"
       ],
       "why": "После *Don't* — только *will you*, без not."
      },
      {
       "a": [
        "Don't go near the edge, do you?",
        "Don't go near the edge, don't you?"
       ],
       "why": "После просьбы с *Don't* говорят *will you*."
      }
     ],
     "other": "Перепиши предложение, поставь запятую и добавь will you.",
     "retry": {
      "src": "Don't tell anyone.",
      "task": "Добавь хвостик «…, ладно?»",
      "answers": [
       "Don't tell anyone, will you?"
      ],
      "why": "После *Don't* — *will you*.",
      "wrong": [
       {
        "a": [
         "Don't tell anyone, won't you?"
        ],
        "why": "После *Don't* — только *will you*, без not."
       },
       {
        "a": [
         "Don't tell anyone, do you?",
         "Don't tell anyone, don't you?"
        ],
        "why": "После просьбы с *Don't* говорят *will you*."
       }
      ],
      "other": "Перепиши предложение, поставь запятую и добавь will you."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где хвостик неправильный?",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "task": "Нажми на первое слово хвостика, если хвостик *неправильный*.",
     "text": "I'm late, aren't I? Let's go now, shall we? Don't be silly, do you? Let me help, will you? I'm your friend, amn't I?",
     "ok": [
      12,
      22
     ],
     "notes": {
      "2": "Верно: I'm → aren't I.",
      "7": "Верно: Let's → shall we.",
      "17": "Верно: Let me → will you."
     },
     "why": "Неверны два хвостика. Правильно: *Don't be silly, will you?* и *I'm your friend, aren't I?*",
     "retry": {
      "task": "Нажми на первое слово хвостика, если хвостик *неправильный*.",
      "text": "Let's swim, will we? I'm the captain, aren't I? Close the window, will you? Don't run, don't you? I'm not late, am I?",
      "ok": [
       2,
       16
      ],
      "notes": {
       "7": "Верно: I'm → aren't I.",
       "12": "Верно: просьба → will you.",
       "21": "Верно: I'm not — «−» → am I."
      },
      "why": "Неверны два хвостика. Правильно: *Let's swim, shall we?* и *Don't run, will you?*"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "s": "I'm the best player in the team, amn't I?",
     "bad": 7,
     "fix": [
      "aren't"
     ],
     "why": "*amn't* не бывает: I'm …, *aren't I*?",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am I* — после I'm not. А здесь «+»: *aren't I*."
      }
     ],
     "pick": {
      "8": "*I* на месте. Ошибка — в слове перед ним."
     },
     "retry": {
      "s": "I'm right about the way, amn't I?",
      "bad": 5,
      "fix": [
       "aren't"
      ],
      "why": "*amn't* не бывает: I'm …, *aren't I*?",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am I* — после I'm not. А здесь «+»: *aren't I*."
       }
      ],
      "pick": {
       "6": "*I* на месте. Ошибка — в слове перед ним."
      }
     }
    },
    {
     "s": "Let's sing a song, will we?",
     "bad": 4,
     "fix": [
      "shall"
     ],
     "why": "После *Let's* — *shall we*.",
     "wrong": [
      {
       "a": [
        "won't"
       ],
       "why": "После *Let's* — *shall we*."
      }
     ],
     "pick": {
      "5": "*we* на месте. Ошибка — в слове перед ним."
     },
     "retry": {
      "s": "Let's go swimming, don't we?",
      "bad": 3,
      "fix": [
       "shall"
      ],
      "why": "После *Let's* — *shall we*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "*do* в предложении нет. После *Let's* — *shall we*."
       }
      ],
      "pick": {
       "4": "*we* на месте. Ошибка — в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you. Одно слово лишнее.",
   "items": [
    {
     "ru": "Давай отдохнём, а?",
     "words": [
      "let's",
      "have",
      "a",
      "rest",
      "shall",
      "we"
     ],
     "extra": [
      "will"
     ],
     "answer": "Let's have a rest, shall we?",
     "why": "После *Let's* — *shall we*.",
     "extraWhy": {
      "will": "После *Let's* — *shall we*, а не will we."
     },
     "wrong": [],
     "other": "Начни с Let's have a rest, в конце — shall we.",
     "retry": {
      "ru": "Давай сфотографируемся, а?",
      "words": [
       "let's",
       "take",
       "a",
       "photo",
       "shall",
       "we"
      ],
      "extra": [
       "will"
      ],
      "answer": "Let's take a photo, shall we?",
      "why": "После *Let's* — *shall we*.",
      "extraWhy": {
       "will": "После *Let's* — *shall we*, а не will we."
      },
      "wrong": [],
      "other": "Начни с Let's take a photo, в конце — shall we."
     }
    },
    {
     "ru": "Не опаздывай, ладно?",
     "words": [
      "don't",
      "be",
      "late",
      "will",
      "you"
     ],
     "extra": [
      "won't"
     ],
     "answer": "Don't be late, will you?",
     "why": "После *Don't* — *will you*.",
     "extraWhy": {
      "won't": "После *Don't* — только *will you*, без not."
     },
     "wrong": [],
     "other": "Начни с Don't be late, в конце — will you.",
     "retry": {
      "ru": "Не трогай карту, ладно?",
      "words": [
       "don't",
       "touch",
       "the",
       "map",
       "will",
       "you"
      ],
      "extra": [
       "won't"
      ],
      "answer": "Don't touch the map, will you?",
      "why": "После *Don't* — *will you*.",
      "extraWhy": {
       "won't": "После *Don't* — только *will you*, без not."
      },
      "wrong": [],
      "other": "Начни с Don't touch the map, в конце — will you."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*I'm* … → *aren't I?* (amn't не бывает). Но *I'm not* … → *am I?* *Let's* … → *shall we?* *Let me* … → *will you?* Просьба или приказ (Close…, Don't…) → *will you?* После *Don't* — только will you.",
   "items": [
    {
     "q": "Правильный ли хвостик?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm older than you, aren't I?",
       "ok": true,
       "why": "Всё верно: I'm → aren't I.",
       "brief": "I'm → aren't I."
      },
      {
       "s": "Let's go to the lake, will we?",
       "ok": false,
       "why": "После *Let's* — *shall we*: Let's go to the lake, *shall we*?",
       "brief": "Let's → shall we."
      },
      {
       "s": "Don't forget your hat, will you?",
       "ok": true,
       "why": "Всё верно: Don't → will you.",
       "brief": "Don't → will you."
      },
      {
       "s": "I'm not in your team, aren't I?",
       "ok": false,
       "why": "*I'm not* — «−» → хвостик без not: …, *am I*?",
       "brief": "I'm not → am I."
      },
      {
       "s": "Let me help you, will you?",
       "ok": true,
       "why": "Всё верно: Let me → will you.",
       "brief": "Let me → will you."
      },
      {
       "s": "Don't be late, won't you?",
       "ok": false,
       "why": "После *Don't* — только *will you*: Don't be late, *will you*?",
       "brief": "Don't → will you."
      }
     ],
     "why": "I'm → aren't I (I'm not → am I); Let's → shall we; Let me / Don't → will you.",
     "retry": {
      "q": "Правильный ли хвостик?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'm a good swimmer, aren't I?",
        "ok": true,
        "why": "Всё верно: I'm → aren't I.",
        "brief": "I'm → aren't I."
       },
       {
        "s": "Let's have a picnic, don't we?",
        "ok": false,
        "why": "После *Let's* — *shall we*: Let's have a picnic, *shall we*?",
        "brief": "Let's → shall we."
       },
       {
        "s": "Don't feed the animals, will you?",
        "ok": true,
        "why": "Всё верно: Don't → will you.",
        "brief": "Don't → will you."
       },
       {
        "s": "I'm right, amn't I?",
        "ok": false,
        "why": "*amn't* не бывает: I'm right, *aren't I*?",
        "brief": "I'm → aren't I."
       },
       {
        "s": "Let me carry the tent, will you?",
        "ok": true,
        "why": "Всё верно: Let me → will you.",
        "brief": "Let me → will you."
       },
       {
        "s": "Don't shout, do you?",
        "ok": false,
        "why": "После *Don't* — *will you*: Don't shout, *will you*?",
        "brief": "Don't → will you."
       }
      ],
      "why": "I'm → aren't I (I'm not → am I); Let's → shall we; Let me / Don't → will you."
     }
    }
   ]
  }
 ]
};
