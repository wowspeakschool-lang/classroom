/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-simple-negatives",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "Past Simple",
 "title": "Past Simple: отрицание (didn't play, didn't go)",
 "memo": {
  "rule": "Чтобы сказать «не сделал» в прошлом, ставим {r:didn't} (= did not) перед глаголом. Сам глагол — в *начальной форме*: без ‑ed и без особой прошедшей формы.",
  "table": {
   "head": [
    "",
    "Да (+)",
    "Нет (−)"
   ],
   "rows": [
    [
     "*правильный* глагол",
     "I play{o:ed} chess.\nЯ играл в шахматы.",
     "I {r:didn't} {b:play} chess.\nЯ не играл в шахматы."
    ],
    [
     "*неправильный* глагол",
     "She {o:went} to the party.\nОна пошла на праздник.",
     "She {r:didn't} {b:go} to the party.\nОна не пошла на праздник."
    ],
    [
     "he / she / it",
     "Tom {o:saw} the ghost.\nТом видел привидение.",
     "Tom {r:didn't} {b:see} the ghost.\nТом не видел привидения."
    ]
   ]
  },
  "tables": [
   {
    "title": "Неправильные глаголы: после didn't — начальная форма",
    "head": [
     "Да (+)",
     "Нет (−)"
    ],
    "rows": [
     [
      "{o:went}\nпошёл",
      "{r:didn't} {b:go}\nне пошёл"
     ],
     [
      "{o:saw}\nвидел",
      "{r:didn't} {b:see}\nне видел"
     ],
     [
      "{o:wrote}\nнаписал",
      "{r:didn't} {b:write}\nне написал"
     ],
     [
      "{o:took}\nвзял",
      "{r:didn't} {b:take}\nне взял"
     ],
     [
      "{o:found}\nнашёл",
      "{r:didn't} {b:find}\nне нашёл"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't played.",
    "good": "I didn't play.",
    "why": "После didn't — без -ed."
   },
   {
    "bad": "She didn't went home.",
    "good": "She didn't go home.",
    "why": "После didn't — начальная форма: go."
   },
   {
    "bad": "He doesn't watch TV yesterday.",
    "good": "He didn't watch TV yesterday.",
    "why": "О прошлом — didn't, для всех лиц."
   }
  ],
  "remember": "{r:didn't} уже показывает прошлое, поэтому глагол после него — *в начальной форме*: didn't {b:play}, didn't {b:go}.",
  "note": "did not — полная форма, didn't — краткая (так обычно говорят). Форма одна для всех: I, you, he, she, it, we, they {r:didn't}.",
  "examples": [
   {
    "en": "Cinderella didn't stay at the ball after midnight.",
    "ru": "Золушка не осталась на балу после полуночи."
   },
   {
    "en": "I didn't like the end of the book.",
    "ru": "Мне не понравился конец книги."
   },
   {
    "en": "We didn't go to the library yesterday.",
    "ru": "Мы вчера не ходили в библиотеку."
   },
   {
    "en": "Tom didn't see the ghost, but he heard strange noises.",
    "ru": "Том не видел привидения, но слышал странные звуки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери отрицание",
   "hint": "Прошлое — didn't для всех. После didn't — начальная форма глагола.",
   "items": [
    {
     "q": "Ann ___ the film. It was boring.",
     "opts": [
      {
       "t": "didn't like",
       "ok": true,
       "why": "*didn't* + начальная форма *like*."
      },
      {
       "t": "didn't liked",
       "why": "После didn't глагол без -ed: didn't like."
      },
      {
       "t": "doesn't like",
       "why": "doesn't — настоящее время. Фильм уже посмотрели (was boring) — нужно *didn't like*."
      }
     ],
     "retry": {
      "q": "Max ___ the story. It was too long.",
      "opts": [
       {
        "t": "didn't finish",
        "ok": true,
        "why": "*didn't* + начальная форма *finish*."
       },
       {
        "t": "didn't finished",
        "why": "После didn't глагол без -ed: didn't finish."
       },
       {
        "t": "doesn't finish",
        "why": "doesn't — настоящее время. Речь о прошлом (was too long) — *didn't finish*."
       }
      ]
     }
    },
    {
     "q": "We ___ to the museum last Saturday.",
     "opts": [
      {
       "t": "didn't go",
       "ok": true,
       "why": "*didn't* + начальная форма *go*."
      },
      {
       "t": "didn't went",
       "why": "went уже прошедшая форма, а прошлое показывает didn't. Нужно *didn't go*."
      },
      {
       "t": "not went",
       "why": "Отрицание в прошлом строится с did: *didn't go*."
      }
     ],
     "retry": {
      "q": "Jack ___ the treasure in the cave.",
      "opts": [
       {
        "t": "didn't find",
        "ok": true,
        "why": "*didn't* + начальная форма *find*."
       },
       {
        "t": "didn't found",
        "why": "found уже прошедшая форма, а прошлое показывает didn't. Нужно *didn't find*."
       },
       {
        "t": "not found",
        "why": "Отрицание в прошлом строится с did: *didn't find*."
       }
      ]
     }
    },
    {
     "q": "My brother ___ his homework yesterday.",
     "opts": [
      {
       "t": "didn't do",
       "ok": true,
       "why": "*didn't* + начальная форма *do*."
      },
      {
       "t": "didn't did",
       "why": "did уже есть в didn't. После него — начальная форма: *didn't do*."
      },
      {
       "t": "don't do",
       "why": "don't — настоящее время. yesterday — прошлое: *didn't do*."
      }
     ],
     "retry": {
      "q": "The children ___ any noise last night.",
      "opts": [
       {
        "t": "didn't make",
        "ok": true,
        "why": "*didn't* + начальная форма *make*."
       },
       {
        "t": "didn't made",
        "why": "made уже прошедшая форма. После didn't — начальная: *didn't make*."
       },
       {
        "t": "don't make",
        "why": "don't — настоящее время. last night — прошлое: *didn't make*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I ___ your message.",
     "opts": [
      {
       "t": "didn't get",
       "ok": true,
       "why": "*didn't* + начальная форма *get*."
      },
      {
       "t": "didn't got",
       "why": "got уже прошедшая форма. После didn't — начальная: *didn't get*."
      },
      {
       "t": "wasn't get",
       "why": "С глаголом get отрицание строится с did, а не с was: *didn't get*."
      }
     ],
     "retry": {
      "q": "Sorry, I ___ what you said.",
      "opts": [
       {
        "t": "didn't hear",
        "ok": true,
        "why": "*didn't* + начальная форма *hear*."
       },
       {
        "t": "didn't heard",
        "why": "heard уже прошедшая форма. После didn't — начальная: *didn't hear*."
       },
       {
        "t": "wasn't hear",
        "why": "С глаголом hear отрицание строится с did, а не с was: *didn't hear*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи наоборот",
   "say": "Сделай предложение отрицательным.",
   "hint": "Вставь didn't перед глаголом, а глагол верни в начальную форму: played → play, went → go.",
   "items": [
    {
     "src": "We played tennis yesterday.",
     "task": "Сделай отрицание.",
     "answers": [
      "We didn't play tennis yesterday.",
      "We did not play tennis yesterday."
     ],
     "why": "played → *didn't play*: прошлое показывает didn't, глагол без -ed.",
     "wrong": [
      {
       "a": [
        "We didn't played tennis yesterday.",
        "We did not played tennis yesterday."
       ],
       "why": "После didn't глагол без -ed: *didn't play*."
      },
      {
       "a": [
        "We don't play tennis yesterday.",
        "We do not play tennis yesterday."
       ],
       "why": "don't — настоящее время. yesterday — прошлое: *didn't play*."
      }
     ],
     "other": "Начни так: We didn't …",
     "retry": {
      "src": "Kate watched the match on TV.",
      "task": "Сделай отрицание.",
      "answers": [
       "Kate didn't watch the match on TV.",
       "Kate did not watch the match on TV."
      ],
      "why": "watched → *didn't watch*: глагол без -ed.",
      "wrong": [
       {
        "a": [
         "Kate didn't watched the match on TV.",
         "Kate did not watched the match on TV."
        ],
        "why": "После didn't глагол без -ed: *didn't watch*."
       },
       {
        "a": [
         "Kate doesn't watch the match on TV.",
         "Kate does not watch the match on TV."
        ],
        "why": "doesn't — настоящее время. Нужно *didn't watch*."
       }
      ],
      "other": "Начни так: Kate didn't …"
     }
    },
    {
     "src": "Tom went to bed early.",
     "task": "Сделай отрицание.",
     "answers": [
      "Tom didn't go to bed early.",
      "Tom did not go to bed early."
     ],
     "why": "went → *didn't go*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "Tom didn't went to bed early.",
        "Tom did not went to bed early."
       ],
       "why": "went — уже прошедшая форма. После didn't — начальная: *didn't go*."
      },
      {
       "a": [
        "Tom didn't goes to bed early."
       ],
       "why": "После didn't никаких окончаний: *didn't go*."
      }
     ],
     "other": "Начни так: Tom didn't …",
     "retry": {
      "src": "Lucy wrote a poem about the sea.",
      "task": "Сделай отрицание.",
      "answers": [
       "Lucy didn't write a poem about the sea.",
       "Lucy did not write a poem about the sea."
      ],
      "why": "wrote → *didn't write*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "Lucy didn't wrote a poem about the sea.",
         "Lucy did not wrote a poem about the sea."
        ],
        "why": "wrote — уже прошедшая форма. После didn't — начальная: *didn't write*."
       }
      ],
      "other": "Начни так: Lucy didn't …"
     }
    },
    {
     "src": "I saw the fireworks last night.",
     "task": "Сделай отрицание.",
     "answers": [
      "I didn't see the fireworks last night.",
      "I did not see the fireworks last night."
     ],
     "why": "saw → *didn't see*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "I didn't saw the fireworks last night.",
        "I did not saw the fireworks last night."
       ],
       "why": "saw — уже прошедшая форма. После didn't — начальная: *didn't see*."
      },
      {
       "a": [
        "I don't see the fireworks last night.",
        "I do not see the fireworks last night."
       ],
       "why": "don't — настоящее время. last night — прошлое: *didn't see*."
      }
     ],
     "other": "Начни так: I didn't …",
     "retry": {
      "src": "They ate pizza for dinner.",
      "task": "Сделай отрицание.",
      "answers": [
       "They didn't eat pizza for dinner.",
       "They did not eat pizza for dinner."
      ],
      "why": "ate → *didn't eat*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "They didn't ate pizza for dinner.",
         "They did not ate pizza for dinner."
        ],
        "why": "ate — уже прошедшая форма. После didn't — начальная: *didn't eat*."
       }
      ],
      "other": "Начни так: They didn't …"
     }
    },
    {
     "src": "The prince found the glass slipper.",
     "task": "Сделай отрицание.",
     "answers": [
      "The prince didn't find the glass slipper.",
      "The prince did not find the glass slipper."
     ],
     "why": "found → *didn't find*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "The prince didn't found the glass slipper.",
        "The prince did not found the glass slipper."
       ],
       "why": "found — уже прошедшая форма. После didn't — начальная: *didn't find*."
      },
      {
       "a": [
        "The prince doesn't find the glass slipper."
       ],
       "why": "doesn't — настоящее время. Нужно *didn't find*."
      }
     ],
     "other": "Начни так: The prince didn't …",
     "retry": {
      "src": "Dad took the dog for a walk.",
      "task": "Сделай отрицание.",
      "answers": [
       "Dad didn't take the dog for a walk.",
       "Dad did not take the dog for a walk."
      ],
      "why": "took → *didn't take*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "Dad didn't took the dog for a walk.",
         "Dad did not took the dog for a walk."
        ],
        "why": "took — уже прошедшая форма. После didn't — начальная: *didn't take*."
       },
       {
        "a": [
         "Dad doesn't take the dog for a walk."
        ],
        "why": "doesn't — настоящее время. Нужно *didn't take*."
       }
      ],
      "other": "Начни так: Dad didn't …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Да — нет",
   "say": "Соедини прошедшую форму с её отрицанием.",
   "hint": "После didn't — начальная форма глагола. Вспомни, от какого глагола эта прошедшая форма.",
   "items": [
    {
     "pairs": [
      {
       "l": "went",
       "r": "didn't go",
       "why": "went — прошедшая форма от *go*."
      },
      {
       "l": "saw",
       "r": "didn't see",
       "why": "saw — прошедшая форма от *see*."
      },
      {
       "l": "wrote",
       "r": "didn't write",
       "why": "wrote — прошедшая форма от *write*."
      },
      {
       "l": "bought",
       "r": "didn't buy",
       "why": "bought — прошедшая форма от *buy*."
      },
      {
       "l": "ate",
       "r": "didn't eat",
       "why": "ate — прошедшая форма от *eat*."
      },
      {
       "l": "took",
       "r": "didn't take",
       "why": "took — прошедшая форма от *take*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "found",
        "r": "didn't find",
        "why": "found — прошедшая форма от *find*."
       },
       {
        "l": "lost",
        "r": "didn't lose",
        "why": "lost — прошедшая форма от *lose*."
       },
       {
        "l": "came",
        "r": "didn't come",
        "why": "came — прошедшая форма от *come*."
       },
       {
        "l": "gave",
        "r": "didn't give",
        "why": "gave — прошедшая форма от *give*."
       },
       {
        "l": "drank",
        "r": "didn't drink",
        "why": "drank — прошедшая форма от *drink*."
       },
       {
        "l": "told",
        "r": "didn't tell",
        "why": "told — прошедшая форма от *tell*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши отрицание",
   "say": "Впиши didn't и глагол из скобок в нужной форме.",
   "hint": "didn't + начальная форма: didn't play, didn't go. Можно писать и did not.",
   "items": [
    {
     "q": "Jack climbed the beanstalk, but at first he ___ (not / see) the giant.",
     "answers": [
      "didn't see",
      "did not see"
     ],
     "why": "*didn't see*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "didn't saw",
        "did not saw"
       ],
       "why": "saw — уже прошедшая форма. После didn't — начальная: *didn't see*."
      },
      {
       "a": [
        "don't see",
        "doesn't see",
        "not saw"
       ],
       "why": "Это не прошедшее отрицание. Нужно *didn't see*."
      }
     ],
     "other": "Напиши didn't и глагол see.",
     "retry": {
      "q": "Goldilocks tried Daddy Bear's porridge, but she ___ (not / eat) it. It was too hot.",
      "answers": [
       "didn't eat",
       "did not eat"
      ],
      "why": "*didn't eat*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "didn't ate",
         "did not ate"
        ],
        "why": "ate — уже прошедшая форма. После didn't — начальная: *didn't eat*."
       },
       {
        "a": [
         "don't eat",
         "doesn't eat",
         "not ate"
        ],
        "why": "Это не прошедшее отрицание. Нужно *didn't eat*."
       }
      ],
      "other": "Напиши didn't и глагол eat."
     }
    },
    {
     "q": "I'm hungry. I ___ (not / have) breakfast this morning.",
     "answers": [
      "didn't have",
      "did not have"
     ],
     "why": "*didn't have*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "didn't had",
        "did not had"
       ],
       "why": "had — уже прошедшая форма. После didn't — начальная: *didn't have*."
      },
      {
       "a": [
        "don't have",
        "doesn't have",
        "not had"
       ],
       "why": "Это не прошедшее отрицание. Нужно *didn't have*."
      }
     ],
     "other": "Напиши didn't и глагол have.",
     "retry": {
      "q": "I'm tired. I ___ (not / sleep) well last night.",
      "answers": [
       "didn't sleep",
       "did not sleep"
      ],
      "why": "*didn't sleep*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "didn't slept",
         "did not slept"
        ],
        "why": "slept — уже прошедшая форма. После didn't — начальная: *didn't sleep*."
       },
       {
        "a": [
         "don't sleep",
         "doesn't sleep",
         "not slept"
        ],
        "why": "Это не прошедшее отрицание. Нужно *didn't sleep*."
       }
      ],
      "other": "Напиши didn't и глагол sleep."
     }
    },
    {
     "q": "Mia ___ (not / enjoy) the play. It was too long.",
     "answers": [
      "didn't enjoy",
      "did not enjoy"
     ],
     "why": "*didn't enjoy*: глагол без -ed.",
     "wrong": [
      {
       "a": [
        "didn't enjoyed",
        "did not enjoyed"
       ],
       "why": "После didn't глагол без -ed: *didn't enjoy*."
      },
      {
       "a": [
        "doesn't enjoy",
        "don't enjoy",
        "not enjoyed"
       ],
       "why": "Это не прошедшее отрицание. Нужно *didn't enjoy*."
      }
     ],
     "other": "Напиши didn't и глагол enjoy.",
     "retry": {
      "q": "The boys ___ (not / want) to go home.",
      "answers": [
       "didn't want",
       "did not want"
      ],
      "why": "*didn't want*: глагол без -ed.",
      "wrong": [
       {
        "a": [
         "didn't wanted",
         "did not wanted"
        ],
        "why": "После didn't глагол без -ed: *didn't want*."
       },
       {
        "a": [
         "don't want",
         "doesn't want",
         "not wanted"
        ],
        "why": "Это не прошедшее отрицание. Нужно *didn't want*."
       }
      ],
      "other": "Напиши didn't и глагол want."
     }
    },
    {
     "q": "Holmes looked everywhere, but he ___ (not / find) the letter.",
     "answers": [
      "didn't find",
      "did not find"
     ],
     "why": "*didn't find*: после didn't — начальная форма.",
     "wrong": [
      {
       "a": [
        "didn't found",
        "did not found"
       ],
       "why": "found — уже прошедшая форма. После didn't — начальная: *didn't find*."
      },
      {
       "a": [
        "don't find",
        "doesn't find",
        "not found"
       ],
       "why": "Это не прошедшее отрицание. Нужно *didn't find*."
      }
     ],
     "other": "Напиши didn't и глагол find.",
     "retry": {
      "q": "The Pied Piper played his pipe, but the mayor ___ (not / pay) him.",
      "answers": [
       "didn't pay",
       "did not pay"
      ],
      "why": "*didn't pay*: после didn't — начальная форма.",
      "wrong": [
       {
        "a": [
         "didn't paid",
         "did not paid"
        ],
        "why": "paid — уже прошедшая форма. После didn't — начальная: *didn't pay*."
       },
       {
        "a": [
         "don't pay",
         "doesn't pay",
         "not paid"
        ],
        "why": "Это не прошедшее отрицание. Нужно *didn't pay*."
       }
      ],
      "other": "Напиши didn't и глагол pay."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на глагол сразу после didn't: он должен быть в начальной форме.",
   "items": [
    {
     "task": "Нажми на все глаголы после didn't, которые стоят в неправильной форме.",
     "text": "Poor Max! Yesterday he didn't hear his alarm clock. He didn't had breakfast and he didn't caught the bus. At school he didn't know the answers. Then he didn't found his lunch box!",
     "ok": [
      11,
      16,
      29
     ],
     "notes": {
      "11": "Ошибка: после didn't — начальная форма: didn't *have*.",
      "16": "Ошибка: после didn't — начальная форма: didn't *catch*.",
      "29": "Ошибка: после didn't — начальная форма: didn't *find*.",
      "5": "Здесь верно: didn't *hear* — начальная форма.",
      "23": "Здесь верно: didn't *know* — начальная форма."
     },
     "why": "После didn't — только начальная форма: didn't have, didn't catch, didn't find.",
     "retry": {
      "task": "Нажми на все глаголы после didn't, которые стоят в неправильной форме.",
      "text": "What a bad trip! We didn't took our map. We didn't find the hotel, and Dad didn't spoke to anyone. We didn't see the castle. And I didn't bought any presents!",
      "ok": [
       6,
       17,
       28
      ],
      "notes": {
       "6": "Ошибка: после didn't — начальная форма: didn't *take*.",
       "17": "Ошибка: после didn't — начальная форма: didn't *speak*.",
       "28": "Ошибка: после didn't — начальная форма: didn't *buy*.",
       "11": "Здесь верно: didn't *find* — начальная форма.",
       "22": "Здесь верно: didn't *see* — начальная форма."
      },
      "why": "После didn't — только начальная форма: didn't take, didn't speak, didn't buy."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После didn't — начальная форма глагола.",
   "items": [
    {
     "q": "Четыре отрицания составлены правильно. Какое — с ошибкой?",
     "cards": [
      {
       "t": "didn't go",
       "why": "Верно: didn't + *go*."
      },
      {
       "t": "didn't see",
       "why": "Верно: didn't + *see*."
      },
      {
       "t": "didn't wrote",
       "why": "Ошибка: wrote — прошедшая форма. Нужно *didn't write*.",
       "ok": true
      },
      {
       "t": "didn't eat",
       "why": "Верно: didn't + *eat*."
      },
      {
       "t": "didn't stay",
       "why": "Верно: didn't + *stay*."
      }
     ],
     "why": "После didn't глагол всегда в начальной форме. wrote — прошедшая форма, поэтому лишнее.",
     "retry": {
      "q": "Четыре отрицания составлены правильно. Какое — с ошибкой?",
      "cards": [
       {
        "t": "didn't play",
        "why": "Верно: didn't + *play*."
       },
       {
        "t": "didn't took",
        "why": "Ошибка: took — прошедшая форма. Нужно *didn't take*.",
        "ok": true
       },
       {
        "t": "didn't buy",
        "why": "Верно: didn't + *buy*."
       },
       {
        "t": "didn't watch",
        "why": "Верно: didn't + *watch*."
       },
       {
        "t": "didn't find",
        "why": "Верно: didn't + *find*."
       }
      ],
      "why": "После didn't глагол всегда в начальной форме. took — прошедшая форма, поэтому лишнее."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мой рюкзак?",
   "hint": "О прошлом — didn't + начальная форма глагола.",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Лео вернулся из школы без рюкзака. Мама пытается понять, что случилось.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, where's your school bag?"
      },
      {
       "who": 1,
       "t": "I don't know. I ___ it home.",
       "opts": [
        {
         "t": "didn't bring",
         "ok": true,
         "why": "*didn't* + начальная форма *bring*."
        },
        {
         "t": "didn't brought",
         "why": "brought — уже прошедшая форма. После didn't — *bring*."
        },
        {
         "t": "don't bring",
         "why": "don't — настоящее время, а это уже случилось: *didn't bring*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you leave it on the bus?"
      },
      {
       "who": 1,
       "t": "No, I ___ the bus today. I walked.",
       "opts": [
        {
         "t": "didn't take",
         "ok": true,
         "why": "*didn't* + начальная форма *take*."
        },
        {
         "t": "didn't took",
         "why": "took — уже прошедшая форма. После didn't — *take*."
        },
        {
         "t": "not took",
         "why": "Отрицание в прошлом строится с did: *didn't take*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you leave it at school, then?"
      },
      {
       "who": 1,
       "t": "Maybe. I ___ it after the last lesson…",
       "opts": [
        {
         "t": "didn't see",
         "ok": true,
         "why": "*didn't* + начальная форма *see*."
        },
        {
         "t": "didn't saw",
         "why": "saw — уже прошедшая форма. После didn't — *see*."
        },
        {
         "t": "wasn't see",
         "why": "С глаголом see отрицание строится с did: *didn't see*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Leo! Look, it's here, by the door!"
      },
      {
       "who": 1,
       "t": "Oh! So I ___ it to school at all!",
       "opts": [
        {
         "t": "didn't take",
         "ok": true,
         "why": "*didn't* + начальная форма *take*: «я его вообще не брал»."
        },
        {
         "t": "didn't taked",
         "why": "У take нет формы taked. После didn't — *take*."
        },
        {
         "t": "doesn't take",
         "why": "doesn't — настоящее время и для he/she. Нужно *didn't take*."
        }
       ]
      }
     ],
     "why": "Всё это уже случилось, поэтому didn't + начальная форма: didn't bring, didn't take, didn't see.",
     "retry": {
      "names": [
       "Grace",
       "Oliver"
      ],
      "scene": "Оливер не пришёл на день рождения Грейс. На следующий день она хочет знать, почему.",
      "lines": [
       {
        "who": 0,
        "t": "Oliver, why didn't you come to my party?"
       },
       {
        "who": 1,
        "t": "Sorry, Grace! I ___ about it.",
        "opts": [
         {
          "t": "didn't know",
          "ok": true,
          "why": "*didn't* + начальная форма *know*."
         },
         {
          "t": "didn't knew",
          "why": "knew — уже прошедшая форма. После didn't — *know*."
         },
         {
          "t": "don't know",
          "why": "don't — настоящее время, а праздник уже прошёл: *didn't know*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But I sent you an invitation!"
       },
       {
        "who": 1,
        "t": "I ___ it. Did you send it to my old address?",
        "opts": [
         {
          "t": "didn't get",
          "ok": true,
          "why": "*didn't* + начальная форма *get*."
         },
         {
          "t": "didn't got",
          "why": "got — уже прошедшая форма. После didn't — *get*."
         },
         {
          "t": "not got",
          "why": "Отрицание в прошлом строится с did: *didn't get*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Maybe. And you ___ my message either?",
        "opts": [
         {
          "t": "didn't read",
          "ok": true,
          "why": "*didn't* + начальная форма *read*."
         },
         {
          "t": "didn't readed",
          "why": "У read нет формы readed. После didn't — *read*."
         },
         {
          "t": "doesn't read",
          "why": "doesn't — настоящее время. Нужно *didn't read*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___ my phone all weekend. Sorry!",
        "opts": [
         {
          "t": "didn't have",
          "ok": true,
          "why": "*didn't* + начальная форма *have*."
         },
         {
          "t": "didn't had",
          "why": "had — уже прошедшая форма. После didn't — *have*."
         },
         {
          "t": "hadn't",
          "why": "Так не говорят. «У меня не было» в прошлом — *didn't have*."
         }
        ]
       }
      ],
      "why": "Всё это уже было, поэтому didn't + начальная форма: didn't know, didn't get, didn't read, didn't have."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: стоит ли didn't (а не don't/doesn't) и в начальной ли форме глагол после него.",
   "items": [
    {
     "s": "Kate didn't came to the party.",
     "bad": 2,
     "fix": [
      "come"
     ],
     "why": "После didn't — начальная форма: *come*.",
     "wrong": [
      {
       "a": [
        "comes",
        "coming"
       ],
       "why": "После didn't — только начальная форма: *come*."
      }
     ],
     "retry": {
      "s": "We didn't won the match.",
      "bad": 2,
      "fix": [
       "win"
      ],
      "why": "После didn't — начальная форма: *win*.",
      "wrong": [
       {
        "a": [
         "wins",
         "winning"
        ],
        "why": "После didn't — только начальная форма: *win*."
       }
      ]
     }
    },
    {
     "s": "Yesterday Tom doesn't go to school.",
     "bad": 2,
     "fix": [
      "didn't",
      "did not"
     ],
     "why": "yesterday — прошлое: *didn't*.",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "don't — тоже настоящее время. Нужно *didn't*."
      }
     ],
     "retry": {
      "s": "Last summer we don't go to the seaside.",
      "bad": 3,
      "fix": [
       "didn't",
       "did not"
      ],
      "why": "last summer — прошлое: *didn't*.",
      "wrong": [
       {
        "a": [
         "doesn't",
         "does not"
        ],
        "why": "doesn't — настоящее время. Нужно *didn't*."
       }
      ]
     }
    },
    {
     "s": "Sue didn't liked the ghost story.",
     "bad": 2,
     "fix": [
      "like"
     ],
     "why": "После didn't глагол без -ed: *like*.",
     "wrong": [
      {
       "a": [
        "likes"
       ],
       "why": "После didn't — только начальная форма: *like*."
      }
     ],
     "retry": {
      "s": "My friends didn't believed my story.",
      "bad": 3,
      "fix": [
       "believe"
      ],
      "why": "После didn't глагол без -ed: *believe*.",
      "wrong": [
       {
        "a": [
         "believes"
        ],
        "why": "После didn't — только начальная форма: *believe*."
       }
      ]
     }
    },
    {
     "s": "I didn't understood the end of the film.",
     "bad": 2,
     "fix": [
      "understand"
     ],
     "why": "После didn't — начальная форма: *understand*.",
     "wrong": [
      {
       "a": [
        "understands",
        "understanded"
       ],
       "why": "После didn't — только начальная форма: *understand*."
      }
     ],
     "retry": {
      "s": "Dad didn't forgot my birthday.",
      "bad": 2,
      "fix": [
       "forget"
      ],
      "why": "После didn't — начальная форма: *forget*.",
      "wrong": [
       {
        "a": [
         "forgets",
         "forgetted"
        ],
        "why": "После didn't — только начальная форма: *forget*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Прошлое отрицание — didn't + начальная форма, для всех одинаково.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Alice didn't follow the cat.",
       "ok": true,
       "why": "Здесь всё верно: didn't + *follow*.",
       "brief": "didn't + follow."
      },
      {
       "s": "The wolf didn't ate the grandmother.",
       "ok": false,
       "why": "После didn't — начальная форма: The wolf didn't *eat* the grandmother.",
       "brief": "Нужно didn't *eat*."
      },
      {
       "s": "My sister didn't want to read the book.",
       "ok": true,
       "why": "Здесь всё верно: didn't + *want*.",
       "brief": "didn't + want."
      },
      {
       "s": "Last night Ben don't sleep well.",
       "ok": false,
       "why": "last night — прошлое: Ben *didn't* sleep well.",
       "brief": "Прошлое — *didn't*."
      },
      {
       "s": "We did not hear the bell.",
       "ok": true,
       "why": "Здесь всё верно: did not — полная форма didn't.",
       "brief": "did not = didn't."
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
        "s": "The three bears didn't find Goldilocks at first.",
        "ok": true,
        "why": "Здесь всё верно: didn't + *find*.",
        "brief": "didn't + find."
       },
       {
        "s": "Pinocchio didn't told the truth.",
        "ok": false,
        "why": "После didn't — начальная форма: Pinocchio didn't *tell* the truth.",
        "brief": "Нужно didn't *tell*."
       },
       {
        "s": "I didn't finish my project yesterday.",
        "ok": true,
        "why": "Здесь всё верно: didn't + *finish*.",
        "brief": "didn't + finish."
       },
       {
        "s": "Two days ago Jenny doesn't come to school.",
        "ok": false,
        "why": "two days ago — прошлое: Jenny *didn't* come to school.",
        "brief": "Прошлое — *didn't*."
       },
       {
        "s": "They did not visit the castle.",
        "ok": true,
        "why": "Здесь всё верно: did not — полная форма didn't.",
        "brief": "did not = didn't."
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
   "hint": "Порядок: кто + didn't + глагол в начальной форме + остальное.",
   "items": [
    {
     "ru": "Мы не видели привидения.",
     "words": [
      "we",
      "didn't",
      "see",
      "the",
      "ghost"
     ],
     "answer": "We didn't see the ghost.",
     "extra": [
      "saw"
     ],
     "extraWhy": {
      "saw": "saw — прошедшая форма. После didn't — *see*."
     },
     "why": "didn't + начальная форма *see*.",
     "wrong": [
      {
       "a": "we didn't the ghost see",
       "why": "Глагол стоит сразу после didn't: didn't see the ghost."
      }
     ],
     "other": "Начни с We didn't …",
     "retry": {
      "ru": "Она не написала письмо.",
      "words": [
       "she",
       "didn't",
       "write",
       "the",
       "letter"
      ],
      "answer": "She didn't write the letter.",
      "extra": [
       "wrote"
      ],
      "extraWhy": {
       "wrote": "wrote — прошедшая форма. После didn't — *write*."
      },
      "why": "didn't + начальная форма *write*.",
      "wrong": [
       {
        "a": "she didn't the letter write",
        "why": "Глагол стоит сразу после didn't: didn't write the letter."
       }
      ],
      "other": "Начни с She didn't …"
     }
    },
    {
     "ru": "Вчера Ник не играл в футбол.",
     "words": [
      "Nick",
      "didn't",
      "play",
      "football",
      "yesterday"
     ],
     "answer": "Nick didn't play football yesterday.",
     "alt": [
      "Yesterday Nick didn't play football."
     ],
     "extra": [
      "played"
     ],
     "extraWhy": {
      "played": "После didn't глагол без -ed: *play*."
     },
     "why": "didn't + *play*, без -ed.",
     "other": "Начни с Nick didn't … или с Yesterday …",
     "retry": {
      "ru": "На прошлой неделе мы не ходили в бассейн.",
      "words": [
       "we",
       "didn't",
       "go",
       "to",
       "the",
       "pool",
       "last",
       "week"
      ],
      "answer": "We didn't go to the pool last week.",
      "alt": [
       "Last week we didn't go to the pool."
      ],
      "extra": [
       "went"
      ],
      "extraWhy": {
       "went": "went — прошедшая форма. После didn't — *go*."
      },
      "why": "didn't + начальная форма *go*.",
      "other": "Начни с We didn't … или с Last week …"
     }
    },
    {
     "ru": "Мой брат не съел свой обед.",
     "words": [
      "my",
      "brother",
      "didn't",
      "eat",
      "his",
      "lunch"
     ],
     "answer": "My brother didn't eat his lunch.",
     "extra": [
      "doesn't"
     ],
     "extraWhy": {
      "doesn't": "doesn't — настоящее время. О прошлом — *didn't*."
     },
     "why": "didn't + начальная форма *eat*.",
     "other": "Начни с My brother didn't …",
     "retry": {
      "ru": "Моя сестра не нашла свой телефон.",
      "words": [
       "my",
       "sister",
       "didn't",
       "find",
       "her",
       "phone"
      ],
      "answer": "My sister didn't find her phone.",
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "doesn't — настоящее время. О прошлом — *didn't*."
      },
      "why": "didn't + начальная форма *find*.",
      "other": "Начни с My sister didn't …"
     }
    }
   ]
  }
 ]
};
