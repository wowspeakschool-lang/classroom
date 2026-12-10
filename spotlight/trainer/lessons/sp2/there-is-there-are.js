/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-there-is-there-are",
 "grade": 2,
 "group": "7-9",
 "module": "Module 3 · My Animals!",
 "topic": "There is / There are",
 "title": "There is / There are / there isn't",
 "video": "7+/There is are furniture.mp4",
 "memo": {
  "rule": "*There is / There are* — «есть», «находится». Смотри, *сколько* предметов.",
  "table": {
   "head": [
    "",
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "{g:Есть}",
     "There {b:is} {b:a} clown.\nКоротко: There{b:'s} a clown.",
     "There {o:are} two dog{o:s}."
    ],
    [
     "{r:Нет}",
     "There {b:isn't} {b:a} cat.",
     "There {o:aren't} horse{o:s}."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There are a clown.",
    "good": "There is a clown.",
    "why": "Клоун один — *is*."
   },
   {
    "bad": "There is two horses.",
    "good": "There are two horses.",
    "why": "Лошадей две — *are*."
   }
  ],
  "remember": "После *is* — {b:a / an} и один предмет. После *are* — слово на {o:-s}: a rabbit → rabbit{o:s}.",
  "examples": [
   {
    "en": "There is a clown at the circus.",
    "ru": "В цирке есть клоун."
   },
   {
    "en": "There's a rabbit in the hat.",
    "ru": "В шляпе кролик."
   },
   {
    "en": "There are three horses at the circus.",
    "ru": "В цирке три лошади."
   },
   {
    "en": "There isn't a cat in the toy box.",
    "ru": "В ящике для игрушек нет кошки."
   },
   {
    "en": "There aren't dogs in the toy box.",
    "ru": "В ящике для игрушек нет собак."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "There is или There are?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один (*a* clown) — *There is*. Много (dog*s*) — *There are*.",
   "items": [
    {
     "cols": [
      "*There is* …",
      "*There are* …"
     ],
     "why": "Про один предмет — *There is* (a clown, a rabbit). Про много — *There are* (dogs, horses).",
     "cards": [
      {
       "t": "a clown",
       "c": 0,
       "why": "*a clown* — один клоун → *There is* a clown."
      },
      {
       "t": "dogs",
       "c": 1,
       "why": "*dogs* — много собак → *There are* dogs."
      },
      {
       "t": "a rabbit",
       "c": 0,
       "why": "*a rabbit* — один кролик → *There is* a rabbit."
      },
      {
       "t": "three horses",
       "c": 1,
       "why": "*three horses* — три лошади, это много → *There are* three horses."
      },
      {
       "t": "a magician",
       "c": 0,
       "why": "*a magician* — один фокусник → *There is* a magician."
      },
      {
       "t": "monkeys",
       "c": 1,
       "why": "*monkeys* — много обезьянок → *There are* monkeys."
      }
     ],
     "retry": {
      "cols": [
       "*There is* …",
       "*There are* …"
      ],
      "why": "Про один предмет — *There is* (a ball, a doll). Про много — *There are* (cars, toy soldiers).",
      "cards": [
       {
        "t": "a teddy bear",
        "c": 0,
        "why": "*a teddy bear* — один мишка → *There is* a teddy bear."
       },
       {
        "t": "two cars",
        "c": 1,
        "why": "*two cars* — две машинки, это много → *There are* two cars."
       },
       {
        "t": "a ball",
        "c": 0,
        "why": "*a ball* — один мяч → *There is* a ball."
       },
       {
        "t": "toy soldiers",
        "c": 1,
        "why": "*toy soldiers* — много солдатиков → *There are* toy soldiers."
       },
       {
        "t": "a jack-in-the-box",
        "c": 0,
        "why": "*a jack-in-the-box* — одна игрушка → *There is* a jack-in-the-box."
       },
       {
        "t": "dolls",
        "c": 1,
        "why": "*dolls* — много кукол → *There are* dolls."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В цирке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один — *is*, много — *are*. Нет одного — *isn't*, нет многих — *aren't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри пришли в цирк. Они рассказывают, что видят.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! We're at the circus!"
      },
      {
       "who": 1,
       "t": "Wow! There ___ a funny clown!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Клоун один (*a* clown) — *There is*."
        },
        {
         "t": "are",
         "why": "*are* — когда много. А клоун один (*a* clown) — *There is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And there ___ two white horses!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Лошадей две, это много — *There are* two horses."
        },
        {
         "t": "is",
         "why": "*is* — когда один. Лошадей две — нужно *are*: there are two horses."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh! There ___ elephants at this circus.",
       "opts": [
        {
         "t": "aren't",
         "ok": true,
         "why": "Слонов нет, а *elephants* — это много. Нет многих — *There aren't*."
        },
        {
         "t": "isn't",
         "why": "*isn't* — когда нет одного. *elephants* — много, поэтому *There aren't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But look! There ___ a monkey on the horse. It's Chuckles!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Обезьянка одна (*a* monkey) — *There is*."
        },
        {
         "t": "are",
         "why": "*are* — когда много. Обезьянка одна (*a* monkey) — *There is*."
        }
       ]
      }
     ],
     "why": "Один — *There is*, много — *There are*. Нет одного — *There isn't*, нет многих — *There aren't*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу смотрят, что лежит в ящике для игрушек.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, let's look in your toy box!"
       },
       {
        "who": 1,
        "t": "OK! There ___ a teddy bear.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Мишка один (*a* teddy bear) — *There is*."
         },
         {
          "t": "are",
          "why": "*are* — когда много. Мишка один (*a* teddy bear) — *There is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And there ___ three dolls.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Кукол три, это много — *There are* three dolls."
         },
         {
          "t": "is",
          "why": "*is* — когда один. Кукол три — нужно *are*: there are three dolls."
         }
        ]
       },
       {
        "who": 1,
        "t": "There ___ toy soldiers. They're in Larry's room!",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Солдатиков в ящике нет, а их много — *There aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — когда нет одного. Солдатиков много — *There aren't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! There ___ a ball. Let's look in the garden!",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "Мяча нет, а мяч один (*a* ball) — *There isn't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — когда нет многих. Мяч один (*a* ball) — *There isn't*."
         }
        ]
       }
      ],
      "why": "Один — *There is*, много — *There are*. Нет одного — *There isn't*, нет многих — *There aren't*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "После *There are* идёт то, чего *много*: слово на *-s*.",
   "items": [
    {
     "q": "Что НЕ подходит после *There are* …?",
     "cards": [
      {
       "t": "dogs",
       "why": "*dogs* — много собак: There are dogs."
      },
      {
       "t": "horses",
       "why": "*horses* — много лошадей: There are horses."
      },
      {
       "t": "a clown",
       "ok": true,
       "why": "*a clown* — клоун один. Про одного говорим *There is* a clown."
      },
      {
       "t": "rabbits",
       "why": "*rabbits* — много кроликов: There are rabbits."
      }
     ],
     "why": "*There are* — про много: dogs, horses, rabbits. Про одного (*a* clown) — *There is*.",
     "retry": {
      "q": "Что НЕ подходит после *There is* …?",
      "cards": [
       {
        "t": "a ball",
        "why": "*a ball* — один мяч: There is a ball."
       },
       {
        "t": "a doll",
        "why": "*a doll* — одна кукла: There is a doll."
       },
       {
        "t": "cars",
        "ok": true,
        "why": "*cars* — много машинок. Про много говорим *There are* cars."
       },
       {
        "t": "a teddy bear",
        "why": "*a teddy bear* — один мишка: There is a teddy bear."
       }
      ],
      "why": "*There is* — про один предмет: a ball, a doll, a teddy bear. Про много (car*s*) — *There are*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод для каждого предложения.",
   "hint": "Смотри на два признака: один или много (*is* / *are*), есть или нет (*n't*).",
   "items": [
    {
     "pairs": [
      {
       "l": "There is a rabbit in the hat.",
       "r": "В шляпе кролик.",
       "why": "*There is* + *a* rabbit — один кролик есть."
      },
      {
       "l": "There are rabbits in the hat.",
       "r": "В шляпе кролики.",
       "why": "*There are* + rabbit*s* — кроликов много."
      },
      {
       "l": "There isn't a rabbit in the hat.",
       "r": "В шляпе нет кролика.",
       "why": "*There isn't* — одного кролика нет."
      },
      {
       "l": "There aren't rabbits in the hat.",
       "r": "В шляпе нет кроликов.",
       "why": "*There aren't* — многих кроликов нет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There is a doll in the box.",
        "r": "В коробке кукла.",
        "why": "*There is* + *a* doll — одна кукла есть."
       },
       {
        "l": "There are dolls in the box.",
        "r": "В коробке куклы.",
        "why": "*There are* + doll*s* — кукол много."
       },
       {
        "l": "There isn't a doll in the box.",
        "r": "В коробке нет куклы.",
        "why": "*There isn't* — одной куклы нет."
       },
       {
        "l": "There aren't dolls in the box.",
        "r": "В коробке нет кукол.",
        "why": "*There aren't* — многих кукол нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Предложение начинается с *There*. Один — *is*, много — *are*; нет — *isn't* / *aren't*.",
   "items": [
    {
     "ru": "В цирке есть клоун.",
     "words": [
      "there",
      "is",
      "a",
      "clown",
      "at",
      "the",
      "circus"
     ],
     "extra": [
      "are"
     ],
     "answer": "There is a clown at the circus.",
     "alt": [
      "At the circus there is a clown."
     ],
     "why": "Клоун один — *There is* a clown.",
     "extraWhy": {
      "are": "*are* — когда много. Клоун один — *is*: There is a clown."
     },
     "wrong": [
      {
       "a": "is there a clown at the circus",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: *There is* a clown at the circus."
      }
     ],
     "retry": {
      "ru": "В цирке три лошади.",
      "words": [
       "there",
       "are",
       "three",
       "horses",
       "at",
       "the",
       "circus"
      ],
      "extra": [
       "is"
      ],
      "answer": "There are three horses at the circus.",
      "alt": [
       "At the circus there are three horses."
      ],
      "why": "Лошадей три, это много — *There are* three horses.",
      "extraWhy": {
       "is": "*is* — когда один. Лошадей три — *are*: There are three horses."
      },
      "wrong": [
       {
        "a": "are there three horses at the circus",
        "why": "Когда *are* стоит первым, получается вопрос. А нам надо рассказать: *There are* three horses at the circus."
       }
      ]
     }
    },
    {
     "ru": "В ящике для игрушек нет собак.",
     "words": [
      "there",
      "aren't",
      "dogs",
      "in",
      "the",
      "toy box"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "There aren't dogs in the toy box.",
     "alt": [
      "In the toy box there aren't dogs."
     ],
     "why": "Собак нет, а их много — *There aren't* dogs.",
     "extraWhy": {
      "isn't": "*isn't* — когда нет одного. *dogs* — много, поэтому *aren't*."
     },
     "retry": {
      "ru": "В саду нет кошки.",
      "words": [
       "there",
       "isn't",
       "a",
       "cat",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "aren't"
      ],
      "answer": "There isn't a cat in the garden.",
      "alt": [
       "In the garden there isn't a cat."
      ],
      "why": "Кошки нет, а кошка одна (*a* cat) — *There isn't*.",
      "extraWhy": {
       "aren't": "*aren't* — когда нет многих. Кошка одна (*a* cat) — *isn't*."
      }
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
     "text": "Lulu is at the circus. There are a funny clown. There is a rabbit in the hat. There is two horses and there are three dogs.",
     "ok": [
      6,
      18
     ],
     "notes": {
      "1": "Это не there is, а просто «Лулу в цирке» — здесь всё верно.",
      "6": "Клоун один (*a* clown) — нужно *is*: There is a funny clown.",
      "11": "Кролик один (*a* rabbit) — *is* стоит правильно.",
      "18": "Лошадей две, это много — нужно *are*: There are two horses.",
      "23": "Собак три, это много — *are* стоит правильно."
     },
     "why": "Один (*a* clown, *a* rabbit) — *There is*. Много (two horses, three dogs) — *There are*.",
     "retry": {
      "task": "Нажми на все *isn't* и *aren't*, которые стоят неправильно.",
      "text": "Look at Larry's toy box! There isn't a ball. There aren't a teddy bear. There are two cars and there isn't dolls.",
      "ok": [
       10,
       20
      ],
      "notes": {
       "6": "Мяч один (*a* ball) — *isn't* стоит правильно.",
       "10": "Мишка один (*a* teddy bear) — нужно *isn't*: There isn't a teddy bear.",
       "15": "Машинок две, это много — *are* стоит правильно.",
       "20": "*dolls* — много кукол, нужно *aren't*: there aren't dolls."
      },
      "why": "Нет одного (*a* ball, *a* teddy bear) — *There isn't*. Нет многих (dolls) — *There aren't*."
     }
    }
   ]
  }
 ]
};
