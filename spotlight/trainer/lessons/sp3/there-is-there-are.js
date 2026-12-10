/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-there-is-there-are",
 "grade": 3,
 "group": "7-9",
 "module": "Module 6 · Home, sweet home!",
 "topic": "There is / There are",
 "title": "There is / There are / there isn't",
 "video": "7+/There is are furniture.mp4",
 "memo": {
  "rule": "*There is / There are* — «есть», «находится». Сначала смотри, *сколько* предметов: один или много.",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "{g:Есть}",
     "There {b:is} a sofa.\nЕсть диван.\nКоротко: There{b:'s} a sofa.",
     "There {o:are} two bed{o:s}.\nЕсть две кровати."
    ],
    [
     "{r:Нет}",
     "There {b:isn't} a fridge.\nНет холодильника.",
     "There {o:aren't} chair{o:s}.\nНет стульев."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There are a bed in my room.",
    "good": "There is a bed in my room.",
    "why": "Кровать одна (*a* bed) — *is*."
   },
   {
    "bad": "There is three chairs.",
    "good": "There are three chairs.",
    "why": "Стульев три, это много — *are*."
   },
   {
    "bad": "There's two lamps.",
    "good": "There are two lamps.",
    "why": "*There's* = There *is*, это только про один предмет."
   }
  ],
  "remember": "После {b:is} — один предмет: {b:a} sofa, {b:an} armchair. После {o:are} — много: bed{o:s}, chair{o:s}.",
  "note": "Полностью: There is not = There isn't, There are not = There aren't.",
  "examples": [
   {
    "en": "There is an armchair in the living room.",
    "ru": "В гостиной есть кресло."
   },
   {
    "en": "There's a lamp in my bedroom.",
    "ru": "В моей спальне есть лампа."
   },
   {
    "en": "There are two beds in the bedroom.",
    "ru": "В спальне две кровати."
   },
   {
    "en": "There isn't a fridge in the kitchen.",
    "ru": "На кухне нет холодильника."
   },
   {
    "en": "There aren't chairs in the bathroom.",
    "ru": "В ванной нет стульев."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "There is или There are?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один предмет (*a* sofa, *an* armchair) — *There is*. Много (bed*s*) — *There are*.",
   "items": [
    {
     "cols": [
      "*There is* …",
      "*There are* …"
     ],
     "why": "Про один предмет — *There is* (a sofa, an armchair). Про много — *There are* (two beds, four chairs).",
     "cards": [
      {
       "t": "a sofa",
       "c": 0,
       "why": "*a sofa* — один диван → *There is* a sofa."
      },
      {
       "t": "two beds",
       "c": 1,
       "why": "*two beds* — две кровати, это много → *There are* two beds."
      },
      {
       "t": "an armchair",
       "c": 0,
       "why": "*an armchair* — одно кресло → *There is* an armchair."
      },
      {
       "t": "four chairs",
       "c": 1,
       "why": "*four chairs* — четыре стула, это много → *There are* four chairs."
      },
      {
       "t": "a fridge",
       "c": 0,
       "why": "*a fridge* — один холодильник → *There is* a fridge."
      },
      {
       "t": "three lamps",
       "c": 1,
       "why": "*three lamps* — три лампы, это много → *There are* three lamps."
      }
     ],
     "retry": {
      "cols": [
       "*There is* …",
       "*There are* …"
      ],
      "why": "Про один предмет — *There is* (a wardrobe, a cooker). Про много — *There are* (two sofas, five windows).",
      "cards": [
       {
        "t": "a wardrobe",
        "c": 0,
        "why": "*a wardrobe* — один шкаф → *There is* a wardrobe."
       },
       {
        "t": "two sofas",
        "c": 1,
        "why": "*two sofas* — два дивана, это много → *There are* two sofas."
       },
       {
        "t": "a cooker",
        "c": 0,
        "why": "*a cooker* — одна плита → *There is* a cooker."
       },
       {
        "t": "five windows",
        "c": 1,
        "why": "*five windows* — пять окон, это много → *There are* five windows."
       },
       {
        "t": "a bath",
        "c": 0,
        "why": "*a bath* — одна ванна → *There is* a bath."
       },
       {
        "t": "armchairs",
        "c": 1,
        "why": "*armchairs* — много кресел → *There are* armchairs."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый дом",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один — *is* (коротко *There's*), много — *are*. Нет одного — *isn't*, нет многих — *aren't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Chuckles"
     ],
     "scene": "Лулу показывает Чаклзу свой новый дом.",
     "lines": [
      {
       "who": 0,
       "t": "Come in, Chuckles! This is our new house."
      },
      {
       "who": 1,
       "t": "Wow! There ___ a big sofa in the living room!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Диван один (*a* big sofa) — *There is*."
        },
        {
         "t": "are",
         "why": "*are* — когда много. А диван один (*a* sofa) — *There is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, and there ___ two armchairs too.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Кресел два, это много — *There are* two armchairs."
        },
        {
         "t": "is",
         "why": "*is* — когда один. Кресел два — нужно *are*: there are two armchairs."
        }
       ]
      },
      {
       "who": 1,
       "t": "But I can't see a TV."
      },
      {
       "who": 0,
       "t": "There ___ a TV in the living room. It's in Larry's bedroom!",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Телевизора здесь нет, а он один (*a* TV) — *There isn't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — когда нет многих. Телевизор один (*a* TV) — *There isn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, look! ___ a banana on the kitchen table! Yummy!",
       "opts": [
        {
         "t": "There's",
         "ok": true,
         "why": "Банан один (*a* banana) — *There's* = There is."
        },
        {
         "t": "There are",
         "why": "*There are* — когда много. Банан один (*a* banana) — *There's* (There is)."
        }
       ]
      }
     ],
     "why": "Один — *There is* (*There's*), много — *There are*. Нет одного — *There isn't*, нет многих — *There aren't*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Ларри рассказывает Нэнни Шайн про свою новую спальню.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, tell me about your new bedroom!"
       },
       {
        "who": 1,
        "t": "There ___ a big bed next to the window.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Кровать одна (*a* big bed) — *There is*."
         },
         {
          "t": "are",
          "why": "*are* — когда много. Кровать одна (*a* bed) — *There is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And there ___ two boxes for my toys.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Коробок две, это много — *There are* two boxes."
         },
         {
          "t": "is",
          "why": "*is* — когда один. Коробок две — нужно *are*: there are two boxes."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where are your books?"
       },
       {
        "who": 1,
        "t": "There ___ shelves in my room. My books are on the floor!",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Полок нет, а *shelves* — это много. Нет многих — *There aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — когда нет одного. *shelves* — много полок, поэтому *There aren't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, Larry! ___ a nice shelf in the shop. Let's buy it!",
        "opts": [
         {
          "t": "There's",
          "ok": true,
          "why": "Полка одна (*a* nice shelf) — *There's* = There is."
         },
         {
          "t": "There are",
          "why": "*There are* — когда много. Полка одна (*a* shelf) — *There's* (There is)."
         }
        ]
       }
      ],
      "why": "Один — *There is* (*There's*), много — *There are*. Нет одного — *There isn't*, нет многих — *There aren't*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "*There are* — про много (слово на *-s*). *There's* = There *is* — про один предмет.",
   "items": [
    {
     "q": "Что НЕ подходит после *There are* …?",
     "cards": [
      {
       "t": "two beds",
       "why": "*two beds* — две кровати, много: There are two beds."
      },
      {
       "t": "three lamps",
       "why": "*three lamps* — три лампы, много: There are three lamps."
      },
      {
       "t": "a wardrobe",
       "ok": true,
       "why": "*a wardrobe* — шкаф один. Про один предмет говорим *There is* a wardrobe."
      },
      {
       "t": "four chairs",
       "why": "*four chairs* — четыре стула, много: There are four chairs."
      }
     ],
     "why": "*There are* — про много: beds, lamps, chairs. Про один (*a* wardrobe) — *There is*.",
     "retry": {
      "q": "Что НЕ подходит после *There's* …?",
      "cards": [
       {
        "t": "a cooker",
        "why": "*a cooker* — одна плита: There's a cooker."
       },
       {
        "t": "a fridge",
        "why": "*a fridge* — один холодильник: There's a fridge."
       },
       {
        "t": "two sofas",
        "ok": true,
        "why": "*two sofas* — дивана два, это много. *There's* = There *is*, а про много говорим *There are* two sofas."
       },
       {
        "t": "a lamp",
        "why": "*a lamp* — одна лампа: There's a lamp."
       }
      ],
      "why": "*There's* = There *is* — про один предмет: a cooker, a fridge, a lamp. Про много (two sofa*s*) — *There are*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Предложение начинается с *There*. Один — *is*, много — *are*; нет — *isn't* / *aren't*. Где — в конце.",
   "items": [
    {
     "ru": "В гостиной есть кресло.",
     "words": [
      "there",
      "is",
      "an",
      "armchair",
      "in",
      "the",
      "living room"
     ],
     "extra": [
      "are"
     ],
     "answer": "There is an armchair in the living room.",
     "alt": [
      "In the living room there is an armchair."
     ],
     "why": "Кресло одно (*an* armchair) — *There is*.",
     "extraWhy": {
      "are": "*are* — когда много. Кресло одно — *is*: There is an armchair."
     },
     "wrong": [
      {
       "a": "is there an armchair in the living room",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: *There is* an armchair in the living room."
      }
     ],
     "retry": {
      "ru": "В спальне две кровати.",
      "words": [
       "there",
       "are",
       "two",
       "beds",
       "in",
       "the",
       "bedroom"
      ],
      "extra": [
       "is"
      ],
      "answer": "There are two beds in the bedroom.",
      "alt": [
       "In the bedroom there are two beds."
      ],
      "why": "Кроватей две, это много — *There are*.",
      "extraWhy": {
       "is": "*is* — когда один. Кроватей две — *are*: There are two beds."
      },
      "wrong": [
       {
        "a": "are there two beds in the bedroom",
        "why": "Когда *are* стоит первым, получается вопрос. А нам надо рассказать: *There are* two beds in the bedroom."
       }
      ]
     }
    },
    {
     "ru": "На кухне нет холодильника.",
     "words": [
      "there",
      "isn't",
      "a",
      "fridge",
      "in",
      "the",
      "kitchen"
     ],
     "extra": [
      "aren't"
     ],
     "answer": "There isn't a fridge in the kitchen.",
     "alt": [
      "In the kitchen there isn't a fridge."
     ],
     "why": "Холодильника нет, а он один (*a* fridge) — *There isn't*.",
     "extraWhy": {
      "aren't": "*aren't* — когда нет многих. Холодильник один (*a* fridge) — *isn't*."
     },
     "retry": {
      "ru": "В ванной нет стульев.",
      "words": [
       "there",
       "aren't",
       "chairs",
       "in",
       "the",
       "bathroom"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "There aren't chairs in the bathroom.",
      "alt": [
       "In the bathroom there aren't chairs."
      ],
      "why": "Стульев нет, а *chairs* — это много. Нет многих — *There aren't*.",
      "extraWhy": {
       "isn't": "*isn't* — когда нет одного. *chairs* — много, поэтому *aren't*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Один (*a* …) — *is* / *isn't* / *There's*. Много (слово на *-s*) — *are* / *aren't*.",
   "items": [
    {
     "rows": [
      {
       "s": "There is a fridge in the kitchen.",
       "ok": true,
       "why": "Холодильник один (*a* fridge) — *There is*. Предложение составлено верно.",
       "brief": "Один — *is*."
      },
      {
       "s": "There are a cooker in the kitchen.",
       "ok": false,
       "why": "Плита одна (*a* cooker) — нужно *is*: There is a cooker in the kitchen.",
       "brief": "Одна плита — *is*, а не are."
      },
      {
       "s": "There's two beds in the bedroom.",
       "ok": false,
       "why": "*There's* = There *is* — это про один. Кроватей две — *There are* two beds.",
       "brief": "Две кровати — *There are*."
      },
      {
       "s": "There aren't chairs in the bathroom.",
       "ok": true,
       "why": "Стульев нет, а их много (chair*s*) — *There aren't*. Предложение составлено верно.",
       "brief": "Нет многих — *aren't*."
      },
      {
       "s": "There isn't a bath in the kitchen.",
       "ok": true,
       "why": "Ванны на кухне нет, а она одна (*a* bath) — *There isn't*. Предложение составлено верно.",
       "brief": "Нет одного — *isn't*."
      }
     ],
     "why": "Один — *There is* (*There's*) / *There isn't*. Много — *There are* / *There aren't*.",
     "retry": {
      "rows": [
       {
        "s": "There are three windows in the living room.",
        "ok": true,
        "why": "Окон три, это много — *There are*. Предложение составлено верно.",
        "brief": "Много — *are*."
       },
       {
        "s": "There is two armchairs in the living room.",
        "ok": false,
        "why": "Кресел два, это много — нужно *are*: There are two armchairs.",
        "brief": "Два кресла — *are*, а не is."
       },
       {
        "s": "There's a sofa in the living room.",
        "ok": true,
        "why": "*There's* = There *is*, диван один (*a* sofa). Предложение составлено верно.",
        "brief": "Один — *There's*."
       },
       {
        "s": "There aren't a fridge in the bedroom.",
        "ok": false,
        "why": "Холодильник один (*a* fridge) — нужно *isn't*: There isn't a fridge in the bedroom.",
        "brief": "Нет одного — *isn't*."
       },
       {
        "s": "There isn't a cooker in the bathroom.",
        "ok": true,
        "why": "Плиты в ванной нет, а она одна (*a* cooker) — *There isn't*. Предложение составлено верно.",
        "brief": "Нет одного — *isn't*."
       }
      ],
      "why": "Один — *There is* (*There's*) / *There isn't*. Много — *There are* / *There aren't*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри на слово после *is* / *are*: один предмет или много?",
   "items": [
    {
     "task": "Нажми на все *is* и *are*, которые стоят неправильно.",
     "text": "Welcome to my house! There's a big living room. There are a sofa in it. There is two armchairs and there are three lamps.",
     "ok": [
      10,
      16
     ],
     "notes": {
      "4": "*There's* = There *is*. Гостиная одна (*a* big living room) — здесь всё верно.",
      "10": "Диван один (*a* sofa) — нужно *is*: There is a sofa in it.",
      "16": "Кресел два, это много — нужно *are*: There are two armchairs.",
      "21": "Ламп три, это много — *are* стоит правильно."
     },
     "why": "Один (*a* living room, *a* sofa) — *There is*. Много (two armchairs, three lamps) — *There are*.",
     "retry": {
      "task": "Нажми на все *isn't* и *aren't*, которые стоят неправильно.",
      "text": "This is Lulu's bedroom. There isn't a TV. There aren't a wardrobe. There are two beds and there isn't shelves.",
      "ok": [
       9,
       18
      ],
      "notes": {
       "5": "Телевизор один (*a* TV) — *isn't* стоит правильно.",
       "9": "Шкаф один (*a* wardrobe) — нужно *isn't*: There isn't a wardrobe.",
       "13": "Кроватей две, это много — *are* стоит правильно.",
       "18": "*shelves* — много полок, нужно *aren't*: there aren't shelves."
      },
      "why": "Нет одного (*a* TV, *a* wardrobe) — *There isn't*. Нет многих (shelves) — *There aren't*."
     }
    }
   ]
  }
 ]
};
