/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-plurals-irregular",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "Plurals (irregular)",
 "title": "men, children, teeth, mice, sheep",
 "memo": {
  "rule": "Обычно «много» — это {o:-s}: frog → frog{o:s}. Но у некоторых слов «много» — {p:особое слово}, а *fish* и *sheep* вообще {p:не меняются}.",
  "table": {
   "title": "Особое слово",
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
     "a wom{p:a}n\nженщина",
     "two wom{p:e}n\nдве женщины"
    ],
    [
     "a child\nребёнок",
     "three child{p:ren}\nтрое детей"
    ],
    [
     "a t{p:oo}th\nзуб",
     "big t{p:ee}th\nбольшие зубы"
    ],
    [
     "a f{p:oo}t\nступня, лапа",
     "four f{p:ee}t\nчетыре лапы"
    ],
    [
     "a {p:mouse}\nмышка",
     "five {p:mice}\nпять мышек"
    ]
   ]
  },
  "tables": [
   {
    "title": "Не меняется",
    "head": [
     "Один",
     "Много"
    ],
    "rows": [
     [
      "a {p:fish}\nрыбка",
      "three {p:fish}\nтри рыбки"
     ],
     [
      "a {p:sheep}\nовца",
      "five {p:sheep}\nпять овец"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two mans",
    "good": "two men",
    "why": "*man* — особое слово: много — *men*."
   },
   {
    "bad": "four mouses",
    "good": "four mice",
    "why": "*mouse* — особое слово: много — *mice*."
   },
   {
    "bad": "three sheeps",
    "good": "three sheep",
    "why": "*sheep* не меняется."
   }
  ],
  "remember": "К этим словам {r:-s} не добавляем! Много — {p:men, women, children, teeth, feet, mice, fish, sheep}.",
  "note": "*women* читается «уимин» — не так, как пишется.",
  "examples": [
   {
    "en": "The children are at the zoo.",
    "ru": "Дети в зоопарке."
   },
   {
    "en": "The chimp has got big teeth.",
    "ru": "У шимпанзе большие зубы."
   },
   {
    "en": "There are three sheep on the farm.",
    "ru": "На ферме три овцы."
   },
   {
    "en": "I've got two fish.",
    "ru": "У меня две рыбки."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Один и много",
   "say": "Соедини слово с его «много».",
   "hint": "Обычно «много» — это *-s*. Но men, women, children, teeth, feet, mice — особые слова, а *fish* и *sheep* не меняются. Вспомни табличку в памятке.",
   "items": [
    {
     "pairs": [
      {
       "l": "a man",
       "r": "men",
       "why": "Один мужчина — *a man*, много — *men*."
      },
      {
       "l": "a woman",
       "r": "women",
       "why": "Одна женщина — *a woman*, много — *women*."
      },
      {
       "l": "a child",
       "r": "children",
       "why": "Один ребёнок — *a child*, много — *children*."
      },
      {
       "l": "a tooth",
       "r": "teeth",
       "why": "Один зуб — *a tooth*, много — *teeth*."
      },
      {
       "l": "a mouse",
       "r": "mice",
       "why": "Одна мышка — *a mouse*, много — *mice*."
      },
      {
       "l": "a sheep",
       "r": "sheep",
       "why": "Одна овца — *a sheep*, много — тоже *sheep*: слово не меняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "one foot",
        "r": "two feet",
        "why": "Одна лапа — *foot*, две — *feet*."
       },
       {
        "l": "one fish",
        "r": "three fish",
        "why": "Одна рыбка — *fish*, три — тоже *fish*: слово не меняется."
       },
       {
        "l": "one child",
        "r": "four children",
        "why": "Один ребёнок — *child*, четыре — *children*."
       },
       {
        "l": "one man",
        "r": "two men",
        "why": "Один мужчина — *man*, двое — *men*."
       },
       {
        "l": "one woman",
        "r": "five women",
        "why": "Одна женщина — *woman*, пять — *women*."
       },
       {
        "l": "one mouse",
        "r": "six mice",
        "why": "Одна мышка — *mouse*, шесть — *mice*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как будет «много»?",
   "say": "Подумай, как будет «много», и разложи слова.",
   "hint": "Особые слова: man, woman, child, tooth, foot, mouse. Не меняются: fish, sheep. Всем остальным — *-s*.",
   "items": [
    {
     "cols": [
      "Просто + *-s*",
      "Особое слово",
      "Не меняется"
     ],
     "why": "Обычным словам — -s (frogs). Особые меняются целиком (men, teeth, mice). fish и sheep не меняются.",
     "cards": [
      {
       "t": "frog",
       "c": 0,
       "why": "frog → *frogs*: обычное слово, просто -s."
      },
      {
       "t": "man",
       "c": 1,
       "why": "man → *men*: особое слово, -s не нужно."
      },
      {
       "t": "sheep",
       "c": 2,
       "why": "sheep → *sheep*: слово не меняется."
      },
      {
       "t": "rabbit",
       "c": 0,
       "why": "rabbit → *rabbits*: обычное слово, просто -s."
      },
      {
       "t": "tooth",
       "c": 1,
       "why": "tooth → *teeth*: особое слово, -s не нужно."
      },
      {
       "t": "fish",
       "c": 2,
       "why": "fish → *fish*: слово не меняется."
      },
      {
       "t": "horse",
       "c": 0,
       "why": "horse → *horses*: обычное слово, просто -s."
      },
      {
       "t": "mouse",
       "c": 1,
       "why": "mouse → *mice*: особое слово, -s не нужно."
      }
     ],
     "retry": {
      "cols": [
       "Просто + *-s*",
       "Особое слово",
       "Не меняется"
      ],
      "why": "Обычным словам — -s (parrots). Особые меняются целиком (women, feet, children). fish и sheep не меняются.",
      "cards": [
       {
        "t": "parrot",
        "c": 0,
        "why": "parrot → *parrots*: обычное слово, просто -s."
       },
       {
        "t": "woman",
        "c": 1,
        "why": "woman → *women*: особое слово, -s не нужно."
       },
       {
        "t": "fish",
        "c": 2,
        "why": "fish → *fish*: слово не меняется."
       },
       {
        "t": "chimp",
        "c": 0,
        "why": "chimp → *chimps*: обычное слово, просто -s."
       },
       {
        "t": "foot",
        "c": 1,
        "why": "foot → *feet*: особое слово, -s не нужно."
       },
       {
        "t": "sheep",
        "c": 2,
        "why": "sheep → *sheep*: слово не меняется."
       },
       {
        "t": "child",
        "c": 1,
        "why": "child → *children*: особое слово, -s не нужно."
       },
       {
        "t": "tortoise",
        "c": 0,
        "why": "tortoise → *tortoises*: обычное слово, просто -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На ферме",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Обычно «много» — это *-s*. Но men, women, children, teeth, feet, mice — особые слова, а *fish* и *sheep* не меняются. Вспомни табличку в памятке.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри приехали на ферму и считают, кого видят.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! There are five ___ on the farm!",
       "opts": [
        {
         "t": "sheep",
         "ok": true,
         "why": "Овец пять — *sheep*: это слово не меняется."
        },
        {
         "t": "sheeps",
         "why": "*sheep* не меняется: one sheep — many sheep. -s не нужно."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And there are two ___ with the sheep.",
       "opts": [
        {
         "t": "men",
         "ok": true,
         "why": "Мужчин двое — нужно *men*."
        },
        {
         "t": "mans",
         "why": "man — особое слово, -s к нему не добавляем. Много — *men*."
        },
        {
         "t": "man",
         "why": "*man* — один мужчина. А здесь много — *men*."
        }
       ]
      },
      {
       "who": 0,
       "t": "There are lots of ___ in the pond, too!",
       "opts": [
        {
         "t": "fish",
         "ok": true,
         "why": "Рыбок много — *fish*: это слово не меняется."
        },
        {
         "t": "fishes",
         "why": "*fish* не меняется: one fish — many fish. -es не нужно."
        }
       ]
      },
      {
       "who": 1,
       "t": "And look at the ___! They've got a dog.",
       "opts": [
        {
         "t": "children",
         "ok": true,
         "why": "Детей много — нужно *children*."
        },
        {
         "t": "childs",
         "why": "child — особое слово, -s к нему не добавляем. Много — *children*."
        },
        {
         "t": "child",
         "why": "*child* — один ребёнок. А здесь много — *children*."
        }
       ]
      }
     ],
     "why": "Много: sheep и fish — не меняются, men и children — особые слова.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Нэнни Шайн и Ларри смотрят книжку про животных.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Larry! This crocodile has got big ___.",
        "opts": [
         {
          "t": "teeth",
          "ok": true,
          "why": "Зубов много — нужно *teeth*."
         },
         {
          "t": "tooths",
          "why": "tooth — особое слово, -s к нему не добавляем. Много — *teeth*."
         },
         {
          "t": "tooth",
          "why": "*tooth* — один зуб. А здесь много — *teeth*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! And this mouse has got four small ___.",
        "opts": [
         {
          "t": "feet",
          "ok": true,
          "why": "Лапок четыре — нужно *feet*."
         },
         {
          "t": "foots",
          "why": "foot — особое слово, -s к нему не добавляем. Много — *feet*."
         },
         {
          "t": "foot",
          "why": "*foot* — одна лапка. А здесь много — *feet*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And here are ten little ___.",
        "opts": [
         {
          "t": "mice",
          "ok": true,
          "why": "Мышек десять — нужно *mice*."
         },
         {
          "t": "mouses",
          "why": "mouse — особое слово, -s к нему не добавляем. Много — *mice*."
         },
         {
          "t": "mouse",
          "why": "*mouse* — одна мышка. А здесь много — *mice*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And look at these four ___. They are white!",
        "opts": [
         {
          "t": "sheep",
          "ok": true,
          "why": "Овец четыре — *sheep*: это слово не меняется."
         },
         {
          "t": "sheeps",
          "why": "*sheep* не меняется: one sheep — many sheep. -s не нужно."
         }
        ]
       }
      ],
      "why": "Много: teeth, feet, mice — особые слова, sheep — не меняется."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Обычно «много» — это *-s*. Но men, women, children, teeth, feet, mice — особые слова, а *fish* и *sheep* не меняются. Вспомни табличку в памятке.",
   "items": [
    {
     "q": "Три слова значат *много*, а одно — *один*. Найди лишнее.",
     "cards": [
      {
       "t": "men",
       "why": "*men* — много мужчин."
      },
      {
       "t": "teeth",
       "why": "*teeth* — много зубов."
      },
      {
       "t": "mouse",
       "ok": true,
       "why": "*mouse* — одна мышка. Много — *mice*. Остальные слова значат «много»."
      },
      {
       "t": "children",
       "why": "*children* — много детей."
      }
     ],
     "why": "Особые слова: man — men, tooth — teeth, child — children, mouse — mice.",
     "retry": {
      "q": "Три слова значат *много*, а одно — *один*. Найди лишнее.",
      "cards": [
       {
        "t": "women",
        "why": "*women* — много женщин."
       },
       {
        "t": "feet",
        "why": "*feet* — много лап, ступней."
       },
       {
        "t": "child",
        "ok": true,
        "why": "*child* — один ребёнок. Много — *children*. Остальные слова значат «много»."
       },
       {
        "t": "mice",
        "why": "*mice* — много мышек."
       }
      ],
      "why": "Особые слова: woman — women, foot — feet, mouse — mice, child — children."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Обычно «много» — это *-s*. Но men, women, children, teeth, feet, mice — особые слова, а *fish* и *sheep* не меняются. Вспомни табличку в памятке.",
   "items": [
    {
     "q": "Правильно ли написано «много»?",
     "rows": [
      {
       "s": "There are two mans in the car.",
       "ok": false,
       "why": "man — особое слово: много — *men*. There are two men in the car.",
       "brief": "Нужно men."
      },
      {
       "s": "The children are in the garden.",
       "ok": true,
       "why": "child — *children*. Всё верно.",
       "brief": "child — children."
      },
      {
       "s": "There are four sheeps on the farm.",
       "ok": false,
       "why": "*sheep* не меняется: four *sheep*.",
       "brief": "Нужно sheep."
      },
      {
       "s": "The chimp has got big teeth.",
       "ok": true,
       "why": "tooth — *teeth*. Всё верно.",
       "brief": "tooth — teeth."
      },
      {
       "s": "I've got three fish.",
       "ok": true,
       "why": "*fish* не меняется: three fish. Всё верно.",
       "brief": "fish — fish."
      }
     ],
     "why": "Много: men, children, teeth. А sheep и fish не меняются.",
     "retry": {
      "q": "Правильно ли написано «много»?",
      "rows": [
       {
        "s": "There are two women in the shop.",
        "ok": true,
        "why": "woman — *women*. Всё верно.",
        "brief": "woman — women."
       },
       {
        "s": "The mouse has got four foots.",
        "ok": false,
        "why": "foot — особое слово: много — *feet*. The mouse has got four feet.",
        "brief": "Нужно feet."
       },
       {
        "s": "There are five mice under the bed.",
        "ok": true,
        "why": "mouse — *mice*. Всё верно.",
        "brief": "mouse — mice."
       },
       {
        "s": "Look at the childs!",
        "ok": false,
        "why": "child — особое слово: много — *children*. Look at the children!",
        "brief": "Нужно children."
       },
       {
        "s": "There are six sheep here.",
        "ok": true,
        "why": "*sheep* не меняется: six sheep. Всё верно.",
        "brief": "sheep — sheep."
       }
      ],
      "why": "Много: women, feet, mice, children. А sheep не меняется."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где много?",
   "hint": "«Много» бывает и без -s: вспомни особые слова и fish, sheep. Числа нажимать не нужно.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат *много* (людей, животных или предметов).",
     "text": "Look at the farm! There are two women and three children. There is a horse and there are four sheep. The horse has got big teeth.",
     "ok": [
      7,
      10,
      19,
      25
     ],
     "notes": {
      "7": "*women* — много женщин (одна — woman).",
      "10": "*children* — много детей (один — child).",
      "19": "*four sheep* — четыре овцы: sheep не меняется.",
      "25": "*teeth* — много зубов (один — tooth).",
      "3": "the farm — ферма одна.",
      "14": "*a* horse — лошадь одна.",
      "21": "the horse — та же одна лошадь.",
      "6": "two — это число. Нажимать нужно на само слово: women.",
      "18": "four — это число. Нажимать нужно на само слово: sheep."
     },
     "why": "Много: women, children, teeth — особые слова, sheep — не меняется.",
     "retry": {
      "task": "Нажми на все слова, которые значат *много* (людей, животных или предметов).",
      "text": "Granny has got two fish. Look! There are three mice and a cat. The cat has got white feet. A man is in the garden.",
      "ok": [
       4,
       9,
       18
      ],
      "notes": {
       "4": "*two fish* — две рыбки: fish не меняется.",
       "9": "*mice* — много мышек (одна — mouse).",
       "18": "*feet* — лапки, их много (одна — foot).",
       "12": "*a* cat — кошка одна.",
       "20": "*A* man — мужчина один. Много — men.",
       "3": "two — это число. Нажимать нужно на само слово: fish.",
       "8": "three — это число. Нажимать нужно на само слово: mice."
      },
      "why": "Много: mice, feet — особые слова, fish — не меняется."
     }
    }
   ]
  }
 ]
};
