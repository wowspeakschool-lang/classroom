/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-relative-of-which",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: to whom, of which, most of whom",
 "memo": {
  "rule": "Предлог можно поставить *перед* связкой: about {b:which}, with {b:whom}. А «большинство из которых», «крыша которого» — через {p:of}.",
  "table": {
   "title": "Предлог + связка",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "люди:\n{p:предлог} + {b:whom}",
     "the friend {p:to} {b:whom} I told my secret\nдруг, которому я рассказал секрет"
    ],
    [
     "предметы:\n{p:предлог} + {b:which}",
     "the problem {p:about} {b:which} we talked\nпроблема, о которой мы говорили"
    ],
    [
     "{r:нельзя}",
     "{r:to that}, {r:about that}, {r:with who}"
    ]
   ]
  },
  "tables": [
   {
    "title": "«Чей», «которого» — у предметов",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:whose} + слово\n(без the)",
      "a school {b:whose} rules are strict\nшкола, правила которой строгие"
     ],
     [
      "the + слово + {b:of which}",
      "a school the rules {b:of which} are strict\nшкола, правила которой строгие"
     ]
    ]
   },
   {
    "title": "Часть группы: some of, most of, both of…",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "люди:\n{p:most of} {b:whom}",
      "I have ten classmates{o:,} {p:most of} {b:whom} are stressed.\nУ меня десять одноклассников, большинство из которых в стрессе."
     ],
     [
      "предметы:\n{p:two of} {b:which}",
      "We had six exams{o:,} {p:two of} {b:which} were hard.\nУ нас было шесть экзаменов, два из которых были трудными."
     ],
     [
      "чьи:\n{p:some of} {b:whose}",
      "I have lots of friends{o:,} {p:some of} {b:whose} parents are teachers.\nУ меня много друзей, у некоторых из них родители — учителя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the girl to that I wrote",
    "good": "the girl to whom I wrote",
    "why": "После предлога *that* нельзя; о людях — *whom*."
   },
   {
    "bad": "ten friends, most of them came",
    "good": "ten friends, most of whom came",
    "why": "Чтобы связать в одно предложение — *whom*, не them."
   },
   {
    "bad": "a house whose the roof is red",
    "good": "a house whose roof is red",
    "why": "После *whose* — без the."
   }
  ],
  "remember": "После {p:предлога} и после {p:of}: люди — {b:whom}, предметы — {b:which}, «чьи» — {b:whose}. {r:Не who, не that, не them}.",
  "note": "В разговоре предлог часто уходит в конец: the girl (who) I wrote to. Но если предлог стоит впереди — только whom / which. А перед some of / most of + связка всегда ставят запятую.",
  "examples": [
   {
    "en": "The teacher to whom I gave my essay was very strict.",
    "ru": "Учитель, которому я сдал сочинение, был очень строгим."
   },
   {
    "en": "Peer pressure is a problem about which we often talk.",
    "ru": "Давление сверстников — проблема, о которой мы часто говорим."
   },
   {
    "en": "Jane has three cousins, all of whom are rude to her.",
    "ru": "У Джейн трое кузенов, и все они с ней грубы."
   },
   {
    "en": "Lowood is a school the rules of which are very strict.",
    "ru": "Ловуд — школа, правила которой очень строгие."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "После предлога и после of: люди — whom, предметы — which. Не who, не that, не them.",
   "items": [
    {
     "q": "The teacher to ___ I gave my essay was very strict.",
     "answers": [
      "whom"
     ],
     "why": "Учитель — человек, после предлога *to* — *whom*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После предлога — только *whom*, не who."
      },
      {
       "a": [
        "that"
       ],
       "why": "После предлога *that* не ставят. Нужно *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а учитель — человек: *whom*."
      }
     ],
     "other": "Одно слово после to — о человеке.",
     "retry": {
      "q": "The boy with ___ I share a room snores!",
      "answers": [
       "whom"
      ],
      "why": "Мальчик — человек, после предлога *with* — *whom*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "После предлога — только *whom*, не who."
       },
       {
        "a": [
         "that"
        ],
        "why": "После предлога *that* не ставят. Нужно *whom*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а мальчик — человек: *whom*."
       }
      ],
      "other": "Одно слово после with — о человеке."
     }
    },
    {
     "q": "This is the problem about ___ I wanted to talk to you.",
     "answers": [
      "which"
     ],
     "why": "Проблема — не человек, после предлога *about* — *which*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После предлога *that* не ставят. Нужно *which*."
      },
      {
       "a": [
        "whom"
       ],
       "why": "*whom* — о людях, а проблема — нет: *which*."
      },
      {
       "a": [
        "what"
       ],
       "why": "*what* связкой после существительного не бывает: about *which*."
      }
     ],
     "other": "Одно слово после about — о предмете.",
     "retry": {
      "q": "The stool on ___ Jane has to stand is in the middle of the classroom.",
      "answers": [
       "which"
      ],
      "why": "Табурет — предмет, после предлога *on* — *which*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После предлога *that* не ставят. Нужно *which*."
       },
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а табурет — предмет: *which*."
       },
       {
        "a": [
         "what"
        ],
        "why": "*what* связкой после существительного не бывает: on *which*."
       }
      ],
      "other": "Одно слово после on — о предмете."
     }
    },
    {
     "q": "Our class has thirty pupils, most of ___ are worried about the exams.",
     "answers": [
      "whom"
     ],
     "why": "Ученики — люди, после *of* — *whom*: most of whom.",
     "wrong": [
      {
       "a": [
        "them"
       ],
       "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *whom*."
      },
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
       "why": "*which* — о предметах, а ученики — люди: *whom*."
      }
     ],
     "other": "Одно слово после of — о людях.",
     "retry": {
      "q": "We had five tests last week, three of ___ were really hard.",
      "answers": [
       "which"
      ],
      "why": "Тесты — предметы, после *of* — *which*: three of which.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После *of* *that* не ставят: *which*."
       },
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а тесты — нет: *which*."
       }
      ],
      "other": "Одно слово после of — о предметах."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Люди — of whom / to whom, предметы — of which, «чей» перед словом — whose. Смотри и на смысл.",
   "items": [
    {
     "pairs": [
      {
       "l": "Lowood is a school",
       "r": "the rules of which are very strict.",
       "why": "Школа — предмет: the rules *of which* («правила которой»)."
      },
      {
       "l": "Jane has three cousins,",
       "r": "all of whom are spoiled and rude.",
       "why": "Кузенов трое, это люди: *all of whom*."
      },
      {
       "l": "At Lowood there are eighty girls,",
       "r": "many of whom are often hungry.",
       "why": "Девочки — люди: *many of whom*."
      },
      {
       "l": "Mr Rochester lives in a big house",
       "r": "whose rooms are dark and gloomy.",
       "why": "«Дом, комнаты которого» — *whose rooms*."
      },
      {
       "l": "The girls get thin dresses,",
       "r": "few of which are warm enough.",
       "why": "Платья — предметы: *few of which*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our school has a counsellor",
        "r": "to whom you can talk about any problem.",
        "why": "Психолог — человек, предлог впереди: *to whom*."
       },
       {
        "l": "I've got three best friends,",
        "r": "all of whom live in my street.",
        "why": "Друзья — люди: *all of whom*."
       },
       {
        "l": "We have a big library,",
        "r": "the windows of which look onto the park.",
        "why": "Библиотека — не человек: the windows *of which*."
       },
       {
        "l": "Last week we had six tests,",
        "r": "half of which were in maths.",
        "why": "Тесты — предметы: *half of which*."
       },
       {
        "l": "There's a helpline",
        "r": "whose number every pupil knows.",
        "why": "«Служба, номер которой» — *whose number*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Предлог + whom (люди) / which (предметы). Часть предмета: the walls of which = whose walls (без the).",
   "items": [
    {
     "q": "The counsellor is a person ___ you can tell your worries.",
     "opts": [
      {
       "t": "to whom",
       "ok": true,
       "why": "Психолог — человек, предлог впереди: *to whom*."
      },
      {
       "t": "to that",
       "why": "После предлога *that* не ставят. Нужно *to whom*."
      },
      {
       "t": "to who",
       "why": "После предлога — только *whom*, не who."
      }
     ],
     "retry": {
      "q": "My grandad is the person ___ I always go for advice.",
      "opts": [
       {
        "t": "to whom",
        "ok": true,
        "why": "Дедушка — человек, предлог впереди: *to whom*."
       },
       {
        "t": "to that",
        "why": "После предлога *that* не ставят. Нужно *to whom*."
       },
       {
        "t": "to which",
        "why": "*which* — о предметах, а дедушка — человек: *to whom*."
       }
      ]
     }
    },
    {
     "q": "We visited an old castle, ___ were covered in ivy.",
     "opts": [
      {
       "t": "the walls of which",
       "ok": true,
       "why": "Замок — предмет: «стены которого» — *the walls of which*."
      },
      {
       "t": "the walls of whom",
       "why": "*whom* — о людях, а замок — предмет: *of which*."
      },
      {
       "t": "whose the walls",
       "why": "После *whose* — без the: whose walls. Или the walls of which."
      }
     ],
     "retry": {
      "q": "I read an article about stress, ___ is a famous doctor.",
      "opts": [
       {
        "t": "the author of which",
        "ok": true,
        "why": "Статья — предмет: «автор которой» — *the author of which*."
       },
       {
        "t": "the author of whom",
        "why": "*whom* — о людях, а статья — предмет: *of which*."
       },
       {
        "t": "whose the author",
        "why": "После *whose* — без the: whose author. Или the author of which."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждую связку: после предлога и of — whom / which; «чей» перед словом — whose; them не связывает предложения.",
   "items": [
    {
     "task": "В тексте три ошибки. Нажми на все неправильные связки.",
     "text": "My aunt runs a café, most of who customers are students. The girl with whom she works is my cousin. The café has ten tables, half of that are by the window. The menu, the prices of which are low, changes every week. The chef to who I spoke was French.",
     "ok": [
      7,
      27,
      46
     ],
     "notes": {
      "14": "Верно: после предлога with о человеке — whom.",
      "37": "Верно: the prices of which — о меню (предмет)."
     },
     "why": "Ошибки: most of *whose* customers («чьи клиенты»), half of *which* (столы — предметы), the chef to *whom* (после предлога — whom). with whom и of which — верно.",
     "retry": {
      "task": "В тексте три ошибки. Нажми на все неправильные связки.",
      "text": "Our school has two gyms, both of them are new. The coach with whom I train is strict. We have twenty players, most of which are from my class. The club, the history of which is long, has won many cups. The captain to that I passed the ball scored!",
      "ok": [
       7,
       24,
       44
      ],
      "notes": {
       "13": "Верно: после предлога with о человеке — whom.",
       "34": "Верно: the history of which — о клубе (не человек)."
      },
      "why": "Ошибки: both of *which* (them не связывает предложения), most of *whom* (игроки — люди), to *whom* (после предлога that нельзя). with whom и of which — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "them → whom (люди) / which (предметы). Предлог переходит вперёд: to her → to whom. whose roof = the roof of which.",
   "items": [
    {
     "src": "I have two cousins. Both of them are doctors.",
     "task": "Соедини в одно предложение с помощью whom.",
     "answers": [
      "I have two cousins, both of whom are doctors."
     ],
     "why": "*them* о людях → *whom*: I have two cousins, both of whom are doctors.",
     "wrong": [
      {
       "a": [
        "I have two cousins, both of who are doctors."
       ],
       "why": "После *of* — только *whom*."
      },
      {
       "a": [
        "I have two cousins, both of them are doctors."
       ],
       "why": "С *them* так и остались два предложения. Нужно *whom*."
      }
     ],
     "other": "I have two cousins, both of whom …",
     "retry": {
      "src": "We read five novels this year. Three of them were by English writers.",
      "task": "Соедини в одно предложение с помощью which.",
      "answers": [
       "We read five novels this year, three of which were by English writers."
      ],
      "why": "*them* о предметах → *which*: …, three of which were by English writers.",
      "wrong": [
       {
        "a": [
         "We read five novels this year, three of that were by English writers."
        ],
        "why": "После *of* *that* не ставят: *which*."
       },
       {
        "a": [
         "We read five novels this year, three of them were by English writers."
        ],
        "why": "С *them* так и остались два предложения. Нужно *which*."
       }
      ],
      "other": "We read five novels this year, three of which …"
     }
    },
    {
     "src": "I spoke to a woman. She was very kind.",
     "task": "Соедини, начни с The woman to whom …",
     "answers": [
      "The woman to whom I spoke was very kind."
     ],
     "why": "*to her* → *to whom* сразу после woman: The woman to whom I spoke was very kind.",
     "wrong": [
      {
       "a": [
        "The woman to that I spoke was very kind."
       ],
       "why": "После предлога *that* не ставят. Нужно *whom*."
      },
      {
       "a": [
        "The woman to who I spoke was very kind."
       ],
       "why": "После предлога — только *whom*, не who."
      },
      {
       "a": [
        "The woman to whom I spoke to was very kind."
       ],
       "why": "Предлог уже стоит перед whom — второй to в конце лишний."
      }
     ],
     "other": "The woman to whom I spoke …",
     "retry": {
      "src": "I was talking about a film. It won an Oscar.",
      "task": "Соедини, начни с The film about which …",
      "answers": [
       "The film about which I was talking won an Oscar."
      ],
      "why": "*about it* → *about which* сразу после film: The film about which I was talking won an Oscar.",
      "wrong": [
       {
        "a": [
         "The film about that I was talking won an Oscar."
        ],
        "why": "После предлога *that* не ставят. Нужно *which*."
       },
       {
        "a": [
         "The film about whom I was talking won an Oscar."
        ],
        "why": "*whom* — о людях, а фильм — нет: *which*."
       },
       {
        "a": [
         "The film about which I was talking about won an Oscar."
        ],
        "why": "Предлог уже стоит перед which — второй about в конце лишний."
       }
      ],
      "other": "The film about which I was talking …"
     }
    },
    {
     "src": "It's a book whose last page is missing.",
     "task": "Скажи то же самое с of which.",
     "answers": [
      "It's a book the last page of which is missing.",
      "It is a book the last page of which is missing.",
      "It's a book of which the last page is missing.",
      "It is a book of which the last page is missing."
     ],
     "why": "*whose last page* = *the last page of which* (или of which the last page).",
     "wrong": [
      {
       "a": [
        "It's a book whose the last page is missing."
       ],
       "why": "Здесь нужно заменить whose на of which: the last page *of which*."
      },
      {
       "a": [
        "It's a book the last page of whom is missing."
       ],
       "why": "*whom* — о людях, а книга — предмет: *of which*."
      }
     ],
     "other": "It's a book the last page of which …",
     "retry": {
      "src": "Lowood is a school whose rules are very strict.",
      "task": "Скажи то же самое с of which.",
      "answers": [
       "Lowood is a school the rules of which are very strict.",
       "Lowood is a school of which the rules are very strict."
      ],
      "why": "*whose rules* = *the rules of which* (или of which the rules).",
      "wrong": [
       {
        "a": [
         "Lowood is a school whose the rules are very strict."
        ],
        "why": "Здесь нужно заменить whose на of which: the rules *of which*."
       },
       {
        "a": [
         "Lowood is a school the rules of whom are very strict."
        ],
        "why": "*whom* — о людях, а школа — нет: *of which*."
       }
      ],
      "other": "Lowood is a school the rules of which …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Суббота Мии",
   "hint": "Люди — whom, предметы — which (после предлога и после of). Не them, не that. «Дверь которого» — the door of which.",
   "items": [
    {
     "names": [
      "Leo",
      "Mia"
     ],
     "scene": "Мия рассказывает Лео, как работала волонтёром.",
     "lines": [
      {
       "who": 0,
       "t": "Where were you on Saturday, Mia?"
      },
      {
       "who": 1,
       "t": "At the volunteer centre. There were twenty of us, ___ were from our school!",
       "opts": [
        {
         "t": "half of whom",
         "ok": true,
         "why": "Волонтёры — люди: *half of whom*."
        },
        {
         "t": "half of them",
         "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *half of whom*."
        },
        {
         "t": "half of which",
         "why": "*which* — о предметах, а волонтёры — люди: *of whom*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What did you do?"
      },
      {
       "who": 1,
       "t": "We sorted boxes of old clothes, ___ were in perfect condition.",
       "opts": [
        {
         "t": "most of which",
         "ok": true,
         "why": "Одежда — предметы: *most of which*."
        },
        {
         "t": "most of whom",
         "why": "*whom* — о людях, а одежда — нет: *of which*."
        },
        {
         "t": "most of that",
         "why": "После *of* *that* не ставят: *which*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Who was in charge?"
      },
      {
       "who": 1,
       "t": "A woman ___ I'd spoken on the phone. She was lovely.",
       "opts": [
        {
         "t": "to whom",
         "ok": true,
         "why": "Женщина — человек, предлог впереди: *to whom*."
        },
        {
         "t": "to that",
         "why": "После предлога *that* не ставят. Нужно *to whom*."
        },
        {
         "t": "to which",
         "why": "*which* — о предметах, а женщина — человек: *to whom*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is the centre far from here?"
      },
      {
       "who": 1,
       "t": "No, it's in that old building ___ is bright green.",
       "opts": [
        {
         "t": "the door of which",
         "ok": true,
         "why": "Здание — предмет: «дверь которого» — *the door of which*."
        },
        {
         "t": "whose the door",
         "why": "После *whose* — без the: whose door. Или the door of which."
        },
        {
         "t": "the door of whom",
         "why": "*whom* — о людях, а здание — нет: *of which*."
        }
       ]
      }
     ],
     "why": "half of whom — о людях; most of which — о вещах; a woman to whom — предлог + whom; the door of which — «дверь которого» о здании.",
     "retry": {
      "names": [
       "Nick",
       "Ella"
      ],
      "scene": "Элла рассказывает Нику про школьную экскурсию.",
      "lines": [
       {
        "who": 0,
        "t": "How was the school trip, Ella?"
       },
       {
        "who": 1,
        "t": "Great! We visited a castle ___ are 700 years old.",
        "opts": [
         {
          "t": "the walls of which",
          "ok": true,
          "why": "Замок — предмет: «стены которого» — *the walls of which*."
         },
         {
          "t": "whose the walls",
          "why": "После *whose* — без the: whose walls. Или the walls of which."
         },
         {
          "t": "the walls of whom",
          "why": "*whom* — о людях, а замок — нет: *of which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who showed you round?"
       },
       {
        "who": 1,
        "t": "A guide ___ we listened for two hours.",
        "opts": [
         {
          "t": "to whom",
          "ok": true,
          "why": "Экскурсовод — человек, предлог впереди: *to whom*."
         },
         {
          "t": "to that",
          "why": "После предлога *that* не ставят. Нужно *to whom*."
         },
         {
          "t": "to who",
          "why": "После предлога — только *whom*, не who."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you take any photos?"
       },
       {
        "who": 1,
        "t": "About a hundred, ___ are blurry!",
        "opts": [
         {
          "t": "most of which",
          "ok": true,
          "why": "Фотографии — предметы: *most of which*."
         },
         {
          "t": "most of them",
          "why": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *most of which*."
         },
         {
          "t": "most of whom",
          "why": "*whom* — о людях, а фото — нет: *of which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! Did everyone enjoy it?"
       },
       {
        "who": 1,
        "t": "Yes! There were thirty of us, ___ want to go again.",
        "opts": [
         {
          "t": "all of whom",
          "ok": true,
          "why": "Ученики — люди: *all of whom*."
         },
         {
          "t": "all of which",
          "why": "*which* — о предметах, а ученики — люди: *of whom*."
         },
         {
          "t": "all of who",
          "why": "После *of* — только *whom*."
         }
        ]
       }
      ],
      "why": "the walls of which — о замке; a guide to whom — предлог + whom; most of which — о фото; all of whom — об учениках."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. После of и предлога: люди — whom, предметы — which.",
   "items": [
    {
     "s": "I've got three cousins, all of them live in Sochi.",
     "bad": 6,
     "fix": [
      "whom"
     ],
     "why": "Кузены — люди. Чтобы связать в одно предложение — *all of whom*.",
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
       "why": "*which* — о предметах, а кузены — люди: *whom*."
      }
     ],
     "pick": {
      "4": "*all* на месте: «все из которых». Ошибка — в слове после of."
     },
     "retry": {
      "s": "We bought ten cakes, most of them had chocolate.",
      "bad": 6,
      "fix": [
       "which"
      ],
      "why": "Пирожные — предметы. Чтобы связать в одно предложение — *most of which*.",
      "wrong": [
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а пирожные — нет: *which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После *of* *that* не ставят: *which*."
       }
      ],
      "pick": {
       "4": "*most* на месте: «большинство из которых». Ошибка — в слове после of."
      }
     }
    },
    {
     "s": "The friend to who I sent the message didn't reply.",
     "bad": 3,
     "fix": [
      "whom"
     ],
     "why": "После предлога — только *whom*, не who. Друг — человек: to *whom*.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а друг — человек: *whom*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После предлога *that* не ставят."
      }
     ],
     "pick": {
      "2": "Предлог *to* на месте: «которому». Ошибка — в слове после него."
     },
     "retry": {
      "s": "The coach with who I trained moved to Moscow.",
      "bad": 3,
      "fix": [
       "whom"
      ],
      "why": "После предлога — только *whom*, не who. Тренер — человек: with *whom*.",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а тренер — человек: *whom*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После предлога *that* не ставят."
       }
      ],
      "pick": {
       "2": "Предлог *with* на месте: «с которым». Ошибка — в слове после него."
      }
     }
    },
    {
     "s": "It's an old house the garden of whom is huge.",
     "bad": 7,
     "fix": [
      "which"
     ],
     "why": "Дом — предмет: the garden *of which*.",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* ставят перед словом: whose garden. После *of* — *which*."
      },
      {
       "a": [
        "who"
       ],
       "why": "*who* — о людях, а дом — нет: *which*."
      }
     ],
     "retry": {
      "s": "I've got a bike the colour of whom is bright red.",
      "bad": 7,
      "fix": [
       "which"
      ],
      "why": "Велосипед — предмет: the colour *of which*.",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* ставят перед словом: whose colour. После *of* — *which*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях, а велосипед — нет: *which*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое слово в пропуске?",
   "hint": "Часть группы людей — of whom, часть группы предметов — of which. «Чей» перед словом — whose.",
   "items": [
    {
     "cols": [
      "… of whom",
      "… of which",
      "whose …"
     ],
     "cards": [
      {
       "t": "We have two maths teachers, both of ___ are strict.",
       "c": 0,
       "why": "Учителя — люди: both *of whom*."
      },
      {
       "t": "Ten girls entered the contest, three of ___ won prizes.",
       "c": 0,
       "why": "Девочки — люди: three *of whom*."
      },
      {
       "t": "I wrote five essays, none of ___ got an A.",
       "c": 1,
       "why": "Сочинения — предметы: none *of which*."
      },
      {
       "t": "The library has old books, some of ___ are rare.",
       "c": 1,
       "why": "Книги — предметы: some *of which*."
      },
      {
       "t": "Jane is a girl ___ parents are dead.",
       "c": 2,
       "why": "«Девочка, чьи родители» — *whose* parents."
      },
      {
       "t": "Lowood is a school ___ pupils are always hungry.",
       "c": 2,
       "why": "«Школа, ученицы которой» — *whose* pupils."
      }
     ],
     "why": "Учителя, девочки — люди: of whom. Сочинения, книги — предметы: of which. «Чьи родители», «ученицы которой» — whose перед словом.",
     "retry": {
      "cols": [
       "… of whom",
       "… of which",
       "whose …"
      ],
      "cards": [
       {
        "t": "My parents have lots of friends, most of ___ are doctors.",
        "c": 0,
        "why": "Друзья — люди: most *of whom*."
       },
       {
        "t": "There were six judges, two of ___ were famous.",
        "c": 0,
        "why": "Судьи — люди: two *of whom*."
       },
       {
        "t": "We tried three cafés, all of ___ were full.",
        "c": 1,
        "why": "Кафе — не люди: all *of which*."
       },
       {
        "t": "I've got lots of apps, half of ___ I never use.",
        "c": 1,
        "why": "Приложения — предметы: half *of which*."
       },
       {
        "t": "He's a writer ___ books are very popular.",
        "c": 2,
        "why": "«Писатель, чьи книги» — *whose* books."
       },
       {
        "t": "It's a town ___ streets are very narrow.",
        "c": 2,
        "why": "«Город, улицы которого» — *whose* streets."
       }
      ],
      "why": "Друзья, судьи — люди: of whom. Кафе, приложения — предметы: of which. «Чьи книги», «улицы которого» — whose перед словом."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После предлога и of: люди — whom, предметы — which. Не that, не them.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The person to whom I owe the most is my mum.",
       "ok": true,
       "why": "Верно: о человеке после предлога to — whom.",
       "brief": "Да: to whom."
      },
      {
       "s": "The topic about that we argued was peer pressure.",
       "ok": false,
       "why": "После предлога *that* нельзя: the topic about *which* we argued.",
       "brief": "Нужно: about which."
      },
      {
       "s": "I have many classmates, some of whom live near me.",
       "ok": true,
       "why": "Верно: одноклассники — люди: some of whom.",
       "brief": "Да: some of whom."
      },
      {
       "s": "We visited a museum, the rooms of which were huge.",
       "ok": true,
       "why": "Верно: «музей, залы которого» — the rooms of which.",
       "brief": "Да: the rooms of which."
      },
      {
       "s": "Jane has three cousins, all of them are rude to her.",
       "ok": false,
       "why": "Чтобы связать в одно предложение — *all of whom* are rude to her.",
       "brief": "Нужно: all of whom."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Предлог + whom / which (не that). Часть группы — of whom / of which (не them).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The girl with whom I went to camp is now my best friend.",
        "ok": true,
        "why": "Верно: о человеке после предлога with — whom.",
        "brief": "Да: with whom."
       },
       {
        "s": "The chair on that I sat was broken.",
        "ok": false,
        "why": "После предлога *that* нельзя: the chair on *which* I sat.",
        "brief": "Нужно: on which."
       },
       {
        "s": "We had thirty guests, many of whom stayed late.",
        "ok": true,
        "why": "Верно: гости — люди: many of whom.",
        "brief": "Да: many of whom."
       },
       {
        "s": "I bought a book, the cover of which is beautiful.",
        "ok": true,
        "why": "Верно: «книга, обложка которой» — the cover of which.",
        "brief": "Да: the cover of which."
       },
       {
        "s": "Our flat has five rooms, two of them are bedrooms.",
        "ok": false,
        "why": "Чтобы связать в одно предложение — *two of which* are bedrooms.",
        "brief": "Нужно: two of which."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Предлог + whom / which (не that). Часть группы — of whom / of which (не them)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Предлог стоит перед whom / which. Часть группы: сначала сколько (both, three), потом of whom / of which.",
   "items": [
    {
     "ru": "Учитель, с которым я поговорил, помог мне.",
     "words": [
      "The",
      "teacher",
      "to",
      "whom",
      "I",
      "spoke",
      "helped",
      "me"
     ],
     "extra": [
      "that"
     ],
     "extraWhy": {
      "that": "После предлога *that* не ставят. Нужно *whom*."
     },
     "answer": "The teacher to whom I spoke helped me.",
     "why": "Предлог впереди, о человеке — *to whom*: The teacher to whom I spoke helped me.",
     "other": "Начни с The teacher to whom …",
     "retry": {
      "ru": "Девочка, с которой я сижу за одной партой, — из Минска.",
      "words": [
       "The",
       "girl",
       "with",
       "whom",
       "I",
       "share",
       "a",
       "desk",
       "is",
       "from",
       "Minsk"
      ],
      "extra": [
       "that"
      ],
      "extraWhy": {
       "that": "После предлога *that* не ставят. Нужно *whom*."
      },
      "answer": "The girl with whom I share a desk is from Minsk.",
      "why": "Предлог впереди, о человеке — *with whom*.",
      "other": "Начни с The girl with whom …"
     }
    },
    {
     "ru": "У меня два брата, и оба играют в футбол.",
     "words": [
      "I",
      "have",
      "two",
      "brothers,",
      "both",
      "of",
      "whom",
      "play",
      "football"
     ],
     "extra": [
      "them"
     ],
     "extraWhy": {
      "them": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *whom*."
     },
     "answer": "I have two brothers, both of whom play football.",
     "why": "Братья — люди: …, *both of whom* play football.",
     "other": "Начни с I have two brothers, both of …",
     "retry": {
      "ru": "Мы написали шесть тестов, три из которых были лёгкими.",
      "words": [
       "We",
       "did",
       "six",
       "tests,",
       "three",
       "of",
       "which",
       "were",
       "easy"
      ],
      "extra": [
       "them"
      ],
      "extraWhy": {
       "them": "С *them* получится два предложения через запятую без союза. Чтобы связать в одно — *which*."
      },
      "answer": "We did six tests, three of which were easy.",
      "why": "Тесты — предметы: …, *three of which* were easy.",
      "other": "Начни с We did six tests, three of …"
     }
    }
   ]
  }
 ]
};
