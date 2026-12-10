/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-question-tags-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Question tags",
 "title": "Question tags: That's…, isn't it? и have",
 "memo": {
  "rule": "Два особых случая хвостиков. *This / That is* → в хвостике {p:it}. *have* = «у кого-то есть» → хвостик с {b:have / has}; *have* в выражениях (have lunch, have fun) → хвостик с {o:do / does / did}.",
  "tables": [
   {
    "title": "This / That → it",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{g:+}",
      "*That's* your torch,\nЭто твой фонарик,",
      "{r:isn't} {p:it}?\nне так ли?"
     ],
     [
      "{g:+}",
      "*This* is the right path,\nЭто правильная тропа,",
      "{r:isn't} {p:it}?\nверно?"
     ],
     [
      "{r:−}",
      "*That* isn't my map,\nЭто не моя карта,",
      "{g:is} {p:it}?\nправда?"
     ]
    ]
   },
   {
    "title": "have: «есть» или действие?",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{b:у кого-то}\n{b:есть}",
      "You *have* a compass,\nУ тебя есть компас,",
      "{b:haven't} you?\nда?"
     ],
     [
      "{b:у кого-то}\n{b:есть}",
      "Kate *has* a tent,\nУ Кейт есть палатка,",
      "{b:hasn't} she?\nверно?"
     ],
     [
      "{o:действие}",
      "You *have* lunch at one,\nТы обедаешь в час,",
      "{o:don't} you?\nда?"
     ],
     [
      "{o:действие}",
      "Tom *has* a shower every day,\nТом каждый день принимает душ,",
      "{o:doesn't} he?\nправда?"
     ],
     [
      "{o:действие},\nпрошлое",
      "They *had* fun,\nИм было весело,",
      "{o:didn't} they?\nне так ли?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "That's your rucksack, isn't that?",
    "good": "That's your rucksack, isn't it?",
    "why": "В хвостике вместо this / that — *it*."
   },
   {
    "bad": "We have lunch at one, haven't we?",
    "good": "We have lunch at one, don't we?",
    "why": "have lunch — «обедать», действие: хвостик с *do*."
   },
   {
    "bad": "They had a great time, hadn't they?",
    "good": "They had a great time, didn't they?",
    "why": "had a great time — «отлично провели время»: хвостик с *did*."
   }
  ],
  "remember": "Спроси себя: *have* = «у меня есть»? Тогда хвостик с {b:have / has}. *have* — часть действия (have lunch, have a shower, have a party, have fun)? Тогда с {o:do / does / did}.",
  "note": "That's = That is. С *have got* хвостик всегда с have: You've got a map, haven't you?",
  "examples": [
   {
    "en": "That's your sleeping bag, isn't it?",
    "ru": "Это твой спальник, не так ли?"
   },
   {
    "en": "This isn't the way to the lake, is it?",
    "ru": "Это ведь не дорога к озеру?"
   },
   {
    "en": "Your brother has a kayak, hasn't he?",
    "ru": "У твоего брата есть каяк, да?"
   },
   {
    "en": "You have breakfast at seven, don't you?",
    "ru": "Ты завтракаешь в семь, правда?"
   },
   {
    "en": "We had a great time at the camp, didn't we?",
    "ru": "Мы отлично провели время в лагере, не так ли?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "hint": "This / That → в хвостике *it*. have = «у кого-то есть» → have / has. have в действии (have lunch, have fun) → do / does / did.",
   "items": [
    {
     "q": "That's your compass, ___?",
     "opts": [
      {
       "t": "isn't it",
       "ok": true,
       "why": "That's = That is → *isn't*, а вместо that — *it*: isn't it?"
      },
      {
       "t": "isn't that",
       "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
      },
      {
       "t": "doesn't it",
       "why": "В предложении есть is (That's = That is) — его и берём: isn't it?"
      }
     ],
     "retry": {
      "q": "This is the way to the campsite, ___?",
      "opts": [
       {
        "t": "isn't it",
        "ok": true,
        "why": "This is → *isn't*, а вместо this — *it*: isn't it?"
       },
       {
        "t": "isn't this",
        "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
       },
       {
        "t": "doesn't it",
        "why": "В предложении есть is — его и берём: isn't it?"
       }
      ]
     }
    },
    {
     "q": "You have a first-aid kit, ___?",
     "opts": [
      {
       "t": "haven't you",
       "ok": true,
       "why": "have = «у тебя есть» → хвостик с have: haven't you?"
      },
      {
       "t": "don't you",
       "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: haven't you?"
      },
      {
       "t": "aren't you",
       "why": "В предложении нет are. Есть have (у тебя есть): haven't you?"
      }
     ],
     "retry": {
      "q": "Max has a new tent, ___?",
      "opts": [
       {
        "t": "hasn't he",
        "ok": true,
        "why": "has = «у него есть» → хвостик с has: hasn't he?"
       },
       {
        "t": "doesn't he",
        "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: hasn't he?"
       },
       {
        "t": "isn't he",
        "why": "В предложении нет is. Есть has (у него есть): hasn't he?"
       }
      ]
     }
    },
    {
     "q": "We have breakfast at seven, ___?",
     "opts": [
      {
       "t": "don't we",
       "ok": true,
       "why": "have breakfast — «завтракать», это действие → хвостик с do: don't we?"
      },
      {
       "t": "haven't we",
       "why": "have breakfast — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: don't we?"
      },
      {
       "t": "aren't we",
       "why": "В предложении нет are. have breakfast — действие: don't we?"
      }
     ],
     "retry": {
      "q": "They had a great time at the camp, ___?",
      "opts": [
       {
        "t": "didn't they",
        "ok": true,
        "why": "had a great time — «отлично провели время», прошлое → didn't they?"
       },
       {
        "t": "hadn't they",
        "why": "had a great time — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't they?"
       },
       {
        "t": "weren't they",
        "why": "В предложении нет were. had a great time — действие в прошлом: didn't they?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "have или do?",
   "say": "Каким будет хвостик у каждого предложения?",
   "hint": "have = «у кого-то есть» (и have got) → haven't / hasn't. have в действии (have lunch, have a shower, have fun) → don't / doesn't / didn't.",
   "items": [
    {
     "cols": [
      "haven't / hasn't",
      "don't / doesn't / didn't"
     ],
     "why": "have = «у кого-то есть» и have got → haven't / hasn't; have в действии → don't / doesn't / didn't.",
     "cards": [
      {
       "t": "You have a torch, …",
       "c": 0,
       "why": "have = «у тебя есть»: haven't you?"
      },
      {
       "t": "Lucy has a sleeping bag, …",
       "c": 0,
       "why": "has = «у неё есть»: hasn't she?"
      },
      {
       "t": "You've got a map, …",
       "c": 0,
       "why": "have got — всегда с have: haven't you?"
      },
      {
       "t": "You have lunch at one, …",
       "c": 1,
       "why": "have lunch — «обедать», действие: don't you?"
      },
      {
       "t": "Tom has a shower every morning, …",
       "c": 1,
       "why": "have a shower — «принимать душ», действие: doesn't he?"
      },
      {
       "t": "They had fun at the camp, …",
       "c": 1,
       "why": "had fun — «веселились», действие в прошлом: didn't they?"
      },
      {
       "t": "We had a rest after the climb, …",
       "c": 1,
       "why": "had a rest — «отдохнули», действие в прошлом: didn't we?"
      }
     ],
     "retry": {
      "cols": [
       "haven't / hasn't",
       "don't / doesn't / didn't"
      ],
      "why": "have = «у кого-то есть» и have got → haven't / hasn't; have в действии → don't / doesn't / didn't.",
      "cards": [
       {
        "t": "Your brother has a canoe, …",
        "c": 0,
        "why": "has = «у него есть»: hasn't he?"
       },
       {
        "t": "We have two tents, …",
        "c": 0,
        "why": "have = «у нас есть»: haven't we?"
       },
       {
        "t": "She's got a compass, …",
        "c": 0,
        "why": "has got — всегда с has: hasn't she?"
       },
       {
        "t": "You have dinner at seven, …",
        "c": 1,
        "why": "have dinner — «ужинать», действие: don't you?"
       },
       {
        "t": "Ann has a swim every day, …",
        "c": 1,
        "why": "have a swim — «плавать, купаться», действие: doesn't she?"
       },
       {
        "t": "They had a party on Saturday, …",
        "c": 1,
        "why": "had a party — «устроили вечеринку», прошлое: didn't they?"
       },
       {
        "t": "You had a look at the map, …",
        "c": 1,
        "why": "had a look — «посмотрел», действие в прошлом: didn't you?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши хвостик",
   "say": "Напиши два слова, например: isn't it.",
   "hint": "This / That → *it*. have = «у кого-то есть» → have / has. have в действии → do / does / did. Знак — наоборот.",
   "items": [
    {
     "q": "That's Kate's rucksack, ___?",
     "answers": [
      "isn't it",
      "is it not"
     ],
     "why": "That's = That is → *isn't*, вместо that — *it*: isn't it?",
     "wrong": [
      {
       "a": [
        "isn't that"
       ],
       "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
      },
      {
       "a": [
        "isn't she"
       ],
       "why": "Речь о рюкзаке, а не о Кейт. That's … → *it*: isn't it?"
      },
      {
       "a": [
        "is it"
       ],
       "why": "Предложение «+» → хвостик с not: isn't it?"
      }
     ],
     "other": "That's = That is. Нужно: isn't + it.",
     "retry": {
      "q": "This is your first hike, ___?",
      "answers": [
       "isn't it",
       "is it not"
      ],
      "why": "This is → *isn't*, вместо this — *it*: isn't it?",
      "wrong": [
       {
        "a": [
         "isn't this"
        ],
        "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
       },
       {
        "a": [
         "aren't you"
        ],
        "why": "Предложение начинается с This, а не с you. This → *it*: isn't it?"
       },
       {
        "a": [
         "is it"
        ],
        "why": "Предложение «+» → хвостик с not: isn't it?"
       }
      ],
      "other": "This is. Нужно: isn't + it."
     }
    },
    {
     "q": "Your parents have a boat, ___?",
     "answers": [
      "haven't they",
      "have they not"
     ],
     "why": "have = «у них есть» → хвостик с have: haven't they?",
     "wrong": [
      {
       "a": [
        "don't they"
       ],
       "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: haven't they?"
      },
      {
       "a": [
        "have they"
       ],
       "why": "Предложение «+» → хвостик с not: haven't they?"
      },
      {
       "a": [
        "haven't your parents"
       ],
       "why": "В хвостике — местоимение: родители — they: haven't they?"
      }
     ],
     "other": "have = «у них есть». Нужно: haven't + they.",
     "retry": {
      "q": "Sam has a big family, ___?",
      "answers": [
       "hasn't he",
       "has he not"
      ],
      "why": "has = «у него есть» → хвостик с has: hasn't he?",
      "wrong": [
       {
        "a": [
         "doesn't he"
        ],
        "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: hasn't he?"
       },
       {
        "a": [
         "isn't he"
        ],
        "why": "В предложении нет is. Есть has (у него есть): hasn't he?"
       },
       {
        "a": [
         "hasn't sam"
        ],
        "why": "В хвостике — местоимение: Сэм — he: hasn't he?"
       }
      ],
      "other": "has = «у него есть». Нужно: hasn't + he."
     }
    },
    {
     "q": "You have lunch at school, ___?",
     "answers": [
      "don't you",
      "do you not"
     ],
     "why": "have lunch — «обедать», это действие → хвостик с do: don't you?",
     "wrong": [
      {
       "a": [
        "haven't you"
       ],
       "why": "have lunch — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: don't you?"
      },
      {
       "a": [
        "do you"
       ],
       "why": "Предложение «+» → хвостик с not: don't you?"
      },
      {
       "a": [
        "aren't you"
       ],
       "why": "В предложении нет are. have lunch — действие: don't you?"
      }
     ],
     "other": "have lunch — действие. Нужно: don't + you.",
     "retry": {
      "q": "Emma has a bath every evening, ___?",
      "answers": [
       "doesn't she",
       "does she not"
      ],
      "why": "have a bath — «принимать ванну», это действие → хвостик с does: doesn't she?",
      "wrong": [
       {
        "a": [
         "hasn't she"
        ],
        "why": "has a bath — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: doesn't she?"
       },
       {
        "a": [
         "does she"
        ],
        "why": "Предложение «+» → хвостик с not: doesn't she?"
       },
       {
        "a": [
         "don't she"
        ],
        "why": "don't — для I, you, we, they. Эмма — she: doesn't she?"
       }
      ],
      "other": "have a bath — действие. Нужно: doesn't + she."
     }
    },
    {
     "q": "We had a great time at the festival, ___?",
     "answers": [
      "didn't we",
      "did we not"
     ],
     "why": "had a great time — «отлично провели время», прошлое → didn't we?",
     "wrong": [
      {
       "a": [
        "hadn't we"
       ],
       "why": "had a great time — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't we?"
      },
      {
       "a": [
        "weren't we"
       ],
       "why": "В предложении нет were. had a great time — действие в прошлом: didn't we?"
      },
      {
       "a": [
        "don't we"
       ],
       "why": "had — прошлое, значит *did*: didn't we?"
      }
     ],
     "other": "had a great time — действие в прошлом. Нужно: didn't + we.",
     "retry": {
      "q": "Jack had a bad dream last night, ___?",
      "answers": [
       "didn't he",
       "did he not"
      ],
      "why": "had a bad dream — «видел плохой сон», прошлое → didn't he?",
      "wrong": [
       {
        "a": [
         "hadn't he"
        ],
        "why": "had a bad dream — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't he?"
       },
       {
        "a": [
         "doesn't he"
        ],
        "why": "had — прошлое, значит *did*: didn't he?"
       },
       {
        "a": [
         "wasn't he"
        ],
        "why": "В предложении нет was. had a bad dream — действие в прошлом: didn't he?"
       }
      ],
      "other": "had a bad dream — действие в прошлом. Нужно: didn't + he."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сборы в поход",
   "say": "Выбери хвостик в каждой реплике.",
   "hint": "This / That → *it*. have = «у кого-то есть» → have / has. have в действии (have lunch, have a picnic) → do / does / did.",
   "items": [
    {
     "names": [
      "Kate",
      "Josh"
     ],
     "scene": "Кейт и Джош собираются в двухдневный поход.",
     "lines": [
      {
       "who": 0,
       "t": "Let's check our kit. You have a compass, ___?",
       "opts": [
        {
         "t": "haven't you",
         "ok": true,
         "why": "have = «у тебя есть» → haven't you?"
        },
        {
         "t": "don't you",
         "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: haven't you?"
        },
        {
         "t": "aren't you",
         "why": "В предложении нет are. Есть have (у тебя есть): haven't you?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it's in my bag. And that's your torch on the table, ___?",
       "opts": [
        {
         "t": "isn't it",
         "ok": true,
         "why": "that's = that is, вместо that — *it*: isn't it?"
        },
        {
         "t": "isn't that",
         "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
        },
        {
         "t": "doesn't it",
         "why": "В предложении есть is (that's) — его и берём: isn't it?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, thanks! We usually have lunch at about one, ___?",
       "opts": [
        {
         "t": "don't we",
         "ok": true,
         "why": "have lunch — «обедать», действие → don't we?"
        },
        {
         "t": "haven't we",
         "why": "have lunch — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: don't we?"
        },
        {
         "t": "aren't we",
         "why": "В предложении нет are. have lunch — действие: don't we?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. Last year we had a picnic by the lake, ___? Let's do it again!",
       "opts": [
        {
         "t": "didn't we",
         "ok": true,
         "why": "had a picnic — «устроили пикник», прошлое → didn't we?"
        },
        {
         "t": "hadn't we",
         "why": "had a picnic — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't we?"
        },
        {
         "t": "weren't we",
         "why": "В предложении нет were. had a picnic — действие в прошлом: didn't we?"
        }
       ]
      }
     ],
     "why": "have a compass — «у тебя есть» → haven't you; that's your torch → isn't it; have lunch, had a picnic — действия → don't we, didn't we.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия и Лео на скалодроме после тренировки.",
      "lines": [
       {
        "who": 0,
        "t": "That was fun! This is your first time here, ___?",
        "opts": [
         {
          "t": "isn't it",
          "ok": true,
          "why": "This is → *isn't*, вместо this — *it*: isn't it?"
         },
         {
          "t": "isn't this",
          "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
         },
         {
          "t": "aren't you",
          "why": "Предложение начинается с This, а не с you: isn't it?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is! You have your own climbing shoes, ___?",
        "opts": [
         {
          "t": "haven't you",
          "ok": true,
          "why": "have = «у тебя есть» → haven't you?"
         },
         {
          "t": "don't you",
          "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: haven't you?"
         },
         {
          "t": "aren't you",
          "why": "В предложении нет are. Есть have (у тебя есть): haven't you?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, they were a birthday present. You had a good time, ___?",
        "opts": [
         {
          "t": "didn't you",
          "ok": true,
          "why": "had a good time — «хорошо провёл время», прошлое → didn't you?"
         },
         {
          "t": "hadn't you",
          "why": "had a good time — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't you?"
         },
         {
          "t": "weren't you",
          "why": "В предложении нет were. had a good time — действие в прошлом: didn't you?"
         }
        ]
       },
       {
        "who": 1,
        "t": "A great time! Oh, that's your water bottle on the bench, ___?",
        "opts": [
         {
          "t": "isn't it",
          "ok": true,
          "why": "that's = that is, вместо that — *it*: isn't it?"
         },
         {
          "t": "isn't that",
          "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
         },
         {
          "t": "doesn't it",
          "why": "В предложении есть is (that's) — его и берём: isn't it?"
         }
        ]
       }
      ],
      "why": "This is → isn't it; have = «у тебя есть» → haven't you; had a good time — действие → didn't you; that's → isn't it."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку в хвостике",
   "say": "Нажми на неверное слово и выбери правильное.",
   "hint": "Проверь хвостик: вместо this / that — it; «у кого-то есть» и have got — have / has; have в действии — do / does / did.",
   "items": [
    {
     "s": "That's your sleeping bag, isn't that?",
     "bad": 5,
     "fix": [
      "it"
     ],
     "opts": [
      "it",
      "this",
      "you"
     ],
     "why": "Вместо this / that в хвостике — *it*: isn't it?",
     "wrong": [
      {
       "a": [
        "this"
       ],
       "why": "this / that в хвостике не повторяют — нужно *it*."
      },
      {
       "a": [
        "you"
       ],
       "why": "Речь о спальнике, а не о тебе: isn't *it*?"
      }
     ],
     "pick": {
      "4": "*isn't* — верно: That's = That is → isn't."
     },
     "retry": {
      "s": "This is the right path, isn't this?",
      "bad": 6,
      "fix": [
       "it"
      ],
      "opts": [
       "it",
       "that",
       "you"
      ],
      "why": "Вместо this / that в хвостике — *it*: isn't it?",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "this / that в хвостике не ставят — нужно *it*."
       },
       {
        "a": [
         "you"
        ],
        "why": "Речь о тропе, а не о тебе: isn't *it*?"
       }
      ],
      "pick": {
       "5": "*isn't* — верно: This is → isn't."
      }
     }
    },
    {
     "s": "We have dinner at eight, haven't we?",
     "bad": 5,
     "fix": [
      "don't"
     ],
     "opts": [
      "don't",
      "aren't",
      "doesn't"
     ],
     "why": "have dinner — «ужинать», это действие → хвостик с do: don't we?",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "В предложении нет are. have dinner — действие: don't we?"
      },
      {
       "a": [
        "doesn't"
       ],
       "why": "doesn't — для he, she, it. У нас we: don't we?"
      }
     ],
     "pick": {
      "6": "*we* — верно: в предложении we."
     },
     "retry": {
      "s": "They had a good time at the festival, hadn't they?",
      "bad": 8,
      "fix": [
       "didn't"
      ],
      "opts": [
       "didn't",
       "weren't",
       "don't"
      ],
      "why": "had a good time — «хорошо провели время», действие в прошлом → didn't they?",
      "wrong": [
       {
        "a": [
         "weren't"
        ],
        "why": "В предложении нет were. had a good time — действие в прошлом: didn't they?"
       },
       {
        "a": [
         "don't"
        ],
        "why": "had — прошлое, значит *did*: didn't they?"
       }
      ],
      "pick": {
       "9": "*they* — верно: в предложении they."
      }
     }
    },
    {
     "s": "Lisa has got a new kayak, doesn't she?",
     "bad": 6,
     "fix": [
      "hasn't"
     ],
     "opts": [
      "hasn't",
      "isn't",
      "didn't"
     ],
     "why": "has got — всегда с has: hasn't she?",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "В предложении нет is. Есть has got: hasn't she?"
      },
      {
       "a": [
        "didn't"
       ],
       "why": "Это не прошлое, и в предложении есть has (has got): hasn't she?"
      }
     ],
     "pick": {
      "7": "*she* — верно: Лиза — she."
     },
     "retry": {
      "s": "You've got a map, don't you?",
      "bad": 4,
      "fix": [
       "haven't"
      ],
      "opts": [
       "haven't",
       "aren't",
       "didn't"
      ],
      "why": "You've got = You have got — с have got хвостик с have: haven't you?",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "В предложении нет are. Есть have got (You've got): haven't you?"
       },
       {
        "a": [
         "didn't"
        ],
        "why": "Это не прошлое, и в предложении есть have (You've got): haven't you?"
       }
      ],
      "pick": {
       "5": "*you* — верно: в предложении you."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери хвостик",
   "say": "Соедини предложение и его хвостик.",
   "hint": "This / That → it. «У кого-то есть» → haven't / hasn't. have в действии → don't / doesn't / didn't. Предложение «−» → хвостик «+».",
   "items": [
    {
     "pairs": [
      {
       "l": "That's your tent,",
       "r": "isn't it?",
       "why": "That's = That is, вместо that — it: isn't it?"
      },
      {
       "l": "You have a sleeping bag,",
       "r": "haven't you?",
       "why": "have = «у тебя есть»: haven't you?"
      },
      {
       "l": "You have a swim every morning,",
       "r": "don't you?",
       "why": "have a swim — действие: don't you?"
      },
      {
       "l": "Ann has two brothers,",
       "r": "hasn't she?",
       "why": "has = «у неё есть»: hasn't she?"
      },
      {
       "l": "They had a picnic yesterday,",
       "r": "didn't they?",
       "why": "had a picnic — действие в прошлом: didn't they?"
      },
      {
       "l": "This isn't your map,",
       "r": "is it?",
       "why": "Предложение «−» (isn't) → хвостик «+»: is it?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "This is the start of the trail,",
        "r": "isn't it?",
        "why": "This is, вместо this — it: isn't it?"
       },
       {
        "l": "We have enough water,",
        "r": "haven't we?",
        "why": "have = «у нас есть»: haven't we?"
       },
       {
        "l": "We have breakfast at eight,",
        "r": "don't we?",
        "why": "have breakfast — действие: don't we?"
       },
       {
        "l": "Tom has a dog,",
        "r": "hasn't he?",
        "why": "has = «у него есть»: hasn't he?"
       },
       {
        "l": "You had a shower,",
        "r": "didn't you?",
        "why": "had a shower — действие в прошлом: didn't you?"
       },
       {
        "l": "That isn't Ben's torch,",
        "r": "is it?",
        "why": "Предложение «−» (isn't) → хвостик «+», вместо that — it: is it?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "say": "Перепиши предложение целиком и добавь хвостик.",
   "hint": "This / That → *it*. have = «у кого-то есть» → have / has. have в действии → do / does / did. Знак — наоборот.",
   "items": [
    {
     "src": "That's the way to the lake.",
     "task": "Добавь хвостик.",
     "answers": [
      "That's the way to the lake, isn't it?",
      "That is the way to the lake, isn't it?"
     ],
     "why": "That's = That is → *isn't*, вместо that — *it*.",
     "wrong": [
      {
       "a": [
        "That's the way to the lake, isn't that?",
        "That is the way to the lake, isn't that?"
       ],
       "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
      },
      {
       "a": [
        "That's the way to the lake, is it?",
        "That is the way to the lake, is it?"
       ],
       "why": "Предложение «+» → хвостик с not: isn't it?"
      }
     ],
     "other": "Схема: That's the way to the lake, isn't it?",
     "retry": {
      "src": "This is your helmet.",
      "task": "Добавь хвостик.",
      "answers": [
       "This is your helmet, isn't it?"
      ],
      "why": "This is → *isn't*, вместо this — *it*.",
      "wrong": [
       {
        "a": [
         "This is your helmet, isn't this?"
        ],
        "why": "В хвостике this / that не повторяют — ставят *it*: isn't it?"
       },
       {
        "a": [
         "This is your helmet, aren't you?"
        ],
        "why": "Предложение начинается с This, а не с you: isn't it?"
       }
      ],
      "other": "Схема: This is your helmet, isn't it?"
     }
    },
    {
     "src": "You have a first-aid kit.",
     "task": "Добавь хвостик.",
     "answers": [
      "You have a first-aid kit, haven't you?"
     ],
     "why": "have = «у тебя есть» → хвостик с have: haven't you?",
     "wrong": [
      {
       "a": [
        "You have a first-aid kit, don't you?"
       ],
       "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: haven't you?"
      },
      {
       "a": [
        "You have a first-aid kit, have you?"
       ],
       "why": "Предложение «+» → хвостик с not: haven't you?"
      }
     ],
     "other": "Схема: You have a first-aid kit, haven't you?",
     "retry": {
      "src": "Your sister has a horse.",
      "task": "Добавь хвостик.",
      "answers": [
       "Your sister has a horse, hasn't she?"
      ],
      "why": "has = «у неё есть» → хвостик с has: hasn't she?",
      "wrong": [
       {
        "a": [
         "Your sister has a horse, doesn't she?"
        ],
        "why": "По правилу: *have / has* = «у кого-то есть» → хвостик с have: hasn't she?"
       },
       {
        "a": [
         "Your sister has a horse, hasn't your sister?"
        ],
        "why": "В хвостике — местоимение: сестра — she."
       }
      ],
      "other": "Схема: Your sister has a horse, hasn't she?"
     }
    },
    {
     "src": "You had a good rest.",
     "task": "Добавь хвостик.",
     "answers": [
      "You had a good rest, didn't you?"
     ],
     "why": "had a rest — «отдохнул», действие в прошлом → didn't you?",
     "wrong": [
      {
       "a": [
        "You had a good rest, hadn't you?"
       ],
       "why": "had a rest — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: didn't you?"
      },
      {
       "a": [
        "You had a good rest, don't you?"
       ],
       "why": "had — прошлое, значит *did*: didn't you?"
      }
     ],
     "other": "Схема: You had a good rest, didn't you?",
     "retry": {
      "src": "Your dad has a coffee every morning.",
      "task": "Добавь хвостик.",
      "answers": [
       "Your dad has a coffee every morning, doesn't he?"
      ],
      "why": "have a coffee — «пить кофе», действие → doesn't he?",
      "wrong": [
       {
        "a": [
         "Your dad has a coffee every morning, hasn't he?"
        ],
        "why": "has a coffee — это действие, а не «у кого-то есть». С такими выражениями хвостик с do / does / did: doesn't he?"
       },
       {
        "a": [
         "Your dad has a coffee every morning, didn't he?"
        ],
        "why": "Это не прошлое (has, every morning): doesn't he?"
       }
      ],
      "other": "Схема: Your dad has a coffee every morning, doesn't he?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "This / That → it. «У кого-то есть» и have got → have / has. have в действии → do / does / did.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "That's your rucksack, isn't it?",
       "ok": true,
       "why": "Всё верно: That's → isn't it.",
       "brief": "That → it."
      },
      {
       "s": "We have lunch at twelve, haven't we?",
       "ok": false,
       "why": "have lunch — действие, нужно *don't we?*",
       "brief": "have lunch → don't we."
      },
      {
       "s": "You've got a torch, haven't you?",
       "ok": true,
       "why": "Всё верно: have got → haven't you.",
       "brief": "have got → haven't."
      },
      {
       "s": "They had a great day, didn't they?",
       "ok": true,
       "why": "Всё верно: had a great day — действие в прошлом → didn't they.",
       "brief": "had a great day → didn't."
      },
      {
       "s": "This is your compass, isn't this?",
       "ok": false,
       "why": "Вместо this в хвостике — *it*: isn't it?",
       "brief": "This → it."
      }
     ],
     "why": "This / That → it; have = «у кого-то есть» и have got → have / has; have в действии → do / does / did.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "This is the right bus, isn't it?",
        "ok": true,
        "why": "Всё верно: This is → isn't it.",
        "brief": "This → it."
       },
       {
        "s": "She has a shower after training, hasn't she?",
        "ok": false,
        "why": "have a shower — действие, нужно *doesn't she?*",
        "brief": "have a shower → doesn't."
       },
       {
        "s": "You have two cousins, haven't you?",
        "ok": true,
        "why": "Всё верно: have = «у тебя есть» → haven't you.",
        "brief": "«у тебя есть» → haven't."
       },
       {
        "s": "We had a lot of fun, hadn't we?",
        "ok": false,
        "why": "had fun — действие в прошлом, нужно *didn't we?*",
        "brief": "had fun → didn't."
       },
       {
        "s": "That isn't your bike, is it?",
        "ok": true,
        "why": "Всё верно: isn't (−) → is it (+), вместо that — it.",
        "brief": "That → it."
       }
      ],
      "why": "This / That → it; have = «у кого-то есть» и have got → have / has; have в действии → do / does / did."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have = «у кого-то есть» → хвостик с have / has. have в действии (have a party, have lunch) → do / does / did.",
   "items": [
    {
     "q": "У какого предложения хвостик будет с did, а не с have / has?",
     "cards": [
      {
       "t": "You have a big garden …",
       "why": "have = «у тебя есть»: haven't you?"
      },
      {
       "t": "Sue has a horse …",
       "why": "has = «у неё есть»: hasn't she?"
      },
      {
       "t": "You've got a compass …",
       "why": "have got: haven't you?"
      },
      {
       "t": "They had a party last week …",
       "ok": true,
       "why": "had a party — «устроили вечеринку», действие в прошлом: didn't they?"
      },
      {
       "t": "We have two tents …",
       "why": "have = «у нас есть»: haven't we?"
      }
     ],
     "why": "had a party — действие, хвостик с did. В остальных have = «у кого-то есть» — хвостик с have / has.",
     "retry": {
      "q": "У какого предложения хвостик будет с has, а не с do / does / did?",
      "cards": [
       {
        "t": "You have lunch at one …",
        "why": "have lunch — действие: don't you?"
       },
       {
        "t": "He has a shower every day …",
        "why": "have a shower — действие: doesn't he?"
       },
       {
        "t": "We had a great time …",
        "why": "had a great time — действие в прошлом: didn't we?"
       },
       {
        "t": "She has three cats …",
        "ok": true,
        "why": "has = «у неё есть»: hasn't she?"
       },
       {
        "t": "They have breakfast early …",
        "why": "have breakfast — действие: don't they?"
       }
      ],
      "why": "She has three cats — «у неё есть», хвостик с has. В остальных have — часть действия: do / does / did."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала всё предложение, потом запятая и хвостик. This / That → it; have в действии → do / did.",
   "items": [
    {
     "ru": "Это твой спальник, не так ли?",
     "words": [
      "that's",
      "your",
      "sleeping",
      "bag,",
      "isn't",
      "it?"
     ],
     "extra": [
      "that?"
     ],
     "answer": "That's your sleeping bag, isn't it?",
     "why": "That's = That is → isn't, вместо that — *it*.",
     "extraWhy": {
      "that?": "В хвостике that не повторяют — нужно *it*."
     },
     "other": "Начни с That's your…, хвостик — в конце.",
     "retry": {
      "ru": "Это начало тропы, правда?",
      "words": [
       "this",
       "is",
       "the",
       "start",
       "of",
       "the",
       "trail,",
       "isn't",
       "it?"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "This is the start of the trail, isn't it?",
      "why": "This is → isn't, вместо this — *it*.",
      "extraWhy": {
       "doesn't": "В предложении есть is — его и берём: isn't it?"
      },
      "other": "Начни с This is the start…, хвостик — в конце."
     }
    },
    {
     "ru": "Вы вчера отлично провели время, не так ли?",
     "words": [
      "you",
      "had",
      "a",
      "great",
      "time",
      "yesterday,",
      "didn't",
      "you?"
     ],
     "extra": [
      "hadn't"
     ],
     "answer": "You had a great time yesterday, didn't you?",
     "why": "had a great time — действие в прошлом → *didn't you?*",
     "extraWhy": {
      "hadn't": "had a great time — действие, а не «у вас есть»: хвостик с did."
     },
     "other": "Начни с You had a great time…, хвостик — в конце.",
     "retry": {
      "ru": "Они обедают в два часа, не так ли?",
      "words": [
       "they",
       "have",
       "lunch",
       "at",
       "two,",
       "don't",
       "they?"
      ],
      "extra": [
       "haven't"
      ],
      "answer": "They have lunch at two, don't they?",
      "why": "have lunch — действие → *don't they?*",
      "extraWhy": {
       "haven't": "have lunch — действие, а не «у них есть»: хвостик с do."
      },
      "other": "Начни с They have lunch…, хвостик — в конце."
     }
    }
   ]
  }
 ]
};
