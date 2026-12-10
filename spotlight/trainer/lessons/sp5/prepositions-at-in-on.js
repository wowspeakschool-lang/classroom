/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-prepositions-at-in-on",
 "grade": 5,
 "group": "10+",
 "module": "Module 3 · My home, my castle",
 "topic": "Prepositions of place",
 "title": "at home, in London, on the left",
 "memo": {
  "rule": "Где кто-то находится или живёт: *at*, *in* или *on*. Русское «в» и «на» не помогает — запоминай выражения целиком.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:at}\nдом, школа, работа",
     "{b:at} home, {b:at} school, {b:at} work\nдома, в школе, на работе"
    ],
    [
     "{b:at}\nадрес с номером",
     "{b:at} 20, Oxford Street\nна Оксфорд-стрит, дом 20"
    ],
    [
     "{o:in}\nгород, страна, континент",
     "{o:in} London, {o:in} England, {o:in} Europe\nв Лондоне, в Англии, в Европе"
    ],
    [
     "{p:on}\nслева, справа, этаж",
     "{p:on} the left, {p:on} the right, {p:on} the first floor\nслева, справа, на втором этаже"
    ]
   ]
  },
  "tables": [
   {
    "title": "Выражения с in — запомни",
    "head": [
     "English",
     "По-русски"
    ],
    "rows": [
     [
      "{o:in} bed",
      "в постели"
     ],
     [
      "{o:in} hospital",
      "в больнице"
     ],
     [
      "{o:in} the sky",
      "в небе"
     ],
     [
      "{o:in} the air",
      "в воздухе"
     ],
     [
      "{o:in} a picture",
      "*на* картинке"
     ],
     [
      "{o:in} a newspaper",
      "в газете"
     ],
     [
      "{o:in} the middle",
      "посередине"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm in home.",
    "good": "I'm at home.",
    "why": "«Дома» — *at home*."
   },
   {
    "bad": "She lives at London.",
    "good": "She lives in London.",
    "why": "Город — *in*."
   },
   {
    "bad": "Who is on the picture?",
    "good": "Who is in the picture?",
    "why": "«На картинке» — *in* the picture."
   }
  ],
  "remember": "По-русски «НА работе», «НА картинке», «НА Оксфорд-стрит, 20», а по-английски — {b:at} work, {o:in} a picture, {b:at} 20, Oxford Street.",
  "note": "В Британии *ground floor* — первый этаж, *first floor* — второй. Поэтому on the first floor — «на втором этаже». В выражениях at home, at school, at work, in bed, in hospital — без the.",
  "examples": [
   {
    "en": "I live in Moscow, in Russia.",
    "ru": "Я живу в Москве, в России."
   },
   {
    "en": "Sherlock Holmes lives at 221B, Baker Street.",
    "ru": "Шерлок Холмс живёт на Бейкер-стрит, дом 221Б."
   },
   {
    "en": "My room is on the first floor, on the left.",
    "ru": "Моя комната на втором этаже, слева."
   },
   {
    "en": "Who's that boy in the picture?",
    "ru": "Кто этот мальчик на картинке?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "at, in или on?",
   "say": "Выбери предлог.",
   "hint": "at — дом, школа, работа, адрес с номером; in — город, страна, in bed, in a picture, in the sky; on — on the left / right, этаж.",
   "items": [
    {
     "q": "Sorry, I can't come out. I'm ___ bed with a cold.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "«В постели» — устойчивое выражение *in bed* (без the)."
      },
      {
       "t": "at",
       "why": "*at bed* так не говорят. «В постели» — *in bed*."
      },
      {
       "t": "on",
       "why": "*on bed* так не говорят. «В постели» — *in bed*."
      }
     ],
     "retry": {
      "q": "Look at the birds ___ the sky!",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "«В небе» — устойчивое выражение *in the sky*."
       },
       {
        "t": "at",
        "why": "*at the sky* в значении «в небе» не говорят. Нужно *in the sky*."
       },
       {
        "t": "on",
        "why": "*on the sky* так не говорят. «В небе» — *in the sky*."
       }
      ]
     }
    },
    {
     "q": "Sherlock Holmes lives ___ 221B, Baker Street.",
     "opts": [
      {
       "t": "at",
       "ok": true,
       "why": "Адрес с номером дома — *at*: at 221B, Baker Street."
      },
      {
       "t": "in",
       "why": "*in* — для города или страны. Адрес с номером дома — *at*."
      },
      {
       "t": "on",
       "why": "*on* — для «on the left» и этажа. Адрес с номером дома — *at*."
      }
     ],
     "retry": {
      "q": "The Smiths live ___ 10, Green Road.",
      "opts": [
       {
        "t": "at",
        "ok": true,
        "why": "Адрес с номером дома — *at*: at 10, Green Road."
       },
       {
        "t": "in",
        "why": "*in* — для города или страны. Адрес с номером дома — *at*."
       },
       {
        "t": "on",
        "why": "*on* — для «on the left» и этажа. Адрес с номером дома — *at*."
       }
      ]
     }
    },
    {
     "q": "Who is that girl ___ the picture?",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "По-русски «НА картинке», а по-английски — *in* the picture."
      },
      {
       "t": "at",
       "why": "*at the picture* — «смотреть на картинку». А «на картинке» — *in* the picture."
      },
      {
       "t": "on",
       "why": "По-русски «НА картинке», но по-английски — *in* the picture."
      }
     ],
     "retry": {
      "q": "There is a photo of our school ___ the newspaper today!",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "«В газете» — *in* the newspaper."
       },
       {
        "t": "at",
        "why": "*at the newspaper* так не говорят. «В газете» — *in* the newspaper."
       },
       {
        "t": "on",
        "why": "*on the newspaper* — «сверху на газете». «В газете» (напечатано) — *in* the newspaper."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по предлогам",
   "say": "Какой предлог стоит перед каждым словом?",
   "hint": "Вспомни таблицу в памятке: где *at*, где *in*, где *on*.",
   "items": [
    {
     "cols": [
      "*at*",
      "*in*",
      "*on*"
     ],
     "why": "at — дом, школа, работа, адрес; in — город, страна, континент и выражения; on — сторона и этаж.",
     "cards": [
      {
       "t": "… home",
       "c": 0,
       "why": "*at home* — дома."
      },
      {
       "t": "… work",
       "c": 0,
       "why": "*at work* — на работе."
      },
      {
       "t": "… 20, Oxford Street",
       "c": 0,
       "why": "Адрес с номером дома — *at*."
      },
      {
       "t": "… Paris",
       "c": 1,
       "why": "Город — *in* Paris."
      },
      {
       "t": "… Europe",
       "c": 1,
       "why": "Континент — *in* Europe."
      },
      {
       "t": "… hospital",
       "c": 1,
       "why": "*in hospital* — в больнице."
      },
      {
       "t": "… the right",
       "c": 2,
       "why": "*on the right* — справа."
      },
      {
       "t": "… the first floor",
       "c": 2,
       "why": "Этаж — *on* the first floor."
      }
     ],
     "retry": {
      "cols": [
       "*at*",
       "*in*",
       "*on*"
      ],
      "why": "at — дом, школа, работа, адрес; in — город, страна, континент и выражения; on — сторона и этаж.",
      "cards": [
       {
        "t": "… school",
        "c": 0,
        "why": "*at school* — в школе."
       },
       {
        "t": "… 5, Park Lane",
        "c": 0,
        "why": "Адрес с номером дома — *at*."
       },
       {
        "t": "… Russia",
        "c": 1,
        "why": "Страна — *in* Russia."
       },
       {
        "t": "… the middle",
        "c": 1,
        "why": "*in the middle* — посередине."
       },
       {
        "t": "… the air",
        "c": 1,
        "why": "*in the air* — в воздухе."
       },
       {
        "t": "… the left",
        "c": 2,
        "why": "*on the left* — слева."
       },
       {
        "t": "… the ground floor",
        "c": 2,
        "why": "Этаж — *on* the ground floor."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши at, in или on",
   "say": "Впиши один предлог.",
   "hint": "at — дом, школа, работа, адрес; in — город, страна; on — этаж, слева / справа.",
   "items": [
    {
     "q": "My mum is a doctor. She is ___ work now.",
     "answers": [
      "at"
     ],
     "why": "«На работе» — *at work*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "По-русски «НА работе», но по-английски — *at work*."
      },
      {
       "a": [
        "in"
       ],
       "why": "«На работе» — *at work*."
      }
     ],
     "other": "Работа — как дом и школа: какой у них предлог?",
     "retry": {
      "q": "It's Monday morning. The children are ___ school.",
      "answers": [
       "at"
      ],
      "why": "«В школе» (на уроках) — *at school*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "«В школе» в значении «на уроках» — *at school*."
       },
       {
        "a": [
         "on"
        ],
        "why": "«В школе» — *at school*."
       }
      ],
      "other": "Школа — как дом и работа: какой у них предлог?"
     }
    },
    {
     "q": "My grandparents live ___ Italy.",
     "answers": [
      "in"
     ],
     "why": "Страна — *in*: in Italy.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — для адреса с номером дома. Страна — *in*."
      },
      {
       "a": [
        "on"
       ],
       "why": "*on* — для этажа и «слева / справа». Страна — *in*."
      }
     ],
     "other": "Перед названием страны — тот же предлог, что и перед городом.",
     "retry": {
      "q": "Kangaroos live ___ Australia.",
      "answers": [
       "in"
      ],
      "why": "Страна и континент — *in*: in Australia.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at* — для адреса с номером дома. Страна — *in*."
       },
       {
        "a": [
         "on"
        ],
        "why": "*on* — для этажа и «слева / справа». Страна — *in*."
       }
      ],
      "other": "Перед названием страны — тот же предлог, что и перед городом."
     }
    },
    {
     "q": "Our classroom is ___ the second floor.",
     "answers": [
      "on"
     ],
     "why": "Этаж — *on*: on the second floor.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "По-русски «НА этаже», и по-английски — *on*: on the second floor."
      },
      {
       "a": [
        "at"
       ],
       "why": "Этаж — *on*: on the second floor."
      }
     ],
     "other": "Какой предлог ставим перед этажом?",
     "retry": {
      "q": "Go upstairs. The bathroom is ___ the left.",
      "answers": [
       "on"
      ],
      "why": "«Слева» — *on the left*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "«Слева» — *on the left*, а не in."
       },
       {
        "a": [
         "at"
        ],
        "why": "«Слева» — *on the left*."
       }
      ],
      "other": "Как сказать «слева»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Друг по переписке",
   "say": "Выбери верный предлог в каждой реплике с пропуском.",
   "hint": "Город — *in*; этаж, слева / справа — *on*; дома — *at*; в постели — *in bed*.",
   "items": [
    {
     "names": [
      "Masha",
      "Ben"
     ],
     "scene": "Маша знакомится по видеосвязи с Беном — своим другом по переписке из Англии.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ben! Where do you live?"
      },
      {
       "who": 1,
       "t": "I live ___ Manchester. It's a big city in England.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Город — *in*: in Manchester."
        },
        {
         "t": "at",
         "why": "*at* — для адреса с номером дома и «at home». Город — *in*."
        },
        {
         "t": "on",
         "why": "*on* — для этажа и «слева / справа». Город — *in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I live in Moscow. Our flat is ___ the tenth floor.",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Этаж — *on*: on the tenth floor."
        },
        {
         "t": "in",
         "why": "По-русски «НА этаже», и по-английски — *on* the tenth floor."
        },
        {
         "t": "at",
         "why": "Этаж — *on*: on the tenth floor."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! We live in a house. My room is upstairs, ___ the left.",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "«Слева» — *on the left*."
        },
        {
         "t": "in",
         "why": "«Слева» — *on the left*, а не in."
        }
       ]
      },
      {
       "who": 0,
       "t": "Are you ___ home now?",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "«Дома» — *at home*."
        },
        {
         "t": "in",
         "why": "«Дома» — *at home*, без the и не in."
        },
        {
         "t": "on",
         "why": "«Дома» — *at home*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I've got a cold, so I'm ___ bed!",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "«В постели» — *in bed*."
        },
        {
         "t": "on",
         "why": "*on bed* так не говорят. «В постели» — *in bed*."
        },
        {
         "t": "at",
         "why": "*at bed* так не говорят. «В постели» — *in bed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Get well soon, Ben!"
      }
     ],
     "why": "Город и страна — *in*; этаж и сторона — *on*; дома, на работе, адрес — *at*; in bed, in the sky.",
     "retry": {
      "names": [
       "Lena",
       "Jack"
      ],
      "scene": "Лена знакомится по видеосвязи с Джеком — своим другом по переписке из Австралии.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Jack! Where do you live?"
       },
       {
        "who": 1,
        "t": "I live ___ Sydney. It's a big city in Australia.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Город — *in*: in Sydney."
         },
         {
          "t": "at",
          "why": "*at* — для адреса с номером дома и «at home». Город — *in*."
         },
         {
          "t": "on",
          "why": "*on* — для этажа и «слева / справа». Город — *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! My school is big. My classroom is ___ the third floor.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Этаж — *on*: on the third floor."
         },
         {
          "t": "in",
          "why": "По-русски «НА этаже», и по-английски — *on* the third floor."
         },
         {
          "t": "at",
          "why": "Этаж — *on*: on the third floor."
         }
        ]
       },
       {
        "who": 1,
        "t": "My school is small. The library is ___ the right.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "«Справа» — *on the right*."
         },
         {
          "t": "in",
          "why": "«Справа» — *on the right*, а не in."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is your mum ___ work now?",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "«На работе» — *at work*."
         },
         {
          "t": "on",
          "why": "По-русски «НА работе», но по-английски — *at work*."
         },
         {
          "t": "in",
          "why": "«На работе» — *at work*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she's at home. Look! There's a kangaroo ___ the picture behind me!",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "По-русски «НА картинке», а по-английски — *in* the picture."
         },
         {
          "t": "on",
          "why": "По-русски «НА картинке», но по-английски — *in* the picture."
         },
         {
          "t": "at",
          "why": "«На картинке» — *in* the picture."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's great! I love kangaroos!"
       }
      ],
      "why": "Город и страна — *in*; этаж и сторона — *on*; дома, на работе, адрес — *at*; in bed, in the sky."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини перевод",
   "hint": "Осторожно: по-русски часто «на», а по-английски — at или in.",
   "items": [
    {
     "pairs": [
      {
       "l": "в больнице",
       "r": "in hospital",
       "why": "«В больнице» — *in hospital* (без the)."
      },
      {
       "l": "дома",
       "r": "at home",
       "why": "«Дома» — *at home*."
      },
      {
       "l": "справа",
       "r": "on the right",
       "why": "«Справа» — *on the right*."
      },
      {
       "l": "на картинке",
       "r": "in a picture",
       "why": "«На картинке» — *in* a picture."
      },
      {
       "l": "в небе",
       "r": "in the sky",
       "why": "«В небе» — *in the sky*."
      },
      {
       "l": "на работе",
       "r": "at work",
       "why": "«На работе» — *at work*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "в Европе",
        "r": "in Europe",
        "why": "Континент — *in* Europe."
       },
       {
        "l": "в постели",
        "r": "in bed",
        "why": "«В постели» — *in bed* (без the)."
       },
       {
        "l": "слева",
        "r": "on the left",
        "why": "«Слева» — *on the left*."
       },
       {
        "l": "в газете",
        "r": "in a newspaper",
        "why": "«В газете» — *in* a newspaper."
       },
       {
        "l": "в школе",
        "r": "at school",
        "why": "«В школе» (на уроках) — *at school*."
       },
       {
        "l": "в воздухе",
        "r": "in the air",
        "why": "«В воздухе» — *in the air*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждый at, in, on: город или страна, этаж, сторона, дом или работа?",
   "items": [
    {
     "task": "Нажми на все предлоги, которые стоят неправильно.",
     "text": "My cousin Lisa lives at Canada. Her family's flat is in the second floor. Today Lisa is in bed because she is ill. Her mum is on work, and her dad is at home with her.",
     "ok": [
      4,
      10,
      26
     ],
     "notes": {
      "4": "Страна — *in*: lives in Canada.",
      "10": "Этаж — *on*: on the second floor.",
      "26": "«На работе» — *at work*.",
      "17": "*in bed* — «в постели». Верно.",
      "32": "*at home* — «дома». Верно."
     },
     "why": "Правильно: *in* Canada; *on* the second floor; *at* work.",
     "retry": {
      "task": "Нажми на все предлоги, которые стоят неправильно.",
      "text": "My grandad lives in a small town at Scotland. His house is at 7, Hill Road. His bedroom is in the first floor, and there is a big window in the left.",
      "ok": [
       7,
       19,
       29
      ],
      "notes": {
       "7": "Страна — *in*: in Scotland.",
       "19": "Этаж — *on*: on the first floor.",
       "29": "«Слева» — *on the left*.",
       "3": "*in a small town* — город, *in*. Верно.",
       "12": "Адрес с номером дома — *at*. Верно."
      },
      "why": "Правильно: *in* Scotland; *on* the first floor; *on* the left."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Ответь на вопрос",
   "say": "Ответь полным предложением по подсказке в скобках. Сокращения (he's, they're) тоже засчитаем.",
   "hint": "Дом, школа, работа — *at*; город, страна — *in*.",
   "items": [
    {
     "src": "Where is your dad? (на работе)",
     "task": "Начни так: He is …",
     "answers": [
      "He is at work.",
      "He's at work."
     ],
     "why": "«На работе» — *at work*.",
     "wrong": [
      {
       "a": [
        "He is on work.",
        "He's on work."
       ],
       "why": "По-русски «НА работе», но по-английски — *at work*."
      },
      {
       "a": [
        "He is at the work.",
        "He's at the work."
       ],
       "why": "В выражении *at work* артикль the не нужен."
      }
     ],
     "other": "Напиши He is + предлог + work.",
     "retry": {
      "src": "Where are the children? (в школе)",
      "task": "Начни так: They are …",
      "answers": [
       "They are at school.",
       "They're at school."
      ],
      "why": "«В школе» (на уроках) — *at school*.",
      "wrong": [
       {
        "a": [
         "They are in school.",
         "They're in school."
        ],
        "why": "«В школе» в значении «на уроках» — *at school*."
       },
       {
        "a": [
         "They are at the school.",
         "They're at the school."
        ],
        "why": "В выражении *at school* артикль the не нужен."
       }
      ],
      "other": "Напиши They are + предлог + school."
     }
    },
    {
     "src": "Where does Maria live? (в Испании)",
     "task": "Начни так: She lives …",
     "answers": [
      "She lives in Spain."
     ],
     "why": "Страна — *in*: in Spain.",
     "wrong": [
      {
       "a": [
        "She lives at Spain."
       ],
       "why": "*at* — для адреса с номером дома. Страна — *in*."
      },
      {
       "a": [
        "She lives on Spain."
       ],
       "why": "Страна — *in*, а не on."
      }
     ],
     "other": "Напиши She lives + предлог + Spain.",
     "retry": {
      "src": "Where does Ben live? (в Австралии)",
      "task": "Начни так: He lives …",
      "answers": [
       "He lives in Australia."
      ],
      "why": "Страна — *in*: in Australia.",
      "wrong": [
       {
        "a": [
         "He lives at Australia."
        ],
        "why": "*at* — для адреса с номером дома. Страна — *in*."
       },
       {
        "a": [
         "He lives on Australia."
        ],
        "why": "Страна — *in*, а не on."
       }
      ],
      "other": "Напиши He lives + предлог + Australia."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни, какие слова идут с *at*, а какие — с *on*.",
   "items": [
    {
     "q": "Три выражения идут с *in*. Какое лишнее?",
     "cards": [
      {
       "t": "… bed",
       "why": "*in bed* — в постели. Подходит."
      },
      {
       "t": "… Europe",
       "why": "Континент — *in* Europe. Подходит."
      },
      {
       "t": "… the sky",
       "why": "*in the sky* — в небе. Подходит."
      },
      {
       "t": "… the left",
       "ok": true,
       "why": "«Слева» — *on the left*, а не in."
      }
     ],
     "why": "in bed, in Europe, in the sky — но *on* the left.",
     "retry": {
      "q": "Три выражения идут с *in*. Какое лишнее?",
      "cards": [
       {
        "t": "… hospital",
        "why": "*in hospital* — в больнице. Подходит."
       },
       {
        "t": "… work",
        "ok": true,
        "why": "«На работе» — *at work*, а не in."
       },
       {
        "t": "… Moscow",
        "why": "Город — *in* Moscow. Подходит."
       },
       {
        "t": "… a picture",
        "why": "*in a picture* — на картинке. Подходит."
       }
      ],
      "why": "in hospital, in Moscow, in a picture — но *at* work."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Слева / справа — *on*; дома, на работе — *at*.",
   "items": [
    {
     "ru": "Ванная справа.",
     "words": [
      "the",
      "bathroom",
      "is",
      "on",
      "the",
      "right"
     ],
     "extra": [
      "in"
     ],
     "answer": "The bathroom is on the right.",
     "why": "«Справа» — *on the right*.",
     "extraWhy": {
      "in": "«Справа» — *on* the right, а не in."
     },
     "retry": {
      "ru": "Кухня слева.",
      "words": [
       "the",
       "kitchen",
       "is",
       "on",
       "the",
       "left"
      ],
      "extra": [
       "in"
      ],
      "answer": "The kitchen is on the left.",
      "why": "«Слева» — *on the left*.",
      "extraWhy": {
       "in": "«Слева» — *on* the left, а не in."
      }
     }
    },
    {
     "ru": "Мой папа сейчас на работе.",
     "words": [
      "my",
      "dad",
      "is",
      "at",
      "work",
      "now"
     ],
     "extra": [
      "on"
     ],
     "answer": "My dad is at work now.",
     "why": "«На работе» — *at work*.",
     "extraWhy": {
      "on": "«На работе» — *at* work, а не on."
     },
     "alt": [
      "My dad is now at work.",
      "Now my dad is at work."
     ],
     "retry": {
      "ru": "Моя сестра сейчас дома.",
      "words": [
       "my",
       "sister",
       "is",
       "at",
       "home",
       "now"
      ],
      "extra": [
       "in"
      ],
      "answer": "My sister is at home now.",
      "why": "«Дома» — *at home*.",
      "extraWhy": {
       "in": "«Дома» — *at* home, а не in."
      },
      "alt": [
       "My sister is now at home.",
       "Now my sister is at home."
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Для каждого предлога вспомни, к какой группе относится слово после него.",
   "items": [
    {
     "q": "Правильно ли стоит предлог?",
     "labels": [
      "Правильно",
      "Неправильно"
     ],
     "why": "at home / work / school, at + адрес; in + город, страна, континент, in bed / hospital / the sky / a picture; on the left / right, on + этаж.",
     "rows": [
      {
       "s": "We are at home now.",
       "ok": true,
       "why": "Здесь всё верно: «дома» — *at home*.",
       "brief": "at home."
      },
      {
       "s": "She lives at Paris.",
       "ok": false,
       "why": "Город — *in*: She lives *in* Paris.",
       "brief": "Город — in."
      },
      {
       "s": "Look! There's a cat in the picture.",
       "ok": true,
       "why": "Здесь всё верно: «на картинке» — *in* the picture.",
       "brief": "in the picture."
      },
      {
       "s": "My room is in the left.",
       "ok": false,
       "why": "«Слева» — *on the left*: My room is *on* the left.",
       "brief": "on the left."
      },
      {
       "s": "My uncle is in hospital.",
       "ok": true,
       "why": "Здесь всё верно: «в больнице» — *in hospital*.",
       "brief": "in hospital."
      },
      {
       "s": "They live in 5, River Street.",
       "ok": false,
       "why": "Адрес с номером дома — *at*: They live *at* 5, River Street.",
       "brief": "Адрес — at."
      }
     ],
     "retry": {
      "q": "Правильно ли стоит предлог?",
      "labels": [
       "Правильно",
       "Неправильно"
      ],
      "why": "at home / work / school, at + адрес; in + город, страна, континент, in bed / hospital / the sky / a picture; on the left / right, on + этаж.",
      "rows": [
       {
        "s": "My dad is at work.",
        "ok": true,
        "why": "Здесь всё верно: «на работе» — *at work*.",
        "brief": "at work."
       },
       {
        "s": "Our flat is in the third floor.",
        "ok": false,
        "why": "Этаж — *on*: Our flat is *on* the third floor.",
        "brief": "Этаж — on."
       },
       {
        "s": "The kitchen is on the right.",
        "ok": true,
        "why": "Здесь всё верно: «справа» — *on the right*.",
        "brief": "on the right."
       },
       {
        "s": "There's a plane on the sky.",
        "ok": false,
        "why": "«В небе» — *in the sky*: There's a plane *in* the sky.",
        "brief": "in the sky."
       },
       {
        "s": "Penguins live in Antarctica.",
        "ok": true,
        "why": "Здесь всё верно: континент — *in*.",
        "brief": "Континент — in."
       },
       {
        "s": "Tom is at bed.",
        "ok": false,
        "why": "«В постели» — *in bed*: Tom is *in* bed.",
        "brief": "in bed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "В каждом предложении один предлог не на своём месте.",
   "items": [
    {
     "s": "There is a big bird on the sky.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "opts": [
      "in",
      "at",
      "to"
     ],
     "why": "«В небе» — *in the sky*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at the sky* в значении «в небе» не говорят. Нужно *in the sky*."
      },
      {
       "a": [
        "to"
       ],
       "why": "*to* — «к, в (куда)». «В небе» — *in the sky*."
      }
     ],
     "pick": {
      "3": "*big* — верно. Ошибка в предлоге.",
      "7": "*sky* — верно. Ошибка в слове перед the sky."
     },
     "retry": {
      "s": "Look! There is a plane on the sky.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "opts": [
       "in",
       "at",
       "to"
      ],
      "why": "«В небе» — *in the sky*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at the sky* в значении «в небе» не говорят. Нужно *in the sky*."
       },
       {
        "a": [
         "to"
        ],
        "why": "*to* — «к, в (куда)». «В небе» — *in the sky*."
       }
      ],
      "pick": {
       "4": "*plane* — верно. Ошибка в предлоге.",
       "7": "*sky* — верно. Ошибка в слове перед the sky."
      }
     }
    },
    {
     "s": "My friend lives in 12, Park Road.",
     "bad": 3,
     "fix": [
      "at"
     ],
     "opts": [
      "at",
      "on",
      "to"
     ],
     "why": "Адрес с номером дома — *at*: at 12, Park Road.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "*on* — для этажа и «слева / справа». Адрес с номером дома — *at*."
      },
      {
       "a": [
        "to"
       ],
       "why": "*to* — «куда». Адрес, где живут, с номером дома — *at*."
      }
     ],
     "pick": {
      "2": "*lives* — верно: my friend → lives. Ошибка в предлоге.",
      "1": "*friend* — верно. Ошибка в предлоге."
     },
     "retry": {
      "s": "Our school is in 3, Hill Street.",
      "bad": 3,
      "fix": [
       "at"
      ],
      "opts": [
       "at",
       "on",
       "to"
      ],
      "why": "Адрес с номером дома — *at*: at 3, Hill Street.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "*on* — для этажа и «слева / справа». Адрес с номером дома — *at*."
       },
       {
        "a": [
         "to"
        ],
        "why": "*to* — «куда». Адрес с номером дома — *at*."
       }
      ],
      "pick": {
       "2": "*is* — верно. Ошибка в предлоге.",
       "1": "*school* — верно. Ошибка в предлоге."
      }
     }
    }
   ]
  }
 ]
};
