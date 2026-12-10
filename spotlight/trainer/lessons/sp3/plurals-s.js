/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-plurals-s",
 "grade": 3,
 "group": "7-9",
 "module": "Module 2 · Family moments",
 "topic": "Plurals (regular)",
 "title": "Много: + -s",
 "video": "7+/Plurals regular -s+What is it, What are they.mp4",
 "memo": {
  "rule": "Предмет *один* — перед ним {b:a} или {b:an}. Предметов *много* — в конце слова {o:-s}.",
  "table": {
   "head": [
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "{b:a} pen\nручка",
     "two pen{o:s}\nдве ручки"
    ],
    [
     "{b:a} book\nкнига",
     "three book{o:s}\nтри книги"
    ],
    [
     "{b:an} apple\nяблоко",
     "four apple{o:s}\nчетыре яблока"
    ],
    [
     "{b:a} sister\nсестра",
     "two sister{o:s}\nдве сестры"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что это?",
    "head": [
     "",
     "{b:Один}",
     "{o:Много}"
    ],
    "rows": [
     [
      "Вопрос",
      "What {b:is} it?\nЧто это?",
      "What {o:are} they?\nЧто это?"
     ],
     [
      "Ответ",
      "It's {b:a} ruler.\nЭто линейка.",
      "They're ruler{o:s}.\nЭто линейки."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two pen",
    "good": "two pens",
    "why": "Ручек две — это много, нужно *-s*."
   },
   {
    "bad": "a books",
    "good": "a book",
    "why": "*a* — значит, одна. Тогда без -s."
   },
   {
    "bad": "They're a pencils.",
    "good": "They're pencils.",
    "why": "Карандашей много — *a* не нужно."
   }
  ],
  "remember": "{b:a} и {o:-s} вместе не бывают: {b:a} pen или pen{o:s}.",
  "note": "Два, три, десять — всё это много: two cat{o:s}, ten cat{o:s}.",
  "examples": [
   {
    "en": "It's a pen. They're pens.",
    "ru": "Это ручка. Это ручки."
   },
   {
    "en": "What are they? — They're books.",
    "ru": "Что это? — Это книги."
   },
   {
    "en": "Two cats and a dog.",
    "ru": "Две кошки и собака."
   },
   {
    "en": "Look! Three apples!",
    "ru": "Смотри! Три яблока!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Один или много?",
   "say": "Найди перевод для каждого слова.",
   "hint": "*a* / *an* — один. В конце *-s* — много.",
   "items": [
    {
     "pairs": [
      {
       "l": "a pen",
       "r": "ручка",
       "why": "*a* pen — одна ручка."
      },
      {
       "l": "pens",
       "r": "ручки",
       "why": "pen*s* — на конце -s, ручек много."
      },
      {
       "l": "a book",
       "r": "книга",
       "why": "*a* book — одна книга."
      },
      {
       "l": "books",
       "r": "книги",
       "why": "book*s* — на конце -s, книг много."
      },
      {
       "l": "a cat",
       "r": "кошка",
       "why": "*a* cat — одна кошка."
      },
      {
       "l": "cats",
       "r": "кошки",
       "why": "cat*s* — на конце -s, кошек много."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a ruler",
        "r": "линейка",
        "why": "*a* ruler — одна линейка."
       },
       {
        "l": "rulers",
        "r": "линейки",
        "why": "ruler*s* — на конце -s, линеек много."
       },
       {
        "l": "an apple",
        "r": "яблоко",
        "why": "*an* apple — одно яблоко."
       },
       {
        "l": "apples",
        "r": "яблоки",
        "why": "apple*s* — на конце -s, яблок много."
       },
       {
        "l": "a sister",
        "r": "сестра",
        "why": "*a* sister — одна сестра."
       },
       {
        "l": "sisters",
        "r": "сёстры",
        "why": "sister*s* — на конце -s, сестёр много."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что в портфеле?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один — *It's a …*, без -s. Много — *They're …*, с *-s* на конце.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу заглядывает в портфель Ларри.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, what's in your schoolbag?"
      },
      {
       "who": 1,
       "t": "Look! ___ a pencil case.",
       "opts": [
        {
         "t": "It's",
         "ok": true,
         "why": "Пенал один (*a* pencil case) — *It's*."
        },
        {
         "t": "They're",
         "why": "*They're* — когда много. Пенал один (*a* pencil case) — *It's*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what are they?"
      },
      {
       "who": 1,
       "t": "They're ___.",
       "opts": [
        {
         "t": "books",
         "ok": true,
         "why": "*They're* — их много, значит с -s: book*s*."
        },
        {
         "t": "a book",
         "why": "*a book* — одна книга. А спросили *What are they?* — их много: book*s*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh! And it's an ___!",
       "opts": [
        {
         "t": "apple",
         "ok": true,
         "why": "*an* — значит, одно яблоко. Без -s: an apple."
        },
        {
         "t": "apples",
         "why": "*an* и *-s* вместе не бывают. *an* — одно: an apple."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And three ___ for Chuckles!",
       "opts": [
        {
         "t": "bananas",
         "ok": true,
         "why": "Бананов три — это много: banana*s*."
        },
        {
         "t": "banana",
         "why": "*three* — три, это много. Нужно -s: three banana*s*."
        }
       ]
      }
     ],
     "why": "Один — *a* / *an* без -s (It's a pencil case). Много — с -s (They're books, three bananas).",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу разбирают школьные вещи.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, what's this?"
       },
       {
        "who": 1,
        "t": "___ a rubber.",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "Ластик один (*a* rubber) — *It's*."
         },
         {
          "t": "They're",
          "why": "*They're* — когда много. Ластик один (*a* rubber) — *It's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what are they?"
       },
       {
        "who": 1,
        "t": "They're ___. Red and blue!",
        "opts": [
         {
          "t": "pencils",
          "ok": true,
          "why": "*They're* — их много, значит с -s: pencil*s*."
         },
         {
          "t": "a pencil",
          "why": "*a pencil* — один карандаш. А спросили *What are they?* — их много: pencil*s*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! Two ___ on the desk.",
        "opts": [
         {
          "t": "rulers",
          "ok": true,
          "why": "Линеек две — это много: ruler*s*."
         },
         {
          "t": "ruler",
          "why": "*two* — две, это много. Нужно -s: two ruler*s*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And one ___ for Larry.",
        "opts": [
         {
          "t": "book",
          "ok": true,
          "why": "*one* — одна книга. Без -s: one book."
         },
         {
          "t": "books",
          "why": "*one* — одна, а -s — когда много. Правильно: one book."
         }
        ]
       }
      ],
      "why": "Один — *a* / *one* без -s (a rubber, one book). Много — с -s (pencils, two rulers)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где нужно -s?",
   "hint": "Перед словом *two, three, four* — значит, их много, и в конце нужно *-s*. После *a / an* — без -s.",
   "items": [
    {
     "task": "Нажми на все слова, которым не хватает *-s*.",
     "text": "Look at the desk! Two pen and a rubber. Three book and a pencil case. Four pencil and an apple.",
     "ok": [
      5,
      10,
      16
     ],
     "notes": {
      "5": "*Two* — две ручки, нужно -s: two pen*s*.",
      "8": "*a* rubber — один ластик, -s не нужно.",
      "10": "*Three* — три книги, нужно -s: three book*s*.",
      "13": "*a* pencil case — один пенал, -s не нужно.",
      "14": "*a* pencil case — один пенал, -s не нужно.",
      "16": "*Four* — четыре карандаша, нужно -s: four pencil*s*.",
      "19": "*an* apple — одно яблоко, -s не нужно."
     },
     "why": "two pen*s*, three book*s*, four pencil*s* — много, с -s. a rubber, a pencil case, an apple — один, без -s.",
     "retry": {
      "task": "Нажми на все слова, которым не хватает *-s*.",
      "text": "Look at the picture! Two sister and a brother. Three cat and a dog. Four flower and a tree.",
      "ok": [
       5,
       10,
       15
      ],
      "notes": {
       "5": "*Two* — две сестры, нужно -s: two sister*s*.",
       "8": "*a* brother — один брат, -s не нужно.",
       "10": "*Three* — три кошки, нужно -s: three cat*s*.",
       "13": "*a* dog — одна собака, -s не нужно.",
       "15": "*Four* — четыре цветка, нужно -s: four flower*s*.",
       "18": "*a* tree — одно дерево, -s не нужно."
      },
      "why": "two sister*s*, three cat*s*, four flower*s* — много, с -s. a brother, a dog, a tree — один, без -s."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Когда предметов много, в конце слова — *-s*.",
   "items": [
    {
     "q": "Что НЕ подходит после *two* …?",
     "cards": [
      {
       "t": "pens",
       "why": "pen*s* — с -s: two pens."
      },
      {
       "t": "books",
       "why": "book*s* — с -s: two books."
      },
      {
       "t": "ruler",
       "ok": true,
       "why": "*ruler* — без -s, это одна линейка. После *two* нужно ruler*s*."
      },
      {
       "t": "apples",
       "why": "apple*s* — с -s: two apples."
      }
     ],
     "why": "*two* — это много, нужно слово с -s: pens, books, apples. *ruler* без -s — лишнее.",
     "retry": {
      "q": "Что НЕ подходит после *three* …?",
      "cards": [
       {
        "t": "cats",
        "why": "cat*s* — с -s: three cats."
       },
       {
        "t": "brother",
        "ok": true,
        "why": "*brother* — без -s, это один брат. После *three* нужно brother*s*."
       },
       {
        "t": "dogs",
        "why": "dog*s* — с -s: three dogs."
       },
       {
        "t": "sisters",
        "why": "sister*s* — с -s: three sisters."
       }
      ],
      "why": "*three* — это много, нужно слово с -s: cats, dogs, sisters. *brother* без -s — лишнее."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Прочитай и реши: сказано правильно?",
   "hint": "Один — *a* / *It's a …*, без -s. Много — *They're …* / *two, three …*, с -s. *a* и *-s* вместе не бывают.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "It's a pen.",
       "ok": true,
       "why": "Ручка одна — *a* pen, без -s. Всё верно.",
       "brief": "Один — a pen."
      },
      {
       "s": "They're book.",
       "ok": false,
       "why": "*They're* — их много, нужно -s: They're book*s*.",
       "brief": "Много — books."
      },
      {
       "s": "Look! Two cats!",
       "ok": true,
       "why": "Кошек две — с -s: two cat*s*. Всё верно.",
       "brief": "Две — cats."
      },
      {
       "s": "It's a rulers.",
       "ok": false,
       "why": "*a* и -s вместе не бывают. Линейка одна: It's a ruler.",
       "brief": "a — без -s."
      },
      {
       "s": "They're pencils.",
       "ok": true,
       "why": "Карандашей много — с -s, и без *a*. Всё верно.",
       "brief": "Много — pencils."
      }
     ],
     "why": "Один — *a* без -s (a pen). Много — с -s (cats, pencils). *a* и -s вместе не бывают.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "It's an apple.",
        "ok": true,
        "why": "Яблоко одно — *an* apple, без -s. Всё верно.",
        "brief": "Одно — an apple."
       },
       {
        "s": "Three dog!",
        "ok": false,
        "why": "*Three* — три, это много. Нужно -s: Three dog*s*!",
        "brief": "Три — dogs."
       },
       {
        "s": "They're a books.",
        "ok": false,
        "why": "*a* и -s вместе не бывают. Книг много — без *a*: They're books.",
        "brief": "Много — без a."
       },
       {
        "s": "Two brothers and a sister.",
        "ok": true,
        "why": "Братьев два — brother*s*, сестра одна — *a* sister. Всё верно.",
        "brief": "Два — brothers."
       },
       {
        "s": "It's a pencil case.",
        "ok": true,
        "why": "Пенал один — *a* pencil case, без -s. Всё верно.",
        "brief": "Один — a pencil case."
       }
      ],
      "why": "Один — *a* / *an* без -s (an apple). Много — с -s (dogs, brothers). *a* и -s вместе не бывают."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Много — *They're* и слово с *-s*. *a* — только про один предмет.",
   "items": [
    {
     "ru": "Это мои книги и ручки.",
     "words": [
      "they're",
      "my",
      "books",
      "and",
      "pens"
     ],
     "extra": [
      "a"
     ],
     "answer": "They're my books and pens.",
     "alt": [
      "They're my pens and books."
     ],
     "why": "Книг и ручек много — с -s и без *a*: They're my book*s* and pen*s*.",
     "extraWhy": {
      "a": "*a* — только про один предмет. Книг и ручек много — *a* не нужно."
     },
     "retry": {
      "ru": "Это мои сёстры и братья.",
      "words": [
       "they're",
       "my",
       "sisters",
       "and",
       "brothers"
      ],
      "extra": [
       "a"
      ],
      "answer": "They're my sisters and brothers.",
      "alt": [
       "They're my brothers and sisters."
      ],
      "why": "Сестёр и братьев много — с -s и без *a*: They're my sister*s* and brother*s*.",
      "extraWhy": {
       "a": "*a* — только про одного. Сестёр и братьев много — *a* не нужно."
      }
     }
    },
    {
     "ru": "Мои пять карандашей — красные.",
     "words": [
      "my",
      "five",
      "pencils",
      "are",
      "red"
     ],
     "extra": [
      "pencil"
     ],
     "answer": "My five pencils are red.",
     "why": "*five* — пять, это много: five pencil*s*.",
     "extraWhy": {
      "pencil": "*pencil* без -s — один карандаш. Карандашей пять — pencil*s*."
     },
     "retry": {
      "ru": "Мои три яблока — зелёные.",
      "words": [
       "my",
       "three",
       "apples",
       "are",
       "green"
      ],
      "extra": [
       "apple"
      ],
      "answer": "My three apples are green.",
      "why": "*three* — три, это много: three apple*s*.",
      "extraWhy": {
       "apple": "*apple* без -s — одно яблоко. Яблок три — apple*s*."
      }
     }
    }
   ]
  }
 ]
};
