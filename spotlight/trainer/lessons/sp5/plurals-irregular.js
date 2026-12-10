/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-plurals-irregular",
 "grade": 5,
 "group": "10+",
 "module": "Module 2 · That's me!",
 "topic": "Plurals (irregular)",
 "title": "Множественное число: men, children, teeth, mice",
 "video": "10+/10+/13+/Farm animals+irregular plurals/video1498149066.mp4",
 "memo": {
  "rule": "Несколько слов во множественном числе *не берут -s* — они меняются целиком. Их надо просто запомнить.",
  "table": {
   "head": [
    "{b:Один}",
    "{o:Много}",
    "По-русски"
   ],
   "rows": [
    [
     "a m{b:a}n",
     "m{o:e}n",
     "мужчина — мужчины"
    ],
    [
     "a wom{b:a}n",
     "wom{o:e}n",
     "женщина — женщины"
    ],
    [
     "a child",
     "child{o:ren}",
     "ребёнок — дети"
    ],
    [
     "a f{b:oo}t",
     "f{o:ee}t",
     "ступня — ступни"
    ],
    [
     "a t{b:oo}th",
     "t{o:ee}th",
     "зуб — зубы"
    ],
    [
     "a m{b:ouse}",
     "m{o:ice}",
     "мышь — мыши"
    ]
   ]
  },
  "tables": [
   {
    "title": "Много — значит are",
    "head": [
     "{b:Один} — is",
     "{o:Много} — are"
    ],
    "rows": [
     [
      "The child {b:is} happy.\nРебёнок радуется.",
      "The children {o:are} happy.\nДети радуются."
     ],
     [
      "This man {b:is} my uncle.\nЭтот мужчина — мой дядя.",
      "These men {o:are} my uncles.\nЭти мужчины — мои дяди."
     ],
     [
      "My foot {b:is} cold.\nУ меня замёрзла нога.",
      "My feet {o:are} cold.\nУ меня замёрзли ноги."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two childs",
    "good": "two children",
    "why": "child → *children*, без -s."
   },
   {
    "bad": "three mouses",
    "good": "three mice",
    "why": "mouse → *mice*."
   },
   {
    "bad": "the childrens",
    "good": "the children",
    "why": "*children* — уже «много», -s не нужно."
   }
  ],
  "remember": "{o:men, women, children, feet, teeth, mice} — это уже «много». Никакого -s в конце!",
  "note": "a / an — только с одним: a man, но two men. foot — «ступня», а по-русски часто говорим «нога»; у животных feet — «лапы».",
  "examples": [
   {
    "en": "The children have got a new teacher.",
    "ru": "У детей новый учитель."
   },
   {
    "en": "A mouse has got four feet.",
    "ru": "У мыши четыре лапки."
   },
   {
    "en": "My little sister has got six teeth.",
    "ru": "У моей младшей сестрёнки шесть зубов."
   },
   {
    "en": "Those men are my uncles.",
    "ru": "Вон те мужчины — мои дяди."
   },
   {
    "en": "Two women and a child are in the photo.",
    "ru": "На фото две женщины и ребёнок."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Один — много",
   "say": "Соедини: один предмет или человек — и много.",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "pairs": [
      {
       "l": "one man",
       "r": "two men",
       "why": "man → *men*: a меняется на e."
      },
      {
       "l": "one woman",
       "r": "two women",
       "why": "woman → *women*: a меняется на e."
      },
      {
       "l": "one child",
       "r": "two children",
       "why": "child → *children*."
      },
      {
       "l": "one foot",
       "r": "two feet",
       "why": "foot → *feet*: oo меняется на ee."
      },
      {
       "l": "one tooth",
       "r": "two teeth",
       "why": "tooth → *teeth*: oo меняется на ee."
      },
      {
       "l": "one mouse",
       "r": "two mice",
       "why": "mouse → *mice*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a man",
        "r": "five men",
        "why": "man → *men*: a меняется на e."
       },
       {
        "l": "a woman",
        "r": "five women",
        "why": "woman → *women*: a меняется на e."
       },
       {
        "l": "a child",
        "r": "five children",
        "why": "child → *children*."
       },
       {
        "l": "a foot",
        "r": "four feet",
        "why": "foot → *feet*: oo меняется на ee."
       },
       {
        "l": "a tooth",
        "r": "ten teeth",
        "why": "tooth → *teeth*: oo меняется на ee."
       },
       {
        "l": "a mouse",
        "r": "ten mice",
        "why": "mouse → *mice*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное слово",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "q": "Look! Two ___ are in the kitchen!",
     "opts": [
      {
       "t": "mice",
       "ok": true,
       "why": "mouse → *mice*."
      },
      {
       "t": "mouses",
       "why": "У mouse нет -s во множественном числе: *mice*."
      },
      {
       "t": "mices",
       "why": "*mice* — уже «много», -s не добавляем."
      }
     ],
     "retry": {
      "q": "Look! Three ___ are in the garden!",
      "opts": [
       {
        "t": "men",
        "ok": true,
        "why": "man → *men*."
       },
       {
        "t": "mans",
        "why": "У man нет -s во множественном числе: *men*."
       },
       {
        "t": "mens",
        "why": "*men* — уже «много», -s не добавляем."
       }
      ]
     }
    },
    {
     "q": "Mrs Brown has got three ___.",
     "opts": [
      {
       "t": "children",
       "ok": true,
       "why": "child → *children*."
      },
      {
       "t": "childs",
       "why": "У child нет -s во множественном числе: *children*."
      },
      {
       "t": "childrens",
       "why": "*children* — уже «много», -s не добавляем."
      }
     ],
     "retry": {
      "q": "Our teacher has got two ___.",
      "opts": [
       {
        "t": "children",
        "ok": true,
        "why": "child → *children*."
       },
       {
        "t": "childs",
        "why": "У child нет -s во множественном числе: *children*."
       },
       {
        "t": "childrens",
        "why": "*children* — уже «много», -s не добавляем."
       }
      ]
     }
    },
    {
     "q": "My little sister has got six ___.",
     "opts": [
      {
       "t": "teeth",
       "ok": true,
       "why": "tooth → *teeth*."
      },
      {
       "t": "tooths",
       "why": "У tooth нет -s во множественном числе: *teeth*."
      },
      {
       "t": "teeths",
       "why": "*teeth* — уже «много», -s не добавляем."
      }
     ],
     "retry": {
      "q": "My ___ are cold.",
      "opts": [
       {
        "t": "feet",
        "ok": true,
        "why": "foot → *feet*."
       },
       {
        "t": "foots",
        "why": "У foot нет -s во множественном числе: *feet*."
       },
       {
        "t": "feets",
        "why": "*feet* — уже «много», -s не добавляем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обычное слово или исключение?",
   "say": "Как у этих слов образуется множественное число?",
   "hint": "Исключений всего шесть: man, woman, child, foot, tooth, mouse.",
   "items": [
    {
     "cols": [
      "+ *s / es*",
      "*меняется целиком*"
     ],
     "why": "Большинство слов + s / es. man, woman, child, foot, tooth, mouse меняются целиком.",
     "cards": [
      {
       "t": "cat",
       "c": 0,
       "why": "cat → cat*s*."
      },
      {
       "t": "box",
       "c": 0,
       "why": "box → box*es*."
      },
      {
       "t": "toy",
       "c": 0,
       "why": "toy → toy*s*."
      },
      {
       "t": "child",
       "c": 1,
       "why": "child → *children*."
      },
      {
       "t": "foot",
       "c": 1,
       "why": "foot → *feet*."
      },
      {
       "t": "woman",
       "c": 1,
       "why": "woman → *women*."
      },
      {
       "t": "mouse",
       "c": 1,
       "why": "mouse → *mice*."
      }
     ],
     "retry": {
      "cols": [
       "+ *s / es*",
       "*меняется целиком*"
      ],
      "why": "Большинство слов + s / es. man, woman, child, foot, tooth, mouse меняются целиком.",
      "cards": [
       {
        "t": "dog",
        "c": 0,
        "why": "dog → dog*s*."
       },
       {
        "t": "bus",
        "c": 0,
        "why": "bus → bus*es*."
       },
       {
        "t": "toothbrush",
        "c": 0,
        "why": "toothbrush → toothbrush*es* — по правилу, не исключение."
       },
       {
        "t": "man",
        "c": 1,
        "why": "man → *men*."
       },
       {
        "t": "tooth",
        "c": 1,
        "why": "tooth → *teeth*."
       },
       {
        "t": "child",
        "c": 1,
        "why": "child → *children*."
       },
       {
        "t": "mouse",
        "c": 1,
        "why": "mouse → *mice*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейная фотография",
   "say": "Выбери правильное слово.",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "names": [
      "Kate",
      "Ann"
     ],
     "scene": "Энн показывает Кейт фотографию своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Who are those ___ in the photo?",
       "opts": [
        {
         "t": "men",
         "ok": true,
         "why": "man → *men*."
        },
        {
         "t": "mans",
         "why": "У man нет -s: *men*."
        },
        {
         "t": "mens",
         "why": "*men* — уже «много», -s не нужно."
        }
       ]
      },
      {
       "who": 1,
       "t": "They're my uncles. And the ___ next to them are my aunts.",
       "opts": [
        {
         "t": "women",
         "ok": true,
         "why": "woman → *women*."
        },
        {
         "t": "womans",
         "why": "У woman нет -s: *women*."
        },
        {
         "t": "woman",
         "why": "Тёть несколько (are, aunts) — нужно *women*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Have they got ___?",
       "opts": [
        {
         "t": "children",
         "ok": true,
         "why": "child → *children*."
        },
        {
         "t": "childs",
         "why": "У child нет -s: *children*."
        },
        {
         "t": "childrens",
         "why": "*children* — уже «много», -s не нужно."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, they have. My cousins are the three small ___ at the front.",
       "opts": [
        {
         "t": "children",
         "ok": true,
         "why": "child → *children*."
        },
        {
         "t": "childs",
         "why": "У child нет -s: *children*."
        },
        {
         "t": "child",
         "why": "Двоюродных трое (three) — нужно *children*."
        }
       ]
      }
     ],
     "why": "men, women, children — без -s.",
     "retry": {
      "names": [
       "Tom",
       "Sam"
      ],
      "scene": "Сэм показывает Тому фотографию с семейного праздника.",
      "lines": [
       {
        "who": 0,
        "t": "Who are those ___ in the photo?",
        "opts": [
         {
          "t": "women",
          "ok": true,
          "why": "woman → *women*."
         },
         {
          "t": "womans",
          "why": "У woman нет -s: *women*."
         },
         {
          "t": "womens",
          "why": "*women* — уже «много», -s не нужно."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're my aunts. And the ___ next to them are my uncles.",
        "opts": [
         {
          "t": "men",
          "ok": true,
          "why": "man → *men*."
         },
         {
          "t": "mans",
          "why": "У man нет -s: *men*."
         },
         {
          "t": "man",
          "why": "Дядей несколько (are, uncles) — нужно *men*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have they got ___?",
        "opts": [
         {
          "t": "children",
          "ok": true,
          "why": "child → *children*."
         },
         {
          "t": "childs",
          "why": "У child нет -s: *children*."
         },
         {
          "t": "childrens",
          "why": "*children* — уже «много», -s не нужно."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they have. My cousins are the four small ___ at the front.",
        "opts": [
         {
          "t": "children",
          "ok": true,
          "why": "child → *children*."
         },
         {
          "t": "childs",
          "why": "У child нет -s: *children*."
         },
         {
          "t": "child",
          "why": "Двоюродных четверо (four) — нужно *children*."
         }
        ]
       }
      ],
      "why": "men, women, children — без -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши множественное число",
   "say": "Слово в скобках поставь во множественное число.",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "q": "My little brother has got four ___. (tooth)",
     "answers": [
      "teeth"
     ],
     "why": "tooth → *teeth*.",
     "wrong": [
      {
       "a": [
        "tooths"
       ],
       "why": "У tooth нет -s: *teeth*."
      },
      {
       "a": [
        "teeths"
       ],
       "why": "*teeth* — уже «много», -s не нужно."
      }
     ],
     "other": "tooth меняется целиком: oo → ee.",
     "retry": {
      "q": "Our cat has got white ___. (foot)",
      "answers": [
       "feet"
      ],
      "why": "foot → *feet*.",
      "wrong": [
       {
        "a": [
         "foots"
        ],
        "why": "У foot нет -s: *feet*."
       },
       {
        "a": [
         "feets"
        ],
        "why": "*feet* — уже «много», -s не нужно."
       }
      ],
      "other": "foot меняется целиком: oo → ee."
     }
    },
    {
     "q": "Two ___ are in the box! (mouse)",
     "answers": [
      "mice"
     ],
     "why": "mouse → *mice*.",
     "wrong": [
      {
       "a": [
        "mouses"
       ],
       "why": "У mouse нет -s: *mice*."
      },
      {
       "a": [
        "mices"
       ],
       "why": "*mice* — уже «много», -s не нужно."
      }
     ],
     "other": "mouse меняется целиком: *mice*.",
     "retry": {
      "q": "Three ___ are under the bed! (mouse)",
      "answers": [
       "mice"
      ],
      "why": "mouse → *mice*.",
      "wrong": [
       {
        "a": [
         "mouses"
        ],
        "why": "У mouse нет -s: *mice*."
       },
       {
        "a": [
         "mices"
        ],
        "why": "*mice* — уже «много», -s не нужно."
       }
      ],
      "other": "mouse меняется целиком: *mice*."
     }
    },
    {
     "q": "Those ___ are teachers at my school. (woman)",
     "answers": [
      "women"
     ],
     "why": "woman → *women*.",
     "wrong": [
      {
       "a": [
        "womans"
       ],
       "why": "У woman нет -s: *women*."
      },
      {
       "a": [
        "womens"
       ],
       "why": "*women* — уже «много», -s не нужно."
      }
     ],
     "other": "woman меняется: a → e, *women*.",
     "retry": {
      "q": "Those ___ are doctors. (man)",
      "answers": [
       "men"
      ],
      "why": "man → *men*.",
      "wrong": [
       {
        "a": [
         "mans"
        ],
        "why": "У man нет -s: *men*."
       },
       {
        "a": [
         "mens"
        ],
        "why": "*men* — уже «много», -s не нужно."
       }
      ],
      "other": "man меняется: a → e, *men*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "q": "Правильно ли образовано множественное число?",
     "rows": [
      {
       "s": "one child — two children",
       "ok": true,
       "why": "Здесь всё верно: child → children.",
       "brief": "child → children."
      },
      {
       "s": "one foot — two foots",
       "ok": false,
       "why": "foot меняется целиком: *two feet*.",
       "brief": "foot → feet."
      },
      {
       "s": "one man — two mans",
       "ok": false,
       "why": "man меняется целиком: *two men*.",
       "brief": "man → men."
      },
      {
       "s": "one mouse — two mice",
       "ok": true,
       "why": "Здесь всё верно: mouse → mice.",
       "brief": "mouse → mice."
      },
      {
       "s": "one tooth — two teeths",
       "ok": false,
       "why": "teeth — уже «много», -s не нужно: *two teeth*.",
       "brief": "tooth → teeth."
      }
     ],
     "why": "man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice.",
     "retry": {
      "q": "Правильно ли образовано множественное число?",
      "rows": [
       {
        "s": "one woman — two women",
        "ok": true,
        "why": "Здесь всё верно: woman → women.",
        "brief": "woman → women."
       },
       {
        "s": "one mouse — two mices",
        "ok": false,
        "why": "mice — уже «много», -s не нужно: *two mice*.",
        "brief": "mouse → mice."
       },
       {
        "s": "one tooth — two teeth",
        "ok": true,
        "why": "Здесь всё верно: tooth → teeth.",
        "brief": "tooth → teeth."
       },
       {
        "s": "one child — two childrens",
        "ok": false,
        "why": "children — уже «много», -s не нужно: *two children*.",
        "brief": "child → children."
       },
       {
        "s": "one foot — two feet",
        "ok": true,
        "why": "Здесь всё верно: foot → feet.",
        "brief": "foot → feet."
       }
      ],
      "why": "man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + has got / have got + что. Лишнее слово не бери.",
   "items": [
    {
     "ru": "У мыши четыре лапки.",
     "words": [
      "a",
      "mouse",
      "has",
      "got",
      "four",
      "feet"
     ],
     "extra": [
      "foots"
     ],
     "answer": "A mouse has got four feet.",
     "why": "foot → *feet*: A mouse has got four feet.",
     "wrong": [
      {
       "a": "a mouse has got feet four",
       "why": "Число стоит перед словом: *four feet*."
      },
      {
       "a": "has a mouse got four feet",
       "why": "Это вопрос. А нужно утверждение: *A mouse has got four feet.*"
      }
     ],
     "extraWhy": {
      "foots": "foot → *feet*, без -s."
     },
     "retry": {
      "ru": "У нашего учителя трое детей.",
      "words": [
       "our",
       "teacher",
       "has",
       "got",
       "three",
       "children"
      ],
      "extra": [
       "childs"
      ],
      "answer": "Our teacher has got three children.",
      "why": "child → *children*: Our teacher has got three children.",
      "wrong": [
       {
        "a": "our teacher has got children three",
        "why": "Число стоит перед словом: *three children*."
       },
       {
        "a": "has our teacher got three children",
        "why": "Это вопрос. А нужно утверждение: *Our teacher has got three children.*"
       }
      ],
      "extraWhy": {
       "childs": "child → *children*, без -s."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди исключения",
   "hint": "Ищи слова во множественном числе *без -s* на конце.",
   "items": [
    {
     "task": "Нажми на все слова-исключения во множественном числе (те, что без -s).",
     "text": "Look at this photo. The men are my uncles and the women are my aunts. The children are my cousins. Their dog has got four big feet.",
     "ok": [
      5,
      11,
      16,
      26
     ],
     "notes": {
      "8": "*uncles* — тоже много, но по обычному правилу: uncle + s.",
      "14": "*aunts* — тоже много, но по обычному правилу: aunt + s.",
      "19": "*cousins* — тоже много, но по обычному правилу: cousin + s.",
      "21": "*dog* — одна собака.",
      "3": "*photo* — одна фотография.",
      "5": "*men* — много от man, без -s.",
      "11": "*women* — много от woman.",
      "16": "*children* — много от child.",
      "26": "*feet* — много от foot."
     },
     "why": "Исключения: men, women, children, feet.",
     "retry": {
      "task": "Нажми на все слова-исключения во множественном числе (те, что без -s).",
      "text": "Two men and three women are in the shop. They have got five children. The children have got new shoes. Their grandma has got only six teeth.",
      "ok": [
       1,
       4,
       13,
       15,
       26
      ],
      "notes": {
       "19": "*shoes* — тоже много, но по обычному правилу: shoe + s.",
       "8": "*shop* — один магазин.",
       "21": "*grandma* — одна бабушка.",
       "1": "*men* — много от man, без -s.",
       "4": "*women* — много от woman.",
       "13": "*children* — много от child.",
       "15": "*children* — много от child.",
       "26": "*teeth* — много от tooth."
      },
      "why": "Исключения: men, women, children, teeth."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Запомни шесть пар: man → *men*, woman → *women*, child → *children*, foot → *feet*, tooth → *teeth*, mouse → *mice*. -s к ним не добавляем.",
   "items": [
    {
     "s": "My foots are cold.",
     "bad": 1,
     "fix": [
      "feet"
     ],
     "why": "foot → *feet*.",
     "wrong": [
      {
       "a": [
        "feets"
       ],
       "why": "*feet* — уже «много», -s не нужно."
      },
      {
       "a": [
        "foot"
       ],
       "why": "are — значит много: *feet*."
      }
     ],
     "pick": {
      "2": "*are* — верно: ног две.",
      "3": "*cold* — верно. Ищи ошибку в слове во множественном числе."
     },
     "retry": {
      "s": "My tooths are white.",
      "bad": 1,
      "fix": [
       "teeth"
      ],
      "why": "tooth → *teeth*.",
      "wrong": [
       {
        "a": [
         "teeths"
        ],
        "why": "*teeth* — уже «много», -s не нужно."
       },
       {
        "a": [
         "tooth"
        ],
        "why": "are — значит много: *teeth*."
       }
      ],
      "pick": {
       "2": "*are* — верно: зубов много.",
       "3": "*white* — верно. Ищи ошибку в слове во множественном числе."
      }
     }
    },
    {
     "s": "The childrens are in the garden.",
     "bad": 1,
     "fix": [
      "children"
     ],
     "why": "*children* — уже «много», -s не нужно.",
     "wrong": [
      {
       "a": [
        "childs"
       ],
       "why": "child → *children*, не childs."
      },
      {
       "a": [
        "child"
       ],
       "why": "are — значит много: *children*."
      }
     ],
     "pick": {
      "2": "*are* — верно: детей много.",
      "5": "*garden* — верно. Ищи ошибку в слове во множественном числе."
     },
     "retry": {
      "s": "The mices are in the kitchen.",
      "bad": 1,
      "fix": [
       "mice"
      ],
      "why": "*mice* — уже «много», -s не нужно.",
      "wrong": [
       {
        "a": [
         "mouses"
        ],
        "why": "mouse → *mice*, не mouses."
       },
       {
        "a": [
         "mouse"
        ],
        "why": "are — значит много: *mice*."
       }
      ],
      "pick": {
       "2": "*are* — верно: мышей много.",
       "5": "*kitchen* — верно. Ищи ошибку в слове во множественном числе."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Один → много",
   "say": "Перепиши предложение целиком.",
   "hint": "this → these, that → those, is → are; слово-исключение меняем целиком, без -s.",
   "items": [
    {
     "src": "This child is happy.",
     "task": "Сделай множественное число",
     "answers": [
      "These children are happy."
     ],
     "why": "this → these, child → *children*, is → are.",
     "wrong": [
      {
       "a": [
        "These childs are happy.",
        "These childrens are happy."
       ],
       "why": "child → *children*, без -s."
      },
      {
       "a": [
        "These children is happy."
       ],
       "why": "Детей много — *are*."
      },
      {
       "a": [
        "This children are happy."
       ],
       "why": "Много — *these*: These children are happy."
      }
     ],
     "other": "Нужно: These children are happy.",
     "retry": {
      "src": "This man is my uncle.",
      "task": "Сделай множественное число",
      "answers": [
       "These men are my uncles."
      ],
      "why": "this → these, man → *men*, is → are, uncle → uncles.",
      "wrong": [
       {
        "a": [
         "These mans are my uncles.",
         "These mens are my uncles."
        ],
        "why": "man → *men*, без -s."
       },
       {
        "a": [
         "These men are my uncle."
        ],
        "why": "Мужчин много — значит и дядей много: *my uncles*."
       },
       {
        "a": [
         "These men is my uncles."
        ],
        "why": "Мужчин много — *are*."
       },
       {
        "a": [
         "This men are my uncles."
        ],
        "why": "Много — *these*: These men are my uncles."
       }
      ],
      "other": "Нужно: These men are my uncles."
     }
    },
    {
     "src": "That woman is a teacher.",
     "task": "Сделай множественное число",
     "answers": [
      "Those women are teachers."
     ],
     "why": "that → those, woman → *women*, is → are, a teacher → teachers.",
     "wrong": [
      {
       "a": [
        "Those womans are teachers.",
        "Those womens are teachers."
       ],
       "why": "woman → *women*, без -s."
      },
      {
       "a": [
        "Those women are teacher.",
        "Those women are a teachers.",
        "Those women are a teacher."
       ],
       "why": "Женщин много — значит и учителей много, без a: *teachers*."
      },
      {
       "a": [
        "Those women is teachers."
       ],
       "why": "Женщин много — *are*."
      },
      {
       "a": [
        "That women are teachers."
       ],
       "why": "Много — *those*: Those women are teachers."
      }
     ],
     "other": "Нужно: Those women are teachers.",
     "retry": {
      "src": "That mouse is grey.",
      "task": "Сделай множественное число",
      "answers": [
       "Those mice are grey."
      ],
      "why": "that → those, mouse → *mice*, is → are.",
      "wrong": [
       {
        "a": [
         "Those mouses are grey.",
         "Those mices are grey."
        ],
        "why": "mouse → *mice*, без -s."
       },
       {
        "a": [
         "Those mice is grey."
        ],
        "why": "Мышей много — *are*."
       },
       {
        "a": [
         "That mice are grey."
        ],
        "why": "Много — *those*: Those mice are grey."
       }
      ],
      "other": "Нужно: Those mice are grey."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни пары: man — men, woman — women, child — children, foot — feet, tooth — teeth, mouse — mice.",
   "items": [
    {
     "q": "Три слова — «много», одно — «один». Найди его.",
     "cards": [
      {
       "t": "men",
       "why": "*men* — много (от man)."
      },
      {
       "t": "feet",
       "why": "*feet* — много (от foot)."
      },
      {
       "t": "mice",
       "why": "*mice* — много (от mouse)."
      },
      {
       "t": "child",
       "why": "*child* — один ребёнок. Много — children.",
       "ok": true
      }
     ],
     "why": "men, feet, mice — много; child — один.",
     "retry": {
      "q": "Три слова — «много», одно — «один». Найди его.",
      "cards": [
       {
        "t": "women",
        "why": "*women* — много (от woman)."
       },
       {
        "t": "teeth",
        "why": "*teeth* — много (от tooth)."
       },
       {
        "t": "children",
        "why": "*children* — много (от child)."
       },
       {
        "t": "foot",
        "why": "*foot* — одна ступня. Много — feet.",
        "ok": true
       }
      ],
      "why": "women, teeth, children — много; foot — один."
     }
    }
   ]
  }
 ]
};
