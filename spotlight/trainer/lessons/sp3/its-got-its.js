/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-its-got-its",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "have got",
 "title": "It's got или It's?",
 "video": "7+/Have got+3rd person+toys and appearance.mp4",
 "memo": {
  "rule": "У *It's* два значения. Смотри, есть ли после него {o:got}.",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "It{b:'s}",
     "It {b:is}\nэто…, он какой",
     "It{b:'s} a frog.\nЭто лягушка.\nIt{b:'s} green.\nОна зелёная."
    ],
    [
     "It{o:'s got}",
     "It {o:has got}\nу него есть",
     "It{o:'s got} a big mouth.\nУ неё большой рот."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "It's got green.",
    "good": "It's green.",
    "why": "«Она зелёная» — какая она: без got."
   },
   {
    "bad": "It's long legs.",
    "good": "It's got long legs.",
    "why": "«У неё есть» — нужно *got*."
   },
   {
    "bad": "It's got a frog.",
    "good": "It's a frog.",
    "why": "«Это лягушка» — без got."
   }
  ],
  "remember": "Есть {o:got} → 's = {o:has}: «у него есть».\nНет got → 's = {b:is}: «это…», «он какой».",
  "examples": [
   {
    "en": "It's a rabbit.",
    "ru": "Это кролик."
   },
   {
    "en": "It's white and small.",
    "ru": "Он белый и маленький."
   },
   {
    "en": "It's got long ears.",
    "ru": "У него длинные уши."
   },
   {
    "en": "It's got a short tail.",
    "ru": "У него короткий хвост."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Загадка про лягушку",
   "say": "Как сказать это по-английски? Разложи фразы по столбикам.",
   "hint": "Если по-русски «у него / у неё есть» — нужно *got*. «Это…» и «он какой» — без got.",
   "items": [
    {
     "cols": [
      "*It's* = It is",
      "*It's got* = It has got"
     ],
     "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got).",
     "cards": [
      {
       "t": "Это лягушка.",
       "c": 0,
       "why": "Это *кто* или *какой* — It's, без got: It's a frog."
      },
      {
       "t": "У неё большой рот.",
       "c": 1,
       "why": "«У него / у неё есть» — It's got: It's got a big mouth."
      },
      {
       "t": "Она зелёная.",
       "c": 0,
       "why": "Это *кто* или *какой* — It's, без got: It's green."
      },
      {
       "t": "У неё длинные ноги.",
       "c": 1,
       "why": "«У него / у неё есть» — It's got: It's got long legs."
      },
      {
       "t": "Она смешная.",
       "c": 0,
       "why": "Это *кто* или *какой* — It's, без got: It's funny."
      },
      {
       "t": "У неё большие глаза.",
       "c": 1,
       "why": "«У него / у неё есть» — It's got: It's got big eyes."
      }
     ],
     "retry": {
      "cols": [
       "*It's* = It is",
       "*It's got* = It has got"
      ],
      "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got).",
      "cards": [
       {
        "t": "Это кролик.",
        "c": 0,
        "why": "Это *кто* или *какой* — It's, без got: It's a rabbit."
       },
       {
        "t": "У него длинные уши.",
        "c": 1,
        "why": "«У него / у неё есть» — It's got: It's got long ears."
       },
       {
        "t": "Он белый.",
        "c": 0,
        "why": "Это *кто* или *какой* — It's, без got: It's white."
       },
       {
        "t": "У него короткий хвост.",
        "c": 1,
        "why": "«У него / у неё есть» — It's got: It's got a short tail."
       },
       {
        "t": "Он маленький.",
        "c": 0,
        "why": "Это *кто* или *какой* — It's, без got: It's small."
       },
       {
        "t": "У него маленький нос.",
        "c": 1,
        "why": "«У него / у неё есть» — It's got: It's got a small nose."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "It's или It's got?",
   "say": "Выбери, что подходит.",
   "hint": "Подумай, как это по-русски. «У него есть» — *It's got*. «Это…» или «он какой» — *It's*.",
   "items": [
    {
     "q": "This is my parrot. ___ green and red.",
     "opts": [
      {
       "t": "It's",
       "ok": true,
       "why": "«Он зелёно-красный» — здесь нет «у него / у неё есть», значит без got: *It's*."
      },
      {
       "t": "It's got",
       "why": "«Он зелёно-красный» — здесь нет «у него / у неё есть». *got* не нужно: It's."
      }
     ],
     "retry": {
      "q": "This is my dog. ___ black and white.",
      "opts": [
       {
        "t": "It's",
        "ok": true,
        "why": "«Она чёрно-белая» — здесь нет «у него / у неё есть», значит без got: *It's*."
       },
       {
        "t": "It's got",
        "why": "«Она чёрно-белая» — здесь нет «у него / у неё есть». *got* не нужно: It's."
       }
      ]
     }
    },
    {
     "q": "My parrot is funny. ___ a long tail.",
     "opts": [
      {
       "t": "It's got",
       "ok": true,
       "why": "«У него длинный хвост» — это «у него / у неё есть»: *It's got*."
      },
      {
       "t": "It's",
       "why": "«У него длинный хвост» — это «у него / у неё есть», значит нужно *got*: It's got."
      }
     ],
     "retry": {
      "q": "My mouse is small. ___ big ears.",
      "opts": [
       {
        "t": "It's got",
        "ok": true,
        "why": "«У неё большие уши» — это «у него / у неё есть»: *It's got*."
       },
       {
        "t": "It's",
        "why": "«У неё большие уши» — это «у него / у неё есть», значит нужно *got*: It's got."
       }
      ]
     }
    },
    {
     "q": "Look at this green animal! ___ a lizard!",
     "opts": [
      {
       "t": "It's",
       "ok": true,
       "why": "«Это ящерица» — здесь нет «у него / у неё есть», значит без got: *It's*."
      },
      {
       "t": "It's got",
       "why": "«Это ящерица» — здесь нет «у него / у неё есть». *got* не нужно: It's."
      }
     ],
     "retry": {
      "q": "Look at this white animal! ___ a rabbit!",
      "opts": [
       {
        "t": "It's",
        "ok": true,
        "why": "«Это кролик» — здесь нет «у него / у неё есть», значит без got: *It's*."
       },
       {
        "t": "It's got",
        "why": "«Это кролик» — здесь нет «у него / у неё есть». *got* не нужно: It's."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где It's = It is?",
   "hint": "Посмотри на слово после *It's*. Есть *got* — это has. Нет got — это is.",
   "items": [
    {
     "text": "This is my pet. It's a lizard. It's got a long tail. It's green. It's got small eyes.",
     "ok": [
      4,
      12
     ],
     "notes": {
      "4": "Здесь после *It's* нет got — значит It *is*: «Это ящерица».",
      "7": "Здесь после *It's* стоит *got* — значит It *has* got: «у него / у неё есть».",
      "12": "Здесь после *It's* нет got — значит It *is*: «Она зелёная».",
      "14": "Здесь после *It's* стоит *got* — значит It *has* got: «у него / у неё есть»."
     },
     "task": "Нажми на все *It's*, которые значат *It is*.",
     "why": "It's a lizard, It's green — это It *is*. It's got a long tail, It's got small eyes — это It *has* got.",
     "retry": {
      "text": "This is my pet. It's a horse. It's brown. It's got a long tail. It's got big eyes.",
      "ok": [
       4,
       7
      ],
      "notes": {
       "4": "Здесь после *It's* нет got — значит It *is*: «Это лошадь».",
       "7": "Здесь после *It's* нет got — значит It *is*: «Она коричневая».",
       "9": "Здесь после *It's* стоит *got* — значит It *has* got: «у него / у неё есть».",
       "14": "Здесь после *It's* стоит *got* — значит It *has* got: «у него / у неё есть»."
      },
      "task": "Нажми на все *It's*, которые значат *It is*.",
      "why": "It's a horse, It's brown — это It *is*. It's got a long tail, It's got big eyes — это It *has* got."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Угадай зверя",
   "say": "Выбери, что подходит в каждый пропуск.",
   "hint": "«У него есть» — *It's got*. «Это…» или «он какой» — *It's*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу загадала зверя, а Ларри угадывает.",
     "lines": [
      {
       "who": 0,
       "t": "Guess my animal! ___ small and green.",
       "opts": [
        {
         "t": "It's",
         "ok": true,
         "why": "«Он маленький и зелёный» — какой он. Это не «у него есть» — значит *It's*, без got."
        },
        {
         "t": "It's got",
         "why": "*got* нужно, только когда «у него есть». «Он маленький и зелёный» — какой он. Значит *It's*, без got."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm… Tell me more!"
      },
      {
       "who": 0,
       "t": "___ long legs and a big mouth.",
       "opts": [
        {
         "t": "It's got",
         "ok": true,
         "why": "«У него длинные ноги и большой рот». Здесь «у него есть» — нужно *It's got* (= It has got)."
        },
        {
         "t": "It's",
         "why": "«У него длинные ноги и большой рот». Это «у него есть» — без *got* нельзя: It's got."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can it jump?"
      },
      {
       "who": 0,
       "t": "Yes, it can!"
      },
      {
       "who": 1,
       "t": "I know! ___ a frog!",
       "opts": [
        {
         "t": "It's",
         "ok": true,
         "why": "«Это лягушка» — кто это. Это не «у него есть» — значит *It's*, без got."
        },
        {
         "t": "It's got",
         "why": "*got* нужно, только когда «у него есть». «Это лягушка» — кто это. Значит *It's*, без got."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! Well done, Larry!"
      }
     ],
     "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got).",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Теперь Ларри загадал зверя, а Лулу угадывает.",
      "lines": [
       {
        "who": 0,
        "t": "Guess my animal! ___ big and brown.",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "«Он большой и коричневый» — какой он. Это не «у него есть» — значит *It's*, без got."
         },
         {
          "t": "It's got",
          "why": "*got* нужно, только когда «у него есть». «Он большой и коричневый» — какой он. Значит *It's*, без got."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hmm… Tell me more!"
       },
       {
        "who": 0,
        "t": "___ four long legs and a long tail.",
        "opts": [
         {
          "t": "It's got",
          "ok": true,
          "why": "«У него четыре длинные ноги и длинный хвост». Здесь «у него есть» — нужно *It's got* (= It has got)."
         },
         {
          "t": "It's",
          "why": "«У него четыре длинные ноги и длинный хвост». Это «у него есть» — без *got* нельзя: It's got."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can it run?"
       },
       {
        "who": 0,
        "t": "Yes, it can. It can run fast!"
       },
       {
        "who": 1,
        "t": "I know! ___ a horse!",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "«Это лошадь» — кто это. Это не «у него есть» — значит *It's*, без got."
         },
         {
          "t": "It's got",
          "why": "*got* нужно, только когда «у него есть». «Это лошадь» — кто это. Значит *It's*, без got."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! Well done, Lulu!"
       }
      ],
      "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "«У него есть» — *It's got* + что есть. «Это…» или «он какой» — просто *It's*.",
   "items": [
    {
     "ru": "У неё длинный хвост.",
     "words": [
      "It's",
      "got",
      "a",
      "long",
      "tail"
     ],
     "extra": [
      "is"
     ],
     "answer": "It's got a long tail.",
     "why": "«У неё есть» — *It's got* + что есть: It's got a long tail.",
     "extraWhy": {
      "is": "Здесь 's = has: It's got = It has got. *is* не нужно."
     },
     "retry": {
      "ru": "У него большие уши.",
      "words": [
       "It's",
       "got",
       "big",
       "ears"
      ],
      "extra": [
       "is"
      ],
      "answer": "It's got big ears.",
      "why": "«У него есть» — *It's got* + что есть: It's got big ears.",
      "extraWhy": {
       "is": "Здесь 's = has: It's got = It has got. *is* не нужно."
      }
     }
    },
    {
     "ru": "Это ящерица.",
     "words": [
      "It's",
      "a",
      "lizard"
     ],
     "extra": [
      "got"
     ],
     "answer": "It's a lizard.",
     "why": "«Это…» — *It's* + кто это, без got: It's a lizard.",
     "extraWhy": {
      "got": "«Это ящерица» — это не «у него есть», got не нужно."
     },
     "retry": {
      "ru": "Он маленький и белый.",
      "words": [
       "It's",
       "small",
       "and",
       "white"
      ],
      "extra": [
       "got"
      ],
      "answer": "It's small and white.",
      "why": "«Он какой» — *It's* + какой, без got: It's small and white.",
      "extraWhy": {
       "got": "«Он маленький и белый» — это не «у него есть», got не нужно."
      },
      "alt": [
       "It's white and small."
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли перевод?",
   "hint": "«У него / у неё есть» — *It's got*. «Это…» и «он какой» — *It's*, без got.",
   "items": [
    {
     "q": "Правильно ли переведено?",
     "rows": [
      {
       "s": "Это лягушка. — It's a frog.",
       "ok": true,
       "why": "Всё верно: «Это…» — *It's*, без got.",
       "brief": "Верно."
      },
      {
       "s": "Она зелёная. — It's got green.",
       "ok": false,
       "why": "«Она зелёная» — какая она, без got: *It's green.*",
       "brief": "Без got: It's green."
      },
      {
       "s": "У неё большой рот. — It's got a big mouth.",
       "ok": true,
       "why": "Всё верно: «у неё есть» — *It's got*.",
       "brief": "Верно."
      },
      {
       "s": "У неё длинные ноги. — It's long legs.",
       "ok": false,
       "why": "«У неё есть» — нужно got: *It's got long legs.*",
       "brief": "Нужно got."
      },
      {
       "s": "Она смешная. — It's funny.",
       "ok": true,
       "why": "Всё верно: «какая она» — *It's*, без got.",
       "brief": "Верно."
      },
      {
       "s": "У неё большие глаза. — It's big eyes.",
       "ok": false,
       "why": "«У неё есть» — нужно got: *It's got big eyes.*",
       "brief": "Нужно got."
      }
     ],
     "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got).",
     "retry": {
      "q": "Правильно ли переведено?",
      "rows": [
       {
        "s": "Это кролик. — It's a rabbit.",
        "ok": true,
        "why": "Всё верно: «Это…» — *It's*, без got.",
        "brief": "Верно."
       },
       {
        "s": "Он белый. — It's got white.",
        "ok": false,
        "why": "«Он белый» — какой он, без got: *It's white.*",
        "brief": "Без got: It's white."
       },
       {
        "s": "У него длинные уши. — It's got long ears.",
        "ok": true,
        "why": "Всё верно: «у него есть» — *It's got*.",
        "brief": "Верно."
       },
       {
        "s": "У него маленький нос. — It's a small nose.",
        "ok": false,
        "why": "It's a small nose — это «Это маленький нос». «У него есть» — *It's got a small nose.*",
        "brief": "Нужно got."
       },
       {
        "s": "Он маленький. — It's small.",
        "ok": true,
        "why": "Всё верно: «какой он» — *It's*, без got.",
        "brief": "Верно."
       },
       {
        "s": "У него короткий хвост. — It's got a short tail.",
        "ok": true,
        "why": "Всё верно: «у него есть» — *It's got*.",
        "brief": "Верно."
       }
      ],
      "why": "«Это…» и «какой он» — *It's* (= It is). «У него есть» — *It's got* (= It has got)."
     }
    }
   ]
  }
 ]
};
