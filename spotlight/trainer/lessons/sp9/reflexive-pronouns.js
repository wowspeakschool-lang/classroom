/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reflexive-pronouns",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Reflexive pronouns",
 "title": "Reflexive pronouns: cut himself, by myself",
 "video": "10+/10+/Reflexive pronouns/Reflexive pronouns.mp4",
 "memo": {
  "rule": "Когда человек делает что-то *с самим собой*, после глагола ставим слово на {b:-self} (один) или {o:-selves} (много): Max cut {b:himself} — Макс порезался. *by myself* — «сам, в одиночку, без помощи».",
  "table": {
   "head": [
    "Кто",
    "Сам себя",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "my{b:self}",
     "I burnt {b:myself}.\nЯ обжёгся."
    ],
    [
     "you\n(один)",
     "your{b:self}",
     "Don't cut {b:yourself}!\nНе порежься!"
    ],
    [
     "he",
     "him{b:self}",
     "He hurt {b:himself}.\nОн ушибся."
    ],
    [
     "she",
     "her{b:self}",
     "She taught {b:herself} French.\nОна сама выучила французский."
    ],
    [
     "it",
     "it{b:self}",
     "The cat hurt {b:itself}.\nКошка поранилась."
    ],
    [
     "we",
     "our{o:selves}",
     "We enjoyed {o:ourselves}.\nМы отлично провели время."
    ],
    [
     "you\n(много)",
     "your{o:selves}",
     "Behave {o:yourselves}!\nВедите себя хорошо!"
    ],
    [
     "they",
     "them{o:selves}",
     "They introduced {o:themselves}.\nОни представились."
    ]
   ]
  },
  "tables": [
   {
    "title": "by + -self — «сам, в одиночку, без помощи»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "by {b:myself}",
      "I fixed my bike by {b:myself}.\nЯ сам починил велосипед."
     ],
     [
      "by {b:herself}",
      "Grandma lives by {b:herself}.\nБабушка живёт одна."
     ],
     [
      "by {o:themselves}",
      "The kids built the hut by {o:themselves}.\nДети сами построили шалаш."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cut hisself.",
    "good": "He cut himself.",
    "why": "Правильно — *him*self."
   },
   {
    "bad": "They enjoyed theirselves.",
    "good": "They enjoyed themselves.",
    "why": "Правильно — *them*selves."
   },
   {
    "bad": "We introduced ourself.",
    "good": "We introduced ourselves.",
    "why": "Нас много — {o:-selves}."
   }
  ],
  "remember": "Один — {b:-self}, много — {o:-selves}. him{b:self}, them{o:selves} — не hisself, не theirselves.",
  "note": "Частые глаголы: behave, burn, cut, dry, enjoy, hurt, introduce, teach, look at, laugh at.",
  "examples": [
   {
    "en": "Be careful with the knife — don't cut yourself!",
    "ru": "Осторожно с ножом — не порежься!"
   },
   {
    "en": "Max hurt himself when he fell off his skateboard.",
    "ru": "Макс ушибся, когда упал со скейтборда."
   },
   {
    "en": "We really enjoyed ourselves at the street party.",
    "ru": "Мы отлично провели время на уличном празднике."
   },
   {
    "en": "She taught herself to play the guitar.",
    "ru": "Она сама научилась играть на гитаре."
   },
   {
    "en": "My little brother can't go to the park by himself.",
    "ru": "Моему младшему брату нельзя ходить в парк одному."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто — сам себя",
   "hint": "Один — *-self*, много — *-selves*. he → *him*self, they → *them*selves.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "myself",
       "why": "I → *myself*."
      },
      {
       "l": "he",
       "r": "himself",
       "why": "he → *himself* (не hisself)."
      },
      {
       "l": "she",
       "r": "herself",
       "why": "she → *herself*."
      },
      {
       "l": "we",
       "r": "ourselves",
       "why": "we — нас много: *ourselves*."
      },
      {
       "l": "they",
       "r": "themselves",
       "why": "they — их много: *themselves* (не theirselves)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "you (один человек)",
        "r": "yourself",
        "why": "Один человек — *-self*: *yourself*."
       },
       {
        "l": "you (несколько человек)",
        "r": "yourselves",
        "why": "Несколько человек — *-selves*: *yourselves*."
       },
       {
        "l": "it (кошка, телефон)",
        "r": "itself",
        "why": "it → *itself*."
       },
       {
        "l": "my brother",
        "r": "himself",
        "why": "my brother — он: *himself*."
       },
       {
        "l": "Tom and I",
        "r": "ourselves",
        "why": "Tom and I — мы: *ourselves*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное слово",
   "hint": "Тот же человек, что и в начале предложения, — слово на *-self / -selves*. *by* + *-self* — «сам, в одиночку».",
   "items": [
    {
     "q": "Lucy, be careful with the iron! Don't burn ___!",
     "opts": [
      {
       "t": "yourself",
       "ok": true,
       "why": "Люси — одна, и обожжётся сама: *yourself*."
      },
      {
       "t": "you",
       "why": "Обжечь *самого себя* — *yourself*, а не you."
      },
      {
       "t": "yourselves",
       "why": "*yourselves* — когда людей несколько. Люси одна: *yourself*."
      }
     ],
     "retry": {
      "q": "Kids, be careful near the fire! Don't burn ___!",
      "opts": [
       {
        "t": "yourselves",
        "ok": true,
        "why": "Детей несколько — *yourselves*."
       },
       {
        "t": "yourself",
        "why": "*yourself* — для одного. Детей несколько: *yourselves*."
       },
       {
        "t": "you",
        "why": "Обжечь *самих себя* — *yourselves*, а не you."
       }
      ]
     }
    },
    {
     "q": "Did the children enjoy ___ at the street party?",
     "opts": [
      {
       "t": "themselves",
       "ok": true,
       "why": "Дети — они, их много: *themselves*."
      },
      {
       "t": "them",
       "why": "*enjoy* + сам себя: *themselves*, а не them."
      },
      {
       "t": "theirselves",
       "why": "Такого слова нет. Правильно: *themselves*."
      }
     ],
     "retry": {
      "q": "Max cut ___ while he was making a sandwich.",
      "opts": [
       {
        "t": "himself",
        "ok": true,
        "why": "Макс порезал сам себя: *himself*."
       },
       {
        "t": "him",
        "why": "*him* — это кто-то другой. Сам себя — *himself*."
       },
       {
        "t": "hisself",
        "why": "Такого слова нет. Правильно: *himself*."
       }
      ]
     }
    },
    {
     "q": "My sister is only eight, but she walks to school ___.",
     "opts": [
      {
       "t": "by herself",
       "ok": true,
       "why": "«Сама, одна» — *by herself*."
      },
      {
       "t": "by her",
       "why": "«Сама, в одиночку» — *by* + *herself*."
      },
      {
       "t": "herself by",
       "why": "Порядок: сначала *by*, потом *herself*."
      }
     ],
     "retry": {
      "q": "Grandpa is 85, but he still lives ___.",
      "opts": [
       {
        "t": "by himself",
        "ok": true,
        "why": "«Один, без помощи» — *by himself*."
       },
       {
        "t": "by him",
        "why": "«Сам, в одиночку» — *by* + *himself*."
       },
       {
        "t": "himself by",
        "why": "Порядок: сначала *by*, потом *himself*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужное слово",
   "hint": "Посмотри, кто в начале предложения: I → myself, she → herself, we → ourselves, they → themselves, you — yourself / yourselves.",
   "items": [
    {
     "q": "I taught ___ to play the guitar.",
     "answers": [
      "myself"
     ],
     "why": "I — сам себя: *myself*.",
     "wrong": [
      {
       "a": [
        "me"
       ],
       "why": "Научил *сам себя* — *myself*, а не me."
      },
      {
       "a": [
        "my self"
       ],
       "why": "Пишется слитно: *myself*."
      }
     ],
     "other": "Нужно слово на -self.",
     "retry": {
      "q": "My mum taught ___ to cook Chinese food.",
      "answers": [
       "herself"
      ],
      "why": "My mum — она: *herself*.",
      "wrong": [
       {
        "a": [
         "her"
        ],
        "why": "Научила *сама себя* — *herself*, а не her."
       },
       {
        "a": [
         "himself"
        ],
        "why": "Мама — она: *herself*."
       }
      ],
      "other": "Нужно слово на -self."
     }
    },
    {
     "q": "We introduced ___ to our new neighbours.",
     "answers": [
      "ourselves"
     ],
     "why": "We — нас много: *ourselves*.",
     "wrong": [
      {
       "a": [
        "us"
       ],
       "why": "Представили *самих себя* — *ourselves*, а не us."
      },
      {
       "a": [
        "ourself"
       ],
       "why": "Нас много — *-selves*: *ourselves*."
      }
     ],
     "other": "Нужно слово на -selves.",
     "retry": {
      "q": "The new students introduced ___ to the class.",
      "answers": [
       "themselves"
      ],
      "why": "The students — они, их много: *themselves*.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "Представились *сами* — *themselves*, а не them."
       },
       {
        "a": [
         "theirselves"
        ],
        "why": "Такого слова нет: *themselves*."
       },
       {
        "a": [
         "themself"
        ],
        "why": "Их много — *-selves*: *themselves*."
       }
      ],
      "other": "Нужно слово на -selves."
     }
    },
    {
     "q": "Kate, did you make this poster by ___?",
     "answers": [
      "yourself"
     ],
     "why": "Кейт — одна: *by yourself* — «сама, без помощи».",
     "wrong": [
      {
       "a": [
        "you"
       ],
       "why": "После *by* в значении «сам» — *yourself*."
      },
      {
       "a": [
        "yourselves"
       ],
       "why": "Кейт одна — *yourself*."
      }
     ],
     "other": "Нужно слово на -self.",
     "retry": {
      "q": "The twins made the birthday cake by ___.",
      "answers": [
       "themselves"
      ],
      "why": "The twins — они, их двое: *by themselves* — «сами».",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "После *by* в значении «сами» — *themselves*."
       },
       {
        "a": [
         "theirselves"
        ],
        "why": "Такого слова нет: *themselves*."
       }
      ],
      "other": "Нужно слово на -selves."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ужин своими руками",
   "hint": "Тот же человек — *-self / -selves*. «Сам, без помощи» — *by* + *-self*.",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Мама вернулась с работы, а Лео с папой приготовили ужин.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, did you and Dad make this dinner ___?",
       "opts": [
        {
         "t": "by yourselves",
         "ok": true,
         "why": "Вас двое, «сами, без помощи» — *by yourselves*."
        },
        {
         "t": "by yourself",
         "why": "*yourself* — для одного. Лео с папой — их двое: *by yourselves*."
        },
        {
         "t": "yourselves by",
         "why": "Порядок: сначала *by*, потом *yourselves*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! But I burnt ___ on the oven.",
       "opts": [
        {
         "t": "myself",
         "ok": true,
         "why": "Обжёгся сам: I → *myself*."
        },
        {
         "t": "me",
         "why": "Обжечь *самого себя* — *myself*, а не me."
        },
        {
         "t": "my self",
         "why": "Пишется слитно: *myself*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Did you hurt ___ badly?",
       "opts": [
        {
         "t": "yourself",
         "ok": true,
         "why": "Лео один: *yourself*."
        },
        {
         "t": "you",
         "why": "Поранить *самого себя* — *yourself*."
        },
        {
         "t": "yourselves",
         "why": "*yourselves* — для нескольких. Лео один: *yourself*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it's fine. And Dad and I really enjoyed ___ — cooking is fun!",
       "opts": [
        {
         "t": "ourselves",
         "ok": true,
         "why": "Dad and I — мы: *ourselves*."
        },
        {
         "t": "us",
         "why": "*enjoy* + сами себя: *ourselves*."
        },
        {
         "t": "themselves",
         "why": "Dad and I — это мы, а не они: *ourselves*."
        }
       ]
      }
     ],
     "why": "by yourselves — сами; burnt myself, hurt yourself, enjoyed ourselves — сам себя.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Бен вернулся из похода с друзьями.",
      "lines": [
       {
        "who": 0,
        "t": "How was the camping trip? Did you all enjoy ___?",
        "opts": [
         {
          "t": "yourselves",
          "ok": true,
          "why": "*you all* — их несколько: *yourselves*."
         },
         {
          "t": "yourself",
          "why": "*yourself* — для одного, а их несколько: *yourselves*."
         },
         {
          "t": "you",
          "why": "*enjoy* + сами себя: *yourselves*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! We put up the tents ___.",
        "opts": [
         {
          "t": "by ourselves",
          "ok": true,
          "why": "«Сами, без помощи» — *by ourselves*."
         },
         {
          "t": "by us",
          "why": "«Сами, в одиночку» — *by* + *ourselves*."
         },
         {
          "t": "ourselves by",
          "why": "Порядок: сначала *by*, потом *ourselves*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! Did anyone get hurt?"
       },
       {
        "who": 1,
        "t": "Only Tom. He cut ___ with a knife.",
        "opts": [
         {
          "t": "himself",
          "ok": true,
          "why": "Том порезался сам: *himself*."
         },
         {
          "t": "him",
          "why": "*him* — кто-то другой. Сам себя — *himself*."
         },
         {
          "t": "hisself",
          "why": "Такого слова нет: *himself*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor Tom! I hope he didn't hurt ___ badly.",
        "opts": [
         {
          "t": "himself",
          "ok": true,
          "why": "Том — он, поранил сам себя: *himself*."
         },
         {
          "t": "him",
          "why": "Поранить *самого себя* — *himself*, а не him."
         },
         {
          "t": "herself",
          "why": "Том — он, а не она: *himself*."
         }
        ]
       }
      ],
      "why": "enjoy yourselves, by ourselves, cut himself, hurt himself."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сам себя или сам, без помощи?",
   "hint": "Слово на *-self* сразу после глагола — «сам себя» (себя, -ся). *by* + *-self* — «сам, в одиночку, без помощи».",
   "items": [
    {
     "cols": [
      "Сам себя (-ся)",
      "Сам, без помощи (by …self)"
     ],
     "cards": [
      {
       "t": "She hurt herself.",
       "c": 0,
       "why": "Ушиблась — сама себя: *hurt herself*."
      },
      {
       "t": "She lives by herself.",
       "c": 1,
       "why": "Живёт одна — *by herself*."
      },
      {
       "t": "We enjoyed ourselves.",
       "c": 0,
       "why": "Хорошо провели время — *enjoyed ourselves*."
      },
      {
       "t": "I did my homework by myself.",
       "c": 1,
       "why": "Сделал сам, без помощи — *by myself*."
      },
      {
       "t": "He introduced himself.",
       "c": 0,
       "why": "Представился — представил сам себя."
      },
      {
       "t": "They built the hut by themselves.",
       "c": 1,
       "why": "Построили сами, без помощи — *by themselves*."
      }
     ],
     "why": "-self после глагола — «сам себя»; by + -self — «сам, в одиночку».",
     "retry": {
      "cols": [
       "Сам себя (-ся)",
       "Сам, без помощи (by …self)"
      ],
      "cards": [
       {
        "t": "He dried himself with a towel.",
        "c": 0,
        "why": "Вытерся — сам себя: *dried himself*."
       },
       {
        "t": "He went to the cinema by himself.",
        "c": 1,
        "why": "Пошёл один — *by himself*."
       },
       {
        "t": "I looked at myself in the mirror.",
        "c": 0,
        "why": "Посмотрел на себя — *looked at myself*."
       },
       {
        "t": "She fixed the bike by herself.",
        "c": 1,
        "why": "Починила сама, без помощи — *by herself*."
       },
       {
        "t": "The kids laughed at themselves.",
        "c": 0,
        "why": "Посмеялись над собой — *laughed at themselves*."
       },
       {
        "t": "We painted the fence by ourselves.",
        "c": 1,
        "why": "Покрасили сами, без помощи — *by ourselves*."
       }
      ],
      "why": "-self после глагола — «сам себя»; by + -self — «сам, в одиночку»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с by …self",
   "hint": "«Один, без помощи» — *by* + слово на *-self*: he → by himself, we → by ourselves.",
   "items": [
    {
     "src": "Tom went to the cinema alone.",
     "task": "Замени alone на by + …self.",
     "answers": [
      "Tom went to the cinema by himself."
     ],
     "why": "Tom — он: *by himself*.",
     "wrong": [
      {
       "a": [
        "Tom went to the cinema by him."
       ],
       "why": "После *by* в значении «один» — *himself*."
      },
      {
       "a": [
        "Tom went to the cinema by hisself."
       ],
       "why": "Такого слова нет: *himself*."
      }
     ],
     "other": "Схема: Tom went to the cinema + by himself.",
     "retry": {
      "src": "My sisters travelled to London alone.",
      "task": "Замени alone на by + …self.",
      "answers": [
       "My sisters travelled to London by themselves."
      ],
      "why": "My sisters — они, их много: *by themselves*.",
      "wrong": [
       {
        "a": [
         "My sisters travelled to London by herself."
        ],
        "why": "Сестёр несколько — *themselves*."
       },
       {
        "a": [
         "My sisters travelled to London by theirselves."
        ],
        "why": "Такого слова нет: *themselves*."
       },
       {
        "a": [
         "My sisters travelled to London by them."
        ],
        "why": "После *by* в значении «одни» — *themselves*."
       }
      ],
      "other": "Схема: My sisters travelled to London + by themselves."
     }
    },
    {
     "src": "Nobody helped me. I fixed my bike.",
     "task": "Скажи одним предложением с by + …self. Начни: I fixed…",
     "answers": [
      "I fixed my bike by myself."
     ],
     "why": "Без помощи — *by myself*.",
     "wrong": [
      {
       "a": [
        "I fixed my bike by me."
       ],
       "why": "После *by* в значении «сам» — *myself*."
      },
      {
       "a": [
        "I fixed my bike myself by."
       ],
       "why": "Порядок: сначала *by*, потом *myself*."
      }
     ],
     "other": "Схема: I fixed my bike + by myself.",
     "retry": {
      "src": "Nobody helped us. We painted the room.",
      "task": "Скажи одним предложением с by + …self. Начни: We painted…",
      "answers": [
       "We painted the room by ourselves."
      ],
      "why": "Без помощи — *by ourselves*.",
      "wrong": [
       {
        "a": [
         "We painted the room by us."
        ],
        "why": "После *by* в значении «сами» — *ourselves*."
       },
       {
        "a": [
         "We painted the room by ourself."
        ],
        "why": "Нас много — *ourselves*."
       }
      ],
      "other": "Схема: We painted the room + by ourselves."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Ошибки в рассказе",
   "hint": "Проверь каждое слово на *-self / -selves*: подходит ли к человеку, нет ли «hisself, theirselves», не нужно ли *-selves* для многих.",
   "items": [
    {
     "task": "Нажми на все неправильные слова на -self / -selves.",
     "text": "Yesterday my brother and I made dinner by ourselves. My brother cut hisself with a knife, and I burnt myself on the oven. Mum laughed and said, \"Boys, be careful, or you'll hurt yourself!\" But we really enjoyed ourselves.",
     "ok": [
      12,
      33
     ],
     "notes": {
      "8": "*by ourselves* — верно: мы сами.",
      "19": "*burnt myself* — верно: I → myself.",
      "38": "*enjoyed ourselves* — верно: мы."
     },
     "why": "Ошибки: *hisself* → *himself*; *yourself* → *yourselves* (мальчиков двое).",
     "retry": {
      "task": "Нажми на все неправильные слова на -self / -selves.",
      "text": "Last weekend the twins went camping by theirselves. Anna hurt herself on a rock, and Kate dried herself by the fire. In the evening they introduced themself to the other campers.",
      "ok": [
       7,
       26
      ],
      "notes": {
       "10": "*hurt herself* — верно: Anna → herself.",
       "17": "*dried herself* — верно: Kate → herself."
      },
      "why": "Ошибки: *theirselves* → *themselves*; *themself* → *themselves* (их двое)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Один — *-self*, много — *-selves*; *himself, themselves* — не hisself, theirselves; сам себя — не me / you.",
   "items": [
    {
     "s": "The kids enjoyed themself at the zoo.",
     "bad": 3,
     "fix": [
      "themselves"
     ],
     "why": "Детей много — *-selves*: *themselves*.",
     "wrong": [
      {
       "a": [
        "theirselves"
       ],
       "why": "Такого слова нет: *themselves*."
      }
     ],
     "pick": {
      "2": "*enjoyed* на месте. Ошибка в слове после него."
     },
     "retry": {
      "s": "We introduced ourself to the new teacher.",
      "bad": 2,
      "fix": [
       "ourselves"
      ],
      "why": "Нас много — *-selves*: *ourselves*.",
      "wrong": [
       {
        "a": [
         "us"
        ],
        "why": "Представились *сами* — *ourselves*."
       }
      ],
      "pick": {
       "1": "*introduced* на месте. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "He hurt hisself playing football.",
     "bad": 2,
     "fix": [
      "himself"
     ],
     "why": "Правильно — *himself*.",
     "wrong": [
      {
       "a": [
        "him"
       ],
       "why": "Ушибся *сам* — *himself*, а не him."
      }
     ],
     "retry": {
      "s": "They taught theirselves to swim.",
      "bad": 2,
      "fix": [
       "themselves"
      ],
      "why": "Правильно — *themselves*.",
      "wrong": [
       {
        "a": [
         "them"
        ],
        "why": "Научились *сами* — *themselves*, а не them."
       }
      ]
     }
    },
    {
     "s": "I looked at me in the shop window.",
     "bad": 3,
     "fix": [
      "myself"
     ],
     "why": "Посмотрел на *самого себя* — *myself*.",
     "wrong": [
      {
       "a": [
        "my self"
       ],
       "why": "Пишется слитно: *myself*."
      }
     ],
     "pick": {
      "1": "*looked at* на месте. Ошибка в слове после *at*."
     },
     "retry": {
      "s": "Tom, behave you at the party!",
      "bad": 2,
      "fix": [
       "yourself"
      ],
      "why": "*Behave yourself!* — «Веди себя хорошо!»",
      "wrong": [
       {
        "a": [
         "yourselves"
        ],
        "why": "Том один — *yourself*."
       }
      ],
      "pick": {
       "1": "*behave* на месте. Ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Один — *-self*, много — *-selves*. *by* + *-self* — «сам, в одиночку».",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«He cut himself» значит «Он порезался».",
       "ok": true,
       "why": "Да: *himself* — сам себя.",
       "brief": "Верно."
      },
      {
       "s": "Для нескольких человек: yourselfs.",
       "ok": false,
       "why": "Нет: *yourselves* — f меняется на v.",
       "brief": "Правильно: yourselves."
      },
      {
       "s": "«by myself» значит «сам, без помощи».",
       "ok": true,
       "why": "Да: *by myself* — сам, в одиночку.",
       "brief": "Верно."
      },
      {
       "s": "Правильно сказать: «They enjoyed theirselves».",
       "ok": false,
       "why": "Нет: *themselves*.",
       "brief": "Правильно: themselves."
      },
      {
       "s": "*itself* — про животное или предмет.",
       "ok": true,
       "why": "Да: it → *itself*.",
       "brief": "Верно."
      }
     ],
     "why": "-self / -selves; him-, them-; by myself — сам.",
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«We enjoyed ourselves» значит «Мы отлично провели время».",
        "ok": true,
        "why": "Да: *enjoy yourself / ourselves* — хорошо провести время.",
        "brief": "Верно."
       },
       {
        "s": "Правильно сказать: «He taught hisself to swim».",
        "ok": false,
        "why": "Нет: *himself*.",
        "brief": "Правильно: himself."
       },
       {
        "s": "«She lives by herself» значит «Она живёт одна».",
        "ok": true,
        "why": "Да: *by herself* — одна.",
        "brief": "Верно."
       },
       {
        "s": "Для they — themselves.",
        "ok": true,
        "why": "Да: they → *themselves*.",
        "brief": "Верно."
       },
       {
        "s": "Для I — meself.",
        "ok": false,
        "why": "Нет: I → *myself*.",
        "brief": "Правильно: myself."
       }
      ],
      "why": "-self / -selves; him-, them-; by herself — одна."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Слово на *-self* — сразу после глагола. «Сам, без помощи» — *by* + *-self* в конце.",
   "items": [
    {
     "ru": "Дети сами построили шалаш.",
     "words": [
      "The",
      "children",
      "built",
      "the",
      "hut",
      "by",
      "themselves"
     ],
     "extra": [
      "theirselves"
     ],
     "answer": "The children built the hut by themselves.",
     "why": "Сами, без помощи — *by themselves*.",
     "extraWhy": {
      "theirselves": "Такого слова нет: *themselves*."
     },
     "wrong": [
      {
       "a": "The children built by themselves the hut.",
       "why": "*by themselves* ставим в конец: built the hut *by themselves*."
      }
     ],
     "retry": {
      "ru": "Я сам научился плавать.",
      "words": [
       "I",
       "taught",
       "myself",
       "to",
       "swim"
      ],
      "extra": [
       "me"
      ],
      "answer": "I taught myself to swim.",
      "why": "Научил сам себя — *taught myself*.",
      "extraWhy": {
       "me": "Научил *самого себя* — *myself*, а не me."
      },
      "wrong": [
       {
        "a": "I myself taught to swim.",
        "why": "*myself* здесь — «себя», ставим после глагола: *taught myself*."
       }
      ]
     }
    },
    {
     "ru": "Осторожно, не порежься!",
     "words": [
      "Be",
      "careful,",
      "don't",
      "cut",
      "yourself!"
     ],
     "extra": [
      "you"
     ],
     "answer": "Be careful, don't cut yourself!",
     "why": "Порезаться — *cut yourself*.",
     "extraWhy": {
      "you": "Порезать *самого себя* — *yourself*, а не you."
     },
     "wrong": [
      {
       "a": "Be careful, yourself don't cut!",
       "why": "*yourself* — после глагола: *cut yourself*."
      }
     ],
     "retry": {
      "ru": "Мы отлично провели время на вечеринке.",
      "words": [
       "We",
       "enjoyed",
       "ourselves",
       "at",
       "the",
       "party"
      ],
      "extra": [
       "us"
      ],
      "answer": "We enjoyed ourselves at the party.",
      "why": "Хорошо провести время — *enjoy ourselves*.",
      "extraWhy": {
       "us": "*enjoy* + сами себя: *ourselves*, а не us."
      },
      "wrong": [
       {
        "a": "We ourselves enjoyed at the party.",
        "why": "*ourselves* — после глагола: *enjoyed ourselves*."
       }
      ]
     }
    }
   ]
  }
 ]
};
