/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-superlatives-most",
 "grade": 4,
 "group": "7-9",
 "module": "Module 7 · Days to remember",
 "topic": "Comparatives & Superlatives",
 "title": "the most beautiful: самый (длинные слова)",
 "memo": {
  "rule": "Длинное слово не меняется — перед ним ставим {b:the most}: beautiful → {b:the most} beautiful — самый красивый.",
  "table": {
   "head": [
    "",
    "Слово",
    "Самый …"
   ],
   "rows": [
    [
     "Короткое\nслово",
     "tall\nвысокий",
     "the tall{o:est}\nсамый высокий"
    ],
    [
     "Короткое\nна -y",
     "funny\nсмешной",
     "the funn{o:iest}\nсамый смешной"
    ],
    [
     "Длинное\nслово",
     "beautiful\nкрасивый",
     "{b:the most} beautiful\nсамый красивый"
    ],
    [
     "Длинное\nслово",
     "interesting\nинтересный",
     "{b:the most} interesting\nсамый интересный"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "the beautifulest",
    "good": "the most beautiful",
    "why": "Слово длинное — нужно *the most*."
   },
   {
    "bad": "the most tall",
    "good": "the tallest",
    "why": "tall — короткое слово: *-est*."
   },
   {
    "bad": "the most beautifulest",
    "good": "the most beautiful",
    "why": "*most* и *-est* вместе не ставим."
   }
  ],
  "remember": "Длинное слово (beau-ti-ful, in-te-res-ting) — {b:the most}. Короткое (tall, big, funny) — {o:-est}. И всегда *the*!",
  "note": "Сравниваем двоих — more beautiful (красивее). Троих и больше — the most beautiful (самый красивый).",
  "examples": [
   {
    "en": "This is the most interesting book in the library.",
    "ru": "Это самая интересная книга в библиотеке."
   },
   {
    "en": "The parrot is the most beautiful bird in the zoo.",
    "ru": "Попугай — самая красивая птица в зоопарке."
   },
   {
    "en": "The crocodile is the most dangerous animal in the zoo.",
    "ru": "Крокодил — самое опасное животное в зоопарке."
   },
   {
    "en": "Football is the most popular game in our school.",
    "ru": "Футбол — самая популярная игра в нашей школе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-est или the most?",
   "say": "Разложи слова по столбикам: как сказать «самый»?",
   "hint": "Короткое слово (tall, big, funny) — *-est*. Длинное, из трёх частей и больше (beau-ti-ful), — *the most*.",
   "items": [
    {
     "cols": [
      "the …*est*",
      "*the most* …"
     ],
     "why": "Короткие: the tallest, the biggest, the funniest. Длинные: the most beautiful, the most interesting, the most dangerous.",
     "cards": [
      {
       "t": "tall",
       "c": 0,
       "why": "tall — короткое слово: the *tallest*."
      },
      {
       "t": "beautiful",
       "c": 1,
       "why": "beau-ti-ful — длинное слово: *the most* beautiful."
      },
      {
       "t": "big",
       "c": 0,
       "why": "big — короткое слово: the *biggest*."
      },
      {
       "t": "interesting",
       "c": 1,
       "why": "in-te-res-ting — длинное слово: *the most* interesting."
      },
      {
       "t": "funny",
       "c": 0,
       "why": "funny — короткое слово на *-y*: the *funniest*."
      },
      {
       "t": "dangerous",
       "c": 1,
       "why": "dan-ge-rous — длинное слово: *the most* dangerous."
      }
     ],
     "retry": {
      "cols": [
       "the …*est*",
       "*the most* …"
      ],
      "why": "Короткие: the oldest, the hottest, the tastiest. Длинные: the most wonderful, the most popular, the most beautiful.",
      "cards": [
       {
        "t": "old",
        "c": 0,
        "why": "old — короткое слово: the *oldest*."
       },
       {
        "t": "wonderful",
        "c": 1,
        "why": "won-der-ful — длинное слово: *the most* wonderful."
       },
       {
        "t": "hot",
        "c": 0,
        "why": "hot — короткое слово: the *hottest*."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "po-pu-lar — длинное слово: *the most* popular."
       },
       {
        "t": "tasty",
        "c": 0,
        "why": "tasty — короткое слово на *-y*: the *tastiest*."
       },
       {
        "t": "beautiful",
        "c": 1,
        "why": "beau-ti-ful — длинное слово: *the most* beautiful."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки написаны правильно, одна — нет.",
   "hint": "*the most* — только перед длинными словами. Короткие слова получают *-est*.",
   "items": [
    {
     "q": "Как так НЕ говорят?",
     "cards": [
      {
       "t": "the most beautiful",
       "why": "beau-ti-ful — длинное слово, *the most* beautiful — верно."
      },
      {
       "t": "the most interesting",
       "why": "in-te-res-ting — длинное слово, *the most* interesting — верно."
      },
      {
       "t": "the most tall",
       "ok": true,
       "why": "tall — короткое слово, ему нужно *-est*: the *tallest*."
      },
      {
       "t": "the most dangerous",
       "why": "dan-ge-rous — длинное слово, *the most* dangerous — верно."
      }
     ],
     "why": "Длинные слова — *the most*: beautiful, interesting, dangerous. Короткое tall — *the tallest*.",
     "retry": {
      "q": "Как так НЕ говорят?",
      "cards": [
       {
        "t": "the most popular",
        "why": "po-pu-lar — длинное слово, *the most* popular — верно."
       },
       {
        "t": "the most big",
        "ok": true,
        "why": "big — короткое слово, ему нужно *-est*: the *biggest*."
       },
       {
        "t": "the most wonderful",
        "why": "won-der-ful — длинное слово, *the most* wonderful — верно."
       },
       {
        "t": "the most interesting",
        "why": "in-te-res-ting — длинное слово, *the most* interesting — верно."
       }
      ],
      "why": "Длинные слова — *the most*: popular, wonderful, interesting. Короткое big — *the biggest*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Длинное слово — *the most* …, короткое — *the* …*est*. И не забудь *the*!",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Ларри и Лулу гуляют по зоопарку.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! The parrots are ___ birds in the zoo!",
       "opts": [
        {
         "t": "the most beautiful",
         "ok": true,
         "why": "beautiful — длинное слово: *the most* beautiful."
        },
        {
         "t": "the beautifulest",
         "why": "beautiful — длинное слово, к нему *-est* не добавляем. Нужно *the most* beautiful."
        },
        {
         "t": "the more beautiful",
         "why": "*more* beautiful — «красивее». А «самые красивые» — *the most* beautiful."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And the crocodile is ___ animal here.",
       "opts": [
        {
         "t": "the most dangerous",
         "ok": true,
         "why": "dangerous — длинное слово: *the most* dangerous."
        },
        {
         "t": "the dangerousest",
         "why": "dangerous — длинное слово, к нему *-est* не добавляем. Нужно *the most* dangerous."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look at the giraffe! It's ___ animal in the zoo.",
       "opts": [
        {
         "t": "the tallest",
         "ok": true,
         "why": "tall — короткое слово: *the tallest*."
        },
        {
         "t": "the most tall",
         "why": "tall — короткое слово, *most* ему не нужно: *the tallest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "This is ___ day of the year!",
       "opts": [
        {
         "t": "the most wonderful",
         "ok": true,
         "why": "wonderful — длинное слово: *the most* wonderful."
        },
        {
         "t": "most wonderful",
         "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Нужно: *the most* wonderful."
        },
        {
         "t": "the most wonderfulest",
         "why": "*most* и *-est* вместе не ставим: *the most* wonderful."
        }
       ]
      }
     ],
     "why": "Длинные слова — *the most*: the most beautiful, the most dangerous, the most wonderful. Короткое — *-est*: the tallest.",
     "retry": {
      "names": [
       "Larry",
       "Mum"
      ],
      "scene": "Ларри и мама выбирают книгу в библиотеке.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Mum! This is ___ book in the library!",
        "opts": [
         {
          "t": "the most interesting",
          "ok": true,
          "why": "interesting — длинное слово: *the most* interesting."
         },
         {
          "t": "the interestingest",
          "why": "interesting — длинное слово, к нему *-est* не добавляем. Нужно *the most* interesting."
         },
         {
          "t": "most interesting",
          "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Нужно: *the most* interesting."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, it's about animals!"
       },
       {
        "who": 0,
        "t": "Yes! The tiger is ___ animal in the book.",
        "opts": [
         {
          "t": "the most dangerous",
          "ok": true,
          "why": "dangerous — длинное слово: *the most* dangerous."
         },
         {
          "t": "the more dangerous",
          "why": "*more* dangerous — «опаснее». А «самый опасный» — *the most* dangerous."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the butterflies are ___!",
        "opts": [
         {
          "t": "the most beautiful",
          "ok": true,
          "why": "beautiful — длинное слово: *the most* beautiful."
         },
         {
          "t": "the most beautifulest",
          "why": "*most* и *-est* вместе не ставим: *the most* beautiful."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the elephant is ___ of all!",
        "opts": [
         {
          "t": "the biggest",
          "ok": true,
          "why": "big — короткое слово: *the biggest*."
         },
         {
          "t": "the most big",
          "why": "big — короткое слово, *most* ему не нужно: *the biggest*."
         }
        ]
       }
      ],
      "why": "Длинные слова — *the most*: the most interesting, the most dangerous, the most beautiful. Короткое — *-est*: the biggest."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Прочитай предложение и реши: оно составлено правильно?",
   "hint": "Длинное слово — *the most*, короткое — *-est*. И перед «самым» всегда *the*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "This is the most interesting book.",
       "ok": true,
       "why": "interesting — длинное слово: *the most* interesting. Всё верно.",
       "brief": "the most interesting — верно."
      },
      {
       "s": "The giraffe is the most tall animal.",
       "ok": false,
       "why": "tall — короткое слово: The giraffe is *the tallest* animal.",
       "brief": "Надо the tallest."
      },
      {
       "s": "The crocodile is the most dangerous animal in the zoo.",
       "ok": true,
       "why": "dangerous — длинное слово: *the most* dangerous. Всё верно.",
       "brief": "the most dangerous — верно."
      },
      {
       "s": "Lulu's dress is the beautifulest.",
       "ok": false,
       "why": "beautiful — длинное слово: Lulu's dress is *the most beautiful*.",
       "brief": "Надо the most beautiful."
      },
      {
       "s": "The parrot is most beautiful bird in the zoo.",
       "ok": false,
       "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. The parrot is *the most* beautiful bird in the zoo.",
       "brief": "Нет the."
      }
     ],
     "why": "Длинные слова — *the most*, короткие — *-est*. Перед «самым» всегда *the*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The elephant is the most big animal.",
        "ok": false,
        "why": "big — короткое слово: The elephant is *the biggest* animal.",
        "brief": "Надо the biggest."
       },
       {
        "s": "This is the most wonderful day!",
        "ok": true,
        "why": "wonderful — длинное слово: *the most* wonderful. Всё верно.",
        "brief": "the most wonderful — верно."
       },
       {
        "s": "Football is the most popular game in our school.",
        "ok": true,
        "why": "popular — длинное слово: *the most* popular. Всё верно.",
        "brief": "the most popular — верно."
       },
       {
        "s": "This film is the interestingest.",
        "ok": false,
        "why": "interesting — длинное слово: This film is *the most interesting*.",
        "brief": "Надо the most interesting."
       },
       {
        "s": "Ann is most popular girl in the class.",
        "ok": false,
        "why": "Без *the* нельзя: перед «самым» всегда стоит *the*. Ann is *the most* popular girl in the class.",
        "brief": "Нет the."
       }
      ],
      "why": "Длинные слова — *the most*, короткие — *-est*. Перед «самым» всегда *the*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала *кто / что*, потом *is*, потом *the most* + длинное слово.",
   "items": [
    {
     "ru": "Это самая интересная книга в библиотеке.",
     "words": [
      "this",
      "is",
      "the",
      "most",
      "interesting",
      "book",
      "in",
      "the",
      "library"
     ],
     "extra": [
      "more"
     ],
     "answer": "This is the most interesting book in the library.",
     "why": "Самая интересная — *the most* interesting.",
     "extraWhy": {
      "more": "*more* — «более»: more interesting — «интереснее». А «самый» — *the most*."
     },
     "wrong": [
      {
       "a": "this is most the interesting book in the library",
       "why": "Сначала *the*, потом *most*: the most interesting."
      }
     ],
     "retry": {
      "ru": "Это самая популярная игра в нашей школе.",
      "words": [
       "this",
       "is",
       "the",
       "most",
       "popular",
       "game",
       "in",
       "our",
       "school"
      ],
      "extra": [
       "more"
      ],
      "answer": "This is the most popular game in our school.",
      "why": "Самая популярная — *the most* popular.",
      "extraWhy": {
       "more": "*more* — «более»: more popular — «популярнее». А «самый» — *the most*."
      },
      "wrong": [
       {
        "a": "this is most the popular game in our school",
        "why": "Сначала *the*, потом *most*: the most popular."
       }
      ]
     }
    },
    {
     "ru": "Попугай — самая красивая птица в зоопарке.",
     "words": [
      "the",
      "parrot",
      "is",
      "the",
      "most",
      "beautiful",
      "bird",
      "in",
      "the",
      "zoo"
     ],
     "extra": [
      "of"
     ],
     "answer": "The parrot is the most beautiful bird in the zoo.",
     "alt": [
      "In the zoo the parrot is the most beautiful bird."
     ],
     "why": "Самая красивая — *the most* beautiful, в зоопарке — *in* the zoo.",
     "extraWhy": {
      "of": "*of* — это «из»: the biggest of all — самый большой из всех. А «в зоопарке» — *in* the zoo."
     },
     "retry": {
      "ru": "Крокодил — самое опасное животное в зоопарке.",
      "words": [
       "the",
       "crocodile",
       "is",
       "the",
       "most",
       "dangerous",
       "animal",
       "in",
       "the",
       "zoo"
      ],
      "extra": [
       "of"
      ],
      "answer": "The crocodile is the most dangerous animal in the zoo.",
      "alt": [
       "In the zoo the crocodile is the most dangerous animal."
      ],
      "why": "Самое опасное — *the most* dangerous, в зоопарке — *in* the zoo.",
      "extraWhy": {
       "of": "*of* — это «из»: the biggest of all — самый большой из всех. А «в зоопарке» — *in* the zoo."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "В каждом предложении одна ошибка.",
   "hint": "«Самый» с длинным словом — *the most* + слово без изменений.",
   "items": [
    {
     "s": "This is the more interesting book in the library.",
     "bad": 3,
     "fix": [
      "most"
     ],
     "opts": [
      "most",
      "much",
      "very"
     ],
     "why": "«Самая интересная» — *the most* interesting.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*much* — «много». «Самая» — *the most*."
      },
      {
       "a": [
        "very"
       ],
       "why": "*very* — «очень»: «очень интересная». А нужно «самая» — *the most*."
      }
     ],
     "pick": {
      "2": "*the* перед «самым» нужно — оно стоит правильно.",
      "4": "interesting — длинное слово, оно не меняется. Ошибка рядом."
     },
     "retry": {
      "s": "Football is the more popular game in our school.",
      "bad": 3,
      "fix": [
       "most"
      ],
      "opts": [
       "most",
       "many",
       "very"
      ],
      "why": "«Самая популярная» — *the most* popular.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*many* — «много». «Самая» — *the most*."
       },
       {
        "a": [
         "very"
        ],
        "why": "*very* — «очень»: «очень популярная». А нужно «самая» — *the most*."
       }
      ],
      "pick": {
       "2": "*the* перед «самым» нужно — оно стоит правильно.",
       "4": "popular — длинное слово, оно не меняется. Ошибка рядом."
      }
     }
    },
    {
     "s": "The parrot is the beautifulest bird in the zoo.",
     "bad": 4,
     "fix": [
      "most beautiful"
     ],
     "opts": [
      "most beautiful",
      "more beautiful",
      "very beautiful"
     ],
     "why": "beautiful — длинное слово: *the most* beautiful.",
     "wrong": [
      {
       "a": [
        "more beautiful"
       ],
       "why": "*more* beautiful — «красивее». А «самая красивая» — *the most* beautiful."
      },
      {
       "a": [
        "very beautiful"
       ],
       "why": "*very* — «очень». А «самая красивая» — *the most* beautiful."
      }
     ],
     "pick": {
      "3": "*the* перед «самым» нужно — оно стоит правильно."
     },
     "retry": {
      "s": "The crocodile is the dangerousest animal in the zoo.",
      "bad": 4,
      "fix": [
       "most dangerous"
      ],
      "opts": [
       "most dangerous",
       "more dangerous",
       "very dangerous"
      ],
      "why": "dangerous — длинное слово: *the most* dangerous.",
      "wrong": [
       {
        "a": [
         "more dangerous"
        ],
        "why": "*more* dangerous — «опаснее». А «самый опасный» — *the most* dangerous."
       },
       {
        "a": [
         "very dangerous"
        ],
        "why": "*very* — «очень». А «самый опасный» — *the most* dangerous."
       }
      ],
      "pick": {
       "3": "*the* перед «самым» нужно — оно стоит правильно."
      }
     }
    }
   ]
  }
 ]
};
