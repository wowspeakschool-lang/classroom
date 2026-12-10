/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-possessive-s-whose",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "Possessive case ('s)",
 "title": "Possessive 's: Linda's sister, at the baker's, Whose…?",
 "memo": {
  "rule": "С *'s* говорят не только о вещах. Так называют *родных и друзей* (Linda's sister), *магазин или чей-то дом* (at the baker's, at Granny's) и отвечают на вопрос *Whose?* — «Чей?».",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*Родные, друзья*",
     "Linda{b:'s} sister\nсестра Линды"
    ],
    [
     "*Магазин, врач*",
     "at the baker{b:'s}\nв булочной\nat the doctor{b:'s}\nу врача"
    ],
    [
     "*Чей-то дом*",
     "at Granny{b:'s}\nу бабушки (дома)"
    ],
    [
     "*Имя на -s*",
     "James{b:'s} dog\n= James{o:'} dog\nсобака Джеймса"
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос «Чей?»",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "{p:Whose} is the guitar?\nЧья это гитара?",
      "It's Peter{b:'s}.\nПитера."
     ],
     [
      "{p:Whose} are the cookies?\nЧьё это печенье?",
      "They're Sally{b:'s}.\nСалли."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Who's is this bag?",
    "good": "Whose is this bag?",
    "why": "who's = who is (кто). «Чей?» — *whose*."
   },
   {
    "bad": "Whose is the ball? It's Max.",
    "good": "Whose is the ball? It's Max's.",
    "why": "Отвечая на Whose?, добавляем 's."
   },
   {
    "bad": "Mum is at the baker.",
    "good": "Mum is at the baker's.",
    "why": "В магазине — *at the baker's*."
   }
  ],
  "remember": "*Whose…?* — «Чей?», а *Who's…?* = Who is…? — «Кто?». Звучат одинаково, пишутся по-разному!",
  "note": "Магазины: at the baker's — булочная, at the butcher's — мясной магазин, at the chemist's — аптека, at the greengrocer's — овощной, at the newsagent's — газетный киоск.",
  "examples": [
   {
    "en": "Whose is the guitar? — It's Peter's.",
    "ru": "Чья это гитара? — Питера."
   },
   {
    "en": "Linda's sister is a teacher.",
    "ru": "Сестра Линды — учительница."
   },
   {
    "en": "We buy bread at the baker's.",
    "ru": "Мы покупаем хлеб в булочной."
   },
   {
    "en": "My cousin Doris's dress is red.",
    "ru": "Платье моей двоюродной сестры Дорис красное."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "say": "Подумай: нужен ли 's и какое слово значит «чей».",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "q": "— Whose is this skateboard? — It's ___.",
     "opts": [
      {
       "t": "Tom's",
       "why": "На вопрос Whose? отвечаем с 's: *It's Tom's.* — Тома.",
       "ok": true
      },
      {
       "t": "Tom",
       "why": "It's Tom — «это Том». Нужно «Тома»: *Tom's*."
      },
      {
       "t": "Toms'",
       "why": "Том один — *Tom's*, а не Toms'."
      }
     ],
     "retry": {
      "q": "— Whose are these trainers? — They're ___.",
      "opts": [
       {
        "t": "Ben's",
        "why": "На вопрос Whose? отвечаем с 's: *They're Ben's.* — Бена.",
        "ok": true
       },
       {
        "t": "Ben",
        "why": "They're Ben — «они Бен». Нужно «Бена»: *Ben's*."
       },
       {
        "t": "Bens'",
        "why": "Бен один — *Ben's*, а не Bens'."
       }
      ]
     }
    },
    {
     "q": "Mum buys bread at the ___.",
     "opts": [
      {
       "t": "baker's",
       "why": "Магазин — *at the baker's* (в булочной).",
       "ok": true
      },
      {
       "t": "baker",
       "why": "at the baker — «у пекаря». Магазин — *at the baker's*."
      },
      {
       "t": "bakers'",
       "why": "bakers' — про многих пекарей. Булочная — *at the baker's*."
      }
     ],
     "retry": {
      "q": "We buy medicine at the ___.",
      "opts": [
       {
        "t": "chemist's",
        "why": "Аптека — *at the chemist's*.",
        "ok": true
       },
       {
        "t": "chemist",
        "why": "at the chemist — «у аптекаря». Аптека — *at the chemist's*."
       },
       {
        "t": "chemists'",
        "why": "chemists' — про многих аптекарей. Аптека — *at the chemist's*."
       }
      ]
     }
    },
    {
     "q": "— ___ is the red bike? — It's my cousin's.",
     "opts": [
      {
       "t": "Whose",
       "why": "Ответ my cousin's — значит, спросили «Чей?»: *Whose*.",
       "ok": true
      },
      {
       "t": "Who's",
       "why": "Who's = Who is — «Кто?». Нужно «Чей?»: *Whose*."
      },
      {
       "t": "Who",
       "why": "Who — «Кто?». Нужно «Чей?»: *Whose*."
      }
     ],
     "retry": {
      "q": "— ___ are these books? — They're Kate's.",
      "opts": [
       {
        "t": "Whose",
        "why": "Ответ Kate's — значит, спросили «Чьи?»: *Whose*.",
        "ok": true
       },
       {
        "t": "Who's",
        "why": "Who's = Who is — «Кто?». Нужно «Чьи?»: *Whose*."
       },
       {
        "t": "Who",
        "why": "Who — «Кто?». Нужно «Чьи?»: *Whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где это?",
   "say": "Соедини место и как сказать по-английски.",
   "hint": "Магазин и чей-то дом — *at the …'s* или *at …'s*.",
   "items": [
    {
     "pairs": [
      {
       "l": "в булочной",
       "r": "at the baker's",
       "why": "baker — пекарь, at the baker's — у пекаря, в булочной."
      },
      {
       "l": "в аптеке",
       "r": "at the chemist's",
       "why": "chemist — аптекарь."
      },
      {
       "l": "в мясном магазине",
       "r": "at the butcher's",
       "why": "butcher — мясник."
      },
      {
       "l": "в овощном магазине",
       "r": "at the greengrocer's",
       "why": "greengrocer — продавец овощей и фруктов."
      },
      {
       "l": "у бабушки (дома)",
       "r": "at Granny's",
       "why": "чей-то дом — at Granny's."
      },
      {
       "l": "у врача",
       "r": "at the doctor's",
       "why": "doctor — врач."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "у дедушки (дома)",
        "r": "at Grandpa's",
        "why": "чей-то дом — at Grandpa's."
       },
       {
        "l": "у зубного врача",
        "r": "at the dentist's",
        "why": "dentist — зубной врач."
       },
       {
        "l": "в газетном киоске",
        "r": "at the newsagent's",
        "why": "newsagent — продавец газет."
       },
       {
        "l": "у тёти Мэри (дома)",
        "r": "at Aunt Mary's",
        "why": "чей-то дом — at Aunt Mary's."
       },
       {
        "l": "в булочной",
        "r": "at the baker's",
        "why": "baker — пекарь."
       },
       {
        "l": "в аптеке",
        "r": "at the chemist's",
        "why": "chemist — аптекарь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "say": "Впиши слово из скобок в нужной форме или вопросительное слово.",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "q": "— Whose is this hat? — It's ___. (Grandpa)",
     "answers": [
      "Grandpa's"
     ],
     "why": "Ответ на Whose? — с 's: *Grandpa's* (дедушкина).",
     "wrong": [
      {
       "a": [
        "Grandpa"
       ],
       "why": "It's Grandpa — «это дедушка». Нужно «дедушкина»: *Grandpa's*."
      },
      {
       "a": [
        "Grandpas'",
        "Grandpas"
       ],
       "why": "Дедушка один: *Grandpa's*."
      }
     ],
     "other": "Добавь 's к слову в скобках.",
     "retry": {
      "q": "— Whose is this phone? — It's ___. (Mum)",
      "answers": [
       "Mum's"
      ],
      "why": "Ответ на Whose? — с 's: *Mum's* (мамин).",
      "wrong": [
       {
        "a": [
         "Mum"
        ],
        "why": "It's Mum — «это мама». Нужно «мамин»: *Mum's*."
       },
       {
        "a": [
         "Mums'",
         "Mums"
        ],
        "why": "Мама одна: *Mum's*."
       }
      ],
      "other": "Добавь 's к слову в скобках."
     }
    },
    {
     "q": "— ___ are these keys? — They're Dad's.",
     "answers": [
      "Whose"
     ],
     "why": "Ответ Dad's — спросили «Чьи?»: *Whose*.",
     "wrong": [
      {
       "a": [
        "Who's",
        "Who is"
       ],
       "why": "Who's = Who is — «Кто?». Нужно «Чьи?»: *Whose*."
      },
      {
       "a": [
        "Who"
       ],
       "why": "Who — «Кто?». Нужно «Чьи?»: *Whose*."
      }
     ],
     "other": "Нужно слово «Чей? Чьи?».",
     "retry": {
      "q": "— ___ is this umbrella? — It's Kate's.",
      "answers": [
       "Whose"
      ],
      "why": "Ответ Kate's — спросили «Чей?»: *Whose*.",
      "wrong": [
       {
        "a": [
         "Who's",
         "Who is"
        ],
        "why": "Who's = Who is — «Кто?». Нужно «Чей?»: *Whose*."
       },
       {
        "a": [
         "Who"
        ],
        "why": "Who — «Кто?». Нужно «Чей?»: *Whose*."
       }
      ],
      "other": "Нужно слово «Чей?»."
     }
    },
    {
     "q": "This is ___ bike. (James)",
     "answers": [
      "James's",
      "James'"
     ],
     "why": "Имя на -s: *James's* или *James'* — оба верны.",
     "wrong": [
      {
       "a": [
        "James"
       ],
       "why": "Нужен апостроф: *James's* или *James'*."
      },
      {
       "a": [
        "Jame's"
       ],
       "why": "Апостроф ставим после всего имени: *James's*."
      }
     ],
     "other": "Добавь к имени 's или только '.",
     "retry": {
      "q": "I like ___ dress. (Doris)",
      "answers": [
       "Doris's",
       "Doris'"
      ],
      "why": "Имя на -s: *Doris's* или *Doris'* — оба верны.",
      "wrong": [
       {
        "a": [
         "Doris"
        ],
        "why": "Нужен апостроф: *Doris's* или *Doris'*."
       },
       {
        "a": [
         "Dori's"
        ],
        "why": "Апостроф ставим после всего имени: *Doris's*."
       }
      ],
      "other": "Добавь к имени 's или только '."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чьи это вещи?",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "names": [
      "Miss Brown",
      "Max"
     ],
     "scene": "После урока в классе остались чужие вещи. Учительница спрашивает Макса.",
     "lines": [
      {
       "who": 0,
       "t": "Max, ___ is this pencil case?",
       "opts": [
        {
         "t": "whose",
         "why": "Спрашиваем «Чей?»: *whose*.",
         "ok": true
        },
        {
         "t": "who's",
         "why": "who's = who is — «кто». Нужно «чей»: *whose*."
        },
        {
         "t": "who",
         "why": "who — «кто». Нужно «чей»: *whose*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's ___. She sits next to me.",
       "opts": [
        {
         "t": "Lucy's",
         "why": "Ответ на Whose? — с 's: *Lucy's*.",
         "ok": true
        },
        {
         "t": "Lucy",
         "why": "It's Lucy — «это Люси». Нужно «Люси (чей)»: *Lucy's*."
        },
        {
         "t": "Lucys'",
         "why": "Люси одна: *Lucy's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And whose are these trainers?"
      },
      {
       "who": 1,
       "t": "They're ___. He's got football today.",
       "opts": [
        {
         "t": "James's",
         "why": "Имя на -s: *James's* (можно и James').",
         "ok": true
        },
        {
         "t": "James",
         "why": "They're James — «они Джеймс». Нужно «Джеймса»: *James's*."
        },
        {
         "t": "Jame's",
         "why": "Апостроф — после всего имени: *James's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you, Max. And where is Lucy now?"
      },
      {
       "who": 1,
       "t": "She's at the ___. She's got a toothache.",
       "opts": [
        {
         "t": "dentist's",
         "why": "У зубного врача — *at the dentist's*.",
         "ok": true
        },
        {
         "t": "dentist",
         "why": "Место (кабинет врача) — с 's: *at the dentist's*."
        },
        {
         "t": "dentists'",
         "why": "Врач один: *at the dentist's*."
        }
       ]
      }
     ],
     "why": "Whose? — «Чей?»; ответ с 's: Lucy's, James's; место — at the dentist's.",
     "retry": {
      "names": [
       "Mum",
       "Emma"
      ],
      "scene": "Мама наводит порядок в гостиной.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, ___ are these glasses?",
        "opts": [
         {
          "t": "whose",
          "why": "Спрашиваем «Чьи?»: *whose*.",
          "ok": true
         },
         {
          "t": "who's",
          "why": "who's = who is — «кто». Нужно «чьи»: *whose*."
         },
         {
          "t": "who",
          "why": "who — «кто». Нужно «чьи»: *whose*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're ___. He reads the newspaper with them.",
        "opts": [
         {
          "t": "Grandpa's",
          "why": "Ответ на Whose? — с 's: *Grandpa's*.",
          "ok": true
         },
         {
          "t": "Grandpa",
          "why": "They're Grandpa — «они дедушка». Нужно «дедушкины»: *Grandpa's*."
         },
         {
          "t": "Grandpas'",
          "why": "Дедушка один: *Grandpa's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And where is your brother?"
       },
       {
        "who": 1,
        "t": "He's at ___. They play computer games there.",
        "opts": [
         {
          "t": "Tom's",
          "why": "У Тома дома — *at Tom's*.",
          "ok": true
         },
         {
          "t": "Tom",
          "why": "at Tom — непонятно. У Тома дома — *at Tom's*."
         },
         {
          "t": "Toms'",
          "why": "Том один: *at Tom's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Fine. Please go to the ___ and buy some bread.",
        "opts": [
         {
          "t": "baker's",
          "why": "Булочная — *the baker's*.",
          "ok": true
         },
         {
          "t": "baker",
          "why": "Магазин — с 's: *the baker's*."
         },
         {
          "t": "bakers'",
          "why": "Пекарь один: *the baker's*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Mum!"
       }
      ],
      "why": "Whose? — «Чьи?»; ответ с 's: Grandpa's; чей-то дом и магазин — at Tom's, the baker's."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Whose или Who's?",
   "say": "Какое слово нужно в начале вопроса?",
   "hint": "*Whose* — «чей, чья, чьи?». *Who's* = Who is — «кто (это)?». Проверь: можно ли подставить who is?",
   "items": [
    {
     "cols": [
      "Whose — чей?",
      "Who's (= Who is) — кто?"
     ],
     "why": "Если подходит «кто это?» — Who's (= Who is). Если «чей?» — Whose.",
     "cards": [
      {
       "t": "… is this umbrella?",
       "c": 0,
       "why": "Чей это зонт? — *Whose is this umbrella?*"
      },
      {
       "t": "… are these keys?",
       "c": 0,
       "why": "Чьи это ключи? — *Whose are these keys?*"
      },
      {
       "t": "… is the guitar?",
       "c": 0,
       "why": "Чья гитара? — *Whose is the guitar?*"
      },
      {
       "t": "… your new teacher?",
       "c": 1,
       "why": "Кто твой новый учитель? — *Who's (= Who is) your new teacher?*"
      },
      {
       "t": "… at the door?",
       "c": 1,
       "why": "Кто там у двери? — *Who's at the door?*"
      },
      {
       "t": "… that girl with the dog?",
       "c": 1,
       "why": "Кто эта девочка с собакой? — *Who's that girl with the dog?*"
      }
     ],
     "retry": {
      "cols": [
       "Whose — чей?",
       "Who's (= Who is) — кто?"
      ],
      "why": "Если подходит «кто это?» — Who's (= Who is). Если «чей?» — Whose.",
      "cards": [
       {
        "t": "… is this ball?",
        "c": 0,
        "why": "Чей это мяч? — *Whose is this ball?*"
       },
       {
        "t": "… are the cookies?",
        "c": 0,
        "why": "Чьё это печенье? — *Whose are the cookies?*"
       },
       {
        "t": "… is the blue bag?",
        "c": 0,
        "why": "Чья синяя сумка? — *Whose is the blue bag?*"
       },
       {
        "t": "… your best friend?",
        "c": 1,
        "why": "Кто твой лучший друг? — *Who's your best friend?*"
       },
       {
        "t": "… on the phone?",
        "c": 1,
        "why": "Кто звонит (на телефоне)? — *Who's on the phone?*"
       },
       {
        "t": "… that man in the photo?",
        "c": 1,
        "why": "Кто этот мужчина на фото? — *Who's that man in the photo?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос и ответ",
   "say": "Напиши предложение целиком.",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "src": "Whose is the camera? (Dad)",
     "task": "Ответь: It's …",
     "answers": [
      "It's Dad's.",
      "It is Dad's."
     ],
     "why": "Ответ на Whose? — с 's: *It's Dad's.*",
     "wrong": [
      {
       "a": [
        "It's Dad.",
        "It is Dad."
       ],
       "why": "It's Dad — «это папа». Нужно «папин»: *It's Dad's.*"
      },
      {
       "a": [
        "They're Dad's."
       ],
       "why": "Камера одна — *It's*."
      }
     ],
     "other": "It's + Dad + 's.",
     "retry": {
      "src": "Whose is the ball? (Max)",
      "task": "Ответь: It's …",
      "answers": [
       "It's Max's.",
       "It is Max's."
      ],
      "why": "Ответ на Whose? — с 's: *It's Max's.*",
      "wrong": [
       {
        "a": [
         "It's Max.",
         "It is Max."
        ],
        "why": "It's Max — «это Макс». Нужно «Макса»: *It's Max's.*"
       },
       {
        "a": [
         "They're Max's."
        ],
        "why": "Мяч один — *It's*."
       }
      ],
      "other": "It's + Max + 's."
     }
    },
    {
     "src": "Whose are the trainers? (Ben)",
     "task": "Ответь: They're …",
     "answers": [
      "They're Ben's.",
      "They are Ben's."
     ],
     "why": "Кроссовок много — *They're*, и 's: *They're Ben's.*",
     "wrong": [
      {
       "a": [
        "It's Ben's.",
        "It is Ben's."
       ],
       "why": "trainers — их много, поэтому *They're Ben's.*"
      },
      {
       "a": [
        "They're Ben.",
        "They are Ben."
       ],
       "why": "Нужно «Бена»: *Ben's*."
      }
     ],
     "other": "They're + Ben + 's.",
     "retry": {
      "src": "Whose are the cookies? (Sally)",
      "task": "Ответь: They're …",
      "answers": [
       "They're Sally's.",
       "They are Sally's."
      ],
      "why": "cookies — их много: *They're Sally's.*",
      "wrong": [
       {
        "a": [
         "It's Sally's.",
         "It is Sally's."
        ],
        "why": "cookies — их много, поэтому *They're Sally's.*"
       },
       {
        "a": [
         "They're Sally.",
         "They are Sally."
        ],
        "why": "Нужно «Салли (чьё)»: *Sally's*."
       }
      ],
      "other": "They're + Sally + 's."
     }
    },
    {
     "src": "The guitar is Peter's.",
     "task": "Задай вопрос со словом Whose.",
     "answers": [
      "Whose is the guitar?",
      "Whose guitar is it?",
      "Whose guitar is this?"
     ],
     "why": "*Whose is the guitar?* — Чья это гитара?",
     "wrong": [
      {
       "a": [
        "Who's is the guitar?",
        "Who is the guitar?"
       ],
       "why": "Who's / Who is — «кто». Нужно «чья»: *Whose is the guitar?*"
      },
      {
       "a": [
        "Whose the guitar is?"
       ],
       "why": "Порядок: Whose + is + the guitar?"
      }
     ],
     "other": "Whose + is + the guitar?",
     "retry": {
      "src": "The books are Kate's.",
      "task": "Задай вопрос со словом Whose.",
      "answers": [
       "Whose are the books?",
       "Whose books are they?",
       "Whose books are these?"
      ],
      "why": "*Whose are the books?* — Чьи это книги?",
      "wrong": [
       {
        "a": [
         "Who's are the books?",
         "Who are the books?"
        ],
        "why": "Who's / Who — «кто». Нужно «чьи»: *Whose are the books?*"
       },
       {
        "a": [
         "Whose is the books?"
        ],
        "why": "books — их много: *are*."
       },
       {
        "a": [
         "Whose the books are?"
        ],
        "why": "Порядок: Whose + are + the books?"
       }
      ],
      "other": "Whose + are + the books?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Магазин или чей-то дом",
   "hint": "Место — то, куда можно пойти: at Aunt Mary's, to the greengrocer's. А Kate's cat — просто «чья кошка», не место.",
   "items": [
    {
     "task": "Нажми на все слова с 's, которые обозначают место: магазин или чей-то дом.",
     "text": "On Saturdays I'm at Granny's. My cousin James's dog is there too. In the morning we go to the baker's and the chemist's.",
     "ok": [
      4,
      19,
      22
     ],
     "notes": {
      "4": "*at Granny's* — у бабушки дома.",
      "19": "*the baker's* — булочная.",
      "22": "*the chemist's* — аптека.",
      "2": "*I'm* = I am. Это не место.",
      "7": "*James's dog* — собака Джеймса. Это «чья?», а не место."
     },
     "why": "Места: Granny's (дом бабушки), baker's (булочная), chemist's (аптека). James's dog — чья собака.",
     "retry": {
      "task": "Нажми на все слова с 's, которые обозначают место: магазин или чей-то дом.",
      "text": "After school I often go to Max's. His sister's room is very big. Then we go to the newsagent's and the butcher's.",
      "ok": [
       6,
       18,
       21
      ],
      "notes": {
       "6": "*go to Max's* — к Максу домой.",
       "18": "*the newsagent's* — газетный киоск.",
       "21": "*the butcher's* — мясной магазин.",
       "8": "*sister's room* — комната сестры. Это «чья?», а не место."
      },
      "why": "Места: Max's (дом Макса), newsagent's (газетный киоск), butcher's (мясной магазин). sister's room — чья комната."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "Whose is this bag? — It's Ann's.",
       "ok": true,
       "why": "Верно: Whose? — It's Ann's.",
       "brief": "Ann's — Анина."
      },
      {
       "s": "Who's is this jacket?",
       "ok": false,
       "why": "Who's = Who is. «Чей?» — *Whose is this jacket?*",
       "brief": "нужно Whose."
      },
      {
       "s": "Linda's sister is twelve.",
       "ok": true,
       "why": "Верно: сестра Линды — Linda's sister.",
       "brief": "Linda's sister — сестра Линды."
      },
      {
       "s": "Granny is at the chemist.",
       "ok": false,
       "why": "Аптека — *at the chemist's*.",
       "brief": "нужно chemist's."
      },
      {
       "s": "This is James' dog.",
       "ok": true,
       "why": "Верно: у имени на -s можно только апостроф (или James's).",
       "brief": "James' = James's."
      },
      {
       "s": "Whose are the books? — They're Tom.",
       "ok": false,
       "why": "Нужно «Тома»: *They're Tom's.*",
       "brief": "нужно Tom's."
      }
     ],
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "Whose are these socks? — They're Ben's.",
        "ok": true,
        "why": "Верно: Whose? — They're Ben's.",
        "brief": "Ben's — Бена."
       },
       {
        "s": "Who's are these pens?",
        "ok": false,
        "why": "Who's = Who is. «Чьи?» — *Whose are these pens?*",
        "brief": "нужно Whose."
       },
       {
        "s": "Tom's brother is a pilot.",
        "ok": true,
        "why": "Верно: брат Тома — Tom's brother.",
        "brief": "Tom's brother — брат Тома."
       },
       {
        "s": "We buy meat at the butcher.",
        "ok": false,
        "why": "Мясной магазин — *at the butcher's*.",
        "brief": "нужно butcher's."
       },
       {
        "s": "I'm at Granny's on Sundays.",
        "ok": true,
        "why": "Верно: at Granny's — у бабушки дома.",
        "brief": "at Granny's — у бабушки."
       },
       {
        "s": "This is Doris dress.",
        "ok": false,
        "why": "Нужен апостроф: *Doris's dress* или *Doris' dress*.",
        "brief": "нужно Doris's / Doris'."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Родные и друзья: Linda's sister. Вещь: Tom's bike.",
   "items": [
    {
     "q": "Три сочетания называют родственника. Какое лишнее?",
     "cards": [
      {
       "t": "Linda's sister",
       "why": "Сестра Линды — родственник. Подходит."
      },
      {
       "t": "Tom's brother",
       "why": "Брат Тома — родственник. Подходит."
      },
      {
       "t": "Ann's cousin",
       "why": "Двоюродный брат (сестра) Анны — родственник. Подходит."
      },
      {
       "t": "Tom's bike",
       "why": "Велосипед Тома — это вещь, а не родственник.",
       "ok": true
      }
     ],
     "why": "'s показывает и родство (Linda's sister), и вещь (Tom's bike).",
     "retry": {
      "q": "Три сочетания называют родственника. Какое лишнее?",
      "cards": [
       {
        "t": "Kate's mum",
        "why": "Мама Кейт — родственник. Подходит."
       },
       {
        "t": "Ben's uncle",
        "why": "Дядя Бена — родственник. Подходит."
       },
       {
        "t": "Max's grandpa",
        "why": "Дедушка Макса — родственник. Подходит."
       },
       {
        "t": "Max's ball",
        "why": "Мяч Макса — это вещь, а не родственник.",
        "ok": true
       }
      ],
      "why": "'s показывает и родство (Kate's mum), и вещь (Max's ball)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "*Whose…?* — «Чей?», в ответе 's: It's Peter's. Магазин или чей-то дом — *at the baker's, at Granny's*. Имя на -s — *James's* или *James'*.",
   "items": [
    {
     "s": "Who's is this pencil case?",
     "bad": 0,
     "fix": [
      "Whose"
     ],
     "opts": [
      "Whose",
      "Who",
      "What"
     ],
     "why": "«Чей?» — *Whose is this pencil case?*",
     "wrong": [
      {
       "a": [
        "Who"
       ],
       "why": "Who — «кто». Нужно «чей»: *Whose*."
      },
      {
       "a": [
        "What"
       ],
       "why": "What — «что». Нужно «чей»: *Whose*."
      }
     ],
     "pick": {
      "1": "*is* — верно: Whose is…?"
     },
     "retry": {
      "s": "Who's are these pencils?",
      "bad": 0,
      "fix": [
       "Whose"
      ],
      "opts": [
       "Whose",
       "Who",
       "What"
      ],
      "why": "«Чьи?» — *Whose are these pencils?*",
      "wrong": [
       {
        "a": [
         "Who"
        ],
        "why": "Who — «кто». Нужно «чьи»: *Whose*."
       },
       {
        "a": [
         "What"
        ],
        "why": "What — «что». Нужно «чьи»: *Whose*."
       }
      ],
      "pick": {
       "1": "*are* — верно: pencils — их много."
      }
     }
    },
    {
     "s": "My mum is at the chemist now.",
     "bad": 5,
     "fix": [
      "chemist's"
     ],
     "opts": [
      "chemist's",
      "chemists",
      "chemist'"
     ],
     "why": "Аптека — *at the chemist's*.",
     "wrong": [
      {
       "a": [
        "chemists"
       ],
       "why": "Нужен апостроф: *chemist's*."
      },
      {
       "a": [
        "chemist'"
       ],
       "why": "chemist не кончается на -s — нужно *'s*: chemist's."
      }
     ],
     "pick": {
      "3": "*at* — верно: at the chemist's."
     },
     "retry": {
      "s": "We buy meat at the butcher.",
      "bad": 5,
      "fix": [
       "butcher's"
      ],
      "opts": [
       "butcher's",
       "butchers",
       "butcher'"
      ],
      "why": "Мясной магазин — *at the butcher's*.",
      "wrong": [
       {
        "a": [
         "butchers"
        ],
        "why": "Нужен апостроф: *butcher's*."
       },
       {
        "a": [
         "butcher'"
        ],
        "why": "butcher не кончается на -s — нужно *'s*: butcher's."
       }
      ],
      "pick": {
       "3": "*at* — верно: at the butcher's."
      }
     }
    }
   ]
  }
 ]
};
