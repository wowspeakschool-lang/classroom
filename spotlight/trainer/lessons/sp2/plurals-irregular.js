/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-plurals-irregular",
 "grade": 2,
 "group": "7-9",
 "module": "Module 4 · My Toys!",
 "topic": "Plurals (irregular)",
 "title": "men, children, feet, mice",
 "video": "7+/Irregular plurals.mp4",
 "memo": {
  "rule": "Обычно «много» — это {o:-s}: cat → cat{o:s}. Но четыре *слова-хитреца* меняются целиком.",
  "table": {
   "head": [
    "Один",
    "Много"
   ],
   "rows": [
    [
     "a m{p:a}n\nмужчина",
     "two m{p:e}n\nдвое мужчин"
    ],
    [
     "a child\nребёнок",
     "three child{p:ren}\nтрое детей"
    ],
    [
     "a f{p:oo}t\nступня",
     "two f{p:ee}t\nдве ступни"
    ],
    [
     "a {p:mouse}\nмышка",
     "four {p:mice}\nчетыре мышки"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "two mans",
    "good": "two men",
    "why": "*man* — хитрец, -s не нужно."
   },
   {
    "bad": "I've got two foots.",
    "good": "I've got two feet.",
    "why": "*foot* — хитрец: много — *feet*."
   },
   {
    "bad": "four mouses",
    "good": "four mice",
    "why": "*mouse* — хитрец: много — *mice*."
   }
  ],
  "remember": "К хитрецам {r:-s} не добавляем! Их всего четыре: {p:men}, {p:children}, {p:feet}, {p:mice}.",
  "note": "*feet* — это и ступни, и лапки: The mouse has got four feet. — У мышки четыре лапки.",
  "examples": [
   {
    "en": "I've got two feet.",
    "ru": "У меня две ступни."
   },
   {
    "en": "There are two mice under the bed.",
    "ru": "Под кроватью две мышки."
   },
   {
    "en": "The children are in the garden.",
    "ru": "Дети в саду."
   },
   {
    "en": "Look! Three men!",
    "ru": "Смотри! Трое мужчин!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Один и много",
   "say": "Соедини слово с его «много».",
   "hint": "Обычным словам добавляем *-s*. А слова-хитрецы (у нас их четыре) не берут -s, а *меняются целиком* — вспомни табличку из памятки.",
   "items": [
    {
     "pairs": [
      {
       "l": "a man",
       "r": "men",
       "why": "Один мужчина — *a man*, много — *men*."
      },
      {
       "l": "a child",
       "r": "children",
       "why": "Один ребёнок — *a child*, много — *children*."
      },
      {
       "l": "a foot",
       "r": "feet",
       "why": "Одна ступня — *a foot*, много — *feet*."
      },
      {
       "l": "a mouse",
       "r": "mice",
       "why": "Одна мышка — *a mouse*, много — *mice*."
      },
      {
       "l": "a cat",
       "r": "cats",
       "why": "*cat* — обычное слово: просто -s, *cats*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "one mouse",
        "r": "four mice",
        "why": "Одна мышка — *mouse*, четыре — *mice*."
       },
       {
        "l": "one foot",
        "r": "two feet",
        "why": "Одна ступня — *foot*, две — *feet*."
       },
       {
        "l": "one man",
        "r": "three men",
        "why": "Один мужчина — *man*, три — *men*."
       },
       {
        "l": "one child",
        "r": "five children",
        "why": "Один ребёнок — *child*, пять — *children*."
       },
       {
        "l": "one doll",
        "r": "six dolls",
        "why": "*doll* — обычное слово: просто -s, *dolls*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обычное слово или хитрец?",
   "say": "Подумай, как будет «много», и разложи слова.",
   "hint": "Подумай: можно ли просто добавить *-s*? У нас четыре слова-хитреца, они меняются целиком — вспомни памятку.",
   "items": [
    {
     "cols": [
      "Просто + *-s*",
      "Слово-хитрец"
     ],
     "why": "Обычные слова получают *-s*. Хитрецы меняются целиком: men, children, feet, mice.",
     "cards": [
      {
       "t": "cat",
       "c": 0,
       "why": "cat → *cats*: обычное слово, просто -s."
      },
      {
       "t": "man",
       "c": 1,
       "why": "man → *men*: слово-хитрец."
      },
      {
       "t": "doll",
       "c": 0,
       "why": "doll → *dolls*: обычное слово, просто -s."
      },
      {
       "t": "mouse",
       "c": 1,
       "why": "mouse → *mice*: слово-хитрец."
      },
      {
       "t": "ball",
       "c": 0,
       "why": "ball → *balls*: обычное слово, просто -s."
      },
      {
       "t": "child",
       "c": 1,
       "why": "child → *children*: слово-хитрец."
      },
      {
       "t": "car",
       "c": 0,
       "why": "car → *cars*: обычное слово, просто -s."
      },
      {
       "t": "foot",
       "c": 1,
       "why": "foot → *feet*: слово-хитрец."
      }
     ],
     "retry": {
      "cols": [
       "Просто + *-s*",
       "Слово-хитрец"
      ],
      "why": "Обычные слова получают *-s*. Хитрецы меняются целиком: men, children, feet, mice.",
      "cards": [
       {
        "t": "dog",
        "c": 0,
        "why": "dog → *dogs*: обычное слово, просто -s."
       },
       {
        "t": "foot",
        "c": 1,
        "why": "foot → *feet*: слово-хитрец."
       },
       {
        "t": "teddy bear",
        "c": 0,
        "why": "teddy bear → *teddy bears*: обычное слово, просто -s."
       },
       {
        "t": "child",
        "c": 1,
        "why": "child → *children*: слово-хитрец."
       },
       {
        "t": "toy soldier",
        "c": 0,
        "why": "toy soldier → *toy soldiers*: обычное слово, просто -s."
       },
       {
        "t": "man",
        "c": 1,
        "why": "man → *men*: слово-хитрец."
       },
       {
        "t": "puppet",
        "c": 0,
        "why": "puppet → *puppets*: обычное слово, просто -s."
       },
       {
        "t": "mouse",
        "c": 1,
        "why": "mouse → *mice*: слово-хитрец."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где много?",
   "hint": "«Много» бывает и без -s: вспомни слова-хитрецы. Числа нажимать не нужно.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат *много* (людей, животных или предметов).",
     "text": "Look at the garden! There are three children and two men. There's a dog and there are four mice!",
     "ok": [
      7,
      10,
      18
     ],
     "notes": {
      "7": "*children* — много детей (один — child).",
      "10": "*men* — много мужчин (один — man).",
      "18": "*mice* — много мышек (одна — mouse).",
      "13": "*a* dog — собака одна.",
      "3": "the garden — сад один.",
      "6": "three — это число. Нажимать нужно на само слово: children.",
      "9": "two — это число. Нажимать нужно на само слово: men.",
      "17": "four — это число. Нажимать нужно на само слово: mice."
     },
     "why": "У хитрецов -s нет, но они тоже значат «много»: children, men, mice.",
     "retry": {
      "task": "Нажми на все слова, которые значат *много* (людей, животных или предметов).",
      "text": "Grandma has got two cats. The Town Mouse has got four feet. Look! Five children and a man!",
      "ok": [
       4,
       11,
       14
      ],
      "notes": {
       "4": "*cats* — много кошек: обычное слово с -s.",
       "11": "*feet* — лапки, их много (одна — foot).",
       "14": "*children* — много детей (один — child).",
       "7": "the Town Mouse — Городская Мышь одна. Много — mice.",
       "17": "*a* man — мужчина один. Много — men.",
       "3": "two — это число. Нажимать нужно на само слово: cats.",
       "10": "four — это число. Нажимать нужно на само слово: feet.",
       "13": "five — это число. Нажимать нужно на само слово: children."
      },
      "why": "«Много» бывает с -s (cats) и у хитрецов без -s: feet, children."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычным словам добавляем *-s*. А слова-хитрецы (у нас их четыре) не берут -s, а *меняются целиком* — вспомни табличку из памятки.",
   "items": [
    {
     "q": "Три слова значат *много*, а одно — *один*. Найди лишнее.",
     "cards": [
      {
       "t": "men",
       "why": "*men* — много мужчин."
      },
      {
       "t": "children",
       "why": "*children* — много детей."
      },
      {
       "t": "mouse",
       "ok": true,
       "why": "*mouse* — одна мышка. Много — *mice*. Остальные слова значат «много»."
      },
      {
       "t": "feet",
       "why": "*feet* — много ступней."
      }
     ],
     "why": "Хитрецы: man — men, child — children, foot — feet, mouse — mice.",
     "retry": {
      "q": "Три слова значат *много*, а одно — *один*. Найди лишнее.",
      "cards": [
       {
        "t": "feet",
        "why": "*feet* — много ступней."
       },
       {
        "t": "mice",
        "why": "*mice* — много мышек."
       },
       {
        "t": "man",
        "ok": true,
        "why": "*man* — один мужчина. Много — *men*. Остальные слова значат «много»."
       },
       {
        "t": "children",
        "why": "*children* — много детей."
       }
      ],
      "why": "Хитрецы: man — men, child — children, foot — feet, mouse — mice."
     }
    },
    {
     "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "children",
       "why": "child — *children*. Верно."
      },
      {
       "t": "mice",
       "why": "mouse — *mice*. Верно."
      },
      {
       "t": "foots",
       "ok": true,
       "why": "foot — слово-хитрец, -s к нему не добавляем. Правильно — *feet*."
      },
      {
       "t": "cats",
       "why": "cat — обычное слово, ему как раз нужно -s: *cats*. Верно."
      }
     ],
     "why": "К хитрецам -s не добавляем: feet, а не foots. А обычным словам -s нужно: cats.",
     "retry": {
      "q": "Три слова написаны правильно, а одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "men",
        "why": "man — *men*. Верно."
       },
       {
        "t": "feet",
        "why": "foot — *feet*. Верно."
       },
       {
        "t": "mouses",
        "ok": true,
        "why": "mouse — слово-хитрец, -s к нему не добавляем. Правильно — *mice*."
       },
       {
        "t": "dolls",
        "why": "doll — обычное слово, ему как раз нужно -s: *dolls*. Верно."
       }
      ],
      "why": "К хитрецам -s не добавляем: mice, а не mouses. А обычным словам -s нужно: dolls."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто там в саду?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Обычным словам добавляем *-s*. А слова-хитрецы (у нас их четыре) не берут -s, а *меняются целиком* — вспомни табличку из памятки.",
   "items": [
    {
     "names": [
      "Grandpa",
      "Larry"
     ],
     "scene": "Ларри смотрит в окно и рассказывает дедушке, что видит в саду.",
     "lines": [
      {
       "who": 0,
       "t": "What can you see, Larry?"
      },
      {
       "who": 1,
       "t": "I can see two ___ in the garden.",
       "opts": [
        {
         "t": "men",
         "ok": true,
         "why": "Мужчин двое — нужно *men*."
        },
        {
         "t": "mans",
         "why": "man — слово-хитрец, -s к нему не добавляем. Много — *men*."
        },
        {
         "t": "man",
         "why": "two — это много, а *man* — один мужчина. Много — *men*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh yes! What else?"
      },
      {
       "who": 1,
       "t": "I can see three ___ with a ball.",
       "opts": [
        {
         "t": "children",
         "ok": true,
         "why": "Детей трое — нужно *children*."
        },
        {
         "t": "childs",
         "why": "child — слово-хитрец, -s к нему не добавляем. Много — *children*."
        },
        {
         "t": "child",
         "why": "three — это много, а *child* — один ребёнок. Много — *children*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can you see a cat?"
      },
      {
       "who": 1,
       "t": "No, but I can see two ___ under the tree!",
       "opts": [
        {
         "t": "mice",
         "ok": true,
         "why": "Мышек две — нужно *mice*."
        },
        {
         "t": "mouses",
         "why": "mouse — слово-хитрец, -s к нему не добавляем. Много — *mice*."
        },
        {
         "t": "mouse",
         "why": "two — это много, а *mouse* — одна мышка. Много — *mice*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mice? Oh, I like mice!"
      },
      {
       "who": 1,
       "t": "They're very small, Grandpa. And they've got pink ___.",
       "opts": [
        {
         "t": "feet",
         "ok": true,
         "why": "Лапок у мышек много — нужно *feet*."
        },
        {
         "t": "foots",
         "why": "foot — слово-хитрец, -s к нему не добавляем. Много — *feet*."
        }
       ]
      }
     ],
     "why": "Хитрецы меняются целиком: men, children, mice, feet. -s к ним не добавляем.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Лулу нарисовала картинку и рассказывает маме, кто на ней.",
      "lines": [
       {
        "who": 0,
        "t": "What a nice picture, Lulu!"
       },
       {
        "who": 1,
        "t": "Thank you, Mum! Look, these are five ___.",
        "opts": [
         {
          "t": "children",
          "ok": true,
          "why": "Детей пятеро — нужно *children*."
         },
         {
          "t": "childs",
          "why": "child — слово-хитрец, -s к нему не добавляем. Много — *children*."
         },
         {
          "t": "child",
          "why": "five — это много, а *child* — один ребёнок. Много — *children*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who else?"
       },
       {
        "who": 1,
        "t": "These are two ___ with big hats.",
        "opts": [
         {
          "t": "men",
          "ok": true,
          "why": "Мужчин двое — нужно *men*."
         },
         {
          "t": "mans",
          "why": "man — слово-хитрец, -s к нему не добавляем. Много — *men*."
         },
         {
          "t": "man",
          "why": "two — это много, а *man* — один мужчина. Много — *men*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Very nice! And what are they?"
       },
       {
        "who": 1,
        "t": "They're ___! They're small and grey.",
        "opts": [
         {
          "t": "mice",
          "ok": true,
          "why": "Мышек много — нужно *mice*."
         },
         {
          "t": "mouses",
          "why": "mouse — слово-хитрец, -s к нему не добавляем. Много — *mice*."
         },
         {
          "t": "mouse",
          "why": "*They're* — их много, а *mouse* — одна мышка. Много — *mice*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the children have got big ___!",
        "opts": [
         {
          "t": "feet",
          "ok": true,
          "why": "Ступней у детей много — нужно *feet*."
         },
         {
          "t": "foots",
          "why": "foot — слово-хитрец, -s к нему не добавляем. Много — *feet*."
         }
        ]
       }
      ],
      "why": "Хитрецы меняются целиком: children, men, mice, feet. -s к ним не добавляем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Обычным словам добавляем *-s*. А слова-хитрецы (у нас их четыре) не берут -s, а *меняются целиком* — вспомни табличку из памятки.",
   "items": [
    {
     "ru": "У меня две ступни.",
     "words": [
      "I've",
      "got",
      "two",
      "feet"
     ],
     "extra": [
      "foots"
     ],
     "answer": "I've got two feet.",
     "why": "foot — хитрец: много — *feet*.",
     "extraWhy": {
      "foots": "К foot -s не добавляем. Много — *feet*."
     },
     "retry": {
      "ru": "У мишки большие ступни.",
      "words": [
       "Teddy",
       "has",
       "got",
       "big",
       "feet"
      ],
      "extra": [
       "foots"
      ],
      "answer": "Teddy has got big feet.",
      "why": "foot — хитрец: много — *feet*.",
      "wrong": [
       {
        "a": "has Teddy got big feet",
        "why": "Так получился вопрос. А нужно просто сказать: Teddy has got big feet."
       }
      ],
      "extraWhy": {
       "foots": "К foot -s не добавляем. Много — *feet*."
      }
     }
    },
    {
     "ru": "Под кроватью две мышки.",
     "words": [
      "there",
      "are",
      "two",
      "mice",
      "under",
      "the",
      "bed"
     ],
     "extra": [
      "mouses"
     ],
     "answer": "There are two mice under the bed.",
     "why": "mouse — хитрец: много — *mice*.",
     "wrong": [
      {
       "a": "are there two mice under the bed",
       "why": "Так получился вопрос. А нужно просто сказать: There are two mice under the bed."
      }
     ],
     "extraWhy": {
      "mouses": "К mouse -s не добавляем. Много — *mice*."
     },
     "alt": [
      "Under the bed there are two mice."
     ],
     "retry": {
      "ru": "В коробке три мышки.",
      "words": [
       "there",
       "are",
       "three",
       "mice",
       "in",
       "the",
       "box"
      ],
      "extra": [
       "mouses"
      ],
      "answer": "There are three mice in the box.",
      "why": "mouse — хитрец: много — *mice*.",
      "wrong": [
       {
        "a": "are there three mice in the box",
        "why": "Так получился вопрос. А нужно просто сказать: There are three mice in the box."
       }
      ],
      "extraWhy": {
       "mouses": "К mouse -s не добавляем. Много — *mice*."
      },
      "alt": [
       "In the box there are three mice."
      ]
     }
    },
    {
     "ru": "Дети в саду.",
     "words": [
      "the",
      "children",
      "are",
      "in",
      "the",
      "garden"
     ],
     "extra": [
      "childs"
     ],
     "answer": "The children are in the garden.",
     "why": "child — хитрец: много — *children*.",
     "wrong": [
      {
       "a": "are the children in the garden",
       "why": "Так получился вопрос. А нужно просто сказать: The children are in the garden."
      }
     ],
     "extraWhy": {
      "childs": "К child -s не добавляем. Много — *children*."
     },
     "retry": {
      "ru": "Мужчины в машине.",
      "words": [
       "the",
       "men",
       "are",
       "in",
       "the",
       "car"
      ],
      "extra": [
       "mans"
      ],
      "answer": "The men are in the car.",
      "why": "man — хитрец: много — *men*.",
      "wrong": [
       {
        "a": "are the men in the car",
        "why": "Так получился вопрос. А нужно просто сказать: The men are in the car."
       }
      ],
      "extraWhy": {
       "mans": "К man -s не добавляем. Много — *men*."
      }
     }
    }
   ]
  }
 ]
};
