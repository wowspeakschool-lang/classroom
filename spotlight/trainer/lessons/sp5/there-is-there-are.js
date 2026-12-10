/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-there-is-there-are",
 "grade": 5,
 "group": "10+",
 "module": "Module 3 · My home, my castle",
 "topic": "There is / There are",
 "title": "There is / There are / there isn't",
 "memo": {
  "rule": "*There is / There are* — «есть», «находится» где-то. По-русски начинаем с места («В комнате есть…»), а по-английски — с *There is / There are*, место — в конце.",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "{g:Есть}",
     "There {b:is} a sofa in the room.\nВ комнате есть диван.\nКоротко: There{b:'s} a sofa.",
     "There {o:are} two chairs in the room.\nВ комнате два стула."
    ],
    [
     "{r:Нет}",
     "There {b:is}{r:n't} a TV in the room.\nВ комнате нет телевизора.",
     "There {o:are}{r:n't} any chairs in the room.\nВ комнате нет стульев."
    ]
   ]
  },
  "tables": [
   {
    "title": "Порядок слов",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "{p:На кухне} есть холодильник.",
      "There is a fridge {p:in the kitchen}."
     ],
     [
      "{p:В саду} много деревьев.",
      "There are a lot of trees {p:in the garden}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "There are a sofa in the room.",
    "good": "There is a sofa in the room.",
    "why": "Диван один — *is*."
   },
   {
    "bad": "There is three lamps on the desk.",
    "good": "There are three lamps on the desk.",
    "why": "Ламп три — *are*."
   },
   {
    "bad": "In the kitchen is a fridge.",
    "good": "There is a fridge in the kitchen.",
    "why": "Без *There* нельзя."
   }
  ],
  "remember": "Смотри, что идёт после is / are: {b:a / an} — один предмет → *is*; two, three, a lot of, слово на {o:-s} — много → *are*.",
  "note": "*There's* — коротко от There is; There are на письме не сокращаем. В отрицании с многими предметами обычно добавляем *any*: There aren't any chairs.",
  "examples": [
   {
    "en": "There are a lot of trees in the park.",
    "ru": "В парке много деревьев."
   },
   {
    "en": "There's a big wardrobe in my bedroom.",
    "ru": "В моей спальне есть большой шкаф."
   },
   {
    "en": "There isn't a dishwasher in our kitchen.",
    "ru": "На нашей кухне нет посудомоечной машины."
   },
   {
    "en": "There aren't any chairs in the hall.",
    "ru": "В прихожей нет стульев."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "is или are?",
   "say": "Посмотри, что стоит после пропуска: один предмет или много.",
   "hint": "Один предмет (*a / an*) — *is*. Много предметов (two, three, a lot of, слово на -s) — *are*.",
   "items": [
    {
     "q": "There ___ a big sofa in our living room.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "Диван один (*a* sofa) — *There is*."
      },
      {
       "t": "are",
       "why": "Диван один (*a* sofa), а *are* — для многих предметов. Нужно *There is*."
      },
      {
       "t": "have",
       "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
      }
     ],
     "retry": {
      "q": "There ___ a wardrobe in my bedroom.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Шкаф один (*a* wardrobe) — *There is*."
       },
       {
        "t": "are",
        "why": "Шкаф один (*a* wardrobe), а *are* — для многих предметов. Нужно *There is*."
       },
       {
        "t": "have",
        "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
       }
      ]
     }
    },
    {
     "q": "There ___ two armchairs in the living room.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "Кресел два — много, поэтому *There are*."
      },
      {
       "t": "is",
       "why": "Кресел два, а *is* — только для одного предмета. Нужно *There are*."
      },
      {
       "t": "have",
       "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
      }
     ],
     "retry": {
      "q": "There ___ three pictures on the wall.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "Картин три — много, поэтому *There are*."
       },
       {
        "t": "is",
        "why": "Картин три, а *is* — только для одного предмета. Нужно *There are*."
       },
       {
        "t": "have",
        "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
       }
      ]
     }
    },
    {
     "q": "There ___ a lot of books in the bookcase.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*a lot of books* — книг много (book*s*), поэтому *There are*."
      },
      {
       "t": "is",
       "why": "Не путай: *a lot of* — это «много». Книг много (book*s*), поэтому *There are*."
      },
      {
       "t": "have",
       "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
      }
     ],
     "retry": {
      "q": "There ___ a lot of flowers in the garden.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "*a lot of flowers* — цветов много (flower*s*), поэтому *There are*."
       },
       {
        "t": "is",
        "why": "Не путай: *a lot of* — это «много». Цветов много (flower*s*), поэтому *There are*."
       },
       {
        "t": "have",
        "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "There is или There are?",
   "say": "Разложи концовки: что идёт после There is, а что — после There are.",
   "hint": "Смотри на слово сразу после «…»: *a / an* — один предмет; число, *a lot of* или слово на -s — много.",
   "items": [
    {
     "cols": [
      "There *is* …",
      "There *are* …"
     ],
     "why": "Один предмет (a / an) → *There is*; много (two, a lot of, слово на -s) → *There are*.",
     "cards": [
      {
       "t": "… a fridge in the kitchen.",
       "c": 0,
       "why": "Холодильник один (*a* fridge) → *There is*."
      },
      {
       "t": "… an old lamp on the desk.",
       "c": 0,
       "why": "Лампа одна (*an* old lamp) → *There is*."
      },
      {
       "t": "… a garage next to the house.",
       "c": 0,
       "why": "Гараж один (*a* garage) → *There is*."
      },
      {
       "t": "… four chairs in the dining room.",
       "c": 1,
       "why": "Стульев четыре → *There are*."
      },
      {
       "t": "… a lot of plants on the balcony.",
       "c": 1,
       "why": "*a lot of* plant*s* — растений много → *There are*."
      },
      {
       "t": "… two beds in my room.",
       "c": 1,
       "why": "Кроватей две → *There are*."
      }
     ],
     "retry": {
      "cols": [
       "There *is* …",
       "There *are* …"
      ],
      "why": "Один предмет (a / an) → *There is*; много (two, a lot of, слово на -s) → *There are*.",
      "cards": [
       {
        "t": "… a cooker in the kitchen.",
        "c": 0,
        "why": "Плита одна (*a* cooker) → *There is*."
       },
       {
        "t": "… a mirror in the hall.",
        "c": 0,
        "why": "Зеркало одно (*a* mirror) → *There is*."
       },
       {
        "t": "… an armchair in the living room.",
        "c": 0,
        "why": "Кресло одно (*an* armchair) → *There is*."
       },
       {
        "t": "… three bedrooms in the house.",
        "c": 1,
        "why": "Спален три → *There are*."
       },
       {
        "t": "… a lot of toys in the box.",
        "c": 1,
        "why": "*a lot of* toy*s* — игрушек много → *There are*."
       },
       {
        "t": "… two windows in the kitchen.",
        "c": 1,
        "why": "Окон два → *There are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "isn't или aren't?",
   "say": "Впиши isn't или aren't. Полные формы (is not, are not) тоже засчитаем.",
   "hint": "Нет одного предмета — *isn't*; нет многих — *aren't*. Посмотри на слово после пропуска.",
   "items": [
    {
     "q": "There ___ a TV in my bedroom. (В моей спальне нет телевизора.)",
     "answers": [
      "isn't",
      "is not"
     ],
     "why": "Телевизор один (*a* TV) — *There isn't* (= is not).",
     "wrong": [
      {
       "a": [
        "aren't",
        "are not"
       ],
       "why": "Телевизор один (*a* TV), а *aren't* — для многих предметов. Нужно *isn't*."
      },
      {
       "a": [
        "is"
       ],
       "why": "По-русски «нет» — значит, нужно отрицание: *is* + *n't* = *isn't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Одного *not* мало: нужно *is not*, коротко — *isn't*."
      }
     ],
     "other": "Предмет один — возьми *is* и сделай из него отрицание.",
     "retry": {
      "q": "There ___ a dishwasher in our kitchen. (На нашей кухне нет посудомоечной машины.)",
      "answers": [
       "isn't",
       "is not"
      ],
      "why": "Посудомоечная машина одна (*a* dishwasher) — *There isn't* (= is not).",
      "wrong": [
       {
        "a": [
         "aren't",
         "are not"
        ],
        "why": "Машина одна (*a* dishwasher), а *aren't* — для многих предметов. Нужно *isn't*."
       },
       {
        "a": [
         "is"
        ],
        "why": "По-русски «нет» — значит, нужно отрицание: *is* + *n't* = *isn't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Одного *not* мало: нужно *is not*, коротко — *isn't*."
       }
      ],
      "other": "Предмет один — возьми *is* и сделай из него отрицание."
     }
    },
    {
     "q": "There ___ any chairs in the hall. (В прихожей нет стульев.)",
     "answers": [
      "aren't",
      "are not"
     ],
     "why": "Стульев много (chair*s*) — *There aren't* (= are not).",
     "wrong": [
      {
       "a": [
        "isn't",
        "is not"
       ],
       "why": "Стульев много (chair*s*), а *isn't* — для одного предмета. Нужно *aren't*."
      },
      {
       "a": [
        "are"
       ],
       "why": "По-русски «нет» — значит, нужно отрицание: *are* + *n't* = *aren't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Одного *not* мало: нужно *are not*, коротко — *aren't*."
      }
     ],
     "other": "Предметов много — возьми *are* и сделай из него отрицание.",
     "retry": {
      "q": "There ___ any curtains in the kitchen. (На кухне нет занавесок.)",
      "answers": [
       "aren't",
       "are not"
      ],
      "why": "Занавесок много (curtain*s*) — *There aren't* (= are not).",
      "wrong": [
       {
        "a": [
         "isn't",
         "is not"
        ],
        "why": "Занавесок много (curtain*s*), а *isn't* — для одного предмета. Нужно *aren't*."
       },
       {
        "a": [
         "are"
        ],
        "why": "По-русски «нет» — значит, нужно отрицание: *are* + *n't* = *aren't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Одного *not* мало: нужно *are not*, коротко — *aren't*."
       }
      ],
      "other": "Предметов много — возьми *are* и сделай из него отрицание."
     }
    },
    {
     "q": "There ___ a garden behind our block of flats. (За нашим многоквартирным домом нет сада.)",
     "answers": [
      "isn't",
      "is not"
     ],
     "why": "Сад один (*a* garden) — *There isn't* (= is not).",
     "wrong": [
      {
       "a": [
        "aren't",
        "are not"
       ],
       "why": "Сад один (*a* garden), а *aren't* — для многих предметов. Нужно *isn't*."
      },
      {
       "a": [
        "is"
       ],
       "why": "По-русски «нет» — значит, нужно отрицание: *is* + *n't* = *isn't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Одного *not* мало: нужно *is not*, коротко — *isn't*."
      }
     ],
     "other": "Предмет один — возьми *is* и сделай из него отрицание.",
     "retry": {
      "q": "There ___ a garage next to our house. (Рядом с нашим домом нет гаража.)",
      "answers": [
       "isn't",
       "is not"
      ],
      "why": "Гараж один (*a* garage) — *There isn't* (= is not).",
      "wrong": [
       {
        "a": [
         "aren't",
         "are not"
        ],
        "why": "Гараж один (*a* garage), а *aren't* — для многих предметов. Нужно *isn't*."
       },
       {
        "a": [
         "is"
        ],
        "why": "По-русски «нет» — значит, нужно отрицание: *is* + *n't* = *isn't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Одного *not* мало: нужно *is not*, коротко — *isn't*."
       }
      ],
      "other": "Предмет один — возьми *is* и сделай из него отрицание."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая квартира",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "Один предмет — *There is / There's*; много — *There are*; «нет» — *isn't / aren't*.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма переехала в новую квартиру и показывает её Джеку по видеосвязи.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Emma! How is your new flat?"
      },
      {
       "who": 0,
       "t": "It's great! ___ three bedrooms and a big living room.",
       "opts": [
        {
         "t": "There are",
         "ok": true,
         "why": "Спален три — много, поэтому *There are*."
        },
        {
         "t": "There is",
         "why": "Спален три (bedroom*s*), а *There is* — для одного предмета. Нужно *There are*."
        },
        {
         "t": "They are",
         "why": "*They are* — «они (есть)». Чтобы сказать «в квартире есть…», нужно *There are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What's in the living room?"
      },
      {
       "who": 0,
       "t": "___ a big sofa next to the window.",
       "opts": [
        {
         "t": "There's",
         "ok": true,
         "why": "Диван один — *There's* (= There is)."
        },
        {
         "t": "There are",
         "why": "Диван один (*a* sofa), а *There are* — для многих предметов. Нужно *There's*."
        },
        {
         "t": "There have",
         "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what about your room?"
      },
      {
       "who": 0,
       "t": "It's nice, but it's empty. There ___ any shelves or pictures yet.",
       "opts": [
        {
         "t": "aren't",
         "ok": true,
         "why": "Полок и картин нет, их много (*shelves*, *pictures*) — *aren't*."
        },
        {
         "t": "isn't",
         "why": "Полок и картин много (*shelves*, *pictures*), а *isn't* — для одного предмета. Нужно *aren't*."
        },
        {
         "t": "not",
         "why": "*There not* не говорят. Нужно *are not*, коротко — *aren't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's OK. Your flat sounds great!"
      }
     ],
     "why": "Один предмет — *There is / There's*; много — *There are*; нет — *There isn't / There aren't*.",
     "retry": {
      "names": [
       "Emma",
       "Jack"
      ],
      "scene": "Джек переехал в новый дом и рассказывает о нём Эмме.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Jack! Do you like your new house?"
       },
       {
        "who": 1,
        "t": "Yes, I do! ___ a big garden with a lot of trees.",
        "opts": [
         {
          "t": "There's",
          "ok": true,
          "why": "Сад один (*a* big garden) — *There's* (= There is)."
         },
         {
          "t": "There are",
          "why": "Сад один (*a* big garden), а *There are* — для многих предметов. Нужно *There's*."
         },
         {
          "t": "It's",
          "why": "*It's* — «это». Чтобы сказать «там есть большой сад», нужно *There's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! And what about the kitchen?"
       },
       {
        "who": 1,
        "t": "___ two big windows and a new cooker.",
        "opts": [
         {
          "t": "There are",
          "ok": true,
          "why": "Окон два — много, поэтому *There are*."
         },
         {
          "t": "There is",
          "why": "Окон два (window*s*), а *There is* — для одного предмета. Нужно *There are*."
         },
         {
          "t": "There have",
          "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is your room nice?"
       },
       {
        "who": 1,
        "t": "It's big, but there ___ a desk in it yet.",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "Стола нет, он один (*a* desk) — *isn't*."
         },
         {
          "t": "aren't",
          "why": "Стол один (*a* desk), а *aren't* — для многих предметов. Нужно *isn't*."
         },
         {
          "t": "not",
          "why": "*There not* не говорят. Нужно *is not*, коротко — *isn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You can do your homework in the kitchen!"
       }
      ],
      "why": "Один предмет — *There is / There's*; много — *There are*; нет — *There isn't / There aren't*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в описании",
   "hint": "Проверь каждое *There is / There are / there isn't*: сколько предметов идёт после него — один или много?",
   "items": [
    {
     "task": "Нажми на все неправильные слова: *is* там, где нужно are, *are* там, где нужно is (*isn't / aren't* тоже проверь).",
     "text": "My bedroom is small but cosy. There is a bed next to the window. There is two lamps on the desk. There are a big wardrobe in the corner. There are three posters on the wall, but there isn't any shelves.",
     "ok": [
      15,
      22,
      38
     ],
     "notes": {
      "2": "*My bedroom is small* — «моя спальня маленькая», это не про «есть, находится». Здесь *is* верно.",
      "7": "Кровать одна (*a* bed) — *There is* верно.",
      "15": "Ламп две (two lamp*s*) — нужно *There are*.",
      "22": "Шкаф один (*a* big wardrobe) — нужно *There is*.",
      "30": "Постеров три — *There are* верно.",
      "38": "Полок много (*shelves*) — нужно *there aren't*."
     },
     "why": "Ошибки: There *are* two lamps; There *is* a big wardrobe; there *aren't* any shelves.",
     "retry": {
      "task": "Нажми на все неправильные слова: *is* там, где нужно are, *are* там, где нужно is (*isn't / aren't* тоже проверь).",
      "text": "Our kitchen is big and light. There are two windows in it. There is a fridge next to the door. There are a cooker under the window. There is four chairs at the table, but there aren't a dishwasher.",
      "ok": [
       21,
       28,
       36
      ],
      "notes": {
       "2": "*Our kitchen is big* — «наша кухня большая», это не про «есть, находится». Здесь *is* верно.",
       "7": "Окон два — *There are* верно.",
       "13": "Холодильник один (*a* fridge) — *There is* верно.",
       "21": "Плита одна (*a* cooker) — нужно *There is*.",
       "28": "Стульев четыре (chair*s*) — нужно *There are*.",
       "36": "Посудомоечная машина одна (*a* dishwasher) — нужно *there isn't*."
      },
      "why": "Ошибки: There *is* a cooker; There *are* four chairs; there *isn't* a dishwasher."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что этого нет",
   "say": "Сделай предложение отрицательным. Сокращения (isn't, aren't) и полные формы (is not, are not) засчитаем.",
   "hint": "Один предмет: There is → *There isn't* (a / an остаётся). Много: There are → *There aren't* (обычно ещё и *any*).",
   "items": [
    {
     "src": "There is a computer in my room.",
     "task": "Напиши: «В моей комнате нет компьютера».",
     "answers": [
      "There isn't a computer in my room.",
      "There is not a computer in my room.",
      "There is no computer in my room.",
      "There's no computer in my room."
     ],
     "why": "Компьютер один — *There isn't a* computer.",
     "wrong": [
      {
       "a": [
        "There aren't a computer in my room.",
        "There are not a computer in my room."
       ],
       "why": "Компьютер один (*a* computer), а *aren't* — для многих. Нужно *isn't*."
      },
      {
       "a": [
        "There isn't computer in my room."
       ],
       "why": "Перед одним предметом оставляем *a*: There isn't *a* computer."
      }
     ],
     "other": "Возьми *There is*, поставь после is частицу *not* (isn't), остальное не меняй.",
     "retry": {
      "src": "There is a mirror in the bathroom.",
      "task": "Напиши: «В ванной нет зеркала».",
      "answers": [
       "There isn't a mirror in the bathroom.",
       "There is not a mirror in the bathroom.",
       "There is no mirror in the bathroom.",
       "There's no mirror in the bathroom."
      ],
      "why": "Зеркало одно — *There isn't a* mirror.",
      "wrong": [
       {
        "a": [
         "There aren't a mirror in the bathroom.",
         "There are not a mirror in the bathroom."
        ],
        "why": "Зеркало одно (*a* mirror), а *aren't* — для многих. Нужно *isn't*."
       },
       {
        "a": [
         "There isn't mirror in the bathroom."
        ],
        "why": "Перед одним предметом оставляем *a*: There isn't *a* mirror."
       }
      ],
      "other": "Возьми *There is*, поставь после is частицу *not* (isn't), остальное не меняй."
     }
    },
    {
     "src": "There are posters on the wall.",
     "task": "Напиши: «На стене нет постеров».",
     "answers": [
      "There aren't any posters on the wall.",
      "There are not any posters on the wall.",
      "There aren't posters on the wall.",
      "There are not posters on the wall.",
      "There are no posters on the wall."
     ],
     "why": "Постеров много — *There aren't* (any) posters.",
     "wrong": [
      {
       "a": [
        "There isn't any posters on the wall.",
        "There isn't posters on the wall.",
        "There is not any posters on the wall."
       ],
       "why": "Постеров много (poster*s*), а *isn't* — для одного. Нужно *aren't*."
      },
      {
       "a": [
        "There aren't some posters on the wall."
       ],
       "why": "В отрицании говорим *any*, а не some: There aren't *any* posters."
      }
     ],
     "other": "Возьми *There are*, поставь после are частицу *not* (aren't). Перед posters можно добавить *any*.",
     "retry": {
      "src": "There are flowers on the balcony.",
      "task": "Напиши: «На балконе нет цветов».",
      "answers": [
       "There aren't any flowers on the balcony.",
       "There are not any flowers on the balcony.",
       "There aren't flowers on the balcony.",
       "There are not flowers on the balcony.",
       "There are no flowers on the balcony."
      ],
      "why": "Цветов много — *There aren't* (any) flowers.",
      "wrong": [
       {
        "a": [
         "There isn't any flowers on the balcony.",
         "There isn't flowers on the balcony.",
         "There is not any flowers on the balcony."
        ],
        "why": "Цветов много (flower*s*), а *isn't* — для одного. Нужно *aren't*."
       },
       {
        "a": [
         "There aren't some flowers on the balcony."
        ],
        "why": "В отрицании говорим *any*, а не some: There aren't *any* flowers."
       }
      ],
      "other": "Возьми *There are*, поставь после are частицу *not* (aren't). Перед flowers можно добавить *any*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "По-русски начинаем с места, а по-английски — с *There is / There are*, место ставим в конец.",
   "items": [
    {
     "ru": "В нашей гостиной есть камин.",
     "words": [
      "there",
      "is",
      "a",
      "fireplace",
      "in",
      "our",
      "living",
      "room"
     ],
     "extra": [
      "are"
     ],
     "answer": "There is a fireplace in our living room.",
     "alt": [
      "In our living room there is a fireplace."
     ],
     "why": "Камин один — *There is* a fireplace, место (*in our living room*) — в конце.",
     "wrong": [
      {
       "a": "there a fireplace is in our living room",
       "why": "Сначала *There is*, потом — что: There is *a fireplace*…"
      }
     ],
     "extraWhy": {
      "are": "Камин один (*a* fireplace) — нужно *is*, а не are."
     },
     "other": "Начни с *There is / There are*, потом — что есть, а в конце — где.",
     "retry": {
      "ru": "В моей спальне есть большой шкаф.",
      "words": [
       "there",
       "is",
       "a",
       "big",
       "wardrobe",
       "in",
       "my",
       "bedroom"
      ],
      "extra": [
       "are"
      ],
      "answer": "There is a big wardrobe in my bedroom.",
      "alt": [
       "In my bedroom there is a big wardrobe."
      ],
      "why": "Шкаф один — *There is* a big wardrobe, место (*in my bedroom*) — в конце.",
      "wrong": [
       {
        "a": "there a big wardrobe is in my bedroom",
        "why": "Сначала *There is*, потом — что: There is *a big wardrobe*…"
       }
      ],
      "extraWhy": {
       "are": "Шкаф один (*a* big wardrobe) — нужно *is*, а не are."
      },
      "other": "Начни с *There is / There are*, потом — что есть, а в конце — где."
     }
    },
    {
     "ru": "На кухне нет стульев.",
     "words": [
      "there",
      "aren't",
      "any",
      "chairs",
      "in",
      "the",
      "kitchen"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "There aren't any chairs in the kitchen.",
     "alt": [
      "In the kitchen there aren't any chairs."
     ],
     "why": "Стульев много — *There aren't any* chairs, место — в конце.",
     "wrong": [
      {
       "a": "there any chairs aren't in the kitchen",
       "why": "*aren't* стоит сразу после there: There *aren't* any chairs…"
      }
     ],
     "extraWhy": {
      "isn't": "Стульев много (chair*s*) — нужно *aren't*, а не isn't."
     },
     "other": "Начни с *There is / There are*, потом — что есть, а в конце — где.",
     "retry": {
      "ru": "В саду нет деревьев.",
      "words": [
       "there",
       "aren't",
       "any",
       "trees",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "There aren't any trees in the garden.",
      "alt": [
       "In the garden there aren't any trees."
      ],
      "why": "Деревьев много — *There aren't any* trees, место — в конце.",
      "wrong": [
       {
        "a": "there any trees aren't in the garden",
        "why": "*aren't* стоит сразу после there: There *aren't* any trees…"
       }
      ],
      "extraWhy": {
       "isn't": "Деревьев много (tree*s*) — нужно *aren't*, а не isn't."
      },
      "other": "Начни с *There is / There are*, потом — что есть, а в конце — где."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Посмотри, сколько предметов, и проверь, есть ли в начале *There*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Неправильно"
     ],
     "why": "Один предмет — *There is (There's)*, много — *There are*; «нет» — *isn't / aren't*. Предложение начинаем с *There*.",
     "rows": [
      {
       "s": "There is a cooker in the kitchen.",
       "ok": true,
       "why": "Здесь всё верно: плита одна — *There is*.",
       "brief": "Плита одна — is."
      },
      {
       "s": "There are a sofa in the living room.",
       "ok": false,
       "why": "Диван один (*a* sofa) — нужно *There is* a sofa in the living room.",
       "brief": "a sofa — один, значит is."
      },
      {
       "s": "There's a lamp on the desk.",
       "ok": true,
       "why": "Здесь всё верно: *There's* = There is, лампа одна.",
       "brief": "There's = There is."
      },
      {
       "s": "There is three bedrooms in the flat.",
       "ok": false,
       "why": "Спален три — нужно *There are* three bedrooms.",
       "brief": "Три спальни — are."
      },
      {
       "s": "There aren't any carpets in my room.",
       "ok": true,
       "why": "Здесь всё верно: ковров много, «нет» — *aren't*.",
       "brief": "Много и «нет» — aren't."
      },
      {
       "s": "Is a mirror in the hall.",
       "ok": false,
       "why": "Без *There* нельзя: *There is* a mirror in the hall.",
       "brief": "Нужно There is."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Неправильно"
      ],
      "why": "Один предмет — *There is (There's)*, много — *There are*; «нет» — *isn't / aren't*. Предложение начинаем с *There*.",
      "rows": [
       {
        "s": "There are two bathrooms in the house.",
        "ok": true,
        "why": "Здесь всё верно: ванных комнат две — *There are*.",
        "brief": "Две ванные — are."
       },
       {
        "s": "There is four chairs in the kitchen.",
        "ok": false,
        "why": "Стульев четыре — нужно *There are* four chairs.",
        "brief": "Четыре стула — are."
       },
       {
        "s": "There's a garden behind the house.",
        "ok": true,
        "why": "Здесь всё верно: *There's* = There is, сад один.",
        "brief": "There's = There is."
       },
       {
        "s": "There aren't a TV in my room.",
        "ok": false,
        "why": "Телевизор один (*a* TV) — нужно *There isn't* a TV.",
        "brief": "Один — isn't."
       },
       {
        "s": "There are a lot of books on the shelf.",
        "ok": true,
        "why": "Здесь всё верно: *a lot of* books — книг много, *are*.",
        "brief": "a lot of books — are."
       },
       {
        "s": "Are two windows in my bedroom.",
        "ok": false,
        "why": "Без *There* нельзя: *There are* two windows in my bedroom.",
        "brief": "Нужно There are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини перевод",
   "hint": "Смотри на две вещи: есть или нет, один предмет или много.",
   "items": [
    {
     "pairs": [
      {
       "l": "На кухне есть холодильник.",
       "r": "There is a fridge in the kitchen.",
       "why": "Есть, один — *There is*."
      },
      {
       "l": "На кухне нет холодильника.",
       "r": "There isn't a fridge in the kitchen.",
       "why": "Нет, один — *There isn't*."
      },
      {
       "l": "На кухне есть шкафы.",
       "r": "There are cupboards in the kitchen.",
       "why": "Есть, много — *There are*."
      },
      {
       "l": "На кухне нет шкафов.",
       "r": "There aren't any cupboards in the kitchen.",
       "why": "Нет, много — *There aren't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "В моей комнате есть лампа.",
        "r": "There is a lamp in my room.",
        "why": "Есть, одна — *There is*."
       },
       {
        "l": "В моей комнате нет лампы.",
        "r": "There isn't a lamp in my room.",
        "why": "Нет, одна — *There isn't*."
       },
       {
        "l": "В моей комнате есть постеры.",
        "r": "There are posters in my room.",
        "why": "Есть, много — *There are*."
       },
       {
        "l": "В моей комнате нет постеров.",
        "r": "There aren't any posters in my room.",
        "why": "Нет, много — *There aren't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "Ищи слово, которое не подходит к числу предметов: один предмет — is / isn't, много — are / aren't.",
   "items": [
    {
     "s": "There are a big mirror in the hall.",
     "bad": 1,
     "fix": [
      "is"
     ],
     "opts": [
      "is",
      "have",
      "be"
     ],
     "why": "Зеркало одно (*a* big mirror) — *There is*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
      },
      {
       "a": [
        "be"
       ],
       "why": "После There нужна форма *is* или *are*, а не be."
      }
     ],
     "pick": {
      "2": "*a* — верно: зеркало одно. Значит, и глагол должен быть для одного предмета.",
      "4": "*mirror* — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "There are a washing machine in the bathroom.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "opts": [
       "is",
       "have",
       "be"
      ],
      "why": "Стиральная машина одна (*a* washing machine) — *There is*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*There have* так не говорят. «Есть, находится» — это *There is / There are*."
       },
       {
        "a": [
         "be"
        ],
        "why": "После There нужна форма *is* или *are*, а не be."
       }
      ],
      "pick": {
       "2": "*a* — верно: машина одна. Значит, и глагол должен быть для одного предмета.",
       "4": "*machine* — верно. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "There isn't any shelves in my room.",
     "bad": 1,
     "fix": [
      "aren't",
      "are not"
     ],
     "opts": [
      "aren't",
      "is",
      "not"
     ],
     "why": "Полок много (*shelves*) — *There aren't*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "По смыслу «нет», и полок много — нужно *aren't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "*There not* не говорят. Нужно *aren't* (= are not)."
      }
     ],
     "pick": {
      "2": "*any* — верно: в отрицании с многими предметами говорим any.",
      "3": "*shelves* — верно: полок много. Поэтому глагол должен быть для многих."
     },
     "retry": {
      "s": "There isn't any pictures in the hall.",
      "bad": 1,
      "fix": [
       "aren't",
       "are not"
      ],
      "opts": [
       "aren't",
       "is",
       "not"
      ],
      "why": "Картин много (picture*s*) — *There aren't*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "По смыслу «нет», и картин много — нужно *aren't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "*There not* не говорят. Нужно *aren't* (= are not)."
       }
      ],
      "pick": {
       "2": "*any* — верно: в отрицании с многими предметами говорим any.",
       "3": "*pictures* — верно: картин много. Поэтому глагол должен быть для многих."
      }
     }
    }
   ]
  }
 ]
};
