/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-relative-clauses-of-which",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: most of whom, some of which, the roof of which",
 "memo": {
  "rule": "Говорим о *части группы* («большинство из которых», «оба из которых») или о *части предмета* («крыша которого») — нужно {p:of} + {b:whom} / {b:which} или {b:whose}.",
  "table": {
   "title": "«Чей», «которого» — у предметов",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:whose} + слово\n(без the)",
     "a house {b:whose} roof is red\nдом, крыша которого красная"
    ],
    [
     "the + слово + {b:of which}",
     "a house the roof {b:of which} is red\nдом, крыша которого красная"
    ],
    [
     "{b:of which} + the + слово",
     "the book {b:of which} the first page is missing\nкнига, у которой нет первой страницы"
    ]
   ]
  },
  "tables": [
   {
    "title": "Часть группы: some of, most of, both of…",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "люди:\n{p:most of} {b:whom}",
      "I have two cousins{o:,} {p:both of} {b:whom} live in Canada.\nУ меня два двоюродных брата, и оба живут в Канаде."
     ],
     [
      "предметы:\n{p:most of} {b:which}",
      "We got lots of presents{o:,} {p:most of} {b:which} were books.\nНам подарили много подарков, большинство из них — книги."
     ],
     [
      "чьи:\n{p:some of} {b:whose}",
      "I've got ten classmates{o:,} {p:some of} {b:whose} parents are doctors.\nУ меня десять одноклассников, у некоторых из них родители — врачи."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two cousins, both of them live in Canada",
    "good": "two cousins, both of whom live in Canada",
    "why": "Чтобы связать в одно предложение — *whom*, не them."
   },
   {
    "bad": "forty guests, most of who were late",
    "good": "forty guests, most of whom were late",
    "why": "После *of* о людях — только *whom*."
   },
   {
    "bad": "a castle whose the walls are thick",
    "good": "a castle whose walls are thick",
    "why": "После *whose* — без the."
   }
  ],
  "remember": "*some of / most of / both of…* + связка — всегда после {o:запятой}. После {p:of}: люди — {b:whom}, предметы — {b:which}. {r:Не who, не that, не them}.",
  "note": "Перед of бывает: some, many, most, half, all, both, none, one, two… *none of whom* — никто из них. Часть предмета: whose roof = the roof of which.",
  "examples": [
   {
    "en": "There were fifty guests at the wedding, most of whom were relatives.",
    "ru": "На свадьбе было пятьдесят гостей, большинство из которых — родственники."
   },
   {
    "en": "We made twenty lanterns, half of which we gave to our neighbours.",
    "ru": "Мы сделали двадцать фонариков, половину из которых подарили соседям."
   },
   {
    "en": "That's the old castle whose walls are three metres thick.",
    "ru": "Это тот старый замок, стены которого толщиной три метра."
   },
   {
    "en": "Grandma has a recipe book, the first page of which is missing.",
    "ru": "У бабушки есть книга рецептов, первой страницы которой не хватает."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После of: люди — whom, предметы — which. Не them: с ним получится два предложения без союза. Часть предмета — whose + слово без the.",
   "items": [
    {
     "q": "I've got two older sisters, ___ are married.",
     "opts": [
      {
       "t": "both of whom",
       "ok": true,
       "why": "Сёстры — люди, после *of* — *whom*: both of whom («обе из которых»)."
      },
      {
       "t": "both of who",
       "why": "После предлога *of* — только *whom*, не who."
      },
      {
       "t": "both of them",
       "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *both of whom*."
      }
     ],
     "retry": {
      "q": "We visited lots of castles in Scotland, ___ were over 500 years old.",
      "opts": [
       {
        "t": "most of which",
        "ok": true,
        "why": "Замки — предметы, после *of* — *which*: most of which («большинство из которых»)."
       },
       {
        "t": "most of that",
        "why": "После предлога that не ставят: most of *which*."
       },
       {
        "t": "most of them",
        "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *most of which*."
       }
      ]
     }
    },
    {
     "q": "That's the old house ___ roof was damaged in the storm.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Дом, крыша которого…» — *whose* + слово без the: whose roof."
      },
      {
       "t": "who's",
       "why": "*who's* = who is («кто есть»). Здесь «чья крыша» — *whose*."
      },
      {
       "t": "which",
       "why": "*which roof* значило бы «какая крыша». «Крыша которого» — *whose roof* (или the roof of which)."
      }
     ],
     "retry": {
      "q": "Grandma has a cookbook ___ first page is missing.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Книга, первой страницы которой нет» — *whose* + слово без the: whose first page."
       },
       {
        "t": "who's",
        "why": "*who's* = who is («кто есть»). Здесь «чья страница» — *whose*."
       },
       {
        "t": "which",
        "why": "*which first page* значило бы «какая первая страница». «Страница которой» — *whose first page* (или the first page of which)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Смотри, о чём начало: люди — of whom, предметы — of which, «чьи» — whose. И подходит ли по смыслу: two — both.",
   "items": [
    {
     "pairs": [
      {
       "l": "The festival has lots of concerts,",
       "r": "most of which are free.",
       "why": "Концерты — предметы, события: *most of which*."
      },
      {
       "l": "I've got two older brothers,",
       "r": "both of whom are at university.",
       "why": "Братьев двое, это люди: *both of whom*."
      },
      {
       "l": "Our class has 25 pupils,",
       "r": "some of whose parents came to the show.",
       "why": "«Родители некоторых из них» — *some of whose parents*."
      },
      {
       "l": "We received over a hundred cards,",
       "r": "half of which came from abroad.",
       "why": "Открытки — предметы: *half of which*."
      },
      {
       "l": "The village has 300 people,",
       "r": "many of whom are farmers.",
       "why": "Жители — люди: *many of whom*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We bought lots of fireworks,",
        "r": "most of which were very loud.",
        "why": "Фейерверки — предметы: *most of which*."
       },
       {
        "l": "I invited my two grandmothers,",
        "r": "both of whom came early.",
        "why": "Бабушек двое, это люди: *both of whom*."
       },
       {
        "l": "Our street has lots of old houses,",
        "r": "some of whose gardens are huge.",
        "why": "«Сады некоторых из них» — *some of whose gardens*."
       },
       {
        "l": "Dad took 200 photos at the wedding,",
        "r": "half of which were blurry.",
        "why": "Фотографии — предметы: *half of which*."
       },
       {
        "l": "Thirty guests came to the party,",
        "r": "many of whom danced till midnight.",
        "why": "Гости — люди: *many of whom*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "После of: люди — whom, предметы — which (не who, не that, не them).",
   "items": [
    {
     "q": "There were thirty guests at the party, most of ___ were my dad's friends.",
     "answers": [
      "whom"
     ],
     "why": "Гости — люди, после *of* — *whom*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После предлога *of* — только *whom*."
      },
      {
       "a": [
        "them"
       ],
       "why": "С *them* получится два предложения без союза. Чтобы связать в одно — *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а гости — люди: *whom*."
      }
     ],
     "other": "Одно слово — связка о людях после of.",
     "retry": {
      "q": "I have three uncles, all of ___ play the guitar.",
      "answers": [
       "whom"
      ],
      "why": "Дяди — люди, после *of* — *whom*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "После предлога *of* — только *whom*."
       },
       {
        "a": [
         "them"
        ],
        "why": "С *them* получится два предложения без союза. Чтобы связать в одно — *whom*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а дяди — люди: *whom*."
       }
      ],
      "other": "Одно слово — связка о людях после of."
     }
    },
    {
     "q": "We bought twenty balloons, half of ___ burst before the party.",
     "answers": [
      "which"
     ],
     "why": "Шарики — предметы, после *of* — *which*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После предлога that не ставят: *which*."
      },
      {
       "a": [
        "them"
       ],
       "why": "С *them* получится два предложения без союза. Чтобы связать в одно — *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях, а шарики — предметы: *which*."
      }
     ],
     "other": "Одно слово — связка о предметах после of.",
     "retry": {
      "q": "Mum made forty cookies, most of ___ disappeared in an hour.",
      "answers": [
       "which"
      ],
      "why": "Печенье — предметы, после *of* — *which*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После предлога that не ставят: *which*."
       },
       {
        "a": [
         "them"
        ],
        "why": "С *them* получится два предложения без союза. Чтобы связать в одно — *which*."
       },
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а печенье — предметы: *which*."
       }
      ],
      "other": "Одно слово — связка о предметах после of."
     }
    },
    {
     "q": "We stayed in a hotel, the windows of ___ looked out on the sea.",
     "answers": [
      "which"
     ],
     "why": "«Окна которой» о предмете — *the windows of which*.",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* ставят перед словом: whose windows. После *of* — *which*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После предлога that не ставят: of *which*."
      },
      {
       "a": [
        "it"
       ],
       "why": "С *it* получится два предложения без союза. Чтобы связать в одно — *of which*."
      }
     ],
     "other": "Одно слово после of — связка о предметах.",
     "retry": {
      "q": "I read a book, the last chapter of ___ was very sad.",
      "answers": [
       "which"
      ],
      "why": "«Последняя глава которой» о предмете — *the last chapter of which*.",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* ставят перед словом: whose last chapter. После *of* — *which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После предлога that не ставят: of *which*."
       },
       {
        "a": [
         "it"
        ],
        "why": "С *it* получится два предложения без союза. Чтобы связать в одно — *of which*."
       }
      ],
      "other": "Одно слово после of — связка о предметах."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свадьба сестры",
   "hint": "Люди — of whom, предметы — of which, «крыша которого» — whose roof / the roof of which. Не them.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма рассказывает Джеку о свадьбе старшей сестры.",
     "lines": [
      {
       "who": 0,
       "t": "My sister got married on Saturday. There were 120 guests, ___ I'd never met before!",
       "opts": [
        {
         "t": "most of whom",
         "ok": true,
         "why": "Гости — люди: *most of whom*."
        },
        {
         "t": "most of them",
         "why": "С *them* получится два предложения без союза. Чтобы связать — *most of whom*."
        },
        {
         "t": "most of who",
         "why": "После *of* — только *whom*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! Where was the party?"
      },
      {
       "who": 0,
       "t": "At a hotel by the lake, the garden ___ was full of lights.",
       "opts": [
        {
         "t": "of which",
         "ok": true,
         "why": "«Сад которого» о предмете (отеле) — *the garden of which*."
        },
        {
         "t": "whose",
         "why": "*whose* ставят перед словом без the: whose garden. Здесь уже есть the garden — нужно *of which*."
        },
        {
         "t": "of whom",
         "why": "*whom* — о людях, а отель — предмет: *of which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you get any presents to take home?"
      },
      {
       "who": 0,
       "t": "Yes, little boxes of sweets, half ___ I've already eaten!",
       "opts": [
        {
         "t": "of which",
         "ok": true,
         "why": "Конфеты — предметы: half *of which*."
        },
        {
         "t": "of them",
         "why": "С *them* получится два предложения без союза. Чтобы связать — half *of which*."
        },
        {
         "t": "of whom",
         "why": "*whom* — о людях, а конфеты — предметы: *of which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! And who played the music?"
      },
      {
       "who": 0,
       "t": "Two guitarists, ___ were my sister's classmates.",
       "opts": [
        {
         "t": "both of whom",
         "ok": true,
         "why": "Гитаристы — люди: *both of whom*."
        },
        {
         "t": "both of which",
         "why": "*which* — о предметах, а гитаристы — люди: *both of whom*."
        },
        {
         "t": "both of them",
         "why": "С *them* получится два предложения без союза. Чтобы связать — *both of whom*."
        }
       ]
      }
     ],
     "why": "most of whom — о гостях (люди); the garden of which, half of which — о предметах; both of whom — о гитаристах (люди).",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт рассказывает Сэму про День благодарения у бабушки с дедушкой.",
      "lines": [
       {
        "who": 0,
        "t": "We had Thanksgiving dinner at my grandparents' farm. Twenty relatives came, ___ live in other states.",
        "opts": [
         {
          "t": "many of whom",
          "ok": true,
          "why": "Родственники — люди: *many of whom*."
         },
         {
          "t": "many of them",
          "why": "С *them* получится два предложения без союза. Чтобы связать — *many of whom*."
         },
         {
          "t": "many of which",
          "why": "*which* — о предметах, а родственники — люди: *many of whom*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's a big family! What did you eat?"
       },
       {
        "who": 0,
        "t": "Grandma baked six pies, ___ were pumpkin pies.",
        "opts": [
         {
          "t": "three of which",
          "ok": true,
          "why": "Пироги — предметы: *three of which* («три из которых»)."
         },
         {
          "t": "three of them",
          "why": "С *them* получится два предложения без союза. Чтобы связать — *three of which*."
         },
         {
          "t": "three of whom",
          "why": "*whom* — о людях, а пироги — предметы: *three of which*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yum! And what's the farm like?"
       },
       {
        "who": 0,
        "t": "It's an old house ___ walls are covered in family photos.",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Дом, стены которого…» — *whose walls* (без the)."
         },
         {
          "t": "who's",
          "why": "*who's* = who is («кто есть»). Здесь «чьи стены» — *whose*."
         },
         {
          "t": "of which",
          "why": "*of which* ставят после слова: the walls of which. Перед словом без the — *whose*."
         }
        ]
       }
      ],
      "why": "many of whom — о родственниках (люди); three of which — о пирогах (предметы); whose walls — «стены которого» о доме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "them меняется на whom (люди) или which (предметы). Часть предмета: whose roof = the roof of which.",
   "items": [
    {
     "src": "I have two cousins. Both of them live in Canada.",
     "task": "Соедини в одно предложение с помощью whom.",
     "answers": [
      "I have two cousins, both of whom live in Canada."
     ],
     "why": "*them* (о людях) меняем на *whom*: I have two cousins, both of whom live in Canada.",
     "wrong": [
      {
       "a": [
        "I have two cousins, both of who live in Canada."
       ],
       "why": "После *of* — только *whom*."
      },
      {
       "a": [
        "I have two cousins, both of them live in Canada."
       ],
       "why": "С *them* так и остались два предложения. Нужно *whom*."
      }
     ],
     "other": "I have two cousins, both of whom …",
     "retry": {
      "src": "We got lots of presents. Most of them were books.",
      "task": "Соедини в одно предложение с помощью which.",
      "answers": [
       "We got lots of presents, most of which were books."
      ],
      "why": "*them* (о предметах) меняем на *which*: We got lots of presents, most of which were books.",
      "wrong": [
       {
        "a": [
         "We got lots of presents, most of that were books."
        ],
        "why": "После предлога that не ставят: *which*."
       },
       {
        "a": [
         "We got lots of presents, most of them were books."
        ],
        "why": "С *them* так и остались два предложения. Нужно *which*."
       }
      ],
      "other": "We got lots of presents, most of which …"
     }
    },
    {
     "src": "That's the book whose first page is missing.",
     "task": "Скажи то же самое с of which.",
     "answers": [
      "That's the book the first page of which is missing.",
      "That's the book of which the first page is missing.",
      "That is the book the first page of which is missing.",
      "That is the book of which the first page is missing."
     ],
     "why": "*whose first page* = *the first page of which* (или of which the first page).",
     "wrong": [
      {
       "a": [
        "That's the book whose the first page is missing."
       ],
       "why": "Здесь нужно заменить whose на of which: the first page *of which*."
      },
      {
       "a": [
        "That's the book the first page of whom is missing."
       ],
       "why": "*whom* — о людях, а книга — предмет: *of which*."
      }
     ],
     "other": "That's the book the first page of which …",
     "retry": {
      "src": "This is the house whose windows are blue.",
      "task": "Скажи то же самое с of which.",
      "answers": [
       "This is the house the windows of which are blue.",
       "This is the house of which the windows are blue."
      ],
      "why": "*whose windows* = *the windows of which* (или of which the windows).",
      "wrong": [
       {
        "a": [
         "This is the house whose the windows are blue."
        ],
        "why": "Здесь нужно заменить whose на of which: the windows *of which*."
       },
       {
        "a": [
         "This is the house the windows of whom are blue."
        ],
        "why": "*whom* — о людях, а дом — предмет: *of which*."
       }
      ],
      "other": "This is the house the windows of which …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое слово в пропуске?",
   "hint": "Часть группы людей — of whom, часть группы предметов — of which. «Чей / которого» перед словом — whose.",
   "items": [
    {
     "cols": [
      "… of whom",
      "… of which",
      "whose …"
     ],
     "why": "Дяди, ученики — люди: of whom. Маски, торты — предметы: of which. «Деревня, улицы которой», «костюм, маску от которого» — whose перед словом.",
     "cards": [
      {
       "t": "I've got two uncles, both of ___ are pilots.",
       "c": 0,
       "why": "Дяди — люди: both *of whom*."
      },
      {
       "t": "There are 30 pupils in our class, most of ___ like sport.",
       "c": 0,
       "why": "Ученики — люди: most *of whom*."
      },
      {
       "t": "We made lots of masks, some of ___ were scary.",
       "c": 1,
       "why": "Маски — предметы: some *of which*."
      },
      {
       "t": "Dad bought two cakes, both of ___ were chocolate.",
       "c": 1,
       "why": "Торты — предметы: both *of which*."
      },
      {
       "t": "It's a village ___ streets are very narrow.",
       "c": 2,
       "why": "«Деревня, улицы которой» — *whose* streets."
      },
      {
       "t": "This is the costume ___ mask I lost.",
       "c": 2,
       "why": "«Костюм, маску от которого я потерял» — *whose* mask."
      }
     ],
     "retry": {
      "cols": [
       "… of whom",
       "… of which",
       "whose …"
      ],
      "why": "Соседи, туристы — люди: of whom. Пиццы, сцены — предметы: of which. «Праздник, история которого», «отель, номера которого» — whose перед словом.",
      "cards": [
       {
        "t": "We have three neighbours, all of ___ are friendly.",
        "c": 0,
        "why": "Соседи — люди: all *of whom*."
       },
       {
        "t": "I met lots of tourists, many of ___ spoke Russian.",
        "c": 0,
        "why": "Туристы — люди: many *of whom*."
       },
       {
        "t": "We ordered forty pizzas, half of ___ were vegetarian.",
        "c": 1,
        "why": "Пиццы — предметы: half *of which*."
       },
       {
        "t": "The festival has two stages, both of ___ have great sound.",
        "c": 1,
        "why": "Сцены — предметы: both *of which*."
       },
       {
        "t": "It's a festival ___ history goes back 500 years.",
        "c": 2,
        "why": "«Праздник, история которого» — *whose* history."
       },
       {
        "t": "That's the hotel ___ rooms all have a sea view.",
        "c": 2,
        "why": "«Отель, номера которого» — *whose* rooms."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После of: люди — whom, предметы — which. them в одном предложении с запятой — ошибка.",
   "items": [
    {
     "s": "I've got two brothers, both of them are older than me.",
     "bad": 6,
     "fix": [
      "whom"
     ],
     "why": "Братья — люди. Чтобы связать в одно предложение — *both of whom*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После *of* — только *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а братья — люди: *whom*."
      }
     ],
     "pick": {
      "4": "*both* на месте: братьев двое. Ошибка — в слове после of."
     },
     "retry": {
      "s": "Our town has three parks, all of them are near the river.",
      "bad": 7,
      "fix": [
       "which"
      ],
      "why": "Парки — предметы. Чтобы связать в одно предложение — *all of which*.",
      "wrong": [
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а парки — предметы: *which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После предлога that не ставят: *which*."
       }
      ],
      "pick": {
       "5": "*all* на месте: «все из которых». Ошибка — в слове после of."
      }
     }
    },
    {
     "s": "There were forty guests, most of who were relatives.",
     "bad": 6,
     "fix": [
      "whom"
     ],
     "why": "После *of* о людях — только *whom*: most of *whom*.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а гости — люди: *whom*."
      }
     ],
     "retry": {
      "s": "Twenty children came to the party, many of who wore costumes.",
      "bad": 8,
      "fix": [
       "whom"
      ],
      "why": "После *of* о людях — только *whom*: many of *whom*.",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а дети — люди: *whom*."
       }
      ]
     }
    },
    {
     "s": "I sent ten invitations, half of that came back with a yes.",
     "bad": 6,
     "fix": [
      "which"
     ],
     "why": "После предлога that не ставят. Приглашения — предметы: half of *which*.",
     "wrong": [
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях, а приглашения — предметы: *which*."
      }
     ],
     "retry": {
      "s": "We bought six flags, two of that were torn.",
      "bad": 6,
      "fix": [
       "which"
      ],
      "why": "После предлога that не ставят. Флаги — предметы: two of *which*.",
      "wrong": [
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а флаги — предметы: *which*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: после of о людях — whom, о предметах — which; не them; после whose — без the.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "После of: люди — whom, предметы — which. whose + слово без the = the + слово + of which.",
     "rows": [
      {
       "s": "I've got lots of cousins, most of whom live in Moscow.",
       "ok": true,
       "why": "Верно: двоюродные братья и сёстры — люди: most of whom.",
       "brief": "Да: most of whom о людях."
      },
      {
       "s": "The festival has ten stages, all of who have live music.",
       "ok": false,
       "why": "Сцены — предметы, и после of вообще не бывает who: all of *which*.",
       "brief": "Нужно: all of which."
      },
      {
       "s": "That's the castle whose walls are 600 years old.",
       "ok": true,
       "why": "Верно: «замок, стены которого» — whose walls, без the.",
       "brief": "Да: whose walls."
      },
      {
       "s": "It's a famous painting, the author of which is unknown.",
       "ok": true,
       "why": "Верно: «картина, автор которой неизвестен» — the author of which.",
       "brief": "Да: the author of which."
      },
      {
       "s": "I met two singers at the concert, both of them gave me autographs.",
       "ok": false,
       "why": "Чтобы связать в одно предложение, нужно whom: both *of whom* gave me autographs.",
       "brief": "Нужно: both of whom."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "После of: люди — whom, предметы — which. whose + слово без the = the + слово + of which.",
      "rows": [
       {
        "s": "There were fifty guests, many of whom came from abroad.",
        "ok": true,
        "why": "Верно: гости — люди: many of whom.",
        "brief": "Да: many of whom о людях."
       },
       {
        "s": "We saw lots of floats in the parade, some of whom were huge.",
        "ok": false,
        "why": "Платформы в параде — предметы: some *of which* were huge.",
        "brief": "Нужно: some of which."
       },
       {
        "s": "This is the cake whose recipe is a family secret.",
        "ok": true,
        "why": "Верно: «торт, рецепт которого» — whose recipe, без the.",
        "brief": "Да: whose recipe."
       },
       {
        "s": "I read a novel, the ending of which surprised me.",
        "ok": true,
        "why": "Верно: «роман, концовка которого» — the ending of which.",
        "brief": "Да: the ending of which."
       },
       {
        "s": "My parents have three school friends, all of them came to the wedding.",
        "ok": false,
        "why": "Чтобы связать в одно предложение, нужно whom: all *of whom* came to the wedding.",
        "brief": "Нужно: all of whom."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Часть группы людей — of whom, часть группы предметов — of which.",
   "items": [
    {
     "q": "В какой фразе в пропуск нужно which, а не whom?",
     "why": "Торты — предметы: most of which. Во всех остальных фразах речь о людях — of whom.",
     "cards": [
      {
       "t": "lots of cakes, most of ___ had cream",
       "ok": true,
       "why": "Торты — предметы: most *of which*. Остальные фразы — о людях."
      },
      {
       "t": "ten pupils, some of ___ won prizes",
       "why": "Ученики — люди: some *of whom*."
      },
      {
       "t": "two aunts, both of ___ live in Spain",
       "why": "Тёти — люди: both *of whom*."
      },
      {
       "t": "fifty guests, half of ___ were late",
       "why": "Гости — люди: half *of whom*."
      },
      {
       "t": "three teachers, all of ___ came",
       "why": "Учителя — люди: all *of whom*."
      }
     ],
     "retry": {
      "q": "В какой фразе в пропуск нужно whom, а не which?",
      "why": "Соседи — люди: both of whom. Во всех остальных фразах речь о предметах — of which.",
      "cards": [
       {
        "t": "two neighbours, both of ___ helped us",
        "ok": true,
        "why": "Соседи — люди: both *of whom*. Остальные фразы — о предметах."
       },
       {
        "t": "lots of songs, most of ___ were old",
        "why": "Песни — предметы: most *of which*."
       },
       {
        "t": "five rooms, two of ___ are bedrooms",
        "why": "Комнаты — предметы: two *of which*."
       },
       {
        "t": "thirty presents, half of ___ were toys",
        "why": "Подарки — предметы: half *of which*."
       },
       {
        "t": "many photos, some of ___ were funny",
        "why": "Фотографии — предметы: some *of which*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После запятой: сколько (both, most, half) + of + whom (люди) / which (предметы).",
   "items": [
    {
     "ru": "У меня две тёти, и обе — учительницы.",
     "words": [
      "I",
      "have",
      "two",
      "aunts,",
      "both",
      "of",
      "whom",
      "are",
      "teachers"
     ],
     "extra": [
      "them"
     ],
     "extraWhy": {
      "them": "С *them* получится два предложения без союза. Чтобы связать в одно — *whom*."
     },
     "answer": "I have two aunts, both of whom are teachers.",
     "why": "Тёти — люди: …, *both of whom* are teachers.",
     "wrong": [
      {
       "a": "I have two aunts, whom both of are teachers.",
       "why": "Порядок: сначала сколько (both), потом *of whom*."
      }
     ],
     "other": "Начни с I have two aunts, both of …",
     "retry": {
      "ru": "Я пригласил двадцать друзей, большинство из которых пришли.",
      "words": [
       "I",
       "invited",
       "twenty",
       "friends,",
       "most",
       "of",
       "whom",
       "came"
      ],
      "extra": [
       "them"
      ],
      "extraWhy": {
       "them": "С *them* получится два предложения без союза. Чтобы связать в одно — *whom*."
      },
      "answer": "I invited twenty friends, most of whom came.",
      "why": "Друзья — люди: …, *most of whom* came.",
      "wrong": [
       {
        "a": "I invited twenty friends, whom most of came.",
        "why": "Порядок: сначала сколько (most), потом *of whom*."
       }
      ],
      "other": "Начни с I invited twenty friends, most of …"
     }
    },
    {
     "ru": "Мы посмотрели десять фильмов, большинство из которых были скучными.",
     "words": [
      "We",
      "watched",
      "ten",
      "films,",
      "most",
      "of",
      "which",
      "were",
      "boring"
     ],
     "extra": [
      "whom"
     ],
     "extraWhy": {
      "whom": "*whom* — о людях, а фильмы — предметы: *which*."
     },
     "answer": "We watched ten films, most of which were boring.",
     "why": "Фильмы — предметы: …, *most of which* were boring.",
     "wrong": [
      {
       "a": "We watched ten films, which most of were boring.",
       "why": "Порядок: сначала сколько (most), потом *of which*."
      }
     ],
     "other": "Начни с We watched ten films, most of …",
     "retry": {
      "ru": "Мы купили много воздушных шаров, половина из которых лопнула.",
      "words": [
       "We",
       "bought",
       "lots",
       "of",
       "balloons,",
       "half",
       "of",
       "which",
       "burst"
      ],
      "extra": [
       "whom"
      ],
      "extraWhy": {
       "whom": "*whom* — о людях, а шарики — предметы: *which*."
      },
      "answer": "We bought lots of balloons, half of which burst.",
      "why": "Шарики — предметы: …, *half of which* burst.",
      "wrong": [
       {
        "a": "We bought lots of balloons, which half of burst.",
        "why": "Порядок: сначала сколько (half), потом *of which*."
       }
      ],
      "other": "Начни с We bought lots of balloons, half of …"
     }
    }
   ]
  }
 ]
};
