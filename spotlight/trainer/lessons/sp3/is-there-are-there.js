/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-is-there-are-there",
 "grade": 3,
 "group": "7-9",
 "module": "Module 6 · Home, sweet home!",
 "topic": "There is / There are",
 "title": "Is there…? Are there…?",
 "memo": {
  "rule": "Спрашиваем «Есть ли…?» — ставим {b:Is} или {o:Are} *первым*, перед there. В конце — знак *?*",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "Рассказ",
     "There {b:is} a lamp.\nЕсть лампа.",
     "There {o:are} two bed{o:s}.\nЕсть две кровати."
    ],
    [
     "Вопрос",
     "{b:Is} there a lamp?\nЕсть лампа?",
     "{o:Are} there two bed{o:s}?\nЕсть две кровати?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There is a shelf in your room?",
    "good": "Is there a shelf in your room?",
    "why": "В вопросе *Is* стоит первым."
   },
   {
    "bad": "Is there four dishes on the table?",
    "good": "Are there four dishes on the table?",
    "why": "Тарелок четыре, это много — *Are*."
   },
   {
    "bad": "Are there a sofa?",
    "good": "Is there a sofa?",
    "why": "Диван один (*a* sofa) — *Is*."
   }
  ],
  "remember": "Чтобы спросить, поменяй местами два слова: There {b:is} → {b:Is} there? There {o:are} → {o:Are} there?",
  "note": "Где предмет — говорим в конце: Is there a bath *in the bathroom*?",
  "examples": [
   {
    "en": "Is there a shelf in your room?",
    "ru": "В твоей комнате есть полка?"
   },
   {
    "en": "Are there four dishes on the table?",
    "ru": "На столе четыре тарелки?"
   },
   {
    "en": "Is there a fridge in the kitchen?",
    "ru": "На кухне есть холодильник?"
   },
   {
    "en": "Are there chairs in the garden?",
    "ru": "В саду есть стулья?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Is there или Are there?",
   "say": "Разложи вопросы по столбикам.",
   "hint": "Один предмет (*a* lamp, *an* armchair) — *Is there*. Много (bed*s*) — *Are there*.",
   "items": [
    {
     "cols": [
      "*Is there* …?",
      "*Are there* …?"
     ],
     "why": "Про один предмет спрашиваем *Is there* …? Про много — *Are there* …?",
     "cards": [
      {
       "t": "a lamp in your room",
       "c": 0,
       "why": "*a lamp* — одна лампа → *Is there* a lamp in your room?"
      },
      {
       "t": "two beds in the bedroom",
       "c": 1,
       "why": "*two beds* — две кровати, много → *Are there* two beds in the bedroom?"
      },
      {
       "t": "an armchair in the living room",
       "c": 0,
       "why": "*an armchair* — одно кресло → *Is there* an armchair in the living room?"
      },
      {
       "t": "chairs in the garden",
       "c": 1,
       "why": "*chairs* — много стульев → *Are there* chairs in the garden?"
      },
      {
       "t": "a cooker in the kitchen",
       "c": 0,
       "why": "*a cooker* — одна плита → *Is there* a cooker in the kitchen?"
      },
      {
       "t": "four dishes on the table",
       "c": 1,
       "why": "*four dishes* — четыре тарелки, много → *Are there* four dishes on the table?"
      }
     ],
     "retry": {
      "cols": [
       "*Is there* …?",
       "*Are there* …?"
      ],
      "why": "Про один предмет спрашиваем *Is there* …? Про много — *Are there* …?",
      "cards": [
       {
        "t": "a bath in the bathroom",
        "c": 0,
        "why": "*a bath* — одна ванна → *Is there* a bath in the bathroom?"
       },
       {
        "t": "shelves in your room",
        "c": 1,
        "why": "*shelves* — много полок → *Are there* shelves in your room?"
       },
       {
        "t": "a TV in the living room",
        "c": 0,
        "why": "*a TV* — один телевизор → *Is there* a TV in the living room?"
       },
       {
        "t": "three windows in the kitchen",
        "c": 1,
        "why": "*three windows* — три окна, много → *Are there* three windows in the kitchen?"
       },
       {
        "t": "a sofa in the living room",
        "c": 0,
        "why": "*a sofa* — один диван → *Is there* a sofa in the living room?"
       },
       {
        "t": "flowers in the garden",
        "c": 1,
        "why": "*flowers* — много цветов → *Are there* flowers in the garden?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дом Чаклза",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один предмет — *Is there* …? Много — *Are there* …? В вопросе *is* / *are* стоит первым.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Ларри в гостях у Чаклза. Лулу звонит ему и спрашивает про дом Чаклза.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Larry! ___ there a garden?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Сад один (*a* garden) — *Is there* …?"
        },
        {
         "t": "Are",
         "why": "*Are* — когда много. Сад один (*a* garden) — *Is there* a garden?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it's big and green."
      },
      {
       "who": 0,
       "t": "___ there trees in the garden?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "*trees* — много деревьев — *Are there* …?"
        },
        {
         "t": "Is",
         "why": "*Is* — когда один. *trees* — много, поэтому *Are there* trees?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there are ten big trees. Chuckles loves them!"
      },
      {
       "who": 0,
       "t": "Cool! And ___ a TV in the living room?",
       "opts": [
        {
         "t": "is there",
         "ok": true,
         "why": "Это вопрос — *is* ставим первым: *is there* a TV?"
        },
        {
         "t": "there is",
         "why": "*there is* — так начинается рассказ. В вопросе *is* стоит первым: is there a TV?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, there isn't a TV. But there's a big sofa."
      },
      {
       "who": 0,
       "t": "___ there bananas in the kitchen?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "*bananas* — много бананов — *Are there* …?"
        },
        {
         "t": "Is",
         "why": "*Is* — когда один. *bananas* — много, поэтому *Are there* bananas?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course! It's Chuckles' house!"
      }
     ],
     "why": "Один — *Is there* …? Много — *Are there* …? В вопросе *is* / *are* стоит перед there.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Лулу в гостях у бабушки. Нэнни Шайн звонит ей и спрашивает про комнату.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Lulu! ___ there a bed for you?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Кровать одна (*a* bed) — *Is there* …?"
         },
         {
          "t": "Are",
          "why": "*Are* — когда много. Кровать одна (*a* bed) — *Is there* a bed?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it's next to the window."
       },
       {
        "who": 0,
        "t": "___ there toys in your room?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "*toys* — много игрушек — *Are there* …?"
         },
         {
          "t": "Is",
          "why": "*Is* — когда один. *toys* — много, поэтому *Are there* toys?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there's a teddy bear and two dolls."
       },
       {
        "who": 0,
        "t": "Good! And ___ a lamp on the table?",
        "opts": [
         {
          "t": "is there",
          "ok": true,
          "why": "Это вопрос — *is* ставим первым: *is there* a lamp?"
         },
         {
          "t": "there is",
          "why": "*there is* — так начинается рассказ. В вопросе *is* стоит первым: is there a lamp?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it's a pink lamp!"
       },
       {
        "who": 0,
        "t": "___ there flowers in Grandma's garden?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "*flowers* — много цветов — *Are there* …?"
         },
         {
          "t": "Is",
          "why": "*Is* — когда один. *flowers* — много, поэтому *Are there* flowers?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there are red and yellow flowers!"
       }
      ],
      "why": "Один — *Is there* …? Много — *Are there* …? В вопросе *is* / *are* стоит перед there."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод для каждого вопроса.",
   "hint": "*Is there* — про один предмет, *Are there* — про много (слово на *-s*).",
   "items": [
    {
     "pairs": [
      {
       "l": "Is there a sofa in the living room?",
       "r": "В гостиной есть диван?",
       "why": "*Is there* + *a* sofa — один диван."
      },
      {
       "l": "Are there sofas in the living room?",
       "r": "В гостиной есть диваны?",
       "why": "*Are there* + sofa*s* — диванов много."
      },
      {
       "l": "Is there a lamp in the bedroom?",
       "r": "В спальне есть лампа?",
       "why": "*Is there* + *a* lamp — одна лампа."
      },
      {
       "l": "Are there lamps in the bedroom?",
       "r": "В спальне есть лампы?",
       "why": "*Are there* + lamp*s* — ламп много."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is there a chair in the kitchen?",
        "r": "На кухне есть стул?",
        "why": "*Is there* + *a* chair — один стул."
       },
       {
        "l": "Are there chairs in the kitchen?",
        "r": "На кухне есть стулья?",
        "why": "*Are there* + chair*s* — стульев много."
       },
       {
        "l": "Is there a window in the bathroom?",
        "r": "В ванной есть окно?",
        "why": "*Is there* + *a* window — одно окно."
       },
       {
        "l": "Are there windows in the bathroom?",
        "r": "В ванной есть окна?",
        "why": "*Are there* + window*s* — окон много."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "В вопросе *Is* или *Are* стоит *первым*, потом *there*. Где — в конце.",
   "items": [
    {
     "ru": "В твоей комнате есть полка?",
     "words": [
      "is",
      "there",
      "a",
      "shelf",
      "in",
      "your",
      "room"
     ],
     "extra": [
      "are"
     ],
     "answer": "Is there a shelf in your room?",
     "why": "Полка одна (*a* shelf) — *Is there* …? *Is* стоит первым.",
     "extraWhy": {
      "are": "*Are* — когда много. Полка одна (*a* shelf) — *Is there* a shelf?"
     },
     "wrong": [
      {
       "a": "there is a shelf in your room",
       "why": "Так получается рассказ «Есть полка». Чтобы спросить, ставим *Is* первым: *Is there* a shelf in your room?"
      }
     ],
     "retry": {
      "ru": "На кухне есть стулья?",
      "words": [
       "are",
       "there",
       "chairs",
       "in",
       "the",
       "kitchen"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are there chairs in the kitchen?",
      "why": "*chairs* — много стульев — *Are there* …? *Are* стоит первым.",
      "extraWhy": {
       "is": "*Is* — когда один. *chairs* — много, поэтому *Are there* chairs?"
      },
      "wrong": [
       {
        "a": "there are chairs in the kitchen",
        "why": "Так получается рассказ «Есть стулья». Чтобы спросить, ставим *Are* первым: *Are there* chairs in the kitchen?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Сделай вопрос",
   "say": "Выбери правильный вопрос.",
   "hint": "Поменяй местами два слова: There *is* → *Is* there, There *are* → *Are* there.",
   "items": [
    {
     "q": "There are four dishes on the table. → Как спросить?",
     "opts": [
      {
       "t": "Are there four dishes on the table?",
       "ok": true,
       "why": "Тарелок четыре, это много — *Are there* …? *Are* стоит первым."
      },
      {
       "t": "Is there four dishes on the table?",
       "why": "*Is* — когда один. Тарелок четыре — нужно *Are there*."
      },
      {
       "t": "There are four dishes on the table?",
       "why": "Здесь *are* стоит после there — так получается рассказ. В вопросе *Are* ставим первым."
      }
     ],
     "retry": {
      "q": "There are two armchairs in the living room. → Как спросить?",
      "opts": [
       {
        "t": "Are there two armchairs in the living room?",
        "ok": true,
        "why": "Кресел два, это много — *Are there* …? *Are* стоит первым."
       },
       {
        "t": "Is there two armchairs in the living room?",
        "why": "*Is* — когда один. Кресел два — нужно *Are there*."
       },
       {
        "t": "There are two armchairs in the living room?",
        "why": "Здесь *are* стоит после there — так получается рассказ. В вопросе *Are* ставим первым."
       }
      ]
     }
    },
    {
     "q": "There is a fridge in the kitchen. → Как спросить?",
     "opts": [
      {
       "t": "Is there a fridge in the kitchen?",
       "ok": true,
       "why": "Холодильник один (*a* fridge) — *Is there* …? *Is* стоит первым."
      },
      {
       "t": "Are there a fridge in the kitchen?",
       "why": "*Are* — когда много. Холодильник один (*a* fridge) — *Is there*."
      },
      {
       "t": "There is a fridge in the kitchen?",
       "why": "Здесь *is* стоит после there — так получается рассказ. В вопросе *Is* ставим первым."
      }
     ],
     "retry": {
      "q": "There is a wardrobe in the bedroom. → Как спросить?",
      "opts": [
       {
        "t": "Is there a wardrobe in the bedroom?",
        "ok": true,
        "why": "Шкаф один (*a* wardrobe) — *Is there* …? *Is* стоит первым."
       },
       {
        "t": "Are there a wardrobe in the bedroom?",
        "why": "*Are* — когда много. Шкаф один (*a* wardrobe) — *Is there*."
       },
       {
        "t": "There is a wardrobe in the bedroom?",
        "why": "Здесь *is* стоит после there — так получается рассказ. В вопросе *Is* ставим первым."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри на слово после *there*: один предмет (*a* …) или много (слово на *-s*)?",
   "items": [
    {
     "task": "Лулу спрашивает Ларри про его комнату. Нажми на все *Is* и *Are*, которые стоят неправильно.",
     "text": "Is there a bed? Are there a lamp? Is there two chairs? Are there toys?",
     "ok": [
      4,
      8
     ],
     "notes": {
      "0": "Кровать одна (*a* bed) — *Is* стоит правильно.",
      "4": "Лампа одна (*a* lamp) — нужно *Is*: Is there a lamp?",
      "8": "Стульев два, это много — нужно *Are*: Are there two chairs?",
      "12": "*toys* — много игрушек — *Are* стоит правильно."
     },
     "why": "Один (*a* bed, *a* lamp) — *Is there* …? Много (two chairs, toys) — *Are there* …?",
     "retry": {
      "task": "Ларри спрашивает Нэнни Шайн про кухню. Нажми на все *Is* и *Are*, которые стоят неправильно.",
      "text": "Are there a fridge? Is there a cooker? Are there four dishes? Is there cups?",
      "ok": [
       0,
       12
      ],
      "notes": {
       "0": "Холодильник один (*a* fridge) — нужно *Is*: Is there a fridge?",
       "4": "Плита одна (*a* cooker) — *Is* стоит правильно.",
       "8": "Тарелок четыре, это много — *Are* стоит правильно.",
       "12": "*cups* — много чашек, нужно *Are*: Are there cups?"
      },
      "why": "Один (*a* fridge, *a* cooker) — *Is there* …? Много (four dishes, cups) — *Are there* …?"
     }
    }
   ]
  }
 ]
};
